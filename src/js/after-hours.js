(() => {
  'use strict';
  document.documentElement.classList.add('has-js');
  const announce = document.querySelector('#announcement');
  const savedKey = 'kaniz.public.saved.v1';
  const themeKey = 'kaniz.public.appearance.v1';
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  };
  const stored = read(savedKey, []);
  const saved = new Set(Array.isArray(stored) ? stored.filter(value => typeof value === 'string') : []);
  const savedPanel = document.querySelector('[data-saved-list]');
  const savedEmpty = document.querySelector('[data-saved-empty]');
  const bookmark = document.querySelector('[data-save]');
  if (bookmark) {
    const id = bookmark.dataset.save;
    const renderBookmark = () => {
      const active = saved.has(id);
      bookmark.setAttribute('aria-pressed', String(active));
      bookmark.querySelector('span:last-child').textContent = active ? 'Saved' : 'Save note';
    };
    renderBookmark();
    bookmark.addEventListener('click', () => {
      const wasSaved = saved.has(id);
      if (wasSaved) saved.delete(id); else saved.add(id);
      if (!write(savedKey, [...saved])) {
        if (wasSaved) saved.add(id); else saved.delete(id);
        announce.textContent = 'This browser does not allow saving notes.';
        return;
      }
      renderBookmark();
      announce.textContent = wasSaved ? 'Removed from your reading list.' : 'Added to your reading list.';
    });
  }
  if (savedPanel) {
    let count = 0;
    for (const row of savedPanel.querySelectorAll('[data-note]')) {
      row.hidden = !saved.has(row.dataset.note);
      if (!row.hidden) count++;
    }
    savedPanel.hidden = count === 0;
    savedEmpty.hidden = count > 0;
  }
  const appearances = Array.from(document.querySelectorAll('[data-appearance]'));
  const article = document.querySelector('[data-essay-reader]');
  const applyAppearance = () => {
    if (!article) return;
    const value = read(themeKey, 'paper') === 'night' ? 'night' : 'paper';
    renderAppearance(value);
  };
  function renderAppearance(value) {
    article.dataset.readerAppearance = value;
    for (const button of appearances) button.setAttribute('aria-pressed', String(button.dataset.appearance === value));
  }
  applyAppearance();
  for (const button of appearances) {
    button.addEventListener('click', () => {
      renderAppearance(button.dataset.appearance);
      write(themeKey, button.dataset.appearance);
    });
  }

  const filters = [...document.querySelectorAll('[data-filter]')];
  const notes = [...document.querySelectorAll('[data-note-index] [data-note]')];
  const filterView = (category) => {
    let count = 0;
    for (const row of notes) {
      row.hidden = Boolean(category) && row.dataset.category !== category;
      if (!row.hidden) count++;
    }
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    if (announce) announce.textContent = count + (count === 1 ? ' field note.' : ' field notes.');
  };
  const filterFromCurrentUrl = () => {
    const topic = new URL(location.href).searchParams.get('topic') || '';
    filterView(filters.some(button => button.dataset.filter === topic) ? topic : '');
  };
  if (filters.length) {
    filterFromCurrentUrl();
    window.addEventListener('popstate', filterFromCurrentUrl);
  }
  for (const button of filters) {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      const url = new URL(location.href);
      if (category) url.searchParams.set('topic', category); else url.searchParams.delete('topic');
      if (url.href !== location.href) history.pushState(null, '', url);
      filterView(category);
    });
  }

  const dialog = document.querySelector('.search-dialog');
  const trigger = document.querySelector('.search-open');
  if (!dialog || typeof dialog.showModal !== 'function') {
    if (trigger) trigger.hidden = true;
    return;
  }
  const searchInput = dialog.querySelector('#search-query');
  const results = dialog.querySelector('#search-results');
  const searchStatus = dialog.querySelector('#search-status');
  let entriesPromise;
  let restoreFocus;
  let searchVersion = 0;
  function notice(message) {
    const row = document.createElement('li');
    row.className = 'no-results';
    row.textContent = message;
    results.replaceChildren(row);
    searchStatus.textContent = message;
  }
  async function renderSearch() {
    const version = ++searchVersion;
    const terms = searchInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!entriesPromise) {
      notice('Loading search…');
      entriesPromise = fetch('/search-index.json', { credentials: 'same-origin' }).then(response => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      });
    }
    try {
      const entries = await entriesPromise;
      if (version !== searchVersion) return;
      const filtered = terms.length
        ? entries.filter(entry => {
          const haystack = [entry.title, entry.category, entry.text].join(' ').toLowerCase();
          return terms.every(term => haystack.includes(term));
        })
        : entries.filter(entry => entry.category === 'View');
      if (filtered.length === 0) { notice('No matches. Try a different word.'); return; }
      results.replaceChildren();
      for (const entry of filtered) {
        const row = document.createElement('li');
        const link = document.createElement('a');
        const title = document.createElement('strong');
        const category = document.createElement('span');
        if (typeof entry.url !== 'string' || !/^\/(?!\/)/.test(entry.url)) continue;
        link.href = entry.url;
        title.textContent = entry.title;
        category.textContent = entry.category;
        link.append(title, category);
        row.append(link);
        results.append(row);
      }
      searchStatus.textContent = filtered.length + (filtered.length === 1 ? ' result.' : ' results.');
    } catch {
      entriesPromise = undefined;
      if (version === searchVersion) notice('Search is unavailable. Browse Field notes from the navigation.');
    }
  }
  function openSearch() {
    if (!dialog.open) {
      restoreFocus = document.activeElement;
      searchInput.value = '';
      dialog.showModal();
      renderSearch();
    }
    searchInput.focus();
  }
  trigger.addEventListener('click', openSearch);
  dialog.querySelector('.search-close').addEventListener('click', () => dialog.close());
  searchInput.addEventListener('input', renderSearch);
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    searchVersion++;
    if (restoreFocus instanceof HTMLElement) restoreFocus.focus();
  });
  dialog.addEventListener('keydown', event => {
    const links = [...results.querySelectorAll('a')];
    if (!links.length) return;
    const current = links.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' && (current >= 0 || event.target === searchInput)) {
      event.preventDefault();
      links[Math.min(current + 1, links.length - 1)].focus();
    } else if (event.key === 'ArrowUp' && current >= 0) {
      event.preventDefault();
      (links[current - 1] || searchInput).focus();
    } else if (event.key === 'Enter' && event.target === searchInput) {
      event.preventDefault();
      links[0].click();
    }
  });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
  });
  if (/Mac|iPhone|iPad/.test(navigator.platform)) trigger.querySelector('kbd').textContent = '⌘ K';
})();
