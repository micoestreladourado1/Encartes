
import React, { useState } from 'react';
import { Template } from '../types';

interface TemplateCardProps {
    template: Template;
    onSelect: () => void;
    onPreview?: () => void;
    onDelete?: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect, onPreview, onDelete }) => {
    const [isDragging, setIsDragging] = useState(false);
    const isPremium = template.badge === 'PREMIUM';

    const regularBadgeColors: { [key: string]: string } = {
        green: 'bg-green-500',
        primary: 'bg-primary',
    };

    const borderClasses: { [key: string]: string } = {
        sky: 'border-sky-400',
        orange: 'border-orange-500',
        amber: 'border-amber-800',
        pink: 'border-pink-500',
    };

    const gradientFromClasses: { [key: string]: string } = {
        sky: 'from-sky-900/80',
        orange: 'from-orange-900/80',
        amber: 'from-stone-900/80',
        pink: 'from-pink-900/80',
    };

    const containerClass = isPremium
        ? `relative aspect-video rounded-xl overflow-hidden shadow-xl border-2 ${borderClasses[template.borderColor || '']}`
        : `relative aspect-[3/4] rounded-xl overflow-hidden bg-white shadow-md border border-slate-100 dark:border-slate-800`;

    const handleDragStart = (e: React.DragEvent) => {
        setIsDragging(true);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('templateId', template.id.toString());
        e.dataTransfer.setData('templateTitle', template.title);
    };

    const handleDragEnd = () => {
        setIsDragging(false);
    };

    return (
        <div
            className={`template-card flex flex-col group ${isDragging ? 'opacity-50' : ''}`}
            draggable={true}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className={containerClass}>
                <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${template.imageUrl}')` }}>
                </div>
                <div className="overlay absolute inset-0 bg-black/40 opacity-0 transition-opacity flex flex-col items-center justify-center gap-3">
                    <button onClick={onSelect} className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 active:scale-95">Usar este modelo</button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onPreview?.();
                        }}
                        className="bg-white/20 backdrop-blur-md text-white p-2.5 rounded-lg hover:bg-white/30 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 delay-75 border border-white/10 active:scale-90"
                        title="Visualizar modelo"
                    >
                        <span className="material-symbols-outlined text-xl">zoom_in</span>
                    </button>
                    {onDelete && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete();
                            }}
                            className="bg-white/20 backdrop-blur-md text-white p-2.5 rounded-lg hover:bg-red-500/80 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 delay-100 border border-white/10 active:scale-90"
                            title="Excluir modelo"
                        >
                            <span className="material-symbols-outlined text-xl">delete</span>
                        </button>
                    )}
                </div>

                {template.badge === 'PREMIUM' && <div className="premium-badge">PREMIUM</div>}
                {template.badge && template.badge !== 'PREMIUM' && (
                    <div className={`absolute top-3 left-3 px-2.5 py-1 ${regularBadgeColors[template.badgeColor || 'primary']} text-white text-[10px] font-bold rounded uppercase tracking-wider`}>
                        {template.badge}
                    </div>
                )}

                {isPremium && template.overlayTitle && (
                    <div className={`absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t ${gradientFromClasses[template.borderColor || '']} to-transparent flex flex-col justify-end p-4`}>
                        <span className="text-white text-[10px] font-bold uppercase tracking-widest opacity-80">{template.overlayCategory}</span>
                        <span className="text-white text-sm font-bold">{template.overlayTitle}</span>
                    </div>
                )}
            </div>
            <div className="mt-4">
                <h3 className="text-sm font-bold dark:text-white">{template.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{template.description}</p>
            </div>
        </div>
    );
};

export default TemplateCard;
