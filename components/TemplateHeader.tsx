
import React from 'react';

interface TemplateHeaderProps {
    onCreateNewProject: () => void;
    onToggleNotifications: () => void;
    onCreateFolder?: () => void;
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

const TemplateHeader = React.forwardRef<HTMLButtonElement, TemplateHeaderProps>(({ onCreateNewProject, onToggleNotifications, onCreateFolder, searchTerm, onSearchChange }, ref) => {
    return (
        <header className="bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-6 flex-1">
                <h2 className="text-xl font-bold dark:text-white shrink-0">Galeria de Templates</h2>
                <div className="relative w-full max-w-md">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl leading-none">search</span>
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/20 dark:text-slate-200"
                        placeholder="Pesquisar por estilo ou nicho..."
                        type="text"
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>
            <div className="flex items-center gap-3">
                <button ref={ref} onClick={onToggleNotifications} className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors relative">
                    <span className="material-symbols-outlined text-2xl">notifications</span>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
                </button>
                {onCreateFolder && (
                    <button onClick={onCreateFolder} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-light dark:text-white rounded-lg text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <span className="material-symbols-outlined text-lg">create_new_folder</span>
                        Criar Pasta
                    </button>
                )}
                <button onClick={onCreateNewProject} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20">
                    <span className="material-symbols-outlined text-lg">add</span>
                    Novo Projeto
                </button>
            </div>
        </header>
    );
});
export default TemplateHeader;
