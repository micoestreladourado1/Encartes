
import React from 'react';
import { Project } from '../types';

interface EditorHeaderProps {
    project: Project;
    onGoBack: () => void;
    onGoToExport: () => void;
    onGoToPreview: () => void;
    onSave?: () => void;
    isSaving?: boolean;
}

const EditorHeader: React.FC<EditorHeaderProps> = ({ project, onGoBack, onGoToExport, onGoToPreview, onSave, isSaving }) => {
    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 z-30 shrink-0">
            <div className="flex items-center gap-4">
                <button onClick={onGoBack} className="flex items-center gap-4 group" title="Voltar para Meus Projetos">
                    <div className="size-8 bg-primary text-white flex items-center justify-center rounded-lg group-hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined">auto_stories</span>
                    </div>
                    <div className="flex flex-col text-left">
                        <h2 className="text-sm font-bold leading-tight tracking-tight text-text-light dark:text-text-dark group-hover:text-primary transition-colors">SKY Pro</h2>
                        <p className="text-[10px] text-text-muted-light uppercase tracking-widest font-semibold">{project.title}</p>
                    </div>
                </button>
            </div>
            <div className="flex items-center gap-3">
                <div className="flex items-center border-r border-slate-200 dark:border-slate-800 pr-3 mr-3 gap-1">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400" title="Desfazer">
                        <span className="material-symbols-outlined">undo</span>
                    </button>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400" title="Refazer">
                        <span className="material-symbols-outlined">redo</span>
                    </button>
                </div>
                <button onClick={onGoToPreview} className="flex min-w-[40px] cursor-pointer items-center justify-center rounded-lg h-10 px-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors" title="Visualizar">
                    <span className="material-symbols-outlined">visibility</span>
                </button>
                <button
                    onClick={onSave}
                    disabled={isSaving}
                    className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSaving ? (
                        <span className="flex items-center gap-2">
                            <span className="animate-spin material-symbols-outlined text-sm">progress_activity</span>
                            Salvando...
                        </span>
                    ) : (
                        <span className="truncate">Salvar</span>
                    )}
                </button>
                <button onClick={onGoToExport} className="flex min-w-[120px] cursor-pointer items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors">
                    <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                    <span className="truncate">Exportar PDF</span>
                </button>
            </div>
        </header>
    );
};

export default EditorHeader;