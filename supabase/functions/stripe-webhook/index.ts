import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';
import Stripe from 'https://esm.sh/stripe@14.16.0?target=deno';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
    httpClient: Stripe.createFetchHttpClient(),
});

const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';

Deno.serve(async (req) => {
    if (req.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405 });
    }

    const signature = req.headers.get('stripe-signature');
    if (!signature) {
        return new Response('No signature', { status: 400 });
    }

    try {
        const body = await req.text();
        const event = stripe.webhooks.constructEvent(
            body,
            signature,
            Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? ''
        );

        const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);

        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object as Stripe.Checkout.Session;
                const customerId = session.customer as string;

                // Update profile to active
                await supabaseClient
                    .from('profiles')
                    .update({
                        subscription_status: 'active',
                        subscription_started_at: new Date().toISOString(),
                    })
                    .eq('stripe_customer_id', customerId);

                console.log(`Subscription activated for customer: ${customerId}`);
                break;
            }

            case 'customer.subscription.deleted': {
                const subscription = event.data.object as Stripe.Subscription;
                const customerId = subscription.customer as string;

                // Update profile to expired
                await supabaseClient
                    .from('profiles')
                    .update({
                        subscription_status: 'expired',
                    })
                    .eq('stripe_customer_id', customerId);

                console.log(`Subscription cancelled for customer: ${customerId}`);
                break;
            }

            case 'customer.subscription.updated': {
                const subscription = event.data.object as Stripe.Subscription;
                const customerId = subscription.customer as string;
                const status = subscription.status === 'active' ? 'active' : 'inactive';

                await supabaseClient
                    .from('profiles')
                    .update({
                        subscription_status: status,
                    })
                    .eq('stripe_customer_id', customerId);

                console.log(`Subscription updated for customer: ${customerId} - status: ${status}`);
                break;
            }
        }

        return new Response(JSON.stringify({ received: true }), {
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err) {
        console.error(`Webhook Error: ${err.message}`);
        return new Response(`Webhook Error: ${err.message}`, { status: 400 });
    }
});
