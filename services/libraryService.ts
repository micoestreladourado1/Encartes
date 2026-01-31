import { supabase } from '../supabaseClient';
import { LibraryProduct, RealItem } from '../types';

export const libraryService = {
    async getLibraryItems(): Promise<LibraryProduct[]> {
        const { data, error } = await supabase
            .from('library_items')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        return (data || []).map(item => ({
            id: item.id.toString(),
            name: item.name,
            imageUrl: item.image_url,
            price: typeof item.price === 'string' ? {
                main: item.price.split('.')[0] || '00',
                cents: item.price.split('.')[1] || '00',
                unit: 'Unid'
            } : item.price,
            category: item.category
        }));
    },

    async saveToLibrary(item: Omit<LibraryProduct, 'id'>): Promise<LibraryProduct> {
        const priceString = typeof item.price === 'string'
            ? item.price
            : `${item.price.main}.${item.price.cents}`;

        const { data, error } = await supabase
            .from('library_items')
            .insert([{
                name: item.name,
                image_url: item.imageUrl,
                price: priceString,
                saved_date: new Date().toLocaleDateString('pt-BR'),
                category: 'Itens Reais Salvos',
                status: 'active'
            }])
            .select()
            .single();

        if (error) throw error;

        return {
            id: data.id.toString(),
            name: data.name,
            imageUrl: data.image_url,
            price: item.price // Keep original format for memory state
        };
    },

    async deleteFromLibrary(id: string | number) {
        // Handle both string and number IDs
        const dbId = typeof id === 'string' && id.startsWith('lib-')
            ? null // If it's a temp ID, we can't delete from DB yet
            : id;

        if (dbId === null) return;

        const { error } = await supabase
            .from('library_items')
            .delete()
            .eq('id', dbId);

        if (error) throw error;
    }
};
