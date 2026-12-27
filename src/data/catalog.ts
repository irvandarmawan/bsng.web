import { SITE } from '../config/site';

export interface ProductImage {
  src: string;
  width: number;
  height: number;
  ratio: '4/5' | '1/1' | '3/4' | '16/9';
  caption: string;
  alt: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: 'Core Series' | 'Terracewear' | 'Sonic Riot';
  tagline: string;
  lead: string;
  description: string;
  frontNote: string;
  backNote: string;
  price: number;
  priceLabel: string;
  material: string;
  fit: string;
  color: string;
  printFinish: string;
  production: string;
  shopeeUrl: string;
  tokopediaUrl: string;
  tiktokShopUrl: string;
  isDirectProductLink: boolean;
  images: ProductImage[];
}

export interface CatalogCategory {
  slug: string;
  name: 'Core Series' | 'Terracewear' | 'Sonic Riot';
  code: string;
  tagline: string;
  description: string;
  status: 'ACTIVE' | 'COMING_SOON';
  coverImage: string;
}

export const CATEGORIES: CatalogCategory[] = [
  {
    slug: 'core-series',
    name: 'Core Series',
    code: 'CAT-01',
    tagline: 'MAXIMUM NOISE.',
    description: 'Seri inti dan identitas dasar BSNG. Minimalis Rebel dalam potongan harian Combed 24s, regular fit, sablon DTF.',
    status: 'ACTIVE',
    coverImage: 'images/katalog/core-anthem/depan.jpg',
  },
  {
    slug: 'terracewear',
    name: 'Terracewear',
    code: 'CAT-02',
    tagline: 'TERRACE & STREET UNIFORM.',
    description: 'Lini BSNG. yang berakar pada kultur tribun, jalanan, dan tipografi keras. Bahan Combed 24s, regular fit, sablon DTF.',
    status: 'ACTIVE',
    coverImage: 'images/katalog/ultras-massimo-rumore/banner.jpg',
  },
  {
    slug: 'sonic-riot',
    name: 'Sonic Riot',
    code: 'CAT-03',
    tagline: 'LOUDER THAN THE ROOM.',
    description: 'Lini berbasis kebisingan visual, tipografi anthem, dan kultur musik keras. Bahan Combed 24s, regular fit, sablon DTF.',
    status: 'ACTIVE',
    coverImage: 'images/katalog/punk-rock/lookbook.jpg',
  },
];

