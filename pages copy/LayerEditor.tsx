
import React, { useState } from 'react';
import { Project, Layer } from '../types';
import LayerEditorHeader from '../components/LayerEditorHeader';
import LayerEditorToolbar from '../components/LayerEditorToolbar';
import LayerEditorPanel from '../components/LayerEditorPanel';
import LayerEditorStatusBar from '../components/LayerEditorStatusBar';
import LayerEditorCanvasContainer from '../components/LayerEditorCanvasContainer';

const initialLayers: Layer[] = [
    { id: 1, name: 'Selo - Verão Economia', type: 'Elemento Gráfico', icon: 'workspace_premium', iconColor: 'orange', visible: true, locked: false },
    { id: 2, name: 'Cerveja Lata 350ml', type: 'Imagem de Produto', icon: 'image', thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9yLyXycgsX_SerZfC1G7MjNukRUN-7PLhXPATCOsg8wlVMD8jjvxaDqBina7zn9ZmpDojvIUyeeSYgw_aRH1L_KB8sS-tLJk9hu8DlOHL8cGgGFRe0H-zEHlvbd7-QlpwnNE2FoM64uJLqo_60jdrWyQ4mCWB_VVUxxDh3WiyJhZIScRl_OFPgazLFAVNlPBjyd-SQ9MmIb_K3VttdK6_B9wPr7QDFr_Do20AgInd70YdiMyd7BqUVnuSqg5dKtSsOHpyUt9d8sRU', visible: true, locked: false },
    { id: 3, name: 'Preço - R$ 34,90', type: 'Texto Numérico', icon: 'tag', iconColor: 'green', visible: true, locked: false },
    { id: 4, name: 'Título Cabeçalho', type: 'Texto Editável', icon: 'text_fields', iconColor: 'blue', visible: false, locked: true },
    { id: 5, name: 'QR Code Dinâmico', type: 'Mídia Interativa', icon: 'qr_code_2', iconColor: 'slate', visible: true, locked: false },
    { id: 6, name: 'Plano de Fundo', type: 'Fundo Degradê', icon: 'texture', iconColor: 'slate', isBackground: true, visible: true, locked: true },
];

interface LayerEditorProps {
    project: Project;
    onGoBack: () => void;
    onGoToExport: () => void;
    onGoToPreview: () => void;
}

const LayerEditor: React.FC<LayerEditorProps> = ({ project, onGoBack, onGoToExport, onGoToPreview }) => {
    const [layers, setLayers] = useState<Layer[]>(initialLayers);
    const [selectedLayerId, setSelectedLayerId] = useState<number | null>(2);

    const handleToggleVisibility = (id: number) => {
        setLayers(prevLayers =>
            prevLayers.map(layer =>
                layer.id === id ? { ...layer, visible: !layer.visible } : layer
            )
        );
    };

    const handleToggleLock = (id: number) => {
        setLayers(prevLayers =>
            prevLayers.map(layer =>
                layer.id === id ? { ...layer, locked: !layer.locked } : layer
            )
        );
    };

    const handleReorderLayers = (dragIndex: number, hoverIndex: number) => {
        setLayers(prevLayers => {
            const reorderedLayers = [...prevLayers];
            const [removed] = reorderedLayers.splice(dragIndex, 1);
            reorderedLayers.splice(hoverIndex, 0, removed);
            return reorderedLayers;
        });
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-hidden h-screen flex flex-col">
            <LayerEditorHeader project={project} onGoBack={onGoBack} onGoToExport={onGoToExport} onGoToPreview={onGoToPreview} />
            <div className="flex flex-1 overflow-hidden relative">
                <LayerEditorToolbar />
                <LayerEditorCanvasContainer 
                    layers={layers}
                    selectedLayerId={selectedLayerId}
                    onSelectLayer={setSelectedLayerId}
                />
                <LayerEditorPanel
                    layers={layers}
                    selectedLayerId={selectedLayerId}
                    onSelectLayer={setSelectedLayerId}
                    onToggleVisibility={handleToggleVisibility}
                    onToggleLock={handleToggleLock}
                    onReorder={handleReorderLayers}
                />
            </div>
            <LayerEditorStatusBar layerCount={layers.filter(l => l.visible).length} />
        </div>
    );
};

export default LayerEditor;
