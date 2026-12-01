// Satu-satunya tempat data bisnis. Komponen mengimpor dari sini.
// Kontak via Instagram DM (@bsng.co); WhatsApp sengaja tidak dipakai.

export const SITE = {
  name: 'BSNG.',
  tagline: 'MAXIMUM NOISE.',
  chapter: '01',
  product: 'The Core Anthem',
  price: 159000,
  priceLabel: 'Rp159.000',

  // Marketplace links (isi URL produk/toko untuk mengaktifkan tombol secara otomatis)
  shopeeProductUrl: 'https://id.shp.ee/pSwj3kid',
  shopeeShopUrl: 'https://id.shp.ee/fVxko2kt',
  tokopediaProductUrl:
    'https://www.tokopedia.com/bsng/bsng-t-shirt-the-core-anthem-dengan-desain-maximum-noise-untuk-pria-dan-wanita-1738672772342974150',
  tokopediaShopUrl: 'https://www.tokopedia.com/bsng',
  tiktokShopProductUrl:
    'https://shop-id.tokopedia.com/view/product/1738672772342974150?encode_params=MIIBPwQMHB2JnkP9Rd--hG0IBIIBG9LHiRYGBfbScWgR4a1hUGJ7zH-R9fjOg1N5Pngub30vFcqHpMyY0MfthAh8Hywyhs1d3_tA5xHP8h-Rz82OgIIf1hN2dGqPwwl7p4HLmL8CKNzsH156iuvKQPtpcfqw6MUH_9cqjujjPX4E668Nu8bk1qofN5IhBlAnnRy8aX_EUdgHfcHfxjzIUDQ85sAhMoFk-Y-C7LkcAI4vDfuDoXTv888S6tqFMgpAuxzSjNB5ip16Bu8kIyQOXEMixEjQWS8dnAZWCnauSP6P1DxPT6Cx6IiFX-mTxAWgYVw66e6J1_sdKGffeSUoL0pEM8OcOyxbaEb0yN6W32W3NPky7xus5DRC0ldtEVfzchx6BOGsEeDPllxkuC91qc8EEJ36vKjpQz5RtpX-UgJauN0%3D',
  tiktokShopUrl:
    'https://shop-id.tokopedia.com/view/product/1738672772342974150?encode_params=MIIBPwQMHB2JnkP9Rd--hG0IBIIBG9LHiRYGBfbScWgR4a1hUGJ7zH-R9fjOg1N5Pngub30vFcqHpMyY0MfthAh8Hywyhs1d3_tA5xHP8h-Rz82OgIIf1hN2dGqPwwl7p4HLmL8CKNzsH156iuvKQPtpcfqw6MUH_9cqjujjPX4E668Nu8bk1qofN5IhBlAnnRy8aX_EUdgHfcHfxjzIUDQ85sAhMoFk-Y-C7LkcAI4vDfuDoXTv888S6tqFMgpAuxzSjNB5ip16Bu8kIyQOXEMixEjQWS8dnAZWCnauSP6P1DxPT6Cx6IiFX-mTxAWgYVw66e6J1_sdKGffeSUoL0pEM8OcOyxbaEb0yN6W32W3NPky7xus5DRC0ldtEVfzchx6BOGsEeDPllxkuC91qc8EEJ36vKjpQz5RtpX-UgJauN0%3D',
  // WhatsApp: tidak ada (kontak via Instagram DM @bsng.co)
  whatsapp: '',

  // Kredit pembuat situs
  poweredBy: { label: 'www.pediaversal.my.id', href: 'https://www.pediaversal.my.id' },

  social: {
    instagram: 'https://instagram.com/bsng.co',
    tiktok: 'https://tiktok.com/@bsng.co',
    x: 'https://x.com/bsng.co',
  },
} as const;

export const hasShopee = SITE.shopeeProductUrl.length > 0;
export const hasTokopedia = SITE.tokopediaProductUrl.length > 0;
export const hasTikTokShop = SITE.tiktokShopProductUrl.length > 0;
export const hasWhatsApp = SITE.whatsapp.length > 0;
export const contactLink = SITE.social.instagram; // DM IG pengganti WA
export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const SIZES = [
  { size: 'S', chest: 45, length: 66 },
  { size: 'M', chest: 48, length: 68 },
  { size: 'L', chest: 50, length: 70 },
  { size: 'XL', chest: 52, length: 73 },
  { size: 'XXL', chest: 54, length: 75 },
] as const;
