
import React, { useState, useEffect } from 'react';
import { ProductOnCanvas } from '../types';

interface QrCodeGeneratorPanelProps {
    onClose: () => void;
    selectedProduct: ProductOnCanvas | null;
    onInsertQrCode: (imageUrl: string, size: number) => void;
}

const QrCodeGeneratorPanel: React.FC<QrCodeGeneratorPanelProps> = ({ onClose, selectedProduct, onInsertQrCode }) => {
    const [qrUrl, setQrUrl] = useState('https://sky-mini-mercado.vercel.app/');
    const [roundness, setRoundness] = useState(12);
    const [themeColor, setThemeColor] = useState('#0f172a'); // slate-900
    const [size, setSize] = useState(120);
    const [quietZone, setQuietZone] = useState(4);
    const [previewUrl, setPreviewUrl] = useState('');

    useEffect(() => {
        // Construct QR Code URL using a public API
        // Format: https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example&color=000000&bgcolor=ffffff&margin=4
        const cleanColor = themeColor.replace('#', '');
        const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(qrUrl)}&color=${cleanColor}&margin=${quietZone}`;
        setPreviewUrl(url);
    }, [qrUrl, themeColor, size, quietZone]);

    const handleLinkToProduct = () => {
        if (selectedProduct) {
            const slug = selectedProduct.name
                .toLowerCase()
                .trim()
                .replace(/[^\w\s-]/g, '')
                .replace(/[\s_-]+/g, '-')
                .replace(/^-+|-+$/g, '');

            setQrUrl(`https://sky-mini-mercado.vercel.app/oferta/${slug}`);
        }
    };

    const handleUnlinkProduct = () => {
        setQrUrl('https://sky-mini-mercado.vercel.app/');
    };

    const handleInsert = () => {
        onInsertQrCode(previewUrl, size);
    };

    return (
        <div className="absolute top-12 left-20 w-[360px] bg-white dark:bg-slate-900 rounded-2xl popover-shadow border border-slate-200 dark:border-slate-800 z-50 flex flex-col max-h-[calc(100vh-200px)] animate-in fade-in slide-in-from-left-4 duration-200">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30 rounded-t-2xl">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">qr_code_scanner</span>
                    <h3 className="font-bold text-sm">Gerador de QR Code</h3>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                    <span className="material-symbols-outlined text-lg">close</span>
                </button>
            </div>
            <div className="p-5 flex-1 overflow-y-auto space-y-6">
                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2 block">Destino do Link</label>
                    <div className="space-y-3">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">URL ou Site Externo</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-sm">link</span>
                                <input
                                    className="w-full pl-9 pr-4 h-9 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary focus:border-primary dark:text-white"
                                    placeholder="https://exemplo.com.br"
                                    type="text"
                                    value={qrUrl}
                                    onChange={(e) => setQrUrl(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={handleLinkToProduct}
                                className={`relative flex items-center justify-center gap-2 p-2 rounded-lg transition-all active:scale-[0.98] border ${qrUrl.includes('/oferta/')
                                        ? 'bg-orange-100 border-orange-300 dark:bg-orange-900/30 dark:border-orange-500'
                                        : 'bg-orange-100/50 dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/20 hover:border-orange-300'
                                    }`}
                                title="Vincular à oferta atual"
                            >
                                <span className={`material-symbols-outlined text-sm ${qrUrl.includes('/oferta/') ? 'text-orange-600' : 'text-orange-500'}`}>local_offer</span>
                                <span className={`text-[10px] font-bold leading-tight ${qrUrl.includes('/oferta/') ? 'text-orange-900 dark:text-orange-200' : 'text-orange-800 dark:text-orange-300'}`}>Vincular Oferta</span>
                            </button>
                            <button
                                onClick={handleUnlinkProduct}
                                className={`relative flex items-center justify-center gap-2 p-2 rounded-lg transition-all active:scale-[0.98] border ${!qrUrl.includes('/oferta/')
                                        ? 'bg-slate-200 border-slate-400 dark:bg-slate-700 dark:border-slate-500'
                                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                                    }`}
                                title="Voltar para a URL padrão"
                            >
                                <span className={`material-symbols-outlined text-sm ${!qrUrl.includes('/oferta/') ? 'text-slate-900' : 'text-slate-500'}`}>link_off</span>
                                <span className={`text-[10px] font-bold leading-tight ${!qrUrl.includes('/oferta/') ? 'text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300'}`}>Desvincular</span>
                            </button>
                        </div>
                    </div>
                </section>
                <div className="h-px bg-slate-100 dark:bg-slate-800"></div>
                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3 block">Estilo & Aparência</label>
                    <div className="flex gap-4 items-center mb-4">
                        <div className="bg-white dark:bg-white p-3 border-2 border-orange-200 rounded-2xl relative shadow-sm shrink-0">
                            <div
                                className="size-20 flex items-center justify-center relative overflow-hidden transition-all"
                                style={{ borderRadius: `${roundness}px` }}
                            >
                                {previewUrl ? (
                                    <img src={previewUrl} alt="QR Code Preview" className="size-full object-contain" />
                                ) : (
                                    <div className="size-full bg-slate-900 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-white text-5xl">qr_code_2</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 border-[6px] border-black/5 pointer-events-none" style={{ borderRadius: `${roundness}px` }}></div>
                            </div>
                        </div>
                        <div className="flex-1 space-y-3">
                            <div>
                                <div className="flex justify-between mb-1">
                                    <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Arredondamento</label>
                                    <span className="text-[10px] text-slate-400">{roundness}px</span>
                                </div>
                                <input
                                    className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                    max="24" min="0" step="1" type="range"
                                    value={roundness}
                                    onChange={(e) => setRoundness(parseInt(e.target.value))}
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block mb-2">Cores do Tema</label>
                                <div className="flex gap-2">
                                    {[
                                        { color: '#0f172a', label: 'Dark' },
                                        { color: '#ea580c', label: 'Orange' },
                                        { color: '#2563eb', label: 'Blue' },
                                        { color: '#059669', label: 'Emerald' }
                                    ].map((c) => (
                                        <div
                                            key={c.color}
                                            onClick={() => setThemeColor(c.color)}
                                            style={{ backgroundColor: c.color }}
                                            className={`size-6 rounded-full cursor-pointer transition-all ${themeColor === c.color ? 'ring-2 ring-primary ring-offset-2 dark:ring-offset-slate-900' : 'hover:scale-110'}`}
                                        />
                                    ))}
                                    <div className="size-6 rounded-full border border-slate-200 flex items-center justify-center cursor-pointer hover:bg-slate-50 relative">
                                        <span className="material-symbols-outlined text-[14px]">colorize</span>
                                        <input
                                            type="color"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            value={themeColor}
                                            onChange={(e) => setThemeColor(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-1">
                                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Tamanho no Canvas</label>
                                <span className="text-[10px] text-slate-400">{size}px</span>
                            </div>
                            <input
                                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                max="300" min="40" step="10" type="range"
                                value={size}
                                onChange={(e) => setSize(parseInt(e.target.value))}
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-1">
                                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Margem (Quiet Zone)</label>
                                <span className="text-[10px] text-slate-400">{quietZone}px</span>
                            </div>
                            <input
                                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                                max="20" min="0" step="1" type="range"
                                value={quietZone}
                                onChange={(e) => setQuietZone(parseInt(e.target.value))}
                            />
                        </div>
                    </div>
                </section>
                <section>
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2 block">Logotipo Central</label>
                    <button className="w-full flex items-center justify-between p-3 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <div className="flex items-center gap-2">
                            <div className="size-6 bg-orange-100 dark:bg-orange-900/30 rounded flex items-center justify-center text-orange-600">
                                <span className="material-symbols-outlined text-sm">wb_sunny</span>
                            </div>
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Logo Atual</span>
                        </div>
                        <span className="material-symbols-outlined text-slate-400 text-lg">sync</span>
                    </button>
                </section>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 rounded-b-2xl">
                <button
                    onClick={handleInsert}
                    className="w-full bg-primary text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                >
                    <span className="material-symbols-outlined text-lg">add_circle</span>
                    Inserir no Encarte
                </button>
            </div>
        </div>
    );
};
export default QrCodeGeneratorPanel;
