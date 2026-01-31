
import React from 'react';

const PrecisionEditorStatusBar: React.FC = () => {
    return (
        <footer className="h-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between z-40">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-primary">
                    <span className="material-symbols-outlined text-[14px]">grid_on</span>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Grade: 20px ativa</span>
                </div>
                <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-[10px] text-slate-400">Posição X: <span className="text-slate-900 dark:text-slate-200 font-mono">450px</span> | Y: <span className="text-slate-900 dark:text-slate-200 font-mono">240px</span></span>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-400 italic">Diagramação profissional habilitada • Modo Magnético Ativo</span>
            </div>
        </footer>
    );
};

export default PrecisionEditorStatusBar;
