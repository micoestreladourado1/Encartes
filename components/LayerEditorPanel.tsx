
import React from 'react';
import { Layer } from '../types';

interface LayerEditorPanelProps {
    layers: Layer[];
    selectedLayerId: number | null;
    onSelectLayer: (id: number) => void;
    onToggleVisibility: (id: number) => void;
    onToggleLock: (id: number) => void;
    onReorder: (dragIndex: number, hoverIndex: number) => void;
}

const LayerItem: React.FC<{
    layer: Layer;
    isSelected: boolean;
    onSelect: () => void;
    onToggleVisibility: () => void;
    onToggleLock: () => void;
    index: number;
    onReorder: (dragIndex: number, hoverIndex: number) => void;
}> = ({ layer, isSelected, onSelect, onToggleVisibility, onToggleLock, index, onReorder }) => {
    const iconColors: { [key: string]: string } = {
        orange: 'bg-orange-100 text-orange-600',
        green: 'bg-green-100 text-green-600',
        blue: 'bg-blue-100 text-blue-600',
        slate: 'bg-slate-100 text-slate-800',
    };

    const isDraggable = !layer.isBackground;

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        if (!isDraggable) {
            e.preventDefault();
            return;
        }
        e.dataTransfer.setData('text/plain', index.toString());
        e.dataTransfer.effectAllowed = 'move';
        e.currentTarget.style.opacity = '0.5';
    };

    const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        e.currentTarget.style.opacity = '1';
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const dragIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
        if (dragIndex !== index) {
            onReorder(dragIndex, index);
        }
    };
    
    return (
        <div 
            onClick={onSelect} 
            draggable={isDraggable}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`layer-item group flex items-center gap-3 p-2 rounded-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all ${isSelected ? 'selected' : ''} ${isDraggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'}`}
        >
            {isDraggable ? (
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 drag-handle opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing">drag_indicator</span>
            ) : (
                <div className="w-6 h-6 flex-shrink-0"></div> // Placeholder for alignment
            )}
            <div className={`size-8 rounded flex items-center justify-center p-1 flex-shrink-0 ${layer.thumbnail ? 'bg-white border border-slate-200' : iconColors[layer.iconColor || 'slate']}`}>
                {layer.thumbnail ? (
                    <img alt={layer.name} className="object-contain max-h-full" src={layer.thumbnail} />
                ) : layer.isBackground ? (
                    <div className="size-full summer-gradient rounded-sm"></div>
                ) : (
                    <span className="material-symbols-outlined text-lg">{layer.icon}</span>
                )}
            </div>
            <div className="flex-1 min-w-0">
                <p className={`text-[11px] font-bold truncate ${isSelected ? 'text-primary' : 'text-slate-700 dark:text-slate-200'}`}>{layer.name}</p>
                <p className={`text-[9px] truncate ${isSelected ? 'text-primary/70' : 'text-slate-400'}`}>{layer.type}</p>
            </div>
            <div className={`flex items-center gap-1 ${isSelected ? 'text-primary' : 'text-slate-400'}`}>
                <button onClick={(e) => { e.stopPropagation(); onToggleVisibility(); }} className="p-1 hover:text-primary transition-colors" title={layer.visible ? "Ocultar camada" : "Mostrar camada"}>
                    <span className="material-symbols-outlined text-sm">{layer.visible ? 'visibility' : 'visibility_off'}</span>
                </button>
                <button onClick={(e) => { e.stopPropagation(); onToggleLock(); }} className="p-1 hover:text-primary transition-colors" title={layer.locked ? "Desbloquear camada" : "Bloquear camada"}>
                    <span className="material-symbols-outlined text-sm">{layer.locked ? 'lock' : 'lock_open'}</span>
                </button>
            </div>
        </div>
    );
};

const LayerEditorPanel: React.FC<LayerEditorPanelProps> = ({ layers, selectedLayerId, onSelectLayer, onToggleVisibility, onToggleLock, onReorder }) => {
    return (
        <aside className="w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col z-30">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-xl">layers</span>
                    Camadas
                </h3>
                <div className="flex items-center gap-1">
                    <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500" title="Nova Camada">
                        <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                    <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500" title="Excluir">
                        <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {layers.map((layer, index) => (
                    <LayerItem
                        key={layer.id}
                        layer={layer}
                        index={index}
                        isSelected={selectedLayerId === layer.id}
                        onSelect={() => onSelectLayer(layer.id)}
                        onToggleVisibility={() => onToggleVisibility(layer.id)}
                        onToggleLock={() => onToggleLock(layer.id)}
                        onReorder={onReorder}
                    />
                ))}
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/20">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Organização</span>
                    <div className="flex gap-2">
                        <button className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded border border-slate-200 dark:border-slate-700" title="Trazer para Frente">
                            <span className="material-symbols-outlined text-sm">flip_to_front</span>
                        </button>
                        <button className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded border border-slate-200 dark:border-slate-700" title="Enviar para Trás">
                            <span className="material-symbols-outlined text-sm">flip_to_back</span>
                        </button>
                    </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/10 p-3 rounded-lg border border-blue-100 dark:border-blue-900/20">
                    <p className="text-[10px] text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm">info</span>
                        Arraste as camadas para reordenar a sobreposição dos elementos.
                    </p>
                </div>
            </div>
        </aside>
    );
};

export default LayerEditorPanel;
