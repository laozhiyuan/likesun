var articleManagerViews = {
  project: {selectedId: null, query: ''},
  news: {selectedId: null, query: ''}
};

function articleButton(label, action) {
  var button = document.createElement('button');
  button.type = 'button';
  button.textContent = t(label);
  button.addEventListener('click', action);
  return button;
}

function renderArticleManager(root, kind) {
  var collection = kind === 'project' ? 'projectArticles' : 'newsArticles';
  var items = state[collection] || (state[collection] = []);
  var view = articleManagerViews[kind];
  var policy = document.createElement('p');
  policy.className = 'section-description';
  policy.textContent = t('Homepage shows up to four articles: pinned first, then newest by date. All articles remain available in the full list.');
  root.appendChild(policy);
  if (view.selectedId && !items.some(function (article) { return article.id === view.selectedId; })) view.selectedId = null;
  if (view.selectedId) {
    root.appendChild(articleButton('Back to article list', function () {
      view.selectedId = null;
      renderEditor();
    }));
    var note = document.createElement('p');
    note.textContent = t('Changes are kept while browsing. Click Save changes to publish.');
    note.className = 'section-description';
    root.appendChild(note);
  } else {
    var searchLabel = document.createElement('label');
    var searchText = document.createElement('span');
    searchText.textContent = t('Search articles');
    var search = document.createElement('input');
    search.type = 'search';
    search.placeholder = t('Search title, category or article content');
    search.value = view.query;
    searchLabel.appendChild(searchText);
    searchLabel.appendChild(search);
    root.appendChild(searchLabel);
    var results = document.createElement('div');
    results.className = 'article-list';
    var count = document.createElement('p');
    count.className = 'section-description';
    count.setAttribute('role', 'status');
    function renderList() {
      results.replaceChildren();
      var query = view.query.trim().toLocaleLowerCase();
      var matches = items.filter(function (article) {
        var text = [article.title, article.cardTitle, article.eyebrow, article.date, article.lead, article.summary];
        (article.sections || []).forEach(function (section) {
          text.push(section.title, (section.paragraphs || []).join(' '), (section.bullets || []).join(' '));
        });
        return !query || text.join(' ').toLocaleLowerCase().includes(query);
      });
      count.textContent = t('Articles found') + ': ' + matches.length + ' / ' + items.length;
      if (!matches.length) {
        var empty = document.createElement('p');
        empty.textContent = t(items.length ? 'No matching articles. Try another keyword.' : 'No articles yet. Add an article, then save changes to publish it.');
        results.appendChild(empty);
      }
      matches.forEach(function (article) {
        var row = document.createElement('div');
        row.className = 'article-list-row';
        var title = articleButton(article.title || 'New article', function () {
          view.selectedId = article.id;
          renderEditor();
        });
        title.className = 'article-title-button';
        // Article titles are content, not interface text.
        title.textContent = article.title || t('New article');
        row.appendChild(title);
        var meta = document.createElement('p');
        meta.className = 'section-description';
        meta.textContent = [article.date, article.eyebrow].filter(Boolean).join(' · ');
        row.appendChild(meta);
        row.appendChild(articleButton(article.pinned === true ? 'Unpin from homepage' : 'Pin to homepage', function () {
          article.pinned = article.pinned !== true;
          renderList();
          showMessage(document.getElementById('saveMessage'), 'Homepage selection changed. Click Save changes to publish.');
        }));
        results.appendChild(row);
      });
    }
    search.addEventListener('input', function () {
      view.query = search.value;
      renderList();
    });
    root.appendChild(articleButton('Add article', function () {
      var article = {id: kind + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        title: '', cardTitle: '', eyebrow: '', lead: '', summary: '', heroImage: '',
        date: new Date().toISOString().slice(0, 10), sections: [{title: '', paragraphs: []}]};
      items.push(article);
      view.selectedId = article.id;
      renderEditor();
    }));
    root.appendChild(count);
    root.appendChild(results);
    renderList();
    return;
  }
  if (!items.length) {
    var empty = document.createElement('p');
    empty.textContent = t('No articles yet. Add an article, then save changes to publish it.');
    root.appendChild(empty);
  }
  items.forEach(function (article, index) {
    if (article.id !== view.selectedId) return;
    var card = document.createElement('div');
    card.className = 'item-card';
    var title = document.createElement('h3');
    title.textContent = (index + 1) + '. ' + (article.title || t('New article'));
    card.appendChild(title);
    var preview = document.createElement('a');
    preview.href = 'article.html?id=' + encodeURIComponent(article.id);
    preview.target = '_blank';
    preview.rel = 'noopener';
    preview.textContent = t('View saved article');
    card.appendChild(preview);
    card.appendChild(articleButton(article.pinned === true ? 'Unpin from homepage' : 'Pin to homepage', function () {
      article.pinned = article.pinned !== true;
      renderEditor();
      showMessage(document.getElementById('saveMessage'), 'Homepage selection changed. Click Save changes to publish.');
    }));
    var base = collection + '.' + index;
    renderFields(card, [
      {path: base + '.title', label: 'Article title'},
      {path: base + '.cardTitle', label: 'Homepage card title (optional)'},
      {path: base + '.eyebrow', label: 'Category'},
      {path: base + '.date', label: 'Date (YYYY-MM-DD)'},
      {path: base + '.lead', label: 'Article introduction', type: 'textarea'},
      {path: base + '.summary', label: 'Article summary', type: 'textarea'},
      {path: base + '.heroImage', label: 'Cover image', type: 'image'}
    ]);
    (article.sections || []).forEach(function (section, sectionIndex) {
      var sectionPath = base + '.sections.' + sectionIndex;
      var block = document.createElement('div');
      block.className = 'item-card';
      renderFields(block, [
        {path: sectionPath + '.title', label: 'Body section heading'},
        {path: sectionPath + '.paragraphs', label: 'Paragraphs (one per line)', type: 'lines'},
        {path: sectionPath + '.bullets', label: 'Bullet points (one per line)', type: 'lines'},
        {path: sectionPath + '.image', label: 'Body image', type: 'image'},
        {path: sectionPath + '.imageAlt', label: 'Image alt text'},
        {path: sectionPath + '.caption', label: 'Image caption'}
      ]);
      block.appendChild(articleButton('Remove body section', function () {
        article.sections.splice(sectionIndex, 1); renderEditor();
      }));
      card.appendChild(block);
    });
    card.appendChild(articleButton('Add body section', function () {
      (article.sections || (article.sections = [])).push({title: '', paragraphs: []}); renderEditor();
    }));
    if (index > 0) card.appendChild(articleButton('Move up', function () {
      items.splice(index - 1, 0, items.splice(index, 1)[0]); renderEditor();
    }));
    if (index < items.length - 1) card.appendChild(articleButton('Move down', function () {
      items.splice(index + 1, 0, items.splice(index, 1)[0]); renderEditor();
    }));
    card.appendChild(articleButton('Delete article', function () {
      if (window.confirm(t('Delete this article? Click Save changes to apply.'))) {
        items.splice(index, 1); view.selectedId = null; renderEditor();
      }
    }));
    root.appendChild(card);
    var save = document.createElement('button');
    save.type = 'submit';
    save.textContent = t('Save changes');
    root.appendChild(save);
  });
}
