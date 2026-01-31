
import React, { useState, useMemo } from 'react';
import { ScheduledEvent, SocialChannel } from '../types';

interface CalendarDayProps {
    day: number | string;
    fullDate: Date;
    isToday?: boolean;
    isCurrentMonth?: boolean;
    onDrop: (e: React.DragEvent) => void;
    onDayClick?: (date: Date) => void; // NOVO
    children?: React.ReactNode;
}

const CalendarDay: React.FC<CalendarDayProps> = ({ day, fullDate, isToday, isCurrentMonth, onDrop, onDayClick, children }) => {
    const [isDragOver, setIsDragOver] = useState(false);

    let dayClasses = "text-xs font-medium text-slate-500";
    if (isToday) dayClasses = "text-xs font-bold text-primary";

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        onDrop(e);
    };

    const handleAddClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onDayClick) {
            onDayClick(fullDate);
        }
    };

    const containerClasses = `
        min-h-[140px] border-r border-b border-slate-100 dark:border-slate-800 p-2 group relative 
        ${!isCurrentMonth ? 'bg-slate-50/30 dark:bg-slate-900/30' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors'}
        ${isDragOver ? 'bg-primary/10 border-primary border-dashed' : ''}
    `;

    return (
        <div
            className={containerClasses}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <span className={dayClasses}>{day}</span>
            <div className="mt-1 space-y-1">{children}</div>
            {isCurrentMonth && (
                <button
                    onClick={handleAddClick}
                    className="absolute inset-0 m-auto size-10 flex items-center justify-center bg-primary text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                    <span className="material-symbols-outlined">add</span>
                </button>
            )}
        </div>
    );
};

const ScheduledPost: React.FC<{ event: ScheduledEvent; onClick?: () => void }> = ({ event, onClick }) => {
    const { time, title, status, channels } = event;
    const statusStyles = {
        'AGENDADO': {
            container: 'bg-blue-50 dark:bg-blue-900/30 border-primary',
            time: 'font-bold text-blue-800 dark:text-blue-300',
            badge: 'bg-primary/20 text-primary'
        },
        'PUBLICADO': {
            container: 'bg-green-50 dark:bg-green-900/20 border-green-500',
            time: 'font-bold text-green-800 dark:text-green-300',
            badge: 'bg-green-100 dark:bg-green-900/40 text-green-600'
        },
        'FALHA': {
            container: 'bg-red-50 dark:bg-red-900/30 border-red-500',
            time: 'font-bold text-red-800 dark:text-red-300',
            badge: 'bg-red-100 dark:bg-red-900/40 text-red-600'
        }
    };

    const channelIcons: { [key in SocialChannel]: string } = {
        'instagram': 'text-pink-500',
        'facebook': 'text-blue-600',
        'whatsapp': 'text-green-500',
    };

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onClick?.();
    };

    return (
        <div
            onClick={handleClick}
            className={`p-1.5 border-l-4 rounded text-[10px] shadow-sm cursor-pointer hover:shadow-md transition-shadow ${statusStyles[status].container}`}
        >
            <div className="flex justify-between items-start mb-1">
                <span className={statusStyles[status].time}>{time}</span>
                <div className="flex gap-0.5">
                    {channels.map(channel => (
                        <span key={channel} className={`material-symbols-outlined text-[10px] ${channelIcons[channel]}`}>
                            {channel === 'instagram' ? 'photo_camera' : channel === 'facebook' ? 'social_leaderboard' : 'chat'}
                        </span>
                    ))}
                </div>
            </div>
            <p className="truncate text-slate-700 dark:text-slate-300">{title}</p>
            <span className={`inline-block mt-1 px-1.5 py-0.5 rounded-full font-bold text-[8px] ${statusStyles[status].badge}`}>{status}</span>
        </div>
    );
}

interface SchedulerCalendarProps {
    currentDate: Date;
    events: ScheduledEvent[];
    onMonthChange: (direction: 'prev' | 'next') => void;
    onDropEvent: (flyerId: string, date: Date) => void;
    onDayClick?: (date: Date) => void; // NOVO
    onEventClick?: (event: ScheduledEvent) => void; // NOVO
}

