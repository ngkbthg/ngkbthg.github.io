export function initTheme() {
  const themeBtn = document.getElementById('themeBtn');

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    if (themeBtn) {
      themeBtn.textContent = isDark ? 'THEME: DARK' : 'THEME: LIGHT';
      themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }
    try {
      localStorage.setItem('ngkbthg-theme', isDark ? 'dark' : 'light');
    } catch (e) {}
    window.dispatchEvent(new Event('themechange'));
  }

  let saved = 'light';
  try {
    if (localStorage.getItem('ngkbthg-theme') === 'dark') saved = 'dark';
  } catch (e) {}
  applyTheme(saved);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
}
