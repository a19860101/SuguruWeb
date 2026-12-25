import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { decodeHTML } from 'entities';
import { videoLibrary } from './videos-data.js';

import { articlesFor } from './src/articles.js';
import { buildIndex, searchIndex } from './src/search-index.js';

const read = path => readFileSync('dist/' + path, 'utf8');
const courses = JSON.parse(decodeHTML(read('course.html').match(/data-courses="([^"]+)"/)[1]));

test('the home page links to each static course, including empty ones', () => {
  const home = read('index.html');
  for (const course of courses) {
    assert.ok(home.includes('href="' + course.url + '"'));
    const page = read(decodeURIComponent(course.url));
    assert.ok(page.includes('id="course-title"'));
    for (const item of course.items) assert.ok(decodeHTML(page).includes(item.url));
  }
  for (const video of videoLibrary.slice(0, 3)) assert.ok(home.includes(video.id));
});

test('every indexed resource has a file and each article has a working download', () => {
  for (const course of courses) for (const item of course.items) {
    assert.deepEqual(readFileSync('dist/' + item.path), readFileSync(item.path));
    if (item.type === '簡報') {
      assert.equal(new URL(item.url, 'https://example.org').searchParams.get('resource'), item.path);
      continue;
    }
    const page = read(decodeURIComponent(item.url));
    assert.ok(page.includes('<article id="note"'));
    assert.equal(decodeURIComponent(page.match(/id="download-note" href="\/([^"]+)"/)[1]), item.path);
    assert.ok(page.includes('href="' + course.url + '"'));
  }
});

test('old entry points still exist and build sources stay out of dist', () => {
  for (const path of ['reader', 'course', 'presentation', 'videos', 'search']) {
    assert.match(read(path + '.html'), /<html lang="zh-Hant">/);
  }
  for (const file of ['src','tools','package.json','netlify.toml','courses.js']) {
    assert.equal(existsSync('dist/' + file), false);
  }
});

test('the feature wins over a newer note and falls back to the newest article', () => {
  const old = { id: 'old', date: '2026-02-10', featured: true };
  const latest = { id: 'new', date: '2026-04-15' };
  const items = [old, latest, { type: '簡報' }];
  const list = () => articlesFor([{ items }]);
  assert.equal(list().lead.id, old.id);
  assert.deepEqual(list().recent.map(item => item.id), [latest.id]);
  old.featured = false;
  assert.equal(list().lead.id, latest.id);
  assert.equal(articlesFor([]).lead, undefined);
});

test('home, archive, navigation and video cards use the real catalog', () => {
  const { articles, lead } = articlesFor(courses);
  const home = read('index.html');
  const archive = read('articles.html');
  if (lead) {
    assert.equal(home.split('href="' + lead.url + '"').length, 2);
  }
  for (const article of articles) assert.ok(archive.includes('href="' + article.url + '"'));
  for (const video of videoLibrary) assert.ok(read('videos.html').includes('data-video="' + video.id + '"'));
  for (const page of ['index', 'articles', 'about', 'videos', 'search', 'reader', 'presentation']) {
    const body = read(page + '.html');
    assert.ok(body.includes('id="find"'));
    for (const link of ['about','articles','videos','search']) assert.ok(body.includes('href="/' + link + '.html"'));
  }
});

test('quick search and the search page share only article and single-video titles', () => {
  const index = buildIndex(courses, videoLibrary);
  for (const page of ['index.html', 'search.html']) {
    const data = read(page).match(/data-index="([^"]+)"/)[1];
    assert.deepEqual(JSON.parse(decodeHTML(data)), index);
  }
  assert.deepEqual(index.map(x => x.title), [
    ...articlesFor(courses).articles.map(x => x.title),
    ...videoLibrary.filter(v => v.type === 'video').map(v => v.title),
  ]);
  for (const item of index) {
    assert.ok(item.url.startsWith('/'));
    assert.ok(searchIndex(index, item.title, item.type).includes(item));
  }
});

test('matches only titles, never categories, descriptions, labels, slides or playlists', () => {
  const index = buildIndex([{
    title: '剪輯課程', desc: '軟體操作', items: [
      { id: 'a', title: '常用快捷鍵', summary: '快速查找', type: '講義', url: '/a' },
      { title: '課堂簡報', type: '簡報', url: '/slides' },
    ],
  }], [
    { id: 'v', type: 'video', title: 'Anim Curves 動畫', category: '特效', label: 'Tutorial' },
    { id: 'p', type: 'playlist', title: '系列播放清單' },
  ]);
  assert.equal(index.length, 2);
  for (const query of ['剪輯課程', '軟體操作', '快速查找', '講義', '文章', '課堂簡報',
    '特效', 'Tutorial', '教學影片', '系列播放清單', '動畫 特效']) {
    assert.deepEqual(searchIndex(index, query), []);
  }
  assert.deepEqual(searchIndex(index, '快捷', '文章'), [index[0]]);
  assert.deepEqual(searchIndex(index, '動畫 ＡＮＩＭ', '教學影片'), [index[1]]);
  assert.deepEqual(searchIndex(index, '動畫', '文章'), []);
  assert.equal(index[1].url, '/videos.html?id=v');
});
