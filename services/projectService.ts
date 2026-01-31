import { supabase } from '../supabaseClient';
import { Project, ProjectStatus } from '../types';

export const projectService = {
    async getProjects(): Promise<Project[]> {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('modified_at', { ascending: false });

        if (error) throw error;

        return (data || []).map(p => ({
            id: p.id,
            title: p.title,
            imageUrl: p.image_url,
            status: p.status as ProjectStatus,
            modified: p.modified_label || 'agora',
            author: p.author || 'Usuário',
            modifiedDate: new Date(p.modified_at),
            data: p.data
        }));
    },

    async uploadProjectImage(file: File): Promise<string> {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('templates') // Reusing 'templates' bucket as it is known to exist
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
            .from('templates')
            .getPublicUrl(filePath);

        return data.publicUrl;
    },

    async uploadBase64Image(base64Data: string): Promise<string> {
        try {
            const res = await fetch(base64Data);
            const blob = await res.blob();
            const fileExt = blob.type.split('/')[1] || 'png';
            const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('templates')
                .upload(filePath, blob);

            if (uploadError) throw uploadError;

            const { data } = supabase.storage
                .from('templates')
                .getPublicUrl(filePath);

            return data.publicUrl;
        } catch (error) {
            console.error('Error uploading base64 image:', error);
            throw error;
        }
    },

    async uploadImageFromURL(url: string): Promise<string> {
        try {
            const res = await fetch(url);
            const blob = await res.blob();
            const fileExt = blob.type.split('/')[1] || 'png';
            const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('templates')
                .upload(filePath, blob);

            if (uploadError) throw uploadError;

            const { data } = supabase.storage
                .from('templates')
                .getPublicUrl(filePath);

            return data.publicUrl;
        } catch (error) {
            console.error('Error importing image from URL:', error);
            throw error;
        }
    },

    async saveProject(project: Omit<Project, 'modifiedDate'>): Promise<Project> {
        const payload = {
            title: project.title,
            image_url: project.imageUrl,
            status: project.status,
            modified_label: 'agora',
            author: project.author,
            modified_at: new Date().toISOString(),
            data: project.data
        };

        let result;
        if (project.id && !project.id.toString().startsWith('temp-')) {
            // Update existing
            const { data, error } = await supabase
                .from('projects')
                .update(payload)
                .eq('id', project.id)
                .select()
                .single();
            if (error) throw error;
            result = data;
        } else {
            // Insert new
            const { data, error } = await supabase
                .from('projects')
                .insert([payload])
                .select()
                .single();
            if (error) throw error;
            result = data;
        }

        return {
            id: result.id,
            title: result.title,
            imageUrl: result.image_url,
            status: result.status as ProjectStatus,
            modified: result.modified_label,
            author: result.author,
            modifiedDate: new Date(result.modified_at),
            data: result.data
        };
    },

    async updateProjectStatus(projectId: number, newStatus: ProjectStatus): Promise<void> {
        const { error } = await supabase
            .from('projects')
            .update({
                status: newStatus,
                modified_at: new Date().toISOString(),
                modified_label: 'agora'
            })
            .eq('id', projectId);

        if (error) {
            console.error('Error updating project status:', error);
            throw error;
        }
    },

    async deleteProject(id: number) {
        const { error } = await supabase
            .from('projects')
            .delete()
            .eq('id', id);

        if (error) throw error;
    }
};
