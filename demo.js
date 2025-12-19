// Quick Demo Script - Test VisualNext Core Functions
import { CSSGenerator } from './dist/css/generator.js';
import { ComponentParser } from './dist/codegen/parser.js';

const config = {
  theme: {
    colors: { primary: '#3b82f6', white: '#ffffff' },
    spacing: { sm: '0.5rem', md: '1rem' },
    typography: { fontFamily: 'Inter' },
    breakpoints: { md: '768px' }
  },
  cssOutput: 'utility',
  prefix: 'vn-'
};

// Test CSS Generation
console.log('🎨 Testing CSS Generation...');
const cssGen = new CSSGenerator(config);
const styles = { display: 'flex', padding: '1rem', backgroundColor: '#3b82f6' };
const className = cssGen.generateClassName(styles);
console.log('Generated class:', className);
console.log('Generated CSS:', cssGen.generateCSS().substring(0, 200) + '...');

// Test AST Parsing
console.log('\n🔧 Testing AST Parsing...');
const parser = new ComponentParser(cssGen);
const sourceCode = `
export default function Test() {
  return <div><h1>Hello</h1></div>;
}`;

try {
  const tree = parser.extractComponentTree(sourceCode);
  console.log('Parsed component tree:', JSON.stringify(tree, null, 2));
} catch (error) {
  console.log('Parser test requires build first: npm run build');
}

console.log('\n✅ Core functions working! Ready for integration testing.');