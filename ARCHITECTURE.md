# VisualNext Architecture

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        VisualNext Framework                     │
├─────────────────┬─────────────────┬─────────────────────────────┤
│   Visual Editor │  CSS Framework  │      Code Generator         │
│   (React App)   │   (Node.js)     │      (AST-based)           │
└─────────────────┴─────────────────┴─────────────────────────────┘
         │                 │                       │
         │                 │                       │
         ▼                 ▼                       ▼
┌─────────────────┐ ┌─────────────┐ ┌─────────────────────────────┐
│   Canvas        │ │ Utility CSS │ │    Babel AST Parser         │
│   Inspector     │ │ Generator   │ │    Safe JSX Updates         │
│   Palette       │ │ Theme Sys   │ │    Import Management        │
└─────────────────┘ └─────────────┘ └─────────────────────────────┘
         │                 │                       │
         └─────────────────┼───────────────────────┘
                           ▼
                 ┌─────────────────┐
                 │  Next.js Pages  │
                 │   (TSX/JSX)     │
                 └─────────────────┘
```

## 🧩 Core Components

### 1. Visual Editor (`src/editor/`)

**Purpose**: React-based drag-and-drop interface for visual component building

**Key Files**:
- `canvas.tsx` - Main design canvas with drag-drop support
- `element-renderer.tsx` - Renders visual elements with selection/hover states
- `component-palette.tsx` - Draggable component library
- `inspector-panel.tsx` - Property editor for selected elements

**Data Flow**:
```
User Action → Canvas → State Update → Element Renderer → Visual Feedback
     ↓
Component Tree Update → Code Generator → File Update
```

### 2. CSS Framework (`src/css/`)

**Purpose**: Utility-first CSS generation with theme system

**Key Files**:
- `generator.ts` - Main CSS generation engine

**Features**:
- Utility-first approach (Tailwind-like)
- Theme-based design tokens
- Responsive variants
- Tree-shakeable output
- Custom prefix support

**Generation Strategy**:
```
StyleProps → Class Name Mapping → CSS Utilities → Final CSS Output
```

### 3. Code Generator (`src/codegen/`)

**Purpose**: AST-based safe code modification

**Key Files**:
- `parser.ts` - Babel-based AST parsing and modification

**Safety Guarantees**:
- Preserves user logic (hooks, event handlers, custom functions)
- Maintains import statements
- Safe JSX tree updates
- Stable component structure

**AST Workflow**:
```
Source Code → Parse AST → Find JSX Return → Update Elements → Generate Code
```

### 4. State Management (`src/core/`)

**Purpose**: React Context-based state management

**Key Files**:
- `provider.tsx` - Main context provider
- `hooks.ts` - Custom hooks for state interaction

**State Structure**:
```typescript
EditorState {
  mode: 'design' | 'code'
  componentTree: ComponentTree
  history: ComponentTree[]
  historyIndex: number
  config: FrameworkConfig
}
```

## 🔄 Data Flow

### Visual Edit Workflow

1. **User Interaction**: Drag component from palette
2. **Canvas Handling**: Drop event with position calculation
3. **State Update**: Add element to component tree
4. **Re-render**: Canvas updates with new element
5. **Code Generation**: AST parser updates source file
6. **CSS Generation**: New styles added to CSS output

### Style Edit Workflow

1. **Inspector Change**: User modifies property
2. **State Update**: Element styles updated
3. **Class Generation**: CSS generator creates class names
4. **Visual Update**: Element re-renders with new classes
5. **Code Update**: AST parser updates JSX attributes

## 🎯 Key Technical Decisions

### 1. AST-Based Code Modification

**Why**: Preserves user code integrity
**How**: Babel parser + traverse + generator
**Benefits**: 
- Safe updates
- Preserves formatting
- Maintains custom logic

### 2. Utility-First CSS

**Why**: Predictable, composable, tree-shakeable
**How**: Dynamic class generation based on style props
**Benefits**:
- Small bundle size
- Consistent design system
- Easy customization

### 3. React Context State Management

**Why**: Simple, built-in, sufficient for editor needs
**How**: useReducer + Context API
**Benefits**:
- No external dependencies
- Predictable updates
- Easy debugging

### 4. DOM-Based Canvas (Not `<canvas>`)

**Why**: Real DOM elements for accurate rendering
**How**: Actual React components with design-time enhancements
**Benefits**:
- WYSIWYG accuracy
- CSS compatibility
- Accessibility support

## 🔧 Extension Points

### 1. Custom Components

```typescript
// Register custom component
registerComponent({
  type: 'custom-card',
  component: MyCardComponent,
  props: { title: 'string', content: 'string' },
  defaultStyles: { padding: '1rem' }
});
```

### 2. Custom CSS Generators

```typescript
// Custom CSS output strategy
class SemanticCSSGenerator extends CSSGenerator {
  generateClassName(styles: StyleProps): string {
    // Custom semantic class generation
  }
}
```

### 3. Plugin System

```typescript
// Plugin interface
interface VisualNextPlugin {
  name: string;
  init(context: PluginContext): void;
  components?: ComponentDefinition[];
  generators?: CSSGenerator[];
}
```

## 📊 Performance Considerations

### 1. AST Parsing
- **Challenge**: Parsing large files can be slow
- **Solution**: Incremental parsing, caching AST between edits
- **Optimization**: Only re-parse changed sections

### 2. CSS Generation
- **Challenge**: Generating large CSS files
- **Solution**: Tree-shaking unused classes
- **Optimization**: Incremental CSS updates

### 3. Visual Rendering
- **Challenge**: Large component trees
- **Solution**: Virtual scrolling, lazy rendering
- **Optimization**: Memoized components

## 🚀 Deployment Strategy

### Development Mode
```bash
visualnext design  # Start visual editor
```

### Production Build
```bash
visualnext build  # Generate optimized CSS
next build        # Standard Next.js build
```

### CI/CD Integration
```yaml
- name: Build VisualNext CSS
  run: npm run build:css
- name: Build Next.js
  run: npm run build
```

## 🔮 Future Architecture Enhancements

### 1. Multi-Framework Support
- Vue.js adapter
- Svelte adapter
- Framework-agnostic core

### 2. Advanced Code Generation
- TypeScript inference
- Component prop validation
- Automatic accessibility attributes

### 3. Collaboration Features
- Real-time editing
- Version control integration
- Design system synchronization

### 4. Performance Optimizations
- WebAssembly CSS generation
- Service worker caching
- Streaming updates