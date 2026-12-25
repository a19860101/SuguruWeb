import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { decodeHTML } from 'entities';
import { videoLibrary } from './videos-data.js';

const read = path => readFileSync('dist/' + path, 'utf8');
const courses = JSON.parse(decodeHTML(read('search.html').match(/data-courses="([^"]+)"/)[1]));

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
