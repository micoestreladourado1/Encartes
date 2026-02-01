import React from 'react';
import LoginModal from '../components/LoginModal';

interface LandingPageProps {
    onStart: () => void;
    onGoToDashboard: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart, onGoToDashboard }) => {
    const [showLoginModal, setShowLoginModal] = React.useState(false);

    const handleLoginSuccess = () => {
        setShowLoginModal(false);
        // Force full refresh to ensure App.tsx loads session and data correctly
        window.location.reload();
    };

    const benefits = [
        { icon: 'high_quality', title: 'Exportação Alta Qualidade', desc: 'PDFs em 300 DPI prontos para impressão profissional e encartes digitais nítidos.' },
        { icon: 'share_reviews', title: 'Formatos Multicanal', desc: 'Artes otimizadas para Instagram, WhatsApp, Stories e telas de TV em sua loja.' },
        { icon: 'grid_view', title: 'Auto-Layout Inteligente', desc: 'Organize produtos e preços automaticamente com um clique. Economize horas de trabalho.' },
        { icon: 'cloud_done', title: 'Nuvem e Segurança', desc: 'Seus projetos salvos e sincronizados. Acesse de qualquer lugar, a qualquer hora.' },
    ];

    const audiences = [
        { name: 'Supermercados', icon: 'shopping_cart' },
        { name: 'Hortifrutis', icon: 'eco' },
        { name: 'Padarias', icon: 'bakery_dining' },
        { name: 'Lojas de Varejo', icon: 'storefront' },
    ];

    return (
        <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20">
            {/* Login Modal */}
            {showLoginModal && (
                <LoginModal
                    onClose={() => setShowLoginModal(false)}
                    onSuccess={handleLoginSuccess}
                />
            )}

            {/* Header / Nav */}
            <header className="fixed top-0 left-0 w-full h-20 bg-white/80 backdrop-blur-xl z-50 border-b border-slate-100 flex items-center justify-between px-6 md:px-12">
                <div className="flex items-center gap-2">
                    <div className="size-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
                        <span className="material-symbols-outlined">workspace_premium</span>
                    </div>
                    <span className="text-xl font-black uppercase tracking-tighter">Sky <span className="text-primary italic">Premium</span></span>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => setShowLoginModal(true)} className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Já tenho conta</button>
                    {/* <button onClick={onGoToDashboard} className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Dashboard</button> */}
                    <button onClick={onStart} className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-200">Começar Agora</button>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-6 md:px-12 overflow-hidden">
                <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-full animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <span className="material-symbols-outlined text-primary text-sm">verified</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">O Editor de Encartes nº 1 do Brasil</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                        Crie encartes que <br /> <span className="text-primary italic">vendem de verdade.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-700 delay-500">
                        A solução definitiva para supermercados e varejistas que buscam agilidade,
                        design profissional e resultados imediatos.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 animate-in fade-in slide-in-from-bottom-16 duration-700 delay-700">
                        <button onClick={onStart} className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-2xl text-sm font-black uppercase tracking-widest shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
                            Experimentar Versão Premium
                        </button>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sem compromisso. Resultados reais.</p>
                    </div>
                </div>

                {/* Abstract background elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse" />
            </section>

            {/* Benefits Section */}
            <section className="py-24 bg-slate-50 px-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl font-black uppercase tracking-tighter">Por que escolher o Sky Premium?</h2>
                        <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((b, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all group">
                                <div className="size-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors mb-6">
                                    <span className="material-symbols-outlined text-3xl">{b.icon}</span>
                                </div>
                                <h3 className="text-sm font-black uppercase tracking-tight mb-3 text-slate-900">{b.title}</h3>
                                <p className="text-sm text-slate-500 font-medium leading-relaxed">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Audience Section */}
            <section className="py-24 px-6 md:px-12">
                <div className="max-w-4xl mx-auto text-center space-y-12">
                    <h2 className="text-3xl font-black uppercase tracking-tighter text-slate-900">Feito sob medida para o seu negócio</h2>
                    <div className="flex flex-wrap items-center justify-center gap-12">
                        {audiences.map((a, i) => (
                            <div key={i} className="flex flex-col items-center gap-4 group">
                                <div className="size-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 group-hover:text-primary group-hover:bg-primary/5 transition-all">
                                    <span className="material-symbols-outlined text-3xl">{a.icon}</span>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-900 transition-colors">{a.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-24 bg-slate-900 px-6 md:px-12 relative overflow-hidden">
                <div className="max-w-xl mx-auto text-center space-y-10 relative z-10">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black uppercase tracking-tighter text-white">Investimento Simples e <br /> <span className="text-primary italic">Transparente.</span></h2>
                        <p className="text-slate-400 font-medium tracking-wide">Sem contratos complexos. Apenas o que você precisa para crescer.</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-10 rounded-[32px] backdrop-blur-xl">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6">Plano Profissional Completo</p>
                        <div className="flex items-baseline justify-center gap-2 mb-8">
                            <span className="text-xl font-black text-slate-400">R$</span>
                            <span className="text-7xl font-black text-white">49,90</span>
                            <span className="text-sm font-bold text-slate-500">/mês</span>
                        </div>
                        <ul className="space-y-4 mb-10 text-left max-w-xs mx-auto">
                            {[
                                'Exportação em Alta Resolução',
                                'Formatos para Redes Sociais',
                                'Auto-Layout Inteligente',
                                'Compartilhamento Direto',
                                'Suporte Prioritário'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-white text-xs font-bold uppercase tracking-tight">
                                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <button onClick={onStart} className="w-full py-5 bg-primary text-white rounded-2xl text-sm font-black uppercase tracking-widest shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                            Assinar Agora
                        </button>
                    </div>
                </div>

                {/* Background Decorations */}
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.1),transparent)]" />
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-slate-100 flex flex-col items-center gap-6 text-center">
                <div className="flex items-center gap-2 grayscale brightness-50">
                    <div className="size-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-sm">workspace_premium</span>
                    </div>
                    <span className="text-sm font-black uppercase tracking-tighter">Sky Premium</span>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                    © 2026 Sky Encartes. Todos os direitos reservados. <br />
                    Criado para lojistas que buscam a excelência.
                </p>
            </footer>
        </div>
    );
};

export default LandingPage;
