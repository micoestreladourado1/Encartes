
import React from 'react';

interface LayerEditorStatusBarProps {
    layerCount: number;
}

const LayerEditorStatusBar: React.FC<LayerEditorStatusBarProps> = ({ layerCount }) => {
    return (
        <footer className="h-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between z-40">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-primary">
                    <span className="material-symbols-outlined text-[14px]">grid_on</span>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Grade: 20px ativa</span>
                </div>
                <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-[10px] text-slate-400">Posição X: <span className="text-slate-900 dark:text-slate-200 font-mono">450px</span> | Y: <span className="text-slate-900 dark:text-slate-200 font-mono">240px</span></span>
                 <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-[10px] text-slate-400">Camadas: <span className="text-slate-900 dark:text-slate-200 font-bold">{layerCount} Ativas</span></span>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-400 italic">Modo Gestão de Camadas Ativado</span>
            </div>
        </footer>
    );
};

export default LayerEditorStatusBar;
