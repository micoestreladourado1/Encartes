
import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { UserSettings } from '../services/settingsService';
import Toolbar from '../components/Toolbar';
import ProjectGrid from '../components/ProjectGrid';
import Pagination from '../components/Pagination';
import { Project, ProjectStatus } from '../types';
import SuccessSubscriptionModal from '../components/SuccessSubscriptionModal';

interface DashboardProps {
    projects: Project[];
    onSelectProject: (project: Project) => void;
    onSelectPrecisionProject: (project: Project) => void;
    onSelectLayerProject: (project: Project) => void;
    onSelectItemSaverProject: (project: Project) => void;
    onGoToLibrary: () => void;
    onGoToTemplates: () => void;
    onGoToScheduler: () => void;
    onGoToPreferences: () => void;
    onGoToHelp: () => void;
    onLogout?: () => void;
    onEditProject: (id: number, title: string, author: string) => void;
    onDeleteProject: (id: number) => void;
    onUpdateProjectStatus: (projectId: number, newStatus: ProjectStatus) => void;
    userSettings?: UserSettings | null; // NOVO
}

const Dashboard: React.FC<DashboardProps> = ({
    projects,
    onSelectProject,
    onSelectPrecisionProject,
    onSelectLayerProject,
    onSelectItemSaverProject,
    onGoToLibrary,
    onGoToTemplates,
    onGoToScheduler,
    onGoToPreferences,
    onGoToHelp,
    onLogout,
    onEditProject,
    onDeleteProject,
    onUpdateProjectStatus,
    userSettings
}) => {
    const [statusFilter, setStatusFilter] = React.useState<string>('Todos');
    const [sortOrder, setSortOrder] = React.useState<string>('modifiedDate-desc');
    const [authorFilter, setAuthorFilter] = React.useState<string>('Todos');
    const [searchTerm, setSearchTerm] = React.useState<string>('');
    const [draggingProject, setDraggingProject] = React.useState<Project | null>(null);
    const [editingProject, setEditingProject] = React.useState<Project | null>(null);
    const [showSuccessModal, setShowSuccessModal] = React.useState(false);

    React.useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('checkout') === 'success') {
            setShowSuccessModal(true);

            // Remove the parameter from the URL without reloading
            const newUrl = window.location.pathname + window.location.hash;
            window.history.replaceState({}, '', newUrl);
        }
    }, []);

    const EditProjectModal = React.lazy(() => import('../components/EditProjectModal'));

    const authors = React.useMemo(() => ['Todos', ...Array.from(new Set(projects.map(p => p.author)))], [projects]);

    const filteredAndSortedProjects = React.useMemo(() => {
        let processedProjects = [...projects];

        // 1. Filter by status
        if (statusFilter !== 'Todos') {
            processedProjects = processedProjects.filter(p => p.status === (statusFilter as ProjectStatus));
        }

        // 2. Filter by author
        if (authorFilter !== 'Todos') {
            processedProjects = processedProjects.filter(p => p.author === authorFilter);
        }

        // 3. Filter by search term
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            processedProjects = processedProjects.filter(p =>
                p.title.toLowerCase().includes(term) ||
                p.author.toLowerCase().includes(term)
            );
        }

        // 4. Sort
        const [sortBy, direction] = sortOrder.split('-');
        processedProjects.sort((a, b) => {
            if (sortBy === 'modifiedDate') {
                const comparison = a.modifiedDate.getTime() - b.modifiedDate.getTime();
                return direction === 'asc' ? comparison : -comparison;
            }
            if (sortBy === 'title') {
                const comparison = a.title.localeCompare(b.title);
                return direction === 'asc' ? comparison : -comparison;
            }
            return 0;
        });

        return processedProjects;
    }, [statusFilter, authorFilter, sortOrder, projects]);

    const handleDragStart = (project: Project) => {
        setDraggingProject(project);
    };

    const handleDragEnd = () => {
        setDraggingProject(null);
    };

    const handleStatusDrop = (newStatus: string) => {
        if (draggingProject && newStatus !== 'Todos') {
            onUpdateProjectStatus(draggingProject.id, newStatus as ProjectStatus);
            setDraggingProject(null);
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
            <Sidebar
                onGoToLibrary={onGoToLibrary}
                onGoToTemplates={onGoToTemplates}
                onGoToScheduler={onGoToScheduler}
                onGoToPreferences={onGoToPreferences}
                onGoToHelp={onGoToHelp}
                onLogout={onLogout}
                userSettings={userSettings}
            />
            <main className="flex-1 flex flex-col overflow-y-auto">
                <Header
                    onGoToTemplates={onGoToTemplates}
                    onGoToHelp={onGoToHelp}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                />
                <div className="p-6 md:p-10 max-w-[1920px] mx-auto w-full">
                    <Toolbar
                        activeStatusFilter={statusFilter}
                        onStatusFilterChange={setStatusFilter}
                        sortOrder={sortOrder}
                        onSortOrderChange={setSortOrder}
                        authors={authors}
                        activeAuthorFilter={authorFilter}
                        onAuthorFilterChange={setAuthorFilter}
                        onStatusDrop={handleStatusDrop}
                        isDragging={!!draggingProject}
                    />
                    <ProjectGrid
                        projects={filteredAndSortedProjects}
                        onSelectProject={onSelectProject}
                        onSelectPrecisionProject={onSelectPrecisionProject}
                        onSelectLayerProject={onSelectLayerProject}
                        onSelectItemSaverProject={onSelectItemSaverProject}
                        onEditProject={setEditingProject}
                        onGoToTemplates={onGoToTemplates}
                        onDeleteProject={onDeleteProject}
                        isDragging={!!draggingProject}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                    />

                    {editingProject && (
                        <React.Suspense fallback={null}>
                            <EditProjectModal
                                isOpen={!!editingProject}
                                project={editingProject}
                                onClose={() => setEditingProject(null)}
                                onSave={onEditProject}
                            />
                        </React.Suspense>
                    )}
                    <div className="mt-8">
                        <Pagination total={projects.length} shown={filteredAndSortedProjects.length} />
                    </div>
                </div>

                <SuccessSubscriptionModal
                    isOpen={showSuccessModal}
                    onClose={() => setShowSuccessModal(false)}
                />
            </main>
        </div>
    );
};

export default Dashboard;