
import React, { useState, useMemo } from 'react';
import LibraryHeader from '../components/LibraryHeader';
import LibrarySidebar from '../components/LibrarySidebar';
import LibraryProductCard from '../components/LibraryProductCard';
import LibraryProductListCard from '../components/LibraryProductListCard';
import EditItemModal from '../components/EditItemModal';
import { RealItem, LibraryProduct } from '../types';
import { supabase } from '../supabaseClient';
import { libraryService } from '../services/libraryService';

const mockRealItems: RealItem[] = [
    { id: 1, name: 'Refrigerante de Cola Garrafa 2L - Embalagem Econômica', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhTcaCp2FTHj8B6IFPwLdIb3SP-xUT43ZjsLj5DSTk7MQOMFhZKuUSy_KpoyTP-6pP17vv77AQ6uSFFiP8k8UqoWkYy7w26SjXdXbw47VInea0DT1psCxFJrjP1-4qr_C9w58BuZ2byX_v2ZyZoUSB0uOCACXft6OJnJNgMm5ZmDliKwlOMhwC3Fj8Rm09J1qamb6IctsTqdtAUfxajmyjCyXvIhCiSZdrzVNnKYw87Yb5hh2uDrw5dxRk2u6YmBeSRdxCaccBfK6e', savedDate: '24/05/2024', price: '8.49', status: 'active', hasRealImage: true, category: 'Itens Reais Salvos' },
    { id: 2, name: 'Picanha Bovina Resfriada Peça Inteira - Kg', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4BlMqjzJhyD4XpF6EgtJvoMmxs75wHc3sngVQr7Iiv7M05xNVzeiUhGdmfgQokwcsp1WvfLVh2KXbzgQVFMdTwCuP8wyDSfaZVNnru4-HFvAXwU6dcvfAHahwwHO4eLOakj0lZxmh1LoqBGs8rE9cBvVnn2wGPcCtuGQ-rO3fpO_pu4z3_1cSM03-qb84AyMOIunihMe0BRoSjemf9nkNvwVE2l0qqT_m2xofmVZSgXkUbRXCM1DJOsa4K3aowj2caNB1kWoCN9fu', savedDate: '22/05/2024', price: '74.90', status: 'active', hasRealImage: true, category: 'Açougue' },
    { id: 3, name: 'Lava Louças Líquido Fragrância Limão 500ml', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIfcznTzvx9T5hFCz4PO8xHSVKAV2_0aBdSuj1NIvKdvPfXijqtaQd5x_TJvD6XmB6f5KHaHiDRLtXllsVz1wukiKKQUfCanf1-An83_XkWTF4Bg4kfQ-FYd2DA9Tp4dsQm-isio_DOmlOJV7orJIrxBuFsngFM7YqjGBrTFWait1s_1I0bQM6v_oOFvbXhbVvUjL0vrfoHYwRKCPrQwwud2aYRQ_hDj--w0sVSpDS4SvGAu8b2u5NIAzB8FneY0CPTnALqFTooVCL', savedDate: '20/05/2024', price: '2.19', status: 'inactive', hasRealImage: true, category: 'Itens Reais Salvos' },
    { id: 4, name: 'Smart TV Crystal UHD 4K 50" Wi-Fi Bluetooth', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDpIajAn1Q2ChMcyTULp3Gij5Bu-w9FtX_kW46if8Wtt3KZUnoNvySCxX9BXeL9LGVfDP3ylpLt08lNwTRBl0r2yiU_dGIOMDE9504-O8SdxEkZdXP91io5pQd0mHJ0yE3oKCrAQ3_rm5JOo-JbNEnHuNUI7AyaWqBHfiBdRu6Xif6q3foe-wemd_mi_bsY8ccwAtwZXbevkNTTqALOn72bVFJiY9daOy5ZcHwZHv38Jt3l0vDmSZyDMQ3FxoRslthSyehFRazTrbs', savedDate: '15/05/2024', price: '1999.00', status: 'active', hasRealImage: true, category: 'Itens Reais Salvos' },
    { id: 5, name: 'Tomate Italiano', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_l5uVAn265d6aBw_M_S4Abx4y--wNn-d9_g&s', savedDate: '25/05/2024', price: '9.98', status: 'active', hasRealImage: false, category: 'Hortifruti' },
];

const ITEMS_PER_PAGE = 8;

interface LibraryProps {
    onGoToDashboard: () => void;
    onGoToTemplates: () => void;
    onGoToPreferences: () => void;
    onGoToPreferences: () => void;
    userSettings: import('../services/settingsService').UserSettings | null;
    onLogout?: () => void;
}

const Library: React.FC<LibraryProps> = ({ onGoToDashboard, onGoToTemplates, onGoToPreferences, userSettings, onLogout }) => {
    const [items, setItems] = useState<RealItem[]>(mockRealItems);
    const [activeCategory, setActiveCategory] = useState('Itens Reais Salvos');

    // Fetch items from Supabase on mount
    React.useEffect(() => {
        const fetchItems = async () => {
            try {
                const dbItems = await libraryService.getLibraryItems();
                if (dbItems && dbItems.length > 0) {
                    // Map LibraryProduct back to RealItem format for the Library page
                    const mappedItems: RealItem[] = dbItems.map(item => ({
                        id: parseInt(item.id) || Date.now(),
                        name: item.name,
                        imageUrl: item.imageUrl,
                        savedDate: new Date().toLocaleDateString('pt-BR'),
                        price: `${item.price.main}.${item.price.cents}`,
                        status: 'active',
                        hasRealImage: true,
                        category: (item as any).category || 'Itens Reais Salvos'
                    }));
                    setItems(mappedItems);
                }
            } catch (error) {
                console.error('Failed to fetch library items:', error);
            }
        };
        fetchItems();
    }, []);

    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [sortOrder, setSortOrder] = useState('date-desc');
    const [filters, setFilters] = useState({ withRealImage: false, savedToday: false });
    const [currentPage, setCurrentPage] = useState(1);
    const [isSyncing, setIsSyncing] = useState(false);
    const [editingItem, setEditingItem] = useState<RealItem | null>(null);

    const handleFilterChange = (filterName: keyof typeof filters) => {
        setFilters(prev => ({ ...prev, [filterName]: !prev[filterName] }));
        setCurrentPage(1);
    };

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => setIsSyncing(false), 2000);
    };

    const handleDeleteItem = (id: number) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const handleStartEdit = (item: RealItem) => {
        setEditingItem(item);
    };

    const handleNewItem = () => {
        const newItem: RealItem = {
            id: 0, // 0 indicates it's new
            name: '',
            imageUrl: '',
            savedDate: new Date().toLocaleDateString('pt-BR'),
            price: '',
            status: 'active',
            hasRealImage: false,
            category: ''
        };
        setEditingItem(newItem);
    };

    const handleCloseEdit = () => {
        setEditingItem(null);
    };


    const handleSaveEdit = async (updatedItem: RealItem) => {
        try {
            // Check if it's a new item (id === 0)
            if (updatedItem.id === 0) {
                // Assign a temporary ID for local purposes (in real app, DB assigns ID)
                const newItem = { ...updatedItem, id: Date.now() };

                // Optimistic update
                setItems(prev => [newItem, ...prev]);
                handleCloseEdit();

                // Database insert
                const { error } = await supabase
                    .from('library_items')
                    .insert([{
                        name: newItem.name,
                        price: newItem.price,
                        image_url: newItem.imageUrl,
                        saved_date: newItem.savedDate,
                        category: newItem.category,
                        status: newItem.status
                    }]);

                if (error) {
                    console.error('Error inserting item in Supabase:', error);
                    alert('Erro ao criar item. Verifique o console.');
                    // Revert optimistic update
                    setItems(prev => prev.filter(i => i.id !== newItem.id));
                }

            } else {
                // Optimistic update
                setItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
                handleCloseEdit();

                // Database update
                const { error } = await supabase
                    .from('library_items')
                    .update({
                        name: updatedItem.name,
                        price: updatedItem.price,
                        image_url: updatedItem.imageUrl,
                        saved_date: updatedItem.savedDate,
                        category: updatedItem.category,
                        status: updatedItem.status
                    })
                    .eq('id', updatedItem.id);

                if (error) {
                    console.error('Error updating item in Supabase:', error);
                    alert('Erro ao salvar no banco de dados. Verifique o console.');
                }
            }
        } catch (err) {
            console.error('Unexpected error:', err);
            alert('Erro inesperado ao salvar.');
        }
    };

    const displayedItems = useMemo(() => {
        let filtered = items;

        if (activeCategory !== 'Produtos Base') {
            filtered = filtered.filter(item => item.category === activeCategory);
        }

        if (searchTerm) {
            filtered = filtered.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        if (filters.withRealImage) {
            filtered = filtered.filter(item => item.hasRealImage);
        }

        if (filters.savedToday) {
            const today = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
            filtered = filtered.filter(item => item.savedDate === today);
        }

        filtered.sort((a, b) => {
            switch (sortOrder) {
                case 'price-asc': return parseFloat(a.price) - parseFloat(b.price);
                case 'price-desc': return parseFloat(b.price) - parseFloat(a.price);
                case 'name-asc': return a.name.localeCompare(b.name);
                case 'date-desc': return new Date(b.savedDate.split('/').reverse().join('-')).getTime() - new Date(a.savedDate.split('/').reverse().join('-')).getTime();
                default: return 0;
            }
        });

        return filtered;
    }, [items, activeCategory, searchTerm, filters, sortOrder]);

    const totalPages = Math.ceil(displayedItems.length / ITEMS_PER_PAGE);
    const paginatedItems = displayedItems.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const uniqueCategories = useMemo(() => {
        const cats = new Set<string>();
        items.forEach(item => {
            if (item.category && item.category !== 'Produtos Base' && item.category !== 'Itens Reais Salvos') {
                cats.add(item.category);
            }
        });
        return Array.from(cats).sort();
    }, [items]);

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
            <LibraryHeader
                onGoToDashboard={onGoToDashboard}
                onGoToTemplates={onGoToTemplates}
                onNewItem={handleNewItem}
                userSettings={userSettings}
            />
            <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row flex-1 w-full min-h-0">
                <LibrarySidebar
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    categories={uniqueCategories}
                    onGoToPreferences={onGoToPreferences}
                    userSettings={userSettings}
                    onLogout={onLogout}
                />
                <main className="flex-1 p-4 md:p-8 space-y-6 overflow-y-auto">
                    <div className="flex flex-col gap-1">
                        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <a onClick={(e) => { e.preventDefault(); onGoToDashboard() }} className="hover:text-primary transition-colors cursor-pointer">Início</a>
                            <span className="material-symbols-outlined text-xs">chevron_right</span>
                            <a href="#" className="font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">Biblioteca</a>
                            <span className="material-symbols-outlined text-xs">chevron_right</span>
                            <span className="font-semibold text-slate-700 dark:text-slate-200">{activeCategory}</span>
                        </nav>
                        <div className="flex flex-wrap justify-between items-end gap-4 mt-2">
                            <div className="space-y-1">
                                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Biblioteca de Itens e Ofertas Reais</h1>
                                <p className="text-slate-500 dark:text-slate-400 max-w-lg">Gerencie ofertas com fotos reais e preços atualizados vindos diretamente dos seus editores.</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={handleSync} disabled={isSyncing} className="flex items-center gap-2 px-4 h-10 rounded-lg border border-primary bg-primary/5 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                                    {isSyncing ? (
                                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    ) : (
                                        <span className="material-symbols-outlined text-lg">sync</span>
                                    )}
                                    {isSyncing ? 'Sincronizando...' : 'Sincronizar Informações'}
                                </button>
                                <button className="flex items-center gap-2 px-4 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                                    <span className="material-symbols-outlined text-lg">file_download</span>
                                    Exportar
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative w-full flex-1">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary text-sm" placeholder="Pesquisar por título exato ou data..." type="text" />
                        </div>
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                                <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}>
                                    <span className="material-symbols-outlined block">grid_view</span>
                                </button>
                                <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}>
                                    <span className="material-symbols-outlined block">view_list</span>
                                </button>
                            </div>
                            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
                            <select value={sortOrder} onChange={e => setSortOrder(e.target.value)} className="bg-transparent border-none text-sm font-medium text-slate-600 dark:text-slate-400 focus:ring-0 cursor-pointer">
                                <option value="date-desc">Salvos recentemente</option>
                                <option value="price-asc">Preço (Menor-Maior)</option>
                                <option value="price-desc">Preço (Maior-Menor)</option>
                                <option value="name-asc">Nome (A-Z)</option>
                            </select>
                        </div>
                    </div>

                    {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {paginatedItems.map(item => <LibraryProductCard key={item.id} item={item} onDelete={() => handleDeleteItem(item.id)} onEdit={() => handleStartEdit(item)} />)}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {paginatedItems.map(item => <LibraryProductListCard key={item.id} item={item} onDelete={() => handleDeleteItem(item.id)} onEdit={() => handleStartEdit(item)} />)}
                        </div>
                    )}

                    <div className="flex items-center justify-between pt-8 border-t border-slate-200 dark:border-slate-800">
                        <span className="text-sm text-slate-500 dark:text-slate-400">Mostrando <strong>{paginatedItems.length}</strong> de <strong>{displayedItems.length}</strong> itens salvos</span>
                        <div className="flex gap-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                <button key={page} onClick={() => setCurrentPage(page)} className={`flex size-8 items-center justify-center rounded border text-sm font-bold ${page === currentPage ? 'bg-primary text-white border-primary' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`}>
                                    {page}
                                </button>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
            <EditItemModal
                isOpen={!!editingItem}
                item={editingItem}
                onClose={handleCloseEdit}
                onSave={handleSaveEdit}
            />
        </div>
    );
};

export default Library;
