import { visit } from 'unist-util-visit';

// Both the public build and the local reader disable raw HTML in Markdown.
export function safeLinks() {
  return tree => {
    visit(tree, 'element', node => {
      const attr = node.tagName === 'a' ? 'href' : node.tagName === 'img' ? 'src' : null;
      if (!attr || !node.properties[attr]) return;
      try {
        const { protocol } = new URL(node.properties[attr], 'https://example.org/');
        if (!['http:', 'https:'].includes(protocol)) delete node.properties[attr];
      } catch {
        delete node.properties[attr];
      }
    });
  };
}
