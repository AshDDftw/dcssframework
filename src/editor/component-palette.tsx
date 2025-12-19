import React from 'react';
import { VisualElement } from '../types';

interface ComponentPaletteProps {
  onElementSelect: (element: VisualElement) => void;
}

const COMPONENT_TEMPLATES: Omit<VisualElement, 'id' | 'position' | 'size'>[] = [
  {
    type: 'container',
    tag: 'div',
    children: [],
    props: {},
    styles: { display: 'block', padding: '1rem' },
    className: ''
  },
  {
    type: 'container',
    tag: 'section',
    children: [],
    props: {},
    styles: { display: 'flex', flexDirection: 'column', padding: '2rem' },
    className: ''
  },
  {
    type: 'text',
    tag: 'h1',
    children: [],
    props: { content: 'Heading 1' },
    styles: { fontSize: '2rem', fontWeight: 'bold', margin: '0 0 1rem 0' },
    className: ''
  },
  {
    type: 'text',
    tag: 'p',
    children: [],
    props: { content: 'This is a paragraph of text.' },
    styles: { fontSize: '1rem', margin: '0 0 1rem 0' },
    className: ''
  },
  {
    type: 'button',
    tag: 'button',
    children: [],
    props: { content: 'Click me' },
    styles: { 
      padding: '0.5rem 1rem', 
      backgroundColor: '#3b82f6', 
      color: '#ffffff',
      borderRadius: '0.25rem',
      border: 'none'
    },
    className: ''
  },
  {
    type: 'image',
    tag: 'img',
    children: [],
    props: { 
      src: 'https://via.placeholder.com/300x200',
      alt: 'Placeholder image'
    },
    styles: { width: '300px', height: '200px' },
    className: ''
  },
  {
    type: 'form',
    tag: 'input',
    children: [],
    props: { 
      type: 'text',
      placeholder: 'Enter text...'
    },
    styles: { 
      padding: '0.5rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.25rem',
      width: '100%'
    },
    className: ''
  }
];

export function ComponentPalette({ onElementSelect }: ComponentPaletteProps) {
  const handleDragStart = (e: React.DragEvent, template: typeof COMPONENT_TEMPLATES[0]) => {
    const element: VisualElement = {
      ...template,
      id: `el_${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 0, y: 0 },
      size: { width: 0, height: 0 }
    };

    e.dataTransfer.setData('application/json', JSON.stringify(element));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleClick = (template: typeof COMPONENT_TEMPLATES[0]) => {
    const element: VisualElement = {
      ...template,
      id: `el_${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 0, y: 0 },
      size: { width: 0, height: 0 }
    };

    onElementSelect(element);
  };

  return (
    <div className="component-palette" style={{ 
      width: '250px', 
      backgroundColor: '#f8fafc', 
      borderRight: '1px solid #e2e8f0',
      padding: '1rem',
      height: '100vh',
      overflowY: 'auto'
    }}>
      <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', fontWeight: '600' }}>
        Components
      </h3>
      
      <div className="component-grid" style={{ display: 'grid', gap: '0.5rem' }}>
        {COMPONENT_TEMPLATES.map((template, index) => (
          <div
            key={index}
            className="component-item"
            draggable
            onDragStart={(e) => handleDragStart(e, template)}
            onClick={() => handleClick(template)}
            style={{
              padding: '0.75rem',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '0.375rem',
              cursor: 'grab',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#f1f5f9';
              (e.currentTarget as HTMLElement).style.borderColor = '#cbd5e1';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#ffffff';
              (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0';
            }}
          >
            <div className="component-icon" style={{ 
              width: '20px', 
              height: '20px', 
              backgroundColor: '#e2e8f0',
              borderRadius: '0.25rem'
            }} />
            <span>{getComponentDisplayName(template)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function getComponentDisplayName(template: typeof COMPONENT_TEMPLATES[0]): string {
  const displayNames: Record<string, string> = {
    'div': 'Container',
    'section': 'Section',
    'h1': 'Heading 1',
    'p': 'Paragraph',
    'button': 'Button',
    'img': 'Image',
    'input': 'Text Input'
  };

  return displayNames[template.tag] || template.tag;
}