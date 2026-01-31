
import React, { useState } from 'react';
import { Project, Layer, SavedItem } from '../types';
import ItemSaverHeader from '../components/ItemSaverHeader';
import ItemSaverToolbar from '../components/ItemSaverToolbar';
import ItemSaverLibrary from '../components/ItemSaverLibrary';
import ItemSaverCanvas from '../components/ItemSaverCanvas';
import LayerEditorPanel from '../components/LayerEditorPanel';
import ItemSaverStatusBar from '../components/ItemSaverStatusBar';

// Mock data for canvas items (can be extended)
const canvasItems = [
    {
        id: 'cerveja-123',
        name: 'Cerveja Lata 350ml - Pack c/ 12',
        category: 'Cervejas',
        price: '34,90',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9yLyXycgsX_SerZfC1G7MjNukRUN-7PLhXPATCOsg8wlVMD8jjvxaDqBina7zn9ZmpDojvIUyeeSYgw_aRH1L_KB8sS-tLJk9hu8DlOHL8cGgGFRe0H-zEHlvbd7-QlpwnNE2FoM64uJLqo_60jdrWyQ4mCWB_VVUxxDh3WiyJhZIScRl_OFPgazLFAVNlPBjyd-SQ9MmIb_K3VttdK6_B9wPr7QDFr_Do20AgInd70YdiMyd7BqUVnuSqg5dKtSsOHpyUt9d8sRU'
    }
];

// Mock data for layers panel
const initialLayers: Layer[] = [
    { id: 1, name: 'Selo - Verão Economia', type: 'Elemento Gráfico', icon: 'workspace_premium', iconColor: 'orange', visible: true, locked: false },
    { id: 2, name: 'Cerveja Lata 350ml', type: 'Imagem de Produto', icon: 'image', thumbnail: canvasItems[0].imageUrl, visible: true, locked: false },
    { id: 3, name: 'Preço - R$ 34,90', type: 'Texto Numérico', icon: 'tag', iconColor: 'green', visible: true, locked: false },
    { id: 4, name: 'Título Cabeçalho', type: 'Texto Editável', icon: 'text_fields', iconColor: 'blue', visible: false, locked: true },
    { id: 5, name: 'Plano de Fundo', type: 'Fundo Degradê', icon: 'texture', iconColor: 'slate', isBackground: true, visible: true, locked: true },
];

// Mock data for the library panel
const initialSavedItems: SavedItem[] = [
    { id: 'coke-456', name: 'Refrigerante Coca-Cola 2L', category: 'Bebidas', price: '10,99', imageUrl: 'https://d2rfo6yapuixuu.cloudfront.net/95018/pictures/2021/08/23/17/57/31/347_11945.png' },
    { id: 'cerveja-789', name: 'Cerveja Lata 350ml - Pack c/ 12', category: 'Cervejas', price: '34,90', imageUrl: canvasItems[0].imageUrl },
];

interface ItemSaverEditorProps {
    project: Project;
    onGoBack: () => void;
    onGoToExport: () => void;
    onGoToPreview: () => void;
}

const ItemSaverEditor: React.FC<ItemSaverEditorProps> = ({ project, onGoBack, onGoToExport, onGoToPreview }) => {
    const [layers, setLayers] = useState<Layer[]>(initialLayers);
    const [selectedLayerId, setSelectedLayerId] = useState<number | null>(2);
    const [selectedItemId, setSelectedItemId] = useState<string | null>('cerveja-123');
    const [savedItems, setSavedItems] = useState<SavedItem[]>(initialSavedItems);

    const handleToggleVisibility = (id: number) => {
        setLayers(prev => prev.map(layer => layer.id === id ? { ...layer, visible: !layer.visible } : layer));
    };

    const handleToggleLock = (id: number) => {
        setLayers(prev => prev.map(layer => layer.id === id ? { ...layer, locked: !layer.locked } : layer));
    };

    const handleSaveItem = () => {
        const itemToSave = canvasItems.find(item => item.id === selectedItemId);
        if (itemToSave) {
            const newItem: SavedItem = {
                ...itemToSave,
                id: `saved-${Date.now()}`,
                name: `${itemToSave.name} (Salvo)`
            };
            setSavedItems(prev => [...prev, newItem]);
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-hidden h-screen flex flex-col">
            <ItemSaverHeader project={project} onGoBack={onGoBack} onGoToExport={onGoToExport} onGoToPreview={onGoToPreview} />
            <div className="flex flex-1 overflow-hidden relative">
                <ItemSaverToolbar />
                <ItemSaverLibrary savedItems={savedItems} />
                <ItemSaverCanvas
                    selectedItemId={selectedItemId}
                    onSelectItem={setSelectedItemId}
                    onSaveItem={handleSaveItem}
                    canvasItem={canvasItems[0]}
                />
                <LayerEditorPanel
                    layers={layers}
                    selectedLayerId={selectedLayerId}
                    onSelectLayer={setSelectedLayerId}
                    onToggleVisibility={handleToggleVisibility}
                    onToggleLock={handleToggleLock}
                />
            </div>
            <ItemSaverStatusBar selectedItemName={canvasItems.find(i => i.id === selectedItemId)?.name || 'Nenhum'} />
        </div>
    );
};

export default ItemSaverEditor;
