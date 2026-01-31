
import React from 'react';

interface SchedulerHeaderProps {
    onGoToDashboard: () => void;
    onGoToPreferences: () => void;
    onConnectAccount: () => void;
    userSettings: import('../services/settingsService').UserSettings | null;
}

const SchedulerHeader: React.FC<SchedulerHeaderProps> = ({ onGoToDashboard, onGoToPreferences, onConnectAccount, userSettings }) => {
    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3 sticky top-0 z-50">
            <div className="flex items-center gap-8">
                <div className="flex items-center gap-4 text-primary">
                    <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
                        <span className="material-symbols-outlined text-primary">campaign</span>
                    </div>
                    <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Agendamento</h2>
                </div>
                <nav className="hidden md:flex items-center gap-6">
                    <a onClick={(e) => { e.preventDefault(); onGoToDashboard(); }} className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors cursor-pointer">Dashboard</a>
                    <a onClick={(e) => { e.preventDefault(); onGoToDashboard(); }} className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors cursor-pointer">Encartes</a>
                    <a className="text-primary text-sm font-bold border-b-2 border-primary py-1" href="#">Agendamentos</a>
                    <a onClick={(e) => { e.preventDefault(); onGoToPreferences(); }} className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium transition-colors cursor-pointer">Configurações</a>
                </nav>
            </div>
            <div className="flex flex-1 justify-end gap-4 items-center">
                <label className="hidden lg:flex flex-col min-w-40 !h-10 max-w-64">
                    <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="text-slate-500 flex items-center justify-center pl-3">
                            <span className="material-symbols-outlined text-sm">search</span>
                        </div>
                        <input className="form-input flex w-full border-none bg-transparent focus:ring-0 text-sm placeholder:text-slate-400" placeholder="Buscar agendamentos..." />
                    </div>
                </label>
                <button
                    onClick={onConnectAccount}
                    className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold transition-opacity hover:opacity-90"
                >
                    <span className="truncate">Conectar Nova Conta</span>
                </button>
                <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-slate-200 dark:border-slate-700 shadow-sm"
                    style={{ backgroundImage: `url("${userSettings?.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3Rvpw7mYBZUOnqnrqwraaUfnxSuHiluRj0ws6cdiUOmF2hakxClBlcia5pR6PsWrz3cA7kUH7TYLSdwWQ6fCsoxn_fPejucnsX4kJsGaEs4GxcBraEYBdVfUDpD4LxjjJ7LDEVKk97zt3t3sc1u-sWJ7gxlulGGRaqH9bqXDgb6NHnkZ3pqfBOYDlAYqMBhxVK-wb9bMdDgYz3THvaNa_G68zX3wOOnZE5Fxn053iOYwhB3kLuOJ8nw3DPnDx61hx3CO-oSJqwPw'}')` }}
                ></div>
            </div>
        </header>
    );
};

export default SchedulerHeader;
