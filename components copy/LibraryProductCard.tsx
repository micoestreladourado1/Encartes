
import React, { useState } from 'react';
import { RealItem } from '../types';

interface RealItemCardProps {
    item: RealItem;
    onDelete: () => void;
    onEdit: () => void;
}

const LibraryProductCard: React.FC<RealItemCardProps> = ({ item, onDelete, onEdit }) => {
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
        <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-lg transition-all hover:border-primary/50 relative">
            <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <button onClick={onEdit} className="p-2 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-md text-slate-600 dark:text-slate-200 hover:text-primary" title="Editar Item">
                    <span className="material-symbols-outlined text-lg">edit</span>
                </button>
                 <button onClick={onDelete} className="p-2 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-md text-slate-600 dark:text-slate-200 hover:text-red-500" title="Excluir Item">
                    <span className="material-symbols-outlined text-lg">delete</span>
                </button>
            </div>
            <div className="h-56 bg-white dark:bg-slate-800 flex items-center justify-center p-0 relative overflow-hidden">
                <img className="w-full h-full object-cover" alt={item.name} src={item.imageUrl} />
                {item.hasRealImage && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-green-500 text-white text-[10px] font-bold rounded flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">check_circle</span>
                        IMAGEM REAL
                    </div>
                )}
            </div>
            <div className="p-4 space-y-3">
                <div className="space-y-1">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] text-slate-400 font-medium">Salvo em {item.savedDate}</span>
                        <span className={`size-2 rounded-full ${item.status === 'active' ? 'bg-green-500' : 'bg-slate-300'}`} title={item.status === 'active' ? 'Ativo' : 'Inativo'}></span>
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-2 h-10">{item.name}</h4>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-slate-400 uppercase font-medium">Preço na Oferta</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-sm font-bold text-primary">R$</span>
                        <span className="text-2xl font-black text-primary tracking-tight">{mainPrice},{cents}</span>
                    </div>
                </div>
                <button 
                    onClick={handleAddToCart}
                    disabled={addState === 'added'}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm ${
                        addState === 'added' 
                        ? 'bg-green-500 text-white cursor-not-allowed' 
                        : 'bg-primary text-white hover:bg-blue-600'
                    }`}
                >
                    <span className="material-symbols-outlined text-sm">{addState === 'added' ? 'check' : 'add_circle'}</span>
                    {addState === 'added' ? 'Adicionado!' : 'Adicionar ao Encarte'}
                </button>
            </div>
        </div>
    );
};

export default LibraryProductCard;
