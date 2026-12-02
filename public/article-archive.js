(function () {
  var project = new URLSearchParams(window.location.search).get('type') === 'project';
  var title = project ? 'Project cases' : 'Related news';
  document.title = title + ' | Likesun Building';
  document.getElementById('archive-title').textContent = title;
  document.getElementById('archive-description').textContent = project ? 'Explore all project applications and engineering case studies.' : 'Explore all technical insights, material guides and company news.';
  var status = document.getElementById('archive-status');
  var search = document.getElementById('archive-search');
  var articles = [];
  function render() {
    var query = search.value.trim().toLocaleLowerCase();
    var matches = articles.filter(function (article) {
      return !query || [article.title, article.cardTitle, article.summary, article.eyebrow, article.lead].join(' ').toLocaleLowerCase().includes(query);
    });
    status.textContent = matches.length ? matches.length + ' articles' : articles.length ? 'No matching articles. Try another keyword.' : 'No articles published yet.';
    window.renderArticleCards(document.getElementById('archive-grid'), matches);
  }
  search.addEventListener('input', render);
  fetch('/api/content', {cache: 'no-store'})
    .then(function (response) { if (!response.ok) throw new Error('Unavailable'); return response.json(); })
    .then(function (content) { articles = window.ArticleDisplay.ordered(project ? content.projectArticles : content.newsArticles); render(); })
    .catch(function () { status.textContent = 'Unable to load articles. Please refresh to try again.'; });
})();
