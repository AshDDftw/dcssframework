import fs from 'fs/promises';
import path from 'path';

export async function initProject(options: { force?: boolean }) {
  const cwd = process.cwd();
  
  try {
    // Check if it's a Next.js project
    const packageJsonPath = path.join(cwd, 'package.json');
    const packageJson = JSON.parse(await fs.readFile(packageJsonPath, 'utf-8'));
    
    if (!packageJson.dependencies?.next && !packageJson.devDependencies?.next) {
      console.error('❌ This doesn\'t appear to be a Next.js project');
      process.exit(1);
    }

    // Create VisualNext config
    const configPath = path.join(cwd, 'visualnext.config.js');
    const configExists = await fs.access(configPath).then(() => true).catch(() => false);
    
    if (configExists && !options.force) {
      console.log('⚠️  VisualNext is already initialized. Use --force to overwrite.');
      return;
    }

    const config = `/** @type {import('visualnext').FrameworkConfig} */
module.exports = {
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
};`;

    await fs.writeFile(configPath, config);

    // Create design pages directory
    const designDir = path.join(cwd, 'pages', '__design__');
    await fs.mkdir(designDir, { recursive: true });

    // Create design layout
    const designLayout = `import { VisualNextProvider } from 'visualnext';
import { DesignEditor } from 'visualnext/editor';

export default function DesignLayout({ children }) {
  return (
    <VisualNextProvider>
      <DesignEditor>
        {children}
      </DesignEditor>
    </VisualNextProvider>
  );
}`;

    await fs.writeFile(path.join(designDir, '_layout.tsx'), designLayout);

    // Update package.json scripts
    packageJson.scripts = {
      ...packageJson.scripts,
      'design': 'visualnext design',
      'build:css': 'visualnext build'
    };

    await fs.writeFile(packageJsonPath, JSON.stringify(packageJson, null, 2));

    console.log('✅ VisualNext initialized successfully!');
    console.log('\nNext steps:');
    console.log('1. Run `npm run design` to start design mode');
    console.log('2. Open http://localhost:3001/__design__/[page-name]');
    console.log('3. Start designing your pages visually!');

  } catch (error) {
    console.error('❌ Failed to initialize VisualNext:', error);
    process.exit(1);
  }
}