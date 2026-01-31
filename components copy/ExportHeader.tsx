
import React from 'react';

interface ExportHeaderProps {
    onGoToDashboard: () => void;
    onGoToTemplates: () => void;
}

const ExportHeader: React.FC<ExportHeaderProps> = ({ onGoToDashboard, onGoToTemplates }) => {
    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e7edf3] dark:border-slate-800 bg-white dark:bg-[#1a2632] px-10 py-3 sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <div className="text-primary size-8">
                    <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"></path>
                    </svg>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-tight text-[#0d141b] dark:text-slate-50">SKY Pro</h2>
            </div>
            <div className="flex flex-1 justify-end gap-8">
                <nav className="flex items-center gap-8">
                    <a onClick={(e) => { e.preventDefault(); onGoToDashboard(); }} className="text-sm font-medium hover:text-primary transition-colors text-[#0d141b] dark:text-slate-50 cursor-pointer">Meus Projetos</a>
                    <a onClick={(e) => { e.preventDefault(); onGoToTemplates(); }} className="text-sm font-medium hover:text-primary transition-colors text-[#0d141b] dark:text-slate-50 cursor-pointer">Modelos</a>
                    <a href="#help" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary transition-colors text-[#0d141b] dark:text-slate-50">Ajuda</a>
                </nav>
                <a href="#account" target="_blank" rel="noopener noreferrer" className="flex min-w-[120px] items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-all">
                    Minha Conta
                </a>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-slate-200 dark:border-slate-700" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBT5Mo5aRc0oMy_FLESp3oUI-wcrR1_ocEci9jr00u0LncdtWyFEhHTYk8VkPN5Ck__F066ONpZWV0wXo9QMPVbYRx21Ka8Xcl9Mu7zj6s2U2GBQtDYQW5yXDA0BPwRF6fI2D3qo_6IoiazIxBqwLyCQPB615S2CrtkwzzOegMCLGXHKhzAt6Xw1YsXNl2bljuYZwHkUY0ubhYiu4SjwnX8w-1YuRJphIjOTQxysn5UQ9WvaaOjUcIQ9unxw_rVRKf2gNaeXGbhN2yW")' }}></div>
            </div>
        </header>
    );
};

export default ExportHeader;
