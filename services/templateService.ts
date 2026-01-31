import { supabase } from '../supabaseClient';
import { Template, TemplateFolder } from '../types';

export const templateService = {
    // Folders
    async getFolders(): Promise<TemplateFolder[]> {
        const { data, error } = await supabase
            .from('template_folders')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return (data || []).map(f => ({
            id: f.id,
            name: f.name,
            description: f.description,
            createdAt: new Date(f.created_at)
        }));
    },

    async createFolder(name: string, description?: string): Promise<TemplateFolder> {
        const { data, error } = await supabase
            .from('template_folders')
            .insert([{ name, description }])
            .select()
            .single();

        if (error) throw error;
        return {
            id: data.id,
            name: data.name,
            description: data.description,
            createdAt: new Date(data.created_at)
        };
    },

    async deleteFolder(id: string | number) {
        const { error } = await supabase
            .from('template_folders')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    // Storage
    async uploadTemplateImage(file: File): Promise<string> {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('templates')
            .upload(filePath, file);

        if (uploadError) {
            throw uploadError;
        }

        const { data } = supabase.storage
            .from('templates')
            .getPublicUrl(filePath);

        return data.publicUrl;
    },

    // Templates
    async getTemplates(): Promise<Template[]> {
        const { data, error } = await supabase
            .from('templates')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return (data || []).map(t => ({
            id: t.id,
            title: t.title,
            description: t.description || '',
            imageUrl: t.image_url,
            folderId: t.folder_id,
            badge: t.badge,
            badgeColor: t.badge_color as any,
            aspectRatio: t.aspect_ratio as any,
            borderColor: t.border_color as any,
            overlayCategory: t.overlay_category,
            overlayTitle: t.overlay_title
        }));
    },

    async createTemplate(template: Omit<Template, 'id'>): Promise<Template> {
        const { data, error } = await supabase
            .from('templates')
            .insert([{
                title: template.title,
                description: template.description,
                image_url: template.imageUrl,
                folder_id: template.folderId,
                badge: template.badge,
                badge_color: template.badgeColor,
                aspect_ratio: template.aspectRatio,
                border_color: template.borderColor,
                overlay_category: template.overlayCategory,
                overlay_title: template.overlayTitle
            }])
            .select()
            .single();

        if (error) throw error;
        return {
            id: data.id,
            title: data.title,
            description: data.description || '',
            imageUrl: data.image_url,
            folderId: data.folder_id,
            badge: data.badge,
            badgeColor: data.badge_color as any,
            aspectRatio: data.aspect_ratio as any,
            borderColor: data.border_color as any,
            overlayCategory: data.overlay_category,
            overlayTitle: data.overlay_title
        };
    },

    async deleteTemplate(id: string | number) {
        const { error } = await supabase
            .from('templates')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async updateTemplateFolder(templateId: string | number, folderId: string | number | null) {
        const { error } = await supabase
            .from('templates')
            .update({ folder_id: folderId })
            .eq('id', templateId);

        if (error) throw error;
    }
};
