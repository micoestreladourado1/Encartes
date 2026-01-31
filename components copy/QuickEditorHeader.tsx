
import React from 'react';

interface QuickEditorHeaderProps {
    onGoBack: () => void;
    onGoToExport: () => void;
    onGoToPreview: () => void;
    onSave: () => void;
    saveState: 'idle' | 'saving' | 'saved';
}

const QuickEditorHeader: React.FC<QuickEditorHeaderProps> = ({ onGoBack, onGoToExport, onGoToPreview, onSave, saveState }) => {

    const saveButtonBaseClasses = "flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 text-sm font-bold transition-all";
    const saveButtonIdleClasses = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700";
    const saveButtonSavingClasses = "bg-slate-200 dark:bg-slate-700 text-slate-500 cursor-not-allowed";
    const saveButtonSavedClasses = "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800 cursor-not-allowed";

    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 z-40 shrink-0">
            <div className="flex items-center gap-4">
                <button onClick={onGoBack} className="flex items-center gap-4 group" title="Voltar para Templates">
                    <div className="size-8 bg-orange-500 text-white flex items-center justify-center rounded-lg group-hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined">wb_sunny</span>
                    </div>
                    <div className="flex flex-col text-left">
                        <h2 className="text-sm font-bold leading-tight tracking-tight group-hover:text-primary transition-colors">SKY Pro</h2>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Editor De Encartes</p>
                    </div>
                </button>
            </div>
            <div className="flex items-center gap-3">
                <div className="flex items-center border-r border-slate-200 dark:border-slate-800 pr-3 mr-3 gap-1">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400">
                        <span className="material-symbols-outlined">undo</span>
                    </button>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400">
                        <span className="material-symbols-outlined">redo</span>
                    </button>
                </div>
                <button onClick={onGoToPreview} className="flex min-w-[40px] cursor-pointer items-center justify-center rounded-lg h-10 px-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors" title="Visualizar">
                    <span className="material-symbols-outlined">visibility</span>
                </button>
                <button
                    onClick={onSave}
                    disabled={saveState !== 'idle'}
                    className={`${saveButtonBaseClasses} ${saveState === 'saving' ? saveButtonSavingClasses :
                        saveState === 'saved' ? saveButtonSavedClasses :
                            saveButtonIdleClasses
                        }`}
                >
                    {saveState === 'saving' ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span className="truncate">Salvando...</span>
                        </>
                    ) : saveState === 'saved' ? (
                        <>
                            <span className="material-symbols-outlined text-sm mr-1">check_circle</span>
                            <span className="truncate">Salvo!</span>
                        </>
                    ) : (
                        <span className="truncate">Salvar</span>
                    )}
                </button>
                <button onClick={onGoToExport} className="flex min-w-[120px] cursor-pointer items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors">
                    <span className="material-symbols-outlined text-sm">rocket_launch</span>
                    <span className="truncate">Finalizar</span>
                </button>
            </div>
        </header>
    );
};

export default QuickEditorHeader;