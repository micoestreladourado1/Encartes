
import React from 'react';

interface PreviewHeaderProps {
    onGoBack: () => void;
    onGoToExport: () => void;
    zoom: number;
    onZoomIn: () => void;
    onZoomOut: () => void;
    currentPage: number;
    totalPages: number;
    onNextPage: () => void;
    onPrevPage: () => void;
}

const PreviewHeader: React.FC<PreviewHeaderProps> = ({ onGoBack, onGoToExport, zoom, onZoomIn, onZoomOut, currentPage, totalPages, onNextPage, onPrevPage }) => {
    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 floating-bar px-4 py-2 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-6">
            <div className="flex items-center gap-2 pr-4 border-r border-white/10">
                <button onClick={onGoBack} className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-sm font-semibold text-slate-300">
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                    Voltar para Edição
                </button>
            </div>
            <div className="flex items-center gap-1">
                <button onClick={onZoomOut} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-300" title="Zoom Out">
                    <span className="material-symbols-outlined">zoom_out</span>
                </button>
                <span className="text-xs font-mono w-12 text-center text-slate-400">{zoom}%</span>
                <button onClick={onZoomIn} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-300" title="Zoom In">
                    <span className="material-symbols-outlined">zoom_in</span>
                </button>
            </div>
            <div className="h-6 w-px bg-white/10"></div>
            <div className="flex items-center gap-3">
                <button onClick={onPrevPage} disabled={currentPage === 1} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed" title="Página Anterior">
                    <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <span className="text-xs font-bold bg-white/5 px-3 py-1 rounded-full border border-white/10">Página {String(currentPage).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}</span>
                <button onClick={onNextPage} disabled={currentPage === totalPages} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed" title="Próxima Página">
                    <span className="material-symbols-outlined">chevron_right</span>
                </button>
            </div>
            <div className="flex items-center gap-2 pl-4 border-l border-white/10">
                <button onClick={onGoToExport} className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all shadow-lg shadow-primary/20 text-sm font-bold">
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                    Aprovar e Exportar
                </button>
            </div>
        </nav>
    );
};

export default PreviewHeader;
