
import React from 'react';
import { LibraryProduct } from '../types';

interface QuickEditorLibraryPanelProps {
    onClose: () => void;
    items: LibraryProduct[];
    onProductClick?: (product: LibraryProduct) => void;
    onDeleteItem?: (itemId: string) => void;
}

const QuickEditorLibraryPanel: React.FC<QuickEditorLibraryPanelProps> = ({ onClose, items, onProductClick, onDeleteItem }) => {
    
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, productData: any) => {
        e.dataTransfer.setData('application/json', JSON.stringify(productData));
    };

    const itemInteractionClass = onProductClick ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing';

    return (
        <div className="absolute top-12 left-20 w-[360px] bg-white dark:bg-slate-900 rounded-2xl popover-shadow border border-slate-200 dark:border-slate-800 z-50 flex flex-col max-h-[calc(100vh-120px)]">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30 rounded-t-2xl">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">inventory_2</span>
                    <h3 className="font-bold text-sm">Biblioteca de Produtos</h3>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                    <span className="material-symbols-outlined text-lg">close</span>
                </button>
            </div>
            <div className="p-4 border-b border-slate-100 dark:border-slate-800">
                 <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                    <input className="w-full pl-10 pr-4 h-10 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50" placeholder="Buscar produto..." type="text"/>
                </div>
            </div>
            <div className="p-4 flex-1 overflow-y-auto grid grid-cols-2 gap-4">
                {items.map(product => (
                    <div 
                        key={product.id}
                        draggable={!onProductClick}
                        onDragStart={(e) => handleDragStart(e, product)}
                        onClick={() => onProductClick?.(product)}
                        className={`group relative ${itemInteractionClass}`}
                    >
                        {onDeleteItem && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDeleteItem(product.id);
                                }}
                                className="absolute top-1 right-1 z-10 size-6 flex items-center justify-center bg-red-600 text-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700 active:scale-90"
                                title="Excluir da Biblioteca"
                            >
                                <span className="material-symbols-outlined text-sm">delete</span>
                            </button>
                        )}
                        <div className="aspect-square bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center p-2 group-hover:scale-105 transition-transform border-2 border-transparent group-hover:border-primary">
                            <img className="max-h-[80px]" src={product.imageUrl} alt={product.name}/>
                        </div>
                        <p className="text-[10px] text-slate-600 dark:text-slate-300 font-semibold mt-2 text-center truncate">{product.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuickEditorLibraryPanel;