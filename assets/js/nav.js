(() => {
  const navData = window.CC_NAV;
  const nav = document.querySelector('.lesson-nav');
  if (!navData || !nav) return;

  const current = window.location.pathname.split('/').pop();
  const entries = [navData.index, ...navData.lessons];
  const currentIndex = entries.findIndex((entry) => entry.file === current);
  if (currentIndex === -1) return;

  nav.setAttribute('aria-label', '本节导航');

  const addLink = (label, file) => {
    const link = document.createElement('a');
    link.href = navData.hrefFor(file);
    link.textContent = label;
    nav.appendChild(link);
  };

  // 第一节的“上一节”就是目录，中间的“目录”已提供入口，不再重复。
  if (currentIndex > 1) {
    addLink('上一节', entries[currentIndex - 1].file);
  }

  addLink('目录', navData.index.file);

  if (currentIndex < entries.length - 1) {
    addLink('下一节', entries[currentIndex + 1].file);
  }
})();
