import React from 'react';

interface PaywallModalProps {
    open: boolean;
    onClose: () => void;
    onSubscribe: () => void;
    subscribing?: boolean;
}

const PaywallModal: React.FC<PaywallModalProps> = ({ open, onClose, onSubscribe, subscribing }) => {
    if (!open) return null;

    const benefits = [
        { icon: 'print', title: 'Qualidade de Gráfica', desc: 'Gere arquivos em alta resolução prontos para imprimir e encantar seus clientes.' },
        { icon: 'share_reviews', title: 'Formatos para Redes Sociais', desc: 'Crie artes perfeitas para Instagram, WhatsApp e TVs em poucos cliques.' },
        { icon: 'auto_awesome', title: 'Organização Inteligente', desc: 'Economize tempo com o alinhamento automático de produtos e preços.' },
        { icon: 'send', title: 'Envio Simplificado', desc: 'Compartilhe suas promoções direto do editor, sem complicações.' },
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-100">
                <div className="flex flex-col md:flex-row h-full">
                    {/* Visual Side / Header */}
                    <div className="bg-slate-900 text-white p-8 md:w-5/12 flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 text-primary rounded-full mb-6">
                                <span className="material-symbols-outlined text-sm">workspace_premium</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-primary-foreground">Acesso Premium</span>
                            </div>
                            <h2 className="text-3xl font-black uppercase leading-none tracking-tighter mb-2">
                                Eleve o nível <br /> dos seus <span className="text-primary italic">encartes.</span>
                            </h2>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                                Crie artes profissionais que atraem clientes todos os dias.
                            </p>
                        </div>

                        <div className="relative z-10 mt-12 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Assinatura Mensal</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-xs font-black text-slate-400">R$</span>
                                <span className="text-3xl font-black">49,90</span>
                                <span className="text-[10px] font-bold text-slate-500">/mês</span>
                            </div>
                        </div>

                        {/* Abstract background elements */}
                        <div className="absolute -bottom-20 -right-20 size-60 bg-primary/20 rounded-full blur-[100px]" />
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.1),transparent)]" />
                    </div>

                    {/* Content Side */}
                    <div className="flex-1 p-8 bg-white flex flex-col">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] mb-4">Vantagens Exclusivas</h3>

                            <div className="space-y-4">
                                {benefits.map((b, i) => (
                                    <div key={i} className="flex items-start gap-4 group cursor-default">
                                        <div className="size-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                                            <span className="material-symbols-outlined text-[20px]">{b.icon}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{b.title}</h4>
                                            <p className="text-[10px] text-slate-500 font-medium leading-tight mt-0.5">{b.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 space-y-3">
                            <button
                                onClick={onSubscribe}
                                disabled={subscribing}
                                className={`w-full py-4 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all outline-none flex items-center justify-center gap-2 ${subscribing ? 'opacity-70 cursor-wait' : ''}`}
                            >
                                {subscribing ? (
                                    <>
                                        <span className="size-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                        Processando...
                                    </>
                                ) : 'Ativar Assinatura'}
                            </button>
                            <button
                                onClick={onClose}
                                className="w-full text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors py-2"
                            >
                                Continuar editando
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaywallModal;
