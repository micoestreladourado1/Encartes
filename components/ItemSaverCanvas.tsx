
import React from 'react';

const Ruler: React.FC<{ orientation: 'horizontal' | 'vertical' }> = ({ orientation }) => {
    const marks = Array.from({ length: 15 }, (_, i) => i * 100);
    if (orientation === 'horizontal') {
        return <div className="ruler-horizontal flex-shrink-0 pl-6">{marks.map(m => <div key={m} className="w-[100px] border-r border-slate-300 dark:border-slate-700 px-1 pb-0.5">{m}</div>)}</div>;
    }
    return <div className="ruler-vertical flex-shrink-0 pt-6">{marks.map(m => <div key={m} className="h-[100px] border-b border-slate-300 dark:border-slate-700 py-1 pr-1 w-full text-right">{m}</div>)}</div>;
};

interface ItemSaverCanvasProps {
    selectedItemId: string | null;
    onSelectItem: (id: string | null) => void;
    onSaveItem: () => void;
    canvasItem: { id: string; name: string; category: string; price: string; imageUrl: string; };
}

const ItemSaverCanvas: React.FC<ItemSaverCanvasProps> = ({ selectedItemId, onSelectItem, onSaveItem, canvasItem }) => {
    const isSelected = selectedItemId === canvasItem.id;

    return (
        <main className="flex-1 overflow-hidden bg-slate-100 dark:bg-slate-950 flex flex-col relative">
            <div className="absolute top-0 left-0 z-[60] h-6 w-6 bg-[#f1f5f9] dark:bg-slate-800 border-b border-r border-slate-300 dark:border-slate-700"></div>
            <Ruler orientation="horizontal" />
            <div className="flex-1 flex overflow-hidden">
                <Ruler orientation="vertical" />
                <div className="flex-1 overflow-y-auto px-6 py-12 canvas-grid relative flex justify-center scroll-smooth">
                    <div className="bg-white shadow-2xl min-w-[600px] h-[848px] relative origin-top z-10 border border-slate-200 dark:border-slate-800">
                        {/* Header */}
                        <div className="h-48 w-full summer-gradient relative flex items-center justify-center overflow-hidden">
                            <div className="z-10 text-center text-white p-6 border-4 border-white/40 backdrop-blur-sm bg-black/10">
                                <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-none">Verão com Economia</h1>
                            </div>
                        </div>
                        {/* Product Grid */}
                        <div className="p-6 grid grid-cols-2 gap-8">
                            <div className="relative group">
                                {isSelected && (
                                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
                                        <button onClick={onSaveItem} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl border-2 border-white hover:scale-105 transition-transform whitespace-nowrap">
                                            <span className="material-symbols-outlined text-sm">save_as</span>
                                            Salvar Item Real na Biblioteca
                                        </button>
                                    </div>
                                )}
                                <div onClick={() => onSelectItem(isSelected ? null : canvasItem.id)} className={`p-4 rounded-xl relative transition-all bg-white cursor-pointer ${isSelected ? 'border-4 border-primary ring-8 ring-primary/5' : 'border-4 border-transparent'}`}>
                                    {isSelected && (
                                        <>
                                            <div className="absolute -top-2 -left-2 size-4 bg-white border-2 border-primary rounded-full z-10 cursor-nwse-resize"></div>
                                            <div className="absolute -top-2 -right-2 size-4 bg-white border-2 border-primary rounded-full z-10 cursor-nesw-resize"></div>
                                            <div className="absolute -bottom-2 -left-2 size-4 bg-white border-2 border-primary rounded-full z-10 cursor-nesw-resize"></div>
                                            <div className="absolute -bottom-2 -right-2 size-4 bg-white border-2 border-primary rounded-full z-10 cursor-nwse-resize"></div>
                                        </>
                                    )}
                                    <div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center mb-4 overflow-hidden border border-slate-100">
                                        <img alt={canvasItem.name} className="max-h-[160px] object-contain" src={canvasItem.imageUrl}/>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-[10px] font-black text-primary uppercase mb-1">Pack de Verão</p>
                                        <p className="text-sm font-bold text-slate-800 uppercase leading-tight mb-2 h-8 line-clamp-2">{canvasItem.name}</p>
                                        <div className="flex items-baseline justify-center gap-1">
                                            <span className="text-xs font-bold text-red-600">R$</span>
                                            <span className="text-4xl font-black text-red-600 tracking-tight">{canvasItem.price.split(',')[0]}</span>
                                            <span className="text-lg font-bold text-red-600">,{canvasItem.price.split(',')[1]}</span>
                                        </div>
                                        <p className="text-[9px] text-slate-400 mt-2 italic">Categoria: Bebidas Alcoólicas</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ItemSaverCanvas;
