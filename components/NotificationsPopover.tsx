
import React from 'react';

const mockNotifications = [
    { id: 1, read: false, icon: 'campaign', color: 'text-primary', title: 'Novo Template Premium!', description: 'A coleção "Verão com Economia" foi adicionada à sua galeria.', time: 'há 5 min' },
    { id: 2, read: false, icon: 'cloud_upload', color: 'text-green-500', title: 'Exportação Concluída', description: 'Seu encarte "Ofertas Semanais" está pronto para download.', time: 'há 1 hora' },
    { id: 3, read: true, icon: 'share', color: 'text-sky-500', title: 'Projeto Compartilhado', description: 'Ana Souza compartilhou o projeto "Especial Fim de Ano" com você.', time: 'há 3 horas' },
    { id: 4, read: true, icon: 'comment', color: 'text-amber-500', title: 'Novo Comentário', description: 'Ricardo Mendes deixou um comentário no seu encarte.', time: 'ontem' },
];

interface NotificationsPopoverProps {
    onClose: () => void;
}

const NotificationsPopover = React.forwardRef<HTMLDivElement, NotificationsPopoverProps>(({ onClose }, ref) => {
    const [notifications, setNotifications] = React.useState(mockNotifications);

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div ref={ref} className="absolute top-20 right-8 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 flex flex-col">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h3 className="font-bold text-sm dark:text-white">Notificações</h3>
                {unreadCount > 0 && (
                    <button onClick={markAllAsRead} className="text-xs font-semibold text-primary hover:underline">
                        Marcar todas como lidas
                    </button>
                )}
            </div>
            <div className="flex-1 overflow-y-auto max-h-80">
                {notifications.map(notif => (
                    <div key={notif.id} className={`flex items-start gap-3 p-4 border-b border-slate-100 dark:border-slate-800 transition-colors ${!notif.read ? 'bg-primary/5 dark:bg-primary/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
                        {!notif.read && <div className="mt-1.5 size-1.5 bg-primary rounded-full flex-shrink-0"></div>}
                        <div className={`mt-1 size-7 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 flex-shrink-0 ${notif.read ? 'ml-3' : ''}`}>
                            <span className={`material-symbols-outlined text-sm ${notif.color}`}>{notif.icon}</span>
                        </div>
                        <div className="flex-1">
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{notif.title}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{notif.description}</p>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{notif.time}</p>
                        </div>
                    </div>
                ))}
                {notifications.length === 0 && (
                     <div className="text-center py-12">
                        <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600">notifications_off</span>
                        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-2">Nenhuma notificação</p>
                        <p className="text-xs text-slate-400 mt-1">Você está em dia!</p>
                    </div>
                )}
            </div>
            <div className="p-2 bg-slate-50/50 dark:bg-slate-800/30 rounded-b-xl text-center">
                <a href="#" className="text-xs font-bold text-primary hover:underline">Ver todas as notificações</a>
            </div>
        </div>
    );
});

export default NotificationsPopover;
