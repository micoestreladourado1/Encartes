
import React from 'react';

interface LibrarySidebarProps {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
    filters: { withRealImage: boolean; savedToday: boolean };
    onFilterChange: (filterName: 'withRealImage' | 'savedToday') => void;
    categories: string[];
    userSettings?: import('../services/settingsService').UserSettings | null;
    onLogout?: () => void;
    onGoToPreferences: () => void;
}

const LibrarySidebar: React.FC<LibrarySidebarProps> = ({ activeCategory, onCategoryChange, filters, onFilterChange, categories, userSettings, onLogout, onGoToPreferences }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    // Default categories that always appear
    const defaultCategories = [
        { id: 'Produtos Base', icon: 'grid_view' },
        { id: 'Itens Reais Salvos', icon: 'verified' },
    ];

    // Combine defaults with dynamic categories (deduplicated)
    const allCategories = [
        ...defaultCategories,
        ...categories
            .filter(c => !defaultCategories.some(dc => dc.id === c))
            .map(c => ({ id: c, icon: 'label' })) // Generic icon for dynamic categories
    ];

    return (
        <aside className="w-full md:w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-8 flex-shrink-0 flex flex-col">
            <div className="flex-1 space-y-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">category</span>
                        <h3 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider">Categorias</h3>
                    </div>
                    <nav className="flex flex-col gap-1">
                        {allCategories.map((cat, index) => {
                            const isActive = cat.id === activeCategory;
                            // Add separator before dynamic categories if it's the first one
                            const showSeparator = index === defaultCategories.length;

                            return (
                                <React.Fragment key={cat.id}>
                                    {showSeparator && <hr className="my-2 border-slate-200 dark:border-slate-800" />}
                                    <a
                                        onClick={(e) => { e.preventDefault(); onCategoryChange(cat.id); }}
                                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm cursor-pointer ${isActive
                                            ? 'bg-primary/10 text-primary font-semibold'
                                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                            }`}
                                        href="#"
                                    >
                                        <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                                        {cat.id}
                                    </a>
                                </React.Fragment>
                            );
                        })}
                    </nav>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-slate-400">filter_list</span>
                        <h3 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider">Filtros</h3>
                    </div>
                    <div className="space-y-3 px-1">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                checked={filters.withRealImage}
                                onChange={() => onFilterChange('withRealImage')}
                                className="rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary h-4 w-4"
                                type="checkbox"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400">Com Imagem Real</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                checked={filters.savedToday}
                                onChange={() => onFilterChange('savedToday')}
                                className="rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary h-4 w-4"
                                type="checkbox"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400">Salvos Hoje</span>
                        </label>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-slate-400">settings</span>
                        <h3 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider">Configurações</h3>
                    </div>
                    <nav className="flex flex-col gap-1">
                        <a
                            onClick={(e) => { e.preventDefault(); onGoToPreferences(); }}
                            className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-sm cursor-pointer"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-xl">settings</span>
                            Preferências
                        </a>
                    </nav>
                </div>
            </div>

            {/* Profile Section */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 relative">
                {isMenuOpen && (
                    <div className="absolute bottom-full left-0 bg-white dark:bg-slate-900 border-2 border-black dark:border-white w-56 mb-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] z-50 overflow-hidden">
                        <button
                            onClick={() => { onGoToPreferences(); setIsMenuOpen(false); }}
                            className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left border-b-2 border-slate-100 dark:border-slate-800"
                        >
                            <span className="material-symbols-outlined text-xl">account_circle</span>
                            <span className="text-sm font-black uppercase">Ver Perfil</span>
                        </button>
                        <button
                            onClick={() => { if (onLogout) onLogout(); setIsMenuOpen(false); }}
                            className="w-full flex items-center gap-3 p-3 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 transition-colors text-left"
                        >
                            <span className="material-symbols-outlined text-xl">logout</span>
                            <span className="text-sm font-black uppercase">Sair da Conta</span>
                        </button>
                    </div>
                )}
                <div
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${isMenuOpen ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <div
                        className="size-9 rounded-full bg-slate-300 bg-cover bg-center ring-2 ring-white dark:ring-slate-700 shadow-sm flex-shrink-0"
                        style={{ backgroundImage: `url('${userSettings?.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3Rvpw7mYBZUOnqnrqwraaUfnxSuHiluRj0ws6cdiUOmF2hakxClBlcia5pR6PsWrz3cA7kUH7TYLSdwWQ6fCsoxn_fPejucnsX4kJsGaEs4GxcBraEYBdVfUDpD4LxjjJ7LDEVKk97zt3t3sc1u-sWJ7gxlulGGRaqH9bqXDgb6NHnkZ3pqfBOYDlAYqMBhxVK-wb9bMdDgYz3THvaNa_G68zX3wOOnZE5Fxn053iOYwhB3kLuOJ8nw3DPnDx61hx3CO-oSJqwPw'}')` }}
                    ></div>
                    <div className="overflow-hidden flex-1">
                        <p className="text-xs font-semibold truncate dark:text-white">{userSettings?.fullName || 'Ricardo Mendes'}</p>
                        <p className="text-[10px] text-slate-500 truncate">{userSettings?.planName || 'Plano Profissional'}</p>
                    </div>
                    <span className={`material-symbols-outlined text-slate-400 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`}>expand_more</span>
                </div>
            </div>
        </aside>
    );
};

export default LibrarySidebar;
