(function () {
  function text(parent, tag, value) {
    var node = document.createElement(tag);
    node.textContent = value || '';
    parent.appendChild(node);
    return node;
  }
  window.renderArticleCards = function (container, articles) {
    container.replaceChildren();
    articles.forEach(function (article) {
      var card = document.createElement('a');
      card.className = 'project-card';
      card.href = 'article.html?id=' + encodeURIComponent(article.id);
      if (article.heroImage) {
        try {
          var url = new URL(article.heroImage, window.location.href);
          if (/^https?:$/.test(url.protocol)) {
            var frame = document.createElement('div');
            var image = document.createElement('img');
            image.src = url.href;
            image.alt = article.cardTitle || article.title || '';
            image.loading = 'lazy';
            frame.appendChild(image);
            card.appendChild(frame);
          }
        } catch (error) {}
      }
      text(card, 'span', [article.pinned === true ? 'Featured' : '', article.date, article.eyebrow].filter(Boolean).join(' · '));
      var title = text(card, 'h3', article.cardTitle || article.title);
      text(title, 'b', '↗');
      if (article.summary) text(card, 'p', article.summary);
      container.appendChild(card);
    });
  };
})();
