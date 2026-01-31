
import React, { useState } from 'react';
import { Project } from '../types';
import PrecisionEditorHeader from '../components/PrecisionEditorHeader';
import PrecisionEditorToolbar from '../components/PrecisionEditorToolbar';
import PrecisionEditorLayoutTools from '../components/PrecisionEditorLayoutTools';
import PrecisionEditorStatusBar from '../components/PrecisionEditorStatusBar';
import PrecisionEditorCanvasContainer from '../components/PrecisionEditorCanvasContainer';

interface PrecisionEditorProps {
    project: Project;
    onGoBack: () => void;
    onGoToExport: () => void;
    onGoToPreview: () => void;
}

const PrecisionEditor: React.FC<PrecisionEditorProps> = ({ project, onGoBack, onGoToExport, onGoToPreview }) => {
    const [hGuides, setHGuides] = useState<number[]>([240, 740]);
    const [vGuides, setVGuides] = useState<number[]>([450, 1150]);

    const removeHGuide = (index: number) => {
        setHGuides(guides => guides.filter((_, i) => i !== index));
    };

    const removeVGuide = (index: number) => {
        setVGuides(guides => guides.filter((_, i) => i !== index));
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-hidden h-screen flex flex-col">
            <PrecisionEditorHeader project={project} onGoBack={onGoBack} onGoToExport={onGoToExport} onGoToPreview={onGoToPreview} />
            <div className="flex flex-1 overflow-hidden relative">
                <PrecisionEditorToolbar />
                <PrecisionEditorCanvasContainer hGuides={hGuides} vGuides={vGuides} />
                <PrecisionEditorLayoutTools 
                    hGuides={hGuides} 
                    vGuides={vGuides}
                    onRemoveHGuide={removeHGuide}
                    onRemoveVGuide={removeVGuide}
                />
            </div>
            <PrecisionEditorStatusBar />
        </div>
    );
};

export default PrecisionEditor;