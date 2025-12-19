import fs from 'fs/promises';
import path from 'path';
import chokidar from 'chokidar';
import { CSSGenerator } from '../../css/generator.js';

export async function buildProject(options: { watch?: boolean }) {
  const cwd = process.cwd();
  
  console.log('🔨 Building VisualNext CSS...');

  // Load config
  const configPath = path.join(cwd, 'visualnext.config.js');
  let config;
  
  try {
    config = require(configPath);
  } catch (error) {
    console.error('❌ Could not load visualnext.config.js. Run `visualnext init` first.');
    process.exit(1);
  }

  const cssGenerator = new CSSGenerator(config);

  const buildCSS = async () => {
    try {
      const css = cssGenerator.generateCSS();
      const outputPath = path.join(cwd, 'styles', 'visualnext.css');
      
      await fs.mkdir(path.dirname(outputPath), { recursive: true });
      await fs.writeFile(outputPath, css);
      
      console.log(`✅ CSS built successfully: ${outputPath}`);
      
      // Generate TypeScript definitions
      const types = generateTypeDefinitions(config);
      const typesPath = path.join(cwd, 'types', 'visualnext.d.ts');
      
      await fs.mkdir(path.dirname(typesPath), { recursive: true });
      await fs.writeFile(typesPath, types);
      
      console.log(`✅ Type definitions generated: ${typesPath}`);
      
    } catch (error) {
      console.error('❌ Build failed:', error);
      if (!options.watch) {
        process.exit(1);
      }
    }
  };

  await buildCSS();

  if (options.watch) {
    console.log('👀 Watching for changes...');
    
    const watcher = chokidar.watch([
      path.join(cwd, 'visualnext.config.js'),
      path.join(cwd, 'pages', '**', '*.tsx'),
      path.join(cwd, 'pages', '**', '*.jsx')
    ], {
      persistent: true,
      ignoreInitial: true
    });

    watcher.on('change', async (filePath) => {
      console.log(`📝 Detected change in ${filePath}`);
      await buildCSS();
    });

    // Handle cleanup
    process.on('SIGINT', () => {
      console.log('\n🛑 Stopping watch mode...');
      watcher.close();
      process.exit(0);
    });
  }
}

function generateTypeDefinitions(config: any): string {
  const colorKeys = Object.keys(config.theme.colors).map(key => `'${key}'`).join(' | ');
  const spacingKeys = Object.keys(config.theme.spacing).map(key => `'${key}'`).join(' | ');
  
  return `// Auto-generated VisualNext type definitions
export type ThemeColor = ${colorKeys};
export type ThemeSpacing = ${spacingKeys};

export interface VisualNextClasses {
  // Display utilities
  block: string;
  flex: string;
  grid: string;
  inline: string;
  'inline-block': string;
  
  // Color utilities
  ${Object.keys(config.theme.colors).map(key => `'text-${key}': string;`).join('\n  ')}
  ${Object.keys(config.theme.colors).map(key => `'bg-${key}': string;`).join('\n  ')}
  
  // Spacing utilities
  ${Object.keys(config.theme.spacing).map(key => `'m-${key}': string;`).join('\n  ')}
  ${Object.keys(config.theme.spacing).map(key => `'p-${key}': string;`).join('\n  ')}
}

declare module 'visualnext' {
  export const classes: VisualNextClasses;
}`;
}