
import React from 'react';

interface QuickEditorStatusBarProps {
    isQrPanelOpen: boolean;
    isSettingsPanelOpen?: boolean;
}

const QuickEditorStatusBar: React.FC<QuickEditorStatusBarProps> = ({ isQrPanelOpen, isSettingsPanelOpen }) => {
    if (isQrPanelOpen) {
        return (
            <footer className="h-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between z-40">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-orange-500">
                        <span className="material-symbols-outlined text-[14px]">qr_code</span>
                        <span className="text-[10px] font-bold uppercase tracking-tighter">Gerador de QR Ativo</span>
                    </div>
                    <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                    <span className="text-[10px] text-slate-400">Pressione 'G' para atalho rápido de QR Code</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-400 italic">Crie QRs personalizados para impulsionar suas vendas de verão</span>
                </div>
            </footer>
        );
    }



    if (isSettingsPanelOpen) {
        return (
            <footer className="h-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between z-40">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-primary">
                        <span className="material-symbols-outlined text-[14px]">settings</span>
                        <span className="text-[10px] font-bold uppercase tracking-tighter">Editor de Configurações Ativo</span>
                    </div>
                    <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                    <span className="text-[10px] text-slate-400">Ajuste as propriedades globais do seu encarte</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-400 italic">As mudanças serão aplicadas em todo o documento.</span>
                </div>
            </footer>
        );
    }

    return (
        <footer className="h-8 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between z-40">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-orange-500">
                    <span className="material-symbols-outlined text-[14px]">bolt</span>
                    <span className="text-[10px] font-bold uppercase">Modo de Troca Rápida Ativo</span>
                </div>
                <div className="h-3 w-px bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-[10px] text-slate-400">Salvamento automático habilitado</span>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-400">Clique em qualquer item para trocar o produto instantaneamente</span>
            </div>
        </footer>
    );
};

export default QuickEditorStatusBar;
