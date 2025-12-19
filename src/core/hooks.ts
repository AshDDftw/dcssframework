import { useContext } from 'react';
import { VisualNextContext } from './provider';
import { VisualElement, StyleProps } from '../types';

export function useVisualNext() {
  const context = useContext(VisualNextContext);
  if (!context) {
    throw new Error('useVisualNext must be used within VisualNextProvider');
  }

  const { state, dispatch } = context;

  const actions = {
    setMode: (mode: 'design' | 'code') => {
      dispatch({ type: 'SET_MODE', payload: mode });
    },

    selectElement: (id: string | null) => {
      dispatch({ type: 'SELECT_ELEMENT', payload: id });
    },

    hoverElement: (id: string | null) => {
      dispatch({ type: 'HOVER_ELEMENT', payload: id });
    },

    updateElement: (id: string, updates: Partial<VisualElement>) => {
      const updateTree = (element: VisualElement): VisualElement => {
        if (element.id === id) {
          return { ...element, ...updates };
        }
        return {
          ...element,
          children: element.children.map(updateTree)
        };
      };

      const newTree = {
        ...state.componentTree,
        root: updateTree(state.componentTree.root)
      };

      dispatch({ type: 'UPDATE_TREE', payload: newTree });
    },

    updateElementStyles: (id: string, styles: Partial<StyleProps>) => {
      const updateTree = (element: VisualElement): VisualElement => {
        if (element.id === id) {
          return { 
            ...element, 
            styles: { ...element.styles, ...styles }
          };
        }
        return {
          ...element,
          children: element.children.map(updateTree)
        };
      };

      const newTree = {
        ...state.componentTree,
        root: updateTree(state.componentTree.root)
      };

      dispatch({ type: 'UPDATE_TREE', payload: newTree });
    },

    addElement: (parentId: string, element: VisualElement) => {
      const updateTree = (current: VisualElement): VisualElement => {
        if (current.id === parentId) {
          return {
            ...current,
            children: [...current.children, element]
          };
        }
        return {
          ...current,
          children: current.children.map(updateTree)
        };
      };

      const newTree = {
        ...state.componentTree,
        root: updateTree(state.componentTree.root)
      };

      dispatch({ type: 'UPDATE_TREE', payload: newTree });
    },

    removeElement: (id: string) => {
      const updateTree = (element: VisualElement): VisualElement => {
        return {
          ...element,
          children: element.children
            .filter(child => child.id !== id)
            .map(updateTree)
        };
      };

      const newTree = {
        ...state.componentTree,
        root: updateTree(state.componentTree.root)
      };

      dispatch({ type: 'UPDATE_TREE', payload: newTree });
    },

    undo: () => dispatch({ type: 'UNDO' }),
    redo: () => dispatch({ type: 'REDO' })
  };

  return {
    state,
    actions
  };
}