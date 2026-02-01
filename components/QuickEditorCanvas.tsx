import React from 'react';
import QuickSwapPopover from './QuickSwapPopover';
import { ProductOnCanvas, LibraryProduct, layoutModels, gradeCapacityMap } from '../types';

interface QuickEditorCanvasProps {
    products: ProductOnCanvas[];
    selectedProductId: number | null;
    onSelectProduct?: (productId: number) => void;
    onAddProductClick?: () => void;
    isAddPopoverOpen?: boolean;
    onCloseAddPopover?: () => void;
    onProductAdd?: (productData: Omit<LibraryProduct, 'id'> | { imageUrl: string; name: string }) => void;
    onUpdateFromPopover?: (productId: number, data: { imageUrl: string, name: string }) => void;
    onProductSwap?: (productId: number, newProductData: any) => void;
    onDeleteProduct?: (productId: number) => void;
    onSaveToLibrary?: (productId: number) => void;
    layout: string;
    libraryItems: LibraryProduct[];
    headerIconValue: string;
    headerIconType: 'icon' | 'image';
    theme: string;
    campaignTitle: string;
    campaignSubtitle: string;
    storeName: string;
    footerText: string;
    showHeaderTexts: boolean;
    headerBackgroundImage: string | null;
    modelId: string;
    selectedText: string;
    selectedBoxes: string;
    selectedColors: string;
    selectedFooter: string;
    zoom: string;
    generateCover: boolean;
    isPreview?: boolean;
    standalone?: boolean;
}

