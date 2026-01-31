
import React, { useRef } from 'react';

// Define some mock color palettes
const themes = [
    { id: 'summer', name: 'Verão', colors: ['bg-amber-400', 'bg-orange-500', 'bg-red-600', 'bg-sky-500'] },
    { id: 'default', name: 'Padrão', colors: ['bg-slate-900', 'bg-primary', 'bg-red-600', 'bg-slate-400'] },
    { id: 'christmas', name: 'Natal', colors: ['bg-red-600', 'bg-green-700', 'bg-amber-400', 'bg-white'] }
];

const decorativeIcons = [
    { id: 'wb_sunny', name: 'Sol' },
    { id: 'beach_access', name: 'Guarda-sol' },
    { id: 'surfing', name: 'Surfe' },
    { id: 'kitesurfing', name: 'Kitesurf' },
    { id: 'pool', name: 'Piscina' },
    { id: 'waves', name: 'Ondas' },
];

interface QuickEditorSettingsPanelProps {
    onClose: () => void;
    currentIconValue: string;
    currentIconType: 'icon' | 'image';
    onIconChange: (change: { type: 'icon' | 'image', value: string }) => void;
    currentTheme: string;
    onThemeChange: (themeId: string) => void;
    campaignTitle: string;
    onCampaignTitleChange: (title: string) => void;
    campaignSubtitle: string;
    onCampaignSubtitleChange: (subtitle: string) => void;
    storeName: string;
    onStoreNameChange: (name: string) => void;
    footerText: string;
    onFooterTextChange: (text: string) => void;
    showHeaderTexts: boolean;
    onShowHeaderTextsChange: (show: boolean) => void;
    onHeaderBackgroundUpload: (imageUrl: string) => void;
    headerBackgroundImage: string | null;
    productName: string;
    onProductNameChange: (name: string) => void;
    onProductSearch: () => void;
    productImageUrl: string;
    onProductImageUrlChange: (url: string) => void;
    onProductImageUrlApply: () => void;
}

