
import React, { useState } from 'react';
import { CanvasItem } from '../types';

interface EditorPropertiesPanelProps {
    selectedItem: CanvasItem | null;
    onUpdateItem: (id: string, newProps: Partial<CanvasItem>) => void;
    onDeleteItem: (id: string | null) => void;
    onReorderItem: (id: string, direction: 'front' | 'back' | 'forward' | 'backward') => void;
}


const EditorPropertiesPanel: React.FC<EditorPropertiesPanelProps> = ({ selectedItem, onUpdateItem, onDeleteItem, onReorderItem }) => {
    const [activeTab, setActiveTab] = useState<'style' | 'layers'>('style');
    
    if (!selectedItem) {
        return (
             <aside className="w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex-col overflow-y-auto z-20 hidden xl:flex">
                <div className="p-5 border-b border-slate-200 dark:border-slate-800">
                    <h1 className="text-base font-bold text-slate-900 dark:text-white">Propriedades do Item</h1>
                    <p className="text-slate-500 text-xs mt-1">Nenhum item selecionado</p>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                    <span className="material-symbols-outlined text-5xl text-slate-300 dark:text-slate-600">ads_click</span>
                    <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-400">Selecione um item</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Clique em um item no encarte para ver e editar suas propriedades aqui.</p>
                </div>
            </aside>
        );
    }
    
    const handleNumberChange = (prop: keyof CanvasItem, value: string) => {
        const strippedValue = value.toString().replace(/px$/, '');
        const numValue = parseInt(strippedValue, 10);
        if (!isNaN(numValue)) {
            onUpdateItem(selectedItem.id, { [prop]: numValue } as Partial<CanvasItem>);
        } else if (strippedValue === '') {
             onUpdateItem(selectedItem.id, { [prop]: 0 } as Partial<CanvasItem>);
        }
    };
    
    const handleTextAlign = (align: 'left' | 'center' | 'right') => {
        onUpdateItem(selectedItem.id, { textAlign: align });
    }
    
    const toggleBold = () => {
        const newWeight = selectedItem.fontWeight === 'bold' ? 'normal' : 'bold';
        onUpdateItem(selectedItem.id, { fontWeight: newWeight });
    }

    const isText = selectedItem.type === 'text' && selectedItem.fontFamily !== 'Material Symbols Outlined';
    
    return (
        <aside className="w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex-col overflow-y-auto z-20 hidden xl:flex">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                 <div>
                    <h1 className="text-base font-bold text-slate-900 dark:text-white">Propriedades do Item</h1>
                    <p className="text-slate-500 text-xs mt-1">Editando: <span className="text-primary font-medium capitalize">{selectedItem.type === 'text' && selectedItem.fontFamily === 'Material Symbols Outlined' ? 'Icon' : selectedItem.type}</span></p>
                </div>
                <button 
                    onClick={() => onDeleteItem(selectedItem.id)} 
                    className="p-2 text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 rounded-lg transition-colors"
                    title="Excluir Item"
                >
                    <span className="material-symbols-outlined">delete</span>
                </button>
            </div>
            <div className="p-5 flex flex-col gap-6">
                {/* Tabs */}
                <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    <button onClick={() => setActiveTab('style')} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-semibold transition-colors ${activeTab === 'style' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                        <span className="material-symbols-outlined text-sm">palette</span> Estilo
                    </button>
                    <button onClick={() => setActiveTab('layers')} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-semibold transition-colors ${activeTab === 'layers' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                        <span className="material-symbols-outlined text-sm">layers</span> Camadas
                    </button>
                </div>

                {activeTab === 'style' && (
                    <>
                        {/* Text Properties Section */}
                        <section className={!isText ? 'opacity-50 pointer-events-none' : ''}>
                            <h3 className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-wider">Tipografia</h3>
                            <div className="flex flex-col gap-4">
                                {/* Font Select */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Família da Fonte</label>
                                    <div className="relative">
                                        <select 
                                            value={selectedItem.fontFamily || 'Inter'} 
                                            onChange={(e) => onUpdateItem(selectedItem.id, { fontFamily: e.target.value })}
                                            className="w-full h-10 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm appearance-none focus:ring-primary focus:border-primary pl-3 pr-8"
                                        >
                                            <option>Inter</option>
                                            <option>Bebas Neue</option>
                                            <option>Roboto</option>
                                            <option>Montserrat</option>
                                        </select>
                                        <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">expand_more</span>
                                    </div>
                                </div>
                                {/* Font Size Slider */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Tamanho</label>
                                        <input 
                                            type="text"
                                            value={`${selectedItem.fontSize || 16}px`}
                                            onChange={(e) => handleNumberChange('fontSize', e.target.value)}
                                            className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded w-14 text-center border-none focus:ring-1 focus:ring-primary"
                                        />
                                    </div>
                                    <div className="flex items-center gap-4 py-2">
                                    <input type="range" min="8" max="120" value={selectedItem.fontSize || 16} onChange={e => handleNumberChange('fontSize', e.target.value)} className="w-full" />
                                    </div>
                                </div>
                                {/* Alignment Controls */}
                                <div className="grid grid-cols-4 gap-2">
                                    <button onClick={() => handleTextAlign('left')} className={`p-2 border rounded-lg ${selectedItem.textAlign === 'left' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-primary'}`}><span className="material-symbols-outlined text-[18px]">format_align_left</span></button>
                                    <button onClick={() => handleTextAlign('center')} className={`p-2 border rounded-lg ${selectedItem.textAlign === 'center' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-primary'}`}><span className="material-symbols-outlined text-[18px]">format_align_center</span></button>
                                    <button onClick={() => handleTextAlign('right')} className={`p-2 border rounded-lg ${selectedItem.textAlign === 'right' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-primary'}`}><span className="material-symbols-outlined text-[18px]">format_align_right</span></button>
                                    <button onClick={toggleBold} className={`p-2 border rounded-lg ${selectedItem.fontWeight === 'bold' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-primary'}`}><span className="material-symbols-outlined text-[18px]">format_bold</span></button>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Cor do Texto</label>
                                    <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                                        <div className="relative size-6 rounded border border-slate-200 dark:border-slate-600 shadow-sm cursor-pointer" style={{backgroundColor: selectedItem.color || '#000000'}}>
                                            <input type="color" value={selectedItem.color || '#000000'} onChange={e => onUpdateItem(selectedItem.id, {color: e.target.value})} className="absolute inset-0 opacity-0 cursor-pointer"/>
                                        </div>
                                        <input className="text-xs font-mono text-slate-500 uppercase flex-1 bg-transparent border-none focus:ring-0 p-0" type="text" value={selectedItem.color || '#000000'} onChange={e => onUpdateItem(selectedItem.id, {color: e.target.value})}/>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <div className="h-px bg-slate-100 dark:bg-slate-800"></div>
                        {/* Appearance Section */}
                        <section>
                            <h3 className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-wider">Aparência</h3>
                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Cor do Fundo</label>
                                    <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                                        <div className="relative size-6 rounded border border-slate-200 dark:border-slate-600 shadow-sm cursor-pointer checkerboard-bg" style={{backgroundColor: selectedItem.backgroundColor || 'transparent'}}>
                                            <input type="color" value={selectedItem.backgroundColor || '#ffffff'} onChange={e => onUpdateItem(selectedItem.id, {backgroundColor: e.target.value})} className="absolute inset-0 opacity-0 cursor-pointer"/>
                                        </div>
                                        <input className="text-xs font-mono text-slate-500 uppercase flex-1 bg-transparent border-none focus:ring-0 p-0" type="text" value={selectedItem.backgroundColor || ''} onChange={e => onUpdateItem(selectedItem.id, {backgroundColor: e.target.value})}/>
                                        <span className="material-symbols-outlined text-slate-400 text-[18px]">colorize</span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Borda</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <input className="w-full h-10 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm text-center" type="number" value={selectedItem.borderWidth || 0} onChange={e => handleNumberChange('borderWidth', e.target.value)}/>
                                        <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                                            <div className="relative size-6 rounded border border-slate-200 dark:border-slate-600 shadow-sm cursor-pointer checkerboard-bg" style={{backgroundColor: selectedItem.borderColor || 'transparent'}}>
                                                <input type="color" value={selectedItem.borderColor || '#000000'} onChange={e => onUpdateItem(selectedItem.id, {borderColor: e.target.value})} className="absolute inset-0 opacity-0 cursor-pointer"/>
                                            </div>
                                            <input className="text-xs font-mono text-slate-500 uppercase flex-1 bg-transparent border-none focus:ring-0 p-0" type="text" value={selectedItem.borderColor || ''} onChange={e => onUpdateItem(selectedItem.id, {borderColor: e.target.value})}/>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        {(['solid', 'dashed', 'dotted'] as const).map(style => (
                                            <button 
                                                key={style}
                                                onClick={() => onUpdateItem(selectedItem.id, { borderStyle: style })}
                                                className={`flex-1 py-2 rounded-lg text-xs font-bold border capitalize transition-colors ${selectedItem.borderStyle === style ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50'}`}
                                            >
                                                {style}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {activeTab === 'layers' && (
                     <section>
                        <h3 className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-wider">Ordem das Camadas</h3>
                        <div className="grid grid-cols-2 gap-2">
                            <button onClick={() => onReorderItem(selectedItem.id, 'forward')} className="flex items-center justify-center gap-2 p-3 text-sm font-semibold rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">arrow_upward</span> Mover p/ Cima
                            </button>
                             <button onClick={() => onReorderItem(selectedItem.id, 'backward')} className="flex items-center justify-center gap-2 p-3 text-sm font-semibold rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">arrow_downward</span> Mover p/ Baixo
                            </button>
                             <button onClick={() => onReorderItem(selectedItem.id, 'front')} className="flex items-center justify-center gap-2 p-3 text-sm font-semibold rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">flip_to_front</span> Trazer p/ Frente
                            </button>
                            <button onClick={() => onReorderItem(selectedItem.id, 'back')} className="flex items-center justify-center gap-2 p-3 text-sm font-semibold rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">flip_to_back</span> Enviar p/ Trás
                            </button>
                        </div>
                    </section>
                )}
            </div>
        </aside>
    );
};
export default EditorPropertiesPanel;