export const CATALOG: CatalogProduct[] = [
  {
    id: '01',
    slug: 'core-anthem',
    code: 'BSNG-01',
    name: 'The Core Anthem',
    category: 'Core Series',
    tagline: 'MAXIMUM NOISE.',
    lead: 'Seragam pergerakan untuk yang bicara tanpa berteriak.',
    description: 'Kaos katun combed 24s, regular fit, Jet Black. Logo BSNG. di dada, MAXIMUM NOISE. di punggung.',
    frontNote: 'Wordmark BSNG. di dada dengan sablon DTF.',
    backNote: 'Tipografi MAXIMUM NOISE. di bawah kerah belakang.',
    price: 159000,
    priceLabel: 'Rp159.000',
    material: '100% Cotton Combed 24s',
    fit: 'Regular fit',
    color: 'Jet Black (#0A0A0A)',
    printFinish: 'DTF premium',
    production: 'Made to order, 1–2 hari kerja',
    shopeeUrl: SITE.shopeeProductUrl,
    tokopediaUrl: SITE.tokopediaProductUrl,
    tiktokShopUrl: SITE.tiktokShopProductUrl,
    isDirectProductLink: true,
    images: [
      {
        src: 'images/katalog/core-anthem/depan.jpg',
        width: 1024,
        height: 1024,
        ratio: '1/1',
        caption: '01 / TAMPAK DEPAN',
        alt: 'Kaos The Core Anthem tampak depan, Jet Black, logo BSNG. di dada',
      },
      {
        src: 'images/katalog/core-anthem/belakang.jpg',
        width: 1024,
        height: 1024,
        ratio: '1/1',
        caption: '02 / TAMPAK BELAKANG',
        alt: 'Kaos The Core Anthem tampak belakang, tulisan MAXIMUM NOISE.',
      },
      {
        src: 'images/katalog/core-anthem/detail.jpg',
        width: 1024,
        height: 1024,
        ratio: '1/1',
        caption: '03 / DETAIL SABLON',
        alt: 'Detail tekstur sablon DTF pada logo BSNG.',
      },
    ],
  },
  {
    id: '02',
    slug: 'ultras-massimo-rumore',
    code: 'BSNG-02',
    name: 'Ultras Massimo Rumore',
    category: 'Terracewear',
    tagline: 'NON SIAMO SOLO TIFOSI.',
    lead: 'Kultur suporter Eropa. Mentah, tegas, minimalis.',
    description: 'Kaos katun combed 24s, regular fit, Jet Black. Grafis Ultras dan Massimo Rumore di depan, manifesto tifosi tiga baris di punggung.',
    frontNote: 'Tipografi gothic Ultras, ilustrasi figur berjaket goggle dengan flare menyala dan megafon di depan dinding bata, serta teks MASSIMO RUMORE.',
    backNote: 'Susunan piramida tiga baris: NON SIAMO SOLO TIFOSI, SIAMO LA VOCE CHE NON MUORE MAI E IL CUORE CHE BATTE PER QUESTI COLORI.',
    price: 159000,
    priceLabel: 'Rp159.000',
    material: '100% Cotton Combed 24s',
    fit: 'Regular fit',
    color: 'Jet Black (#0A0A0A)',
    printFinish: 'DTF premium',
    production: 'Made to order, 1–2 hari kerja',
    shopeeUrl: SITE.shopeeShopUrl,
    tokopediaUrl: SITE.tokopediaShopUrl,
    tiktokShopUrl: SITE.tiktokShopUrl,
    isDirectProductLink: false,
    images: [
      {
        src: 'images/katalog/ultras-massimo-rumore/depan.jpg',
        width: 1080,
        height: 1350,
        ratio: '4/5',
        caption: '01 / TAMPAK DEPAN',
        alt: 'Kaos BSNG Ultras Massimo Rumore tampak depan dengan grafis flare dan megafon',
      },
      {
        src: 'images/katalog/ultras-massimo-rumore/belakang.jpg',
        width: 1080,
        height: 1350,
        ratio: '4/5',
        caption: '02 / TAMPAK BELAKANG',
        alt: 'Kaos BSNG Ultras Massimo Rumore tampak belakang dengan teks manifesto Italia',
      },
      {
        src: 'images/katalog/ultras-massimo-rumore/editorial.jpg',
        width: 1080,
        height: 1350,
        ratio: '4/5',
        caption: '03 / EDITORIAL TUNNEL',
        alt: 'Lookbook Ultras Massimo Rumore di lorong beton',
      },
      {
        src: 'images/katalog/ultras-massimo-rumore/lookbook.jpg',
        width: 1080,
        height: 1350,
        ratio: '4/5',
        caption: '04 / STADIUM LOOKBOOK',
        alt: 'Lookbook Ultras Massimo Rumore depan dan belakang di tribun stadion',
      },
      {
        src: 'images/katalog/ultras-massimo-rumore/banner.jpg',
        width: 1344,
        height: 756,
        ratio: '16/9',
        caption: '05 / WIDE STADIUM',
        alt: 'Banner editorial Ultras Massimo Rumore di malam pertandingan',
      },
    ],
  },
  {
    id: '03',
    slug: 'punk-rock',
    code: 'BSNG-03',
    name: 'Punk Rock',
    category: 'Sonic Riot',
    tagline: 'BORN TO REBEL.',
    lead: 'Dibangun untuk jalanan. Digerakkan kebisingan.',
    description: 'Kaos katun combed 24s, regular fit, Jet Black. Grafis tengkorak PUNK ROCK dan bendera anarki di depan, manifesto jalanan di punggung.',
    frontNote: 'Tulisan melengkung PUNK ROCK di dada atas, ilustrasi tengkorak berbandana merah bertabur stud memegang bendera anarki merah, dengan teks BORN TO REBEL dan BUILT FOR THE STREETS.',
    backNote: 'Dua baris kapital putih di punggung atas: BORN ON THE STREETS, FUELED BY MAXIMUM NOISE.',
    price: 159000,
    priceLabel: 'Rp159.000',
    material: '100% Cotton Combed 24s',
    fit: 'Regular fit',
    color: 'Jet Black (#0A0A0A)',
    printFinish: 'DTF premium',
    production: 'Made to order, 1–2 hari kerja',
    shopeeUrl: SITE.shopeeShopUrl,
    tokopediaUrl: SITE.tokopediaShopUrl,
    tiktokShopUrl: SITE.tiktokShopUrl,
    isDirectProductLink: false,
    images: [
      {
        src: 'images/katalog/punk-rock/lookbook.jpg',
        width: 1200,
        height: 1600,
        ratio: '3/4',
        caption: '01 / STREET LOOKBOOK — TANGGA BETON',
        alt: 'Lookbook kaos BSNG Punk Rock di tangga beton urban, tampak depan dan belakang',
      },
      {
        src: 'images/katalog/punk-rock/lookbook-2.jpg',
        width: 1200,
        height: 1600,
        ratio: '3/4',
        caption: '02 / STREET LOOKBOOK — DINDING POSTER',
        alt: 'Lookbook kaos BSNG Punk Rock di gang dinding bata penuh poster',
      },
      {
        src: 'images/katalog/punk-rock/lookbook-3.jpg',
        width: 1200,
        height: 1600,
        ratio: '3/4',
        caption: '03 / STREET LOOKBOOK — GANG BATA',
        alt: 'Lookbook kaos BSNG Punk Rock di gang bata, tampak depan dan belakang',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): CatalogCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductsByCategory(categoryName: string): CatalogProduct[] {
  return CATALOG.filter((p) => p.category.toLowerCase() === categoryName.toLowerCase());
}
