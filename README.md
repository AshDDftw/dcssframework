# VisualNext

A developer-first visual CSS framework with drag-and-drop page builder for Next.js. Build React components visually while maintaining clean, readable code.

## 🚀 Features

- **Visual Editor**: Drag-and-drop interface for building React components
- **Code-First**: Real JSX/TSX files as source of truth (no JSON layouts)
- **AST-Safe Updates**: Preserves your custom logic, hooks, and event handlers
- **Utility-First CSS**: Tailwind-like utility classes with full customization
- **TypeScript Support**: Full type safety and IntelliSense
- **Next.js Integration**: Seamless integration with Next.js projects
- **Responsive Design**: Built-in breakpoint system
- **Theme System**: Customizable colors, spacing, and typography

## 📦 Installation

```bash
npm install visualnext
# or
yarn add visualnext
```

## 🎯 Quick Start

### 1. Initialize in your Next.js project

```bash
npx visualnext init
```

### 2. Start design mode

```bash
npm run design
```

### 3. Open the visual editor

Navigate to `http://localhost:3001/__design__/your-page-name`

### 4. Design visually

- Drag components from the palette
- Customize styles in the inspector
- See changes reflected in your actual code files

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Visual Editor │    │  CSS Framework  │    │ Code Generator  │
│   (React App)   │◄──►│   (Node.js)     │◄──►│   (AST-based)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 ▼
                    ┌─────────────────┐
                    │  Next.js Pages  │
                    │   (TSX/JSX)     │
                    └─────────────────┘
```

## 🎨 Visual Editor Components

### Canvas
- DOM-based rendering (not `<canvas>`)
- Drag-and-drop from component palette
- Visual selection and hover states
- Responsive preview modes

### Component Palette
- Pre-built components (containers, text, buttons, forms, images)
- Custom component support
- Drag-to-canvas functionality

### Inspector Panel
- Style properties (layout, spacing, typography, colors)
- Content editing
- Responsive variants
- Real-time preview

## 🔧 Configuration

Create `visualnext.config.js` in your project root:

```javascript
/** @type {import('visualnext').FrameworkConfig} */
module.exports = {
  theme: {
    colors: {
      primary: '#3b82f6',
      secondary: '#64748b',
      success: '#10b981',
      danger: '#ef4444'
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
  cssOutput: 'utility', // 'utility' | 'semantic' | 'hybrid'
  prefix: 'vn-'
};
```

## 📝 Example Workflow

1. **Create a Next.js page normally:**

```tsx
// pages/landing.tsx
export default function Landing() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <h1>Welcome</h1>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </div>
  );
}
```

2. **Open design mode:**
```bash
npm run design
```

3. **Navigate to:** `http://localhost:3001/__design__/landing`

4. **Design visually:**
- Drag new components
- Style existing elements
- Adjust layout and spacing

5. **Generated code:**
```tsx
// pages/landing.tsx (automatically updated)
export default function Landing() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="vn-flex vn-flex-col vn-p-lg vn-bg-primary">
      <h1 className="vn-text-xl vn-font-bold vn-text-white vn-mb-md">
        Welcome
      </h1>
      <button 
        onClick={() => setCount(count + 1)}
        className="vn-bg-secondary vn-text-white vn-p-sm vn-rounded-md"
      >
        Count: {count}
      </button>
    </div>
  );
}
```

## 🛠️ CLI Commands

```bash
# Initialize VisualNext
visualnext init [--force]

# Start design mode
visualnext design [page] [--port 3001]

# Build CSS and generate types
visualnext build [--watch]
```

## 🎯 Core Principles

1. **Developer-First**: Real code files, not JSON configurations
2. **AST-Safe**: Preserves your custom logic and event handlers
3. **Type-Safe**: Full TypeScript support with generated definitions
4. **Framework-Agnostic Core**: React adapter first, others possible
5. **Git-Friendly**: Clean diffs, readable generated code

## 🔮 Roadmap

- [ ] Undo/Redo system
- [ ] Component library support
- [ ] Figma import/export
- [ ] Live collaboration
- [ ] AI layout suggestions
- [ ] Vue.js adapter
- [ ] Svelte adapter

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

Contributions welcome! Please read our contributing guidelines and submit pull requests.

---

Built with ❤️ for developers who want visual tools without sacrificing code quality.