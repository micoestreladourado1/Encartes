
import React from 'react';

interface ItemSaverStatusBarProps {
    selectedItemName: string;
}

const ItemSaverStatusBar: React.FC<ItemSaverStatusBarProps> = ({ selectedItemName }) => {
    return (
        <footer className="h-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between z-40">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-primary">
                    <span className="material-symbols-outlined text-[14px]">inventory_2</span>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Biblioteca: Meus Itens Salvos ativa</span>
                </div>
                <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-[10px] text-slate-400">Item Selecionado: <span className="text-slate-900 font-bold dark:text-slate-100 uppercase tracking-tighter">{selectedItemName}</span></span>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-400 italic font-medium">Capture itens reais para reutilização rápida.</span>
            </div>
        </footer>
    );
};

export default ItemSaverStatusBar;
