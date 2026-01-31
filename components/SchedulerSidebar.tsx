
import React from 'react';
import { QueuedFlyer } from '../types';

interface FlyerItemProps {
    flyer: QueuedFlyer;
    isArchived: boolean;
    onArchive: (id: string) => void;
    onUnarchive: (id: string) => void;
}

const FlyerItem: React.FC<FlyerItemProps> = ({ flyer, isArchived, onArchive, onUnarchive }) => {
    const handleDragStart = (e: React.DragEvent) => {
        e.dataTransfer.setData('flyerId', flyer.id);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleToggleArchive = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isArchived) {
            onUnarchive(flyer.id);
        } else {
            onArchive(flyer.id);
        }
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            className="group relative cursor-move bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary transition-all shadow-sm active:cursor-grabbing active:opacity-70"
        >
            <button
                onClick={handleToggleArchive}
                title={isArchived ? 'Restaurar' : 'Arquivar'}
                className="absolute top-2 right-2 z-10 size-7 flex items-center justify-center bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm rounded-full text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-slate-800 dark:hover:text-white opacity-0 group-hover:opacity-100 transition-all"
            >
                <span className="material-symbols-outlined text-sm">{isArchived ? 'unarchive' : 'archive'}</span>
            </button>
            <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg mb-3 pointer-events-none" style={{ backgroundImage: `url("${flyer.imageUrl}")` }}></div>
            <div>
                <p className="text-slate-900 dark:text-white text-sm font-bold truncate pointer-events-none">{flyer.title}</p>
                <p className="text-slate-500 text-[11px] flex items-center gap-1 mt-1 pointer-events-none">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> Criado {flyer.createdAt}
                </p>
            </div>
        </div>
    );
};

interface SchedulerSidebarProps {
    flyers: QueuedFlyer[];
    view: 'queue' | 'archived';
    onToggleView: () => void;
    onArchiveFlyer: (id: string) => void;
    onUnarchiveFlyer: (id: string) => void;
    onAddFlyer: (projectId: number) => void;
    onOpenAddModal: () => void;
    userSettings?: import('../services/settingsService').UserSettings | null;
    onLogout?: () => void;
    onGoToPreferences: () => void;
}

const SchedulerSidebar: React.FC<SchedulerSidebarProps> = ({ flyers, view, onToggleView, onArchiveFlyer, onUnarchiveFlyer, onOpenAddModal, userSettings, onLogout, onGoToPreferences }) => {
    const isArchivedView = view === 'archived';
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <aside className="w-80 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto">
            <div className="p-6">
                <div className="flex flex-col mb-6">
                    <h1 className="text-slate-900 dark:text-white text-lg font-bold">
                        {isArchivedView ? 'Encartes Arquivados' : 'Fila de Postagens'}
                    </h1>
                    <p className="text-slate-500 text-xs mt-1">
                        {isArchivedView ? 'Arraste para o calendário para restaurar' : 'Arraste os encartes para o calendário'}
                    </p>
                </div>
                <div className="space-y-4">
                    {flyers.map(flyer => (
                        <FlyerItem
                            key={flyer.id}
                            flyer={flyer}
                            isArchived={isArchivedView}
                            onArchive={onArchiveFlyer}
                            onUnarchive={onUnarchiveFlyer}
                        />
                    ))}
                    {!isArchivedView && (
                        <div
                            onClick={onOpenAddModal}
                            className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all"
                        >
                            <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-4xl mb-2">add_photo_alternate</span>
                            <p className="text-slate-400 text-xs">Adicionar projeto à fila</p>
                        </div>
                    )}
                    {isArchivedView && flyers.length === 0 && (
                        <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                            <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-4xl mb-2">inventory_2</span>
                            <p className="text-slate-400 text-xs font-semibold">Nenhum encarte arquivado</p>
                            <p className="text-slate-400 text-xs mt-1">Sua lixeira está vazia.</p>
                        </div>
                    )}
                </div>
            </div>
            <div className="mt-auto p-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
                <button onClick={onToggleView} className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg h-12 font-bold hover:bg-slate-200 transition-colors">
                    <span className="material-symbols-outlined">{isArchivedView ? 'move_to_inbox' : 'archive'}</span>
                    {isArchivedView ? 'Voltar para a Fila' : 'Arquivados'}
                </button>

                <button onClick={(e) => { e.preventDefault(); onGoToPreferences(); }} className="w-full flex items-center justify-center gap-2 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 rounded-lg h-12 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined">settings</span>
                    Configurações
                </button>

                {/* Profile Section */}
                <div className="relative pt-4 border-t border-slate-100 dark:border-slate-800">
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
            </div>
        </aside>
    );
};

export default SchedulerSidebar;
