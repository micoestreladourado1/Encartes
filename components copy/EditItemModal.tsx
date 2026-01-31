
import React, { useState, useEffect } from 'react';
import { RealItem } from '../types';

interface EditItemModalProps {
    isOpen: boolean;
    item: RealItem | null;
    onClose: () => void;
    onSave: (updatedItem: RealItem) => void;
}

const EditItemModal: React.FC<EditItemModalProps> = ({ isOpen, item, onClose, onSave }) => {
    const [formData, setFormData] = useState<Partial<RealItem>>({});

    useEffect(() => {
        if (item) {
            setFormData(item);
        } else {
            setFormData({});
        }
    }, [item]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen || !item) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as RealItem);
    };

    return (
        <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div
                className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-lg border border-slate-200 dark:border-slate-800 flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <h2 className="text-lg font-bold flex items-center gap-2 dark:text-white">
                        <span className="material-symbols-outlined text-primary">edit_note</span>
                        Editar Item da Biblioteca
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><span className="material-symbols-outlined">close</span></button>
                </div>
                <form onSubmit={handleSave}>
                    <div className="p-6 grid grid-cols-3 gap-6">
                        <div className="col-span-1">
                            <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2 block">Imagem do Produto</label>
                            <div className="w-full aspect-square rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
                                <img src={formData.imageUrl} alt={formData.name} className="max-h-full max-w-full object-contain" />
                            </div>
                        </div>
                        <div className="col-span-2 space-y-4">
                            <div>
                                <label htmlFor="name" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Nome do Produto</label>
                                <textarea id="name" name="name" value={formData.name || ''} onChange={handleChange} rows={2} className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary"></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="price" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Preço</label>
                                    <input id="price" name="price" type="text" value={formData.price || ''} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary" />
                                </div>
                                <div>
                                    <label htmlFor="savedDate" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Data</label>
                                    <input id="savedDate" name="savedDate" type="text" value={formData.savedDate || ''} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="imageUrl" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">URL da Imagem</label>
                                <input id="imageUrl" name="imageUrl" type="text" value={formData.imageUrl || ''} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary" />
                            </div>
                            <div>
                                <label htmlFor="category" className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Categoria</label>
                                <input id="category" name="category" type="text" value={formData.category || ''} onChange={handleChange} placeholder="Ex: Açougue, Bebidas, Limpeza..." className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary" />
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3 rounded-b-xl">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Cancelar</button>
                        <button type="submit" className="px-6 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-sm">Salvar Alterações</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditItemModal;