const SchedulerCalendar: React.FC<SchedulerCalendarProps> = ({ currentDate, events, onMonthChange, onDropEvent, onDayClick, onEventClick }) => {
    const [activeFilter, setActiveFilter] = useState<SocialChannel | 'all'>('all');
    const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const today = new Date(); // Usa a data real do sistema

    const calendarGrid = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const grid = [];
        // Add days from previous month
        for (let i = 0; i < firstDayOfMonth; i++) {
            grid.push({ day: '', fullDate: null, isCurrentMonth: false });
        }
        // Add days of current month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            grid.push({
                day,
                fullDate: date,
                isCurrentMonth: true,
                isToday: date.toDateString() === today.toDateString()
            });
        }
        return grid;
    }, [currentDate, today]);

    const filteredEvents = useMemo(() =>
        events.filter(event => activeFilter === 'all' || event.channels.includes(activeFilter)),
        [events, activeFilter]
    );

    const monthYearLabel = currentDate.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });

    return (
        <section className="flex-1 flex flex-col p-6 overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex gap-2">
                    <button onClick={() => setActiveFilter('all')} className={`flex h-10 items-center justify-center gap-x-2 rounded-lg px-4 text-sm font-medium ${activeFilter === 'all' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}`}>
                        <span className="material-symbols-outlined text-sm">select_all</span>
                        Todos Canais
                    </button>
                    {(['whatsapp', 'instagram', 'facebook'] as SocialChannel[]).map(channel => (
                        <button key={channel} onClick={() => setActiveFilter(channel)} className={`flex h-10 items-center justify-center gap-x-2 rounded-lg px-4 text-sm font-medium ${activeFilter === channel ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}`}>
                            <span className={`material-symbols-outlined text-sm ${activeFilter !== channel ? { whatsapp: 'text-green-500', instagram: 'text-pink-500', facebook: 'text-blue-600' }[channel] : ''}`}>{channel === 'whatsapp' ? 'chat' : channel === 'instagram' ? 'photo_camera' : 'social_leaderboard'}</span>
                            {channel.charAt(0).toUpperCase() + channel.slice(1)}
                        </button>
                    ))}
                </div>
                <div className="flex items-center bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm p-1">
                    <button onClick={() => onMonthChange('prev')} className="size-9 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <p className="px-6 text-sm font-bold min-w-[140px] text-center capitalize">{monthYearLabel}</p>
                    <button onClick={() => onMonthChange('next')} className="size-9 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </div>
            </div>
            <div className="flex-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col shadow-xl">
                <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-800">
                    {weekdays.map(day => (
                        <div key={day} className="py-3 text-center text-[11px] font-bold text-slate-400 uppercase tracking-wider">{day}</div>
                    ))}
                </div>
                <div className="grid grid-cols-7 grow">
                    {calendarGrid.map((dayInfo, index) => (
                        <CalendarDay
                            key={index}
                            day={dayInfo.isToday ? `${dayInfo.day} (Hoje)` : dayInfo.day}
                            fullDate={dayInfo.fullDate!}
                            isToday={dayInfo.isToday}
                            isCurrentMonth={dayInfo.isCurrentMonth}
                            onDrop={(e) => dayInfo.fullDate && onDropEvent(e.dataTransfer.getData('flyerId'), dayInfo.fullDate)}
                            onDayClick={onDayClick}
                        >
                            {dayInfo.fullDate && filteredEvents
                                .filter(event => event.date.toDateString() === dayInfo.fullDate!.toDateString())
                                .map(event => (
                                    <ScheduledPost
                                        key={event.id}
                                        event={event}
                                        onClick={() => onEventClick?.(event)}
                                    />
                                ))
                            }
                        </CalendarDay>
                    ))}
                </div>
            </div>
            <div className="mt-6 flex items-center gap-6 px-2">
                <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-primary"></span>
                    <span className="text-xs text-slate-500">Agendado</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-green-500"></span>
                    <span className="text-xs text-slate-500">Publicado</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-red-500"></span>
                    <span className="text-xs text-slate-500">Falha</span>
                </div>
            </div>
        </section>
    );
};

export default SchedulerCalendar;
