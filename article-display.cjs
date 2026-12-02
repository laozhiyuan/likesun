(function (root) {
  function ordered(articles) {
    return (articles || []).map(function (article, index) { return {article: article, index: index}; })
      .sort(function (a, b) {
        var pinned = Number(b.article.pinned === true) - Number(a.article.pinned === true);
        if (pinned) return pinned;
        var first = Date.parse(a.article.date || '') || 0;
        var second = Date.parse(b.article.date || '') || 0;
        return second - first || a.index - b.index;
      }).map(function (item) { return item.article; });
  }
  var api = {ordered: ordered, featured: function (articles) { return ordered(articles).slice(0, 4); }};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ArticleDisplay = api;
})(typeof window !== 'undefined' ? window : globalThis);
