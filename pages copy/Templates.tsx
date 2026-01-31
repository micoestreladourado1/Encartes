
import React, { useState, useRef, useEffect } from 'react';
import { Template, TemplateFolder } from '../types';
import TemplateSidebar from '../components/TemplateSidebar';
import TemplateHeader from '../components/TemplateHeader';
import TemplateCard from '../components/TemplateCard';
import FolderCard from '../components/FolderCard';
import CreateFolderModal from '../components/CreateFolderModal';
import FolderBreadcrumb from '../components/FolderBreadcrumb';
import NotificationsPopover from '../components/NotificationsPopover';
import PreviewModal from '../components/PreviewModal';

const mockPremiumBanners: Template[] = [
    { id: 101, title: 'Paraíso de Verão', description: 'Praia Tropical • Água Cristalina', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-hI7jK9lM1nO3pQ5rS7tU9vWzP9bX4mJ2eF8gH1iJ0kL3mN5oP7rQ9sT1uV4wX6yZ8aB2cD_E3fG5hI7jK9lM1nO3pQ5rS_t', aspectRatio: 'video', borderColor: 'sky', badge: 'PREMIUM', overlayCategory: 'Tema Verão', overlayTitle: 'Verão com Economia' },
];

const NamingModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
    templateName: string;
    setTemplateName: (name: string) => void;
    templateImageUrl: string;
}> = ({ isOpen, onClose, onSave, templateName, setTemplateName, templateImageUrl }) => {
    if (!isOpen) return null;

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        onSave();
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" aria-modal="true" role="dialog">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-800" onClick={e => e.stopPropagation()}>
                <form onSubmit={handleSave}>
                    <h2 className="text-lg font-bold mb-4 dark:text-white">Nomear Novo Template</h2>
                    <div className="w-full aspect-video rounded-lg mb-4 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img src={templateImageUrl} alt="Preview do template" className="max-h-full max-w-full object-contain" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="template-name" className="text-xs font-medium text-slate-700 dark:text-slate-300">Nome do Template</label>
                        <input
                            id="template-name"
                            type="text"
                            value={templateName}
                            onChange={(e) => setTemplateName(e.target.value)}
                            className="w-full h-10 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary px-3"
                            placeholder="Ex: Ofertas de Verão"
                            required
                            autoFocus
                        />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Cancelar</button>
                        <button type="submit" className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-sm">Salvar Template</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


interface TemplateFiltersProps {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
}

const TemplateFilters: React.FC<TemplateFiltersProps> = ({ activeCategory, onCategoryChange }) => {
    const categories = [
        { id: 'Todos', label: 'Todos' },
        { id: 'Sazonais', label: 'Sazonais', icon: 'star', iconColor: 'text-yellow-500' },
        { id: 'Supermercados', label: 'Supermercados' },
        { id: 'Farmácias', label: 'Farmácias' },
        { id: 'Hortifruti', label: 'Hortifruti' },
        { id: 'Gastronomia', label: 'Gastronomia' },
    ];

    return (
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
                <button
                    key={cat.id}
                    onClick={() => onCategoryChange(cat.id)}
                    className={`px-5 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors flex items-center gap-2 border ${activeCategory === cat.id
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700'
                        }`}
                >
                    {cat.icon && <span className={`material-symbols-outlined text-lg ${activeCategory === cat.id ? 'text-white' : cat.iconColor}`}>{cat.icon}</span>}
                    {cat.label}
                </button>
            ))}
        </div>
    );
};

interface AddTemplateCardProps {
    onFileSelect: (data: { imageUrl: string; file: File }) => void;
}

