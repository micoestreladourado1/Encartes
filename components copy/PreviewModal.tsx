
import React, { useEffect } from 'react';
import { Template } from '../types';

interface PreviewModalProps {
    template: Template | null;
    isOpen: boolean;
    onClose: () => void;
    onSelect: () => void;
}

const PreviewModal: React.FC<PreviewModalProps> = ({ template, isOpen, onClose, onSelect }) => {
    // Close on Escape key
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen || !template) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            {/* Backdrop with blur - Aesthetic Rule: Glassmorphism */}
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all duration-300 scale-100 opacity-100">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-2 rounded-full transition-all duration-200 border border-white/20"
                >
                    <span className="material-symbols-outlined block">close</span>
                </button>

                {/* Image Section */}
                <div className="w-full md:w-2/3 aspect-[3/4] md:aspect-auto md:h-[80vh] bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img
                        src={template.imageUrl}
                        alt={template.title}
                        className="w-full h-full object-contain transition-transform duration-700 hover:scale-110 cursor-zoom-in"
                    />
                </div>

                {/* Content Section */}
                <div className="w-full md:w-1/3 p-6 md:p-8 flex flex-col justify-between bg-white dark:bg-slate-900 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            {template.badge && (
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${template.badge === 'PREMIUM' ? 'bg-amber-500 text-white' : 'bg-primary text-white'
                                    }`}>
                                    {template.badge}
                                </span>
                            )}
                            <span className="text-xs text-slate-400 font-medium">Visualização</span>
                        </div>

                        <h2 className="text-2xl font-bold mb-3 dark:text-white">{template.title}</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                            {template.description || "Este modelo foi otimizado para artes profissionais de alta qualidade. Personalize cada detalhe para atender às necessidades do seu negócio."}
                        </p>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <span className="material-symbols-outlined text-primary">check_circle</span>
                                <span>Totalmente editável</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <span className="material-symbols-outlined text-primary">check_circle</span>
                                <span>Alta resolução (A4)</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <span className="material-symbols-outlined text-primary">check_circle</span>
                                <span>Suporte a múltiplas páginas</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button
                            onClick={onSelect}
                            className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold shadow-lg shadow-primary/20 transform transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">edit_note</span>
                            Usar este modelo
                        </button>
                        <button
                            onClick={onClose}
                            className="w-full py-3 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                            Voltar para a galeria
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PreviewModal;
