(() => {
  const siteName = 'Claude Code 实战课程';
  const baseDescription = 'Anthropic 官方课程《Claude Code in Action》的中文翻译';
  const title = document.title || siteName;
  const pageTitle = title.split(' | ')[0];
  const description =
    pageTitle === siteName ? baseDescription : `${pageTitle} — ${baseDescription}`;

  const metas = [
    ['name', 'description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:type', 'article'],
    ['property', 'og:site_name', siteName],
    ['property', 'og:locale', 'zh_CN'],
    ['name', 'twitter:card', 'summary'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
  ];

  metas.forEach(([attr, name, content]) => {
    let element = document.querySelector(`meta[${attr}="${name}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attr, name);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  });
})();
