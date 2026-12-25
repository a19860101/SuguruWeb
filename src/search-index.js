import { articlesFor } from './articles.js';

export function buildIndex(courses, videos) {
  const { articles } = articlesFor(courses);
  return [
    ...articles.map(({ title, url }) => ({ title, url, type: '文章' })),
    ...videos.filter(video => video.type === 'video').map(({ title, id }) => ({
      title, type: '教學影片', url: '/videos.html?id=' + encodeURIComponent(id),
    })),
  ];
}

const normalize = s => s.normalize('NFKC').toLowerCase().trim();

export function searchIndex(index, query, type = '全部') {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return index.filter(item => {
    if (type !== '全部' && item.type !== type) return false;
    const title = normalize(item.title);
    return words.every(word => title.includes(word));
  });
}
