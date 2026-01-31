
import React, { useState, useRef, useEffect } from 'react';

interface ToolbarProps {
    activeStatusFilter: string;
    onStatusFilterChange: (filter: string) => void;
    sortOrder: string;
    onSortOrderChange: (order: string) => void;
    authors: string[];
    activeAuthorFilter: string;
    onAuthorFilterChange: (author: string) => void;
    onStatusDrop?: (newStatus: string) => void;
    isDragging?: boolean;
}

interface FilterButtonProps {
    label: string;
    active: boolean;
    onClick: () => void;
    onDrop?: (status: string) => void;
    isDropTarget?: boolean;
}

const FilterButton: React.FC<FilterButtonProps> = ({ label, active, onClick, onDrop, isDropTarget }) => {
    const [isOver, setIsOver] = React.useState(false);

    const handleDragEnter = (e: React.DragEvent) => {
        e.preventDefault();
        if (label !== 'Todos' && onDrop) {
            setIsOver(true);
        }
    };

    const handleDragLeave = () => {
        setIsOver(false);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        if (label !== 'Todos') {
            e.dataTransfer.dropEffect = 'move';
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsOver(false);

        if (label !== 'Todos' && onDrop) {
            onDrop(label);
        }
    };

    // Segmented control style
    const activeClasses = 'bg-white shadow-sm text-primary font-bold ring-1 ring-slate-200 dark:ring-slate-700 dark:bg-slate-700 dark:text-white';
    const inactiveClasses = 'text-text-muted-light hover:text-text-light hover:bg-slate-200/50 dark:hover:bg-slate-700/50';
    const dropTargetClasses = isDropTarget && label !== 'Todos' ? 'ring-2 ring-primary/30 bg-primary/5' : '';
    const dropOverClasses = isOver ? 'ring-2 ring-primary scale-105 bg-primary/10 shadow-lg' : '';

    return (
        <button
            onClick={onClick}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 
                ${active ? activeClasses : inactiveClasses} 
                ${dropTargetClasses}
                ${dropOverClasses}`}
        >
            {label}
            {isOver && <span className="ml-1">⬇</span>}
        </button>
    );
}

const Toolbar: React.FC<ToolbarProps> = ({ activeStatusFilter, onStatusFilterChange, sortOrder, onSortOrderChange, authors, activeAuthorFilter, onAuthorFilterChange, onStatusDrop, isDragging }) => {
    const filters = ['Todos', 'Ativo', 'Rascunho', 'Finalizado'];

    const [isSortOpen, setIsSortOpen] = useState(false);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const sortRef = useRef<HTMLDivElement>(null);
    const filterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
                setIsSortOpen(false);
            }
            if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
                setIsFilterOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const sortOptions: { [key: string]: string } = {
        'modifiedDate-desc': 'Data de Modificação',
        'modifiedDate-asc': 'Data de Modificação (Antigo)',
        'title-asc': 'Título (A-Z)',
        'title-desc': 'Título (Z-A)',
    };

    return (
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4 bg-transparent">
            {/* Filter Segmented Control */}
            <div className="flex items-center gap-4">
                <div className={`flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 transition-all duration-200
                    ${isDragging ? 'ring-2 ring-primary/50 shadow-lg scale-[1.02]' : ''}`}>
                    {filters.map(filter => (
                        <FilterButton
                            key={filter}
                            label={filter}
                            active={activeStatusFilter === filter}
                            onClick={() => onStatusFilterChange(filter)}
                            onDrop={onStatusDrop}
                            isDropTarget={isDragging}
                        />
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
                <div className="relative" ref={filterRef}>
                    <button
                        onClick={() => setIsFilterOpen(prev => !prev)}
                        className={`flex items-center gap-2 px-3 py-2 text-sm font-medium border rounded-lg transition-all shadow-sm ${activeAuthorFilter !== 'Todos' || isFilterOpen
                            ? 'border-primary text-primary bg-primary/5'
                            : 'text-text-light bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:text-primary'
                            }`}
                    >
                        <span className="material-symbols-outlined text-[18px]">filter_list</span>
                        <span className="hidden sm:inline">Filtrar por Autor</span>
                        {activeAuthorFilter !== 'Todos' && (
                            <span className="ml-1 w-2 h-2 bg-primary rounded-full"></span>
                        )}
                    </button>
                    {isFilterOpen && (
                        <div className="absolute top-full right-0 mt-2 w-60 bg-white dark:bg-slate-800 rounded-xl shadow-card-hover border border-slate-100 dark:border-slate-700 z-50 p-2 animate-in fade-in zoom-in-95 duration-100">
                            <p className="text-[10px] font-bold text-text-muted-light dark:text-slate-500 uppercase px-3 py-2 tracking-wider">Selecione um Autor</p>
                            {authors.map(author => (
                                <button
                                    key={author}
                                    onClick={() => { onAuthorFilterChange(author); setIsFilterOpen(false); }}
                                    className={`w-full text-left text-sm px-3 py-2 rounded-lg flex justify-between items-center transition-colors ${author === activeAuthorFilter ? 'bg-primary/5 text-primary font-medium' : 'text-text-light dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                                >
                                    {author}
                                    {author === activeAuthorFilter && <span className="material-symbols-outlined text-[18px] text-primary">check</span>}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div className="relative" ref={sortRef}>
                    <button
                        onClick={() => setIsSortOpen(prev => !prev)}
                        className={`flex items-center gap-2 px-3 py-2 text-sm font-medium border rounded-lg transition-all shadow-sm ${sortOrder !== 'modifiedDate-desc' || isSortOpen
                                ? 'border-primary text-primary bg-primary/5'
                                : 'text-text-light bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:text-primary'
                            }`}
                    >
                        <span className="material-symbols-outlined text-[18px]">
                            {sortOrder.includes('title') ? 'sort_by_alpha' : 'calendar_month'}
                        </span>
                        <span className="hidden sm:inline">Ordenar</span>
                        {sortOrder !== 'modifiedDate-desc' && (
                            <span className="ml-1 w-2 h-2 bg-primary rounded-full"></span>
                        )}
                    </button>
                    {isSortOpen && (
                        <div className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-card-hover border border-slate-100 dark:border-slate-700 z-50 p-2 animate-in fade-in zoom-in-95 duration-100">
                            <p className="text-[10px] font-bold text-text-muted-light dark:text-slate-500 uppercase px-3 py-2 tracking-wider">Ordernar Por</p>
                            {Object.entries(sortOptions).map(([key, value]) => (
                                <button
                                    key={key}
                                    onClick={() => { onSortOrderChange(key); setIsSortOpen(false); }}
                                    className={`w-full text-left text-sm px-3 py-2 rounded-lg flex justify-between items-center transition-colors ${key === sortOrder ? 'bg-primary/5 text-primary font-medium' : 'text-text-light dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[18px] opacity-70">
                                            {key.includes('desc') ? 'south' : 'north'}
                                        </span>
                                        {value}
                                    </div>
                                    {key === sortOrder && <span className="material-symbols-outlined text-[18px] text-primary">check</span>}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Toolbar;