import React from 'react';

interface SuccessSubscriptionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SuccessSubscriptionModal: React.FC<SuccessSubscriptionModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-500">
            <div className="w-full max-w-lg bg-white rounded-[32px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-500 border border-slate-100 relative">
                {/* Celebratory Background Elements */}
                <div className="absolute top-0 left-0 w-full h-2 flex gap-1">
                    <div className="flex-1 h-full bg-primary/20" />
                    <div className="flex-1 h-full bg-primary/40" />
                    <div className="flex-1 h-full bg-primary" />
                    <div className="flex-1 h-full bg-primary/40" />
                    <div className="flex-1 h-full bg-primary/20" />
                </div>

                <div className="p-10 pt-16 text-center space-y-8">
                    {/* Icon Container */}
                    <div className="relative inline-flex mb-4">
                        <div className="size-24 bg-primary/10 rounded-full flex items-center justify-center text-primary animate-bounce duration-[2000ms] ease-in-out infinite">
                            <span className="material-symbols-outlined text-5xl">workspace_premium</span>
                        </div>
                        {/* Decorative Sparkles */}
                        <span className="absolute -top-2 -right-2 material-symbols-outlined text-yellow-400 animate-pulse text-2xl">auto_awesome</span>
                        <span className="absolute bottom-0 -left-4 material-symbols-outlined text-primary/40 animate-pulse delay-700">sparkles</span>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-4xl font-black uppercase tracking-tighter leading-none text-slate-900">
                            Assinatura <br /> <span className="text-primary italic">Ativada!</span>
                        </h2>
                        <p className="text-sm text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">
                            Parabéns! Agora você tem acesso ilimitado a todas as funcionalidades profissionais do Sky Encartes.
                        </p>
                    </div>

                    {/* Features Recap */}
                    <div className="grid grid-cols-2 gap-3 py-4">
                        {[
                            { icon: 'print', label: 'Alta Resolução' },
                            { icon: 'share', label: 'Redes Sociais' },
                            { icon: 'auto_awesome', label: 'Auto-Layout' },
                            { icon: 'cloud_done', label: 'Nuvem Pro' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                                <span className="material-symbols-outlined text-primary text-lg">{item.icon}</span>
                                <span className="text-[10px] font-black uppercase tracking-tight text-slate-700">{item.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4">
                        <button
                            onClick={onClose}
                            className="w-full py-5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl shadow-slate-200 hover:scale-[1.02] active:scale-95 transition-all outline-none"
                        >
                            Começar a usar agora
                        </button>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-4">
                            Sua jornada profissional começa aqui.
                        </p>
                    </div>
                </div>

                {/* Corner Accents */}
                <div className="absolute -bottom-10 -right-10 size-40 bg-primary/5 rounded-full blur-3xl -z-10" />
                <div className="absolute -top-10 -left-10 size-40 bg-primary/5 rounded-full blur-3xl -z-10" />
            </div>
        </div>
    );
};

export default SuccessSubscriptionModal;
