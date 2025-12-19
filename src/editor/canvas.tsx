import React, { useRef, useCallback, useState } from 'react';
import { useVisualNext } from '../core/hooks';
import { VisualElement } from '../types';
import { ElementRenderer } from './element-renderer';
import { DragOverlay } from './drag-overlay';

interface CanvasProps {
  onElementDrop: (element: VisualElement, parentId: string, position: { x: number; y: number }) => void;
}

export function Canvas({ onElementDrop }: CanvasProps) {
  const { state, actions } = useVisualNext();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [dragOver, setDragOver] = useState<{ parentId: string; position: { x: number; y: number } } | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';

    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Find the closest droppable element
      const element = document.elementFromPoint(e.clientX, e.clientY);
      const droppableElement = element?.closest('[data-droppable="true"]');
      const parentId = droppableElement?.getAttribute('data-element-id') || 'root';

      setDragOver({ parentId, position: { x, y } });
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    
    const elementData = e.dataTransfer.getData('application/json');
    if (elementData && dragOver) {
      try {
        const element: VisualElement = JSON.parse(elementData);
        onElementDrop(element, dragOver.parentId, dragOver.position);
      } catch (error) {
        console.error('Failed to parse dropped element:', error);
      }
    }
    
    setDragOver(null);
  }, [dragOver, onElementDrop]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    if (!canvasRef.current?.contains(e.relatedTarget as Node)) {
      setDragOver(null);
    }
  }, []);

  const handleElementClick = useCallback((elementId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    actions.selectElement(elementId);
  }, [actions]);

  const handleElementHover = useCallback((elementId: string | null) => {
    actions.hoverElement(elementId);
  }, [actions]);

  const handleCanvasClick = useCallback(() => {
    actions.selectElement(null);
  }, [actions]);

  return (
    <div className="canvas-container">
      <div
        ref={canvasRef}
        className="canvas"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
        onClick={handleCanvasClick}
        style={{
          minHeight: '100vh',
          backgroundColor: '#ffffff',
          position: 'relative',
          overflow: 'auto'
        }}
      >
        <ElementRenderer
          element={state.componentTree.root}
          selectedId={state.componentTree.selectedId}
          hoveredId={state.componentTree.hoveredId}
          onElementClick={handleElementClick}
          onElementHover={handleElementHover}
        />
        
        {dragOver && (
          <DragOverlay
            position={dragOver.position}
            parentId={dragOver.parentId}
          />
        )}
      </div>
    </div>
  );
}