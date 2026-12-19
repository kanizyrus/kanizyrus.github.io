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
  const savedPanel = document.querySelector('[data-saved-list]');
  const savedEmpty = document.querySelector('[data-saved-empty]');
  const bookmarks = [...document.querySelectorAll('[data-save]')];
  const noticeBox = document.querySelector('#notice');
  let timer;
  function toast(message) {
    clearTimeout(timer);
    noticeBox.textContent = message;
    timer = setTimeout(() => { noticeBox.textContent = ''; }, 2200);
  }

  function syncBookmarks() {
    const stored = read(savedKey, []);
    const saved = new Set(Array.isArray(stored) ? stored : []);
    document.querySelector('.saved-link').classList.toggle('has-saves', saved.size > 0);
    for (const button of bookmarks) {
      const active = saved.has(button.dataset.save);
      button.setAttribute('aria-pressed', String(active));
      button.querySelector('span').textContent = active ? 'Saved' : 'Save';
      button.title = active ? 'Remove from saved essays' : 'Save essay';
      button.setAttribute('aria-label', button.title + ' — ' + button.dataset.title);
    }
    if (savedPanel) {
      for (const row of savedPanel.querySelectorAll('[data-note]')) row.hidden = !saved.has(row.dataset.note);
      savedPanel.hidden = !savedPanel.querySelector('[data-note]:not([hidden])');
      savedEmpty.hidden = !savedPanel.hidden;
    }
    return saved;
  }

  for (const button of bookmarks) {
    button.addEventListener('click', () => {
      const saved = syncBookmarks();
      const id = button.dataset.save;
      const removing = saved.delete(id);
      if (!removing) saved.add(id);
      if (!write(savedKey, [...saved])) return toast('This browser does not allow saving notes.');
      syncBookmarks();
      toast(removing ? 'Removed from your reading list.' : 'Added to your reading list.');
      if (savedPanel) {
        const next = savedPanel.querySelector('[data-note]:not([hidden]) [data-save]');
        (next || savedEmpty.querySelector('a')).focus({ preventScroll: true });
      }
    });
  }
  const theme = document.querySelector('#theme');
  function applyAppearance(night = read(themeKey, 'paper') === 'night') {
    if (!theme) return;
    document.body.classList.toggle('night', night);
    theme.querySelector('span').textContent = night ? 'Day' : 'Night';
    theme.setAttribute('aria-label', night ? 'Switch to day mode' : 'Switch to night mode');
  }
  theme?.addEventListener('click', () => {
    const night = !document.body.classList.contains('night');
    applyAppearance(night);
    write(themeKey, night ? 'night' : 'paper');
  });
  function syncPreferences() {
    syncBookmarks();
    applyAppearance();
  }
  syncPreferences();
  window.addEventListener('storage', syncPreferences);
  window.addEventListener('pageshow', event => { if (event.persisted) syncPreferences(); });

  const toggle = document.querySelector('#toggle');
  const nav = document.querySelector('#navigation');
  function openMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    if (open) nav.querySelector('a').focus();
  }
  toggle.addEventListener('click', () => openMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => { if (!event.target.closest('header')) openMenu(false); });
  document.addEventListener('focusin', event => { if (!event.target.closest('header')) openMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      openMenu(false);
      toggle.focus();
    }
  });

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
        link.append(category, title);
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
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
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
    if (dialog.open || event.target.matches('input, textarea, [contenteditable]')) return;
    if (event.key === '/' || (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
  });
})();
