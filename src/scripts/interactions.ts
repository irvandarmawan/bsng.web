// Sistem gerak BSNG. — tanpa dependency, tanpa framework.
// Semua perilaku jatuh ke no-op kalau `prefers-reduced-motion: reduce`.
// Diekspor sebagai modul JS lalu diimpor <Base.astro> supaya Astro menaruhnya
// sebagai <script type="module"> sekali per halaman.

const REDUCED = '(prefers-reduced-motion: reduce)';

// Satu sumber angka bisnis. Dipakai sebagai fallback dimensi bila baris tabel
// tidak ada di halaman (mis. SizePicker tanpa SizeTable).
import { SIZES } from '../config/site';

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCED).matches;

const $ = <T extends Element = Element>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector<T>(sel);

const $$ = <T extends Element = Element>(sel: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(sel));

/* -------------------------------------------------------------------------- */
/* 1. Preloader + scroll progress + reveal                                     */
/* -------------------------------------------------------------------------- */

const PRELOADER_MIN = 750;

function bootPreloader() {
  const pre = $('#preloader');

  if (!pre) {
    document.documentElement.classList.add('is-loaded');
    return;
  }

  const counter = $('[data-pre-count]', pre);
  const start = performance.now();
  let value = 0;

  const paint = () => {
    if (counter) counter.textContent = String(Math.min(100, Math.round(value))).padStart(3, '0');
  };

  const tick = (now: number) => {
    const elapsed = now - start;
    const progress = Math.min(1, elapsed / PRELOADER_MIN);
    value = progress < 0.8 ? progress / 0.8 * 82 : 82 + (progress - 0.8) / 0.2 * 18;
    paint();

    if (progress < 1) {
      requestAnimationFrame(tick);
      return;
    }

    value = 100;
    paint();
    document.documentElement.classList.add('is-loaded');

    window.setTimeout(() => {
      pre.classList.add('is-done');
      document.body.classList.add('pre-done');
      window.setTimeout(() => pre.remove(), 700);
    }, 180);
  };

  if (reducedMotion()) {
    document.documentElement.classList.add('is-loaded');
    pre.remove();
    return;
  }

  requestAnimationFrame(tick);
}

function bootScrollProgress() {
  const bar = $('#scroll-progress');

  if (!bar) return;

  let raf = 0;

  const update = () => {
    raf = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };

  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

function bootReveal() {
  const nodes = $$<HTMLElement>('[data-reveal], [data-reveal-line]');

  if (!nodes.length) return;

  if (reducedMotion() || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in'));
    return;
  }

  document.documentElement.classList.add('js-reveal');

  $$('[data-stagger]').forEach((group) => {
    const step = Number(group.getAttribute('data-stagger')) || 70;
    $$<HTMLElement>('[data-reveal], [data-reveal-line]', group).forEach((el, i) => {
      if (!el.style.getPropertyValue('--delay')) {
        el.style.setProperty('--delay', `${i * step}ms`);
      }
    });
  });

  const reveal = (el: Element) => {
    el.classList.add('is-in');
  };

  const sweep = () => {
    const limit = window.innerHeight * 0.98;
    nodes.forEach((n) => {
      if (n.classList.contains('is-in')) return;
      const rect = n.getBoundingClientRect();
      if (rect.top <= limit) reveal(n);
    });
  };

  requestAnimationFrame(sweep);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -2% 0px', threshold: 0.01 },
  );

  nodes.forEach((n) => io.observe(n));

  window.addEventListener('scroll', sweep, { passive: true });
  window.setTimeout(() => {
    nodes.forEach(reveal);
  }, 1800);
}

/* -------------------------------------------------------------------------- */
/* 2. Cursor brutalist                                                         */
/* -------------------------------------------------------------------------- */

