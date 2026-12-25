import { getCollection } from 'astro:content';
import { readFile, readdir } from 'node:fs/promises';
import { basename, extname, posix } from 'node:path';
import { decodeHTML } from 'entities';

const groups = [
  ['python', 'Python', '01 / PROGRAMMING', '程式設計與資料應用'],
  ['ai', 'AI & Automation', '02 / TECHNOLOGY', '人工智慧與自動化'],
  ['resolve', 'DaVinci Resolve', '03 / CREATIVE', '影音剪輯與影像創作'],
  ['video_editing', 'Video Editing', '04 / EDITING', '影片剪輯'],
];

export const encodePath = path => path.split('/').map(encodeURIComponent).join('/');
const byPath = (a, b) => a.toLowerCase() < b.toLowerCase() ? -1 :
  a.toLowerCase() > b.toLowerCase() ? 1 : 0;

async function* slidePaths(dir) {
  for (const file of await readdir(dir, { withFileTypes: true })) {
    if (file.name.startsWith('.')) continue;
    const path = dir + '/' + file.name;
    if (file.isDirectory()) yield* slidePaths(path);
    else if (file.isFile() && dir !== 'slides' && /\.html?$/i.test(path)) yield path;
  }
}

export async function catalog() {
  const courses = new Map(groups.map(([id, title, tag, desc]) =>
    [id, { id, title, tag, desc, items: [] }]));
  function add(id, item) {
    if (!courses.has(id)) courses.set(id, {
      id, title: id, tag: 'COURSE / LEARNING', desc: '講義、筆記與簡報', items: [],
    });
    courses.get(id).items.push(item);
  }

  const notes = await getCollection('notes');
  for (const { id, filePath, data, body } of notes.sort((a,b) => byPath(a.filePath,b.filePath))) {
    const group = id.includes('/') ? id.split('/')[0] : data.category;
    if (!group) continue;
    const title = data.title || body?.match(/^#\s+(.+)$/m)?.[1].trim() || basename(id);
    const cover = data.cover && (/^(https?:\/\/|\/)/i.test(data.cover)
      ? data.cover : encodePath(posix.resolve('/', posix.dirname(filePath), data.cover)));
    add(group, { title, type: data.type, path: filePath, id,
      featured: data.featured, date: data.date?.toISOString().slice(0, 10),
      summary: data.summary, cover,
      url: '/notes/' + encodePath(id) + '.html' });
  }
  const paths = await Array.fromAsync(slidePaths('slides'));
  for (const path of paths.sort(byPath)) {
    const html = await readFile(path, 'utf8');
    const title = decodeHTML(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').trim();
    const group = path.split('/')[1];
    const query = new URLSearchParams({ group, resource: path });
    add(group, { title: title || basename(path, extname(path)), type: '簡報', path,
      url: '/presentation.html?' + query });
  }
  return Array.from(courses.values(), course => ({
    ...course, url: '/courses/' + encodeURIComponent(course.id) + '.html',
  }));
}
