import * as babel from '@babel/core';
import * as parser from '@babel/parser';
import traverse from '@babel/traverse';
import generate from '@babel/generator';
import * as t from '@babel/types';
import { VisualElement, CodegenResult } from '../types';
import { CSSGenerator } from '../css/generator';

export class ComponentParser {
  private ast: t.File | null = null;
  private cssGenerator: CSSGenerator;

  constructor(cssGenerator: CSSGenerator) {
    this.cssGenerator = cssGenerator;
  }

  parseComponent(sourceCode: string): t.File {
    this.ast = parser.parse(sourceCode, {
      sourceType: 'module',
      plugins: ['jsx', 'typescript']
    });
    return this.ast;
  }

  updateComponent(sourceCode: string, componentTree: VisualElement): CodegenResult {
    const ast = this.parseComponent(sourceCode);
    let updatedAst = ast;
    const imports = new Set<string>();

    // Find the main component function/export
    traverse(ast, {
      ExportDefaultDeclaration: (path) => {
        if (t.isFunctionDeclaration(path.node.declaration) || 
            t.isArrowFunctionExpression(path.node.declaration)) {
          this.updateComponentBody(path, componentTree, imports);
        }
      },
      FunctionDeclaration: (path) => {
        if (this.isMainComponent(path.node)) {
          this.updateComponentBody(path, componentTree, imports);
        }
      }
    });

    const result = generate(updatedAst, {
      retainLines: true,
      compact: false
    });

    return {
      jsx: result.code,
      css: this.cssGenerator.generateCSS(),
      imports: Array.from(imports)
    };
  }

  private updateComponentBody(
    path: any, 
    componentTree: VisualElement, 
    imports: Set<string>
  ): void {
    // Find the return statement and replace JSX
    const returnStatement = this.findReturnStatement(path);
    if (returnStatement) {
      const newJSX = this.generateJSXFromTree(componentTree, imports);
      returnStatement.argument = newJSX;
    }
  }

  private findReturnStatement(path: any): t.ReturnStatement | null {
    let returnStmt: t.ReturnStatement | null = null;
    
    path.traverse({
      ReturnStatement: (returnPath: any) => {
        if (!returnStmt && t.isJSXElement(returnPath.node.argument)) {
          returnStmt = returnPath.node;
        }
      }
    });

    return returnStmt;
  }

  private generateJSXFromTree(element: VisualElement, imports: Set<string>): t.JSXElement {
    const className = this.cssGenerator.generateClassName(element.styles);
    
    const attributes: t.JSXAttribute[] = [];
    
    // Add className if present
    if (className) {
      attributes.push(
        t.jsxAttribute(
          t.jsxIdentifier('className'),
          t.stringLiteral(className)
        )
      );
    }

    // Add other props
    Object.entries(element.props).forEach(([key, value]) => {
      if (typeof value === 'string') {
        attributes.push(
          t.jsxAttribute(
            t.jsxIdentifier(key),
            t.stringLiteral(value)
          )
        );
      } else if (typeof value === 'boolean') {
        attributes.push(
          t.jsxAttribute(
            t.jsxIdentifier(key),
            value ? null : t.jsxExpressionContainer(t.booleanLiteral(false))
          )
        );
      }
    });

    // Generate children
    const children: (t.JSXElement | t.JSXText)[] = [];
    
    element.children.forEach(child => {
      if (child.type === 'text' && child.props.content) {
        children.push(t.jsxText(child.props.content));
      } else {
        children.push(this.generateJSXFromTree(child, imports));
      }
    });

    return t.jsxElement(
      t.jsxOpeningElement(
        t.jsxIdentifier(element.tag),
        attributes,
        children.length === 0
      ),
      children.length === 0 ? null : t.jsxClosingElement(t.jsxIdentifier(element.tag)),
      children,
      children.length === 0
    );
  }

  private isMainComponent(node: t.FunctionDeclaration): boolean {
    // Simple heuristic: assume the main component is the one that returns JSX
    // In a real implementation, this would be more sophisticated
    return node.id?.name?.match(/^[A-Z]/) !== null;
  }

  extractComponentTree(sourceCode: string): VisualElement | null {
    const ast = this.parseComponent(sourceCode);
    let componentTree: VisualElement | null = null;

    traverse(ast, {
      ReturnStatement: (path) => {
        if (t.isJSXElement(path.node.argument)) {
          componentTree = this.jsxToVisualElement(path.node.argument);
        }
      }
    });

    return componentTree;
  }

  private jsxToVisualElement(jsxElement: t.JSXElement): VisualElement {
    const tagName = t.isJSXIdentifier(jsxElement.openingElement.name) 
      ? jsxElement.openingElement.name.name 
      : 'div';

    const element: VisualElement = {
      id: this.generateId(),
      type: this.getElementType(tagName),
      tag: tagName,
      children: [],
      props: {},
      styles: {},
      className: '',
      position: { x: 0, y: 0 },
      size: { width: 0, height: 0 }
    };

    // Extract props
    jsxElement.openingElement.attributes.forEach(attr => {
      if (t.isJSXAttribute(attr) && t.isJSXIdentifier(attr.name)) {
        const key = attr.name.name;
        if (attr.value) {
          if (t.isStringLiteral(attr.value)) {
            element.props[key] = attr.value.value;
            if (key === 'className') {
              element.className = attr.value.value;
            }
          }
        }
      }
    });

    // Extract children
    jsxElement.children.forEach(child => {
      if (t.isJSXElement(child)) {
        element.children.push(this.jsxToVisualElement(child));
      } else if (t.isJSXText(child) && child.value.trim()) {
        element.children.push({
          id: this.generateId(),
          type: 'text',
          tag: 'span',
          children: [],
          props: { content: child.value.trim() },
          styles: {},
          className: '',
          position: { x: 0, y: 0 },
          size: { width: 0, height: 0 }
        });
      }
    });

    return element;
  }

  private getElementType(tagName: string): VisualElement['type'] {
    const typeMap: Record<string, VisualElement['type']> = {
      'div': 'container',
      'section': 'container',
      'article': 'container',
      'p': 'text',
      'h1': 'text',
      'h2': 'text',
      'h3': 'text',
      'h4': 'text',
      'h5': 'text',
      'h6': 'text',
      'span': 'text',
      'button': 'button',
      'img': 'image',
      'form': 'form',
      'input': 'form',
      'textarea': 'form'
    };

    return typeMap[tagName] || 'custom';
  }

  private generateId(): string {
    return `el_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export function parseComponent(sourceCode: string, cssGenerator: CSSGenerator): VisualElement | null {
  const parser = new ComponentParser(cssGenerator);
  return parser.extractComponentTree(sourceCode);
}

export function updateComponent(
  sourceCode: string, 
  componentTree: VisualElement, 
  cssGenerator: CSSGenerator
): CodegenResult {
  const parser = new ComponentParser(cssGenerator);
  return parser.updateComponent(sourceCode, componentTree);
}