function bootCursor() {
  const fine = window.matchMedia('(pointer: fine)').matches;

  if (!fine || reducedMotion()) return;

  const node = document.createElement('div');
  node.className = 'cursor is-hidden';
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML =
    '<span class="cursor__box"><span class="cursor__label"></span></span><span class="cursor__dot"></span>';
  document.body.appendChild(node);
  document.body.classList.add('has-cursor');

  const box = $<HTMLElement>('.cursor__box', node)!;
  const label = $<HTMLElement>('.cursor__label', node)!;

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let x = tx;
  let y = ty;
  let active = false;
  let visible = false;
  let raf = 0;

  const render = () => {
    x += (tx - x) * 0.22;
    y += (ty - y) * 0.22;
    node.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    box.style.transform = `translate3d(${(tx - x).toFixed(2)}px, ${(ty - y).toFixed(2)}px, 0)`;

    if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) {
      raf = requestAnimationFrame(render);
    } else {
      raf = 0;
    }
  };

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(render);
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      tx = e.clientX;
      ty = e.clientY;

      if (!visible) {
        visible = true;
        node.classList.remove('is-hidden');
      }

      kick();
    },
    { passive: true },
  );

  document.addEventListener('pointerdown', () => node.classList.add('is-down'));
  document.addEventListener('pointerup', () => node.classList.remove('is-down'));

  document.addEventListener('pointerleave', () => {
    visible = false;
    node.classList.add('is-hidden');
  });

  const setActive = (el: Element | null) => {
    const target = el?.closest?.('[data-cursor]') as HTMLElement | null;
    const next = target !== null && target !== undefined;

    if (next === active) return;

    active = next;
    node.classList.toggle('is-active', active);
    label.textContent = active ? (target?.dataset.cursor || 'BUKA') : '';
  };

  document.addEventListener('pointerover', (e) => setActive(e.target as Element));
  document.addEventListener('pointerout', (e) => {
    const to = (e as PointerEvent).relatedTarget as Element | null;
    if (!to || !to.closest?.('[data-cursor]')) setActive(null);
  });

  kick();
}

/* -------------------------------------------------------------------------- */
/* 3. Nav: drawer mobile                                                       */
/* -------------------------------------------------------------------------- */

function bootDrawer() {
  const toggle = $<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = $('#menu-drawer');

  if (!toggle || !drawer) return;

  const label = $<HTMLElement>('[data-menu-label]', toggle);
  const close = () => {
    drawer.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (label) label.textContent = 'MENU';
    document.body.style.removeProperty('overflow');
  };

  const open = () => {
    drawer.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    if (label) label.textContent = 'TUTUP';
    document.body.style.overflow = 'hidden';
  };

  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') close();
    else open();
  });

  drawer.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 640 && drawer.classList.contains('is-open')) close();
  });
}

/* -------------------------------------------------------------------------- */
/* 4. Hero lookbook switcher                                                   */
/* -------------------------------------------------------------------------- */

interface LookFrame {
  src: string;
  alt: string;
  caption: string;
}

function bootLookbook() {
  const root = $<HTMLElement>('[data-lookbook]');

  if (!root) return;

  const tabs = $$<HTMLButtonElement>('[data-look-tab]', root);
  const frame = $<HTMLElement>('[data-look-frame]', root);
  const img = $<HTMLImageElement>('[data-look-img]', root);
  const cap = $<HTMLElement>('[data-look-caption]', root);
  const counter = $<HTMLElement>('[data-look-count]', root);

  if (!tabs.length || !img || !frame) return;

  const frames: LookFrame[] = tabs.map((tab) => ({
    src: tab.dataset.src || '',
    alt: tab.dataset.alt || '',
    caption: tab.dataset.caption || '',
  }));

  let index = 0;
  let timer = 0;
  let locked = false;

  frames.forEach((f) => {
    const pre = new Image();
    pre.src = f.src;
  });

  const paint = (next: number, animate = true, announce = false) => {
    index = (next + frames.length) % frames.length;
    const data = frames[index];

    img.alt = data.alt;
    img.src = data.src;

    if (animate && !reducedMotion()) {
      img.classList.remove('is-swap');
      void img.offsetWidth;
      img.classList.add('is-swap');
    } else {
      img.classList.remove('is-swap');
    }

    if (cap) cap.textContent = data.caption;
    if (cap) {
      if (announce) cap.setAttribute('aria-live', 'polite');
      else cap.removeAttribute('aria-live');
    }
    if (counter) counter.textContent = String(index + 1).padStart(2, '0');

    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
      tab.tabIndex = i === index ? 0 : -1;
    });
  };

  const stop = () => {
    locked = true;
    if (timer) {
      window.clearInterval(timer);
      timer = 0;
    }
  };

  const start = () => {
    if (reducedMotion() || locked || timer) return;
    timer = window.setInterval(() => paint(index + 1, true, false), 4500);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      stop();
      paint(i, true, true);
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = (i + dir + tabs.length) % tabs.length;
      stop();
      paint(next, true, true);
      tabs[next].focus();
    });
  });

  frame.addEventListener('pointerenter', stop);
  root.addEventListener('focusin', stop);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    } else {
      start();
    }
  });

  paint(0, false);
  start();
}

/* -------------------------------------------------------------------------- */
/* 4b. Catalog Filter, Search & Sort (/katalog/)                              */
/* -------------------------------------------------------------------------- */

