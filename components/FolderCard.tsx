import React from 'react';
import { TemplateFolder } from '../types';

interface FolderCardProps {
    folder: TemplateFolder;
    templateCount: number;
    onOpen: () => void;
    onDelete: (folderId: string | number) => void;
}

const FolderCard: React.FC<FolderCardProps> = ({ folder, templateCount, onOpen, onDelete }) => {
    return (
        <div
            onClick={onOpen}
            className="relative flex flex-col group border-2 border-slate-200 dark:border-slate-700 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 cursor-pointer hover:border-primary hover:shadow-lg transition-all duration-300"
        >
            <div className="relative aspect-[3/4] flex flex-col items-center justify-center p-6 text-center">
                {/* Folder Icon */}
                <div className="size-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined text-5xl">folder</span>
                </div>

                {/* Folder Name */}
                <h3 className="text-base font-bold dark:text-white mb-2 px-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {folder.name}
                </h3>

                {/* Template Count */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                    <span className="material-symbols-outlined text-sm">description</span>
                    <span className="font-medium">{templateCount} {templateCount === 1 ? 'template' : 'templates'}</span>
                </div>

                {/* Delete Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(folder.id);
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 dark:hover:bg-red-900/30 z-20"
                    title="Excluir Pasta"
                >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                    <div className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        Abrir Pasta
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FolderCard;
