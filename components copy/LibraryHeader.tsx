
import React from 'react';

interface LibraryHeaderProps {
    onGoToDashboard: () => void;
    onGoToTemplates: () => void;
    onNewItem: () => void;
    userSettings: import('../services/settingsService').UserSettings | null;
}

const LibraryHeader: React.FC<LibraryHeaderProps> = ({ onGoToDashboard, onGoToTemplates, onNewItem, userSettings }) => {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-10 py-3">
            <div className="flex items-center gap-8">
                <a href="#" onClick={(e) => { e.preventDefault(); onGoToDashboard() }} className="flex items-center gap-4 text-primary">
                    <div className="size-8">
                        <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"></path>
                        </svg>
                    </div>
                    <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">SKY Pro</h2>
                </a>
                <div className="hidden md:flex items-center gap-6 ml-4">
                    <a onClick={(e) => { e.preventDefault(); onGoToDashboard(); }} className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors cursor-pointer">Dashboard</a>
                    <a href="#" className="text-primary text-sm font-bold border-b-2 border-primary pb-1 cursor-pointer">Biblioteca</a>
                    <a onClick={(e) => { e.preventDefault(); onGoToTemplates(); }} className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors cursor-pointer">Modelos</a>
                </div>
            </div>
            <div className="flex flex-1 justify-end gap-6 items-center">
                <button onClick={onNewItem} className="hidden sm:flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold shadow-sm hover:bg-blue-600 transition-all">
                    <span className="truncate">Novo Produto</span>
                </button>
                <div className="flex items-center gap-2">
                    <div
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9 border-2 border-slate-200 dark:border-slate-700 shadow-sm"
                        style={{ backgroundImage: `url("${userSettings?.avatarUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3Rvpw7mYBZUOnqnrqwraaUfnxSuHiluRj0ws6cdiUOmF2hakxClBlcia5pR6PsWrz3cA7kUH7TYLSdwWQ6fCsoxn_fPejucnsX4kJsGaEs4GxcBraEYBdVfUDpD4LxjjJ7LDEVKk97zt3t3sc1u-sWJ7gxlulGGRaqH9bqXDgb6NHnkZ3pqfBOYDlAYqMBhxVK-wb9bMdDgYz3THvaNa_G68zX3wOOnZE5Fxn053iOYwhB3kLuOJ8nw3DPnDx61hx3CO-oSJqwPw'}')` }}
                    ></div>
                </div>
            </div>
        </header>
    );
};
export default LibraryHeader;
