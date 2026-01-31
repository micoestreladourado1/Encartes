
import React from 'react';
import { CanvasItem } from '../types';

interface EditorStatusBarProps {
    selectedItem: CanvasItem | null;
}

const EditorStatusBar: React.FC<EditorStatusBarProps> = ({ selectedItem }) => {
    return (
        <footer className="h-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 items-center justify-between z-30 hidden sm:flex">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                    <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-medium text-slate-500">Documento Salvo na Nuvem</span>
                </div>
                <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-[10px] text-slate-400">Dimensões: 210 x 297 mm (A4)</span>
                 {selectedItem && (
                    <>
                        <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                        <span className="text-[10px] text-slate-400">
                            X: <span className="text-slate-900 dark:text-slate-200 font-mono">{Math.round(selectedItem.x)}</span> Y: <span className="text-slate-900 dark:text-slate-200 font-mono">{Math.round(selectedItem.y)}</span>
                        </span>
                        <span className="text-[10px] text-slate-400">
                           W: <span className="text-slate-900 dark:text-slate-200 font-mono">{Math.round(selectedItem.width)}</span> H: <span className="text-slate-900 dark:text-slate-200 font-mono">{Math.round(selectedItem.height)}</span>
                        </span>
                    </>
                 )}
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-400">Atalhos: [Ctrl+Z] Desfazer · [G] Grade</span>
            </div>
        </footer>
    );
};

export default EditorStatusBar;
