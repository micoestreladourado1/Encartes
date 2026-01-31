import React from 'react';

interface HeaderProps {
    onGoToTemplates: () => void;
    onGoToHelp: () => void;
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onGoToTemplates, onGoToHelp, searchTerm, onSearchChange }) => {
    return (
        <header className="flex items-center justify-between border-b border-border-light dark:border-border-dark bg-white dark:bg-background-dark px-6 py-4 sticky top-0 z-10 backdrop-blur-sm bg-white/90 dark:bg-background-dark/90">
            <div className="flex items-center gap-6 flex-1">
                <div>
                    <h2 className="text-text-light dark:text-white text-xl font-bold tracking-tight leading-none">Meus Projetos</h2>
                    <p className="text-text-muted-light dark:text-text-muted-dark text-xs mt-1">Gerencie seus encartes e materiais promocionais</p>
                </div>

                <div className="max-w-md w-full hidden md:block ml-4">
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted-light group-focus-within:text-primary transition-colors text-[20px]">search</span>
                        <input
                            className="w-full bg-background-light dark:bg-slate-800 border border-transparent focus:border-primary/20 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all text-text-light dark:text-white placeholder:text-text-muted-light/70"
                            placeholder="Pesquisar projetos..."
                            type="text"
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="flex items-center justify-center p-2 rounded-lg text-text-muted-light hover:text-primary hover:bg-primary/5 transition-colors" title="Notificações">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
                <button
                    onClick={onGoToHelp}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-text-muted-light hover:text-text-light transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">help</span>
                    <span className="hidden sm:inline">Ajuda</span>
                </button>
            </div>
        </header>
    );
};

export default Header;