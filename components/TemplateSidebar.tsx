
import React, { useState } from 'react';
import { TemplateFolder } from '../types';

interface TemplateSidebarProps {
    onGoToDashboard: () => void;
    folders?: TemplateFolder[];
    currentFolderId?: string | number | null;
    onSelectFolder?: (folderId: string | number | null) => void;
    onMoveTemplate?: (templateId: string | number, targetFolderId: string | number | null) => void;
    onDeleteFolder?: (folderId: string | number) => void;
    onLogout?: () => void;
    onGoToPreferences: () => void;
    userSettings?: import('../services/settingsService').UserSettings | null;
}

const TemplateSidebar: React.FC<TemplateSidebarProps> = ({
    onGoToDashboard,
    folders = [],
    currentFolderId,
    onSelectFolder,
    onMoveTemplate,
    onDeleteFolder,
    onLogout,
    onGoToPreferences,
    userSettings
}) => {
    const [isTemplatesExpanded, setIsTemplatesExpanded] = useState(true);
    const [dragOverFolderId, setDragOverFolderId] = useState<string | number | null | 'root'>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleDrop = (e: React.DragEvent, targetFolderId: string | number | null) => {
        e.preventDefault();
        const templateId = e.dataTransfer.getData('templateId');
        if (templateId && onMoveTemplate) {
            onMoveTemplate(templateId, targetFolderId);
        }
        setDragOverFolderId(null);
    };

    const handleDragOver = (e: React.DragEvent, folderId: string | number | null | 'root') => {
        e.preventDefault();
        setDragOverFolderId(folderId);
    };

    const handleDragLeave = () => {
        setDragOverFolderId(null);
    };

    return (
        <aside className="w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark hidden lg:flex">
            <div className="p-6 flex items-center gap-3">
                <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">auto_awesome_motion</span>
                </div>
                <div>
                    <h1 className="text-base font-bold leading-none dark:text-white">SKY Pro</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Editor De Encartes</p>
                </div>
            </div>
            <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                <a onClick={(e) => { e.preventDefault(); onGoToDashboard(); }} className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-[22px]">dashboard</span>
                    <span className="text-sm font-medium">Dashboard</span>
                </a>
                <a onClick={(e) => { e.preventDefault(); onGoToDashboard(); }} className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-[22px]">folder</span>
                    <span className="text-sm font-medium">Meus Projetos</span>
                </a>

                {/* Templates Section with Submenu */}
                <div>
                    <button
                        onClick={() => {
                            setIsTemplatesExpanded(!isTemplatesExpanded);
                            if (onSelectFolder) onSelectFolder(null);
                        }}
                        onDrop={(e) => handleDrop(e, null)}
                        onDragOver={(e) => handleDragOver(e, 'root')}
                        onDragLeave={handleDragLeave}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg transition-all ${dragOverFolderId === 'root'
                            ? 'bg-green-100 dark:bg-green-900/30 ring-2 ring-green-500'
                            : currentFolderId === null
                                ? 'bg-primary/10 text-primary'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: currentFolderId === null ? "'FILL' 1" : "'FILL' 0" }}>grid_view</span>
                            <span className="text-sm font-medium">Templates</span>
                        </div>
                        <span className={`material-symbols-outlined text-sm transition-transform ${isTemplatesExpanded ? 'rotate-180' : ''}`}>
                            expand_more
                        </span>
                    </button>

                    {/* Folder Submenu */}
                    {isTemplatesExpanded && folders.length > 0 && (
                        <div className="ml-6 mt-1 space-y-0.5 border-l-2 border-slate-200 dark:border-slate-700 pl-3">
                            {folders.map(folder => (
                                <button
                                    key={folder.id}
                                    onClick={() => onSelectFolder && onSelectFolder(folder.id)}
                                    onDrop={(e) => handleDrop(e, folder.id)}
                                    onDragOver={(e) => handleDragOver(e, folder.id)}
                                    onDragLeave={handleDragLeave}
                                    className={`w-full flex items-center justify-between gap-3 px-3 py-1.5 rounded-lg text-left transition-all group/folder ${dragOverFolderId === folder.id
                                        ? 'bg-green-100 dark:bg-green-900/30 ring-2 ring-green-500'
                                        : currentFolderId === folder.id
                                            ? 'bg-primary/10 text-primary font-medium'
                                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    <div className="flex-1 flex items-center gap-2 overflow-hidden">
                                        <span className="material-symbols-outlined text-[18px]">folder</span>
                                        <span className="text-xs truncate">{folder.name}</span>
                                    </div>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (onDeleteFolder) onDeleteFolder(folder.id);
                                        }}
                                        className="opacity-0 group-hover/folder:opacity-100 p-1 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 rounded transition-all"
                                        title="Excluir Pasta"
                                    >
                                        <span className="material-symbols-outlined text-sm">delete</span>
                                    </button>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <a href="#" onClick={(e) => { e.preventDefault(); onGoToPreferences(); }} className="flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    <span className="material-symbols-outlined text-[22px]">settings</span>
                    <span className="text-sm font-medium">Configurações</span>
                </a>
            </nav>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 relative">
                {isMenuOpen && (
                    <div className="absolute bottom-full left-4 bg-white dark:bg-slate-900 border-2 border-black dark:border-white w-56 mb-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] z-50 overflow-hidden">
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
                        className="size-9 rounded-full bg-slate-300 bg-cover bg-center ring-2 ring-white dark:ring-slate-700 shadow-sm"
                        style={{ backgroundImage: `url('${userSettings?.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3Rvpw7mYBZUOnqnrqwraaUfnxSuHiluRj0ws6cdiUOmF2hakxClBlcia5pR6PsWrz3cA7kUH7TYLSdwWQ6fCsoxn_fPejucnsX4kJsGaEs4GxcBraEYBdVfUDpD4LxjjJ7LDEVKk97zt3t3sc1u-sWJ7gxlulGGRaqH9bqXDgb6NHnkZ3pqfBOYDlAYqMBhxVK-wb9bMdDgYz3THvaNa_G68zX3wOOnZE5Fxn053iOYwhB3kLuOJ8nw3DPnDx61hx3CO-oSJqwPw'}')` }}
                    ></div>
                    <div className="overflow-hidden flex-1">
                        <p className="text-xs font-semibold truncate dark:text-white">{userSettings?.fullName || 'Sidinei Mendes'}</p>
                        <p className="text-[10px] text-slate-500 truncate">{userSettings?.planName || 'Plano Profissional'}</p>
                    </div>
                    <span className={`material-symbols-outlined text-slate-400 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`}>expand_more</span>
                </div>
            </div>
        </aside>
    );
};

export default TemplateSidebar;