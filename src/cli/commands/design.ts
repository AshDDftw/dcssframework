import { spawn } from 'child_process';
import chokidar from 'chokidar';
import path from 'path';
import fs from 'fs/promises';
import { CSSGenerator } from '../../css/generator.js';
import { updateComponent } from '../../codegen/parser.js';

export async function startDesignMode(page: string, options: { port: string }) {
  const cwd = process.cwd();
  
  console.log('🎨 Starting VisualNext design mode...');

  // Load config
  const configPath = path.join(cwd, 'visualnext.config.js');
  let config;
  
  try {
    config = require(configPath);
  } catch (error) {
    console.error('❌ Could not load visualnext.config.js. Run `visualnext init` first.');
    process.exit(1);
  }

  // Start Next.js dev server
  const nextProcess = spawn('npx', ['next', 'dev', '-p', options.port], {
    cwd,
    stdio: 'inherit',
    shell: true
  });

  // Watch for changes in design mode
  const pagesDir = path.join(cwd, 'pages');
  const watcher = chokidar.watch(path.join(pagesDir, '__design__', '**', '*.tsx'), {
    persistent: true,
    ignoreInitial: true
  });

  const cssGenerator = new CSSGenerator(config);

  watcher.on('change', async (filePath) => {
    console.log(`📝 Detected change in ${filePath}`);
    
    try {
      // Read the file
      const sourceCode = await fs.readFile(filePath, 'utf-8');
      
      // Generate CSS
      const css = cssGenerator.generateCSS();
      const cssPath = path.join(cwd, 'styles', 'visualnext.css');
      await fs.mkdir(path.dirname(cssPath), { recursive: true });
      await fs.writeFile(cssPath, css);
      
      console.log('✅ CSS updated');
    } catch (error) {
      console.error('❌ Error processing changes:', error);
    }
  });

  console.log(`✅ Design mode started on http://localhost:${options.port}`);
  console.log('📝 Watching for changes...');

  // Handle cleanup
  process.on('SIGINT', () => {
    console.log('\n🛑 Stopping design mode...');
    watcher.close();
    nextProcess.kill();
    process.exit(0);
  });
}