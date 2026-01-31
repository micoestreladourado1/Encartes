
import React from 'react';
import ProjectCard from './ProjectCard';
import { Project } from '../types';

interface ProjectGridProps {
    projects: Project[];
    onSelectProject: (project: Project) => void;
    onSelectPrecisionProject: (project: Project) => void;
    onSelectLayerProject: (project: Project) => void;
    onSelectItemSaverProject: (project: Project) => void;
    onGoToTemplates: () => void;
    onDeleteProject: (id: number) => void;
    isDragging?: boolean;
    onDragStart?: (project: Project) => void;
    onDragEnd?: () => void;
}


const NewProjectCard: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <div onClick={onClick} className="flex flex-col gap-4 group cursor-pointer h-full border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl items-center justify-center p-8 bg-transparent hover:border-primary hover:bg-primary/5 transition-all duration-300 min-h-[320px]">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-full shadow-md group-hover:scale-110 group-hover:shadow-lg transition-transform text-primary ring-1 ring-slate-100 dark:ring-slate-700">
            <span className="material-symbols-outlined text-4xl">add</span>
        </div>
        <div className="text-center">
            <p className="text-text-light dark:text-white font-bold text-lg mb-1 group-hover:text-primary transition-colors">Criar Novo Encarte</p>
            <p className="text-text-muted-light text-sm">Comece do zero ou escolha um modelo</p>
        </div>
    </div>
);

const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, onSelectProject, onSelectPrecisionProject, onSelectLayerProject, onSelectItemSaverProject, onGoToTemplates, onEditProject, onDeleteProject, isDragging, onDragStart, onDragEnd }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
            <NewProjectCard onClick={onGoToTemplates} />
            {projects.map(project => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={() => onSelectProject(project)}
                    onOpenPrecision={() => onSelectPrecisionProject(project)}
                    onOpenLayerEditor={() => onSelectLayerProject(project)}
                    onOpenItemSaver={() => onSelectItemSaverProject(project)}
                    onEdit={() => onEditProject(project)}
                    onDelete={() => onDeleteProject(project.id)}
                    isDragging={isDragging}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                />
            ))}
        </div>
    );
};

export default ProjectGrid;
