import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { supabase } from '../supabaseClient';
import PaywallModal from '../components/PaywallModal';

interface CanvasItem {
    id: number;
    name: string;
    price: string;
    unit: string;
    x: number;
    y: number;
    width: number;
    height: number;
}

interface LibraryProduct {
    id: string;
    name: string;
    price: string;
    unit: string;
    image?: string;
}

interface Template {
    id: string;
    name: string;
    items: CanvasItem[];
    pageFormat: PageFormat;
}

interface ExportHistoryItem {
    id: string;
    filename: string;
    date: string;
    format: PageFormat;
    thumbnail?: string;
}

type PageFormat = 'A4' | 'Tabloid' | 'Instagram' | 'TV' | 'WhatsApp';

const INITIAL_TEMPLATES: Template[] = [
    {
        id: 'tpl1',
        name: 'Oferta 3 Itens',
        pageFormat: 'A4',
        items: [
            { id: 101, name: 'Item 1', price: '0,00', unit: 'Unid', x: 25, y: 25, width: 450, height: 200 },
            { id: 102, name: 'Item 2', price: '0,00', unit: 'Unid', x: 25, y: 250, width: 215, height: 200 },
            { id: 103, name: 'Item 3', price: '0,00', unit: 'Unid', x: 260, y: 250, width: 215, height: 200 },
        ]
    },
    {
        id: 'tpl2',
        name: 'Grade 2x2',
        pageFormat: 'A4',
        items: [
            { id: 201, name: 'Prod A', price: '0,00', unit: 'Unid', x: 25, y: 25, width: 215, height: 150 },
            { id: 202, name: 'Prod B', price: '0,00', unit: 'Unid', x: 260, y: 25, width: 215, height: 150 },
            { id: 203, name: 'Prod C', price: '0,00', unit: 'Unid', x: 25, y: 200, width: 215, height: 150 },
            { id: 204, name: 'Prod D', price: '0,00', unit: 'Unid', x: 260, y: 200, width: 215, height: 150 },
        ]
    }
];

const INITIAL_LIBRARY: LibraryProduct[] = [
    { id: '1', name: 'Arroz Tio João 5kg', price: '29,90', unit: 'Unid' },
    { id: '2', name: 'Feijão Carioca 1kg', price: '7,49', unit: 'Unid' },
    { id: '3', name: 'Açúcar Refinado 1kg', price: '4,50', unit: 'Unid' },
    { id: '4', name: 'Óleo de Soja 900ml', price: '6,80', unit: 'Unid' },
    { id: '5', name: 'Leite Integral 1L', price: '4,99', unit: 'Unid' },
    { id: '6', name: 'Café Torrado 500g', price: '18,90', unit: 'Unid' },
    { id: '7', name: 'Macarrão Espaguete 500g', price: '3,20', unit: 'Unid' },
    { id: '8', name: 'Detergente Líquido 500ml', price: '2,15', unit: 'Unid' },
];

