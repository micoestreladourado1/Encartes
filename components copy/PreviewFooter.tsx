
import React from 'react';

const PreviewFooter: React.FC = () => {
    return (
        <footer className="fixed bottom-6 flex items-center gap-4 text-slate-500 text-[11px] font-medium tracking-wide uppercase pointer-events-none">
            <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 bg-white/10 rounded border border-white/10 text-slate-300">ESC</span>
                Sair do modo preview
            </div>
            <div className="h-3 w-px bg-white/10"></div>
            <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 bg-white/10 rounded border border-white/10 text-slate-300">CTRL +</span>
                Zoom In
            </div>
            <div className="h-3 w-px bg-white/10"></div>
            <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">mouse</span>
                Arraste para navegar
            </div>
        </footer>
    );
};

export default PreviewFooter;
