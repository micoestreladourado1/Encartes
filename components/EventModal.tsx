import React, { useState } from 'react';
import { ScheduledEvent, SocialChannel, ScheduledEventStatus } from '../types';

interface EventModalProps {
    event?: ScheduledEvent; // undefined = criar novo
    date: Date;
    flyerId?: string;
    flyerTitle?: string;
    onSave: (eventData: Omit<ScheduledEvent, 'id'>) => void;
    onDelete?: (eventId: number) => void;
    onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ event, date, flyerId, flyerTitle, onSave, onDelete, onClose }) => {
    const [title, setTitle] = useState(event?.title || flyerTitle || '');
    const [time, setTime] = useState(event?.time || '09:00');
    const [channels, setChannels] = useState<SocialChannel[]>(event?.channels || ['instagram']);
    const [status] = useState<ScheduledEventStatus>(event?.status || 'AGENDADO');

    const isEdit = !!event;

    const handleToggleChannel = (channel: SocialChannel) => {
        setChannels(prev =>
            prev.includes(channel)
                ? prev.filter(c => c !== channel)
                : [...prev, channel]
        );
    };

    const handleSave = () => {
        if (!title.trim() || channels.length === 0) {
            alert('Preencha o título e selecione pelo menos um canal');
            return;
        }

        onSave({
            flyerId: event?.flyerId || flyerId!,
            title: title.trim(),
            date,
            time,
            status,
            channels
        });
    };

    const handleDelete = () => {
        if (onDelete && event && window.confirm('Deseja excluir este agendamento?')) {
            onDelete(event.id);
        }
    };

    const channelOptions: { key: SocialChannel; label: string; icon: string; color: string }[] = [
        { key: 'whatsapp', label: 'WhatsApp', icon: 'chat', color: 'text-green-500' },
        { key: 'instagram', label: 'Instagram', icon: 'photo_camera', color: 'text-pink-500' },
        { key: 'facebook', label: 'Facebook', icon: 'social_leaderboard', color: 'text-blue-600' }
    ];

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            {isEdit ? 'Editar Agendamento' : 'Novo Agendamento'}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            {date.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Título */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Título</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Ex: Ofertas da Semana"
                        />
                    </div>

                    {/* Horário */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Horário</label>
                        <input
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    {/* Canais */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Canais de Publicação</label>
                        <div className="space-y-2">
                            {channelOptions.map(({ key, label, icon, color }) => (
                                <button
                                    key={key}
                                    onClick={() => handleToggleChannel(key)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all
                                        ${channels.includes(key)
                                            ? 'border-primary bg-primary/5'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'
                                        }`}
                                >
                                    <span className={`material-symbols-outlined ${color}`}>{icon}</span>
                                    <span className="font-medium text-slate-900 dark:text-white">{label}</span>
                                    {channels.includes(key) && (
                                        <span className="ml-auto material-symbols-outlined text-primary">check_circle</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6">
                    {isEdit && onDelete && (
                        <button
                            onClick={handleDelete}
                            className="flex-1 px-4 py-2.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg font-medium hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                        >
                            Excluir
                        </button>
                    )}
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
                    >
                        {isEdit ? 'Salvar' : 'Agendar'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventModal;
