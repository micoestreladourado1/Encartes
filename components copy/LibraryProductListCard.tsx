
import React, { useState } from 'react';
import { RealItem } from '../types';

interface RealItemListCardProps {
    item: RealItem;
    onDelete: () => void;
    onEdit: () => void;
}

const LibraryProductListCard: React.FC<RealItemListCardProps> = ({ item, onDelete, onEdit }) => {
    const [addState, setAddState] = useState<'idle' | 'added'>('idle');

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        setAddState('added');
        setTimeout(() => setAddState('idle'), 2000);
    };

    const priceParts = item.price.split('.');
    const mainPrice = priceParts[0];
    const cents = priceParts[1] || '00';

    return (
        <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-center gap-4 hover:border-primary/50 transition-all">
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center p-1 border border-slate-100 dark:border-slate-700 flex-shrink-0">
                <img className="max-h-full max-w-full object-contain" alt={item.name} src={item.imageUrl} />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm truncate">{item.name}</h4>
                <div className="flex items-center gap-4 mt-1">
                    <span className="text-[10px] text-slate-400 font-medium">Salvo em {item.savedDate}</span>
                    <div className="flex items-center gap-1.5">
                        <span className={`size-1.5 rounded-full ${item.status === 'active' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                        <span className="text-[10px] text-slate-400 font-medium capitalize">{item.status === 'active' ? 'Ativo' : 'Inativo'}</span>
                    </div>
                </div>
            </div>
            <div className="w-40 text-right pr-4">
                 <span className="text-xs text-slate-400 uppercase font-medium">Preço</span>
                <div className="flex items-baseline gap-1 justify-end">
                    <span className="text-sm font-bold text-primary">R$</span>
                    <span className="text-2xl font-black text-primary tracking-tight">{mainPrice},{cents}</span>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <button 
                    onClick={handleAddToCart}
                    disabled={addState === 'added'}
                    className={`w-40 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm ${
                        addState === 'added' 
                        ? 'bg-green-500 text-white cursor-not-allowed' 
                        : 'bg-primary text-white hover:bg-blue-600'
                    }`}
                >
                    <span className="material-symbols-outlined text-sm">{addState === 'added' ? 'check' : 'add_circle'}</span>
                    {addState === 'added' ? 'Adicionado!' : 'Adicionar ao Encarte'}
                </button>
                <button onClick={onEdit} className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-200 hover:text-primary" title="Editar Item">
                    <span className="material-symbols-outlined text-lg">edit</span>
                </button>
                 <button onClick={onDelete} className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-200 hover:text-red-500" title="Excluir Item">
                    <span className="material-symbols-outlined text-lg">delete</span>
                </button>
            </div>
        </div>
    );
};

export default LibraryProductListCard;
