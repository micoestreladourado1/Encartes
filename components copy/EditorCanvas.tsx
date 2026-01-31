
import React, { useState, useRef, CSSProperties, useEffect } from 'react';
import { CanvasItem } from '../types';

interface DraggableItemProps {
    item: CanvasItem;
    zoom: number;
    onSelectItem: (id: string | null) => void;
    onUpdateItem: (id: string, newProps: Partial<CanvasItem>) => void;
    onEditEnd: () => void;
}

const DraggableItem: React.FC<DraggableItemProps> = ({ item, zoom, onSelectItem, onUpdateItem, onEditEnd }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const dragStartPos = useRef({ x: 0, y: 0, itemX: 0, itemY: 0 });
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (isEditing) {
            textareaRef.current?.focus();
            textareaRef.current?.select();
        }
    }, [isEditing]);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isEditing) {
            e.stopPropagation();
            return;
        }
        e.stopPropagation();
        onSelectItem(item.id);
        setIsDragging(true);
        dragStartPos.current = {
            x: e.clientX,
            y: e.clientY,
            itemX: item.x,
            itemY: item.y
        };

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const dx = (moveEvent.clientX - dragStartPos.current.x) / (zoom / 100);
            const dy = (moveEvent.clientY - dragStartPos.current.y) / (zoom / 100);
            onUpdateItem(item.id, { x: dragStartPos.current.itemX + dx, y: dragStartPos.current.itemY + dy });
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };
    
    const handleDoubleClick = () => {
        if (item.type === 'text' && item.fontFamily !== 'Material Symbols Outlined') {
            setIsEditing(true);
        }
    };
    
    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onUpdateItem(item.id, { content: e.target.value });
    };

    const handleTextBlur = () => {
        setIsEditing(false);
        onEditEnd();
    };
    
    const handleTextKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey)) {
            e.preventDefault();
            setIsEditing(false);
            onEditEnd();
        }
    };


    const style: CSSProperties = {
        position: 'absolute',
        left: item.x,
        top: item.y,
        width: item.width,
        height: item.height,
        transform: `rotate(${item.rotation}deg)`,
        backgroundColor: item.backgroundColor,
        color: item.color,
        fontFamily: item.fontFamily,
        fontSize: item.fontSize,
        fontWeight: item.fontWeight,
        textAlign: item.textAlign,
        borderWidth: item.borderWidth,
        borderColor: item.borderColor,
        borderStyle: item.borderStyle,
        borderRadius: item.borderRadius,
        cursor: isDragging ? 'grabbing' : 'grab',
        boxSizing: 'border-box',
    };
    
    if (item.type === 'text' && isEditing) {
        return (
            <textarea
                ref={textareaRef}
                style={{
                    ...style,
                    border: '2px dashed #2b8cee',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    outline: 'none',
                    resize: 'none',
                    overflow: 'hidden',
                    zIndex: 10,
                    padding: '2px',
                }}
                value={item.content || ''}
                onChange={handleTextChange}
                onBlur={handleTextBlur}
                onKeyDown={handleTextKeyDown}
                onMouseDown={(e) => e.stopPropagation()}
            />
        );
    }
    
    if (item.type === 'text' && item.fontFamily === 'Material Symbols Outlined') {
         return <div onMouseDown={handleMouseDown} style={style} className="material-symbols-outlined select-none flex items-center justify-center">{item.content}</div>;
    }
    
    if (item.type === 'image') {
        return <div onMouseDown={handleMouseDown} style={style}><img src={item.imageUrl} alt={item.id} className="w-full h-full object-contain" draggable="false"/></div>
    }

    return (
        <div onMouseDown={handleMouseDown} onDoubleClick={handleDoubleClick} style={{...style, padding: '2px', overflow: 'hidden', display: 'flex', alignItems: 'center'}} className="select-none">
            {item.content}
        </div>
    );
};

interface EditorCanvasProps {
    zoom: number;
    items: CanvasItem[];
    selectedItem: CanvasItem | null;
    onSelectItem: (id: string | null) => void;
    onUpdateItem: (id: string, newProps: Partial<CanvasItem>) => void;
}

const EditorCanvas: React.FC<EditorCanvasProps> = ({ zoom, items, selectedItem, onSelectItem, onUpdateItem }) => {
    const justFinishedEditing = useRef(false);

    const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
        // Only deselect if the click is directly on the canvas background
        if (e.target === e.currentTarget) {
            if (justFinishedEditing.current) {
                justFinishedEditing.current = false;
                return;
            }
            onSelectItem(null);
        }
    };

    const handleTextEditEnd = () => {
        justFinishedEditing.current = true;
    };

    return (
        <div 
            className="bg-white shadow-2xl w-[595px] h-[842px] min-w-[595px] relative origin-top transition-transform"
            style={{ transform: `scale(${zoom / 100})` }}
            onClick={handleCanvasClick}
        >
            {/* Render all canvas items */}
            {items.map(item => (
                <DraggableItem 
                    key={item.id} 
                    item={item} 
                    zoom={zoom}
                    onSelectItem={onSelectItem}
                    onUpdateItem={onUpdateItem}
                    onEditEnd={handleTextEditEnd}
                />
            ))}
            
            {/* Selection Box */}
            {selectedItem && (
                <div 
                    className="absolute border-2 border-primary ring-4 ring-primary/20 pointer-events-none"
                    style={{
                        left: selectedItem.x,
                        top: selectedItem.y,
                        width: selectedItem.width,
                        height: selectedItem.height,
                        transform: `rotate(${selectedItem.rotation}deg)`,
                    }}
                >
                     <div className="absolute -top-1 -left-1 size-2 bg-white border border-primary rounded-full cursor-nwse-resize"></div>
                     <div className="absolute -top-1 -right-1 size-2 bg-white border border-primary rounded-full cursor-nesw-resize"></div>
                     <div className="absolute -bottom-1 -left-1 size-2 bg-white border border-primary rounded-full cursor-nesw-resize"></div>
                     <div className="absolute -bottom-1 -right-1 size-2 bg-white border border-primary rounded-full cursor-nwse-resize"></div>
                </div>
            )}
        </div>
    );
};

export default EditorCanvas;