const AddTemplateCard: React.FC<AddTemplateCardProps> = ({ onFileSelect }) => {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                if (reader.result) {
                    onFileSelect({ imageUrl: reader.result as string, file });
                }
            };
            reader.readAsDataURL(file);
            // Reset the input value to allow selecting the same file again
            event.target.value = '';
        }
    };

    return (
        <div className="relative flex flex-col group border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/30 cursor-pointer hover:border-green-500 transition-colors">
            <input
                type="file"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                accept="image/*"
                aria-label="Adicionar novo template"
                title="Adicionar novo template"
            />
            <div className="relative aspect-[3/4] flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                <div className="size-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-green-500 shadow-sm mb-4 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-3xl">add_photo_alternate</span>
                </div>
                <h3 className="text-sm font-bold dark:text-white">Adicionar Novo Template</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 px-4">Faça upload de uma imagem para começar um novo modelo.</p>
                <span className="mt-6 text-green-500 text-xs font-bold uppercase tracking-widest group-hover:underline">Fazer Upload</span>
            </div>
        </div>
    );
};


interface TemplatesProps {
    templates: Template[];
    onGoToDashboard: () => void;
    onSelectTemplate: (template: Template) => void;
    onCreateNewProject: () => void;
    onAddTemplate: (template: Template) => void;
    onDeleteTemplate: (id: string | number) => void;
    onLogout?: () => void;
    onGoToPreferences: () => void;
    userSettings: import('../services/settingsService').UserSettings | null;
}

import { templateService } from '../services/templateService';

