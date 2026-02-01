import React, { useEffect, useState } from 'react';
import { ProductOnCanvas, layoutModels, LayoutCategory } from '../types';

interface QuickEditorPropertiesPanelProps {
    product: ProductOnCanvas | null;
    products: ProductOnCanvas[];
    onUpdate: (productId: number, updates: Partial<ProductOnCanvas>) => void;
    layoutSettings: {
        layout: string;
        selectedModelId: string;
        selectedBoxes: string;
        selectedText: string;
        selectedColors: string;
        generateCover: boolean;
        selectedFooter: string;
        zoom: string;
    };
    onLayoutUpdate: (updates: Partial<{
        layout: string;
        selectedModelId: string;
        selectedBoxes: string;
        selectedText: string;
        selectedColors: string;
        generateCover: boolean;
        selectedFooter: string;
        zoom: string;
    }>) => void;
}

const QuickEditorPropertiesPanel: React.FC<QuickEditorPropertiesPanelProps> = ({
    product,
    products,
    onUpdate,
    layoutSettings,
    onLayoutUpdate
}) => {
    const [activeTab, setActiveTab] = useState<'produto' | 'layout' | 'lista'>('layout');
    const categories: LayoutCategory[] = ['REDES SOCIAIS', 'ENCARTES', 'CARTAZES', 'TVs'];

    // Auto-switch to "Produto" tab only when a product is explicitly selected
    useEffect(() => {
        if (product) {
            setActiveTab('produto');
        }
    }, [product]);

    const handlePriceChange = (part: 'main' | 'cents', value: string) => {
        if (!product) return;
        const newPrice = { ...product.price, [part]: value.replace(/[,.]/g, '') };
        onUpdate(product.id, { price: newPrice });
    };

    const handleUnitChange = (unit: string) => {
        if (!product) return;
        const newPrice = { ...product.price, unit };
        onUpdate(product.id, { price: newPrice });
    };

    const handleFromPriceChange = (part: 'main' | 'cents', value: string) => {
        if (!product) return;
        const currentFrom = product.fromPrice || { main: '00', cents: '00' };
        const newFrom = { ...currentFrom, [part]: value.replace(/[,.]/g, '') };
        onUpdate(product.id, { fromPrice: newFrom });
    };

    const toggleFromPrice = () => {
        if (!product) return;
        if (product.fromPrice) {
            onUpdate(product.id, { fromPrice: undefined });
        } else {
            onUpdate(product.id, { fromPrice: { main: '00', cents: '00' } });
        }
    };

    return (
        <aside className="w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col overflow-y-auto z-30">
            {/* Tab Header */}
            <div className="flex border-b border-slate-200 dark:border-slate-800">
                <button
                    onClick={() => setActiveTab('layout')}
                    className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${activeTab === 'layout'
                        ? 'text-primary border-b-2 border-primary bg-primary/5'
                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                        }`}
                >
                    <span className="material-symbols-outlined text-lg">grid_view</span>
                    Layout
                </button>
                <button
                    onClick={() => setActiveTab('lista')}
                    className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${activeTab === 'lista'
                        ? 'text-primary border-b-2 border-primary bg-primary/5'
                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                        }`}
                >
                    <span className="material-symbols-outlined text-lg">format_list_bulleted</span>
                    Lista
                </button>
                <button
                    onClick={() => setActiveTab('produto')}
                    className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${activeTab === 'produto'
                        ? 'text-primary border-b-2 border-primary bg-primary/5'
                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                        }`}
                >
                    <span className="material-symbols-outlined text-lg">edit_note</span>
                    Produto
                </button>
            </div>

            {activeTab === 'lista' ? (
                /* SECTION: BULK PRODUCT LIST (POWER ENTRY) */
                <div className="flex-1 flex flex-col overflow-hidden">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/10">
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Edição Rápida (Lista)</h2>
                        <p className="text-slate-500 text-[10px] mt-0.5 font-medium uppercase tracking-tight">Edite todos os itens sem sair desta tela</p>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {products.map((p, index) => (
                            <div
                                key={p.id}
                                className={`p-4 rounded-xl border transition-all ${product?.id === p.id
                                    ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                                    : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 shadow-sm'}`}
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="size-6 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-black text-slate-400">
                                        {index + 1}
                                    </div>
                                    <input
                                        className="flex-1 bg-transparent border-none p-0 text-xs font-bold text-slate-900 dark:text-slate-100 focus:ring-0 placeholder:text-slate-300"
                                        placeholder="Nome do produto..."
                                        value={p.name === 'Produto Vazio' ? '' : p.name}
                                        onChange={(e) => onUpdate(p.id, { name: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-12 gap-2 items-center">
                                    <div className="col-span-4 relative">
                                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">R$</span>
                                        <input
                                            className="w-full h-8 pl-7 pr-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-xs font-black focus:ring-primary focus:border-primary"
                                            value={p.price.main}
                                            onChange={(e) => {
                                                const newPrice = { ...p.price, main: e.target.value.replace(/[,.]/g, '') };
                                                onUpdate(p.id, { price: newPrice });
                                            }}
                                        />
                                    </div>
                                    <div className="col-span-3 relative">
                                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">,</span>
                                        <input
                                            className="w-full h-8 pl-4 pr-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-xs font-black focus:ring-primary focus:border-primary"
                                            value={p.price.cents}
                                            maxLength={2}
                                            onChange={(e) => {
                                                const newPrice = { ...p.price, cents: e.target.value.replace(/[,.]/g, '') };
                                                onUpdate(p.id, { price: newPrice });
                                            }}
                                        />
                                    </div>
                                    <div className="col-span-5">
                                        <select
                                            className="w-full h-8 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-[10px] font-bold px-2 focus:ring-primary focus:border-primary appearance-none cursor-pointer"
                                            value={p.price.unit}
                                            onChange={(e) => {
                                                const newPrice = { ...p.price, unit: e.target.value };
                                                onUpdate(p.id, { price: newPrice });
                                            }}
                                        >
                                            <option value="Unid">Unid</option>
                                            <option value="Kg">Kg</option>
                                            <option value="Litro">Litro</option>
                                            <option value="Pote">Pote</option>
                                            <option value="Garrafa">Garrafa</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
                        <div className="flex items-center gap-2 text-primary">
                            <span className="material-symbols-outlined text-lg">bolt</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider">Modo Turbo Ativo</span>
                        </div>
                    </div>
                </div>
            ) : activeTab === 'produto' && product ? (
                /* SECTION: PRODUCT EDITING */
                <div className="flex-1 flex flex-col">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/10">
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Propriedades do Item</h2>
                        <p className="text-slate-500 text-[10px] mt-0.5 font-medium uppercase tracking-tight">Alterações aplicadas instantaneamente</p>
                    </div>

                    <div className="p-6 flex flex-col gap-6">
                        <section>
                            <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2 block">Identificação</label>
                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nome do Produto</label>
                                <textarea
                                    className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium focus:ring-primary focus:border-primary resize-none p-3"
                                    rows={2}
                                    value={product.name}
                                    onChange={(e) => onUpdate(product.id, { name: e.target.value })}
                                />
                            </div>
                        </section>

                        <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                        <section>
                            <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-4 block">Configuração de Preço</label>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Valor (Real)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">R$</span>
                                        <input
                                            className="w-full h-11 pl-9 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-lg font-black focus:ring-primary focus:border-primary"
                                            type="text"
                                            value={product.price.main}
                                            onChange={(e) => handlePriceChange('main', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Centavos</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">,</span>
                                        <input
                                            className="w-full h-11 pl-6 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-lg font-black focus:ring-primary focus:border-primary"
                                            type="text"
                                            value={product.price.cents}
                                            onChange={(e) => handlePriceChange('cents', e.target.value)}
                                            maxLength={2}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Unidade de Medida</label>
                                <div className="flex gap-2">
                                    {['Unid', 'Kg', 'Litro'].map(unit => (
                                        <button
                                            key={unit}
                                            onClick={() => handleUnitChange(unit)}
                                            className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${product.price.unit === unit
                                                ? 'border-primary bg-primary/5 text-primary'
                                                : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50'
                                                }`}
                                        >
                                            {unit}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                        <section className="space-y-4">
                            <div onClick={toggleFromPrice} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Preço Promocional (De)</span>
                                    <span className="text-[9px] text-slate-500 uppercase">Ativar valor riscado</span>
                                </div>
                                <div className={`w-10 h-5 rounded-full relative transition-colors ${product.fromPrice ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
                                    <div className={`absolute top-0.5 size-4 bg-white rounded-full shadow-sm transition-transform ${product.fromPrice ? 'translate-x-[20px]' : 'translate-x-0.5'}`}></div>
                                </div>
                            </div>

                            {product.fromPrice && (
                                <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Valor Anterior (De)</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">R$</span>
                                            <input
                                                className="w-full h-10 pl-9 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold focus:ring-primary focus:border-primary"
                                                type="text"
                                                value={product.fromPrice.main}
                                                onChange={(e) => handleFromPriceChange('main', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Centavos</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">,</span>
                                            <input
                                                className="w-full h-10 pl-6 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold focus:ring-primary focus:border-primary"
                                                type="text"
                                                value={product.fromPrice.cents}
                                                onChange={(e) => handleFromPriceChange('cents', e.target.value)}
                                                maxLength={2}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </section>

                        <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                        <section>
                            <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3 block">Estilo Visual</label>
                            <div className="space-y-3">
                                <div onClick={() => onUpdate(product.id, { highlightPrice: !product.highlightPrice })} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                                    <span className="text-xs font-medium">Destaque de Preço</span>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${product.highlightPrice ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
                                        <div className={`absolute top-0.5 size-4 bg-white rounded-full shadow-sm transition-transform ${product.highlightPrice ? 'translate-x-[20px]' : 'translate-x-0.5'}`}></div>
                                    </div>
                                </div>
                                <div onClick={() => onUpdate(product.id, { yellowBorder: !product.yellowBorder })} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                                    <span className="text-xs font-medium">Borda Amarela (Verão)</span>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${product.yellowBorder ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
                                        <div className={`absolute top-0.5 size-4 bg-white rounded-full shadow-sm transition-transform ${product.yellowBorder ? 'translate-x-[20px]' : 'translate-x-0.5'}`}></div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            ) : activeTab === 'produto' && !product ? (
                /* SECTION: EMPTY PRODUCT STATE */
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="size-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex items-center justify-center mb-4 border border-slate-100 dark:border-slate-800">
                        <span className="material-symbols-outlined text-3xl text-slate-300">touch_app</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Configure seus itens</h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-[180px]">
                        Clique em qualquer produto no encarte para editar preços, nomes e estilos.
                    </p>
                </div>
            ) : (
                /* SECTION: LAYOUT CONFIGURATION */
                <div className="flex-1 flex flex-col">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/10">
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Estética do Encarte</h2>
                        <p className="text-slate-500 text-[10px] mt-0.5 font-medium uppercase tracking-tight">Configurações globais de design</p>
                    </div>

                    <div className="p-6 flex flex-col gap-6">
                        {/* 1. Modelo */}
                        <section className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                Modelo do Documento:
                                <span className="bg-red-500 text-white px-1.5 py-0.5 rounded text-[8px] font-black italic">NOVO</span>
                            </label>
                            <div className="relative">
                                <select
                                    value={layoutSettings.selectedModelId}
                                    onChange={(e) => onLayoutUpdate({ selectedModelId: e.target.value })}
                                    className="w-full h-11 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold px-4 appearance-none cursor-pointer focus:ring-2 focus:ring-primary/20 transition-all"
                                >
                                    {categories.map(cat => (
                                        <optgroup key={cat} label={cat} className="font-bold text-slate-400">
                                            {layoutModels.filter(m => m.category === cat).map(model => (
                                                <option key={model.id} value={model.id}>{model.name}</option>
                                            ))}
                                        </optgroup>
                                    ))}
                                </select>
                                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">expand_more</span>
                            </div>
                        </section>

                        <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                        {/* 2. Grade & Boxes */}
                        <div className="grid grid-cols-2 gap-4">
                            <section className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estrutura (Grade):</label>
                                <select
                                    value={layoutSettings.layout}
                                    onChange={(e) => onLayoutUpdate({ layout: e.target.value })}
                                    className="w-full h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[11px] px-3 appearance-none cursor-pointer focus:ring-2 focus:ring-primary/20"
                                >
                                    <option value="auto">Automático</option>
                                    <optgroup label="Grades Básicas">
                                        <option value="1x1">1 Produto - 1x1</option>
                                        <option value="2x1">2 Produtos - 2x1</option>
                                        <option value="3x1">3 Produtos - 3x1</option>
                                        <option value="2x2">4 Produtos - 2x2</option>
                                    </optgroup>
                                    <optgroup label="Destaques">
                                        <option value="5-left">5 Produtos - 4 prods + 1 destaque Esquerdo</option>
                                        <option value="5-right">5 Produtos - 4 prods + 1 destaque Direito</option>
                                        <option value="6-3x2">6 Produtos - 3x2</option>
                                        <option value="6-sides">6 Produtos - 4 prods + 2 destaques laterais</option>
                                        <option value="7-top">7 Produtos - 3 Destaques no topo e 4 produtos</option>
                                        <option value="7-bottom">7 Produtos - 4 produtos e 3 destaques em baixo</option>
                                        <option value="7-side">7 Produtos - 1 destaque lateral + 6 produtos</option>
                                    </optgroup>
                                    <optgroup label="Grades Densas">
                                        <option value="4x2">8 Produtos - 4x2</option>
                                        <option value="8-top">8 Produtos - 3x2 3 destaques no topo e 5 produtos</option>
                                        <option value="8-bottom">8 Produtos - 5 produtos e 3 destaques em baixo</option>
                                        <option value="3x3">9 Produtos - 3x3</option>
                                        <option value="10-side">10 Produtos - 1 destaque lateral + 9 produtos</option>
                                        <option value="11-center">11 Produtos - 3x4 com destaque central com 11 produtos</option>
                                        <option value="11-top">11 Produtos - 3 destaque topo + 8 produtos</option>
                                        <option value="12-top">12 Produtos - 8 produtos e 4 destaques no topo</option>
                                        <option value="4x3">12 Produtos - 4x3</option>
                                        <option value="12-bottom">12 Produtos - 4x3 8 produtos e 4 destaques em baixo</option>
                                        <option value="13-side">13 Produtos - 1 destaque + 4x3</option>
                                        <option value="14-v1">14 Produtos - 2 destaques + 4x3</option>
                                        <option value="14-center-b">14 Produtos - 3x5 13 produtos e 1 destaque em baixo no centro</option>
                                        <option value="14-center-t">14 Produtos - 3x5 13 produtos e 1 destaque em cima no centro</option>
                                        <option value="18-v1">18 Produtos - 4x3 14 produtos e 4 destaques em baixo</option>
                                        <option value="18-v2">18 Produtos - 4x3 4 Destaques no topo e 14 produtos</option>
                                    </optgroup>
                                    <optgroup label="Listas">
                                        <option value="list-10">10 Produtos - TABELA de 10 produtos</option>
                                        <option value="list-20">20 Produtos - TABELA de 20 produtos</option>
                                    </optgroup>
                                </select>
                            </section>

                            <section className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Boxes de Produtos:</label>
                                <select
                                    value={layoutSettings.selectedBoxes}
                                    onChange={(e) => onLayoutUpdate({ selectedBoxes: e.target.value })}
                                    className="w-full h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[11px] px-3 appearance-none cursor-pointer"
                                >
                                    <option value="intelligent">Inteligente</option>
                                    <option value="classic">Clássico</option>
                                    <option value="modern">Moderno</option>
                                </select>
                            </section>
                        </div>

                        {/* 3. Texto & Cores */}
                        <div className="grid grid-cols-2 gap-4">
                            <section className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estilo de Texto:</label>
                                <select
                                    value={layoutSettings.selectedText}
                                    onChange={(e) => onLayoutUpdate({ selectedText: e.target.value })}
                                    className="w-full h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[11px] px-3 appearance-none cursor-pointer"
                                >
                                    <option value="default">Enfático</option>
                                    <option value="balanced">Equilibrado</option>
                                    <option value="minimalist">Minimalista</option>
                                    <option value="retangular">Retangular</option>
                                </select>
                            </section>

                            <section className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Paleta de Cores:</label>
                                <select
                                    value={layoutSettings.selectedColors}
                                    onChange={(e) => onLayoutUpdate({ selectedColors: e.target.value })}
                                    className="w-full h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[11px] px-3 appearance-none cursor-pointer"
                                >
                                    <option value="intelligent">Inteligente</option>
                                    <option value="vibrant">Vibrante</option>
                                    <option value="dark">Escuro</option>
                                    <option value="summer">Verão Premium</option>
                                </select>
                            </section>
                        </div>

                        <div className="h-px bg-slate-100 dark:bg-slate-800"></div>

                        {/* 4. Rodapé & Zoom */}
                        <div className="grid grid-cols-2 gap-4">
                            <section className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rodapé:</label>
                                <select
                                    value={layoutSettings.selectedFooter}
                                    onChange={(e) => onLayoutUpdate({ selectedFooter: e.target.value })}
                                    className="w-full h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[11px] px-3 appearance-none cursor-pointer"
                                >
                                    <option value="round-large">Redondo Grande</option>
                                    <option value="rect">Retangular</option>
                                    <option value="none">Nenhum</option>
                                </select>
                            </section>

                            <section className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Exibição (Zoom):</label>
                                <select
                                    value={layoutSettings.zoom}
                                    onChange={(e) => onLayoutUpdate({ zoom: e.target.value })}
                                    className="w-full h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[11px] px-3 appearance-none cursor-pointer"
                                >
                                    <option value="auto">Automático</option>
                                    <option value="50">50%</option>
                                    <option value="75">75%</option>
                                    <option value="100">100%</option>
                                </select>
                            </section>
                        </div>

                        {/* 5. Gerar Capa */}
                        <div onClick={() => onLayoutUpdate({ generateCover: !layoutSettings.generateCover })} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors border border-slate-200/50 dark:border-slate-700/50">
                            <div className="flex flex-col">
                                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">Gerar Capa Automática</span>
                                <span className="text-[9px] text-slate-400 uppercase tracking-tighter">I.A. Sugere o melhor topo</span>
                            </div>
                            <div className={`w-12 h-6 rounded-full relative transition-colors ${layoutSettings.generateCover ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'}`}>
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${layoutSettings.generateCover ? 'translate-x-7' : 'translate-x-1'}`}></div>
                            </div>
                        </div>

                        {/* Tip */}
                        <div className="mt-2 p-4 rounded-xl bg-primary/5 border border-primary/10">
                            <div className="flex gap-3">
                                <span className="material-symbols-outlined text-primary text-lg">info</span>
                                <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed italic">
                                    Dica: Experimente mudar o **Modelo** para converter seu encarte para Redes Sociais ou Impressão instantaneamente.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </aside>
    );
};

export default QuickEditorPropertiesPanel;
