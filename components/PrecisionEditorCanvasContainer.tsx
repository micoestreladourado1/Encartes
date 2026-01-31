
import React from 'react';

interface PrecisionEditorCanvasContainerProps {
    hGuides: number[];
    vGuides: number[];
}

const Ruler: React.FC<{ orientation: 'horizontal' | 'vertical' }> = ({ orientation }) => {
    const marks = Array.from({ length: 30 }, (_, i) => i * 100); // Create marks every 100px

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


const PrecisionEditorCanvasContainer: React.FC<PrecisionEditorCanvasContainerProps> = ({ hGuides, vGuides }) => {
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
                    
                    {/* Render Vertical Guides */}
                    {vGuides.map((pos, i) => <div key={`v-guide-${i}`} className="guide-v" style={{ left: `${pos}px` }}></div>)}
                    
                    {/* Render Horizontal Guides */}
                    {hGuides.map((pos, i) => <div key={`h-guide-${i}`} className="guide-h" style={{ top: `${pos}px` }}></div>)}

                    <div className="bg-white shadow-2xl min-w-[600px] w-[600px] h-[848px] relative origin-top z-10 border border-slate-200 dark:border-slate-700">
                        <div className="h-48 w-full summer-gradient relative flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 opacity-20 pointer-events-none">
                                <span className="material-symbols-outlined text-[200px] absolute -top-10 -left-10 text-white">wb_sunny</span>
                            </div>
                            <div className="z-10 text-center text-white p-6 border-4 border-white/40 backdrop-blur-sm bg-black/10">
                                <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-none">Verão com Economia</h1>
                                <p className="text-lg font-bold tracking-widest mt-2 bg-white text-orange-600 px-4 inline-block">AS MELHORES OFERTAS DA ESTAÇÃO</p>
                            </div>
                        </div>
                        <div className="p-6 grid grid-cols-2 gap-8">
                            <div className="border-4 border-primary p-4 rounded-xl bg-white ring-8 ring-primary/5">
                                <div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
                                    <img alt="Product" className="max-h-[160px] object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9yLyXycgsX_SerZfC1G7MjNukRUN-7PLhXPATCOsg8wlVMD8jjvxaDqBina7zn9ZmpDojvIUyeeSYgw_aRH1L_KB8sS-tLJk9hu8DlOHL8cGgGFRe0H-zEHlvbd7-QlpwnNE2FoM64uJLqo_60jdrWyQ4mCWB_VVUxxDh3WiyJhZIScRl_OFPgazLFAVNlPBjyd-SQ9MmIb_K3VttdK6_B9wPr7QDFr_Do20AgInd70YdiMyd7BqUVnuSqg5dKtSsOHpyUt9d8sRU"/>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold text-slate-800 uppercase leading-tight mb-2">Cerveja Lata 350ml - Pack c/ 12</p>
                                </div>
                            </div>
                            <div className="border-2 border-slate-100 p-4 rounded-xl bg-white">
                                <div className="w-full aspect-square bg-slate-50 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
                                    <div className="size-24 bg-slate-200 rounded-full flex items-center justify-center opacity-40">
                                        <span className="material-symbols-outlined text-4xl text-slate-400">add_photo_alternate</span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold text-slate-400 uppercase leading-tight mb-2 italic">Adicionar Produto</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default PrecisionEditorCanvasContainer;
