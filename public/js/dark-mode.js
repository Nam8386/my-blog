(() => {
  const KEY = 'site-dark-mode';
  const CLS = 'is-dark-mode';

  function apply(isDark) {
    if (isDark) document.documentElement.classList.add(CLS);
    else document.documentElement.classList.remove(CLS);
  }

  function getStored() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return null; }
  }

  function setStored(v) {
    try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    const stored = getStored();
    const prefers = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored === null ? prefers : stored;
    apply(isDark);

    const btn = document.getElementById('dark-toggle');
    if (!btn) return;
    function toggle() {
      const now = document.documentElement.classList.toggle(CLS);
      setStored(now);
      btn.textContent = now ? '🌙' : '☀️';
    }
    btn.addEventListener('click', toggle);
    // set initial emoji
    btn.textContent = document.documentElement.classList.contains(CLS) ? '🌙' : '☀️';

    // Keyboard shortcut: 'd' toggles theme when focus is not on input
    document.addEventListener('keydown', (e) => {
      if (e.key === 'd' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        toggle();
      }
    });
  });
})();
