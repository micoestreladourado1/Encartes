
import React, { useState } from 'react';
import { Project, Template, ProductOnCanvas, QuickEditorSettings } from '../types';
import PreviewHeader from '../components/PreviewHeader';
import QuickEditorCanvas from '../components/QuickEditorCanvas';
import PreviewFooter from '../components/PreviewFooter';

interface PreviewProps {
    project: Project | Template;
    products: ProductOnCanvas[];
    settings: QuickEditorSettings | null;
    onGoBack: () => void;
    onGoToExport: () => void;
}

const Preview: React.FC<PreviewProps> = ({ project, products, settings, onGoBack, onGoToExport }) => {
    const [zoom, setZoom] = useState(75);
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 4; // Mock total pages

    const handleZoomIn = () => setZoom(prev => Math.min(150, prev + 10));
    const handleZoomOut = () => setZoom(prev => Math.max(30, prev - 10));

    const handleNextPage = () => setCurrentPage(prev => Math.min(totalPages, prev + 1));
    const handlePrevPage = () => setCurrentPage(prev => Math.max(1, prev - 1));

    return (
        <div className="bg-preview-bg text-slate-100 overflow-hidden h-screen flex flex-col items-center justify-center">
            <PreviewHeader
                onGoBack={onGoBack}
                onGoToExport={onGoToExport}
                zoom={zoom}
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
                currentPage={currentPage}
                totalPages={totalPages}
                onNextPage={handleNextPage}
                onPrevPage={handlePrevPage}
            />
            <div className="flex-1 w-full overflow-hidden flex items-center justify-center">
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
                    zoom={zoom.toString()}
                    generateCover={settings?.generateCover || false}
                    isPreview={true}
                />
            </div>
            <PreviewFooter />
        </div>
    );
};

export default Preview;