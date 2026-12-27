(() => {
  'use strict';

  const config = window.SITE_CONFIG;
  const root = document.documentElement;
  const get = id => document.getElementById(id);
  const languages = document.querySelectorAll('[data-lang]');
  let language = root.lang;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function icon(id, className) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + (get(id)?.localName === 'symbol' ? id : 'project'));
    svg.setAttribute('class', className);
    svg.setAttribute('aria-hidden', 'true');
    svg.append(use);
    return svg;
  }

  function external(url, className) {
    const link = element('a', className);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    return link;
  }

  function workRow(work) {
    const row = work.url ? external(work.url, 'work') : element('article', 'work pending');
    const title = element('h3', 'title', work.title);
    const copy = element('div', 'copy');
    const pending = config.labels[language].pending;
    const badge = work.badge?.[language];
    if (!work.url || (badge && badge !== pending)) {
      title.append(element('span', 'badge', work.url ? badge : pending));
    }
    copy.append(title, element('p', 'description', work.description?.[language]));
    const mark = icon(work.id, 'mark');
    mark.style.color = work.accent || 'var(--accent)';
    row.append(mark, copy);
    if (work.url) row.append(icon('arrow', 'arrow'));
    return row;
  }

  function linkRow(link) {
    const row = external(link.url, 'link');
    row.append(
      icon(link.id, 'service'),
      element('span', 'name', link.title),
      element('span', 'account', link.handle),
      icon('arrow', 'arrow')
    );
    return row;
  }

  function renderSite() {
    const { profile, works, links } = config;
    const labels = config.labels[language];
    root.lang = language;
    document.title = profile.siteName;
    get('handle').textContent = profile.handle;
    get('kana').textContent = profile.jpName;
    get('bio').textContent = profile.bio[language];
    get('place').textContent = labels.city;

    get('worksHeading').textContent = labels.worksTitle;
    get('linksHeading').textContent = labels.linksTitle;
    get('worksCount').textContent = String(works.length).padStart(2, '0');
    get('linksCount').textContent = String(links.length).padStart(2, '0');
    get('works').replaceChildren(...works.map(workRow));
    get('links').replaceChildren(...links.map(linkRow));

    document.querySelector('.languages').setAttribute('aria-label', labels.language);
    languages.forEach(button => {
      button.setAttribute('aria-pressed', button.dataset.lang === language);
    });
  }

  languages.forEach(button => button.addEventListener('click', () => {
    language = button.dataset.lang;
    renderSite();
  }));

  const tokyo = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit'
  });
  function tick() {
    const now = new Date();
    const time = tokyo.format(now);
    get('tokyo').textContent = time;
    const [hour, minute] = time.split(':').map(Number);
    get('hour').setAttribute('transform', `rotate(${hour * 30 + minute / 2} 10 10)`);
    get('minute').setAttribute('transform', `rotate(${minute * 6} 10 10)`);
    setTimeout(tick, 60000 - now.getTime() % 60000);
  }

  window.renderSite = renderSite;
  renderSite();
  tick();
})();
