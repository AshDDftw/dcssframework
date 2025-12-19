# Testing VisualNext Framework

## Quick Test Setup

### 1. Build the Framework
```bash
cd dcssframework
npm install
npm run build
```

### 2. Create Test Next.js Project
```bash
npx create-next-app@latest test-visualnext --typescript
cd test-visualnext
npm install ../dcssframework
```

### 3. Initialize VisualNext
```bash
npx visualnext init
```

### 4. Test the Visual Editor
```bash
npm run design
# Open: http://localhost:3001/__design__/landing
```

## Manual Testing Steps

1. **Drag Components**: Drag button from palette to canvas
2. **Style Elements**: Select element, change colors/spacing in inspector
3. **Check Code**: Verify JSX updates in `pages/landing.tsx`
4. **Test Logic**: Ensure form submission still works
5. **CSS Output**: Check generated `styles/visualnext.css`