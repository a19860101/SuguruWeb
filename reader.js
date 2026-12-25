const note = document.querySelector('#note');
const toc = document.querySelector('#toc');
const status = document.querySelector('#reader-status');
const download = document.querySelector('#download-note');
let localUrl;

function enhance() {
  for (const code of note.querySelectorAll('pre code')) {
    const button = document.createElement('button');
    button.className = 'copy-code';
    button.textContent = '複製';
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = '已複製';
      } catch { button.textContent = '請手動選取複製'; }
    };
    code.parentElement.prepend(button);
  }
}
enhance();
document.querySelector('#print-note').onclick = () => window.print();

// Published lessons are already HTML. Only local previews need a browser parser.
document.querySelector('#local-note').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  const text = await file.text();
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const body = text.slice(front?.[0].length ?? 0);
  const title = front?.[1].match(/^title:\s*(.+)$/m)?.[1] || body.match(/^#\s+(.+)$/m)?.[1] || file.name;
  document.querySelector('#reader-title').textContent = title;
  document.title = title + ' — Suguru.';
  if (localUrl) URL.revokeObjectURL(localUrl);
  localUrl = URL.createObjectURL(file);
  download.href = localUrl;
  download.download = file.name;
  download.hidden = false;
  toc.replaceChildren();
  const pre = document.createElement('pre');
  pre.textContent = body;
  note.replaceChildren(pre);
  status.textContent = '本機預覽 · ' + file.name;
  try {
    const { preview } = await import('./src/preview.js');
    if (file !== event.target.files[0]) return;
    preview(note, body);
    note.querySelectorAll('h1,h2,h3,h4').forEach((h, i) => {
      if (i === 0 && h.tagName === 'H1') return;
      h.id = 'heading-' + i;
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      a.className = 'toc-' + h.tagName.toLowerCase();
      toc.append(a);
    });
    enhance();
  } catch {

    status.textContent = '無法載入預覽元件，顯示 Markdown 原文。';
  }
};
