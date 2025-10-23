document.addEventListener('DOMContentLoaded', function () {
  try {
    const el = document.getElementById('search-data');
    if (!el) return;
    const data = JSON.parse(el.textContent || '[]');

    const options = {
      keys: ['title', 'summary', 'tags'],
      threshold: 0.4,
      ignoreLocation: true,
    };

    const fuse = new Fuse(data, options);
    const input = document.getElementById('site-search');

    // create results container
    const results = document.createElement('div');
    results.id = 'search-results';
    results.style.position = 'absolute';
    results.style.zIndex = '9999';
    results.style.background = 'var(--bg-secondary)';
    results.style.border = '1px solid var(--border-light)';
    results.style.borderRadius = '8px';
    results.style.maxHeight = '60vh';
    results.style.overflow = 'auto';
    results.style.minWidth = '260px';
    results.style.marginTop = '0.5rem';
    results.style.boxShadow = '0 6px 20px rgba(2,8,23,0.4)';
    results.style.display = 'none';
    document.body.appendChild(results);

    function render(items) {
      results.innerHTML = '';
      if (!items || items.length === 0) {
        results.style.display = 'none';
        return;
      }
      items.slice(0, 8).forEach(i => {
        const a = document.createElement('a');
        // sanitize URL (strip surrounding quotes and whitespace)
        const rawUrl = i.item ? i.item.url : i.url;
        const url = String(rawUrl || '').trim().replace(/^\"|\"$/g, '').replace(/^\'|\'$/g, '').replace(/^"|"$/g, '').replace(/^'|'$/g, '');
        a.href = url;
        a.className = 'search-result-item';
        a.style.display = 'block';
        a.style.padding = '0.6rem 0.8rem';
        a.style.borderBottom = '1px solid var(--border-medium)';
        a.style.color = 'var(--text-primary)';
        // show only title; strip surrounding quotes if present
        const raw = (i.item || i).title || '';
        const title = String(raw).replace(/^\"|\"$/g, '').replace(/^"|"$/g, '');
        a.innerHTML = `<strong style="color:var(--primary-300)">${title}</strong>`;
        results.appendChild(a);
      });
      // position under the input
      const rect = input.getBoundingClientRect();
      results.style.left = `${rect.left + window.scrollX}px`;
      results.style.top = `${rect.bottom + window.scrollY}px`;
      results.style.minWidth = `${rect.width}px`;
      results.style.display = 'block';
    }

    let lastQ = '';
    input.addEventListener('input', (e) => {
      const q = e.target.value.trim();
      if (!q) {
        render([]);
        return;
      }
      if (q === lastQ) return;
      lastQ = q;
      const res = fuse.search(q);
      render(res);
    });

    // show recent / suggestions when input focused and empty
    input.addEventListener('focus', (e) => {
      const q = e.target.value.trim();
      if (!q) {
        // show the first 8 items as recent
        const recent = data.slice(0, 8).map(d => ({ item: d }));
        render(recent);
      }
    });

    // handle Enter key: go to first result if any
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const first = results.querySelector('a');
        if (first) {
          // sanitize before navigating (some hrefs had quotes when data was double-encoded)
          const navigateUrl = String(first.getAttribute('href') || '').trim().replace(/^\"|\"$/g, '').replace(/^\'|\'$/g, '').replace(/^"|"$/g, '').replace(/^'|'$/g, '');
          if (navigateUrl) window.location.href = navigateUrl;
        }
      }
    });

    document.addEventListener('click', (ev) => {
      if (!results.contains(ev.target) && ev.target !== input) {
        results.style.display = 'none';
      }
    });
  } catch (err) {
    // fail silently
    console.error('Search init error', err);
  }
});
