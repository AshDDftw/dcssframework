import { StyleProps, FrameworkConfig } from '../types';

export class CSSGenerator {
  private config: FrameworkConfig;
  private generatedClasses = new Set<string>();

  constructor(config: FrameworkConfig) {
    this.config = config;
  }

  generateClassName(styles: StyleProps): string {
    const classNames: string[] = [];
    
    // Layout classes
    if (styles.display) {
      classNames.push(`${this.config.prefix}${styles.display}`);
    }
    
    if (styles.flexDirection) {
      classNames.push(`${this.config.prefix}flex-${styles.flexDirection.replace('-', '')}`);
    }
    
    if (styles.justifyContent) {
      const shorthand = this.getJustifyContentShorthand(styles.justifyContent);
      classNames.push(`${this.config.prefix}justify-${shorthand}`);
    }
    
    if (styles.alignItems) {
      const shorthand = this.getAlignItemsShorthand(styles.alignItems);
      classNames.push(`${this.config.prefix}items-${shorthand}`);
    }

    // Spacing classes
    if (styles.margin) {
      classNames.push(`${this.config.prefix}m-${this.getSpacingValue(styles.margin)}`);
    }
    
    if (styles.padding) {
      classNames.push(`${this.config.prefix}p-${this.getSpacingValue(styles.padding)}`);
    }
    
    if (styles.gap) {
      classNames.push(`${this.config.prefix}gap-${this.getSpacingValue(styles.gap)}`);
    }

    // Typography classes
    if (styles.fontSize) {
      classNames.push(`${this.config.prefix}text-${this.getFontSizeValue(styles.fontSize)}`);
    }
    
    if (styles.fontWeight) {
      classNames.push(`${this.config.prefix}font-${styles.fontWeight}`);
    }
    
    if (styles.color) {
      classNames.push(`${this.config.prefix}text-${this.getColorValue(styles.color)}`);
    }
    
    if (styles.textAlign) {
      classNames.push(`${this.config.prefix}text-${styles.textAlign}`);
    }

    // Background & Border classes
    if (styles.backgroundColor) {
      classNames.push(`${this.config.prefix}bg-${this.getColorValue(styles.backgroundColor)}`);
    }
    
    if (styles.borderRadius) {
      classNames.push(`${this.config.prefix}rounded-${this.getSpacingValue(styles.borderRadius)}`);
    }

    return classNames.join(' ');
  }

  generateCSS(): string {
    const css: string[] = [];
    
    // Base styles
    css.push(`
/* VisualNext Framework Base Styles */
*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: ${this.config.theme.typography.fontFamily};
}
`);

    // Utility classes
    css.push(this.generateUtilityClasses());
    
    // Responsive variants
    css.push(this.generateResponsiveClasses());

    return css.join('\n');
  }

  private generateUtilityClasses(): string {
    const css: string[] = [];

    // Display utilities
    const displays = ['block', 'flex', 'grid', 'inline', 'inline-block', 'none'];
    displays.forEach(display => {
      css.push(`.${this.config.prefix}${display} { display: ${display}; }`);
    });

    // Flex utilities
    css.push(`
.${this.config.prefix}flex-row { flex-direction: row; }
.${this.config.prefix}flex-col { flex-direction: column; }
.${this.config.prefix}flex-rowreverse { flex-direction: row-reverse; }
.${this.config.prefix}flex-colreverse { flex-direction: column-reverse; }

.${this.config.prefix}justify-start { justify-content: flex-start; }
.${this.config.prefix}justify-center { justify-content: center; }
.${this.config.prefix}justify-end { justify-content: flex-end; }
.${this.config.prefix}justify-between { justify-content: space-between; }
.${this.config.prefix}justify-around { justify-content: space-around; }

.${this.config.prefix}items-start { align-items: flex-start; }
.${this.config.prefix}items-center { align-items: center; }
.${this.config.prefix}items-end { align-items: flex-end; }
.${this.config.prefix}items-stretch { align-items: stretch; }
`);

    // Spacing utilities
    Object.entries(this.config.theme.spacing).forEach(([key, value]) => {
      css.push(`
.${this.config.prefix}m-${key} { margin: ${value}; }
.${this.config.prefix}p-${key} { padding: ${value}; }
.${this.config.prefix}gap-${key} { gap: ${value}; }
`);
    });

    // Color utilities
    Object.entries(this.config.theme.colors).forEach(([key, value]) => {
      css.push(`
.${this.config.prefix}text-${key} { color: ${value}; }
.${this.config.prefix}bg-${key} { background-color: ${value}; }
`);
    });

    return css.join('\n');
  }

  private generateResponsiveClasses(): string {
    const css: string[] = [];
    
    Object.entries(this.config.theme.breakpoints).forEach(([breakpoint, size]) => {
      css.push(`@media (min-width: ${size}) {`);
      // Add responsive variants here
      css.push(`}`);
    });

    return css.join('\n');
  }

  private getJustifyContentShorthand(value: string): string {
    const map: Record<string, string> = {
      'flex-start': 'start',
      'flex-end': 'end',
      'center': 'center',
      'space-between': 'between',
      'space-around': 'around'
    };
    return map[value] || value;
  }

  private getAlignItemsShorthand(value: string): string {
    const map: Record<string, string> = {
      'flex-start': 'start',
      'flex-end': 'end',
      'center': 'center',
      'stretch': 'stretch'
    };
    return map[value] || value;
  }

  private getSpacingValue(value: string | number): string {
    if (typeof value === 'number') {
      return `${value}px`;
    }
    
    // Check if it's a theme spacing key
    const spacingKeys = Object.keys(this.config.theme.spacing);
    for (const key of spacingKeys) {
      if (this.config.theme.spacing[key] === value) {
        return key;
      }
    }
    
    return value.replace(/[^a-zA-Z0-9]/g, '');
  }

  private getFontSizeValue(value: string | number): string {
    if (typeof value === 'number') {
      return `${value}px`;
    }
    return value.replace(/[^a-zA-Z0-9]/g, '');
  }

  private getColorValue(value: string): string {
    // Check if it's a theme color
    const colorKeys = Object.keys(this.config.theme.colors);
    for (const key of colorKeys) {
      if (this.config.theme.colors[key] === value) {
        return key;
      }
    }
    
    return value.replace('#', '').toLowerCase();
  }
}

export function generateCSS(config: FrameworkConfig): string {
  const generator = new CSSGenerator(config);
  return generator.generateCSS();
}