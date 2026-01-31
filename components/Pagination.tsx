
import React from 'react';

interface PaginationProps {
    shown: number;
    total: number;
}

const Pagination: React.FC<PaginationProps> = ({ shown, total }) => {
    return (
        <div className="mt-12 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-6 pb-12">
            <p className="text-sm text-text-muted-light">
                Mostrando <span className="font-medium text-text-light dark:text-white">{shown}</span> de <span className="font-medium text-text-light dark:text-white">{total}</span> projetos
            </p>
            <div className="flex gap-2">
                <button 
                    className="px-4 py-2 text-sm font-medium border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 text-text-muted-light cursor-not-allowed" 
                    disabled
                >
                    Anterior
                </button>
                <button 
                    className="px-4 py-2 text-sm font-medium border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 text-text-light dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
                >
                    Próximo
                </button>
            </div>
        </div>
    );
};

export default Pagination;
