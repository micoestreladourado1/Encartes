import { supabase } from '../supabaseClient';
import { QueuedFlyer, ScheduledEvent, ScheduledEventStatus, SocialChannel } from '../types';

const scheduleService = {
    // ========== QUEUED FLYERS ==========

    async getQueuedFlyers(): Promise<QueuedFlyer[]> {
        const { data, error } = await supabase
            .from('queued_flyers')
            .select('id, title, image_url, created_at, archived, project_id')
            .eq('archived', false)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching queued flyers:', error);
            throw error;
        }

        return (data || []).map(item => ({
            id: item.id,
            title: item.title,
            imageUrl: item.image_url,
            createdAt: formatRelativeTime(item.created_at),
            projectId: item.project_id
        }));
    },

    async getArchivedFlyers(): Promise<QueuedFlyer[]> {
        const { data, error } = await supabase
            .from('queued_flyers')
            .select('*')
            .eq('archived', true)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching archived flyers:', error);
            throw error;
        }

        return (data || []).map(item => ({
            id: item.id,
            title: item.title,
            imageUrl: item.image_url,
            createdAt: formatRelativeTime(item.created_at)
        }));
    },

    async addFlyerToQueue(projectId: number): Promise<QueuedFlyer> {
        // Get project details
        const { data: project, error: projectError } = await supabase
            .from('projects')
            .select('title, image_url')
            .eq('id', projectId)
            .single();

        if (projectError) throw projectError;

        const { data: user } = await supabase.auth.getUser();

        const { data, error } = await supabase
            .from('queued_flyers')
            .insert([{
                project_id: projectId,
                title: project.title,
                image_url: project.image_url,
                user_id: user.user?.id
            }])
            .select()
            .single();

        if (error) {
            console.error('Error adding flyer to queue:', error);
            throw error;
        }

        return {
            id: data.id,
            title: data.title,
            imageUrl: data.image_url,
            createdAt: 'agora'
        };
    },

    async archiveFlyer(flyerId: string): Promise<void> {
        const { error } = await supabase
            .from('queued_flyers')
            .update({ archived: true })
            .eq('id', flyerId);

        if (error) throw error;
    },

    async unarchiveFlyer(flyerId: string): Promise<void> {
        const { error } = await supabase
            .from('queued_flyers')
            .update({ archived: false })
            .eq('id', flyerId);

        if (error) throw error;
    },

    async deleteFlyerFromQueue(flyerId: string): Promise<void> {
        const { error } = await supabase
            .from('queued_flyers')
            .delete()
            .eq('id', flyerId);

        if (error) throw error;
    },

    // ========== SCHEDULED EVENTS ==========

    async getScheduledEvents(): Promise<ScheduledEvent[]> {
        const { data, error } = await supabase
            .from('scheduled_posts')
            .select('*')
            .order('scheduled_date', { ascending: true });

        if (error) {
            console.error('Error fetching scheduled events:', error);
            throw error;
        }

        return (data || []).map(item => ({
            id: item.id,
            flyerId: item.flyer_id,
            title: item.title,
            date: new Date(`${item.scheduled_date}T${item.scheduled_time}`),
            time: item.scheduled_time.substring(0, 5), // HH:MM
            status: item.status as ScheduledEventStatus,
            channels: item.channels as SocialChannel[]
        }));
    },

    async createScheduledEvent(event: Omit<ScheduledEvent, 'id'>): Promise<ScheduledEvent> {
        const dateStr = event.date.toISOString().split('T')[0]; // YYYY-MM-DD
        const timeStr = `${event.time}:00`; // HH:MM:SS

        const { data: user } = await supabase.auth.getUser();

        const { data, error } = await supabase
            .from('scheduled_posts')
            .insert([{
                flyer_id: event.flyerId,
                title: event.title,
                scheduled_date: dateStr,
                scheduled_time: timeStr,
                status: event.status,
                channels: event.channels,
                user_id: user.user?.id
            }])
            .select()
            .single();

        if (error) {
            console.error('Error creating scheduled event:', error);
            throw error;
        }

        return {
            id: data.id,
            flyerId: data.flyer_id,
            title: data.title,
            date: new Date(`${data.scheduled_date}T${data.scheduled_time}`),
            time: data.scheduled_time.substring(0, 5),
            status: data.status as ScheduledEventStatus,
            channels: data.channels as SocialChannel[]
        };
    },

    async updateScheduledEvent(eventId: number, updates: Partial<ScheduledEvent>): Promise<void> {
        const payload: any = {};

        if (updates.date) {
            payload.scheduled_date = updates.date.toISOString().split('T')[0];
        }
        if (updates.time) {
            payload.scheduled_time = `${updates.time}:00`;
        }
        if (updates.status) {
            payload.status = updates.status;
        }
        if (updates.channels) {
            payload.channels = updates.channels;
        }
        if (updates.title) {
            payload.title = updates.title;
        }

        payload.updated_at = new Date().toISOString();

        const { error } = await supabase
            .from('scheduled_posts')
            .update(payload)
            .eq('id', eventId);

        if (error) {
            console.error('Error updating scheduled event:', error);
            throw error;
        }
    },

    async deleteScheduledEvent(eventId: number): Promise<void> {
        const { error } = await supabase
            .from('scheduled_posts')
            .delete()
            .eq('id', eventId);

        if (error) throw error;
    },

    async markAsPublished(eventId: number): Promise<void> {
        await this.updateScheduledEvent(eventId, {
            status: 'PUBLICADO'
        });

        const { error } = await supabase
            .from('scheduled_posts')
            .update({ published_at: new Date().toISOString() })
            .eq('id', eventId);

        if (error) console.error('Error updating published_at:', error);
    },

    async markAsFailed(eventId: number, errorMessage: string): Promise<void> {
        await this.updateScheduledEvent(eventId, {
            status: 'FALHA'
        });

        const { error } = await supabase
            .from('scheduled_posts')
            .update({ error_message: errorMessage })
            .eq('id', eventId);

        if (error) console.error('Error updating error_message:', error);
    }
};

function formatRelativeTime(timestamp: string): string {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now.getTime() - past.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours < 1) return 'agora';
    if (diffHours === 1) return 'há 1h';
    if (diffHours < 24) return `há ${diffHours}h`;

    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'ontem';
    if (diffDays < 7) return `há ${diffDays} dias`;

    return past.toLocaleDateString('pt-BR');
}

export default scheduleService;