const PremiumEditor: React.FC = () => {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [isPreviewMode, setIsPreviewMode] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [pageFormat, setPageFormat] = useState<PageFormat>('A4');
    const [activePropsTab, setActivePropsTab] = useState<'item' | 'print' | 'share'>('item');
    const [showPrintGuides, setShowPrintGuides] = useState(true);
    const [preflightWarnings, setPreflightWarnings] = useState<string[]>([]);
    const [exportHistory, setExportHistory] = useState<ExportHistoryItem[]>([]);
    const [isPro, setIsPro] = useState(false);
    const [isCheckingSub, setIsCheckingSub] = useState(true);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [isSubscribing, setIsSubscribing] = useState(false);

    // Library States
    const [activeSidebarTab, setActiveSidebarTab] = useState<'library' | 'templates'>('library');
    const [library, setLibrary] = useState<LibraryProduct[]>(INITIAL_LIBRARY);
    const [templates, setTemplates] = useState<Template[]>(INITIAL_TEMPLATES);
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
    const [templateSearchQuery, setTemplateSearchQuery] = useState('');
    const [debouncedTemplateSearchQuery, setDebouncedTemplateSearchQuery] = useState('');
    const [isLibraryLoading, setIsLibraryLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [draggingId, setDraggingId] = useState<number | null>(null);
    const [resizingState, setResizingState] = useState<{
        id: number;
        handle: 'tl' | 'tr' | 'bl' | 'br';
        startMouseX: number;
        startMouseY: number;
        startWidth: number;
        startHeight: number;
        startX: number;
        startY: number;
        aspectRatio: number;
    } | null>(null);

    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [items, setItems] = useState<CanvasItem[]>([
        { id: 1, name: 'Feijão Carioca 1kg', price: '7,49', unit: 'Unid', x: 25, y: 75, width: 150, height: 200 }
    ]);

    // Check Subscription Status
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

    const GRID_SIZE = 25;
    const selectedItem = items.find(itemValue => itemValue.id === selectedId);

    const handleDragStart = (e: React.MouseEvent, itemValue: CanvasItem) => {
        if (isResizing || isPreviewMode) return;
        e.stopPropagation();
        setSelectedId(itemValue.id);
        setDraggingId(itemValue.id);
        setIsDragging(true);

        // Calculate where inside the item the user clicked
        setDragOffset({
            x: e.clientX - itemValue.x,
            y: e.clientY - itemValue.y
        });
    };

    const handleResizeStart = (e: React.MouseEvent, itemValue: CanvasItem, handle: 'tl' | 'tr' | 'bl' | 'br') => {
        e.stopPropagation();
        setIsResizing(true);
        setResizingState({
            id: itemValue.id,
            handle,
            startMouseX: e.clientX,
            startMouseY: e.clientY,
            startWidth: itemValue.width,
            startHeight: itemValue.height,
            startX: itemValue.x,
            startY: itemValue.y,
            aspectRatio: itemValue.width / itemValue.height
        });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (draggingId) {
            const newX = e.clientX - dragOffset.x;
            const newY = e.clientY - dragOffset.y;

            // Soft Snapping logic
            const snappedX = Math.round(newX / GRID_SIZE) * GRID_SIZE;
            const snappedY = Math.round(newY / GRID_SIZE) * GRID_SIZE;

            setItems((prev: CanvasItem[]) => prev.map((itemValue: CanvasItem) =>
                itemValue.id === draggingId ? { ...itemValue, x: snappedX, y: snappedY } : itemValue
            ));
        }

        if (resizingState) {
            const deltaX = e.clientX - resizingState.startMouseX;
            const deltaY = e.clientY - resizingState.startMouseY;

            let newWidth = resizingState.startWidth;
            let newHeight = resizingState.startHeight;
            let newX = resizingState.startX;
            let newY = resizingState.startY;

            // Simple Logic for Bottom-Right (Proportional)
            if (resizingState.handle === 'br') {
                newWidth = Math.max(50, resizingState.startWidth + deltaX);
                newHeight = newWidth / resizingState.aspectRatio;
            } else if (resizingState.handle === 'tr') {
                newWidth = Math.max(50, resizingState.startWidth + deltaX);
                newHeight = newWidth / resizingState.aspectRatio;
                newY = resizingState.startY - (newHeight - resizingState.startHeight);
            } else if (resizingState.handle === 'bl') {
                newWidth = Math.max(50, resizingState.startWidth - deltaX);
                newHeight = newWidth / resizingState.aspectRatio;
                newX = resizingState.startX - (newWidth - resizingState.startWidth);
            } else if (resizingState.handle === 'tl') {
                newWidth = Math.max(50, resizingState.startWidth - deltaX);
                newHeight = newWidth / resizingState.aspectRatio;
                newX = resizingState.startX - (newWidth - resizingState.startWidth);
                newY = resizingState.startY - (newHeight - resizingState.startHeight);
            }

            // Snapping (Snap to Grid)
            const snappedWidth = Math.round(newWidth / GRID_SIZE) * GRID_SIZE;
            const snappedHeight = Math.round(newHeight / GRID_SIZE) * GRID_SIZE;
            const snappedX = Math.round(newX / GRID_SIZE) * GRID_SIZE;
            const snappedY = Math.round(newY / GRID_SIZE) * GRID_SIZE;

            setItems((prev: CanvasItem[]) => prev.map((itemValue: CanvasItem) =>
                itemValue.id === resizingState.id ? {
                    ...itemValue,
                    width: snappedWidth,
                    height: snappedHeight,
                    x: snappedX,
                    y: snappedY
                } : itemValue
            ));
        }
    };

    // Debounce search queries
    useEffect(() => {
        setIsLibraryLoading(true);
        const timer = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
            setIsLibraryLoading(false);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedTemplateSearchQuery(templateSearchQuery);
        }, 300);
        return () => clearTimeout(timer);
    }, [templateSearchQuery]);

    // Preflight Validation Logic
    useEffect(() => {
        const warnings: string[] = [];
        const bleedLimit = 15; // px equivalent to ~3mm
        const safeLimit = 30; // px equivalent to ~5mm

        items.forEach((itemValue: CanvasItem) => {
            // Check if outside safe zone
            if (itemValue.x < safeLimit || itemValue.y < safeLimit ||
                (itemValue.x + itemValue.width) > (500 - safeLimit) ||
                (itemValue.y + itemValue.height) > (700 - safeLimit)) {
                if (!warnings.includes('Itens fora da Margem de Segurança')) {
                    warnings.push('Itens fora da Margem de Segurança');
                }
            }
        });

        setPreflightWarnings(warnings);
    }, [items, pageFormat]);

    const handleMouseUp = () => {
        setDraggingId(null);
        setIsDragging(false);
        setResizingState(null);
        setIsResizing(false);
    };

    const getSmartFileName = (ext: string, format: PageFormat) => {
        const date = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
        const baseName = items.length > 0 ? items[0].name.split(' ')[0].toUpperCase() : 'ENCARTE';
        return `OFERTA_${baseName}_${format.toUpperCase()}_${date}.${ext}`;
    };

    const handleExportImage = async () => {
        if (!isPro) {
            setShowUpgradeModal(true);
            return;
        }
        if (!canvasRef.current) return;

        setIsExporting(true);
        setSelectedId(null); // Deselect to clean up UI

        // Wait for state to update and handles to disappear
        setTimeout(async () => {
            try {
                const canvas = await html2canvas(canvasRef.current!, {
                    scale: 3, // High resolution
                    useCORS: true,
                    backgroundColor: '#ffffff',
                    logging: false
                });

                const link = document.createElement('a');
                const filename = getSmartFileName('png', pageFormat);
                link.download = filename;
                const dataUrl = canvas.toDataURL('image/png', 1.0);
                link.href = dataUrl;
                link.click();

                // Add to history
                const historyItem: ExportHistoryItem = {
                    id: Date.now().toString(),
                    filename,
                    date: new Date().toLocaleString('pt-BR'),
                    format: pageFormat,
                    thumbnail: dataUrl
                };
                setExportHistory(prev => [historyItem, ...prev].slice(0, 10));

            } catch (error) {
                console.error('Export failed:', error);
            } finally {
                setIsExporting(false);
            }
        }, 100);
    };

    const handleShare = async () => {
        if (!isPro) {
            setShowUpgradeModal(true);
            return;
        }
        if (!canvasRef.current) return;
        setIsExporting(true);
        setSelectedId(null);

        setTimeout(async () => {
            try {
                const canvas = await html2canvas(canvasRef.current!, { scale: 2, useCORS: true });
                const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));

                if (blob && navigator.share) {
                    const file = new File([blob], getSmartFileName('png', pageFormat), { type: 'image/png' });
                    await navigator.share({
                        title: 'Meu Encarte Premium',
                        text: 'Confira as ofertas que criei!',
                        files: [file]
                    });
                } else {
                    // Fallback to image download if sharing not supported
                    handleExportImage();
                    alert('Seu navegador não suporta compartilhamento direto, mas o arquivo foi baixado!');
                }
            } catch (error) {
                console.error('Share failed:', error);
            } finally {
                setIsExporting(false);
            }
        }, 100);
    };

    const handleExportPDF = async () => {
        if (!isPro) {
            setShowUpgradeModal(true);
            return;
        }
        if (!canvasRef.current) return;

        setIsExporting(true);
        setSelectedId(null);

        setTimeout(async () => {
            try {
                // High resolution capture
                const canvas = await html2canvas(canvasRef.current!, {
                    scale: 5, // ~300 DPI equivalent for typical screen sizes
                    useCORS: true,
                    backgroundColor: '#ffffff',
                    logging: false
                });

                const imgData = canvas.toDataURL('image/png', 1.0);

                // PDF Setup
                const orientation = pageFormat === 'A4' ? 'p' : 'l';
                const pdf = new jsPDF({
                    orientation,
                    unit: 'mm',
                    format: pageFormat === 'A4' ? 'a4' : 'tabloid'
                });

                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();

                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save(`premium-flyer-print-${Date.now()}.pdf`);
            } catch (error) {
                console.error('PDF Export failed:', error);
            } finally {
                setIsExporting(false);
            }
        }, 100);
    };

    const calculateSmartPosition = (width: number, height: number) => {
        const padding = 25;
        const gridSpacing = 15;
        let bestX = padding;
        let bestY = padding;

        if (items.length > 0) {
            // Very simple grid logic: find next available spot
            const lastItem = items[items.length - 1];
            if (lastItem.x + lastItem.width + gridSpacing + width < 500) {
                bestX = lastItem.x + lastItem.width + gridSpacing;
                bestY = lastItem.y;
            } else {
                bestX = padding;
                bestY = lastItem.y + lastItem.height + gridSpacing;
            }
        }

        return { x: bestX, y: bestY };
    };

    const handleAddItem = (product?: LibraryProduct) => {
        const width = 215; // Standard width
        const height = 150; // Standard height
        const { x, y } = calculateSmartPosition(width, height);

        const newItem: CanvasItem = {
            id: Date.now(),
            name: product?.name || 'Novo Produto',
            price: product?.price || '0,00',
            unit: product?.unit || 'Unid',
            x,
            y,
            width,
            height,
        };
        setItems((prev: CanvasItem[]) => [...prev, newItem]);
        setSelectedId(newItem.id);
    };

    const handleAutoLayout = () => {
        const padding = 30;
        const spacing = 15;
        const canvasWidth = 500;
        let currentX = padding;
        let currentY = padding;
        let maxHeightInRow = 0;

        const newItems = items.map((item) => {
            if (currentX + item.width + spacing > canvasWidth - padding) {
                currentX = padding;
                currentY += maxHeightInRow + spacing;
                maxHeightInRow = 0;
            }

            const updatedItem = { ...item, x: currentX, y: currentY };
            currentX += item.width + spacing;
            maxHeightInRow = Math.max(maxHeightInRow, item.height);
            return updatedItem;
        });

        setItems(newItems);
    };

    const handleCSVImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target?.result as string;
            const lines = text.split('\n');
            const newProducts: LibraryProduct[] = lines
                .slice(1) // Skip header
                .filter(line => line.trim())
                .map(line => {
                    const [name, price, unit] = line.split(/[;,]/);
                    return {
                        id: Math.random().toString(36).substr(2, 9),
                        name: name?.trim(),
                        price: price?.trim() || '0,00',
                        unit: unit?.trim() || 'Unid'
                    };
                });

            setLibrary((prev: LibraryProduct[]) => [...newProducts, ...prev]);
        };
        reader.readAsText(file);
    };

    const filteredLibrary = library.filter(p =>
        p.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
    );

    const filteredTemplates = templates.filter(t =>
        t.name.toLowerCase().includes(debouncedTemplateSearchQuery.toLowerCase())
    );

    const handleSaveTemplate = () => {
        const name = prompt('Nome do Template:', `Template ${templates.length + 1}`);
        if (!name) return;

        const newTemplate: Template = {
            id: Date.now().toString(),
            name,
            items: [...items],
            pageFormat
        };
        setTemplates((prev: Template[]) => [...prev, newTemplate]);
    };

    const handleLoadTemplate = (tpl: Template) => {
        if (items.length > 0 && !confirm('Isso limpará seu encarte atual. Continuar?')) return;
        setItems(tpl.items.map(item => ({ ...item, id: Date.now() + Math.random() })));
        setPageFormat(tpl.pageFormat);
    };

    const handleUpdateItem = (id: number, updates: Partial<CanvasItem>) => {
        setItems((prev: CanvasItem[]) => prev.map((itemValue: CanvasItem) => itemValue.id === id ? { ...itemValue, ...updates } : itemValue));
    };

    const handleDeleteItem = (id: number) => {
        setItems((prev: CanvasItem[]) => prev.filter((itemValue: CanvasItem) => itemValue.id !== id));
        if (selectedId === id) setSelectedId(null);
    };

    const handleDuplicateItem = (itemValue: CanvasItem) => {
        const newItem: CanvasItem = { ...itemValue, id: Date.now(), x: itemValue.x + 25, y: itemValue.y + 25 };
        setItems((prev: CanvasItem[]) => [...prev, newItem]);
        setSelectedId(newItem.id);
    };

    return (
        <div
            className="flex h-screen w-full bg-slate-100/50 overflow-hidden font-sans select-none"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            {/* Left Sidebar - Library & Templates */}
            {!isPreviewMode && (
                <aside className="w-80 h-full border-r border-slate-200/60 bg-white/80 backdrop-blur-xl z-30 flex flex-col shadow-2xl shadow-slate-200/50 animate-in slide-in-from-left duration-300">
                    <div className="flex border-b border-slate-100">
                        <button
                            onClick={() => setActiveSidebarTab('library')}
                            className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all
                                ${activeSidebarTab === 'library' ? 'text-primary bg-primary/5 border-b-2 border-primary' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Biblioteca
                        </button>
                        <button
                            onClick={() => setActiveSidebarTab('templates')}
                            className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all
                                ${activeSidebarTab === 'templates' ? 'text-primary bg-primary/5 border-b-2 border-primary' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Templates
                        </button>
                    </div>

                    <div className="p-6 border-b border-slate-100">
                        {activeSidebarTab === 'library' ? (
                            <>
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Produtos</h2>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => fileInputRef.current?.click()}
                                            className="size-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-all"
                                            title="Importar CSV"
                                        >
                                            <span className="material-symbols-outlined text-sm">upload_file</span>
                                        </button>
                                        <button
                                            onClick={() => handleAddItem()}
                                            className="size-8 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-primary/20"
                                            title="Adicionar Vazio"
                                        >
                                            <span className="material-symbols-outlined text-sm font-bold">add</span>
                                        </button>
                                    </div>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleCSVImport}
                                        accept=".csv"
                                        className="hidden"
                                    />
                                </div>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 text-sm group-focus-within:text-primary transition-colors">search</span>
                                    <input
                                        type="text"
                                        placeholder="Pesquisar produtos..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full h-10 bg-slate-50 border-none rounded-xl pl-9 pr-4 text-[11px] font-bold focus:ring-1 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                            </>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Seus Templates</h2>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => isPro ? handleAutoLayout() : setShowUpgradeModal(true)}
                                            className={`size-8 rounded-full flex items-center justify-center transition-all shadow-lg
                                                ${isPro ? 'bg-white text-primary hover:bg-slate-50' : 'bg-slate-100 text-slate-400'}`}
                                            title={isPro ? "Auto-Layout" : "Auto-Layout (PRO)"}
                                        >
                                            <span className="material-symbols-outlined text-sm">{isPro ? 'grid_view' : 'lock'}</span>
                                        </button>
                                        <button
                                            onClick={handleSaveTemplate}
                                            className="size-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200/50"
                                            title="Salvar Atual"
                                        >
                                            <span className="material-symbols-outlined text-sm">bookmark_add</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 text-sm group-focus-within:text-primary transition-colors">search</span>
                                    <input
                                        type="text"
                                        placeholder="Pesquisar templates..."
                                        value={templateSearchQuery}
                                        onChange={(e) => setTemplateSearchQuery(e.target.value)}
                                        className="w-full h-10 bg-slate-50 border-none rounded-xl pl-9 pr-4 text-[11px] font-bold focus:ring-1 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto p-4">
                        {activeSidebarTab === 'library' ? (
                            isLibraryLoading ? (
                                <div className="grid grid-cols-2 gap-3">
                                    {Array.from({ length: 8 }).map((_, i) => (
                                        <div key={i} className="aspect-square bg-slate-50 rounded-xl animate-pulse" />
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-3">
                                    {filteredLibrary.map((product) => (
                                        <div
                                            key={product.id}
                                            onClick={() => handleAddItem(product)}
                                            className="group relative aspect-[4/5] bg-white border border-slate-100 rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
                                        >
                                            <div className="size-10 rounded-full bg-slate-50 flex items-center justify-center mb-3 group-hover:bg-primary/5 transition-colors">
                                                <span className="material-symbols-outlined text-slate-200 group-hover:text-primary transition-colors">image</span>
                                            </div>
                                            <p className="text-[10px] font-bold text-slate-900 line-clamp-2 leading-tight mb-1">{product.name}</p>
                                            <p className="text-[9px] font-black text-primary uppercase">R$ {product.price}</p>

                                            <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 rounded-xl flex items-center justify-center transition-opacity">
                                                <span className="text-[10px] font-black text-white uppercase tracking-widest">Adicionar</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )
                        ) : (
                            <div className="grid grid-cols-1 gap-4">
                                {filteredTemplates.map((tpl) => (
                                    <div
                                        key={tpl.id}
                                        onClick={() => handleLoadTemplate(tpl)}
                                        className="group border border-slate-100 rounded-2xl overflow-hidden cursor-pointer hover:border-primary transition-all hover:shadow-xl hover:shadow-primary/5"
                                    >
                                        <div className="h-28 bg-slate-50 relative flex items-center justify-center p-4">
                                            {/* Minimalistic Preview UI using the actual template items scaled down */}
                                            <div className="w-[80px] h-[110px] bg-white shadow-md border-[0.5px] border-slate-100 relative overflow-hidden group-hover:scale-105 transition-transform">
                                                {tpl.items.map((item, idx) => (
                                                    <div
                                                        key={`${tpl.id}-${item.id}-${idx}`}
                                                        style={{
                                                            left: `${(item.x / 500) * 100}%`,
                                                            top: `${(item.y / 700) * 100}%`,
                                                            width: `${(item.width / 500) * 100}%`,
                                                            height: `${(item.height / 700) * 100}%`,
                                                        }}
                                                        className="absolute border-[0.2px] border-primary/20 bg-primary/5"
                                                    />
                                                ))}
                                            </div>
                                            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                                                <span className="text-[9px] font-black text-primary bg-white px-3 py-1.5 rounded-full shadow-lg uppercase tracking-widest">Carregar Layout</span>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-white border-t border-slate-50 flex justify-between items-center">
                                            <div>
                                                <p className="text-[10px] font-black text-slate-800 uppercase tracking-wider">{tpl.name}</p>
                                                <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase leading-none">{tpl.items.length} ITENS • {tpl.pageFormat}</p>
                                            </div>
                                            <span className="material-symbols-outlined text-slate-200 text-sm group-hover:text-primary transition-transform group-hover:translate-x-1">arrow_forward_ios</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {(activeSidebarTab === 'library' && filteredLibrary.length === 0 && !isLibraryLoading) && (
                            <div className="py-12 text-center">
                                <span className="material-symbols-outlined text-4xl text-slate-100 mb-2">inventory_2</span>
                                <p className="text-[10px] font-bold text-slate-300 uppercase">Nenhum produto encontrado</p>
                            </div>
                        )}
                    </div>
                </aside>
            )}

            {/* Main Editor Area */}
            <main className="flex-1 relative flex flex-col overflow-hidden">
                {/* Top Bar */}
                <div className="h-16 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl z-20 flex items-center justify-between px-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <h1 className="text-sm font-black text-slate-900 uppercase tracking-wider">Premium Editor</h1>
                        <div className="h-4 w-px bg-slate-200" />
                        <button
                            onClick={() => setIsPreviewMode(!isPreviewMode)}
                            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all
                                ${isPreviewMode ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                        >
                            <span className="material-symbols-outlined text-[16px]">{isPreviewMode ? 'visibility_off' : 'visibility'}</span>
                            {isPreviewMode ? 'Sair do Preview' : 'Modo Preview'}
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleExportImage}
                            disabled={isExporting}
                            className={`flex items-center gap-2 px-6 py-2 rounded-full text-[10px] font-black uppercase transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95
                                ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}
                                ${isPro ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}
                        >
                            <span className="material-symbols-outlined text-[18px]">{isPro ? 'download' : 'lock'}</span>
                            {isExporting ? 'Exportando...' : isPro ? 'Exportar PNG' : 'Exportar (PRO)'}
                        </button>
                    </div>
                </div>

                <div
                    className={`flex-1 overflow-auto p-20 flex items-start justify-center transition-colors duration-500
                        ${isPreviewMode ? 'bg-slate-900' : 'bg-slate-200/30'}`}
                    onMouseDown={() => setSelectedId(null)}
                >
                    <div className="relative">
                        <div
                            ref={canvasRef}
                            className={`bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] rounded-sm relative overflow-hidden group/canvas transition-all duration-500
                                ${pageFormat === 'A4' ? 'w-[500px] h-[707px]' :
                                    pageFormat === 'Tabloid' ? 'w-[500px] h-[772px]' :
                                        pageFormat === 'Instagram' ? 'w-[500px] h-[500px]' :
                                            pageFormat === 'TV' ? 'w-[500px] h-[281px]' : 'w-[500px] h-[888px]'}
                                ${isPreviewMode ? 'shadow-2xl shadow-black/80 ring-1 ring-white/10' : ''}`}
                        >
                            {/* Dashboard Placeholder */}
                            {!isPreviewMode && <div className="absolute inset-4 border border-dashed border-slate-200/50 pointer-events-none rounded-lg z-0" />}

                            {/* Print Guides */}
                            {showPrintGuides && !isPreviewMode && (
                                <div className="absolute inset-0 pointer-events-none z-40">
                                    {/* Bleed Guide (3mm ~ 15px) */}
                                    <div className="absolute inset-[15px] border border-red-400/20" />
                                    {/* Safe Zone (5mm ~ 30px) */}
                                    <div className="absolute inset-[30px] border border-dashed border-blue-400/30">
                                        <div className="absolute -top-4 left-0 text-[8px] font-bold text-blue-400/50 uppercase">Margem de Segurança</div>
                                    </div>
                                </div>
                            )}

                            {/* Guided Grid */}
                            <div className={`absolute inset-0 grid grid-cols-[repeat(20,1fr)] grid-rows-[repeat(28,1fr)] pointer-events-none transition-opacity duration-300
                                ${(isDragging || isResizing) && !isPreviewMode ? 'opacity-100' : 'opacity-0'}`}>
                                {Array.from({ length: 560 }).map((_, i) => (
                                    <div key={i} className="border-[0.5px] border-cyan-400/5" />
                                ))}
                            </div>

                            {items.map((itemValue: CanvasItem) => (
                                <div
                                    key={itemValue.id}
                                    onMouseDown={(e: React.MouseEvent) => handleDragStart(e, itemValue)}
                                    style={{
                                        left: `${itemValue.x}px`,
                                        top: `${itemValue.y}px`,
                                        width: `${itemValue.width}px`,
                                        height: `${itemValue.height}px`
                                    }}
                                    className={`absolute bg-white flex flex-col items-center justify-center p-4 transition-[border,ring,shadow,transform,opacity] duration-200
                                        ${isPreviewMode ? 'border-none' : 'cursor-move'}
                                        ${selectedId === itemValue.id && !isPreviewMode ? 'ring-4 ring-primary/20 border-2 border-primary z-40' : 'border border-slate-100 hover:border-slate-300 z-10'}
                                        ${draggingId === itemValue.id ? 'opacity-60 scale-105 shadow-2xl rotate-1 z-50' : 'opacity-100 scale-100 shadow-sm'}
                                        ${resizingState?.id === itemValue.id ? 'opacity-80 z-50' : ''}
                                    `}
                                >
                                    <span className="material-symbols-outlined text-slate-200 text-4xl mb-2 pointer-events-none">image</span>
                                    <h4 className="text-[10px] font-black uppercase text-center text-slate-900 leading-tight pointer-events-none">{itemValue.name}</h4>
                                    <div className="mt-2 text-primary font-black flex items-baseline leading-none pointer-events-none">
                                        <span className="text-[8px] mr-0.5">R$</span>
                                        <span className="text-xl">{itemValue.price}</span>
                                    </div>

                                    {/* Selection Controls */}
                                    {selectedId === itemValue.id && !draggingId && !resizingState && !isPreviewMode && (
                                        <>
                                            {/* Resize Handles */}
                                            {['tl', 'tr', 'bl', 'br'].map((handle) => (
                                                <div
                                                    key={handle}
                                                    onMouseDown={(e: React.MouseEvent) => handleResizeStart(e, itemValue, handle as any)}
                                                    className={`absolute size-3 bg-white border-2 border-primary rounded-full z-50 shadow-sm
                                                        ${handle === 'tl' ? '-top-1.5 -left-1.5 cursor-nwse-resize' : ''}
                                                        ${handle === 'tr' ? '-top-1.5 -right-1.5 cursor-nesw-resize' : ''}
                                                        ${handle === 'bl' ? '-bottom-1.5 -left-1.5 cursor-nesw-resize' : ''}
                                                        ${handle === 'br' ? '-bottom-1.5 -right-1.5 cursor-nwse-resize' : ''}
                                                    `}
                                                />
                                            ))}

                                            {/* Floating Smart Toolbar */}
                                            <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 bg-slate-900 rounded-full shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
                                                <button
                                                    onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
                                                    onClick={() => handleDuplicateItem(itemValue)}
                                                    className="size-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors" title="Duplicar"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">content_copy</span>
                                                </button>
                                                <button
                                                    onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
                                                    onClick={() => handleDeleteItem(itemValue.id)}
                                                    className="size-8 rounded-full hover:bg-red-500/20 flex items-center justify-center text-red-400 transition-colors" title="Excluir"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Preflight Bar */}
                {preflightWarnings.length > 0 && !isPreviewMode && (
                    <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 bg-amber-500 text-white rounded-full shadow-2xl animate-in slide-in-from-bottom-4 duration-500 z-50">
                        <span className="material-symbols-outlined text-sm">warning</span>
                        <span className="text-[10px] font-black uppercase tracking-wider">{preflightWarnings[0]}</span>
                    </div>
                )}

                <footer className="h-10 border-t border-slate-200/60 bg-white/50 backdrop-blur-md px-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">A4 • 300 DPI</span>
                        <div className="size-1.5 bg-green-500 rounded-full" />
                    </div>
                    <button className="text-[10px] font-black uppercase tracking-tighter text-slate-900 hover:text-primary transition-colors" onClick={() => setIsDragging(!isDragging)}>
                        Simular Grades
                    </button>
                </footer>
            </main>

            {/* Right Sidebar - Properties */}
            <aside className="w-80 h-full border-l border-slate-200/60 bg-white/80 backdrop-blur-xl z-20 flex flex-col shadow-2xl shadow-slate-200/neg-50">
                <div className="p-6 border-b border-slate-100 flex gap-4">
                    <button
                        onClick={() => setActivePropsTab('item')}
                        className={`text-[10px] font-black uppercase tracking-widest transition-all
                            ${activePropsTab === 'item' ? 'text-slate-900 border-b-2 border-primary pb-1' : 'text-slate-400 hover:text-slate-600 pb-1'}`}
                    >
                        Item
                    </button>
                    <button
                        onClick={() => setActivePropsTab('print')}
                        className={`text-[10px] font-black uppercase tracking-widest transition-all
                            ${activePropsTab === 'print' ? 'text-slate-900 border-b-2 border-primary pb-1' : 'text-slate-400 hover:text-slate-600 pb-1'}`}
                    >
                        Impressão
                    </button>
                    <button
                        onClick={() => setActivePropsTab('share')}
                        className={`text-[10px] font-black uppercase tracking-widest transition-all
                            ${activePropsTab === 'share' ? 'text-slate-900 border-b-2 border-primary pb-1' : 'text-slate-400 hover:text-slate-600 pb-1'}`}
                    >
                        Distribuição
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {activePropsTab === 'print' ? (
                        <div className="p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <section className="space-y-4">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Configurações de Saída</label>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                                        <span className="text-[10px] font-bold text-slate-900 uppercase">Formato de Página</span>
                                        <select
                                            value={pageFormat}
                                            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPageFormat(e.target.value as 'A4' | 'Tabloid')}
                                            className="bg-transparent text-[10px] font-black border-none focus:ring-0 text-right appearance-none cursor-pointer"
                                        >
                                            <option value="A4">A4 (Impresso)</option>
                                            <option value="Tabloid">Tabloide (Impresso)</option>
                                            {!isPro && <option disabled>✨ Formatos Sociais (PRO)</option>}
                                            <option value="Instagram" disabled={!isPro}>Instagram {isPro ? '(Quadrado)' : '🔒'}</option>
                                            <option value="TV" disabled={!isPro}>TV {isPro ? '(Landscape)' : '🔒'}</option>
                                            <option value="WhatsApp" disabled={!isPro}>WhatsApp {isPro ? '(Status)' : '🔒'}</option>
                                        </select>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                                        <span className="text-[10px] font-bold text-slate-900 uppercase">Guias de Impressão</span>
                                        <button
                                            onClick={() => setShowPrintGuides(!showPrintGuides)}
                                            className={`size-10 rounded-lg flex items-center justify-center transition-all 
                                                ${showPrintGuides ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'}`}
                                        >
                                            <span className="material-symbols-outlined text-sm">{showPrintGuides ? 'visibility' : 'visibility_off'}</span>
                                        </button>
                                    </div>
                                </div>
                            </section>

                            <section className="space-y-4">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Saída Digital (Redes Sociais)</label>
                                <button
                                    onClick={handleExportImage}
                                    disabled={isExporting}
                                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-200/50 active:scale-95 disabled:opacity-50
                                        ${isPro ? 'bg-primary text-white hover:bg-primary/90' : 'bg-slate-100 text-slate-400'}`}
                                >
                                    <span className="material-symbols-outlined text-[18px]">{isPro ? 'image' : 'lock'}</span>
                                    {isExporting ? 'Processando...' : isPro ? 'Gerar PNG' : 'Gerar PNG (PRO)'}
                                </button>
                            </section>

                            <section className="space-y-4">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Saída para Gráfica</label>
                                <button
                                    onClick={handleExportPDF}
                                    disabled={isExporting}
                                    className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-200/50 active:scale-95 disabled:opacity-50
                                        ${isPro ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-slate-100 text-slate-400'}`}
                                >
                                    <span className="material-symbols-outlined text-[18px]">{isPro ? 'picture_as_pdf' : 'lock'}</span>
                                    {isExporting ? 'Processando...' : isPro ? 'Gerar PDF (300 DPI)' : 'Gerar PDF (PRO)'}
                                </button>
                                <p className="text-[9px] text-slate-400 text-center leading-relaxed font-bold uppercase tracking-tight">Qualidade Profissional com Margens de Sangria</p>
                            </section>
                        </div>
                    ) : activePropsTab === 'share' ? (
                        <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                            <section className="space-y-4">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Compartilhamento Rápido</label>
                                <div className="grid grid-cols-1 gap-3">
                                    <button
                                        onClick={handleShare}
                                        className="w-full flex items-center justify-between p-4 bg-primary text-white rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="material-symbols-outlined">{isPro ? 'share' : 'lock'}</span>
                                            <div className="text-left">
                                                <p className="text-[10px] font-black uppercase tracking-widest">
                                                    {isPro ? 'Compartilhar Agora' : 'Liberar Social Share'}
                                                </p>
                                                <p className="text-[8px] font-bold opacity-70 uppercase mt-0.5">
                                                    {isPro ? 'WhatsApp / Instagram / Etc' : 'Recurso Exclusivo PRO'}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                    </button>
                                </div>
                            </section>

                            <section className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Histórico de Envios</label>
                                    <span className="text-[8px] font-bold text-slate-300 uppercase">{exportHistory.length} REGISTROS</span>
                                </div>
                                <div className="space-y-3">
                                    {exportHistory.length === 0 ? (
                                        <div className="py-12 border-2 border-dashed border-slate-50 rounded-2xl text-center">
                                            <span className="material-symbols-outlined text-slate-100 text-4xl mb-2">history</span>
                                            <p className="text-[9px] font-black text-slate-200 uppercase tracking-widest">Nenhum envio recente</p>
                                        </div>
                                    ) : (
                                        exportHistory.map((h) => (
                                            <div key={h.id} className="group p-3 bg-white border border-slate-50 rounded-xl flex items-center gap-4 hover:border-primary transition-all">
                                                <div className="size-12 bg-slate-50 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100">
                                                    {h.thumbnail && <img src={h.thumbnail} alt="Preview" className="w-full h-full object-cover" />}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[9px] font-black text-slate-900 uppercase truncate" title={h.filename}>{h.filename}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-[7px] font-black px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded uppercase">{h.format}</span>
                                                        <span className="text-[7px] font-bold text-slate-300 uppercase">{h.date}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </section>
                        </div>
                    ) : selectedItem ? (
                        <div className="p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <section className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Nome do Produto</label>
                                    <textarea
                                        className="w-full bg-slate-50 border-none rounded-xl text-xs font-bold p-3 focus:ring-1 focus:ring-primary/20"
                                        rows={2}
                                        value={selectedItem.name}
                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleUpdateItem(selectedItem.id, { name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Preço</label>
                                        <input
                                            className="w-full h-10 bg-slate-50 border-none rounded-xl text-xs font-bold px-3 focus:ring-1 focus:ring-primary/20"
                                            value={selectedItem.price}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleUpdateItem(selectedItem.id, { price: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Unidade</label>
                                        <select
                                            className="w-full h-10 bg-slate-50 border-none rounded-xl text-[10px] font-bold px-3 focus:ring-1 focus:ring-primary/20 appearance-none"
                                            value={selectedItem.unit}
                                            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleUpdateItem(selectedItem.id, { unit: e.target.value })}
                                        >
                                            <option>Unid</option>
                                            <option>Kg</option>
                                            <option>Litro</option>
                                        </select>
                                    </div>
                                </div>
                            </section>

                            <section className="space-y-4">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Posição e Escala</label>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                    {(['x', 'y', 'width', 'height'] as const).map((attr) => (
                                        <div key={attr} className="flex items-center justify-between bg-slate-50 p-2 rounded-lg">
                                            <span className="text-[9px] font-bold text-slate-400 uppercase">{attr}</span>
                                            <input
                                                type="number"
                                                className="w-12 bg-transparent border-none p-0 text-right text-[10px] font-black focus:ring-0"
                                                value={selectedItem[attr]}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleUpdateItem(selectedItem.id, { [attr]: parseInt(e.target.value) || 0 })}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                            <span className="material-symbols-outlined text-4xl text-slate-200 mb-4">touch_app</span>
                            <p className="text-[10px] font-bold text-slate-400 uppercase leading-relaxed tracking-wider">Selecione um item no encarte para editar</p>
                        </div>
                    )}
                </div>
            </aside>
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

export default PremiumEditor;
