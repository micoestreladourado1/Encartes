import React from 'react';

interface FolderBreadcrumbProps {
    currentFolderName?: string;
    onNavigateToRoot: () => void;
}

const FolderBreadcrumb: React.FC<FolderBreadcrumbProps> = ({ currentFolderName, onNavigateToRoot }) => {
    return (
        <nav className="flex items-center gap-2 text-sm mb-6">
            <button
                onClick={onNavigateToRoot}
                className={`flex items-center gap-1 transition-colors ${currentFolderName
                        ? 'text-primary hover:text-primary-hover font-medium'
                        : 'text-slate-700 dark:text-white font-bold'
                    }`}
            >
                <span className="material-symbols-outlined text-lg">folder_open</span>
                Templates
            </button>

            {currentFolderName && (
                <>
                    <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
                    <span className="text-slate-700 dark:text-white font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-lg text-primary">folder</span>
                        {currentFolderName}
                    </span>
                </>
            )}
        </nav>
    );
};

export default FolderBreadcrumb;
