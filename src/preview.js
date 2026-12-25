import { unified } from 'unified';
import parse from 'remark-parse';
import gfm from 'remark-gfm';
import toHtml from 'remark-rehype';
import stringify from 'rehype-stringify';
import { safeLinks } from './markdown.js';
import hljs from 'highlight.js/lib/common';
import 'highlight.js/styles/atom-one-light.css';

const parser = unified().use(parse).use(gfm).use(toHtml, { allowDangerousHtml: false })
  .use(safeLinks).use(stringify);

export function preview(note, text) {
  note.innerHTML = String(parser.processSync(text));
  for (const code of note.querySelectorAll('pre code')) hljs.highlightElement(code);
}
