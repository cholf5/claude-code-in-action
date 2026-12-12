(() => {
  const navData = window.CC_NAV;
  const sidebar = document.getElementById('sidebar');
  if (!navData || !sidebar) return;

  const page = document.documentElement.dataset.page;
  const current =
    page === 'index'
      ? navData.index.file
      : window.location.pathname.split('/').pop() || navData.index.file;

  const title = document.createElement('div');
  title.className = 'sidebar-title';
  title.textContent = '课程导航';

  const nav = document.createElement('nav');
  nav.className = 'sidebar-nav';
  nav.setAttribute('aria-label', '课程目录');

  [navData.index, ...navData.lessons].forEach((entry) => {
    const link = document.createElement('a');
    link.href = navData.hrefFor(entry.file);
    link.textContent = entry.title;

    if (entry.file === current) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }

    nav.appendChild(link);
  });

  sidebar.append(title, nav);
})();
