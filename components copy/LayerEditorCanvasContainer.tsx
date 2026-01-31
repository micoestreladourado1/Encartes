
import React from 'react';
import { Layer } from '../types';

const Ruler: React.FC<{ orientation: 'horizontal' | 'vertical' }> = ({ orientation }) => {
    const marks = Array.from({ length: 30 }, (_, i) => i * 100);

    if (orientation === 'horizontal') {
        return (
             <div className="ruler-horizontal flex-shrink-0 pl-6 flex">
                {marks.map(mark => (
                    <div key={mark} className="w-[100px] border-r border-slate-300 dark:border-slate-600 px-1 pb-0.5 flex items-end">
                        {mark}
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="ruler-vertical flex-shrink-0 pt-6 flex flex-col">
            {marks.map(mark => (
                <div key={mark} className="h-[100px] border-b border-slate-300 dark:border-slate-600 py-1 pr-1 w-full flex justify-end">
                    {mark}
                </div>
            ))}
        </div>
    );
}

interface LayerEditorCanvasContainerProps {
    layers: Layer[];
    selectedLayerId: number | null;
    onSelectLayer: (id: number | null) => void;
}


const LayerEditorCanvasContainer: React.FC<LayerEditorCanvasContainerProps> = ({ layers, selectedLayerId, onSelectLayer }) => {
    const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onSelectLayer(null);
        }
    };

    return (
        <main className="flex-1 overflow-hidden bg-slate-100 dark:bg-slate-950 flex flex-col relative">
            <div className="absolute top-0 left-0 z-[60] ruler-corner group flex items-center justify-center">
                <button className="text-slate-500 dark:text-slate-300 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-base">settings_suggest</span>
                </button>
            </div>
            <Ruler orientation="horizontal" />
            <div className="flex-1 flex overflow-hidden">
                <Ruler orientation="vertical" />
                <div className="flex-1 overflow-y-auto px-6 py-12 canvas-grid relative flex justify-center items-start scroll-smooth">
                    <div 
                        className="bg-white shadow-2xl min-w-[600px] w-[600px] h-[848px] relative origin-top z-10 border border-slate-200 dark:border-slate-700"
                        onClick={handleCanvasClick}
                    >
                        {[...layers].reverse().map(layer => {
                            if (!layer.visible) return null;

                            const isSelected = layer.id === selectedLayerId;
                            const selectClass = isSelected ? 'border-2 border-primary ring-2 ring-primary/20' : 'border-2 border-transparent';
                            const lockClass = layer.locked ? 'pointer-events-none' : '';
                            const interactionClass = layer.isBackground ? 'pointer-events-none' : 'cursor-pointer';

                            switch (layer.id) {
                                case 1: // Selo - Verão Economia
                                    return (
                                        <div 
                                            key={layer.id} 
                                            onClick={(e) => { e.stopPropagation(); if (!layer.locked) onSelectLayer(layer.id); }}
                                            className={`absolute p-1 ${selectClass} ${lockClass} ${interactionClass}`}
                                            style={{ top: '20px', left: '20px' }}
                                        >
                                           <div className="bg-amber-400 text-slate-900 font-black p-4 rounded-md shadow-lg -rotate-6">
                                                VERÃO COM ECONOMIA
                                            </div>
                                        </div>
                                    );
                                case 2: // Cerveja Lata 350ml
                                     return (
                                        <div
                                            key={layer.id}
                                            onClick={(e) => { e.stopPropagation(); if (!layer.locked) onSelectLayer(layer.id); }}
                                            className={`absolute p-4 rounded-xl bg-white ${selectClass} ${lockClass} ${interactionClass}`}
                                            style={{ top: '240px', left: '100px', width: '250px' }}
                                        >
                                            <div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
                                                <img alt={layer.name} className="max-h-[160px] object-contain" src={layer.thumbnail}/>
                                            </div>
                                            <p className="text-sm text-center font-bold text-slate-800 uppercase leading-tight mb-2 h-8 line-clamp-2">{layer.name}</p>
                                        </div>
                                    );
                                case 3: // Preço - R$ 34,90
                                    return (
                                         <div
                                            key={layer.id}
                                            onClick={(e) => { e.stopPropagation(); if (!layer.locked) onSelectLayer(layer.id); }}
                                            className={`absolute p-2 ${selectClass} ${lockClass} ${interactionClass}`}
                                            style={{ top: '500px', left: '100px', width: '250px' }}
                                        >
                                            <div className="flex items-baseline justify-center gap-1">
                                                <span className="text-xs font-bold text-red-600">R$</span>
                                                <span className="text-4xl font-black text-red-600">34</span>
                                                <span className="text-lg font-bold text-red-600">,90</span>
                                            </div>
                                        </div>
                                    );
                                case 4: // Título Cabeçalho (initially hidden)
                                     return (
                                        <div
                                            key={layer.id}
                                            onClick={(e) => { e.stopPropagation(); if (!layer.locked) onSelectLayer(layer.id); }}
                                            className={`absolute w-full ${selectClass} ${lockClass} ${interactionClass}`}
                                            style={{ top: '40px' }}
                                        >
                                             <div className="z-10 text-center text-white p-6 border-4 border-white/40 backdrop-blur-sm bg-black/10">
                                                <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-none">Verão com Economia</h1>
                                            </div>
                                        </div>
                                    );
                                case 5: // QR Code Dinâmico
                                    return (
                                         <div
                                            key={layer.id}
                                            onClick={(e) => { e.stopPropagation(); if (!layer.locked) onSelectLayer(layer.id); }}
                                            className={`absolute p-2 bg-white rounded-md ${selectClass} ${lockClass} ${interactionClass}`}
                                            style={{ bottom: '20px', right: '20px' }}
                                        >
                                            <span className="material-symbols-outlined text-6xl">qr_code_2</span>
                                        </div>
                                    );
                                case 6: // Plano de Fundo
                                    return (
                                        <div key={layer.id} className={`absolute inset-0 h-full w-full ${interactionClass}`}>
                                            <div className="h-48 w-full summer-gradient"></div>
                                        </div>
                                    );
                                default:
                                    return null;
                            }
                        })}
                    </div>
                </div>
            </div>
        </main>
    );
};

export default LayerEditorCanvasContainer;