const QuickEditorCanvas: React.FC<QuickEditorCanvasProps> = ({
    products,
    selectedProductId,
    onSelectProduct,
    onAddProductClick,
    isAddPopoverOpen,
    onCloseAddPopover,
    onProductAdd,
    onUpdateFromPopover,
    onProductSwap,
    onDeleteProduct,
    onSaveToLibrary,
    layout,
    libraryItems,
    headerIconValue,
    headerIconType,
    theme,
    campaignTitle,
    campaignSubtitle,
    storeName,
    footerText,
    showHeaderTexts,
    headerBackgroundImage,
    modelId,
    selectedText,
    selectedBoxes,
    selectedColors,
    selectedFooter,
    zoom,
    generateCover,
    isPreview = false,
    standalone = false
}) => {

    const themeGradients: { [key: string]: string } = {
        summer: 'summer-gradient',
        default: 'default-gradient',
        christmas: 'christmas-gradient',
    };

    const textStyleConfigs = {
        default: { // Enfático
            name: 'font-black tracking-tighter italic uppercase leading-[1.4] py-1',
            priceMain: 'font-black tracking-tighter italic',
            priceCents: 'font-black'
        },
        balanced: { // Equilibrado
            name: 'font-bold uppercase tracking-normal leading-[1.4] py-1',
            priceMain: 'font-bold tracking-normal',
            priceCents: 'font-bold'
        },
        minimalist: { // Minimalista
            name: 'font-medium uppercase tracking-widest leading-[1.4] opacity-80 py-1',
            priceMain: 'font-medium tracking-wide',
            priceCents: 'font-medium'
        },
        retangular: { // Retangular
            name: 'font-black uppercase tracking-tighter leading-[1.3] py-1',
            priceMain: 'font-black tracking-tighter',
            priceCents: 'font-black'
        }
    };

    const paletteConfigs = {
        intelligent: { // Padrão QROfertas
            headerBg: '#c62828',
            headerGradient: 'radial-gradient(circle, #e53935, #b71c1c)',
            cardBorder: 'border-red-600',
            cardNameBg: 'bg-[#FFF9C4]',
            cardPriceBg: 'bg-[#FFEB3B]',
            priceText: 'text-red-600'
        },
        vibrant: { // Vibrante
            headerBg: '#1a237e',
            headerGradient: 'radial-gradient(circle, #3f51b5, #1a237e)',
            cardBorder: 'border-indigo-600',
            cardNameBg: 'bg-indigo-50',
            cardPriceBg: 'bg-cyan-400',
            priceText: 'text-indigo-900'
        },
        dark: { // Escuro
            headerBg: '#1a1a1a',
            headerGradient: 'radial-gradient(circle, #333333, #000000)',
            cardBorder: 'border-amber-400',
            cardNameBg: 'bg-[#2a2a2a]',
            cardPriceBg: 'bg-amber-400',
            priceText: 'text-black'
        },
        summer: { // Verão Premium
            headerBg: '#ff6f00',
            headerGradient: 'linear-gradient(135deg, #ff8f00 0%, #ff6f00 100%)',
            cardBorder: 'border-orange-500',
            cardNameBg: 'bg-orange-50',
            cardPriceBg: 'bg-yellow-400',
            priceText: 'text-orange-900'
        }
    };

    const currentPalette = paletteConfigs[selectedColors as keyof typeof paletteConfigs] || paletteConfigs.intelligent;
    const currentTS = textStyleConfigs[selectedText as keyof typeof textStyleConfigs] || textStyleConfigs.default;

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetProductId: number) => {
        e.preventDefault();
        const productDataString = e.dataTransfer.getData('application/json');
        if (productDataString) {
            const productData = JSON.parse(productDataString);
            onProductSwap(targetProductId, productData);
        }
    };

    const getLayoutConfig = (layoutId: string) => {
        let containerClass = 'grid-cols-2 gap-6';
        let getItemClass = (index: number) => 'col-span-1';
        let containerStyle: React.CSSProperties = {};
        let getItemStyle = (index: number): React.CSSProperties => ({});

        switch (layoutId) {
            case '1x1':
                containerClass = 'grid-cols-1 gap-8 max-w-[440px] mx-auto';
                break;
            case '2x1':
            case '2-cols':
                containerClass = 'grid-cols-2 gap-8';
                break;
            case '3x1':
            case '3-cols':
                containerClass = 'grid-cols-3 gap-4';
                break;
            case '4-cols':
                containerClass = 'grid-cols-4 gap-3';
                break;
            case '2x2':
                containerClass = 'grid-cols-2 gap-6';
                containerStyle = { gridTemplateRows: 'repeat(2, minmax(0, 1fr))' };
                break;
            case '4x2':
                containerClass = 'grid-cols-4 gap-4';
                containerStyle = { gridTemplateRows: 'repeat(2, minmax(0, 1fr))' };
                break;
            case '5-left':
                containerClass = 'grid-cols-3 grid-rows-2 gap-4';
                containerStyle = { gridTemplateAreas: '"h s1 s2" "h s3 s4"' };
                getItemStyle = (i) => ({ gridArea: i === 0 ? 'h' : `s${i}` });
                break;
            case '5-right':
                containerClass = 'grid-cols-3 grid-rows-2 gap-4';
                containerStyle = { gridTemplateAreas: '"s1 s2 h" "s3 s4 h"' };
                getItemStyle = (i) => ({ gridArea: i === 0 ? 'h' : `s${i}` });
                break;
            case '6-3x2':
                containerClass = 'grid-cols-3 gap-4';
                break;
            case '6-sides':
                containerClass = 'grid-cols-4 grid-rows-2 gap-3';
                containerStyle = { gridTemplateAreas: '"h1 s1 s2 h2" "h1 s3 s4 h2"' };
                getItemStyle = (i) => ({ gridArea: i === 0 ? 'h1' : i === 5 ? 'h2' : `s${i}` });
                break;
            case '7-top':
                containerClass = 'grid-cols-12 gap-4';
                getItemClass = (i) => i < 3 ? 'col-span-4' : 'col-span-3';
                break;
            case '7-bottom':
                containerClass = 'grid-cols-12 gap-4';
                getItemClass = (i) => i < 4 ? 'col-span-3' : 'col-span-4';
                break;
            case '7-side':
                containerClass = 'grid-cols-3 grid-rows-3 gap-4';
                containerStyle = { gridTemplateAreas: '"h s1 s2" "h s3 s4" "h s5 s6"' };
                getItemStyle = (i) => ({ gridArea: i === 0 ? 'h' : `s${i}` });
                break;
            case '8-top':
                containerClass = 'grid-cols-12 gap-3';
                getItemClass = (i) => i < 3 ? 'col-span-4' : 'col-span-2';
                break;
            case '8-bottom':
                containerClass = 'grid-cols-12 gap-3';
                getItemClass = (i) => i < 5 ? 'col-span-2' : 'col-span-4';
                break;
            case '3x3':
                containerClass = 'grid-cols-3 gap-3';
                containerStyle = { gridTemplateRows: 'repeat(3, minmax(0, 1fr))' };
                break;
            case '10-side':
                containerClass = 'grid-cols-4 grid-rows-3 gap-3';
                containerStyle = { gridTemplateAreas: '"h s1 s2 s3" "h s4 s5 s6" "h s7 s8 s9"' };
                getItemStyle = (i) => ({ gridArea: i === 0 ? 'h' : `s${i}` });
                break;
            case '11-center':
                containerClass = 'grid-cols-4 gap-2';
                getItemClass = (i) => i === 5 ? 'col-span-2 row-span-2' : 'col-span-1';
                break;
            case '12-top':
                containerClass = 'grid-cols-4 gap-2';
                containerStyle = { gridTemplateRows: 'repeat(3, minmax(0, 1fr))' };
                break;
            case '4x3':
                containerClass = 'grid-cols-4 gap-2';
                containerStyle = { gridTemplateRows: 'repeat(3, minmax(0, 1fr))' };
                break;
            case '14-v1':
                containerClass = 'grid-cols-4 gap-2';
                getItemClass = (i) => (i === 0 || i === 1) ? 'col-span-2 row-span-2' : 'col-span-1';
                break;
            case '18-v1':
                containerClass = 'grid-cols-6 gap-2';
                getItemClass = () => 'col-span-1';
                break;
            case 'list-10':
                containerClass = 'grid-cols-1 gap-2';
                getItemClass = () => 'col-span-1 h-12 flex flex-row items-center !p-2';
                break;
            case 'list-20':
                containerClass = 'grid-cols-2 gap-2 text-[10px]';
                getItemClass = () => 'col-span-1 h-10 flex flex-row items-center !p-1';
                break;
            default:
                containerClass = 'grid-cols-2 gap-8';
        }
        return { containerClass, getItemClass, containerStyle, getItemStyle };
    };

    const getFontSizeClass = (layout: string, isRowSpan2: boolean) => {
        const capacity = gradeCapacityMap[layout] || 2;
        if (isRowSpan2) return 'text-3xl';

        if (capacity <= 1) return 'text-4xl';
        if (capacity <= 2) return 'text-2xl';
        if (capacity <= 4) return 'text-xl';
        if (capacity <= 6) return 'text-lg';
        if (capacity <= 9) return 'text-base';
        return 'text-[11px]';
    };

    const { containerClass, getItemClass, containerStyle, getItemStyle } = getLayoutConfig(layout);
    const capacity = gradeCapacityMap[layout] || 2;
    const selectedModel = layoutModels.find(m => m.id === modelId) || layoutModels[0];
    const baseWidth = 600;
    const canvasWidth = baseWidth;
    const canvasHeight = (selectedModel.height / selectedModel.width) * baseWidth;

    // --- PROPORTIONAL DIMENSIONS (FIX) ---
    const isSquare = selectedModel.width === selectedModel.height;
    const headerHeightPercent = generateCover ? 1 : (isSquare ? 0.22 : 0.20);
    const flyerHeaderHeight = canvasHeight * headerHeightPercent;
    const flyerPadding = Math.round(canvasWidth * 0.04);
    const flyerGap = Math.round(canvasWidth * 0.03);

    const isCustomImageTheme = theme === 'customImage' && headerBackgroundImage;
    const headerClasses = `w-full relative flex items-center justify-center overflow-hidden shrink-0 ${isCustomImageTheme ? 'bg-cover bg-center' : (themeGradients[theme] || 'summer-gradient')}`;
    const headerStyle = {
        ... (isCustomImageTheme ? { backgroundImage: `url(${headerBackgroundImage})` } : {}),
        height: `${flyerHeaderHeight}px`
    };

    const zoomScale = zoom === 'auto' ? 1 : parseInt(zoom) / 100;

    const renderInnerCanvas = () => (
        <div
            id="encarte-canvas-root"
            className={`${selectedColors === 'dark' ? 'bg-[#0f0f0f]' : 'bg-white'} shadow-2xl relative flex flex-col transition-transform duration-300 ease-in-out antialiased`}
            style={{
                width: `${canvasWidth}px`,
                height: `${canvasHeight}px`,
                transform: standalone ? 'none' : `scale(${zoomScale})`,
                transformOrigin: 'top center',
                marginRight: (zoom === 'auto' || standalone) ? '0' : `-${(1 - zoomScale) * 100}%`,
                marginBottom: (zoom === 'auto' || standalone) ? '0' : `-${(1 - zoomScale) * 100}%`,
                textRendering: 'optimizeLegibility',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale'
            }}
        >
            <div className={`${headerClasses} border-b-4 border-white/20 shadow-inner overflow-hidden`} style={{ ...headerStyle, backgroundColor: currentPalette.headerBg, backgroundImage: `${isCustomImageTheme ? `url(${headerBackgroundImage})` : currentPalette.headerGradient}` }}>
                {!isCustomImageTheme && (
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                )}
                {showHeaderTexts && (
                    <div className={`z-10 text-center text-white px-8 py-4 border-4 ${selectedColors === 'dark' ? 'border-amber-400 bg-black/60' : selectedColors === 'vibrant' ? 'border-cyan-300 bg-indigo-900/40' : 'border-yellow-400 bg-red-900/40'} relative shadow-2xl transition-all ${generateCover ? 'scale-150' : ''}`}>
                        <div className={`absolute -top-3 left-1/2 -translate-x-1/2 ${selectedColors === 'dark' ? 'bg-amber-400 text-black' : selectedColors === 'vibrant' ? 'bg-cyan-300 text-indigo-900' : 'bg-yellow-400 text-red-900'} text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-widest whitespace-nowrap shadow-md`}>
                            {generateCover ? 'CAMPAÑA EXCLUSIVA' : (selectedColors === 'dark' ? 'Edição Premium' : selectedColors === 'vibrant' ? 'Super Destaque' : 'Oferta Especial')}
                        </div>
                        {headerIconValue && (
                            <div className="flex justify-center mb-4">
                                {headerIconType === 'image' ? (
                                    <img src={headerIconValue} alt="Header Icon" className="h-16 w-auto object-contain drop-shadow-lg" />
                                ) : (
                                    <span className={`material-symbols-outlined drop-shadow-md ${selectedColors === 'dark' ? 'text-amber-400' : selectedColors === 'vibrant' ? 'text-cyan-300' : 'text-yellow-300'} ${isSquare ? 'text-4xl' : 'text-6xl'}`}>
                                        {headerIconValue}
                                    </span>
                                )}
                            </div>
                        )}
                        <h1 className={`${generateCover ? 'text-7xl' : isSquare ? 'text-3xl' : 'text-5xl'} font-black uppercase italic tracking-tighter leading-[1.1] py-1 shadow-black/20 text-white truncate max-w-full`}>{campaignTitle}</h1>
                        <p className={`${generateCover ? 'text-3xl mt-4 border-t-2 border-white/20 pt-4' : isSquare ? 'text-xs mt-0.5' : 'text-xl mt-1'} font-bold tracking-[0.2em] ${selectedColors === 'dark' ? 'text-amber-400' : selectedColors === 'vibrant' ? 'text-cyan-300' : 'text-yellow-300'} uppercase py-0.5`}>{campaignSubtitle}</p>

                        {generateCover && (
                            <div className="mt-8 flex flex-col items-center gap-2">
                                <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 text-xs font-black tracking-[0.3em] uppercase">Confira nossas ofertas</div>
                                <span className="material-symbols-outlined text-4xl animate-bounce mt-4">expand_more</span>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {!generateCover && (
                <>
                    <div
                        className={`grid ${containerClass} flex-1 ${standalone ? 'overflow-hidden' : 'overflow-y-auto'} min-h-0 ${selectedColors === 'dark' ? 'bg-[#1a1a1a]' : 'bg-slate-50/50'}`}
                        style={{
                            ...containerStyle,
                            padding: `${flyerPadding}px`,
                            gap: `${flyerGap}px`
                        }}
                    >
                        {(() => {
                            const visibleProducts = products.slice(0, gradeCapacityMap[layout] || 2);
                            console.log('[QuickEditorCanvas] Rendering products:', {
                                totalProducts: products.length,
                                layout,
                                capacity: gradeCapacityMap[layout],
                                visibleCount: visibleProducts.length,
                                products: visibleProducts.map(p => ({ id: p.id, name: p.name, hasImage: !!p.imageUrl, imageUrl: p.imageUrl?.substring(0, 100) }))
                            });
                            return visibleProducts.map((product, index) => {
                                const isEmpty = product.name === 'Produto Vazio' || !product.imageUrl;
                                return (
                                    <div
                                        key={product.id}
                                        className={`relative group ${getItemClass(index)}`}
                                        style={getItemStyle(index)}
                                        onDragOver={!isPreview ? handleDragOver : undefined}
                                        onDrop={!isPreview ? (e) => handleDrop(e, product.id) : undefined}
                                    >
                                        <div
                                            onClick={() => !isPreview && onSelectProduct?.(product.id)}
                                            className={`relative transition-all bg-white ${!isPreview ? 'cursor-pointer' : ''} h-full flex flex-col group/card border-2 ${!isPreview && selectedProductId === product.id ? 'border-primary ring-[12px] ring-primary/10 z-30' :
                                                product.yellowBorder ? 'border-[8px] border-yellow-400 ring-[10px] ring-yellow-400/20 z-10 shadow-[0_20px_50px_rgba(234,179,8,0.3)] scale-[1.02]' :
                                                    selectedBoxes === 'modern' ? 'border-slate-100 hover:border-slate-300' :
                                                        selectedBoxes === 'classic' ? (selectedColors === 'dark' ? 'border-amber-400' : 'border-blue-600') : currentPalette.cardBorder
                                                } ${isEmpty ? 'opacity-80' : ''} rounded-sm overflow-hidden`}
                                        >
                                            <div className={`${selectedBoxes === 'modern' ? 'bg-transparent border-none px-4 pt-4' :
                                                selectedBoxes === 'classic' ? (selectedColors === 'dark' ? 'bg-[#333]' : 'bg-slate-50') + ' border-b-2 border-slate-200 px-2 py-1' :
                                                    currentPalette.cardNameBg + ' border-b-2 ' + currentPalette.cardBorder + ' px-2 py-1.5'
                                                } flex items-center justify-center text-center min-h-[40px]`}>
                                                <h3 className={`${currentTS.name} ${selectedColors === 'dark' ? 'text-amber-100' : 'text-slate-900'} ${selectedBoxes === 'modern' ? 'text-slate-500' : ''
                                                    } ${getFontSizeClass(layout, getItemClass(index).includes('row-span-2'))}`}>
                                                    {isEmpty ? 'PRODUTO VAZIO' : product.name}
                                                </h3>
                                            </div>

                                            <div className={`flex-1 p-2 flex items-center justify-center relative overflow-hidden ${selectedColors === 'dark' ? 'bg-[#222]' : 'bg-white'}`}>
                                                {!isPreview && (
                                                    <div className="absolute top-2 right-2 flex items-center gap-1.5 z-20">
                                                        <div className="flex items-center gap-1.5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-200">
                                                            {!isEmpty && (
                                                                <button onClick={(e) => { e.stopPropagation(); onSaveToLibrary?.(product.id); }} className="bg-primary text-white size-7 rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 active:scale-90" title="Salvar na Biblioteca">
                                                                    <span className="material-symbols-outlined text-[16px]">save</span>
                                                                </button>
                                                            )}
                                                            <button onClick={(e) => { e.stopPropagation(); onDeleteProduct?.(product.id); }} className="bg-red-600 text-white size-7 rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 active:scale-90" title={isEmpty ? "Limpar" : "Excluir Conteúdo"}>
                                                                <span className="material-symbols-outlined text-[16px]">{isEmpty ? 'close' : 'delete'}</span>
                                                            </button>
                                                        </div>
                                                        <div className="bg-primary text-white size-7 rounded-full flex items-center justify-center shadow-lg group-hover/card:scale-110 transition-transform">
                                                            <span className="material-symbols-outlined text-[16px]">{isEmpty ? 'add' : 'edit'}</span>
                                                        </div>
                                                    </div>
                                                )}
                                                {product.imageUrl ? (
                                                    <img
                                                        alt={product.name}
                                                        className="max-h-full max-w-full object-contain transition-transform group-hover/card:scale-105 shadow-sm"
                                                        src={product.imageUrl}
                                                    />
                                                ) : (
                                                    <div className="size-20 bg-slate-100 rounded-full flex items-center justify-center opacity-40">
                                                        <span className="material-symbols-outlined text-3xl text-slate-400">add_photo_alternate</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className={`${selectedBoxes === 'modern' ? (selectedColors === 'dark' ? 'bg-[#222]' : 'bg-white') + ' pb-4' :
                                                selectedBoxes === 'classic' ? (selectedColors === 'dark' ? 'bg-[#333]' : 'bg-white') + ' border-t-2 border-slate-200' :
                                                    (product.highlightPrice ? 'bg-red-700' : currentPalette.cardPriceBg) + ' border-t-2 ' + currentPalette.cardBorder
                                                } p-2 flex flex-col items-center justify-center min-h-[75px] transition-colors relative overflow-hidden`}>
                                                {product.highlightPrice && !selectedBoxes.includes('modern') && (
                                                    <div className="absolute inset-0 bg-white/10 animate-pulse pointer-events-none"></div>
                                                )}
                                                {product.fromPrice && (
                                                    <div className={`flex items-center justify-center gap-1.5 mb-1.5 transition-all w-full`}>
                                                        <div className={`flex items-center gap-1 rounded px-1.5 py-0.5 ${product.highlightPrice ? 'bg-white/20 border border-white/30' :
                                                            (selectedColors === 'dark' ? 'bg-amber-400/10 border border-amber-400/30' : 'bg-slate-100 border border-slate-200')
                                                            }`}>
                                                            <span className={`font-black uppercase ${product.highlightPrice ? 'text-yellow-300' :
                                                                (selectedColors === 'dark' ? 'text-amber-400' : 'text-slate-500')
                                                                } ${capacity <= 2 ? 'text-xs' : 'text-[8px]'}`}>DE</span>
                                                            <span className={`font-black line-through decoration-[2px] ${product.highlightPrice ? 'text-white decoration-yellow-400' :
                                                                (selectedColors === 'dark' ? 'text-amber-100 decoration-red-500' : 'text-slate-600 decoration-red-500')
                                                                } ${capacity <= 2 ? 'text-lg' : 'text-[13px]'}`}>
                                                                R$ {product.fromPrice.main},{product.fromPrice.cents}
                                                            </span>
                                                        </div>
                                                        <span className={`font-black tracking-tighter whitespace-nowrap ${product.highlightPrice ? 'text-yellow-400' :
                                                            (selectedColors === 'dark' ? 'text-amber-400' : 'text-[#c62828]')
                                                            } ${capacity <= 2 ? 'text-xs' : 'text-[9px]'}`}>POR:</span>
                                                    </div>
                                                )}
                                                <div className={`flex items-baseline justify-center leading-none ${currentTS.priceMain} ${selectedBoxes === 'modern' ? (selectedColors === 'dark' ? 'text-amber-400' : 'text-slate-900') :
                                                    selectedBoxes === 'classic' ? 'text-blue-600' : (product.highlightPrice ? 'text-white' : currentPalette.priceText)
                                                    } ${getItemClass(index).includes('row-span-2') ? 'scale-125' : ''} ${product.highlightPrice ? 'scale-110 shadow-sm' : ''} transition-transform`}>
                                                    <span className="text-[12px] mr-1">R$</span>
                                                    <span className={`${getItemClass(index).includes('row-span-2') ? 'text-6xl' : 'text-4xl'}`}>{product.price.main}</span>
                                                    <span className={`text-xl ml-0.5 ${currentTS.priceCents}`}>,{product.price.cents}</span>
                                                </div>
                                                <div className="mt-1 flex items-center justify-center z-10">
                                                    <span className={`${selectedBoxes === 'modern' ? 'bg-slate-100/10 text-slate-500' :
                                                        selectedBoxes === 'classic' ? 'bg-blue-600 text-white' :
                                                            (product.highlightPrice ? 'bg-yellow-400 text-red-900' : (selectedColors === 'dark' ? 'bg-black text-amber-400' : (selectedColors === 'vibrant' ? 'bg-indigo-900 text-white' : 'bg-red-600 text-white')))
                                                        } px-1.5 py-0.5 rounded-sm font-black tracking-tight uppercase shadow-sm ${capacity <= 2 ? 'text-sm' : 'text-[9px]'}`}>
                                                        {product.price.unit}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        {!isPreview && selectedProductId === product.id && (
                                            <QuickSwapPopover
                                                libraryItems={libraryItems}
                                                onUpdate={(data) => onUpdateFromPopover?.(product.id, data)}
                                                onProductSwap={(data) => onProductSwap?.(product.id, data)}
                                                onClose={() => onSelectProduct?.(product.id)}
                                            />
                                        )}
                                    </div>
                                );
                            });
                        })()}
                    </div>

                    {selectedFooter !== 'none' && (
                        <div className={`w-full p-6 border-t border-slate-100 flex justify-between items-center ${selectedColors === 'dark' ? 'bg-black text-white' : 'bg-slate-50'} shrink-0 ${selectedFooter === 'round-large' ? 'rounded-b-[40px] px-10' : ''}`}>
                            <div className="flex flex-col gap-1">
                                <p className={`text-[9px] ${selectedColors === 'dark' ? 'text-amber-400' : 'text-slate-500'} font-bold uppercase`}>{storeName}</p>
                                <p className={`text-[8px] ${selectedColors === 'dark' ? 'text-slate-500' : 'text-slate-400'} max-w-[200px]`}>{footerText}</p>
                            </div>
                            <div className={`${selectedFooter === 'round-large' ? 'bg-primary text-white p-3 rounded-2xl shadow-lg' : 'bg-white p-2 border border-slate-200 rounded-lg'} flex items-center gap-2`}>
                                <div className={`size-8 ${selectedFooter === 'round-large' ? 'bg-white/20' : 'bg-slate-900'} flex items-center justify-center rounded`}>
                                    <span className={`material-symbols-outlined ${selectedFooter === 'round-large' ? 'text-white' : 'text-white'} text-lg`}>qr_code_2</span>
                                </div>
                                <div className={`text-[8px] font-bold ${selectedFooter === 'round-large' ? 'text-white' : 'text-slate-600'} leading-none`}>VEJA MAIS<br />OFERTAS</div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );

    if (standalone) {
        return renderInnerCanvas();
    }

    return (
        <div className="flex-1 flex items-start justify-center overflow-auto p-8 bg-slate-200/50">
            {renderInnerCanvas()}
        </div>
    );
};

export default QuickEditorCanvas;