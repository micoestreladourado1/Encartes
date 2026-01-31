import React, { useState, useEffect } from 'react';
import { Project, ProjectStatus } from '../types';
import { projectService } from '../services/projectService';

interface AddToQueueModalProps {
    onSelect: (projectId: number) => void;
    onClose: () => void;
}

const AddToQueueModal: React.FC<AddToQueueModalProps> = ({ onSelect, onClose }) => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadActiveProjects();
    }, []);

    const loadActiveProjects = async () => {
        setLoading(true);
        try {
            const allProjects = await projectService.getProjects();
            const activeProjects = allProjects.filter(p => p.status === 'Ativo');
            setProjects(activeProjects);
        } catch (error) {
            console.error('Error loading projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredProjects = projects.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (projectId: number) => {
        onSelect(projectId);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Adicionar à Fila</h2>
                            <p className="text-sm text-slate-500 mt-1">Selecione um projeto ativo para agendar</p>
                        </div>
                        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                            <span className="material-symbols-outlined text-2xl">close</span>
                        </button>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Pesquisar projetos..."
                            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
                            <p className="text-slate-500">Carregando projetos...</p>
                        </div>
                    ) : filteredProjects.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-600 mb-4">folder_off</span>
                            <p className="text-slate-500 font-medium">Nenhum projeto ativo encontrado</p>
                            <p className="text-slate-400 text-sm mt-1">Crie um projeto com status "Ativo" primeiro</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredProjects.map(project => (
                                <div
                                    key={project.id}
                                    onClick={() => handleSelect(project.id)}
                                    className="group cursor-pointer bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-primary transition-all overflow-hidden shadow-sm hover:shadow-lg"
                                >
                                    {/* Image */}
                                    <div className="aspect-video bg-slate-200 dark:bg-slate-700 relative overflow-hidden">
                                        {project.imageUrl ? (
                                            <img
                                                src={project.imageUrl}
                                                alt={project.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <span className="material-symbols-outlined text-4xl text-slate-400">image</span>
                                            </div>
                                        )}

                                        {/* Overlay on hover */}
                                        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                            <div className="bg-primary text-white px-4 py-2 rounded-full font-medium shadow-lg">
                                                Selecionar
                                            </div>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="p-3">
                                        <h3 className="font-bold text-slate-900 dark:text-white truncate">{project.title}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                Ativo
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                {project.modified || 'Recente'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            {filteredProjects.length} {filteredProjects.length === 1 ? 'projeto' : 'projetos'} {filteredProjects.length === 1 ? 'disponível' : 'disponíveis'}
                        </p>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddToQueueModal;