const Templates: React.FC<TemplatesProps> = ({ templates, onGoToDashboard, onSelectTemplate, onCreateNewProject, onAddTemplate, onDeleteTemplate, onLogout, onGoToPreferences, userSettings }) => {
    // Folder state
    const [folders, setFolders] = useState<TemplateFolder[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentFolderId, setCurrentFolderId] = useState<string | number | null>(null);
    const [isCreateFolderModalOpen, setIsCreateFolderModalOpen] = useState(false);

    // Template state
    const [isNamingModalOpen, setIsNamingModalOpen] = useState(false);
    const [newTemplateData, setNewTemplateData] = useState<{ imageUrl: string; file: File } | null>(null);
    const [newTemplateName, setNewTemplateName] = useState('');
    const [selectedFolderId, setSelectedFolderId] = useState<string | number | undefined>(undefined);

    // UI state
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('Todos');

    const bellRef = useRef<HTMLButtonElement>(null);
    const notificationsRef = useRef<HTMLDivElement>(null);

    // Initial load
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setIsLoading(true);
                const fetchedFolders = await templateService.getFolders();
                setFolders(fetchedFolders);
            } catch (error) {
                console.error('Error loading folders:', error);
            } finally {
                setIsLoading(false);
            }
        };
        loadInitialData();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                isNotificationsOpen &&
                bellRef.current && !bellRef.current.contains(event.target as Node) &&
                notificationsRef.current && !notificationsRef.current.contains(event.target as Node)
            ) {
                setIsNotificationsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isNotificationsOpen]);


    const handleFileSelected = (data: { imageUrl: string; file: File }) => {
        setNewTemplateData(data);
        setNewTemplateName(data.file.name.replace(/\.[^/.]+$/, "")); // remove extension
        setSelectedFolderId(currentFolderId || undefined); // Default to current folder
        setIsNamingModalOpen(true);
    };

    const handleSaveNewTemplate = async () => {
        if (newTemplateData && newTemplateName.trim()) {
            try {
                // Determine if we should use the file for upload or the imageUrl (if it's not a file, e.g. from existing)
                // In this flow, we expect newTemplateData.file to be present

                let finalImageUrl = newTemplateData.imageUrl;

                // If we have a file, upload it to Storage
                if (newTemplateData.file) {
                    // Ideally show a loading state here specifically for saving
                    // For now we rely on the modal staying open until done
                    finalImageUrl = await templateService.uploadTemplateImage(newTemplateData.file);
                }

                const templateToCreate: Omit<Template, 'id'> = {
                    title: newTemplateName.trim(),
                    description: 'A4 • 1 Página • Personalizado',
                    imageUrl: finalImageUrl,
                    folderId: selectedFolderId,
                };

                const createdTemplate = await templateService.createTemplate(templateToCreate);
                onAddTemplate(createdTemplate);

                // reset state
                setIsNamingModalOpen(false);
                setNewTemplateData(null);
                setNewTemplateName('');
                setSelectedFolderId(undefined);
            } catch (error) {
                console.error('Error saving template:', error);
                alert('Erro ao salvar o template. Tente novamente.');
            }
        }
    };

    // Folder management
    const handleCreateFolder = async (name: string, description?: string) => {
        try {
            const createdFolder = await templateService.createFolder(name, description);
            setFolders(prev => [createdFolder, ...prev]);
            setIsCreateFolderModalOpen(false);
        } catch (error) {
            console.error('Error creating folder:', error);
            alert('Erro ao criar pasta.');
        }
    };

    const handleOpenFolder = (folderId: string | number) => {
        setCurrentFolderId(folderId);
    };

    const handleNavigateToRoot = () => {
        setCurrentFolderId(null);
    };

    const handleDeleteFolder = async (folderId: string | number) => {
        const folder = folders.find(f => f.id === folderId);
        if (!folder) return;

        if (window.confirm(`Tem certeza que deseja excluir a pasta "${folder.name}"? Templates dentro desta pasta não serão excluídos.`)) {
            try {
                await templateService.deleteFolder(folderId);
                setFolders(prev => prev.filter(f => f.id !== folderId));
                if (currentFolderId === folderId) {
                    setCurrentFolderId(null);
                }
            } catch (error) {
                console.error('Error deleting folder:', error);
                alert('Erro ao excluir pasta.');
            }
        }
    };

    // Move template to folder via drag and drop
    const handleMoveTemplate = async (templateId: string | number, targetFolderId: string | number | null) => {
        try {
            await templateService.updateTemplateFolder(templateId, targetFolderId);
            // Re-fetch templates via parent or locally if we had them in state
            // For now, reload templates in parent if possible
            const updatedTemplate = templates.find(t => t.id === templateId);
            if (updatedTemplate) {
                onAddTemplate({ ...updatedTemplate, folderId: targetFolderId || undefined } as Template);
            }
        } catch (error) {
            console.error('Error moving template:', error);
        }
    };

    const handleOpenPreview = (template: Template) => {
        setPreviewTemplate(template);
        setIsPreviewOpen(true);
    };

    const handleClosePreview = () => {
        setIsPreviewOpen(false);
        // Delay clearing template to allow close animation to finish if any
        setTimeout(() => setPreviewTemplate(null), 300);
    };

    const handleDeleteTemplate = async (template: Template) => {
        if (window.confirm(`Tem certeza que deseja excluir o template "${template.title}"?`)) {
            try {
                await templateService.deleteTemplate(template.id);
                onDeleteTemplate(template.id);
                // If the deleted template was open in preview, close it
                if (previewTemplate?.id === template.id) {
                    setIsPreviewOpen(false);
                    setPreviewTemplate(null);
                }
            } catch (error) {
                console.error('Error deleting template:', error);
                alert('Erro ao excluir template. Verifique sua conexão.');
            }
        }
    };

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);
        if (searchTerm) setSearchTerm(''); // Clear search when picking a category
    };

    // Helper functions
    const currentFolder = currentFolderId ? folders.find(f => f.id === currentFolderId) : null;

    // Filtering logic: Global search, Category filter, or Folder filter
    const displayedTemplates = React.useMemo(() => {
        let filtered = [...templates];

        // 1. Filter by Search Term (Priority)
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            return templates.filter(t =>
                t.title.toLowerCase().includes(term) ||
                (t.description?.toLowerCase().includes(term))
            );
        }

        // 2. Filter by Category
        if (activeCategory !== 'Todos') {
            filtered = filtered.filter(t => {
                const category = t.category || (t.description?.toUpperCase().includes(activeCategory.toUpperCase()) ? activeCategory : '');
                return category === activeCategory;
            });
            return filtered; // Category filter hides folders
        }

        // 3. Filter by Folder
        if (currentFolderId === null) {
            return filtered.filter(t => !t.folderId);
        }
        return filtered.filter(t => t.folderId === currentFolderId);
    }, [templates, currentFolderId, searchTerm, activeCategory]);

    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
            <TemplateSidebar
                onGoToDashboard={onGoToDashboard}
                folders={folders}
                currentFolderId={currentFolderId}
                onSelectFolder={handleOpenFolder}
                onMoveTemplate={handleMoveTemplate}
                onDeleteFolder={handleDeleteFolder}
                onLogout={onLogout}
                onGoToPreferences={onGoToPreferences}
                userSettings={userSettings}
            />
            <main className="flex-1 flex flex-col overflow-hidden">
                <TemplateHeader
                    ref={bellRef}
                    onCreateNewProject={onCreateNewProject}
                    onToggleNotifications={() => setIsNotificationsOpen(prev => !prev)}
                    onCreateFolder={() => setIsCreateFolderModalOpen(true)}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                />
                {isNotificationsOpen && <NotificationsPopover ref={notificationsRef} onClose={() => setIsNotificationsOpen(false)} />}

                <div className="flex-1 overflow-y-auto p-8">
                    {/* Breadcrumb Navigation */}
                    <FolderBreadcrumb
                        currentFolderName={currentFolder?.name}
                        onNavigateToRoot={handleNavigateToRoot}
                    />

                    <TemplateFilters
                        activeCategory={activeCategory}
                        onCategoryChange={handleCategoryChange}
                    />

                    <div className="mb-12">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex flex-col">
                                <h3 className="text-xl font-bold dark:text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-amber-500">workspace_premium</span>
                                    Coleção Premium: Sazonalidade e Eventos
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Templates de alto impacto com tipografia 3D e elementos realistas</p>
                            </div>
                            <button
                                onClick={() => handleCategoryChange('Sazonais')}
                                className="text-sm font-semibold text-primary hover:underline bg-transparent border-none p-0 cursor-pointer"
                            >
                                Explorar coleção
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {mockPremiumBanners.map(template => (
                                <TemplateCard
                                    key={template.id}
                                    template={template}
                                    onSelect={() => onSelectTemplate(template)}
                                    onPreview={() => handleOpenPreview(template)}
                                    onDelete={() => handleDeleteTemplate(template)}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold dark:text-white mb-6">
                            {searchTerm ? `Resultados para "${searchTerm}"` : (currentFolderId ? currentFolder?.name : 'Todos os Templates')}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {/* Show folders only in root view and when NOT searching */}
                            {!searchTerm && currentFolderId === null && folders.map(folder => (
                                <FolderCard
                                    key={folder.id}
                                    folder={folder}
                                    templateCount={templates.filter(t => t.folderId === folder.id).length}
                                    onOpen={() => handleOpenFolder(folder.id)}
                                    onDelete={() => handleDeleteFolder(folder.id)}
                                />
                            ))}

                            {/* Show templates */}
                            {displayedTemplates.map(template => (
                                <TemplateCard
                                    key={template.id}
                                    template={template}
                                    onSelect={() => onSelectTemplate(template)}
                                    onPreview={() => handleOpenPreview(template)}
                                    onDelete={() => handleDeleteTemplate(template)}
                                />
                            ))}

                            {/* Add template card */}
                            <AddTemplateCard onFileSelect={handleFileSelected} />
                        </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <p className="text-sm text-slate-500 dark:text-slate-400">Exibindo {templates.length + 1} de 128 templates</p>
                        <div className="flex items-center gap-2">
                            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors dark:text-slate-200 disabled:opacity-50" disabled>Anterior</button>
                            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors dark:text-slate-200">Próxima</button>
                        </div>
                    </div>
                </div>
            </main>
            <NamingModal
                isOpen={isNamingModalOpen}
                onClose={() => setIsNamingModalOpen(false)}
                onSave={handleSaveNewTemplate}
                templateName={newTemplateName}
                setTemplateName={setNewTemplateName}
                templateImageUrl={newTemplateData?.imageUrl || ''}
            />
            <CreateFolderModal
                isOpen={isCreateFolderModalOpen}
                onClose={() => setIsCreateFolderModalOpen(false)}
                onSave={handleCreateFolder}
            />
            <PreviewModal
                isOpen={isPreviewOpen}
                template={previewTemplate}
                onClose={handleClosePreview}
                onSelect={() => {
                    if (previewTemplate) onSelectTemplate(previewTemplate);
                    handleClosePreview();
                }}
            />
        </div>
    );
};

export default Templates;
