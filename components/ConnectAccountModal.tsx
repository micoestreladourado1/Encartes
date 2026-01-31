
import React, { useState } from 'react';

interface ConnectAccountModalProps {
    onClose: () => void;
    onConnect: (platform: string) => void;
}

const ConnectAccountModal: React.FC<ConnectAccountModalProps> = ({ onClose, onConnect }) => {
    const [step, setStep] = useState<'select' | 'connecting' | 'whatsapp-qr' | 'success'>('select');
    const [selectedPlatform, setSelectedPlatform] = useState<any>(null);

    const platforms = [
        {
            id: 'whatsapp',
            name: 'WhatsApp Business',
            icon: 'chat',
            color: 'bg-[#25D366]',
            description: 'Envie encartes diretamente para seus clientes e grupos.',
            recommended: true
        },
        {
            id: 'instagram',
            name: 'Instagram Professional',
            icon: 'photo_camera',
            color: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]',
            description: 'Agende posts e stories para atrair mais seguidores.'
        },
        {
            id: 'facebook',
            name: 'Facebook Pages',
            icon: 'facebook',
            color: 'bg-[#1877F2]',
            description: 'Mantenha sua página ativa com ofertas diárias.'
        }
    ];

    const handleSelectPlatform = (platform: any) => {
        setSelectedPlatform(platform);
        if (platform.id === 'whatsapp') {
            setStep('whatsapp-qr');
            // Simular detecção de conexão após o QR Code
            setTimeout(() => {
                setStep('success');
                setTimeout(() => {
                    onConnect(platform.id);
                }, 1500);
            }, 5000);
        } else {
            setStep('connecting');
            setTimeout(() => {
                setStep('success');
                setTimeout(() => {
                    onConnect(platform.id);
                }, 1500);
            }, 2000);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4" onClick={onClose}>
            <div
                className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                {step === 'select' && (
                    <>
                        {/* Header */}
                        <div className="p-8 pb-4 text-center">
                            <div className="flex justify-end -mt-4 -mr-4">
                                <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>
                            <div className="size-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="material-symbols-outlined text-4xl">add_link</span>
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Conectar Nova Conta</h2>
                            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
                                Selecione uma plataforma para sincronizar seus encartes automaticamente.
                            </p>
                        </div>

                        {/* Platform List */}
                        <div className="p-6 space-y-3">
                            {platforms.map((platform) => (
                                <button
                                    key={platform.id}
                                    onClick={() => handleSelectPlatform(platform)}
                                    className="w-full group relative flex items-center gap-4 p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300"
                                >
                                    <div className={`size-12 ${platform.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                                        <span className="material-symbols-outlined text-2xl">{platform.icon}</span>
                                    </div>

                                    <div className="flex-1 text-left">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-slate-900 dark:text-white">{platform.name}</span>
                                            {platform.recommended && (
                                                <span className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-black uppercase">Pronto</span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{platform.description}</p>
                                    </div>

                                    <div className="text-slate-300 dark:text-slate-700 group-hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">chevron_right</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {step === 'whatsapp-qr' && (
                    <div className="p-8 text-center animate-in slide-in-from-right duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <button onClick={() => setStep('select')} className="text-slate-400 hover:text-slate-600">
                                <span className="material-symbols-outlined">arrow_back</span>
                            </button>
                            <h2 className="text-xl font-black text-slate-900 dark:text-white">Conectar WhatsApp</h2>
                            <div className="size-6"></div>
                        </div>

                        <div className="bg-white p-4 rounded-2xl shadow-inner border-4 border-slate-50 mb-6 inline-block mx-auto">
                            {/* Mock QR Code */}
                            <div className="size-48 bg-slate-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                                <span className="material-symbols-outlined text-8xl text-slate-300">qr_code_2</span>
                                <div className="absolute inset-x-0 h-1 bg-primary/30 animate-scan"></div>
                            </div>
                        </div>

                        <div className="space-y-4 text-left max-w-[280px] mx-auto">
                            <div className="flex gap-3">
                                <div className="size-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">1</div>
                                <p className="text-sm text-slate-600 dark:text-slate-400">Abra o <strong>WhatsApp</strong> no seu celular.</p>
                            </div>
                            <div className="flex gap-3">
                                <div className="size-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">2</div>
                                <p className="text-sm text-slate-600 dark:text-slate-400">Toque em <strong>Configurações</strong> e selecione <strong>Aparelhos Conectados</strong>.</p>
                            </div>
                            <div className="flex gap-3">
                                <div className="size-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">3</div>
                                <p className="text-sm text-slate-600 dark:text-slate-400">Toque em <strong>Conectar um aparelho</strong> e aponte para esta tela.</p>
                            </div>
                        </div>

                        <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
                            <div className="size-2 bg-primary rounded-full animate-pulse"></div>
                            <span className="text-xs font-medium">Aguardando leitura do código...</span>
                        </div>
                    </div>
                )}

                {(step === 'connecting' || step === 'success') && (
                    <div className="p-12 text-center animate-in zoom-in duration-500">
                        {step === 'connecting' ? (
                            <>
                                <div className="size-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-6"></div>
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Conectando...</h2>
                                <p className="text-slate-500 mt-2">Estamos vinculando sua conta do {selectedPlatform?.name}</p>
                            </>
                        ) : (
                            <>
                                <div className="size-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                                    <span className="material-symbols-outlined text-6xl font-bold">check</span>
                                </div>
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Conta Conectada!</h2>
                                <p className="text-slate-500 mt-2">Sua conta do {selectedPlatform?.name} está pronta para uso.</p>
                            </>
                        )}
                    </div>
                )}

                {/* Footer Info (somente na seleção) */}
                {step === 'select' && (
                    <div className="p-6 pt-0 text-center">
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1">
                            <span className="material-symbols-outlined text-sm">enhanced_encryption</span>
                            Conexão segura e criptografada via APIs oficiais.
                        </p>
                    </div>
                )}
            </div>

            <style>{`
                @keyframes scan {
                    0% { top: 0; }
                    100% { top: 100%; }
                }
                .animate-scan {
                    position: absolute;
                    width: 100%;
                    height: 2px;
                    background: #FF5F05;
                    box-shadow: 0 0 8px #FF5F05;
                    animation: scan 2s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default ConnectAccountModal;
