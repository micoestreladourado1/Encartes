
import React, { useState, useEffect } from 'react';
import SchedulerHeader from '../components/SchedulerHeader';
import SchedulerSidebar from '../components/SchedulerSidebar';
import SchedulerCalendar from '../components/SchedulerCalendar';
import EventModal from '../components/EventModal';
import AddToQueueModal from '../components/AddToQueueModal';
import ConnectAccountModal from '../components/ConnectAccountModal';
import scheduleService from '../services/scheduleService';
import { QueuedFlyer, ScheduledEvent } from '../types';

interface SchedulerProps {
    onGoToDashboard: () => void;
    onGoToPreferences: () => void;
    userSettings: import('../services/settingsService').UserSettings | null;
    onLogout?: () => void;
}

const Scheduler: React.FC<SchedulerProps> = ({ onGoToDashboard, onGoToPreferences, userSettings, onLogout }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [queuedFlyers, setQueuedFlyers] = useState<QueuedFlyer[]>([]);
    const [archivedFlyers, setArchivedFlyers] = useState<QueuedFlyer[]>([]);
    const [scheduledEvents, setScheduledEvents] = useState<ScheduledEvent[]>([]);
    const [sidebarView, setSidebarView] = useState<'queue' | 'archived'>('queue');
    const [modalEvent, setModalEvent] = useState<ScheduledEvent | null>(null);
    const [modalDate, setModalDate] = useState<Date | null>(null);
    const [modalFlyer, setModalFlyer] = useState<{ id: string; title: string } | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showConnectModal, setShowConnectModal] = useState(false);
    const [loading, setLoading] = useState(true);

    // Load initial data
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [flyers, archived, events] = await Promise.all([
                scheduleService.getQueuedFlyers(),
                scheduleService.getArchivedFlyers(),
                scheduleService.getScheduledEvents()
            ]);

            // Auto-update status for past events
            const now = new Date();
            let hasChanges = false;
            const processedEvents = await Promise.all(events.map(async (event) => {
                if (event.status === 'AGENDADO' && event.date < now) {
                    try {
                        await scheduleService.markAsPublished(event.id);
                        hasChanges = true;
                        return { ...event, status: 'PUBLICADO' as const };
                    } catch (err) {
                        console.error(`Failed to auto-publish event ${event.id}:`, err);
                        return event;
                    }
                }
                return event;
            }));

            setQueuedFlyers(flyers);
            setArchivedFlyers(archived);
            setScheduledEvents(processedEvents);

            if (hasChanges) {
                console.log('Agendamentos passados foram atualizados para PUBLICADO automaticamente.');
            }
        } catch (error) {
            console.error('Error loading scheduler data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMonthChange = (direction: 'prev' | 'next') => {
        setCurrentDate(prevDate => {
            const newDate = new Date(prevDate);
            newDate.setDate(1);
            newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
            return newDate;
        });
    };

    const handleArchiveFlyer = async (flyerId: string) => {
        try {
            await scheduleService.archiveFlyer(flyerId);
            const flyerToArchive = queuedFlyers.find(f => f.id === flyerId);
            if (flyerToArchive) {
                setQueuedFlyers(prev => prev.filter(f => f.id !== flyerId));
                setArchivedFlyers(prev => [flyerToArchive, ...prev]);
            }
        } catch (error) {
            console.error('Error archiving flyer:', error);
            alert('Erro ao arquivar encarte');
        }
    };

    const handleUnarchiveFlyer = async (flyerId: string) => {
        try {
            await scheduleService.unarchiveFlyer(flyerId);
            const flyerToUnarchive = archivedFlyers.find(f => f.id === flyerId);
            if (flyerToUnarchive) {
                setArchivedFlyers(prev => prev.filter(f => f.id !== flyerId));
                setQueuedFlyers(prev => [flyerToUnarchive, ...prev]);
            }
        } catch (error) {
            console.error('Error unarchiving flyer:', error);
            alert('Erro ao desarquivar encarte');
        }
    };

    const handleAddProjectToQueue = async (projectId: number) => {
        try {
            const newFlyer = await scheduleService.addFlyerToQueue(projectId);
            setQueuedFlyers(prev => [newFlyer, ...prev]);
        } catch (error) {
            console.error('Error adding project to queue:', error);
            alert('Erro ao adicionar projeto à fila');
        }
    };

    const handleDropEvent = (flyerId: string, date: Date) => {
        const flyer = [...queuedFlyers, ...archivedFlyers].find(f => f.id === flyerId);
        if (flyer) {
            // Unarchive if needed
            if (archivedFlyers.some(f => f.id === flyerId)) {
                handleUnarchiveFlyer(flyerId);
            }
            // Open modal to configure the event
            setModalDate(date);
            setModalFlyer({ id: flyerId, title: flyer.title });
        }
    };

    const handleDayClick = (date: Date) => {
        setModalDate(date);
        setModalEvent(null);
        setModalFlyer(null);
    };

    const handleEventClick = (event: ScheduledEvent) => {
        setModalEvent(event);
        setModalDate(null);
        setModalFlyer(null);
    };

    const handleSaveEvent = async (eventData: Omit<ScheduledEvent, 'id'>) => {
        try {
            if (modalEvent) {
                // Update existing
                await scheduleService.updateScheduledEvent(modalEvent.id, eventData);
                setScheduledEvents(prev => prev.map(e =>
                    e.id === modalEvent.id ? { ...eventData, id: e.id } : e
                ));
            } else {
                // Create new
                const newEvent = await scheduleService.createScheduledEvent(eventData);
                setScheduledEvents(prev => [...prev, newEvent]);
            }
            closeModal();
        } catch (error) {
            console.error('Error saving event:', error);
            alert('Erro ao salvar agendamento');
        }
    };

    const handleDeleteEvent = async (eventId: number) => {
        try {
            await scheduleService.deleteScheduledEvent(eventId);
            setScheduledEvents(prev => prev.filter(e => e.id !== eventId));
            closeModal();
        } catch (error) {
            console.error('Error deleting event:', error);
            alert('Erro ao excluir agendamento');
        }
    };

    const closeModal = () => {
        setModalEvent(null);
        setModalDate(null);
        setModalFlyer(null);
    };

    const handleConnectAccount = (platform: string) => {
        console.log(`Conectando à plataforma: ${platform}`);
        // Aqui viria a integração de OAuth ou ativação
        setShowConnectModal(false);
        alert(`Conta ${platform.toUpperCase()} conectada com sucesso! (Modo de Demonstração)`);
    };

    if (loading) {
        return (
            <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
                    <p className="text-slate-500">Carregando agendamentos...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
                <SchedulerHeader
                    onGoToDashboard={onGoToDashboard}
                    onGoToPreferences={onGoToPreferences}
                    onConnectAccount={() => setShowConnectModal(true)}
                    userSettings={userSettings}
                />
                <main className="flex-1 flex overflow-hidden h-[calc(100vh-64px)]">
                    <SchedulerSidebar
                        flyers={sidebarView === 'queue' ? queuedFlyers : archivedFlyers}
                        view={sidebarView}
                        onToggleView={() => setSidebarView(v => v === 'queue' ? 'archived' : 'queue')}
                        onArchiveFlyer={handleArchiveFlyer}
                        onUnarchiveFlyer={handleUnarchiveFlyer}
                        onAddFlyer={handleAddProjectToQueue}
                        onOpenAddModal={() => setShowAddModal(true)}
                        onGoToPreferences={onGoToPreferences}
                        userSettings={userSettings}
                        onLogout={onLogout}
                    />
                    <SchedulerCalendar
                        currentDate={currentDate}
                        events={scheduledEvents}
                        onMonthChange={handleMonthChange}
                        onDropEvent={handleDropEvent}
                        onDayClick={handleDayClick}
                        onEventClick={handleEventClick}
                    />
                </main>
            </div>

            {(modalDate || modalEvent) && (
                <EventModal
                    event={modalEvent || undefined}
                    date={modalDate || modalEvent!.date}
                    flyerId={modalFlyer?.id}
                    flyerTitle={modalFlyer?.title}
                    onSave={handleSaveEvent}
                    onDelete={modalEvent ? handleDeleteEvent : undefined}
                    onClose={closeModal}
                />
            )}

            {showAddModal && (
                <AddToQueueModal
                    onSelect={handleAddProjectToQueue}
                    onClose={() => setShowAddModal(false)}
                />
            )}

            {showConnectModal && (
                <ConnectAccountModal
                    onClose={() => setShowConnectModal(false)}
                    onConnect={handleConnectAccount}
                />
            )}
        </>
    );
};

export default Scheduler;
