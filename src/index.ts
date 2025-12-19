// Main exports for the VisualNext framework
export { VisualNextProvider } from './core/provider';
export { useVisualNext } from './core/hooks';
export { generateCSS } from './css/generator';
export { parseComponent, updateComponent } from './codegen/parser';
export type { 
  VisualElement, 
  StyleProps, 
  FrameworkConfig,
  ComponentTree 
} from './types';