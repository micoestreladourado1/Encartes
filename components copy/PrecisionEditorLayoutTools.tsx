
import React from 'react';

interface PrecisionEditorLayoutToolsProps {
    hGuides: number[];
    vGuides: number[];
    onRemoveHGuide: (index: number) => void;
    onRemoveVGuide: (index: number) => void;
}

const PrecisionEditorLayoutTools: React.FC<PrecisionEditorLayoutToolsProps> = ({ hGuides, vGuides, onRemoveHGuide, onRemoveVGuide }) => {
    return (
        <aside className="w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col overflow-y-auto z-30">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                <h1 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">analytics</span>
                    Ferramentas de Layout
                </h1>
                <p className="text-slate-500 text-[11px] mt-1 font-medium">Controles de alinhamento e precisão</p>
            </div>
            <div className="p-6 flex flex-col gap-6">
                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3 block">Guias Ativas</label>
                    <div className="space-y-2">
                        {vGuides.map((guide, index) => (
                             <div key={`v-${index}`} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-guide"></span>
                                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Vertical {guide}px</span>
                                </div>
                                <button onClick={() => onRemoveVGuide(index)} className="text-slate-400 hover:text-red-500"><span className="material-symbols-outlined text-sm">delete</span></button>
                            </div>
                        ))}
                        {hGuides.map((guide, index) => (
                             <div key={`h-${index}`} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-guide"></span>
                                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Horizontal {guide}px</span>
                                </div>
                                <button onClick={() => onRemoveHGuide(index)} className="text-slate-400 hover:text-red-500"><span className="material-symbols-outlined text-sm">delete</span></button>
                            </div>
                        ))}
                    </div>
                </section>
                <div className="h-px bg-slate-100 dark:bg-slate-800"></div>
                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-4 block">Alinhamento Inteligente</label>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="flex flex-col items-center gap-2 p-3 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800">
                            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">align_horizontal_center</span>
                            <span className="text-[10px] font-bold text-slate-500">CENTRALIZAR H</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 p-3 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800">
                            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">align_vertical_center</span>
                            <span className="text-[10px] font-bold text-slate-500">CENTRALIZAR V</span>
                        </button>
                    </div>
                </section>
                <div className="mt-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20">
                    <div className="flex gap-3">
                        <span className="material-symbols-outlined text-primary">info</span>
                        <div>
                            <p className="text-[11px] font-bold text-blue-800 dark:text-blue-300 mb-1">Dica de Precisão</p>
                            <p className="text-[10px] text-blue-700 dark:text-blue-400 leading-relaxed">Arraste a partir das réguas para criar novas guias magnéticas de alinhamento.</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};
export default PrecisionEditorLayoutTools;
