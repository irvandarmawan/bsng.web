# BSNG. — Chapter 01

Situs statis untuk **The Core Anthem**. Dibangun dengan Astro 7, CSS tulisan tangan, modul interaksi TypeScript ringan tanpa dependency eksternal (`src/scripts/interactions.ts`), serta dukungan **Progressive Web App (PWA)**.
Situs brand di root `https://bsng.pediaversal.my.id/`, dashboard internal di `https://bsng.pediaversal.my.id/dashboard/`.

## Mulai

```bash
npm install
npm run dev      # http://localhost:4321/ (situs brand) · /dashboard/ (dashboard)
npm run build    # hasil statis di dist/
npm run preview  # port 4322, URL sama seperti dev
npx wrangler deploy  # deploy Cloudflare Worker + Static Assets (wrangler.jsonc)
```

## Fitur Utama

- **Editorial & Kinetic Brutalist**: palet tetap (`#0a0a0a`, `#ffffff`, `#e60000`, `#808080`), tipografi `Anton` + `JetBrains Mono` self-hosted, dan sudut `0px`.
- **Animasi & Interaktivitas** (menghormati `prefers-reduced-motion: reduce`):
  - Preloader curtain per sesi, scroll progress bar, dan custom crosshair cursor (desktop).
  - Scroll-reveal (`IntersectionObserver`), kinetic marquee band, dan visualizer `EqBars`.
  - Lookbook switcher di hero, lightbox inspektor foto, `SizePicker` sinkron dengan `SizeTable`, accordion FAQ, dan drawer navigasi mobile.
- **PWA (Installable & Offline-capable)**:
  - `public/manifest.webmanifest`, ikon `192px` / `512px` / `maskable` / `apple-touch-icon` di `public/icons/`.
  - Service Worker `public/sw.js` (pre-cache aset inti, *Network-First* untuk navigasi, *Cache-First* untuk aset statis, melewati `/dashboard/`).
  - Tombol `INSTALL APP` di footer ketika `beforeinstallprompt` tersedia.

## Isi folder

```text
bsng.web/
├─ AGENTS.md                  instruksi proyek & aturan brand
├─ wrangler.jsonc             konfigurasi Cloudflare Worker + Static Assets
├─ docs/                      sumber kebenaran: brief, brand, konten, desain, teknis
├─ public/
│  ├─ fonts/ images/ logo/    aset situs brand: font woff2, foto produk, logo SVG
│  ├─ icons/                  ikon PWA (192, 512, maskable-512, apple-touch-icon)
│  ├─ manifest.webmanifest    manifest PWA
│  ├─ sw.js                   service worker offline & cache
│  ├─ _headers, _redirects    aturan header cache & redirect Cloudflare
│  ├─ favicon.svg, og.jpg     aset situs brand
│  ├─ robots.txt              aturan crawler domain
│  └─ sitemap.xml             peta URL situs brand
├─ src/
│  ├─ config/site.ts          harga, URL Shopee, kontak, sosial — satu tempat
│  ├─ config/base.ts          prefiks situs brand ('/')
│  ├─ layouts/Base.astro      <head>, meta PWA, preloader, nav, footer
│  ├─ components/             Wordmark, Nav, Footer, Button, Section, SpecList,
│  │                          SizeTable, SizePicker, PhotoSlot, Marquee, EqBars
│  ├─ pages/
│  │  ├─ index.astro          halaman utama Chapter 01 (root)
│  │  ├─ chapter01/index.astro halaman detail produk, ukuran, FAQ, lightbox
│  │  ├─ manifesto.astro      halaman manifesto brand
│  │  ├─ dashboard/           dashboard internal (/dashboard/, noindex)
│  │  └─ 404.astro            halaman 404
│  ├─ scripts/interactions.ts animasi scroll, switcher, lightbox, size picker, PWA
│  └─ styles/                 tokens.css, global.css
└─ dist/                      hasil build (jangan diedit)
```

## Dokumen

| File | Isi |
| :--- | :--- |
| `docs/00-brief.md` | kenapa situs ini ada, untuk siapa, tugas yang harus selesai |
| `docs/01-brand.md` | warna, tipografi, aturan logo, tone |
| `docs/02-arsitektur.md` | stack, base path, komponen |
| `docs/03-konten.md` | **semua copy final** — sumber teks brand |
| `docs/04-desain.md` | grid, skala tipe, aturan visual |
| `docs/05-teknis.md` | performa, SEO, aksesibilitas |
| `docs/06-rencana-kerja.md` | status + sisa tugas |
| `docs/07-deploy.md` | deploy Cloudflare, header, verifikasi |
| `docs/08-aset.md` | daftar aset & foto |

## Status

Seluruh halaman (`/`, `/chapter01/`, `/manifesto/`, `/dashboard/`, `/404.html`), animasi interaktif, dan dukungan PWA sudah terpasang dan `npm run build` lulus bersih.
