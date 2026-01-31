
import React, { useRef, useState } from 'react';
import { LibraryProduct } from '../types';

interface QuickSwapPopoverProps {
    onClose: () => void;
    onUpdate: (data: { imageUrl: string, name: string }) => void;
    onProductSwap: (productData: Omit<LibraryProduct, 'id'>) => void;
    libraryItems: LibraryProduct[];
}

const QuickSwapPopover: React.FC<QuickSwapPopoverProps> = ({ onClose, onUpdate, onProductSwap, libraryItems }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [imageUrl, setImageUrl] = useState('');
    const [productNameQuery, setProductNameQuery] = useState('');

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                if (reader.result) {
                    onUpdate({ imageUrl: reader.result as string, name: productNameQuery });
                }
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleUrlImageApply = () => {
        const trimmedUrl = imageUrl.trim();
        if (trimmedUrl) {
            const isStandardUrl = /\.(jpeg|jpg|gif|png|webp|svg)$/i.test(trimmedUrl);
            const isDataUrl = trimmedUrl.startsWith('data:image/');

            if (isStandardUrl || isDataUrl) {
                onUpdate({ imageUrl: trimmedUrl, name: productNameQuery });
            } else {
                alert('Por favor, insira um link direto para uma imagem (ex: .png, .jpg) ou um link de dados (data:image/...).');
            }
        }
    };
    
    const handleGoogleImageSearch = () => {
        if (productNameQuery.trim()) {
            const query = `imagem png ${productNameQuery}`;
            // tbm=isch tells Google to open the Images tab
            const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=isch`;
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <div className="absolute top-1/2 left-[105%] -translate-y-1/2 w-[340px] bg-white dark:bg-slate-900 rounded-2xl popover-shadow border border-slate-200 dark:border-slate-800 z-50 flex flex-col max-h-[90vh]">
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
            />
            {/* Header */}
            <div className="p-4 pb-0 shrink-0">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-sm flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-lg">swap_horiz</span>
                        Troca Rápida
                    </h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><span className="material-symbols-outlined text-sm">close</span></button>
                </div>
                <div className="relative mb-4">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                    <input className="w-full pl-10 pr-4 h-10 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50" placeholder="Buscar na biblioteca..." type="text"/>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="px-4 flex-1 overflow-y-auto">
                <div className="grid grid-cols-3 gap-2 mb-4 pr-1">
                    {libraryItems.map(product => (
                        <div 
                            key={product.id}
                            onClick={() => onProductSwap(product)}
                            className="aspect-square bg-slate-50 dark:bg-slate-800 rounded-lg border-2 border-transparent hover:border-primary cursor-pointer flex flex-col items-center justify-center p-2 group/item transition-all"
                        >
                            <img className="max-h-[40px] mb-1 group-hover/item:scale-110 transition-transform" src={product.imageUrl} alt={product.name}/>
                            <span className="text-[9px] font-medium text-slate-500 text-center truncate w-full italic">{product.name}</span>
                        </div>
                    ))}
                </div>
                <button onClick={handleUploadClick} className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:border-primary hover:text-primary transition-all text-xs font-bold">
                    <span className="material-symbols-outlined text-sm">cloud_upload</span>
                    Upload de Nova Imagem
                </button>
            </div>

            {/* Footer */}
            <div className="p-4 shrink-0 mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="space-y-3">
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">Nome do Produto</div>
                    <div className="flex gap-2">
                        <input 
                            className="flex-1 h-9 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50" 
                            placeholder="Digite o nome do produto..." 
                            type="text"
                            value={productNameQuery}
                            onChange={(e) => setProductNameQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleGoogleImageSearch()}
                        />
                        <button onClick={handleGoogleImageSearch} className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors" title="Buscar Imagem no Google">
                            <span className="material-symbols-outlined text-base">search</span>
                        </button>
                    </div>

                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 pt-2">Buscar imagem</div>
                    <div className="flex gap-2">
                        <input 
                            className="flex-1 h-9 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50" 
                            placeholder="Cole o link direto da imagem (.png, .jpg)..." 
                            type="url"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleUrlImageApply()}
                        />
                        <button onClick={handleUrlImageApply} className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors" title="Aplicar Imagem do Link">
                            <span className="material-symbols-outlined text-base">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default QuickSwapPopover;
