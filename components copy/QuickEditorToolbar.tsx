
import React from 'react';

interface QuickEditorToolbarProps {
    isQrPanelOpen: boolean;
    onToggleQrPanel: () => void;
    isLibraryOpen: boolean;
    onToggleLibraryPanel: () => void;
    isSettingsPanelOpen: boolean;
    onToggleSettingsPanel: () => void;
    onActivateSelectionMode: () => void;
}

const QuickEditorToolbar: React.FC<QuickEditorToolbarProps> = ({
    isQrPanelOpen,
    onToggleQrPanel,
    isLibraryOpen,
    onToggleLibraryPanel,
    isSettingsPanelOpen,
    onToggleSettingsPanel,
    onActivateSelectionMode
}) => {
    const isSelectionModeActive = !isQrPanelOpen && !isLibraryOpen && !isSettingsPanelOpen;

    return (
        <aside className="w-16 flex flex-col items-center py-4 gap-4 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-30">
            <button
                onClick={onActivateSelectionMode}
                className={`p-3 rounded-xl ${isSelectionModeActive ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                title="Seleção"
            >
                <span className="material-symbols-outlined">touch_app</span>
            </button>
            <button onClick={onToggleLibraryPanel} className={`p-3 rounded-xl ${isLibraryOpen ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`} title="Biblioteca de Produtos">
                <span className="material-symbols-outlined">inventory_2</span>
            </button>
            <button onClick={onToggleQrPanel} className={`p-3 rounded-xl ${isQrPanelOpen ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`} title="QR Code Dinâmico">
                <span className="material-symbols-outlined">qr_code_2</span>
            </button>
            <div className="w-8 h-[1px] bg-slate-200 dark:bg-slate-800 my-2"></div>
            <button onClick={onToggleSettingsPanel} className={`p-3 rounded-xl ${isSettingsPanelOpen ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`} title="Configurações">
                <span className="material-symbols-outlined">settings</span>
            </button>
        </aside>
    );
};

export default QuickEditorToolbar;
