const escape = value => String(value || '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
function safeImage(value) {
  if (typeof value !== 'string') return '';
  if (/^https?:\/\//i.test(value) || /^(?:\/?assets\/|\/uploads\/)/.test(value)) return escape(value);
  return '';
}
function validate(content) {
  for (const [key, prefix] of [['projectArticles', 'project-'], ['newsArticles', 'news-']]) {
    if (content[key] === undefined) continue;
    if (!Array.isArray(content[key])) throw new Error('Invalid article collection.');
    const ids = new Set();
    for (const article of content[key]) {
      if (!article || typeof article.id !== 'string' || !article.id.startsWith(prefix) || !/^[a-z0-9-]+$/.test(article.id) || ids.has(article.id)) throw new Error('Invalid or duplicate article identifier.');
      ids.add(article.id);
      if (typeof article.title !== 'string' || !article.title.trim()) throw new Error('Every article needs a title.');
      if (!Array.isArray(article.sections) || article.sections.some(section => !section || ['paragraphs','bullets'].some(key => section[key] !== undefined && (!Array.isArray(section[key]) || section[key].some(text => typeof text !== 'string'))))) throw new Error('Invalid article body.');
      for (const key of ['heroImage']) if (article[key] && !safeImage(article[key])) throw new Error('Use a local image path or an HTTP image URL.');
      for (const section of article.sections) if (section.image && !safeImage(section.image)) throw new Error('Use a local image path or an HTTP image URL.');
    }
  }
}
function cards(articles) {
  return articles.map(article => `<a class="project-card" href="article.html?id=${encodeURIComponent(article.id)}">${safeImage(article.heroImage) ? `<div><img src="${safeImage(article.heroImage)}" alt="${escape(article.cardTitle || article.title)}" loading="lazy"></div>` : ''}<span>${escape(article.date)}${article.date && article.eyebrow ? ' · ' : ''}${escape(article.eyebrow)}</span><h3>${escape(article.cardTitle || article.title)} <b>↗</b></h3>${article.summary ? `<p>${escape(article.summary)}</p>` : ''}</a>`).join('');
}
module.exports = {validate, cards};