const QuickEditorSettingsPanel: React.FC<QuickEditorSettingsPanelProps> = ({ onClose, currentIconValue, currentIconType, onIconChange, currentTheme, onThemeChange, campaignTitle, onCampaignTitleChange, campaignSubtitle, onCampaignSubtitleChange, storeName, onStoreNameChange, footerText, onFooterTextChange, showHeaderTexts, onShowHeaderTextsChange, onHeaderBackgroundUpload, headerBackgroundImage, productName, onProductNameChange, onProductSearch, productImageUrl, onProductImageUrlChange, onProductImageUrlApply }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const bgFileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                if (reader.result) {
                    onIconChange({ type: 'image', value: reader.result as string });
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleBgUploadClick = () => {
        bgFileInputRef.current?.click();
    };

    const handleBgFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                if (reader.result) {
                    onHeaderBackgroundUpload(reader.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="absolute top-12 left-20 w-[360px] bg-white dark:bg-slate-900 rounded-2xl popover-shadow border border-slate-200 dark:border-slate-800 z-50 flex flex-col max-h-[calc(100vh-120px)]">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30 rounded-t-2xl">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">settings</span>
                    <h3 className="font-bold text-sm">Configurações do Encarte</h3>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                    <span className="material-symbols-outlined text-lg">close</span>
                </button>
            </div>

            {/* Content */}
            <div className="p-5 flex-1 overflow-y-auto space-y-6">
                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3 block">Tema do Encarte</label>
                    <div className="space-y-3">
                        {themes.map(theme => (
                            <div key={theme.id} onClick={() => onThemeChange(theme.id)} className={`flex items-center justify-between p-3 rounded-lg cursor-pointer border-2 transition-colors ${theme.id === currentTheme ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'}`}>
                                <span className={`text-xs font-bold ${theme.id === currentTheme ? 'text-primary' : 'text-slate-700 dark:text-slate-300'}`}>{theme.name}</span>
                                <div className="flex -space-x-2">
                                    {theme.colors.map((color, i) => <div key={i} className={`size-5 rounded-full ${color} border-2 border-white dark:border-slate-900`}></div>)}
                                </div>
                            </div>
                        ))}
                        <input
                            type="file"
                            ref={bgFileInputRef}
                            onChange={handleBgFileChange}
                            className="hidden"
                            accept="image/*"
                        />
                        <div onClick={handleBgUploadClick} className={`flex items-center justify-between p-3 rounded-lg cursor-pointer border-2 transition-colors ${currentTheme === 'customImage' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'}`}>
                            <span className={`text-xs font-bold ${currentTheme === 'customImage' ? 'text-primary' : 'text-slate-700 dark:text-slate-300'}`}>Usar Imagem de Fundo</span>
                            {headerBackgroundImage ? (
                                <img src={headerBackgroundImage} alt="Background Preview" className="size-8 rounded-md object-cover border-2 border-white dark:border-slate-900" />
                            ) : (
                                <div className="size-8 rounded-md bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-slate-400">add_photo_alternate</span>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3 block">Digitar o nome do Produto</label>
                    <div className="flex flex-col gap-1.5">
                        <div className="flex gap-2">
                            <input
                                className="flex-1 h-10 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold focus:ring-primary focus:border-primary px-3 transition-all"
                                type="text"
                                placeholder="Ex: Coca Cola 2 Litros"
                                value={productName}
                                onChange={(e) => onProductNameChange(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && onProductSearch()}
                            />
                            <button
                                onClick={onProductSearch}
                                className="w-10 h-10 flex items-center justify-center bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:border-primary hover:text-primary transition-all shadow-sm"
                                title="Pesquisar Imagem no Google"
                            >
                                <span className="material-symbols-outlined text-xl">search</span>
                            </button>
                        </div>
                        <p className="text-[9px] text-slate-400 italic px-1">Edita o produto selecionado ou o primeiro da lista.</p>
                    </div>
                </section>

                <section className="mt-4">
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3 block">Endereço da imagem</label>
                    <div className="flex gap-2">
                        <input
                            className="flex-1 h-10 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold focus:ring-primary focus:border-primary px-3 transition-all"
                            type="text"
                            placeholder="Cole o link da imagem aqui..."
                            value={productImageUrl}
                            onChange={(e) => onProductImageUrlChange(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && onProductImageUrlApply()}
                        />
                        <button
                            onClick={onProductImageUrlApply}
                            className="h-10 px-4 flex items-center justify-center bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/90 transition-all shadow-sm shadow-primary/20"
                        >
                            <span className="material-symbols-outlined text-sm mr-1.5">cloud_upload</span>
                            Upload
                        </button>
                    </div>
                </section>

                <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                <section>
                    {currentTheme === 'customImage' &&
                        <div className="text-[10px] text-center bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 p-2 rounded-md font-semibold mb-3">
                            Desabilitado ao usar imagem de fundo.
                        </div>
                    }
                    <div className={`transition-opacity ${currentTheme === 'customImage' ? 'opacity-40 pointer-events-none' : ''}`}>
                        <div className="grid grid-cols-4 gap-2 mb-3">
                            {decorativeIcons.map(icon => {
                                const isSelected = currentIconType === 'icon' && currentIconValue === icon.id;
                                return (
                                    <button
                                        key={icon.id}
                                        onClick={() => onIconChange({ type: 'icon', value: icon.id })}
                                        className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-lg border-2 transition-colors ${isSelected ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'}`}
                                    >
                                        <span className={`material-symbols-outlined text-2xl ${isSelected ? 'text-primary' : 'text-slate-500'}`}>{icon.id}</span>
                                        <span className="text-[9px] font-semibold text-slate-500">{icon.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept="image/*"
                        />
                        {currentIconType === 'image' && (
                            <div className="mb-3 p-3 bg-primary/5 border border-primary/20 rounded-xl flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <img src={currentIconValue} alt="Uploaded Icon" className="size-12 rounded-lg object-cover border-2 border-primary/30" />
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-bold text-primary uppercase">Imagem Personalizada</span>
                                        <span className="text-[9px] text-slate-500">Ícone/Logo ativo</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => onIconChange({ type: 'icon', value: 'wb_sunny' })}
                                    className="p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors"
                                    title="Remover imagem"
                                >
                                    <span className="material-symbols-outlined text-lg">delete</span>
                                </button>
                            </div>
                        )}
                        <button onClick={handleUploadClick} className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:border-primary hover:text-primary transition-all text-xs font-bold bg-white dark:bg-slate-800/50">
                            <span className="material-symbols-outlined text-base">upload_file</span>
                            {currentIconType === 'image' ? 'Trocar Imagem' : 'Fazer Upload de Ícone/Logo'}
                        </button>
                    </div>
                </section>

                <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3 block">Informações Gerais</label>
                    <div className="space-y-3">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Título da Campanha</label>
                            <input
                                className="w-full h-9 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary px-3"
                                type="text"
                                value={campaignTitle}
                                onChange={(e) => onCampaignTitleChange(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Subtítulo da Campanha</label>
                            <input
                                className="w-full h-9 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary px-3"
                                type="text"
                                value={campaignSubtitle}
                                onChange={(e) => onCampaignSubtitleChange(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Nome da Loja (Rodapé)</label>
                            <input
                                className="w-full h-9 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary px-3"
                                type="text"
                                value={storeName}
                                onChange={(e) => onStoreNameChange(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Texto Legal (Rodapé)</label>
                            <textarea
                                className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium focus:ring-primary focus:border-primary resize-none p-3"
                                rows={2}
                                value={footerText}
                                onChange={(e) => onFooterTextChange(e.target.value)}
                            />
                        </div>
                        <div onClick={() => onShowHeaderTextsChange(!showHeaderTexts)} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer mt-2">
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Exibir Textos do Cabeçalho</span>
                            <div className={`w-10 h-5 rounded-full relative transition-colors ${showHeaderTexts ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
                                <div className={`absolute top-0.5 size-4 bg-white rounded-full shadow-sm transition-transform ${showHeaderTexts ? 'translate-x-[20px]' : 'translate-x-0.5'}`}></div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 rounded-b-2xl">
                <button onClick={onClose} className="w-full bg-primary text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 shadow-md transition-all active:scale-95">
                    <span className="material-symbols-outlined text-lg">check</span>
                    Fechar Painel
                </button>
            </div>
        </div>
    );
};

export default QuickEditorSettingsPanel;