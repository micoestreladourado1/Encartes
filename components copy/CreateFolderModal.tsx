import React, { useState, useEffect } from 'react';

interface CreateFolderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (name: string, description?: string) => void;
}

const CreateFolderModal: React.FC<CreateFolderModalProps> = ({ isOpen, onClose, onSave }) => {
    const [folderName, setFolderName] = useState('');
    const [folderDescription, setFolderDescription] = useState('');

    useEffect(() => {
        if (!isOpen) {
            setFolderName('');
            setFolderDescription('');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (folderName.trim()) {
            onSave(folderName.trim(), folderDescription.trim() || undefined);
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div
                className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-800"
                onClick={e => e.stopPropagation()}
            >
                <form onSubmit={handleSave}>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-2xl">create_new_folder</span>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold dark:text-white">Criar Nova Pasta</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Organize seus templates por categoria</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="folder-name" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Nome da Pasta *
                            </label>
                            <input
                                id="folder-name"
                                type="text"
                                value={folderName}
                                onChange={(e) => setFolderName(e.target.value)}
                                className="w-full h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary px-3"
                                placeholder="Ex: Alerta de Ofertas"
                                required
                                autoFocus
                                maxLength={50}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="folder-description" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Descrição (Opcional)
                            </label>
                            <textarea
                                id="folder-description"
                                value={folderDescription}
                                onChange={(e) => setFolderDescription(e.target.value)}
                                className="w-full h-20 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary px-3 py-2 resize-none"
                                placeholder="Ex: Templates para promoções e alertas especiais"
                                maxLength={150}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary-hover transition-colors shadow-sm flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined text-sm">folder_open</span>
                            Criar Pasta
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateFolderModal;
