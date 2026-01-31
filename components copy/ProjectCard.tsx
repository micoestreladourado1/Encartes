
import React from 'react';
import { Project, ProjectStatus } from '../types';

interface ProjectCardProps {
    project: Project;
    onSelect: () => void;
    onOpenPrecision: () => void;
    onOpenLayerEditor: () => void;
    onOpenItemSaver: () => void;
    onDelete: () => void;
    isDragging?: boolean;
    onDragStart?: (project: Project) => void;
    onDragEnd?: () => void;
}

const StatusBadge: React.FC<{ status: ProjectStatus }> = ({ status }) => {
    const statusStyles: { [key in ProjectStatus]: string } = {
        [ProjectStatus.Ativo]: 'bg-green-100 text-green-700 ring-1 ring-green-600/20',
        [ProjectStatus.Rascunho]: 'bg-amber-100 text-amber-700 ring-1 ring-amber-600/20',
        [ProjectStatus.Finalizado]: 'bg-slate-100 text-slate-600 ring-1 ring-slate-600/20',
    };

    return (
        <div className="absolute top-3 left-3 z-10">
            <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm ${statusStyles[status]}`}>
                {status}
            </span>
        </div>
    );
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, onOpenPrecision, onOpenLayerEditor, onOpenItemSaver, onEdit, onDelete, isDragging, onDragStart, onDragEnd }) => {
    const [showMenu, setShowMenu] = React.useState(false);
    const [isBeingDragged, setIsBeingDragged] = React.useState(false);
    const menuRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleMenu = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowMenu(!showMenu);
    };

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowMenu(false);
        onEdit();
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowMenu(false);
        onDelete();
    };

    const handleDragStart = (e: React.DragEvent) => {
        e.stopPropagation();
        setIsBeingDragged(true);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('projectId', project.id.toString());
        e.dataTransfer.setData('currentStatus', project.status);
        if (onDragStart) onDragStart(project);
    };

    const handleDragEnd = () => {
        setIsBeingDragged(false);
        if (onDragEnd) onDragEnd();
    };

    return (
        <div
            draggable="true"
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onClick={onSelect}
            className={`group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 ring-1 ring-slate-200 dark:ring-slate-800 flex flex-col h-full hover:ring-primary/50 relative
                ${isBeingDragged ? 'opacity-40 scale-95 cursor-grabbing' : 'cursor-grab'}
                ${isDragging && !isBeingDragged ? 'opacity-60' : ''}`}
        >

            {/* Thumbnail Area */}
            <div className="relative aspect-[3/4] bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800/50">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${project.imageUrl}')` }}
                    aria-label={project.title}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <StatusBadge status={project.status} />

                {/* Quick Actions Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2">
                    <button title="Editar" onClick={(e) => { e.stopPropagation(); onSelect(); }} className="bg-primary text-white p-2.5 rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-primary-hover">
                        <span className="material-symbols-outlined text-[20px]">{project.status === ProjectStatus.Finalizado ? 'visibility' : 'edit'}</span>
                    </button>
                    {/* Additional editors can either be here or in a 'more' menu. Keeping them here for now but smaller. */}
                    <button title="Editor de Precisão" onClick={(e) => { e.stopPropagation(); onOpenPrecision(); }} className="bg-white text-text-light p-2 rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-slate-50">
                        <span className="material-symbols-outlined text-[18px]">straighten</span>
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <h3 className="text-text-light dark:text-white text-base font-bold leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">{project.title}</h3>
                    <p className="text-text-muted-light text-xs mb-4 line-clamp-2">Criado por {project.author}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between relative">
                    <div className="text-text-muted-light text-[11px] font-medium flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-md">
                        <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                        {new Date(project.modifiedDate).toLocaleDateString()}
                    </div>

                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={toggleMenu}
                            className="text-text-muted-light hover:text-text-light transition-colors p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                        </button>

                        {showMenu && (
                            <div className="absolute right-0 bottom-full mb-2 w-32 bg-white dark:bg-slate-800 rounded-lg shadow-lg ring-1 ring-slate-200 dark:ring-slate-700 py-1 z-50">
                                <button
                                    onClick={handleEdit}
                                    className="w-full text-left px-4 py-2 text-sm text-text-light dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2"
                                >
                                    <span className="material-symbols-outlined text-[16px]">edit</span>
                                    Editar Informações
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                                >
                                    <span className="material-symbols-outlined text-[16px]">delete</span>
                                    Excluir
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
