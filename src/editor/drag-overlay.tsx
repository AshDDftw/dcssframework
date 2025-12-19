import React from 'react';

interface DragOverlayProps {
  position: { x: number; y: number };
  parentId: string;
}

export function DragOverlay({ position, parentId }: DragOverlayProps) {
  return (
    <div
      className="drag-overlay"
      style={{
        position: 'absolute',
        left: position.x - 2,
        top: position.y - 2,
        width: '4px',
        height: '4px',
        backgroundColor: '#3b82f6',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 1000,
        boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)'
      }}
    />
  );
}