function bootCatalogFilter() {
  const root = $<HTMLElement>('[data-catalog-filter-root]');
  if (!root) return;

  const buttons = $$<HTMLButtonElement>('[data-filter-btn]', root);
  const items = $$<HTMLElement>('[data-filter-item]', root);
  const searchInput = $<HTMLInputElement>('[data-catalog-search]', root);
  const sortSelect = $<HTMLSelectElement>('[data-catalog-sort]', root);
  const emptyNotice = $<HTMLElement>('[data-catalog-empty]', root);
  const gridContainer = $<HTMLElement>('.cat-grid', root);

  if (!items.length) return;

  let activeCategory = 'semua';
  let searchQuery = '';
  let sortMode = 'drop';

  const applyFilterAndSort = () => {
    let visibleCount = 0;

    const filtered = items.filter((item) => {
      const itemCat = item.dataset.category || '';
      const itemName = item.dataset.name || '';
      const matchCat = activeCategory === 'semua' || itemCat.toLowerCase() === activeCategory.toLowerCase();
      const matchSearch = !searchQuery || itemName.includes(searchQuery.toLowerCase());
      const match = matchCat && matchSearch;

      item.style.display = match ? '' : 'none';
      if (match) visibleCount++;
      return match;
    });

    if (gridContainer) {
      // Sorting
      const sorted = [...filtered].sort((a, b) => {
        const orderA = Number(a.dataset.order) || 0;
        const orderB = Number(b.dataset.order) || 0;
        const nameA = a.dataset.name || '';
        const nameB = b.dataset.name || '';

        if (sortMode === 'name') {
          return nameA.localeCompare(nameB);
        } else if (sortMode === 'newest') {
          return orderB - orderA;
        } else {
          // default 'drop'
          return orderA - orderB;
        }
      });

      sorted.forEach((el) => gridContainer.appendChild(el));
    }

    if (emptyNotice) {
      emptyNotice.hidden = visibleCount > 0;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filterBtn || 'semua';
      buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      applyFilterAndSort();
    });
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value.trim();
    applyFilterAndSort();
  });

  sortSelect?.addEventListener('change', () => {
    sortMode = sortSelect.value;
    applyFilterAndSort();
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Size selector sinkron tabel                                              */
/* -------------------------------------------------------------------------- */

function bootSizeSelector() {
  $$<HTMLElement>('[data-size-root]').forEach((root) => {
    const buttons = $$<HTMLButtonElement>('[data-size-btn]', root);
    const rows = $$<HTMLTableRowElement>('tr[data-size-row]', root);
    const out = $<HTMLElement>('[data-size-readout]', root);
    const outLabel = $<HTMLElement>('[data-size-label]', root);
    const cta = $<HTMLElement>('[data-size-cta]');
    const ctaTpl = cta?.dataset.ctaTpl || '';

    if (!buttons.length) return;

    const select = (size: string) => {
      const preset = SIZES.find((row) => row.size === size);
      const row = rows.find((r) => r.dataset.sizeRow === size);
      const chest = row?.dataset.chest ?? (preset ? String(preset.chest) : '—');
      const length = row?.dataset.length ?? (preset ? String(preset.length) : '—');

      buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.sizeBtn === size ? 'true' : 'false'));

      rows.forEach((r) => {
        const on = r.dataset.sizeRow === size;
        r.classList.toggle('is-active', on);
        $$('th, td', r).forEach((cell) => cell.classList.toggle('is-active', on));
      });

      if (out) {
        out.innerHTML = `<span class="size-readout__val">${size}</span><span class="size-readout__x">/</span><span class="size-readout__val">${chest} × ${length} cm</span>`;
      }
      if (outLabel) {
        outLabel.innerHTML = `Lebar dada <span class="size-readout__val">${chest} cm</span> <span class="size-readout__x">×</span> Panjang badan <span class="size-readout__val">${length} cm</span>`;
      }

      if (cta && ctaTpl) {
        cta.textContent = ctaTpl.replace('%s', size);
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => select(btn.dataset.sizeBtn || 'M'));
    });

    rows.forEach((row) => {
      row.addEventListener('click', () => {
        const size = row.dataset.sizeRow;
        if (size) select(size);
      });
    });

    const preset = new URLSearchParams(window.location.search).get('size');
    const initial =
      preset && buttons.some((b) => b.dataset.sizeBtn === preset)
        ? preset
        : buttons.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.sizeBtn ||
          buttons[0].dataset.sizeBtn ||
          'M';

    select(initial);
  });
}

/* -------------------------------------------------------------------------- */
/* 6. Lightbox / photo inspector                                              */
/* -------------------------------------------------------------------------- */

