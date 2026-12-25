// Keep course order stable for old lesson indices. Sort only the editorial lists.
export function articlesFor(courses) {
  const articles = courses.flatMap(course => course.items
    .filter(item => item.id)
    .map(item => ({ ...item, category: course.title, group: course.id }))
  ).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || a.path.localeCompare(b.path));
  const lead = articles.find(article => article.featured) ?? articles[0];
  const recent = articles.filter(article => article !== lead).slice(0, 3);
  return { articles, lead, recent };
}
