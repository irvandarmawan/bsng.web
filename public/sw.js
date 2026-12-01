/* BSNG. — Service Worker. Tanpa build step, tanpa dependency.
   Strategi:
   - Navigasi  : Network-First (fallback cache halaman → "/" → "/404.html")
   - Aset statis: Cache-First (/_astro/, /fonts/, /images/, /logo/, /icons/)
   - Lainnya   : Stale-While-Revalidate
   /dashboard/ sengaja dilewati: area internal, tidak boleh disajikan dari cache. */

const CACHE_NAME = 'bsng-pwa-v1';

// Aset inti: cukup untuk membuka situs saat offline.
const PRECACHE_URLS = [
  '/',
  '/chapter01/',
  '/manifesto/',
  '/404.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/fonts/Anton-400.woff2',
  '/fonts/JetBrainsMono-var.woff2',
  '/images/bsng-produk-depan.jpg',
  '/images/bsng-produk-belakang.jpg',
  '/images/bsng-detail-sablon.jpg',
  '/images/bsng-chart-ukuran.jpg',
  '/logo/bsng-logo-primary.svg',
  '/logo/bsng-logo-inverse.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

// Prefiks yang dianggap aset statis (Cache-First).
const STATIC_PREFIXES = ['/_astro/', '/fonts/', '/images/', '/logo/', '/icons/'];

// Path yang tidak pernah disentuh SW.
const BYPASS_PREFIXES = ['/dashboard/'];

const isStaticAsset = (pathname) => STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix));

const isBypassed = (pathname) => BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix));

/* -------------------------------------------------------------------------- */
/* install: pre-cache                                                          */
/* -------------------------------------------------------------------------- */

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      // Satu aset gagal (mis. 404) tidak boleh menggagalkan instalasi SW.
      await Promise.allSettled(
        PRECACHE_URLS.map(async (url) => {
          try {
            const request = new Request(url, { cache: 'reload' });
            const response = await fetch(request);
            if (!response.ok) return;
            await cache.put(url, response);
          } catch (error) {
            /* offline / aset hilang: lewati, akan di-cache saat fetch berikutnya */
          }
        }),
      );

      await self.skipWaiting();
    })(),
  );
});

/* -------------------------------------------------------------------------- */
/* activate: bersihkan cache versi lama                                        */
/* -------------------------------------------------------------------------- */

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.allSettled(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

/* -------------------------------------------------------------------------- */
/* fetch                                                                       */
/* -------------------------------------------------------------------------- */

self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Hanya GET same-origin. POST, request lintas origin, dan rangkaian partial
  // dibiarkan lewat ke jaringan apa adanya.
  if (request.method !== 'GET') return;
  if (request.headers.has('range')) return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (isBypassed(url.pathname)) return;

  // 1. Navigasi halaman: Network-First.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone()).catch(() => {});
          }
          return response;
        } catch (error) {
          const cached = await caches.match(request);
          if (cached) return cached;

          const root = await caches.match('/');
          if (root) return root;

          const fallback = await caches.match('/404.html');
          if (fallback) return fallback;

          return new Response('Offline. Halaman ini belum tersimpan di perangkat.', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          });
        }
      })(),
    );
    return;
  }

  // 2. Aset statis: Cache-First.
  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) return cached;

        try {
          const response = await fetch(request);
          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone()).catch(() => {});
          }
          return response;
        } catch (error) {
          return new Response('', { status: 504, statusText: 'Gateway Timeout' });
        }
      })(),
    );
    return;
  }

  // 3. Sisanya: Stale-While-Revalidate.
  event.respondWith(
    (async () => {
      const cached = await caches.match(request);

      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const cache = caches.open(CACHE_NAME);
            cache.then((c) => c.put(request, response.clone())).catch(() => {});
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        // Perbarui di latar belakang, sajikan yang lama.
        event.waitUntil(network.then(() => {}).catch(() => {}));
        return cached;
      }

      const response = await network;
      return (
        response ||
        new Response('', { status: 504, statusText: 'Gateway Timeout' })
      );
    })(),
  );
});

/* -------------------------------------------------------------------------- */
/* message: izin update langsung dari halaman                                  */
/* -------------------------------------------------------------------------- */

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