function bootLightbox() {
  const box = $('#lightbox');

  if (!box) return;

  const triggers = $$<HTMLElement>('[data-lightbox]');
  const img = $<HTMLImageElement>('[data-lb-img]', box);
  const cap = $<HTMLElement>('[data-lb-caption]', box);
  const idx = $<HTMLElement>('[data-lb-index]', box);
  const prev = $<HTMLButtonElement>('[data-lb-prev]', box);
  const next = $<HTMLButtonElement>('[data-lb-next]', box);
  const closeBtn = $<HTMLButtonElement>('[data-lb-close]', box);

  if (!triggers.length || !img) return;

  let current = 0;
  let opener: HTMLElement | null = null;

  const getItems = () =>
    triggers.map((t) => {
      const childImg = t.querySelector('img');
      const src = t.dataset.src || childImg?.getAttribute('src') || '';
      const alt = t.dataset.alt || childImg?.getAttribute('alt') || '';
      const caption =
        t.dataset.caption ||
        t.closest('figure')?.querySelector('figcaption')?.textContent?.trim() ||
        childImg?.getAttribute('alt') ||
        '';
      return { src, alt, caption };
    });

  const paint = (i: number, animate = true) => {
    const items = getItems();
    current = (i + items.length) % items.length;
    const item = items[current];
    img.src = item.src;
    img.alt = item.alt;
    img.classList.remove('is-swap');
    if (animate && !reducedMotion()) {
      void img.offsetWidth;
      img.classList.add('is-swap');
    }
    if (cap) cap.textContent = item.caption;
    if (idx) idx.textContent = `${String(current + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  };

  const open = (i: number, from: HTMLElement | null) => {
    opener = from;
    paint(i);
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lb-open');
    (closeBtn || box).focus();
  };

  const close = () => {
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lb-open');
    opener?.focus();
  };

  triggers.forEach((t, i) => {
    if (!t.getAttribute('role')) t.setAttribute('role', 'button');
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '0');

    t.addEventListener('click', (e) => {
      e.preventDefault();
      open(i, t);
    });
    t.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(i, t);
      }
    });
  });

  prev?.addEventListener('click', () => paint(current - 1));
  next?.addEventListener('click', () => paint(current + 1));
  closeBtn?.addEventListener('click', close);

  box.addEventListener('click', (e) => {
    if (e.target === box || (e.target as Element).classList.contains('lightbox__stage')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
    if (e.key === 'ArrowRight') paint(current + 1);
    if (e.key === 'ArrowLeft') paint(current - 1);
  });
}

/* -------------------------------------------------------------------------- */
/* 7. Accordion FAQ                                                            */
/* -------------------------------------------------------------------------- */

function bootAccordion() {
  $$<HTMLElement>('[data-acc]').forEach((root) => {
    const heads = $$<HTMLButtonElement>('[data-acc-head]', root);

    heads.forEach((head) => {
      const panel = document.getElementById(head.getAttribute('aria-controls') || '');

      if (!panel) return;

      head.addEventListener('click', () => {
        const isOpen = head.getAttribute('aria-expanded') === 'true';
        head.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        panel.classList.toggle('is-open', !isOpen);
        panel.hidden = false;
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 8. Angka kinetic pada tab lookbook: keyboard hint                           */
/* -------------------------------------------------------------------------- */

function bootKeyNav() {
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = $('.drawer.is-open [data-menu-toggle]');
    if (open) (open as HTMLElement).focus();
  });
}

/* -------------------------------------------------------------------------- */
/* 9. PWA: service worker + tombol install                                     */
/* -------------------------------------------------------------------------- */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice?: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;

function initPwa() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        /* mode privat / browser lama: tanpa offline, situs tetap jalan */
      });
    });
  }

  const buttons = $$<HTMLButtonElement>('[data-pwa-install]');

  const reveal = (show: boolean) => {
    buttons.forEach((btn) => {
      btn.hidden = !show;
    });
  };

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    reveal(true);
  });

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!deferredPrompt) {
        reveal(false);
        return;
      }

      const prompt = deferredPrompt;
      deferredPrompt = null;
      reveal(false);

      try {
        await prompt.prompt();
        await prompt.userChoice;
      } catch (error) {
        /* dibatalkan pengguna: abaikan */
      }
    });
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    reveal(false);
  });

  if (window.matchMedia('(display-mode: standalone)').matches) reveal(false);
}

/* -------------------------------------------------------------------------- */

let booted = false;

export function boot() {
  if (booted) return;
  booted = true;

  const steps: Array<() => void> = [
    bootPreloader,
    bootScrollProgress,
    bootCursor,
    bootReveal,
    bootDrawer,
    bootLookbook,
    bootCatalogFilter,
    bootSizeSelector,
    bootLightbox,
    bootAccordion,
    bootKeyNav,
    initPwa,
  ];

  for (const step of steps) {
    try {
      step();
    } catch (err) {
      console.error('[BSNG boot]', err);
    }
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}
