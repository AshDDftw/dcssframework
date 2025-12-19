import React, { createContext, useReducer, ReactNode } from 'react';
import { EditorState, ComponentTree, FrameworkConfig } from '../types';

const initialConfig: FrameworkConfig = {
  theme: {
    colors: {
      primary: '#3b82f6',
      secondary: '#64748b',
      success: '#10b981',
      danger: '#ef4444',
      white: '#ffffff',
      black: '#000000'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    typography: {
      fontFamily: 'Inter, sans-serif',
      fontSize: {
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem'
      }
    },
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px'
    }
  },
  cssOutput: 'utility',
  prefix: 'vn-'
};

const initialState: EditorState = {
  mode: 'design',
  componentTree: {
    root: {
      id: 'root',
      type: 'container',
      tag: 'div',
      children: [],
      props: {},
      styles: {},
      className: '',
      position: { x: 0, y: 0 },
      size: { width: 0, height: 0 }
    },
    selectedId: null,
    hoveredId: null
  },
  history: [],
  historyIndex: -1,
  config: initialConfig
};

type EditorAction = 
  | { type: 'SET_MODE'; payload: 'design' | 'code' }
  | { type: 'UPDATE_TREE'; payload: ComponentTree }
  | { type: 'SELECT_ELEMENT'; payload: string | null }
  | { type: 'HOVER_ELEMENT'; payload: string | null }
  | { type: 'UNDO' }
  | { type: 'REDO' };

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case 'SET_MODE':
      return { ...state, mode: action.payload };
    case 'UPDATE_TREE':
      return {
        ...state,
        componentTree: action.payload,
        history: [...state.history.slice(0, state.historyIndex + 1), action.payload],
        historyIndex: state.historyIndex + 1
      };
    case 'SELECT_ELEMENT':
      return {
        ...state,
        componentTree: { ...state.componentTree, selectedId: action.payload }
      };
    case 'HOVER_ELEMENT':
      return {
        ...state,
        componentTree: { ...state.componentTree, hoveredId: action.payload }
      };
    case 'UNDO':
      if (state.historyIndex > 0) {
        return {
          ...state,
          componentTree: state.history[state.historyIndex - 1],
          historyIndex: state.historyIndex - 1
        };
      }
      return state;
    case 'REDO':
      if (state.historyIndex < state.history.length - 1) {
        return {
          ...state,
          componentTree: state.history[state.historyIndex + 1],
          historyIndex: state.historyIndex + 1
        };
      }
      return state;
    default:
      return state;
  }
}

export const VisualNextContext = createContext<{
  state: EditorState;
  dispatch: React.Dispatch<EditorAction>;
} | null>(null);

export function VisualNextProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  return (
    <VisualNextContext.Provider value={{ state, dispatch }}>
      {children}
    </VisualNextContext.Provider>
  );
}