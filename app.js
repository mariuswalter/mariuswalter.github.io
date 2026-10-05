(function () {
  var S = window.SITE, $ = function (id) { return document.getElementById(id); };
  function el(tag, props, kids) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { e[k] = props[k]; });
    (kids || []).forEach(function (c) { e.append(c); });
    return e;
  }
  document.title = S.name;
  $('brand').textContent = S.name.split(',')[0];
  $('name').textContent = S.name;
  $('affil').textContent = S.affiliation + ' · ' + S.location;
  $('tagline').textContent = S.tagline;
  S.links.forEach(function (l) {
    $('links').append(el('a', { href: l.url, textContent: l.label, target: '_blank', rel: 'noopener noreferrer' }));
  });
  S.research.forEach(function (r) {
    $('research-list').append(el('article', {}, [el('h3', { textContent: r.title }), el('p', { textContent: r.text })]));
  });
  S.publications.forEach(function (p) {
    $('pub-list').append(el('li', {}, [
      el('span', { className: 'yr', textContent: p.year }),
      el('div', {}, [
        el('a', { href: p.url, textContent: p.title, target: '_blank', rel: 'noopener noreferrer' }),
        el('div', { className: 'meta', textContent: p.authors + ' · ' + p.venue })
      ])
    ]));
  });
  S.news.forEach(function (n) {
    $('news-list').append(el('li', {}, [el('span', { className: 'yr', textContent: n.date }), el('span', { textContent: n.text })]));
  });
  var a = el('a', { href: 'mailto:' + S.email, textContent: S.email });
  $('contact-text').append('Email: ', a);
  $('foot').textContent = '© ' + new Date().getFullYear() + ' ' + S.name + ' · Last updated ' + S.updated;
  var root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  $('theme').addEventListener('click', function () {
    dark = !dark; root.setAttribute('data-theme', dark ? 'dark' : 'light');
  });
})();
