import managedArticles from './managed-articles.cjs';
import articleDisplay from './article-display.cjs';
function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/'/g, "&#39;");
}

function safeJsonForHtml(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

function injectIndex(html, content) {
  const site = content.site || {};
  if (Array.isArray(content.projectArticles)) {
    html = html.replace(/(<section[^>]*id="projects"[\s\S]*?<div class="project-grid">)[\s\S]*?(<\/div>)(?=<div class="section-bottom">|<\/section>)/, (_, start, end) => start + managedArticles.cards(articleDisplay.featured(content.projectArticles)) + end);
  }
  const news = content.news || {};
  html = html.replace(/(<section[^>]*id="news"[\s\S]*?<h2>)[\s\S]*?(<\/h2>(?:<a class="view-more"[\s\S]*?<\/a>)?<\/div><p>)[\s\S]*?(<\/p><\/div><div class="news-list">)[\s\S]*?(<\/div>)(?=<div class="section-bottom">|<\/section>)/,
    (_, start, middle, body, end) => start + escapeHtml(news.title || 'Related news') + middle + escapeHtml(news.description) + body + (content.newsArticles?.length ? '<div class="project-grid">' + managedArticles.cards(articleDisplay.featured(content.newsArticles)) + '</div>' : '<p>News updates will appear here when published.</p>') + end);
  const sectionIds = new Set(['products', 'engineering', 'resources', 'projects', 'team', 'markets', 'faq', 'contact']);
  for (const heading of content.homepageHeadings || []) {
    if (!sectionIds.has(heading.id) || typeof heading.title !== 'string') continue;
    const section = new RegExp('(<section[^>]*id="' + heading.id + '"[^>]*>[\\s\\S]*?<h2>)[\\s\\S]*?(</h2>)');
    html = html.replace(section, (_, start, end) => start + escapeHtml(heading.title).replace(/\r?\n/g, '<br>') + end);
  }
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(site.title)}</title>`);
  html = html.replace(/(<meta\s+id="meta-description"[\s\S]*?content=")[^"]*(")/, `$1${escapeAttribute(site.description)}$2`);
  html = html.replace(/(<meta\s+id="og-title"[\s\S]*?content=")[^"]*(")/, `$1${escapeAttribute(site.ogTitle || site.title)}$2`);
  html = html.replace(/(<meta\s+id="og-description"[\s\S]*?content=")[^"]*(")/, `$1${escapeAttribute(site.ogDescription || site.description)}$2`);
  html = html.replace(/(<meta\s+id="og-image"[\s\S]*?content=")[^"]*(")/, `$1${escapeAttribute(site.ogImage)}$2`);
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${escapeAttribute(site.canonical)}$2`);
  return html.replace(
    /<script src="site-content\.js(?:\?v=[^"]*)?"><\/script>/,
    `<script>window.__SITE_CONTENT__=${safeJsonForHtml(content)};</script>\n    <script src="site-content.js?v=20261027-coextrusion-diagrams"></script>`
  );
}


export {injectIndex,safeJsonForHtml};
