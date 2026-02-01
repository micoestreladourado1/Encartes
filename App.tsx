
import React, { useState } from 'react';
import { Project, ProjectStatus, Template, ProductOnCanvas, initialProducts, QuickEditorSettings } from './types';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Library from './pages/Library';
import Templates from './pages/Templates';
import QuickEditor from './pages/QuickEditor';
import Export from './pages/Export';
import Scheduler from './pages/Scheduler';
import PrecisionEditor from './pages/PrecisionEditor';
import LayerEditor from './pages/LayerEditor';
import Preview from './pages/Preview';
import ItemSaverEditor from './pages/ItemSaverEditor';
import Preferences from './pages/Preferences';
import HelpSupport from './pages/HelpSupport';
import Subscribe from './pages/Subscribe';
import LandingPage from './pages/LandingPage';
import { UserSettings, settingsService } from './services/settingsService';


import { templateService } from './services/templateService';
import { projectService } from './services/projectService';
import { supabase } from './supabaseClient';

// Projects will be loaded from database

const initialMockTemplates: Template[] = [];

type View = 'dashboard' | 'editor' | 'library' | 'templates' | 'quick-editor' | 'export' | 'scheduler' | 'precision-editor' | 'layer-editor' | 'preview' | 'item-saver-editor' | 'preferences' | 'help' | 'subscribe' | 'landing';

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>('dashboard');
    const [previousView, setPreviousView] = useState<View | null>(null);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
    const [products, setProducts] = useState<ProductOnCanvas[]>(initialProducts);
    const [previewProducts, setPreviewProducts] = useState<ProductOnCanvas[] | null>(null);
    const [previewSettings, setPreviewSettings] = useState<QuickEditorSettings | null>(null);
    const [templates, setTemplates] = useState<Template[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [userSettings, setUserSettings] = useState<UserSettings | null>(null);
    const [isPro, setIsPro] = useState(false);

    const loadProjects = async () => {
        try {
            const fetchedProjects = await projectService.getProjects();
            setProjects(fetchedProjects);
        } catch (error) {
            console.error('Error loading projects:', error);
        }
    };

    const loadSettings = async () => {
        try {
            const settings = await settingsService.getSettings();
            setUserSettings(settings);
        } catch (error) {
            console.error('Error loading user settings in App:', error);
        }
    };

    const checkSubscription = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
            const { data: profile } = await supabase
                .from('profiles')
                .select('subscription_status')
                .eq('id', session.user.id)
                .single();

            if (profile && profile.subscription_status === 'active') {
                setIsPro(true);
            } else {
                setIsPro(false);
            }
        }
    };

    // Initial load for templates and settings
    React.useEffect(() => {
        const loadInitialData = async () => {
            try {
                // Check session FIRST
                const { data: { session } } = await supabase.auth.getSession();
                if (!session) {
                    setCurrentView('landing');
                    return; // Stop loading other data if not logged in
                }

                // If logged in, load everything else
                const fetchedTemplates = await templateService.getTemplates();
                setTemplates(fetchedTemplates);
                await loadProjects();
                await loadSettings();
                await checkSubscription();
            } catch (error) {
                console.error('Error loading data in App:', error);
            }
        };
        loadInitialData();
    }, []);

    // Refresh projects when entering dashboard
    React.useEffect(() => {
        if (currentView === 'dashboard') {
            loadProjects();
        }
    }, [currentView]);


    const handleSelectProject = (project: Project) => {
        console.log('[LOAD] Loading project:', {
            id: project.id,
            title: project.title,
            hasData: !!project.data,
            hasSettings: !!project.data?.settings,
            productsCount: project.data?.products?.length,
            products: project.data?.products?.map((p: any) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl?.substring(0, 100) }))
        });

        setSelectedProject(project);
        if (project.data && project.data.settings) {
            // It's a QuickEditor project
            const loadedProducts = project.data.products || initialProducts;
            console.log('[LOAD] Setting products:', loadedProducts.map((p: any) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl?.substring(0, 100) })));
            setProducts(loadedProducts);
            setSelectedTemplate(project as any); // Reuse project as template for QuickEditor
            setCurrentView('quick-editor');
        } else {
            setCurrentView('editor');
        }
    };

    const handleSelectPrecisionProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentView('precision-editor');
    };

    const handleSelectLayerProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentView('layer-editor');
    };

    const handleSelectItemSaverProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentView('item-saver-editor');
    };

    const handleGoToDashboard = () => {
        setSelectedProject(null);
        setSelectedTemplate(null);
        setCurrentView('dashboard');
    };

    const handleGoToLibrary = () => {
        setSelectedProject(null);
        setSelectedTemplate(null);
        setCurrentView('library');
    };

    const handleGoToTemplates = () => {
        setSelectedProject(null);
        setSelectedTemplate(null);
        setCurrentView('templates');
    };

    const handleGoToScheduler = () => {
        setSelectedProject(null);
        setSelectedTemplate(null);
        setCurrentView('scheduler');
    };

    const handleGoToPreferences = () => {
        setSelectedProject(null);
        setSelectedTemplate(null);
        setCurrentView('preferences');
    };

    const handleGoToHelp = () => {
        setSelectedProject(null);
        setSelectedTemplate(null);
        setCurrentView('help');
    };

    const handleCreateNewProject = () => {
        const newProject: Project = {
            id: Date.now(),
            title: 'Novo Encarte Sem Título',
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF051qW-EDg-b-9a29a5f78c1a63c631b3e8e4a9e5b0c8-s984-rw-e365', // Generic placeholder
            status: ProjectStatus.Rascunho,
            modified: 'agora',
            author: userSettings?.fullName || 'Usuário',
            modifiedDate: new Date()
        };
        setSelectedProject(newProject);
        setCurrentView('editor');
    };

    const handleAddTemplate = (newTemplate: Template) => {
        setTemplates(prevTemplates => {
            const exists = prevTemplates.find(t => t.id === newTemplate.id);
            if (exists) {
                return prevTemplates.map(t => t.id === newTemplate.id ? newTemplate : t);
            }
            return [newTemplate, ...prevTemplates];
        });
    };

    const handleDeleteTemplate = (templateId: string | number) => {
        setTemplates(prev => prev.filter(t => t.id !== templateId));
    };


    const handleSelectTemplate = (template: Template) => {
        setSelectedTemplate(template);
        setProducts(initialProducts); // Start with initial mock products
        setCurrentView('quick-editor');
    };

    const handleGoToExportWithSettings = (settings?: QuickEditorSettings) => {
        setPreviewProducts(products);
        setPreviewSettings(settings || null);

        // PERSIST SESSION SETTINGS: Update local project/template data so it's kept when returning
        if (settings) {
            if (selectedProject) {
                setSelectedProject(prev => prev ? ({
                    ...prev,
                    data: { ...prev.data, settings, products }
                }) : null);
            } else if (selectedTemplate) {
                setSelectedTemplate(prev => prev ? ({
                    ...prev,
                    data: { ...prev.data, settings, products }
                } as any) : null);
            }
        }

        setPreviousView(currentView);
        setCurrentView('export');
    };

    const handleGoToExport = () => handleGoToExportWithSettings();

    const handleGoToPreview = (settings?: QuickEditorSettings) => {
        setPreviewProducts(products);
        setPreviewSettings(settings || null);

        // PERSIST SESSION SETTINGS: Update local project/template data so it's kept when returning
        if (settings) {
            if (selectedProject) {
                setSelectedProject(prev => prev ? ({
                    ...prev,
                    data: { ...prev.data, settings, products }
                }) : null);
            } else if (selectedTemplate) {
                setSelectedTemplate(prev => prev ? ({
                    ...prev,
                    data: { ...prev.data, settings, products }
                } as any) : null);
            }
        }

        setPreviousView(currentView);
        setCurrentView('preview');
    };

    const handleGoBackFromExportOrPreview = () => {
        // CRITICAL: Restore products state before clearing preview data
        if (previewProducts) {
            setProducts(previewProducts);
        }

        if (previousView) {
            setCurrentView(previousView);
            setPreviousView(null); // Explicitly clear the previous view after navigating back.
            setPreviewProducts(null); // Clean up preview-specific product data.
            setPreviewSettings(null); // Clean up preview-specific settings data.
        } else {
            // If there's no previous view (e.g., after a page refresh), go to the dashboard.
            handleGoToDashboard();
        }
    };

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            console.error('Error logging out:', error);
            alert('Erro ao sair da conta. Tente novamente.');
        } else {
            console.log('Logged out successfully');
            setUserSettings(null);
            setIsPro(false);
            setProjects([]);
            // Optional: Redirect to landing or specific view if needed
            window.location.reload(); // Simple way to clear all state and re-check auth
        }
    };

    if (currentView === 'editor' && selectedProject) {
        return <Editor project={selectedProject} onGoBack={handleGoToDashboard} onGoToTemplates={handleGoToTemplates} onGoToExport={handleGoToExport} onGoToPreview={() => { /* Not implemented for this editor */ }} />;
    }

    if (currentView === 'precision-editor' && selectedProject) {
        return <PrecisionEditor project={selectedProject} onGoBack={handleGoToDashboard} onGoToExport={handleGoToExport} onGoToPreview={() => { /* Not implemented for this editor */ }} />;
    }

    if (currentView === 'layer-editor' && selectedProject) {
        return <LayerEditor project={selectedProject} onGoBack={handleGoToDashboard} onGoToExport={handleGoToExport} onGoToPreview={() => { /* Not implemented for this editor */ }} />;
    }

    if (currentView === 'item-saver-editor' && selectedProject) {
        return <ItemSaverEditor project={selectedProject} onGoBack={handleGoToDashboard} onGoToExport={handleGoToExport} onGoToPreview={() => { /* Not implemented for this editor */ }} />;
    }

    if (currentView === 'library') {
        return <Library
            onGoToDashboard={handleGoToDashboard}
            onGoToTemplates={handleGoToTemplates}
            onGoToPreferences={handleGoToPreferences}
            userSettings={userSettings}
            onLogout={handleLogout}
        />;
    }

    if (currentView === 'templates') {
        return <Templates
            templates={templates}
            onGoToDashboard={handleGoToDashboard}
            onSelectTemplate={handleSelectTemplate}
            onCreateNewProject={handleCreateNewProject}
            onAddTemplate={handleAddTemplate}
            onDeleteTemplate={handleDeleteTemplate}
            onGoToPreferences={handleGoToPreferences}
            userSettings={userSettings}
            onLogout={handleLogout}
        />;
    }

    if (currentView === 'quick-editor' && (selectedTemplate || selectedProject)) {
        const activeTemplate = selectedTemplate || (selectedProject as unknown as Template);

        // Determine initial model based on template category
        let initialModelId = undefined;
        if (activeTemplate.category === 'ENCARTES') initialModelId = 'encarte-a4';
        else if (activeTemplate.category === 'CARTAZES') initialModelId = 'cartaz-a4-v';
        else if (activeTemplate.category === 'TVs') initialModelId = 'tv-h';

        return <QuickEditor
            template={activeTemplate}
            products={products}
            onProductsChange={setProducts}
            onGoBack={handleGoToDashboard}
            onGoToExport={handleGoToExportWithSettings}
            onGoToPreview={handleGoToPreview}
            initialModelId={initialModelId}
        />;
    }

    if (currentView === 'export') {
        const projectInfo = selectedProject || selectedTemplate;
        if (projectInfo && previewProducts) {
            return <Export
                project={projectInfo}
                products={previewProducts}
                settings={previewSettings}
                onGoBack={handleGoBackFromExportOrPreview}
                onGoToDashboard={handleGoToDashboard}
                onGoToTemplates={handleGoToTemplates}
            />;
        }
    }

    if (currentView === 'scheduler') {
        if (currentView === 'scheduler') {
            return <Scheduler
                onGoToDashboard={handleGoToDashboard}
                onGoToPreferences={handleGoToPreferences}
                userSettings={userSettings}
                onLogout={handleLogout}
            />;
        }
    }

    if (currentView === 'preferences') {
        return <Preferences
            onGoToDashboard={handleGoToDashboard}
            onGoToLibrary={handleGoToLibrary}
            onGoToTemplates={handleGoToTemplates}
            onGoToScheduler={handleGoToScheduler}
            onGoToSubscription={() => setCurrentView('landing')}
            onGoToHelp={handleGoToHelp}
            onSettingsSaved={loadSettings}
            userSettings={userSettings}
            onLogout={handleLogout}
        />;
    }

    if (currentView === 'help') {
        return <HelpSupport
            onGoToDashboard={handleGoToDashboard}
            onGoToLibrary={handleGoToLibrary}
            onGoToTemplates={handleGoToTemplates}
            onGoToScheduler={handleGoToScheduler}
            onGoToPreferences={handleGoToPreferences}
            userSettings={userSettings}
            onLogout={handleLogout}
        />;
    }

    if (currentView === 'preview') {
        const projectInfo = selectedProject || selectedTemplate;
        if (projectInfo && previewProducts) {
            return <Preview project={projectInfo} products={previewProducts} settings={previewSettings} onGoBack={handleGoBackFromExportOrPreview} onGoToExport={() => handleGoToExportWithSettings(previewSettings || undefined)} />;
        }
    }

    if (currentView === 'subscribe') {
        return <Subscribe onGoBack={() => {
            if (previousView) {
                setCurrentView(previousView);
                setPreviousView(null);
            } else {
                handleGoToDashboard();
            }
        }} />;
    }

    if (currentView === 'landing') {
        return <LandingPage
            onStart={() => setCurrentView('subscribe')}
            onGoToDashboard={handleGoToDashboard}
        />;
    }


    const handleDeleteProject = async (id: number) => {
        if (window.confirm('Tem certeza que deseja excluir este projeto?')) {
            try {
                await projectService.deleteProject(id);
                setProjects(prev => prev.filter(p => p.id !== id));
            } catch (error: any) {
                console.error('Error deleting project:', error);
                alert(`Erro ao excluir projeto. Tente novamente: ${error.message || JSON.stringify(error)}`);
            }
        }
    };

    const handleUpdateProjectStatus = async (projectId: number, newStatus: ProjectStatus) => {
        try {
            await projectService.updateProjectStatus(projectId, newStatus);

            // Update local state
            setProjects(prev => prev.map(p =>
                p.id === projectId
                    ? { ...p, status: newStatus, modified: 'agora', modifiedDate: new Date() }
                    : p
            ));

            console.log(`[STATUS UPDATED] Project ${projectId} → ${newStatus}`);
        } catch (error) {
            console.error('Failed to update project status:', error);
            alert('Erro ao atualizar status do projeto');
        }
    };

    const handleEditProjectInfo = async (id: number, title: string, author: string) => {
        try {
            const project = projects.find(p => p.id === id);
            if (!project) return;

            const updatedProject = {
                ...project,
                title,
                author,
                modified_at: new Date().toISOString()
            };

            await projectService.saveProject(updatedProject as any);

            // Update local state
            setProjects(prev => prev.map(p =>
                p.id === id ? { ...p, title, author, modifiedDate: new Date() } : p
            ));

            console.log(`[PROJECT UPDATED] Info for ${id} updated to ${title} by ${author}`);
        } catch (error) {
            console.error('Failed to update project info:', error);
            alert('Erro ao atualizar informações do projeto');
        }
    };

    return <Dashboard
        projects={projects}
        onSelectProject={handleSelectProject}
        onSelectPrecisionProject={handleSelectPrecisionProject}
        onSelectLayerProject={handleSelectLayerProject}
        onSelectItemSaverProject={handleSelectItemSaverProject}
        onGoToLibrary={handleGoToLibrary}
        onGoToTemplates={handleGoToTemplates}
        onGoToScheduler={handleGoToScheduler}
        onGoToPreferences={handleGoToPreferences}
        onGoToHelp={handleGoToHelp}
        onLogout={handleLogout}
        onEditProject={handleEditProjectInfo}
        onDeleteProject={handleDeleteProject}
        onUpdateProjectStatus={handleUpdateProjectStatus}
        userSettings={userSettings}
    />;
};

export default App;
