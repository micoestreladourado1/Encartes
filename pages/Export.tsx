
import React, { useState, useRef } from 'react';
import { Project, Template, ProductOnCanvas, QuickEditorSettings } from '../types';
import ExportHeader from '../components/ExportHeader';
import QuickEditorCanvas from '../components/QuickEditorCanvas';

declare var html2canvas: any;

interface ExportProps {
    project: Project | Template;
    products: ProductOnCanvas[];
    settings: QuickEditorSettings | null;
    onGoBack: () => void;
    onGoToDashboard: () => void;
    onGoToTemplates: () => void;
}

const Export: React.FC<ExportProps> = ({ project, products, settings, onGoBack, onGoToDashboard, onGoToTemplates }) => {
    const [exportType, setExportType] = useState('print');
    const [printOptions, setPrintOptions] = useState({
        cropMarks: true,
        bleed: true,
        cmyk: true,
    });
    const totalPages = 3; // Mock total pages
    const [selectedPages, setSelectedPages] = useState([1]);
    const [isDownloading, setIsDownloading] = useState(false);
    const previewRef = useRef<HTMLDivElement>(null);

    const handleDownload = async () => {
        if (!previewRef.current || isDownloading) return;

        setIsDownloading(true);
        try {
            // Wait for all fonts and images to be ready
            if ('fonts' in document) {
                await (document as any).fonts.ready;
            }

            // Create a hidden clone to render at 100% scale for highest precision
            const originalElement = previewRef.current;
            const container = document.createElement('div');
            container.style.position = 'fixed';
            container.style.left = '-9999px';
            container.style.top = '0';
            container.style.width = 'auto';
            container.style.height = 'auto';
            container.style.opacity = '0';
            container.style.pointerEvents = 'none';
            document.body.appendChild(container);

            const clonedElement = originalElement.cloneNode(true) as HTMLElement;

            // --- DEEP STYLE FREEZE (ULTRA FIDELITY) ---
            // Temporarily normalize original element to get true 1:1 styles
            const originalTransform = originalElement.style.transform;
            originalElement.style.transform = 'none';

            const applyComputedStyles = (source: HTMLElement, target: HTMLElement) => {
                const sourceComputed = window.getComputedStyle(source);

                // Comprehensive properties for absolute layout lock
                const propsToSync = [
                    'width', 'height', 'padding', 'margin', 'border',
                    'fontSize', 'fontWeight', 'lineHeight', 'fontFamily',
                    'textAlign', 'display', 'flexDirection', 'alignItems',
                    'justifyContent', 'position', 'left', 'top', 'right', 'bottom',
                    'color', 'backgroundColor', 'borderRadius', 'opacity',
                    'zIndex', 'letterSpacing', 'wordSpacing', 'textTransform',
                    'fontStyle', 'fontVariant', 'boxSizing', 'verticalAlign',
                    'minWidth', 'maxWidth', 'minHeight', 'maxHeight'
                ];

                for (const prop of propsToSync) {
                    (target.style as any)[prop] = (sourceComputed as any)[prop];
                }

                // Recursively sync children
                const sourceChildren = Array.from(source.children) as HTMLElement[];
                const targetChildren = Array.from(target.children) as HTMLElement[];

                sourceChildren.forEach((sourceChild, i) => {
                    const targetChild = targetChildren[i];
                    if (targetChild) {
                        applyComputedStyles(sourceChild, targetChild);
                    }
                });
            };

            // Start deep sync
            applyComputedStyles(originalElement, clonedElement);

            // Restore original transform to the live UI
            originalElement.style.transform = originalTransform;

            // Ensure the canvas root inside the clone also has transform none
            const canvasRoot = clonedElement.querySelector('#encarte-canvas-root') as HTMLElement;
            if (canvasRoot) {
                canvasRoot.style.transform = 'none';
                canvasRoot.style.margin = '0';
                // Force explicit dimensions for the canvas root to prevent clipping at edges
                const originalRoot = originalElement.querySelector('#encarte-canvas-root') as HTMLElement;
                if (originalRoot) {
                    canvasRoot.style.width = originalRoot.offsetWidth + 'px';
                    canvasRoot.style.height = originalRoot.offsetHeight + 'px';
                }
            }

            container.appendChild(clonedElement);

            // Helper to wait for all images to be fully loaded and decoded
            const waitForImages = async (element: HTMLElement) => {
                const images = Array.from(element.querySelectorAll('img'));
                console.log(`[Export] Found ${images.length} images to load`);

                const promises = images.map((img, index) => {
                    console.log(`[Export] Image ${index + 1}:`, {
                        src: img.src?.substring(0, 100),
                        complete: img.complete,
                        naturalWidth: img.naturalWidth,
                        naturalHeight: img.naturalHeight
                    });

                    if (img.complete && img.naturalWidth > 0) {
                        return img.decode().catch(() => { });
                    }
                    return new Promise((resolve) => {
                        img.onload = () => {
                            console.log(`[Export] Image ${index + 1} loaded successfully`);
                            img.decode().then(resolve).catch(resolve);
                        };
                        img.onerror = (e) => {
                            console.error(`[Export] Image ${index + 1} failed to load:`, e);
                            resolve(null);
                        };
                        // Force reload if not complete
                        if (!img.complete) {
                            const currentSrc = img.src;
                            img.src = '';
                            img.src = currentSrc;
                        }
                    });
                });
                await Promise.all(promises);
                console.log('[Export] All images loaded and decoded');
            };

            // Small delay to ensure browser paints the clone and fonts settle
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Comprehensive font loading check
            if ('fonts' in document) {
                await (document as any).fonts.ready;
                // Double check specific Inter variants
                const fontsToLoad = [
                    'italic 400 12px Inter',
                    'italic 700 12px Inter',
                    'italic 900 12px Inter',
                    '400 12px Inter',
                    '700 12px Inter',
                    '900 12px Inter'
                ];
                try {
                    await Promise.all(fontsToLoad.map(f => (document as any).fonts.load(f)));
                } catch (e) { console.warn("Some fonts might not be fully loaded, proceeding anyway..."); }
            }

            // Explicitly wait for all images in the clone
            await waitForImages(clonedElement);

            // Additional verification: check if all images have valid dimensions
            const finalImages = Array.from(clonedElement.querySelectorAll('img'));
            const invalidImages = finalImages.filter(img => !img.complete || img.naturalWidth === 0);
            if (invalidImages.length > 0) {
                console.warn(`[Export] Warning: ${invalidImages.length} images may not be fully loaded`);
                // Wait additional time for problematic images
                await new Promise(resolve => setTimeout(resolve, 3000));
                await waitForImages(clonedElement);
            }

            console.log('[Export] Starting html2canvas capture...');
            const canvas = await html2canvas(clonedElement, {
                scale: 5, // Locked at 5 for high-end professional quality
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: true, // Enable logging to see what html2canvas is doing
                imageTimeout: 15000, // Increase timeout to 15 seconds
                onclone: (clonedDoc: Document) => {
                    const body = clonedDoc.body;
                    body.style.overflow = 'hidden';
                    const clonedRoot = clonedDoc.getElementById('encarte-canvas-root');
                    if (clonedRoot) {
                        (clonedRoot.style as any).webkitFontSmoothing = 'antialiased';
                        (clonedRoot.style as any).mozOsxFontSmoothing = 'grayscale';
                        clonedRoot.style.textRendering = 'optimizeLegibility';
                        clonedRoot.style.transform = 'none';
                        clonedRoot.style.boxShadow = 'none';
                    }
                }
            });
            console.log('[Export] html2canvas capture complete');

            // Clean up
            document.body.removeChild(container);

            const dataUrl = canvas.toDataURL('image/png', 1.0);
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = `encarte-${project.id || 'final'}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error("Erro ao gerar o download:", error);
            alert("Não foi possível gerar o download. Verifique o console para mais detalhes.");
        } finally {
            setIsDownloading(false);
        }
    };


    const handlePrintOptionChange = (option: keyof typeof printOptions) => {
        setPrintOptions(prev => ({ ...prev, [option]: !prev[option] }));
    };

    const handlePageSelect = (pageNumber: number) => {
        setSelectedPages(prev =>
            prev.includes(pageNumber)
                ? prev.filter(p => p !== pageNumber)
                : [...prev, pageNumber]
        );
    };

    const handleSelectAll = () => {
        if (selectedPages.length === totalPages) {
            setSelectedPages([]);
        } else {
            setSelectedPages(Array.from({ length: totalPages }, (_, i) => i + 1));
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#0d141b] dark:text-slate-50 min-h-screen">
            <ExportHeader onGoToDashboard={onGoToDashboard} onGoToTemplates={onGoToTemplates} />
            <main className="max-w-[1200px] mx-auto px-4 py-8">
                <div className="flex flex-wrap gap-2 px-4 mb-2">
                    <a onClick={onGoBack} className="text-[#4c739a] dark:text-slate-400 text-sm font-medium hover:underline cursor-pointer">Editor</a>
                    <span className="text-[#4c739a] dark:text-slate-500 text-sm">/</span>
                    <span className="text-sm font-medium">Exportar Projeto</span>
                </div>
                <div className="flex flex-wrap justify-between items-end gap-3 px-4 mb-6">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-[#0d141b] dark:text-slate-50 text-3xl font-bold tracking-tight">Exportar Encarte</h1>
                        <p className="text-[#4c739a] dark:text-slate-400 text-sm">Configure o formato ideal para as suas ofertas chegarem aos clientes.</p>
                    </div>
                    <button onClick={onGoBack} className="flex items-center justify-center rounded-lg h-9 px-4 bg-[#e7edf3] dark:bg-slate-800 text-[#0d141b] dark:text-slate-200 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        <span className="material-symbols-outlined text-base mr-2">arrow_back</span>
                        Voltar ao Editor
                    </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-4">
                    {/* Left Side: Configuration */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        <section className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                                <h3 className="text-lg font-bold flex items-center">
                                    <span className="material-symbols-outlined mr-2 text-primary">settings</span>
                                    Configurações de Formato
                                </h3>
                            </div>
                            <div className="p-6 flex flex-col gap-4">
                                {/* Print Option Card */}
                                <div
                                    onClick={() => setExportType('print')}
                                    className={`relative flex flex-col gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${exportType === 'print'
                                            ? 'border-primary bg-primary/[0.02] dark:bg-primary/[0.05] shadow-md'
                                            : 'border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`mt-1 flex-shrink-0 size-5 rounded-full border-2 flex items-center justify-center transition-colors ${exportType === 'print' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'
                                            }`}>
                                            {exportType === 'print' && <div className="size-2.5 rounded-full bg-primary" />}
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-center mb-1">
                                                <h4 className="font-bold text-slate-900 dark:text-slate-100">Imprimir / PDF</h4>
                                                <span className="px-2.5 py-0.5 bg-primary text-white text-[10px] font-black rounded-lg transform uppercase tracking-tight">Recomendado</span>
                                            </div>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Alta resolução (300 DPI) com marcas de corte e sangria para gráficas.</p>
                                        </div>
                                    </div>

                                    {exportType === 'print' && (
                                        <div className="pl-9 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 animate-in fade-in slide-in-from-top-2 duration-300">
                                            {[
                                                { id: 'cropMarks', label: 'Marcas de corte' },
                                                { id: 'bleed', label: 'Sangria (3mm)' },
                                                { id: 'cmyk', label: 'Cores CMYK' }
                                            ].map((opt) => (
                                                <div
                                                    key={opt.id}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handlePrintOptionChange(opt.id as keyof typeof printOptions);
                                                    }}
                                                    className="flex items-center gap-2 group cursor-pointer"
                                                >
                                                    <div className={`size-5 rounded flex items-center justify-center transition-colors ${printOptions[opt.id as keyof typeof printOptions]
                                                            ? 'bg-primary text-white'
                                                            : 'bg-slate-100 dark:bg-slate-800 text-transparent'
                                                        }`}>
                                                        <span className="material-symbols-outlined text-sm font-bold">check</span>
                                                    </div>
                                                    <span className={`text-xs font-semibold transition-colors ${printOptions[opt.id as keyof typeof printOptions]
                                                            ? 'text-slate-900 dark:text-slate-100'
                                                            : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-700'
                                                        }`}>
                                                        {opt.label}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Digital Image Card */}
                                <div
                                    onClick={() => setExportType('digital')}
                                    className={`flex items-start gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${exportType === 'digital'
                                            ? 'border-primary bg-primary/[0.02] dark:bg-primary/[0.05] shadow-md'
                                            : 'border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                        }`}
                                >
                                    <div className={`mt-1 flex-shrink-0 size-5 rounded-full border-2 flex items-center justify-center transition-colors ${exportType === 'digital' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'
                                        }`}>
                                        {exportType === 'digital' && <div className="size-2.5 rounded-full bg-primary" />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Imagem Digital (JPG/PNG)</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Otimizado para carregamento rápido em sites e e-mail marketing.</p>
                                    </div>
                                </div>

                                {/* Social Media Card */}
                                <div
                                    onClick={() => setExportType('social')}
                                    className={`flex items-start gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${exportType === 'social'
                                            ? 'border-primary bg-primary/[0.02] dark:bg-primary/[0.05] shadow-md'
                                            : 'border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                        }`}
                                >
                                    <div className={`mt-1 flex-shrink-0 size-5 rounded-full border-2 flex items-center justify-center transition-colors ${exportType === 'social' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'
                                        }`}>
                                        {exportType === 'social' && <div className="size-2.5 rounded-full bg-primary" />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Redes Sociais</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Formatos específicos para WhatsApp, Instagram e Facebook.</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <section className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                            <h3 className="text-lg font-bold mb-4 flex items-center">
                                <span className="material-symbols-outlined mr-2 text-primary">layers</span>
                                Páginas do Projeto
                            </h3>
                            <div className="grid grid-cols-4 gap-3">
                                {/* Page Thumbnails */}
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <div key={page} onClick={() => handlePageSelect(page)} className="relative aspect-[3/4] rounded-lg bg-slate-50 dark:bg-slate-900 overflow-hidden cursor-pointer group">
                                        <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800"></div>
                                        <div className={`absolute top-1 right-1 size-5 flex items-center justify-center text-[10px] font-bold rounded-full transition-colors ${selectedPages.includes(page) ? 'bg-primary text-white' : 'bg-slate-800/80 text-white'}`}>{page}</div>
                                        {selectedPages.includes(page) && <div className="absolute inset-0 bg-primary/10 border-2 border-primary rounded-lg"></div>}
                                    </div>
                                ))}
                                <div className="flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg aspect-[3/4] text-slate-400 hover:text-primary hover:border-primary transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-3xl">add</span>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center justify-between text-sm">
                                <span className="text-slate-500 dark:text-slate-400 font-medium">{selectedPages.length} páginas selecionadas</span>
                                <button onClick={handleSelectAll} className="text-primary font-bold hover:underline">
                                    {selectedPages.length === totalPages ? 'Desselecionar Tudo' : 'Selecionar Tudo'}
                                </button>
                            </div>
                        </section>
                    </div>
                    {/* Right Side: Preview */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm h-full flex flex-col">
                            <h3 className="text-lg font-bold mb-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <span className="material-symbols-outlined mr-2 text-primary">visibility</span>
                                    Pré-visualização Final
                                </div>
                                <span className="text-xs font-mono text-slate-400">A4 • 2480x3508 px</span>
                            </h3>
                            <div className="grow flex items-center justify-center bg-background-light dark:bg-slate-900 rounded-lg p-6 mb-6 overflow-hidden relative group">
                                <div ref={previewRef} className="relative shadow-2xl transition-transform group-hover:scale-[1.02] duration-500 transform scale-[0.5] origin-center bg-white">
                                    <QuickEditorCanvas
                                        products={products}
                                        selectedProductId={null}
                                        layout={settings?.layout || 'auto'}
                                        libraryItems={[]}
                                        headerIconValue={settings?.headerIconValue || 'shopping_basket'}
                                        headerIconType={settings?.headerIconType || 'icon'}
                                        theme={settings?.theme || 'default'}
                                        campaignTitle={settings?.campaignTitle || 'OFERTAS'}
                                        campaignSubtitle={settings?.campaignSubtitle || ''}
                                        storeName={settings?.storeName || ''}
                                        footerText={settings?.footerText || ''}
                                        showHeaderTexts={settings?.showHeaderTexts ?? true}
                                        headerBackgroundImage={settings?.headerBackgroundImage || null}
                                        modelId={settings?.selectedModelId || 'fb-feed'}
                                        selectedText={settings?.selectedText || 'default'}
                                        selectedBoxes={settings?.selectedBoxes || 'intelligent'}
                                        selectedColors={settings?.selectedColors || 'intelligent'}
                                        selectedFooter={settings?.selectedFooter || 'round-large'}
                                        zoom="100"
                                        generateCover={settings?.generateCover || false}
                                        isPreview={true}
                                        standalone={true}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col gap-4 mt-auto">
                                <div className="p-3 bg-blue-50 dark:bg-primary/5 rounded-lg border border-blue-100 dark:border-primary/20 flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary text-xl">info</span>
                                    <p className="text-xs text-blue-800 dark:text-blue-300">Seu projeto está otimizado para impressão. Todas as imagens possuem alta resolução (300 DPI+).</p>
                                </div>
                                <button
                                    onClick={handleDownload}
                                    disabled={isDownloading}
                                    className="w-full flex items-center justify-center rounded-xl h-14 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                                >
                                    {isDownloading ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Preparando download...
                                        </>
                                    ) : (
                                        <>
                                            Finalizar e Baixar
                                            <span className="material-symbols-outlined ml-2">download</span>
                                        </>
                                    )}
                                </button>
                                <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                                    Ao clicar, você concorda com nossos <a className="text-primary underline" href="#">Termos de Uso</a>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
export default Export;
