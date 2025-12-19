import React from 'react';
import { VisualElement } from '../types';
import { CSSGenerator } from '../css/generator';
import { useVisualNext } from '../core/hooks';

interface ElementRendererProps {
  element: VisualElement;
  selectedId: string | null;
  hoveredId: string | null;
  onElementClick: (elementId: string, e: React.MouseEvent) => void;
  onElementHover: (elementId: string | null) => void;
}

export function ElementRenderer({
  element,
  selectedId,
  hoveredId,
  onElementClick,
  onElementHover
}: ElementRendererProps) {
  const { state } = useVisualNext();
  const cssGenerator = new CSSGenerator(state.config);

  const isSelected = element.id === selectedId;
  const isHovered = element.id === hoveredId;
  const isContainer = element.type === 'container';

  const className = cssGenerator.generateClassName(element.styles);
  const combinedClassName = [
    className,
    element.className,
    isSelected ? 'vn-selected' : '',
    isHovered ? 'vn-hovered' : ''
  ].filter(Boolean).join(' ');

  const handleClick = (e: React.MouseEvent) => {
    onElementClick(element.id, e);
  };

  const handleMouseEnter = () => {
    onElementHover(element.id);
  };

  const handleMouseLeave = () => {
    onElementHover(null);
  };

  const elementProps = {
    ...element.props,
    className: combinedClassName,
    onClick: handleClick,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    'data-element-id': element.id,
    'data-droppable': isContainer ? 'true' : 'false',
    style: {
      ...element.props.style,
      position: 'relative',
      minHeight: isContainer && element.children.length === 0 ? '50px' : undefined,
      border: isSelected ? '2px solid #3b82f6' : isHovered ? '1px solid #93c5fd' : undefined,
      outline: 'none'
    }
  };

  const renderChildren = () => {
    if (element.type === 'text' && element.props.content) {
      return element.props.content;
    }

    return element.children.map(child => (
      <ElementRenderer
        key={child.id}
        element={child}
        selectedId={selectedId}
        hoveredId={hoveredId}
        onElementClick={onElementClick}
        onElementHover={onElementHover}
      />
    ));
  };

  // Handle different element types
  switch (element.type) {
    case 'text':
      if (element.tag === 'p' || element.tag.startsWith('h')) {
        return React.createElement(element.tag, elementProps, element.props.content || '');
      }
      return React.createElement('span', elementProps, element.props.content || '');

    case 'button':
      return React.createElement('button', elementProps, element.props.content || 'Button');

    case 'image':
      return React.createElement('img', {
        ...elementProps,
        src: element.props.src || 'https://via.placeholder.com/200x150',
        alt: element.props.alt || 'Image'
      });

    case 'form':
      if (element.tag === 'input') {
        return React.createElement('input', {
          ...elementProps,
          type: element.props.type || 'text',
          placeholder: element.props.placeholder || ''
        });
      }
      if (element.tag === 'textarea') {
        return React.createElement('textarea', {
          ...elementProps,
          placeholder: element.props.placeholder || ''
        });
      }
      return React.createElement('form', elementProps, renderChildren());

    case 'container':
    default:
      return React.createElement(element.tag, elementProps, renderChildren());
  }
}