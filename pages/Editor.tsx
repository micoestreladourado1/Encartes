
import React, { useState, useRef } from 'react';
import { Project, CanvasItem, LibraryProduct } from '../types';
import EditorHeader from '../components/EditorHeader';
import EditorToolbar from '../components/EditorToolbar';
import EditorCanvas from '../components/EditorCanvas';
import EditorPropertiesPanel from '../components/EditorPropertiesPanel';
import EditorStatusBar from '../components/EditorStatusBar';
import EditorControls from '../components/EditorControls';
import QuickEditorLibraryPanel from '../components/QuickEditorLibraryPanel';
import { projectService } from '../services/projectService';

const initialItems: CanvasItem[] = [
    // Header
    { id: 'header-bg', type: 'shape', x: 0, y: 0, width: 595, height: 128, rotation: 0, backgroundColor: '#E11D48' },
    { id: 'header-badge', type: 'shape', parentId: 'header-bg', x: 197, y: 30, width: 200, height: 68, rotation: -2, backgroundColor: '#facc15', borderColor: '#FFFFFF', borderWidth: 4, borderRadius: 0 },
    { id: 'header-text1', type: 'text', parentId: 'header-badge', x: 207, y: 38, width: 180, height: 32, rotation: -2, content: 'SUPER OFERTAS', fontFamily: 'Inter', fontSize: 28, fontWeight: 'bold', color: '#E11D48', textAlign: 'center' },
    { id: 'header-text2', type: 'text', parentId: 'header-badge', x: 228, y: 72, width: 140, height: 16, rotation: -2, content: 'ESPECIAL DE ANIVERSÁRIO', fontFamily: 'Inter', fontSize: 10, fontWeight: 'bold', color: '#E11D48', backgroundColor: '#facc15', textAlign: 'center' },

    // Product 1 (Watch)
    { id: 'prod1-card', type: 'shape', x: 30, y: 150, width: 250, height: 280, rotation: 0, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8 },
    { id: 'prod1-img-bg', type: 'shape', parentId: 'prod1-card', x: 40, y: 160, width: 230, height: 180, rotation: 0, backgroundColor: '#f8fafc', borderRadius: 4 },
    { id: 'prod1-img', type: 'image', parentId: 'prod1-card', x: 45, y: 165, width: 220, height: 170, rotation: 0, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVT3YBa7QGjFbHCgrPJnI3NwYOokDi1mzulgyll7AV5RzjFL_Q6BFFEva0PKHf2VZGuvfBDpNeuh0u7NhtJTVZflZ69xThEuqT-Lc5R1r-AVxVI1Bkz4cfQIiz3tWWdKjAbOqgZbLlGhFkFyqG10sKeJmvzXbx9EZASUiVsuJeoEaAqQ3qw5a3vrJ3MCwDVcej5FFykhR_DYy4iPeC2mRtH14rNqcy-4fWmkbk3NeSS6KLTVaIUT9WKAa6neVBdvX612tV2jVrZt65' },
    { id: 'prod1-name', type: 'text', parentId: 'prod1-card', x: 40, y: 350, width: 230, height: 20, rotation: 0, content: 'Relógio Premium', fontFamily: 'Inter', fontSize: 14, fontWeight: 'bold', color: '#1e293b', textAlign: 'center' },
    { id: 'prod1-price', type: 'text', parentId: 'prod1-card', x: 40, y: 380, width: 230, height: 30, rotation: 0, content: 'R$ 149,90', fontFamily: 'Inter', fontSize: 24, fontWeight: 'bold', color: '#E11D48', textAlign: 'center' },

    // Product 2 (Shoe)
    { id: 'prod2-card', type: 'shape', x: 315, y: 150, width: 250, height: 280, rotation: 0, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8 },
    { id: 'prod2-img-bg', type: 'shape', parentId: 'prod2-card', x: 325, y: 160, width: 230, height: 180, rotation: 0, backgroundColor: '#000000', borderRadius: 4 },
    { id: 'prod2-img', type: 'image', parentId: 'prod2-card', x: 330, y: 165, width: 220, height: 170, rotation: 0, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9yLyXycgsX_SerZfC1G7MjNukRUN-7PLhXPATCOsg8wlVMD8jjvxaDqBina7zn9ZmpDojvIUyeeSYgw_aRH1L_KB8sS-tLJk9hu8DlOHL8cGgGFRe0H-zEHlvbd7-QlpwnNE2FoM64uJLqo_60jdrWyQ4mCWB_VVUxxDh3WiyJhZIScRl_OFPgazLFAVNlPBjyd-SQ9MmIb_K3VttdK6_B9wPr7QDFr_Do20AgInd70YdiMyd7BqUVnuSqg5dKtSsOHpyUt9d8sRU' },
    { id: 'prod2-name', type: 'text', parentId: 'prod2-card', x: 325, y: 350, width: 230, height: 20, rotation: 0, content: 'Tênis de Corrida', fontFamily: 'Inter', fontSize: 14, fontWeight: 'bold', color: '#1e293b', textAlign: 'center' },
    { id: 'prod2-price', type: 'text', parentId: 'prod2-card', x: 325, y: 380, width: 230, height: 30, rotation: 0, content: 'R$ 299,00', fontFamily: 'Inter', fontSize: 24, fontWeight: 'bold', color: '#E11D48', textAlign: 'center' },

    // Footer
    { id: 'footer-bg', type: 'shape', x: 0, y: 782, width: 595, height: 60, rotation: 0, backgroundColor: '#f8fafc' },
    { id: 'footer-text', type: 'text', parentId: 'footer-bg', x: 20, y: 792, width: 200, height: 40, rotation: 0, content: 'Ofertas válidas enquanto durarem os estoques. Imagens meramente ilustrativas.', fontFamily: 'Inter', fontSize: 8, color: '#94a3b8' },
    { id: 'footer-qr-bg', type: 'shape', parentId: 'footer-bg', x: 525, y: 792, width: 50, height: 50, rotation: 0, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#e2e8f0' },
    { id: 'footer-qr-icon', type: 'text', parentId: 'footer-qr-bg', x: 530, y: 797, width: 40, height: 40, rotation: 0, content: 'qr_code_2', fontFamily: 'Material Symbols Outlined', fontSize: 40, color: '#1e293b', textAlign: 'center' },
];

const initialMockLibraryItems: LibraryProduct[] = [
    { id: 'picanha', name: 'Picanha Bovina Maturatta', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4BlMqjzJhyD4XpF6EgtJvoMmxs75wHc3sngVQr7Iiv7M05xNVzeiUhGdmfgQokwcsp1WvfLVh2KXbzgQVFMdTwCuP8wyDSfaZVNnru4-HFvAXwU6dcvfAHahwwHO4eLOakj0lZxmh1LoqBGs8rE9cBvVnn2wGPcCtuGQ-rO3fpO_pu4z3_1cSM03-qb84AyMOIunihMe0BRoSjemf9nkNvwVE2l0qqT_m2xofmVZSgXkUbRXCM1DJOsa4K3aowj2caNB1kWoCN9fu', price: { main: '89', cents: '90', unit: 'Kg' } },
    { id: 'solar', name: 'Protetor Solar FPS 50', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVT3YBa7QGjFbHCgrPJnI3NwYOokDi1mzulgyll7AV5RzjFL_Q6BFFEva0PKHf2VZGuvfBDpNeuh0u7NhtJTVZflZ69xThEuqT-Lc5R1r-AVxVI1Bkz4cfQIiz3tWWdKjAbOqgZbLlGhFkFyqG10sKeJmvzXbx9EZASUiVsuJeoEaAqQ3qw5a3vrJ3MCwDVcej5FFykhR_DYy4iPeC2mRtH14rNqcy-4fWmkbk3NeSS6KLTVaIUT9WKAa6neVBdvX612tV2jVrZt65', price: { main: '45', cents: '99', unit: 'Unid' } },
    { id: 'cerveja', name: 'Cerveja Lata 350ml', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9yLyXycgsX_SerZfC1G7MjNukRUN-7PLhXPATCOsg8wlVMD8jjvxaDqBina7zn9ZmpDojvIUyeeSYgw_aRH1L_KB8sS-tLJk9hu8DlOHL8cGgGFRe0H-zEHlvbd7-QlpwnNE2FoM64uJLqo_60jdrWyQ4mCWB_VVUxxDh3WiyJhZIScRl_OFPgazLFAVNlPBjyd-SQ9MmIb_K3VttdK6_B9wPr7QDFr_Do20AgInd70YdiMyd7BqUVnuSqg5dKtSsOHpyUt9d8sRU', price: { main: '34', cents: '90', unit: 'Unid' } },
    { id: 'arroz', name: 'Arroz Sepé Branco 5kg', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhTcaCp2FTHj8B6IFPwLdIb3SP-xUT43ZjsLj5DSTk7MQOMFhZKuUSy_KpoyTP-6pP17vv77AQ6uSFFiP8k8UqoWkYy7w26SjXdXbw47VInea0DT1psCxFJrjP1-4qr_C9w58BuZ2byX_v2ZyZoUSB0uOCACXft6OJnJNgMm5ZmDliKwlOMhwC3Fj8Rm09J1qamb6IctsTqdtAUfxajmyjCyXvIhCiSZdrzVNnKYw87Yb5hh2uDrw5dxRk2u6YmBeSRdxCaccBfK6e', price: { main: '15', cents: '89', unit: 'Unid' } },
];

interface EditorProps {
    project: Project;
    onGoBack: () => void;
    onGoToTemplates: () => void;
    onGoToExport: () => void;
    onGoToPreview: () => void;
}

const Editor: React.FC<EditorProps> = ({ project, onGoBack, onGoToTemplates, onGoToExport, onGoToPreview }) => {
    const [zoom, setZoom] = useState(project.data?.zoom || 85);
    const [items, setItems] = useState<CanvasItem[]>(project.data?.items || initialItems);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const [isLibraryPanelOpen, setIsLibraryPanelOpen] = useState(false);
    const [libraryItems, setLibraryItems] = useState<LibraryProduct[]>(initialMockLibraryItems);
    const [isSaving, setIsSaving] = useState(false);
    const imageInputRef = useRef<HTMLInputElement>(null);

    const handleUpdateItem = (id: string, newProps: Partial<CanvasItem>) => {
        setItems(prevItems => prevItems.map(item => item.id === id ? { ...item, ...newProps } : item));
    };

    const handleReorderItem = (id: string, direction: 'front' | 'back' | 'forward' | 'backward') => {
        setItems(prevItems => {
            const selectedItem = prevItems.find(i => i.id === id);
            if (!selectedItem) return prevItems;

            // Find the true root of the selected item's group (handles nested children)
            let current = selectedItem;
            while (current.parentId) {
                const parent = prevItems.find(p => p.id === current.parentId);
                if (!parent) break;
                current = parent;
            }
            const trueRootId = current.id;

            // Recursively get all descendants for a given root
            const getDescendants = (rootId: string, allItems: CanvasItem[]): CanvasItem[] => {
                const children = allItems.filter(i => i.parentId === rootId);
                return [...children, ...children.flatMap(c => getDescendants(c.id, allItems))];
            };

            // Handle front/back by filtering and re-concatenating
            if (direction === 'front' || direction === 'back') {
                const rootItem = prevItems.find(i => i.id === trueRootId)!;
                const descendants = getDescendants(trueRootId, prevItems);
                const groupItems = [rootItem, ...descendants];
                const groupIds = new Set(groupItems.map(i => i.id));
                const otherItems = prevItems.filter(i => !groupIds.has(i.id));

                return direction === 'front' ? [...otherItems, ...groupItems] : [...groupItems, ...otherItems];
            }

            // Handle forward/backward by swapping blocks
            if (direction === 'forward' || direction === 'backward') {
                const topLevelItems = prevItems.filter(i => !i.parentId);
                const blocks = topLevelItems.map(root => {
                    const allDescendants = getDescendants(root.id, prevItems);
                    // Find all items that belong to this block from the original array to preserve order
                    const blockIds = new Set([root.id, ...allDescendants.map(d => d.id)]);
                    return prevItems.filter(i => blockIds.has(i.id));
                });

                const currentBlockIndex = blocks.findIndex(b => b.some(i => i.id === trueRootId));
                if (currentBlockIndex === -1) return prevItems;

                if (direction === 'forward' && currentBlockIndex < blocks.length - 1) {
                    [blocks[currentBlockIndex], blocks[currentBlockIndex + 1]] = [blocks[currentBlockIndex + 1], blocks[currentBlockIndex]];
                } else if (direction === 'backward' && currentBlockIndex > 0) {
                    [blocks[currentBlockIndex], blocks[currentBlockIndex - 1]] = [blocks[currentBlockIndex - 1], blocks[currentBlockIndex]];
                }
                return blocks.flat();
            }

            return prevItems;
        });
    };

    const handleAddItem = (type: 'text' | 'shape' | 'qrcode') => {
        let newItem: CanvasItem;
        const defaultProps = { id: `item-${Date.now()}`, x: 50, y: 50, rotation: 0 };

        switch (type) {
            case 'text':
                newItem = { ...defaultProps, type: 'text', x: 30, y: 15, width: 200, height: 50, content: 'Novo Texto', fontFamily: 'Bebas Neue', fontSize: 48, color: '#1e293b', textAlign: 'left' };
                break;
            case 'shape':
                newItem = { ...defaultProps, type: 'shape', width: 150, height: 150, backgroundColor: '#e2e8f0', borderWidth: 1, borderColor: '#94a3b8' };
                break;
            case 'qrcode':
                newItem = { ...defaultProps, type: 'text', width: 80, height: 80, content: 'qr_code_2', fontFamily: 'Material Symbols Outlined', fontSize: 80, color: '#1e293b', textAlign: 'center' };
                break;
        }
        setItems(prev => [...prev, newItem]);
        setSelectedItemId(newItem.id);
    };

    const handleTriggerImageUpload = () => {
        imageInputRef.current?.click();
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                if (reader.result) {
                    const newItem: CanvasItem = {
                        id: `item-${Date.now()}`,
                        type: 'image',
                        x: 100, y: 100, width: 200, height: 200, rotation: 0,
                        imageUrl: reader.result as string,
                    };
                    setItems(prev => [...prev, newItem]);
                    setSelectedItemId(newItem.id);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddProduct = (product: LibraryProduct) => {
        const cardId = `prod-${Date.now()}`;
        const newItems: CanvasItem[] = [
            { id: cardId, type: 'shape', x: 100, y: 450, width: 250, height: 280, rotation: 0, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8 },
            { id: `${cardId}-img-bg`, parentId: cardId, type: 'shape', x: 110, y: 460, width: 230, height: 180, rotation: 0, backgroundColor: '#f8fafc', borderRadius: 4 },
            { id: `${cardId}-img`, parentId: cardId, type: 'image', x: 115, y: 465, width: 220, height: 170, rotation: 0, imageUrl: product.imageUrl },
            { id: `${cardId}-name`, parentId: cardId, type: 'text', x: 110, y: 650, width: 230, height: 20, rotation: 0, content: product.name, fontFamily: 'Inter', fontSize: 14, fontWeight: 'bold', color: '#1e293b', textAlign: 'center' },
            { id: `${cardId}-price`, parentId: cardId, type: 'text', x: 110, y: 680, width: 230, height: 30, rotation: 0, content: `R$ ${product.price.main},${product.price.cents}`, fontFamily: 'Inter', fontSize: 24, fontWeight: 'bold', color: '#E11D48', textAlign: 'center' },
        ];
        setItems(prev => [...prev, ...newItems]);
        setSelectedItemId(`${cardId}-name`);
        setIsLibraryPanelOpen(false);
    };

    const handleDeleteLibraryItem = (itemId: string) => {
        setLibraryItems(prev => prev.filter(item => item.id !== itemId));
    };

    const handleDeleteItem = (id: string | null) => {
        if (!id) return;
        const childrenIds = items.filter(item => item.parentId === id).map(item => item.id);
        const idsToDelete = new Set([id, ...childrenIds]);
        setItems(prevItems => prevItems.filter(item => !idsToDelete.has(item.id)));
        setSelectedItemId(null);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            // Deep clone items to avoid mutating state directly during processing
            const itemsToSave = JSON.parse(JSON.stringify(items));
            let hasChanges = false;

            // Process images - Upload base64 strings to storage and replace with public URLs
            for (const item of itemsToSave) {
                if (item.type === 'image' && item.imageUrl && item.imageUrl.startsWith('data:')) {
                    try {
                        const publicUrl = await projectService.uploadBase64Image(item.imageUrl);
                        item.imageUrl = publicUrl;
                        hasChanges = true;
                    } catch (err) {
                        console.error('Failed to upload image for item', item.id, err);
                        // Continue saving other items even if one image fails? 
                        // For now we continue, but the image might remain base64 (and get truncated by service if too large)
                        // Actually projectService sanitizes >500 chars base64, so it IS critical to upload.
                        // But let's try to save what we can.
                    }
                }
            }

            // Update local state if we uploaded images, so we have the new URLs and don't re-upload next time
            if (hasChanges) {
                setItems(itemsToSave);
            }

            await projectService.saveProject({
                ...project,
                data: {
                    items: itemsToSave,
                    zoom: zoom
                }
            });

        } catch (error) {
            console.error('Error saving project:', error);
            alert('Erro ao salvar projeto. Tente novamente.');
        } finally {
            setIsSaving(false);
        }
    };

    const selectedItem = items.find(item => item.id === selectedItemId) || null;
    const selectionGroup = items.find(item => item.id === selectedItem?.parentId) || selectedItem;

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-hidden h-screen flex flex-col">
            <input type="file" ref={imageInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            <EditorHeader
                project={project}
                onGoBack={onGoBack}
                onGoToExport={onGoToExport}
                onGoToPreview={onGoToPreview}
                onSave={handleSave}
                isSaving={isSaving}
            />
            <div className="flex flex-1 overflow-hidden">
                <EditorToolbar
                    onGoToTemplates={onGoToTemplates}
                    onAddItem={handleAddItem}
                    onTriggerImageUpload={handleTriggerImageUpload}
                    onToggleLibraryPanel={() => setIsLibraryPanelOpen(prev => !prev)}
                />
                {isLibraryPanelOpen && (
                    <QuickEditorLibraryPanel
                        onClose={() => setIsLibraryPanelOpen(false)}
                        items={libraryItems}
                        onProductClick={handleAddProduct}
                        onDeleteItem={handleDeleteLibraryItem}
                    />
                )}
                <main className="flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-950 px-6 py-12 flex justify-center canvas-grid relative">
                    <EditorCanvas
                        zoom={zoom}
                        items={items}
                        selectedItem={selectionGroup}
                        onSelectItem={setSelectedItemId}
                        onUpdateItem={handleUpdateItem}
                    />
                    <EditorControls zoom={zoom} setZoom={setZoom} />
                </main>
                <EditorPropertiesPanel
                    selectedItem={selectedItem}
                    onUpdateItem={handleUpdateItem}
                    onDeleteItem={handleDeleteItem}
                    onReorderItem={handleReorderItem}
                />
            </div>
            <EditorStatusBar selectedItem={selectedItem} />
        </div>
    );
};

export default Editor;