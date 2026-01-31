
import React from 'react';

interface EditorControlsProps {
    zoom: number;
    setZoom: (zoom: number) => void;
}

const EditorControls: React.FC<EditorControlsProps> = ({ zoom, setZoom }) => {
    const increaseZoom = () => setZoom(z => Math.min(200, z + 15));
    const decreaseZoom = () => setZoom(z => Math.max(20, z - 15));

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-4 py-2 shadow-xl z-20">
            <button onClick={decreaseZoom} className="text-slate-500 hover:text-primary"><span className="material-symbols-outlined">zoom_out</span></button>
            <span className="text-xs font-bold px-2 w-12 text-center">{zoom}%</span>
            <button onClick={increaseZoom} className="text-slate-500 hover:text-primary"><span className="material-symbols-outlined">zoom_in</span></button>
            <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <button className="text-slate-500 hover:text-primary"><span className="material-symbols-outlined">fullscreen</span></button>
        </div>
    );
};

export default EditorControls;
