
import React from 'react';

const PrecisionEditorToolbar: React.FC = () => {
    return (
        <aside className="w-16 flex flex-col items-center py-4 gap-4 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-30">
            <button className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Seleção">
                <span className="material-symbols-outlined">touch_app</span>
            </button>
            <button className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Biblioteca de Produtos">
                <span className="material-symbols-outlined">inventory_2</span>
            </button>
            <button className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="QR Code Dinâmico">
                <span className="material-symbols-outlined">qr_code_2</span>
            </button>
            <button className="p-3 bg-primary/10 text-primary rounded-xl" title="Layouts">
                <span className="material-symbols-outlined">grid_view</span>
            </button>
            <div className="w-8 h-[1px] bg-slate-200 dark:bg-slate-800 my-2"></div>
            <button className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Configurações">
                <span className="material-symbols-outlined">settings</span>
            </button>
        </aside>
    );
};

export default PrecisionEditorToolbar;
