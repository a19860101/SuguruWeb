export function buildIndex(courses, videos) {
  const index = [];
  for (const course of courses) {
    const shared = { category: course.title, description: course.desc };
    index.push({ ...shared, title: course.title, type: '課程', url: course.url });
    for (const { title, type, url, summary } of course.items) {
      index.push({ ...shared, title, type, url, summary });
    }
  }
  for (const video of videos) {
    index.push({
      title: video.title,
      type: video.type === 'playlist' ? '播放清單' : '影片',
      category: video.category,
      description: video.label,
      url: '/videos.html?id=' + encodeURIComponent(video.id),
    });
  }
  return index;
}

const normalize = s => s.normalize('NFKC').toLowerCase().trim();

export function searchIndex(index, query, type = '全部') {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return index.filter(x => {
    if (type !== '全部' && x.type !== type) return false;
    const text = normalize([x.title, x.category, x.description, x.summary, x.type].join(' '));
    return words.every(word => text.includes(word));
  }).map(x => ({
    x, score: words.reduce((n, word) => n + (normalize(x.title).includes(word) ? 3 : 0)
      + (normalize(x.category).includes(word) ? 1 : 0), 0),
  })).sort((a,b) => b.score - a.score).map(({ x }) => x);
}
