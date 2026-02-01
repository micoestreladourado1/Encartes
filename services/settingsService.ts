import { supabase } from '../supabaseClient';

export interface UserSettings {
    storeName: string;
    logoUrl: string;
    brandColorPrimary: string;
    brandColorSecondary: string;
    defaultAuthor: string;
    fullName: string;
    avatarUrl: string;
    planName: string;
}

export const settingsService = {
    async getSettings(): Promise<UserSettings | null> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return null;

        const { data, error } = await supabase
            .from('user_settings')
            .select('*')
            .eq('user_id', user.id)
            .single();

        if (error && error.code !== 'PGRST116') {
            console.error('Error fetching settings:', error);
            throw error;
        }

        if (!data) return null;

        return {
            storeName: data.store_name || '',
            logoUrl: data.logo_url || '',
            brandColorPrimary: data.brand_color_primary || '#FF5F05',
            brandColorSecondary: data.brand_color_secondary || '#000000',
            defaultAuthor: data.default_author || '',
            fullName: data.full_name || 'Usuário',
            avatarUrl: data.avatar_url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3Rvpw7mYBZUOnqnrqwraaUfnxSuHiluRj0ws6cdiUOmF2hakxClBlcia5pR6PsWrz3cA7kUH7TYLSdwWQ6fCsoxn_fPejucnsX4kJsGaEs4GxcBraEYBdVfUDpD4LxjjJ7LDEVKk97zt3t3sc1u-sWJ7gxlulGGRaqH9bqXDgb6NHnkZ3pqfBOYDlAYqMBhxVK-wb9bMdDgYz3THvaNa_G68zX3wOOnZE5Fxn053iOYwhB3kLuOJ8nw3DPnDx61hx3CO-oSJqwPw',
            planName: data.plan_name || 'Plano Profissional'
        };
    },

    async updateSettings(settings: Partial<UserSettings>): Promise<{ success: boolean; partial: boolean }> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('User not authenticated');

        const createPayload = (includeProfile: boolean) => {
            const payload: any = {};
            if (settings.storeName !== undefined) payload.store_name = settings.storeName;
            if (settings.logoUrl !== undefined) payload.logo_url = settings.logoUrl;
            if (settings.brandColorPrimary !== undefined) payload.brand_color_primary = settings.brandColorPrimary;
            if (settings.brandColorSecondary !== undefined) payload.brand_color_secondary = settings.brandColorSecondary;
            if (includeProfile) {
                if (settings.defaultAuthor !== undefined) payload.default_author = settings.defaultAuthor;
                if (settings.fullName !== undefined) payload.full_name = settings.fullName;
                if (settings.avatarUrl !== undefined) payload.avatar_url = settings.avatarUrl;
                if (settings.planName !== undefined) payload.plan_name = settings.planName;
            }

            payload.updated_at = new Date().toISOString();
            return payload;
        };

        const tryUpdate = async (withProfile: boolean) => {
            const payload = createPayload(withProfile);

            const { data: existing } = await supabase
                .from('user_settings')
                .select('id')
                .eq('user_id', user.id)
                .single();

            if (existing) {
                return await supabase
                    .from('user_settings')
                    .update(payload)
                    .eq('user_id', user.id);
            } else {
                return await supabase
                    .from('user_settings')
                    .insert([{ ...payload, user_id: user.id }]);
            }
        };

        // Attempt 1: Full payload
        let result = await tryUpdate(true);
        let partial = false;

        // Fallback: If columns are missing (42703) or table is missing (42P01)
        if (result.error) {
            const errorCode = (result.error as any).code;
            console.error(`Update failed with code ${errorCode}. Attempting fallback...`, result.error);

            if (errorCode === '42703' || errorCode === '42P01' || errorCode === 'P0001') {
                console.warn('Structural issue in DB (Columns or Table missing). Attempting base save.');
                result = await tryUpdate(false);
                partial = true;
            }
        }

        if (result.error) {
            console.error('Final attempt failed:', result.error);
            throw result.error;
        }

        return { success: true, partial };
    }
};
