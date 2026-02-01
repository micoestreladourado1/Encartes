
import React from 'react';
import { UserSettings } from '../services/settingsService';

interface SidebarItemProps {
    icon: string;
    label: string;
    active?: boolean;
    href?: string;
    onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active = false, href = '#', onClick }) => {
    const activeClasses = 'bg-[#e7edf3] dark:bg-slate-700 text-text-light dark:text-text-dark';
    const inactiveClasses = 'text-text-muted-light dark:text-text-muted-dark hover:bg-slate-100 dark:hover:bg-slate-800';
    return (
        <a
            href={href}
            onClick={onClick}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${active ? activeClasses : inactiveClasses}`}
        >
            <span className="material-symbols-outlined text-xl">{icon}</span>
            <span className="text-sm font-medium">{label}</span>
        </a>
    );
}

interface SidebarProps {
    onGoToLibrary: () => void;
    onGoToTemplates: () => void;
    onGoToScheduler: () => void;
    onGoToPreferences: () => void;
    onGoToHelp: () => void;
    onLogout?: () => void;
    userSettings?: UserSettings | null; // NOVO
}

const Sidebar: React.FC<SidebarProps> = ({ onGoToLibrary, onGoToTemplates, onGoToScheduler, onGoToPreferences, onGoToHelp, onLogout, userSettings }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <aside className="w-64 flex-shrink-0 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex flex-col hidden lg:flex h-screen sticky top-0">
            {/* ... (Logo and New Encarte sections) */}
            <div className="p-6 pb-4">
                <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-primary to-primary-hover rounded-lg p-2.5 text-white shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined text-2xl">auto_awesome_motion</span>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                            <h1 className="text-text-light dark:text-white text-lg font-bold leading-tight tracking-tight">SKY Pro</h1>
                            {userSettings?.planName === 'Premium' && (
                                <span className="bg-primary/10 text-primary text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-widest border border-primary/20">Pro</span>
                            )}
                        </div>
                        <p className="text-text-muted-light dark:text-text-muted-dark text-[11px] font-medium uppercase tracking-wider">Editor De Encartes</p>
                    </div>
                </div>
            </div>

            <div className="px-4 mb-6">
                <button
                    onClick={onGoToTemplates}
                    className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-orange-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md shadow-orange-500/20 transition-all hover:-translate-y-0.5"
                >
                    <span className="material-symbols-outlined">add_circle</span>
                    Novo Encarte
                </button>
            </div>

            <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                <div className="text-xs font-semibold text-text-muted-light dark:text-text-muted-dark uppercase tracking-wider px-3 mb-2 mt-2">Menu Principal</div>
                <SidebarItem icon="dashboard" label="Meus Projetos" active={true} />
                <SidebarItem icon="layers" label="Modelos & Templates" onClick={(e) => { e.preventDefault(); onGoToTemplates(); }} />
                <SidebarItem icon="inventory_2" label="Banco de Produtos" onClick={(e) => { e.preventDefault(); onGoToLibrary(); }} />
                <SidebarItem icon="calendar_today" label="Agendamentos" onClick={(e) => { e.preventDefault(); onGoToScheduler(); }} />
                <div className="my-4 border-t border-border-light dark:border-border-dark mx-3"></div>
                <div className="text-xs font-semibold text-text-muted-light dark:text-text-muted-dark uppercase tracking-wider px-3 mb-2">Configurações</div>
                <SidebarItem icon="settings" label="Preferências" onClick={(e) => { e.preventDefault(); onGoToPreferences(); }} />
                <SidebarItem icon="help" label="Ajuda e Suporte" onClick={(e) => { e.preventDefault(); onGoToHelp(); }} />

                {/* Upgrade Banner for Free Users */}
                {userSettings?.planName !== 'Premium' && (
                    <div className="mt-6 mx-3 p-4 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-white/10 shadow-xl relative overflow-hidden group">
                        <div className="relative z-10">
                            <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Acesso Premium</p>
                            <p className="text-white text-xs font-bold leading-tight mb-3">Libere exportação e recursos exclusivos.</p>
                            <button
                                onClick={onGoToTemplates} // Redireciona para templates para iniciar fluxo
                                className="w-full py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:scale-[1.02] active:scale-95 transition-all"
                            >
                                Assinar Agora
                            </button>
                        </div>
                        {/* Decorative background */}
                        <div className="absolute -right-4 -bottom-4 size-20 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all" />
                    </div>
                )}
            </nav>

            {/* User Profile with Dropdown */}
            <div className="p-4 border-t border-border-light dark:border-border-dark relative">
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
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer group ${isMenuOpen ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <div
                        className="size-10 rounded-full bg-slate-300 bg-cover bg-center ring-2 ring-white dark:ring-slate-700 shadow-sm"
                        style={{ backgroundImage: `url('${userSettings?.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3Rvpw7mYBZUOnqnrqwraaUfnxSuHiluRj0ws6cdiUOmF2hakxClBlcia5pR6PsWrz3cA7kUH7TYLSdwWQ6fCsoxn_fPejucnsX4kJsGaEs4GxcBraEYBdVfUDpD4LxjjJ7LDEVKk97zt3t3sc1u-sWJ7gxlulGGRaqH9bqXDgb6NHnkZ3pqfBOYDlAYqMBhxVK-wb9bMdDgYz3THvaNa_G68zX3wOOnZE5Fxn053iOYwhB3kLuOJ8nw3DPnDx61hx3CO-oSJqwPw'}')` }}
                        aria-label="User profile avatar"
                    ></div>
                    <div className="overflow-hidden flex-1">
                        <p className="text-sm font-semibold truncate text-text-light dark:text-white group-hover:text-primary transition-colors">
                            {userSettings?.fullName || 'Ricardo Mendes'}
                        </p>
                        <p className="text-xs text-text-muted-light dark:text-text-muted-dark truncate">
                            {userSettings?.planName || 'Plano Profissional'}
                        </p>
                    </div>
                    <span className={`material-symbols-outlined text-text-muted-light transition-transform ${isMenuOpen ? 'rotate-180' : ''}`}>expand_more</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;