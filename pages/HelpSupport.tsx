import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

interface HelpSupportProps {
    onGoToDashboard: () => void;
    onGoToLibrary: () => void;
    onGoToTemplates: () => void;
    onGoToScheduler: () => void;
    onGoToPreferences: () => void;
    userSettings: import('../services/settingsService').UserSettings | null;
    onLogout?: () => void;
}

interface FAQItem {
    id: number;
    question: string;
    answer: string;
    category: string;
}

const HelpSupport: React.FC<HelpSupportProps> = ({
    onGoToDashboard,
    onGoToLibrary,
    onGoToTemplates,
    onGoToScheduler,
    onGoToPreferences,
    userSettings,
    onLogout
}) => {
    const [searchQuery, setSearchQuery] = useState('');

    const faqs: FAQItem[] = [
        {
            id: 1,
            category: 'EDITOR',
            question: 'Como altero o layout do meu encarte?',
            answer: 'No QuickEditor, use o painel lateral de "Layouts" para escolher entre modelos de 1 a 20 produtos.'
        },
        {
            id: 2,
            category: 'EXPORTAÇÃO',
            question: 'Em quais formatos posso exportar?',
            answer: 'Você pode exportar como Imagem (PNG/JPG) de alta resolução ou PDF para impressão.'
        },
        {
            id: 3,
            category: 'IMAGENS',
            question: 'Posso usar minhas próprias fotos de produtos?',
            answer: 'Sim! No "Banco de Produtos", clique em novo e faça o upload da sua imagem. O sistema remove o fundo automaticamente se desejar.'
        },
        {
            id: 4,
            category: 'AGENDAMENTO',
            question: 'Como funciona o agendamento automático?',
            answer: 'Após finalizar seu encarte, arraste-o para o calendário. Ele será publicado nos canais selecionados no horário definido.'
        }
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex h-screen overflow-hidden bg-white dark:bg-slate-950 font-sans">
            <Sidebar
                onGoToLibrary={onGoToLibrary}
                onGoToTemplates={onGoToTemplates}
                onGoToScheduler={onGoToScheduler}
                onGoToPreferences={onGoToPreferences}
                onGoToHelp={() => { }} // Já estamos aqui
                userSettings={userSettings}
                onLogout={onLogout}
            />

            <main className="flex-1 overflow-y-auto overflow-x-hidden p-8 md:p-12 relative">
                {/* Background Grid Pattern - Blueprint Style */}
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                    }}
                ></div>

                <div className="max-w-6xl mx-auto relative z-10">
                    {/* Hero Section Blueprint */}
                    <div className="mb-16">
                        <div className="flex items-center gap-4 mb-2">
                            <span className="bg-primary text-white text-xs font-black px-3 py-1 uppercase tracking-tighter">Support_v2.0</span>
                            <div className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800"></div>
                        </div>
                        <h1 className="text-7xl font-black uppercase text-black dark:text-white leading-[0.85] tracking-tighter mb-8">
                            Central de <br /><span className="text-secondary tracking-[-0.05em]">Engenharia</span> & Suporte
                        </h1>

                        <div className="relative group max-w-2xl">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="QUAL É A SUA DÚVIDA TÉCNICA?"
                                className="w-full bg-transparent border-b-4 border-black dark:border-white py-4 text-2xl font-black uppercase placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:outline-none focus:border-primary transition-colors"
                            />
                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-4xl">search</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* FAQ Side (Fragmented Grid) */}
                        <div className="lg:col-span-2 space-y-4">
                            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                                <span className="size-2 bg-primary rounded-full"></span>
                                Bases de Conhecimento
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredFaqs.map((faq) => (
                                    <div
                                        key={faq.id}
                                        className="border-2 border-black dark:border-white p-6 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] group"
                                    >
                                        <div className="text-[10px] font-mono text-primary mb-3 bg-primary/10 px-2 py-0.5 inline-block font-bold">[{faq.category}]</div>
                                        <h3 className="text-lg font-black uppercase leading-tight mb-3 group-hover:text-primary transition-colors">{faq.question}</h3>
                                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed font-mono">{faq.answer}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Direct Contact Side */}
                        <div className="space-y-8">
                            <div className="bg-black text-white dark:bg-white dark:text-black p-8 border-4 border-primary shadow-[12px_12px_0px_0px_rgba(255,95,5,1)]">
                                <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 leading-none text-secondary">Ainda Precisa <br />de Ajuda?</h2>
                                <p className="font-mono text-sm uppercase mb-8 opacity-70">Nossa equipe de engenharia está disponível para suporte técnico direto.</p>

                                <div className="space-y-4">
                                    <a
                                        href="https://wa.me/5500999999999"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between w-full bg-white dark:bg-black text-black dark:text-white p-4 border-2 border-primary font-black uppercase hover:bg-secondary hover:text-white transition-all group"
                                    >
                                        <span>WhatsApp Direto</span>
                                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                    </a>
                                    <a
                                        href="mailto:suporte@builderpro.com"
                                        className="flex items-center justify-between w-full bg-white dark:bg-black text-black dark:text-white p-4 border-2 border-primary font-black uppercase hover:bg-secondary hover:text-white transition-all group"
                                    >
                                        <span>E-mail Suporte</span>
                                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">mail</span>
                                    </a>
                                </div>
                            </div>

                            <div className="border-4 border-black dark:border-white p-6 bg-slate-50 dark:bg-slate-900">
                                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4 tracking-[0.2em]">// Tutorial_Links</h4>
                                <ul className="space-y-2 font-mono text-sm underline decoration-primary decoration-2 underline-offset-4">
                                    <li className="hover:text-primary transition-colors"><a href="#">Primeiros Passos com Editor</a></li>
                                    <li className="hover:text-primary transition-colors"><a href="#">Guia de Impressão A4</a></li>
                                    <li className="hover:text-primary transition-colors"><a href="#">Configurando Agendamento</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Technical Footer */}
                    <div className="mt-24 border-t-2 border-slate-100 dark:border-slate-800 pt-8 flex justify-between items-center opacity-40">
                        <div className="font-mono text-[10px] uppercase">SKY Pro v2.4.0 @2026 // LICENSE: PROFESSIONAL</div>
                        <div className="font-mono text-[10px] uppercase cursor-pointer hover:text-primary" onClick={onGoToDashboard}>Back_to_System_Root</div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default HelpSupport;
