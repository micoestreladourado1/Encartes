
import React from 'react';

interface EditorToolbarProps {
    onGoToTemplates: () => void;
    onAddItem: (type: 'text' | 'shape' | 'qrcode') => void;
    onTriggerImageUpload: () => void;
    onToggleLibraryPanel: () => void;
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({ onGoToTemplates, onAddItem, onTriggerImageUpload, onToggleLibraryPanel }) => {
    return (
        <aside className="w-16 flex-col items-center py-4 gap-4 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-20 hidden md:flex">
            <button className="p-3 bg-primary/10 text-primary rounded-xl" title="Seleção">
                <span className="material-symbols-outlined">near_me</span>
            </button>
            <button onClick={() => onAddItem('text')} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Adicionar Texto">
                <span className="material-symbols-outlined">title</span>
            </button>
            <button onClick={() => onAddItem('shape')} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Formas">
                <span className="material-symbols-outlined">category</span>
            </button>
            <button onClick={onTriggerImageUpload} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Imagens">
                <span className="material-symbols-outlined">image</span>
            </button>
            <button onClick={onToggleLibraryPanel} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Produtos">
                <span className="material-symbols-outlined">shopping_basket</span>
            </button>
            <button onClick={() => onAddItem('qrcode')} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="QR Code">
                <span className="material-symbols-outlined">qr_code_2</span>
            </button>
            <div className="w-8 h-[1px] bg-slate-200 dark:bg-slate-800 my-2"></div>
            <button onClick={onGoToTemplates} className="p-3 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" title="Modelos">
                <span className="material-symbols-outlined">dashboard_customize</span>
            </button>
        </aside>
    );
};

export default EditorToolbar;
