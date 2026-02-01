import React from 'react';

interface SubscribeProps {
    onGoBack: () => void;
}

const Subscribe: React.FC<SubscribeProps> = ({ onGoBack }) => {
    const whatsappNumber = "5511999999999"; // Exemplo
    const emailAddress = "contato@skyencartes.com.br";

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-12 space-y-8 animate-in zoom-in-95 duration-500">
                <div className="size-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                    <span className="material-symbols-outlined text-5xl">workspace_premium</span>
                </div>

                <div className="space-y-3">
                    <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Ativar Assinatura</h1>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed">
                        Estamos preparando uma experiência de pagamento automatizada para você.
                        Em breve, você poderá ativar sua conta Pro instantaneamente.
                    </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <p className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Deseja ativar agora?</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href={`https://wa.me/${whatsappNumber}?text=Olá! Gostaria de ativar minha assinatura Premium no Sky Encartes.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-xl text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-green-200"
                        >
                            <span className="material-symbols-outlined">chat</span>
                            Falar no WhatsApp
                        </a>
                        <a
                            href={`mailto:${emailAddress}?subject=Ativação de Assinatura Premium`}
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-200"
                        >
                            <span className="material-symbols-outlined">mail</span>
                            Enviar E-mail
                        </a>
                    </div>
                </div>

                <button
                    onClick={onGoBack}
                    className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2 mx-auto"
                >
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Voltar para o Editor
                </button>
            </div>

            <p className="mt-8 text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Sky Encartes • Soluções Profissionais</p>
        </div>
    );
};

export default Subscribe;
