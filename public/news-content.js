(function () {
  'use strict';
  fetch('/api/content', {cache: 'no-store'})
    .then(function (response) { if (!response.ok) throw new Error('Unavailable'); return response.json(); })
    .then(function (content) {
      var project = document.getElementById('projects');
      if (project && Array.isArray(content.projectArticles)) {
        window.renderArticleCards(project.querySelector('.project-grid'), window.ArticleDisplay.featured(content.projectArticles));
      }
      var root = document.getElementById('news');
      if (!root) return;
      var news = content.news || {};
      if (typeof news.title === 'string') root.querySelector('h2').textContent = news.title;
      if (typeof news.description === 'string') root.querySelector('.section-head > p').textContent = news.description;
      if (!Array.isArray(content.newsArticles)) return;
      var list = root.querySelector('.news-list');
      list.replaceChildren();
      if (!content.newsArticles.length) {
        var empty = document.createElement('p');
        empty.textContent = 'News updates will appear here when published.';
        list.appendChild(empty);
        return;
      }
      var grid = document.createElement('div');
      grid.className = 'project-grid';
      window.renderArticleCards(grid, window.ArticleDisplay.featured(content.newsArticles));
      list.appendChild(grid);
    })
    .catch(function () {
      // Preserve the server-rendered cards when the service is unavailable.
    });
})();