
import React from 'react';
import { SavedItem } from '../types';

interface ItemSaverLibraryProps {
    savedItems: SavedItem[];
}

const LibraryItem: React.FC<{ item: SavedItem }> = ({ item }) => (
    <div className="group relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 cursor-grab hover:border-primary transition-all active:scale-95">
        <div className="flex gap-3">
            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-lg flex items-center justify-center border border-slate-100 dark:border-slate-700 p-1">
                <img alt={item.name} className="object-contain w-full h-full" src={item.imageUrl} />
            </div>
            <div className="flex-1 flex flex-col justify-center min-w-0">
                <span className="text-[9px] font-bold text-primary uppercase tracking-wider mb-1">{item.category}</span>
                <h4 className="text-[11px] font-bold text-slate-800 dark:text-slate-100 truncate">{item.name}</h4>
                <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] font-bold text-red-600">R$ {item.price}</span>
                </div>
            </div>
        </div>
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-xl flex items-center justify-center transition-opacity">
            <span className="bg-primary text-white text-[10px] px-2 py-1 rounded font-bold shadow-sm">Arrastar para Editor</span>
        </div>
    </div>
);

const ItemSaverLibrary: React.FC<ItemSaverLibraryProps> = ({ savedItems }) => {
    return (
        <aside className="w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-20">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">inventory_2</span>
                    Biblioteca
                </h3>
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    <button className="flex-1 text-[11px] font-bold py-1.5 rounded-md text-slate-500">Geral</button>
                    <button className="flex-1 text-[11px] font-bold py-1.5 rounded-md bg-white dark:bg-slate-700 text-primary shadow-sm">Meus Itens Salvos</button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {savedItems.map(item => <LibraryItem key={item.id} item={item} />)}
                <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-700 text-center">
                    <p className="text-[10px] text-slate-400 italic">Selecione um item no canvas para salvar na sua biblioteca personalizada.</p>
                </div>
            </div>
        </aside>
    );
};

export default ItemSaverLibrary;
