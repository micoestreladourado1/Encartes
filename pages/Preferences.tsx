import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { settingsService, UserSettings } from '../services/settingsService';

interface PreferencesProps {
    onGoToDashboard: () => void;
    onGoToLibrary: () => void;
    onGoToTemplates: () => void;
    onGoToScheduler: () => void;
    onGoToSubscription: () => void;
    onGoToHelp: () => void;
    onSettingsSaved?: () => void; // NOVO
    userSettings?: UserSettings | null;
    onLogout?: () => void;
}

const Preferences: React.FC<PreferencesProps> = ({
    onGoToDashboard,
    onGoToLibrary,
    onGoToTemplates,
    onGoToScheduler,
    onGoToSubscription,
    onGoToHelp,
    onSettingsSaved,
    userSettings,
    onLogout
}) => {
    const [settings, setSettings] = useState<UserSettings>({
        storeName: '',
        logoUrl: '',
        brandColorPrimary: '#FF5F05',
        brandColorSecondary: '#000000',
        defaultAuthor: 'Ricardo Mendes',
        fullName: '',
        avatarUrl: '',
        planName: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setLoading(true);
        try {
            const data = await settingsService.getSettings();
            if (data) {
                setSettings(data);
            }
        } catch (error) {
            console.error('Error loading settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage(null);
        try {
            const { partial } = await settingsService.updateSettings(settings);

            if (partial) {
                setMessage({
                    type: 'error',
                    text: 'Aviso: Dados básicos salvos, mas Nome e Foto não foram persistidos (Falta Migração SQL).'
                });
            } else {
                setMessage({ type: 'success', text: 'Preferências salvas com sucesso!' });
            }

            if (onSettingsSaved) onSettingsSaved();
            setTimeout(() => setMessage(null), 5000);
        } catch (error) {
            console.error('Error saving settings:', error);
            setMessage({ type: 'error', text: 'Erro ao salvar preferências.' });
        } finally {
            setSaving(false);
        }
    };

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // In a real scenario, we'd upload to Supabase Storage first
        // For now, let's use a FileReader to show it locally or mock the upload
        const reader = new FileReader();
        reader.onloadend = () => {
            setSettings(prev => ({ ...prev, logoUrl: reader.result as string }));
        };
        reader.readAsDataURL(file);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
            </div>
        );
    }

    return (
        <div className="flex h-screen overflow-hidden bg-white dark:bg-slate-950 font-sans">
            <Sidebar
                onGoToLibrary={onGoToLibrary}
                onGoToTemplates={onGoToTemplates}
                onGoToScheduler={onGoToScheduler}
                onGoToPreferences={() => { }} // Já estamos aqui
                onGoToHelp={onGoToHelp}
                userSettings={settings} // REATIVO: Atualiza enquanto digita
                onLogout={onLogout}
            />

            <main className="flex-1 overflow-y-auto p-8 md:p-12">
                <div className="max-w-4xl mx-auto">
                    {/* Header Brutalista */}
                    <div className="mb-12 border-b-4 border-black dark:border-white pb-6 flex justify-between items-end">
                        <div>
                            <h1 className="text-6xl font-black uppercase tracking-tighter text-black dark:text-white leading-none">Preferências</h1>
                            <p className="text-lg font-mono mt-4 text-slate-500 uppercase tracking-widest">// ID_MARCA & SISTEMA</p>
                        </div>
                        <button
                            onClick={onGoToDashboard}
                            className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 font-bold uppercase hover:bg-primary hover:text-white transition-colors border-2 border-black dark:border-white"
                        >
                            Voltar
                        </button>
                    </div>

                    {message && (
                        <div className={`mb-8 p-4 border-2 font-bold uppercase transition-all ${message.type === 'success' ? 'bg-green-100 border-green-600 text-green-800' : 'bg-red-100 border-red-600 text-red-800'}`}>
                            {message.text}
                        </div>
                    )}

                    <div className="space-y-16">
                        {/* Seção 1: Identidade */}
                        <section>
                            <h2 className="text-2xl font-black bg-black dark:bg-white text-white dark:text-black inline-block px-4 py-1 uppercase mb-8">01. Identidade da Marca</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-black uppercase mb-2 tracking-widest">Nome da Loja</label>
                                        <input
                                            type="text"
                                            value={settings.storeName}
                                            onChange={(e) => setSettings(prev => ({ ...prev, storeName: e.target.value }))}
                                            className="w-full bg-slate-100 dark:bg-slate-900 border-2 border-black dark:border-white p-3 font-mono focus:ring-4 focus:ring-primary outline-none transition-all"
                                            placeholder="Ex: Supermercado Central"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-black uppercase mb-2 tracking-widest">Autor Padrão</label>
                                        <input
                                            type="text"
                                            value={settings.defaultAuthor}
                                            onChange={(e) => setSettings(prev => ({ ...prev, defaultAuthor: e.target.value }))}
                                            className="w-full bg-slate-100 dark:bg-slate-900 border-2 border-black dark:border-white p-3 font-mono focus:ring-4 focus:ring-primary outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-2 tracking-widest">Logotipo Principal</label>
                                    <div className="border-4 border-black dark:border-white p-6 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 min-h-[200px] relative group overflow-hidden">
                                        {settings.logoUrl ? (
                                            <img src={settings.logoUrl} alt="Logo" className="max-h-32 object-contain" />
                                        ) : (
                                            <span className="material-symbols-outlined text-6xl opacity-20 text-black dark:text-white">add_a_photo</span>
                                        )}
                                        <label className="absolute inset-0 bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity font-bold uppercase">
                                            Alterar Logo
                                            <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Seção 2: Perfil do Usuário */}
                        <section>
                            <h2 className="text-2xl font-black bg-black dark:bg-white text-white dark:text-black inline-block px-4 py-1 uppercase mb-8">02. Seu Perfil</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-black uppercase mb-2 tracking-widest">Nome Completo</label>
                                        <input
                                            type="text"
                                            value={settings.fullName}
                                            onChange={(e) => setSettings(prev => ({ ...prev, fullName: e.target.value }))}
                                            className="w-full bg-slate-100 dark:bg-slate-900 border-2 border-black dark:border-white p-3 font-mono focus:ring-4 focus:ring-primary outline-none transition-all"
                                            placeholder="Ricardo Mendes"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-black uppercase mb-2 tracking-widest">Plano Atual</label>

                                        {/* Status Card - Frontend Specialist Style */}
                                        <div className={`w-full p-4 border-4 transition-all relative group overflow-hidden ${userSettings?.planName === 'Premium'
                                            ? 'bg-black dark:bg-white border-black dark:border-white text-white dark:text-black'
                                            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500'
                                            }`}>
                                            <div className="flex items-center justify-between relative z-10">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-mono uppercase tracking-widest opacity-80 mb-1">
                                                        {userSettings?.planName === 'Premium' ? 'Assinatura Ativa' : 'Assinatura Inativa'}
                                                    </span>
                                                    <span className={`text-2xl font-black uppercase tracking-tighter leading-none ${userSettings?.planName === 'Premium' ? 'text-white dark:text-black' : 'text-slate-900 dark:text-white'
                                                        }`}>
                                                        {userSettings?.planName === 'Premium' ? 'Sky Premium' : 'Plano Gratuito'}
                                                    </span>
                                                </div>

                                                {userSettings?.planName === 'Premium' ? (
                                                    <div className="size-10 flex items-center justify-center bg-green-400 text-black rounded-full animate-pulse">
                                                        <span className="material-symbols-outlined text-xl">check_circle</span>
                                                    </div>
                                                ) : (
                                                    <div className="size-10 flex items-center justify-center bg-slate-200 dark:bg-slate-800 rounded-full">
                                                        <span className="material-symbols-outlined text-xl">lock</span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Action Button */}
                                            <div className="mt-4 pt-4 border-t border-current opacity-90">
                                                {userSettings?.planName === 'Premium' ? (
                                                    <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-green-400 transition-colors">
                                                        <span>Gerenciar Assinatura</span>
                                                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={onGoToSubscription}
                                                        className="w-full py-3 bg-primary hover:bg-orange-600 text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg hover:shadow-orange-500/50 transition-all hover:scale-[1.02] active:scale-95"
                                                    >
                                                        <span>Fazer Upgrade Agora</span>
                                                        <span className="material-symbols-outlined text-sm">rocket_launch</span>
                                                    </button>
                                                )}
                                            </div>

                                            {/* Decorative Background */}
                                            {userSettings?.planName === 'Premium' && (
                                                <div className="absolute -right-6 -bottom-10 opacity-10 rotate-12 pointer-events-none">
                                                    <span className="material-symbols-outlined text-9xl">workspace_premium</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-black uppercase mb-2 tracking-widest">Foto de Perfil</label>
                                    <div className="flex items-center gap-6">
                                        <div
                                            className="size-24 rounded-full bg-slate-200 dark:bg-slate-800 bg-cover bg-center border-4 border-black dark:border-white shadow-lg"
                                            style={{ backgroundImage: `url('${settings.avatarUrl}')` }}
                                        ></div>
                                        <div className="flex-1">
                                            <input
                                                type="text"
                                                value={settings.avatarUrl}
                                                onChange={(e) => setSettings(prev => ({ ...prev, avatarUrl: e.target.value }))}
                                                className="w-full bg-slate-100 dark:bg-slate-900 border-2 border-black dark:border-white p-2 text-xs font-mono mb-2"
                                                placeholder="URL da Imagem..."
                                            />
                                            <p className="text-[10px] font-mono uppercase opacity-50 italic">// Insira uma URL ou use o padrão</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Seção 3: Sistema de Cores */}
                        <section>
                            <h2 className="text-2xl font-black bg-black dark:bg-white text-white dark:text-black inline-block px-4 py-1 uppercase mb-8">03. Sistema de Cores</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="border-2 border-black dark:border-white p-6 flex items-center gap-6 bg-slate-50 dark:bg-slate-900">
                                    <input
                                        type="color"
                                        value={settings.brandColorPrimary}
                                        onChange={(e) => setSettings(prev => ({ ...prev, brandColorPrimary: e.target.value }))}
                                        className="size-16 border-4 border-black dark:border-white cursor-pointer"
                                    />
                                    <div>
                                        <p className="font-black uppercase text-sm">Cor Primária</p>
                                        <p className="font-mono text-xs opacity-60 uppercase">{settings.brandColorPrimary}</p>
                                    </div>
                                </div>
                                <div className="border-2 border-black dark:border-white p-6 flex items-center gap-6 bg-slate-50 dark:bg-slate-900">
                                    <input
                                        type="color"
                                        value={settings.brandColorSecondary}
                                        onChange={(e) => setSettings(prev => ({ ...prev, brandColorSecondary: e.target.value }))}
                                        className="size-16 border-4 border-black dark:border-white cursor-pointer"
                                    />
                                    <div>
                                        <p className="font-black uppercase text-sm">Cor Secundária</p>
                                        <p className="font-mono text-xs opacity-60 uppercase">{settings.brandColorSecondary}</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Botão Salvar Brutalista */}
                        <div className="pt-8 border-t-2 border-slate-200 dark:border-slate-800">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className={`w-full py-6 text-2xl font-black uppercase border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(255,95,5,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,95,5,1)] transition-all ${saving ? 'opacity-50' : 'bg-primary text-white hover:bg-orange-600'}`}
                            >
                                {saving ? 'Salvando...' : 'Salvar Configurações'}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Preferences;
