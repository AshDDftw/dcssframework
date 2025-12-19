#!/usr/bin/env node

import { Command } from 'commander';
import { initProject } from './commands/init.js';
import { startDesignMode } from './commands/design.js';
import { buildProject } from './commands/build.js';

const program = new Command();

program
  .name('visualnext')
  .description('Developer-first visual CSS framework for Next.js')
  .version('0.1.0');

program
  .command('init')
  .description('Initialize VisualNext in a Next.js project')
  .option('-f, --force', 'Overwrite existing configuration')
  .action(initProject);

program
  .command('design [page]')
  .description('Start design mode for a specific page')
  .option('-p, --port <port>', 'Port for design server', '3001')
  .action(startDesignMode);

program
  .command('build')
  .description('Build CSS and generate optimized styles')
  .option('-w, --watch', 'Watch for changes')
  .action(buildProject);

program.parse();