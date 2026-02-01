
import React, { useState, useEffect } from 'react';
import { Template, LibraryProduct, ProductOnCanvas, QuickEditorSettings, gradeCapacityMap, ProjectStatus } from '../types';
import QuickEditorHeader from '../components/QuickEditorHeader';
import QuickEditorToolbar from '../components/QuickEditorToolbar';
import QuickEditorCanvas from '../components/QuickEditorCanvas';
import QuickEditorPropertiesPanel from '../components/QuickEditorPropertiesPanel';
import QuickEditorStatusBar from '../components/QuickEditorStatusBar';
import QrCodeGeneratorPanel from '../components/QrCodeGeneratorPanel';
import QuickEditorLibraryPanel from '../components/QuickEditorLibraryPanel';
import QuickEditorSettingsPanel from '../components/QuickEditorSettingsPanel';
import { libraryService } from '../services/libraryService';
import { projectService } from '../services/projectService';
import { settingsService } from '../services/settingsService';
import { supabase } from '../supabaseClient';
import PaywallModal from '../components/PaywallModal';

const initialLibraryItems: LibraryProduct[] = [
    { id: 'picanha', name: 'Picanha Bovina Maturatta', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4BlMqjzJhyD4XpF6EgtJvoMmxs75wHc3sngVQr7Iiv7M05xNVzeiUhGdmfgQokwcsp1WvfLVh2KXbzgQVFMdTwCuP8wyDSfaZVNnru4-HFvAXwU6dcvfAHahwwHO4eLOakj0lZxmh1LoqBGs8rE9cBvVnn2wGPcCtuGQ-rO3fpO_pu4z3_1cSM03-qb84AyMOIunihMe0BRoSjemf9nkNvwVE2l0qqT_m2xofmVZSgXkUbRXCM1DJOsa4K3aowj2caNB1kWoCN9fu', price: { main: '89', cents: '90', unit: 'Kg' } },
    { id: 'solar', name: 'Protetor Solar FPS 50', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVT3YBa7QGjFbHCgrPJnI3NwYOokDi1mzulgyll7AV5RzjFL_Q6BFFEva0PKHf2VZGuvfBDpNeuh0u7NhtJTVZflZ69xThEuqT-Lc5R1r-AVxVI1Bkz4cfQIiz3tWWdKjAbOqgZbLlGhFkFyqG10sKeJmvzXbx9EZASUiVsuJeoEaAqQ3qw5a3vrJ3MCwDVcej5FFykhR_DYy4iPeC2mRtH14rNqcy-4fWmkbk3NeSS6KLTVaIUT9WKAa6neVBdvX612tV2jVrZt65', price: { main: '45', cents: '99', unit: 'Unid' } },
    { id: 'cerveja', name: 'Cerveja Lata 350ml', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9yLyXycgsX_SerZfC1G7MjNukRUN-7PLhXPATCOsg8wlVMD8jjvxaDqBina7zn9ZmpDojvIUyeeSYgw_aRH1L_KB8sS-tLJk9hu8DlOHL8cGgGFRe0H-zEHlvbd7-QlpwnNE2FoM64uJLqo_60jdrWyQ4mCWB_VVUxxDh3WiyJhZIScRl_OFPgazLFAVNlPBjyd-SQ9MmIb_K3VttdK6_B9wPr7QDFr_Do20AgInd70YdiMyd7BqUVnuSqg5dKtSsOHpyUt9d8sRU', price: { main: '34', cents: '90', unit: 'Unid' } },
    { id: 'arroz', name: 'Arroz Sepé Branco 5kg', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhTcaCp2FTHj8B6IFPwLdIb3SP-xUT43ZjsLj5DSTk7MQOMFhZKuUSy_KpoyTP-6pP17vv77AQ6uSFFiP8k8UqoWkYy7w26SjXdXbw47VInea0DT1psCxFJrjP1-4qr_C9w58BuZ2byX_v2ZyZoUSB0uOCACXft6OJnJNgMm5ZmDliKwlOMhwC3Fj8Rm09J1qamb6IctsTqdtAUfxajmyjCyXvIhCiSZdrzVNnKYw87Yb5hh2uDrw5dxRk2u6YmBeSRdxCaccBfK6e', price: { main: '15', cents: '89', unit: 'Unid' } },
    { id: 'cocacola', name: 'Coca Cola 2 Litro', imageUrl: 'https://d2rfo6yapuixuu.cloudfront.net/95018/pictures/2021/08/23/17/57/31/347_11945.png', price: { main: '11', cents: '55', unit: 'Litro' } },
    { id: 'fuba', name: 'Fubá Mimoso Pachá 500g', imageUrl: 'https://acdn.mitiendanube.com/stores/001/184/559/products/fuba-pacha1-f76c2057697d8e874815891910246220-480-0.png', price: { main: '5', cents: '49', unit: 'Unid' } },
];

interface QuickEditorProps {
    template: Template;
    products: ProductOnCanvas[];
    onProductsChange: React.Dispatch<React.SetStateAction<ProductOnCanvas[]>>;
    onGoBack: () => void;
    onGoToExport: (settings: QuickEditorSettings) => void;
    onGoToPreview: (settings: QuickEditorSettings) => void;
    initialModelId?: string; // Optional initial model to use when opening template
}

const QuickEditor: React.FC<QuickEditorProps> = ({ template, products, onProductsChange, onGoBack, onGoToExport, onGoToPreview, initialModelId }) => {
    const [isQrPanelOpen, setIsQrPanelOpen] = useState(false);
    const [isLibraryOpen, setIsLibraryOpen] = useState(false);
    const [isLayoutsPanelOpen, setIsLayoutsPanelOpen] = useState(false);
    const [isSettingsPanelOpen, setIsSettingsPanelOpen] = useState(false);

    const [libraryItems, setLibraryItems] = useState<LibraryProduct[]>(() => {
        try {
            const savedItems = localStorage.getItem('encarteBuilder_libraryItems');
            return savedItems ? JSON.parse(savedItems) : initialLibraryItems;
        } catch (error) {
            console.error("Failed to parse library items from localStorage", error);
            return initialLibraryItems;
        }
    });

    const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
    const [isAddPopoverOpen, setIsAddPopoverOpen] = useState(false);
    const [layout, setLayout] = useState<string>('2-cols');
    const [headerIconValue, setHeaderIconValue] = useState<string>('wb_sunny');
    const [headerIconType, setHeaderIconType] = useState<'icon' | 'image'>('icon');
    const [theme, setTheme] = useState<string>('summer');
    const [campaignTitle, setCampaignTitle] = useState<string>('Verão com Economia');
    const [campaignSubtitle, setCampaignSubtitle] = useState<string>('AS MELHORES OFERTAS DA ESTAÇÃO');
    const [storeName, setStoreName] = useState<string>('SUPERMERCADO EXEMPLO - UNIDADE CENTRO');
    const [footerText, setFooterText] = useState<string>('Preços válidos até 28/02. Garantimos o estoque de 50 unids/loja.');
    const [showHeaderTexts, setShowHeaderTexts] = useState<boolean>(true);
    const [headerBackgroundImage, setHeaderBackgroundImage] = useState<string | null>(null);
    const [productImageUrlQuery, setProductImageUrlQuery] = useState('');
    const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [selectedText, setSelectedText] = useState<string>('default');
    const [selectedBoxes, setSelectedBoxes] = useState<string>('intelligent');
    const [selectedColors, setSelectedColors] = useState<string>('intelligent');
    const [generateCover, setGenerateCover] = useState<boolean>(false);
    const [selectedFooter, setSelectedFooter] = useState<string>('round-large');
    const [zoom, setZoom] = useState<string>('auto');
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [isPro, setIsPro] = useState(false);
    const [isCheckingSub, setIsCheckingSub] = useState(true);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [isSubscribing, setIsSubscribing] = useState(false);

    // Determine default model based on template category or initial override
    const getDefaultModelId = () => {
        if (initialModelId) return initialModelId;
        if (template.category === 'ENCARTES') return 'encarte-a4';
        if (template.category === 'CARTAZES') return 'cartaz-a4-v';
        if (template.category === 'TVs') return 'tv-h';
        return 'fb-feed'; // Default for REDES SOCIAIS or undefined
    };

    const [selectedModelId, setSelectedModelId] = useState<string>(getDefaultModelId());


    useEffect(() => {
        const checkSubscription = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('subscription_status')
                    .eq('id', session.user.id)
                    .single();

                if (profile && profile.subscription_status === 'active') {
                    setIsPro(true);
                }
            }
            setIsCheckingSub(false);
        };
        checkSubscription();
    }, []);

    const handleSubscribe = async () => {
        setIsSubscribing(true);
        try {
            const { data, error } = await supabase.functions.invoke('stripe-checkout');
            if (error) throw error;
            if (data?.url) {
                window.location.href = data.url;
            }
        } catch (error) {
            console.error('Error starting checkout:', error);
            alert('Erro ao iniciar o checkout. Tente novamente.');
            setIsSubscribing(false);
        }
    };

    // ... existing effects ...
    useEffect(() => {
        const fetchLibrary = async () => {
            try {
                const items = await libraryService.getLibraryItems();
                if (items && items.length > 0) {
                    setLibraryItems(items);
                }
            } catch (error) {
                console.error("Failed to fetch library items from Supabase", error);
            }
        };
        fetchLibrary();
    }, []);

    useEffect(() => {
        try {
            const dataToSave = JSON.stringify(libraryItems);
            // Safe check for quota before trying to save
            localStorage.setItem('encarteBuilder_libraryItems', dataToSave);
        } catch (error: any) {
            if (error.name === 'QuotaExceededError' || error.message.includes('quota')) {
                console.warn("Local storage limit reached. Some items were not saved offline.");
                // Optional: Notify user with a toast or subtle alert if critical
                // alert("Atenção: Limite de armazenamento local atingido. Alguns itens da biblioteca podem não ser salvos offline."); 
            } else {
                console.error("Failed to save library items to localStorage", error);
            }
        }
    }, [libraryItems]);

    const [currentProjectId, setCurrentProjectId] = useState<number | null>(null);

    useEffect(() => {
        if (template) {
            const projectData = (template as any).data;
            if (projectData && (template as any).status) {
                // It's a real project from the DB
                setCurrentProjectId(template.id);
            } else {
                // It's a raw template, so we are creating a NEW project
                setCurrentProjectId(null);
            }
        }
    }, [template]);

    useEffect(() => {
        if (template) {
            const projectData = (template as any).data;
            if (projectData && projectData.settings) {
                // Restore ALL settings from saved project data
                const s = projectData.settings;
                console.log('[QuickEditor] Restoring settings from saved project:', s);

                // Text content
                setCampaignTitle(s.campaignTitle || '');
                setCampaignSubtitle(s.campaignSubtitle || '');
                setStoreName(s.storeName || '');
                setFooterText(s.footerText || '');

                // Visual settings
                setTheme(s.theme || 'summer');
                setHeaderBackgroundImage(s.headerBackgroundImage || null);
                setShowHeaderTexts(s.showHeaderTexts ?? true);
                setHeaderIconValue(s.headerIconValue || 'wb_sunny');
                setHeaderIconType(s.headerIconType || 'icon');

                // Layout and model settings
                if (s.layout) setLayout(s.layout);
                if (s.selectedModelId) setSelectedModelId(s.selectedModelId);
                if (s.selectedText) setSelectedText(s.selectedText);
                if (s.selectedBoxes) setSelectedBoxes(s.selectedBoxes);
                if (s.selectedColors) setSelectedColors(s.selectedColors);
                if (s.selectedFooter) setSelectedFooter(s.selectedFooter);
                if (s.zoom) setZoom(s.zoom);
                if (s.generateCover !== undefined) setGenerateCover(s.generateCover);

                console.log('[QuickEditor] Settings restored successfully');
                // Mark initialization as complete after restoring settings
                setIsInitialLoad(false);
            } else if (template.badge === 'PREMIUM' && template.overlayTitle) {
                // Premium templates have specific settings from their data
                setCampaignTitle(template.overlayTitle);
                setCampaignSubtitle(template.overlayCategory || 'AS MELHORES OFERTAS DA ESTAÇÃO');
                setTheme(template.borderColor || 'summer');
                setHeaderBackgroundImage(null);
                setShowHeaderTexts(true);
                setIsInitialLoad(false);
            } else {
                // Regular/uploaded templates use their image as the background
                setHeaderBackgroundImage(template.imageUrl);
                setTheme('customImage');
                setShowHeaderTexts(false); // Typically hide overlay text
                setCampaignTitle(template.title); // Use template title as campaign title
                setCampaignSubtitle(''); // Clear subtitle
                setIsInitialLoad(false);
            }
        }
    }, [template]);

    const handleSave = async () => {
        if (saveState !== 'idle') return;
        setSaveState('saving');
        try {
            console.log('[SAVE] Starting save process...');
            console.log('[SAVE] Current products:', products.map(p => ({ id: p.id, name: p.name, imageUrl: p.imageUrl?.substring(0, 100) })));

            // 1. Handle Header Image
            let finalImageUrl = headerBackgroundImage || template.imageUrl;

            if (finalImageUrl && finalImageUrl.startsWith('data:')) {
                try {
                    console.log('[SAVE] Uploading header base64 image...');
                    finalImageUrl = await projectService.uploadBase64Image(finalImageUrl);
                    console.log('[SAVE] Header image uploaded:', finalImageUrl);
                } catch (uploadErr) {
                    console.error("Error uploading header image:", uploadErr);
                }
            }

            // 2. Handle Product Images
            const productsToSave = JSON.parse(JSON.stringify(products));
            console.log('[SAVE] Products to save (before upload):', productsToSave.map((p: any) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl?.substring(0, 100) })));

            for (const product of productsToSave) {
                if (product.imageUrl && product.imageUrl.startsWith('data:')) {
                    try {
                        console.log(`[SAVE] Uploading base64 image for product ${product.id} (${product.name})`);
                        const publicUrl = await projectService.uploadBase64Image(product.imageUrl);
                        product.imageUrl = publicUrl;
                        console.log(`[SAVE] Product ${product.id} image uploaded:`, publicUrl);
                    } catch (err) {
                        console.error(`Failed to upload image for product ${product.id}`, err);
                    }
                }
            }

            console.log('[SAVE] Products to save (after upload):', productsToSave.map((p: any) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl?.substring(0, 100) })));

            // Update local state so we don't re-upload on next immediate save
            onProductsChange(productsToSave);
            if (finalImageUrl !== headerBackgroundImage && headerBackgroundImage?.startsWith('data:')) {
                setHeaderBackgroundImage(finalImageUrl);
            }

            const currentSettings = getCurrentSettings();
            currentSettings.headerBackgroundImage = finalImageUrl;

            const projectData = {
                settings: currentSettings,
                products: productsToSave
            };

            console.log('[SAVE] Project data to save:', {
                settings: currentSettings,
                productsCount: productsToSave.length,
                products: productsToSave.map((p: any) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl?.substring(0, 100) }))
            });

            const savedProject = await projectService.saveProject({
                id: currentProjectId || undefined,
                title: campaignTitle || template.title,
                imageUrl: finalImageUrl,
                status: ProjectStatus.Rascunho,
                modified: 'agora',
                author: 'Ricardo Mendes',
                data: projectData
            });

            console.log('[SAVE] Project saved successfully:', {
                id: savedProject.id,
                title: savedProject.title,
                dataProductsCount: savedProject.data?.products?.length,
                dataProducts: savedProject.data?.products?.map((p: any) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl?.substring(0, 100) }))
            });

            // Update local ID so next save is an UPDATE
            setCurrentProjectId(savedProject.id);

            setSaveState('saved');
            setTimeout(() => {
                setSaveState('idle');
            }, 2000);
        } catch (error: any) {
            console.error("Failed to save project:", error);
            setSaveState('idle');
            const errorMessage = error.message || error.error_description || JSON.stringify(error);
            alert(`Erro ao salvar projeto: ${errorMessage}`);
        }
    };

    // Strictly enforce the product count based on the selected Grid capacity
    useEffect(() => {
        // Prevent truncation during initial load to avoid race condition
        if (isInitialLoad) {
            console.log('[QuickEditor] Skipping product enforcement during initial load');
            return;
        }

        const capacity = gradeCapacityMap[layout] || 2;

        if (products.length < capacity) {
            // Need to add placeholders
            const needed = capacity - products.length;
            const placeholders: ProductOnCanvas[] = Array.from({ length: needed }).map((_, i) => ({
                id: Date.now() + i + Math.random(),
                name: 'Produto Vazio',
                imageUrl: '',
                price: { main: '00', cents: '00', unit: 'Unid' },
                highlightPrice: false,
                yellowBorder: false,
            }));
            onProductsChange(prev => [...prev, ...placeholders]);
        } else if (products.length > capacity) {
            // Need to trim extra products (Rule: Grid is the absolute truth)
            console.log('[QuickEditor] Trimming products:', { from: products.length, to: capacity, layout });
            onProductsChange(prev => prev.slice(0, capacity));
            if (selectedProductId !== null && products.findIndex(p => p.id === selectedProductId) >= capacity) {
                setSelectedProductId(null);
            }
        }
    }, [layout, products.length, onProductsChange, selectedProductId, isInitialLoad]);

    const getCurrentSettings = (): QuickEditorSettings => ({
        campaignTitle,
        campaignSubtitle,
        theme,
        headerBackgroundImage,
        showHeaderTexts,
        headerIconValue,
        headerIconType,
        footerText,
        storeName,
        selectedBoxes,
        selectedColors,
        generateCover,
        selectedFooter,
        zoom,
        selectedModelId,
        selectedText,
        layout
    });

    const triggerPreview = () => {
        if (!isPro) {
            setShowUpgradeModal(true);
            return;
        }
        onGoToPreview(getCurrentSettings());
    };

    const triggerExport = () => {
        if (!isPro) {
            setShowUpgradeModal(true);
            return;
        }
        onGoToExport(getCurrentSettings());
    };

    const handleToggleQrPanel = () => {
        setIsQrPanelOpen(prev => {
            const isOpening = !prev;
            if (isOpening) {
                setIsLibraryOpen(false);
                setIsLayoutsPanelOpen(false);
                setIsSettingsPanelOpen(false);
            }
            return isOpening;
        });
    };

    const handleToggleLibraryPanel = () => {
        setIsLibraryOpen(prev => {
            const isOpening = !prev;
            if (isOpening) {
                setIsQrPanelOpen(false);
                setIsLayoutsPanelOpen(false);
                setIsSettingsPanelOpen(false);
            }
            return isOpening;
        });
    };

    const handleToggleLayoutsPanel = () => {
        setIsLayoutsPanelOpen(prev => {
            const isOpening = !prev;
            if (isOpening) {
                setIsQrPanelOpen(false);
                setIsLibraryOpen(false);
                setIsSettingsPanelOpen(false);
            }
            return isOpening;
        });
    };

    const handleToggleSettingsPanel = () => {
        setIsSettingsPanelOpen(prev => {
            const isOpening = !prev;
            if (isOpening) {
                setIsQrPanelOpen(false);
                setIsLibraryOpen(false);
                setIsLayoutsPanelOpen(false);
            }
            return isOpening;
        });
    };

    const handleActivateSelectionMode = () => {
        setIsQrPanelOpen(false);
        setIsLibraryOpen(false);
        setIsLayoutsPanelOpen(false);
        setIsSettingsPanelOpen(false);
        setSelectedProductId(null);
    };

    const handleSelectProduct = (productId: number) => {
        setSelectedProductId(prev => prev === productId ? null : productId);
        setIsAddPopoverOpen(false);
    };

    const handleProductUpdateFromPopover = (productId: number, data: { imageUrl: string; name: string }) => {
        onProductsChange(prevProducts =>
            prevProducts.map(p => {
                if (p.id === productId) {
                    const updatedProduct = {
                        ...p,
                        imageUrl: data.imageUrl,
                        yellowBorder: true
                    };
                    if (data.name.trim()) {
                        updatedProduct.name = data.name.trim();
                    }
                    return updatedProduct;
                }
                return p;
            })
        );
        setSelectedProductId(null);
    };

    const handleAddProductClick = () => {
        setIsAddPopoverOpen(true);
        setSelectedProductId(null);
    };

    const handleProductAdd = (productData: Omit<LibraryProduct, 'id'> | { imageUrl: string; name: string }) => {
        const newProductId = Date.now();
        const newProduct: ProductOnCanvas = {
            id: newProductId,
            name: productData.name || 'Novo Produto',
            imageUrl: productData.imageUrl,
            price: 'price' in productData ? productData.price : { main: '00', cents: '00', unit: 'Unid' },
            highlightPrice: true,
            yellowBorder: true,
        };
        onProductsChange(prev => [...prev, newProduct]);
        setIsAddPopoverOpen(false);
        setSelectedProductId(newProductId);
    };

    const handleProductUpdate = (productId: number, updates: Partial<ProductOnCanvas>) => {
        onProductsChange(prevProducts =>
            prevProducts.map(p =>
                p.id === productId ? { ...p, ...updates } : p
            )
        );
    };

    const handleProductSwap = (productId: number, newProductData: { name: string; imageUrl: string; price: { main: string; cents: string; unit: string; } }) => {
        onProductsChange(prevProducts =>
            prevProducts.map(p =>
                p.id === productId ? {
                    ...p,
                    name: newProductData.name,
                    imageUrl: newProductData.imageUrl,
                    price: newProductData.price,
                } : p
            )
        );
        setSelectedProductId(null);
    };

    const handleDeleteProduct = (productId: number) => {
        onProductsChange(prevProducts => prevProducts.filter(p => p.id !== productId));
        if (selectedProductId === productId) {
            setSelectedProductId(null);
        }
    };

    const handleSaveToLibrary = async (productId: number) => {
        const productToSave = products.find(p => p.id === productId);
        if (productToSave) {
            const isAlreadySaved = libraryItems.some(item => item.name === productToSave.name);
            if (!isAlreadySaved) {
                try {
                    const newItem = await libraryService.saveToLibrary({
                        name: productToSave.name,
                        imageUrl: productToSave.imageUrl,
                        price: { ...productToSave.price }
                    });
                    setLibraryItems(prev => [newItem, ...prev]);
                } catch (error) {
                    console.error("Failed to save product to library in Supabase", error);
                    // Fallback to local only if DB fails
                    const localItem: LibraryProduct = {
                        id: `lib-${Date.now()}`,
                        name: productToSave.name,
                        imageUrl: productToSave.imageUrl,
                        price: { ...productToSave.price }
                    };
                    setLibraryItems(prev => [localItem, ...prev]);
                }
            }
        }
    };

    const handleDeleteLibraryItem = async (itemId: string) => {
        try {
            await libraryService.deleteFromLibrary(itemId);
        } catch (error) {
            console.error("Failed to delete item from library in Supabase", error);
        }
        setLibraryItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const handleChangeLayout = (newLayout: string) => {
        setLayout(newLayout);
    };

    const handleHeaderIconChange = (change: { type: 'icon' | 'image', value: string }) => {
        setHeaderIconType(change.type);
        setHeaderIconValue(change.value);
    };

    const handleThemeChange = (newTheme: string) => {
        if (newTheme !== 'customImage') {
            setHeaderBackgroundImage(null);
        }
        setTheme(newTheme);
    };

    const handleHeaderBackgroundUpload = (imageUrl: string) => {
        setHeaderBackgroundImage(imageUrl);
        setTheme('customImage');
    };

    const handleGlobalProductNameChange = (newName: string) => {
        const targetId = selectedProductId || (products.length > 0 ? products[0].id : null);
        if (targetId !== null) {
            handleProductUpdate(targetId, { name: newName });
        }
    };

    const handleGlobalProductSearch = () => {
        const targetProduct = products.find(p => p.id === selectedProductId) || (products.length > 0 ? products[0] : null);
        if (targetProduct && targetProduct.name.trim()) {
            const query = `imagem png ${targetProduct.name}`;
            const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=isch`;
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    const handleGlobalProductImageUrlApply = async () => {
        const trimmedUrl = productImageUrlQuery.trim();
        if (trimmedUrl) {
            const targetId = selectedProductId || (products.length > 0 ? products[0].id : null);
            if (targetId !== null) {
                let finalUrl = trimmedUrl;

                // If it's an external URL (not base64 and not from our storage), import it
                if (!trimmedUrl.startsWith('data:') && !trimmedUrl.includes('supabase')) {
                    try {
                        // Show loading state
                        setSaveState('saving');
                        finalUrl = await projectService.uploadImageFromURL(trimmedUrl);
                        setSaveState('saved');
                        setTimeout(() => setSaveState('idle'), 1500);
                    } catch (error) {
                        console.error('Failed to import external image:', error);
                        setSaveState('idle');
                        alert('Não foi possível importar esta imagem. Ela pode estar protegida contra cópia (CORS). Tente fazer upload manual da imagem.');
                        return;
                    }
                }

                handleProductUpdate(targetId, { imageUrl: finalUrl });
                setProductImageUrlQuery(''); // Clear after apply
            }
        }
    };

    const selectedProduct = products.find(p => p.id === selectedProductId) || (products.length > 0 ? products[0] : null);

    const handleInsertQrCode = (imageUrl: string, size: number) => {
        // Find first empty slot to replace, or add as new if below capacity
        const capacity = gradeCapacityMap[layout] || 2;
        const emptyIndex = products.findIndex(p => p.name === 'Produto Vazio' || !p.imageUrl);

        if (emptyIndex !== -1) {
            handleProductUpdate(products[emptyIndex].id, {
                name: 'QR Code Ofertas',
                imageUrl,
                price: { main: 'QR', cents: 'CODE', unit: 'Escaneie' },
                highlightPrice: false,
                yellowBorder: false
            });
        } else if (products.length < capacity) {
            handleProductAdd({
                name: 'QR Code Ofertas',
                imageUrl,
                price: { main: 'QR', cents: 'CODE', unit: 'Escaneie' }
            });
        } else {
            alert('Não há espaço no encarte para inserir o QR Code. Remova um item ou aumente a grade.');
        }
        setIsQrPanelOpen(false);
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-hidden h-screen flex flex-col">
            <QuickEditorHeader onGoBack={onGoBack} onGoToExport={triggerExport} onGoToPreview={triggerPreview} onSave={handleSave} saveState={saveState} />
            <div className="flex flex-1 overflow-hidden relative">
                <QuickEditorToolbar
                    isQrPanelOpen={isQrPanelOpen}
                    onToggleQrPanel={handleToggleQrPanel}
                    isLibraryOpen={isLibraryOpen}
                    onToggleLibraryPanel={handleToggleLibraryPanel}
                    isLayoutsPanelOpen={isLayoutsPanelOpen}
                    onToggleLayoutsPanel={handleToggleLayoutsPanel}
                    isSettingsPanelOpen={isSettingsPanelOpen}
                    onToggleSettingsPanel={handleToggleSettingsPanel}
                    onActivateSelectionMode={handleActivateSelectionMode}
                />

                {isLibraryOpen && <QuickEditorLibraryPanel onClose={handleToggleLibraryPanel} items={libraryItems} onDeleteItem={handleDeleteLibraryItem} />}
                {isQrPanelOpen && (
                    <QrCodeGeneratorPanel
                        onClose={handleToggleQrPanel}
                        selectedProduct={selectedProduct}
                        onInsertQrCode={handleInsertQrCode}
                    />
                )}
                {isSettingsPanelOpen && <QuickEditorSettingsPanel
                    onClose={handleToggleSettingsPanel}
                    currentIconValue={headerIconValue}
                    currentIconType={headerIconType}
                    onIconChange={handleHeaderIconChange}
                    currentTheme={theme}
                    onThemeChange={handleThemeChange}
                    campaignTitle={campaignTitle}
                    onCampaignTitleChange={setCampaignTitle}
                    campaignSubtitle={campaignSubtitle}
                    onCampaignSubtitleChange={setCampaignSubtitle}
                    storeName={storeName}
                    onStoreNameChange={setStoreName}
                    footerText={footerText}
                    onFooterTextChange={setFooterText}
                    showHeaderTexts={showHeaderTexts}
                    onShowHeaderTextsChange={setShowHeaderTexts}
                    onHeaderBackgroundUpload={handleHeaderBackgroundUpload}
                    headerBackgroundImage={headerBackgroundImage}
                    productName={selectedProduct?.name || ''}
                    onProductNameChange={handleGlobalProductNameChange}
                    onProductSearch={handleGlobalProductSearch}
                    productImageUrl={productImageUrlQuery}
                    onProductImageUrlChange={setProductImageUrlQuery}
                    onProductImageUrlApply={handleGlobalProductImageUrlApply}
                />}

                <main className="flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-950 px-6 py-12 flex justify-center canvas-grid relative">
                    <QuickEditorCanvas
                        products={products}
                        selectedProductId={selectedProductId}
                        onSelectProduct={handleSelectProduct}
                        onAddProductClick={handleAddProductClick}
                        isAddPopoverOpen={isAddPopoverOpen}
                        onCloseAddPopover={() => setIsAddPopoverOpen(false)}
                        onProductAdd={handleProductAdd}
                        onUpdateFromPopover={handleProductUpdateFromPopover}
                        onProductSwap={handleProductSwap}
                        onDeleteProduct={handleDeleteProduct}
                        onSaveToLibrary={handleSaveToLibrary}
                        layout={layout}
                        libraryItems={libraryItems}
                        headerIconValue={headerIconValue}
                        headerIconType={headerIconType}
                        theme={theme}
                        campaignTitle={campaignTitle}
                        campaignSubtitle={campaignSubtitle}
                        storeName={storeName}
                        footerText={footerText}
                        showHeaderTexts={showHeaderTexts}
                        headerBackgroundImage={headerBackgroundImage}
                        modelId={selectedModelId}
                        selectedText={selectedText}
                        selectedBoxes={selectedBoxes}
                        selectedColors={selectedColors}
                        selectedFooter={selectedFooter}
                        zoom={zoom}
                        generateCover={generateCover}
                    />
                </main>
                <QuickEditorPropertiesPanel
                    product={selectedProduct}
                    products={products}
                    onUpdate={handleProductUpdate}
                    layoutSettings={{
                        layout,
                        selectedModelId,
                        selectedBoxes,
                        selectedText,
                        selectedColors,
                        generateCover,
                        selectedFooter,
                        zoom
                    }}
                    onLayoutUpdate={(updates) => {
                        if (updates.layout !== undefined) setLayout(updates.layout);
                        if (updates.selectedModelId !== undefined) setSelectedModelId(updates.selectedModelId);
                        if (updates.selectedBoxes !== undefined) setSelectedBoxes(updates.selectedBoxes);
                        if (updates.selectedText !== undefined) setSelectedText(updates.selectedText);
                        if (updates.selectedColors !== undefined) setSelectedColors(updates.selectedColors);
                        if (updates.generateCover !== undefined) setGenerateCover(updates.generateCover);
                        if (updates.selectedFooter !== undefined) setSelectedFooter(updates.selectedFooter);
                        if (updates.zoom !== undefined) setZoom(updates.zoom);
                    }}
                />
            </div>
            <QuickEditorStatusBar isQrPanelOpen={isQrPanelOpen} isLayoutsPanelOpen={isLayoutsPanelOpen} isSettingsPanelOpen={isSettingsPanelOpen} />
            {/* Paywall Modal */}
            <PaywallModal
                open={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                onSubscribe={handleSubscribe}
                subscribing={isSubscribing}
            />
        </div>
    );
};

export default QuickEditor;