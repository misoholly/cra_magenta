/* CRA Hub – router, rendering and search. No build step, no dependencies. */
(function () {
  'use strict';

  var CRA = window.CRA;
  var LANGS = ['en', 'sk'];
  var LOCALES = { en: 'en-GB', sk: 'sk-SK' };
  var firstRender = true;

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  // Content links are written as href="@section/page"; turn them into hash routes.
  function localize(html, lang) {
    return String(html || '').replace(/href="@([^"]*)"/g, function (m, p) {
      return 'href="#/' + lang + '/' + p + '"';
    });
  }
  function href(lang, path) { return '#/' + lang + '/' + (path || ''); }
  function fmtDate(iso, lang) {
    var d = new Date(iso + 'T12:00:00');
    return new Intl.DateTimeFormat(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }
  function stripTags(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
      .replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function fold(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function today() {
    var d = new Date(); d.setHours(0, 0, 0, 0); return d;
  }

  CRA.util = { esc: esc, localize: localize, href: href, fmtDate: fmtDate, locale: function (l) { return LOCALES[l]; } };

  function getStoredLang() {
    try { return localStorage.getItem('cra-lang'); } catch (e) { return null; }
  }
  function storeLang(lang) {
    try { localStorage.setItem('cra-lang', lang); } catch (e) { /* ignore */ }
  }
  function defaultLang() {
    var s = getStoredLang();
    if (LANGS.indexOf(s) > -1) return s;
    var nav = (navigator.language || 'en').toLowerCase();
    return (nav.indexOf('sk') === 0 || nav.indexOf('cs') === 0) ? 'sk' : 'en';
  }

  function parseHash() {
    var raw = location.hash.replace(/^#\/?/, '');
    var qi = raw.indexOf('?');
    var pathPart = qi > -1 ? raw.slice(0, qi) : raw;
    var query = qi > -1 ? raw.slice(qi + 1) : '';
    var parts = pathPart.split('/').filter(Boolean);
    if (LANGS.indexOf(parts[0]) === -1) return { redirect: true };
    return { lang: parts[0], path: parts.slice(1).join('/'), params: new URLSearchParams(query), query: query };
  }

  function findPage(C, id) {
    for (var i = 0; i < C.pages.length; i++) if (C.pages[i].id === id) return C.pages[i];
    return null;
  }
  function findSection(C, id) {
    for (var i = 0; i < C.sections.length; i++) if (C.sections[i].id === id) return C.sections[i];
    return null;
  }
  function sectionPages(C, sid) {
    return C.pages.filter(function (p) { return p.section === sid; });
  }

  // ---------- chrome ----------
  function renderChrome(r, C) {
    var u = C.ui, lang = r.lang;
    document.documentElement.lang = lang;
    document.getElementById('strip-text').textContent = u.strip;
    document.getElementById('site-name').textContent = u.siteName;
    document.getElementById('site-sub').textContent = u.siteSub;
    document.getElementById('brand-link').setAttribute('href', href(lang, ''));
    document.getElementById('skip-link').textContent = u.skip;
    document.getElementById('search-label').textContent = u.searchLabel;
    var input = document.getElementById('search-input');
    input.placeholder = u.searchPlaceholder;
    if (r.path !== 'search') input.value = '';
    document.getElementById('search-button').setAttribute('aria-label', u.searchLabel);
    document.getElementById('menu-label').textContent = u.menu;
    document.getElementById('proto-banner').innerHTML = '<div class="wrap">' + localize(u.prototype, lang) + '</div>';

    // language switch keeps the current page
    var tail = r.path + (r.query ? '?' + r.query : '');
    document.getElementById('lang-switch').innerHTML = LANGS.map(function (l) {
      return '<a href="#/' + l + '/' + tail + '" lang="' + l + '" hreflang="' + l + '"' +
        (l === lang ? ' aria-current="true"' : '') + '>' + esc(CRA.content[l].ui.langName) + '</a>';
    }).join('');

    // main navigation
    var activeSection = (r.path || '').split('/')[0];
    var navSections = C.sections.filter(function (s) { return s.nav !== false; });
    document.getElementById('nav-list').innerHTML = navSections.map(function (s) {
      return '<li><a href="' + href(lang, s.id) + '"' + (s.id === activeSection ? ' aria-current="page"' : '') + '>' +
        esc(s.title) + '</a></li>';
    }).join('');

    // footer
    var f = C.footer;
    document.getElementById('footer').innerHTML =
      '<div class="wrap"><div class="footer-grid">' +
      '<div><div class="footer-brand"><span class="brand-mark" aria-hidden="true">CRA</span>' + esc(u.siteName) + '</div>' +
      '<p>' + esc(f.tagline) + '</p><p style="color:rgba(255,255,255,.75);font-size:.9rem">' + esc(f.disclaimer) + '</p></div>' +
      '<div><h2>' + esc(f.sectionsTitle) + '</h2><ul>' + navSections.map(function (s) {
        return '<li><a href="' + href(lang, s.id) + '">' + esc(s.title) + '</a></li>';
      }).join('') + '</ul></div>' +
      '<div><h2>' + esc(f.linksTitle) + '</h2><ul>' + f.links.map(function (l) {
        return '<li><a href="' + (l.external ? esc(l.href) + '" target="_blank" rel="noopener' : href(lang, l.href)) + '">' + esc(l.label) + '</a></li>';
      }).join('') + '</ul></div>' +
      '</div><div class="footer-bottom"><span>' + esc(f.bottom) + '</span><span>' + esc(f.version) + '</span></div></div>' +
      '';
  }

  function breadcrumb(C, lang, items) {
    var all = [{ label: C.ui.home, href: href(lang, '') }].concat(items);
    return '<nav class="breadcrumb" aria-label="' + esc(C.ui.breadcrumb) + '"><ol>' + all.map(function (it, i) {
      var last = i === all.length - 1;
      return '<li>' + (last ? '<span aria-current="page">' + esc(it.label) + '</span>' : '<a href="' + it.href + '">' + esc(it.label) + '</a>') + '</li>';
    }).join('') + '</ol></nav>';
  }

  function tile(t, lang, extraClass) {
    return '<a class="tile' + (extraClass ? ' ' + extraClass : '') + '" href="' + (t.href.charAt(0) === '@' ? href(lang, t.href.slice(1)) : t.href) + '">' +
      (t.kicker ? '<span class="tile-kicker">' + esc(t.kicker) + '</span>' : '') +
      '<h3>' + esc(t.title) + '</h3>' + (t.text ? '<p>' + esc(t.text) + '</p>' : '') + '</a>';
  }
  function pageTile(p, lang) {
    return tile({ title: p.title, text: p.summary, href: '@' + p.id }, lang);
  }

  // ---------- views ----------
  function viewHome(C, lang) {
    var h = C.home, u = C.ui;
    var latest = C.news[0];
    var t0 = today();
    var html = '';
    html += '<section class="hero"><div class="wrap">' +
      '<p class="eyebrow">' + esc(h.eyebrow) + '</p>' +
      '<h1>' + esc(h.title) + '</h1><p>' + esc(h.text) + '</p>' +
      '<div class="btn-row">' + h.ctas.map(function (c, i) {
        return '<a class="btn ' + (i === 0 ? 'btn-light' : 'btn-outline-light') + '" href="' + href(lang, c.href) + '">' + esc(c.label) + '</a>';
      }).join('') + '</div></div></section>';

    if (latest) {
      html += '<div class="wrap latest"><div class="latest-card"><span class="tag">' + esc(u.latestUpdate) + '</span>' +
        '<div><h2>' + esc(latest.title) + '</h2><p><time datetime="' + latest.date + '">' + fmtDate(latest.date, lang) + '</time> · ' + esc(latest.text) + '</p></div>' +
        '<a class="btn btn-outline" href="' + href(lang, 'guidance/news') + '">' + esc(u.allNews) + '</a></div></div>';
    }

    html += '<section class="block"><div class="wrap"><div class="block-head"><div><h2>' + esc(h.startTitle) + '</h2><p>' + esc(h.startText) + '</p></div></div>' +
      '<div class="tiles">' + sectionPages(C, 'getting-started').map(function (p) { return pageTile(p, lang); }).join('') + '</div></div></section>';

    html += '<section class="block soft"><div class="wrap"><div class="block-head"><div><h2>' + esc(h.reportTitle) + '</h2><p>' + esc(h.reportText) + '</p></div></div>' +
      '<div class="tiles">' + h.reportTiles.map(function (t, i) { return tile(t, lang, i === 0 ? 'accent' : ''); }).join('') + '</div></div></section>';

    html += '<section class="block"><div class="wrap"><div class="block-head"><div><h2>' + esc(h.rolesTitle) + '</h2><p>' + esc(h.rolesText) + '</p></div></div>' +
      '<div class="tiles">' + sectionPages(C, 'obligations').map(function (p) { return pageTile(p, lang); }).join('') + '</div></div></section>';

    html += '<section class="block soft"><div class="wrap"><div class="block-head"><div><h2>' + esc(h.datesTitle) + '</h2><p>' + esc(h.datesText) + '</p></div>' +
      '<a class="btn btn-outline" href="' + href(lang, 'getting-started/dates') + '">' + esc(u.readMore) + '</a></div>' +
      '<ol class="timeline">' + C.dates.map(function (d) {
        var past = new Date(d.date + 'T00:00:00') <= t0;
        var days = Math.round((new Date(d.date + 'T00:00:00') - t0) / 86400000);
        var status = past ? u.statusApplies : u.statusUpcoming.replace('{n}', days);
        return '<li class="' + (past ? 'past' : 'future') + '"><div class="t-date"><time datetime="' + d.date + '">' + fmtDate(d.date, lang) + '</time></div>' +
          '<span class="t-status">' + esc(status) + '</span><p>' + esc(d.label) + '</p></li>';
      }).join('') + '</ol></div></section>';

    html += '<section class="block"><div class="wrap"><div class="block-head"><div><h2>' + esc(h.toolsTitle) + '</h2><p>' + esc(h.toolsText) + '</p></div></div>' +
      '<div class="tiles">' + sectionPages(C, 'tools').map(function (p) { return pageTile(p, lang); }).join('') + '</div></div></section>';

    html += '<section class="block soft"><div class="wrap"><div class="block-head"><div><h2>' + esc(h.guidanceTitle) + '</h2><p>' + esc(h.guidanceText) + '</p></div></div>' +
      '<div class="tiles">' + h.guidanceTiles.map(function (t) { return tile(t, lang); }).join('') + '</div></div></section>';

    html += '<section class="block"><div class="wrap"><div class="block-head"><div><h2>' + esc(h.contactTitle) + '</h2><p>' + esc(h.contactText) + '</p></div></div>' +
      '<div class="tiles">' + h.contactTiles.map(function (t) { return tile(t, lang); }).join('') + '</div></div></section>';
    return html;
  }

  function viewSection(C, lang, s) {
    var pages = sectionPages(C, s.id);
    return '<div class="page-head"><div class="wrap">' + breadcrumb(C, lang, [{ label: s.title }]) +
      '<h1>' + esc(s.title) + '</h1><p class="lead">' + esc(s.intro) + '</p>' +
      (s.updated ? '<p class="meta">' + esc(C.ui.lastUpdated) + ' ' + fmtDate(s.updated, lang) + '</p>' : '') + '</div></div>' +
      '<section class="block"><div class="wrap">' +
      (s.chooseTitle ? '<h2>' + esc(s.chooseTitle) + '</h2>' : '') +
      '<div class="tiles">' + pages.map(function (p) { return pageTile(p, lang); }).join('') + '</div>' +
      (s.extra ? '<div class="prose" style="margin-top:32px">' + localize(s.extra, lang) + '</div>' : '') +
      '</div></section>';
  }

  function viewPage(C, lang, p) {
    var s = p.section ? findSection(C, p.section) : null;
    var crumbs = [];
    if (s) crumbs.push({ label: s.title, href: s.nav === false ? null : href(lang, s.id) });
    crumbs.push({ label: p.title });
    crumbs = crumbs.filter(function (c) { return c.href !== null; });
    var siblings = s ? sectionPages(C, s.id) : [];
    var side = siblings.length > 1 ? '<aside class="sidenav"><h2>' + esc(C.ui.inThisSection) + '</h2><ul>' + siblings.map(function (x) {
      return '<li><a href="' + href(lang, x.id) + '"' + (x.id === p.id ? ' aria-current="page"' : '') + '>' + esc(x.title) + '</a></li>';
    }).join('') + '</ul></aside>' : '<aside></aside>';
    return '<div class="page-head' + (p.section === 'tools' ? ' magenta' : '') + '"><div class="wrap">' + breadcrumb(C, lang, crumbs) +
      '<h1>' + esc(p.title) + '</h1>' + (p.summary ? '<p class="lead">' + esc(p.summary) + '</p>' : '') +
      (p.updated ? '<p class="meta">' + esc(C.ui.lastUpdated) + ' ' + fmtDate(p.updated, lang) + '</p>' : '') + '</div></div>' +
      '<div class="wrap page-grid"><article class="prose">' + localize(p.body, lang) + '</article>' + side + '</div>';
  }

  function view404(C, lang) {
    return '<div class="page-head"><div class="wrap">' + breadcrumb(C, lang, [{ label: C.ui.notFoundTitle }]) +
      '<h1>' + esc(C.ui.notFoundTitle) + '</h1><p class="lead">' + esc(C.ui.notFoundText) + '</p></div></div>' +
      '<section class="block"><div class="wrap"><a class="btn btn-primary" href="' + href(lang, '') + '">' + esc(C.ui.home) + '</a></div></section>';
  }

  // ---------- search ----------
  var indexCache = {};
  function buildIndex(lang) {
    if (indexCache[lang]) return indexCache[lang];
    var C = CRA.content[lang];
    var items = [];
    C.sections.forEach(function (s) {
      if (s.nav === false) return;
      items.push({ path: s.id, title: s.title, crumb: C.ui.home, text: s.intro + ' ' + stripTags(s.extra) });
    });
    C.pages.forEach(function (p) {
      var s = p.section ? findSection(C, p.section) : null;
      items.push({ path: p.id, title: p.title, crumb: s ? s.title : C.ui.home, summary: p.summary, text: (p.summary || '') + ' ' + stripTags(p.body) + ' ' + (p.keywords || '') });
    });
    items.forEach(function (it) { it.fTitle = fold(it.title); it.fText = fold(it.text); });
    indexCache[lang] = items;
    return items;
  }

  function highlight(text, terms) {
    var out = esc(text);
    terms.forEach(function (t) {
      if (t.length < 2) return;
      // diacritic-insensitive highlight: build regex allowing any combining marks
      var pattern = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try { out = out.replace(new RegExp('(' + pattern + ')', 'gi'), '<mark>$1</mark>'); } catch (e) { /* ignore */ }
    });
    return out;
  }

  function search(lang, q) {
    var terms = fold(q).split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!terms.length) return [];
    return buildIndex(lang).map(function (it) {
      var score = 0, all = true;
      terms.forEach(function (t) {
        var inTitle = it.fTitle.indexOf(t) > -1;
        var count = it.fText.split(t).length - 1;
        if (!inTitle && !count) all = false;
        score += (inTitle ? 10 : 0) + Math.min(count, 8);
      });
      return { it: it, score: all ? score : 0 };
    }).filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (x) {
        var it = x.it, pos = it.fText.indexOf(terms[0]);
        var start = Math.max(0, pos - 80);
        var snippet = (start > 0 ? '… ' : '') + it.text.substr(start, 220) + (it.text.length > start + 220 ? ' …' : '');
        return { item: it, snippet: snippet };
      });
  }

  function viewSearch(C, lang, q) {
    var results = search(lang, q);
    var terms = q.split(/\s+/).filter(Boolean);
    var body = '';
    if (!q.trim()) body = '<p>' + esc(C.ui.searchEmpty) + '</p>';
    else if (!results.length) body = '<p>' + esc(C.ui.searchNone.replace('{q}', q)) + '</p>';
    else body = '<p>' + esc(C.ui.searchCount.replace('{n}', results.length).replace('{q}', q)) + '</p><ol class="search-results">' + results.map(function (r) {
      return '<li><div class="crumb">' + esc(r.item.crumb) + '</div><a href="' + href(lang, r.item.path) + '">' + highlight(r.item.title, terms) + '</a><p>' + highlight(r.snippet, terms) + '</p></li>';
    }).join('') + '</ol>';
    return '<div class="page-head"><div class="wrap">' + breadcrumb(C, lang, [{ label: C.ui.searchTitle }]) +
      '<h1>' + esc(C.ui.searchTitle) + '</h1>' +
      '<form class="search-big" id="search-big" role="search"><label class="visually-hidden" for="search-big-input">' + esc(C.ui.searchLabel) + '</label>' +
      '<input type="search" id="search-big-input" value="' + esc(q) + '" placeholder="' + esc(C.ui.searchPlaceholder) + '">' +
      '<button class="btn btn-primary" type="submit">' + esc(C.ui.searchLabel) + '</button></form></div></div>' +
      '<section class="block"><div class="wrap prose" style="max-width:860px">' + body + '</div></section>';
  }

  // ---------- router ----------
  function render() {
    var r = parseHash();
    if (r.redirect) { location.replace('#/' + defaultLang() + '/'); return; }
    var C = CRA.content[r.lang];
    storeLang(r.lang);
    renderChrome(r, C);

    var main = document.getElementById('main');
    var title = C.ui.siteName;
    var html;
    if (!r.path) { html = viewHome(C, r.lang); }
    else if (r.path === 'search') {
      var q = r.params.get('q') || '';
      html = viewSearch(C, r.lang, q);
      document.getElementById('search-input').value = q;
      title = C.ui.searchTitle + ' – ' + title;
    } else {
      var s = findSection(C, r.path);
      var p = s ? null : findPage(C, r.path);
      if (s && s.nav !== false) { html = viewSection(C, r.lang, s); title = s.title + ' – ' + title; }
      else if (p) { html = viewPage(C, r.lang, p); title = p.title + ' – ' + title; }
      else { html = view404(C, r.lang); title = C.ui.notFoundTitle + ' – ' + title; }
    }
    main.innerHTML = html;
    document.title = title;

    // mount interactive tools
    Array.prototype.forEach.call(main.querySelectorAll('[data-tool]'), function (el) {
      var fn = CRA.tools && CRA.tools[el.getAttribute('data-tool')];
      if (fn) fn(el, r.lang);
    });
    var newsEl = main.querySelector('[data-news]');
    if (newsEl) newsEl.innerHTML = '<ul class="news-list">' + C.news.map(function (n) {
      return '<li class="news-item"><time datetime="' + n.date + '">' + fmtDate(n.date, r.lang) + '</time><h3>' + esc(n.title) + '</h3><p>' + esc(n.text) + '</p></li>';
    }).join('') + '</ul>';
    var big = document.getElementById('search-big');
    if (big) big.addEventListener('submit', function (e) {
      e.preventDefault();
      location.hash = '#/' + r.lang + '/search?q=' + encodeURIComponent(document.getElementById('search-big-input').value.trim());
    });

    // close mobile menu, reset scroll, move focus for screen readers
    closeMenu();
    window.scrollTo(0, 0);
    if (!firstRender) {
      var h1 = main.querySelector('h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }
    firstRender = false;
  }

  function closeMenu() {
    document.getElementById('main-nav').classList.remove('open');
    document.getElementById('menu-toggle').setAttribute('aria-expanded', 'false');
  }

  document.getElementById('menu-toggle').addEventListener('click', function () {
    var nav = document.getElementById('main-nav');
    var open = nav.classList.toggle('open');
    this.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.getElementById('search-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var r = parseHash();
    var lang = r.lang || defaultLang();
    location.hash = '#/' + lang + '/search?q=' + encodeURIComponent(document.getElementById('search-input').value.trim());
  });
  // Skip link must not change the hash (the router uses it)
  document.getElementById('skip-link').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('main').focus();
  });

  window.addEventListener('hashchange', render);
  render();
})();
