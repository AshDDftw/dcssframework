// Core data model for VisualNext framework

export interface VisualElement {
  id: string;
  type: 'container' | 'text' | 'button' | 'image' | 'form' | 'custom';
  tag: string; // div, section, p, button, img, etc.
  children: VisualElement[];
  props: Record<string, any>;
  styles: StyleProps;
  className: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface StyleProps {
  // Layout
  display?: 'block' | 'flex' | 'grid' | 'inline' | 'inline-block';
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  
  // Spacing
  margin?: string | number;
  padding?: string | number;
  gap?: string | number;
  
  // Size
  width?: string | number;
  height?: string | number;
  
  // Typography
  fontSize?: string | number;
  fontWeight?: string | number;
  color?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  
  // Background & Border
  backgroundColor?: string;
  borderRadius?: string | number;
  border?: string;
  
  // Responsive variants
  responsive?: {
    sm?: Partial<StyleProps>;
    md?: Partial<StyleProps>;
    lg?: Partial<StyleProps>;
    xl?: Partial<StyleProps>;
  };
}

export interface ComponentTree {
  root: VisualElement;
  selectedId: string | null;
  hoveredId: string | null;
}

export interface FrameworkConfig {
  theme: {
    colors: Record<string, string>;
    spacing: Record<string, string>;
    typography: Record<string, any>;
    breakpoints: Record<string, string>;
  };
  cssOutput: 'utility' | 'semantic' | 'hybrid';
  prefix: string;
}

export interface EditorState {
  mode: 'design' | 'code';
  componentTree: ComponentTree;
  history: ComponentTree[];
  historyIndex: number;
  config: FrameworkConfig;
}

export interface CodegenResult {
  jsx: string;
  css: string;
  imports: string[];
}