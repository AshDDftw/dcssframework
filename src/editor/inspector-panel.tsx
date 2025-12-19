import React from 'react';
import { useVisualNext } from '../core/hooks';
import { StyleProps } from '../types';

export function InspectorPanel() {
  const { state, actions } = useVisualNext();
  const selectedElement = findElementById(state.componentTree.root, state.componentTree.selectedId);

  if (!selectedElement) {
    return (
      <div className="inspector-panel" style={{ 
        width: '300px', 
        backgroundColor: '#f8fafc', 
        borderLeft: '1px solid #e2e8f0',
        padding: '1rem',
        height: '100vh',
        overflowY: 'auto'
      }}>
        <p style={{ color: '#64748b', textAlign: 'center', marginTop: '2rem' }}>
          Select an element to edit its properties
        </p>
      </div>
    );
  }

  const handleStyleChange = (property: keyof StyleProps, value: any) => {
    actions.updateElementStyles(selectedElement.id, { [property]: value });
  };

  const handlePropChange = (property: string, value: any) => {
    actions.updateElement(selectedElement.id, {
      props: { ...selectedElement.props, [property]: value }
    });
  };

  return (
    <div className="inspector-panel" style={{ 
      width: '300px', 
      backgroundColor: '#f8fafc', 
      borderLeft: '1px solid #e2e8f0',
      padding: '1rem',
      height: '100vh',
      overflowY: 'auto'
    }}>
      <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', fontWeight: '600' }}>
        Inspector
      </h3>

      {/* Element Info */}
      <div className="section" style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
          Element
        </h4>
        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
          {selectedElement.tag} • {selectedElement.type}
        </div>
      </div>

      {/* Content Properties */}
      {(selectedElement.type === 'text' || selectedElement.type === 'button') && (
        <div className="section" style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
            Content
          </h4>
          <input
            type="text"
            value={selectedElement.props.content || ''}
            onChange={(e) => handlePropChange('content', e.target.value)}
            placeholder="Enter text..."
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.25rem',
              fontSize: '0.875rem'
            }}
          />
        </div>
      )}

      {/* Layout Properties */}
      <div className="section" style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
          Layout
        </h4>
        
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
            Display
          </label>
          <select
            value={selectedElement.styles.display || 'block'}
            onChange={(e) => handleStyleChange('display', e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.25rem',
              fontSize: '0.875rem'
            }}
          >
            <option value="block">Block</option>
            <option value="flex">Flex</option>
            <option value="grid">Grid</option>
            <option value="inline">Inline</option>
            <option value="inline-block">Inline Block</option>
          </select>
        </div>

        {selectedElement.styles.display === 'flex' && (
          <>
            <div style={{ marginBottom: '0.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                Flex Direction
              </label>
              <select
                value={selectedElement.styles.flexDirection || 'row'}
                onChange={(e) => handleStyleChange('flexDirection', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.25rem',
                  fontSize: '0.875rem'
                }}
              >
                <option value="row">Row</option>
                <option value="column">Column</option>
                <option value="row-reverse">Row Reverse</option>
                <option value="column-reverse">Column Reverse</option>
              </select>
            </div>

            <div style={{ marginBottom: '0.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                Justify Content
              </label>
              <select
                value={selectedElement.styles.justifyContent || 'flex-start'}
                onChange={(e) => handleStyleChange('justifyContent', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.25rem',
                  fontSize: '0.875rem'
                }}
              >
                <option value="flex-start">Start</option>
                <option value="center">Center</option>
                <option value="flex-end">End</option>
                <option value="space-between">Space Between</option>
                <option value="space-around">Space Around</option>
              </select>
            </div>
          </>
        )}
      </div>

      {/* Spacing Properties */}
      <div className="section" style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
          Spacing
        </h4>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
              Margin
            </label>
            <input
              type="text"
              value={selectedElement.styles.margin || ''}
              onChange={(e) => handleStyleChange('margin', e.target.value)}
              placeholder="0"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.25rem',
                fontSize: '0.875rem'
              }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
              Padding
            </label>
            <input
              type="text"
              value={selectedElement.styles.padding || ''}
              onChange={(e) => handleStyleChange('padding', e.target.value)}
              placeholder="0"
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.25rem',
                fontSize: '0.875rem'
              }}
            />
          </div>
        </div>
      </div>

      {/* Typography Properties */}
      <div className="section" style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
          Typography
        </h4>
        
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
            Font Size
          </label>
          <input
            type="text"
            value={selectedElement.styles.fontSize || ''}
            onChange={(e) => handleStyleChange('fontSize', e.target.value)}
            placeholder="1rem"
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.25rem',
              fontSize: '0.875rem'
            }}
          />
        </div>

        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
            Color
          </label>
          <input
            type="color"
            value={selectedElement.styles.color || '#000000'}
            onChange={(e) => handleStyleChange('color', e.target.value)}
            style={{
              width: '100%',
              height: '2.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.25rem'
            }}
          />
        </div>
      </div>

      {/* Background Properties */}
      <div className="section" style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
          Background
        </h4>
        
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
            Background Color
          </label>
          <input
            type="color"
            value={selectedElement.styles.backgroundColor || '#ffffff'}
            onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
            style={{
              width: '100%',
              height: '2.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.25rem'
            }}
          />
        </div>

        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
            Border Radius
          </label>
          <input
            type="text"
            value={selectedElement.styles.borderRadius || ''}
            onChange={(e) => handleStyleChange('borderRadius', e.target.value)}
            placeholder="0"
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.25rem',
              fontSize: '0.875rem'
            }}
          />
        </div>
      </div>
    </div>
  );
}

function findElementById(element: any, id: string | null): any {
  if (!id) return null;
  if (element.id === id) return element;
  
  for (const child of element.children) {
    const found = findElementById(child, id);
    if (found) return found;
  }
  
  return null;
}