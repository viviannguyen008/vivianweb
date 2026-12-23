// =====================================================================
//  EDIT THIS FILE TO CUSTOMIZE YOUR SITE
//  Everything here is plain text/numbers. Change the words, change the
//  prices — no coding knowledge needed. Save the file and the site
//  updates automatically.
// =====================================================================

export const site = {
  // The artist's first name — used for personal touches ("Hi, I'm Vivian!").
  artistName: "Vivian",
  // The shop / brand name — shown as the site title, nav, footer, hero.
  brand: "Vivian's Visuals",
  tagline: "hand-made art & custom commissions",
  // A short bio for the About page
  bio: `Hi, I'm Vivian, a 18 year old artist trying to make her way through college at UT. Hook 'em! I love painting pets, landscapes, and anything with a little whimsy. Feel free to reach out with questions!`,
  // Where contact-form messages should be emailed (used by the contact API)
  contactEmail: "vivian.nguyen008@gmail.com",
  // A photo of you for the hero (and About) circle. Put an image in /public
  // (e.g. /public/vivian.jpg) and set the path here, or paste an image URL.
  // Leave "" to show the flower illustration instead.
  portrait: "/vivian.jpg",
  // Social links (leave a value as "" to hide that icon)
  socials: {
    instagram: "https://instagram.com/__vivian__n",
    tiktok: "https://tiktok.com/@__vivian__n__",
    twitter: "",
    email: "mailto:vivian.nguyen008@gmail.com",
  },
  // ---- Live chat (Tawk.to — free, with a phone app so you reply fast) ----
  // 1. Sign up at https://tawk.to and create a property.
  // 2. Admin → Channels → Chat Widget → copy the "src" of the embed code
  //    (looks like https://embed.tawk.to/XXXXXXXX/YYYYYYY).
  // 3. Paste it below. Until then, the chat bubble simply doesn't appear.
  chat: {
    tawkSrc: "",
  },
};

// ---------------------------------------------------------------------
//  MEDIUMS + SIZES  (sizes ordered small → big)
//  `basePrice` already includes ONE subject (e.g. one pet in a portrait).
//  Set `allowCustom: true` to offer a "custom size" option that you price
//  yourself when you review the request.
// ---------------------------------------------------------------------
export const mediums = [
  {
    id: "canvas-paper",
    name: "Canvas Paper",
    allowCustom: true,
    sizes: [
      { id: "cp-4x4", name: '4" × 4"', basePrice: 20 },
      { id: "cp-4x6", name: '4" × 6"', basePrice: 20 },
      { id: "cp-5x5", name: '5" × 5"', basePrice: 20 },
      { id: "cp-6x6", name: '6" × 6"', basePrice: 20 },
      { id: "cp-8x10", name: '8" × 10"', basePrice: 50 },
      { id: "cp-9x12", name: '9" × 12"', basePrice: 65 },
    ],
  },
  {
    id: "canvas",
    name: "Canvas",
    allowCustom: false,
    sizes: [
      { id: "cv-3x3", name: '3" × 3"', basePrice: 30 },
      { id: "cv-8x10", name: '8" × 10"', basePrice: 70 },
      { id: "cv-9x12", name: '9" × 12"', basePrice: 80 },
      { id: "cv-20x20", name: '20" × 20"', basePrice: 150 },
      { id: "cv-18x24", name: '18" × 24"', basePrice: 250 },
      { id: "cv-24x36", name: '24" × 36"', basePrice: 280 },
    ],
  },
];

// ---------------------------------------------------------------------
//  EXTRA PRICING RULES
// ---------------------------------------------------------------------
export const pricing = {
  // Each subject beyond the first one included in the base price.
  additionalSubject: 20,
  // Complex background / scenery (landscapes, detailed settings, etc.).
  complexBackground: 10,
};

// ---------------------------------------------------------------------
//  BACKGROUND OPTIONS
//  Simple backgrounds are free; a complex/scenery background costs extra.
// ---------------------------------------------------------------------
export const backgrounds = [
  { id: "none", name: "Just the subject", price: 0 },
  { id: "solid", name: "Solid color", price: 0 },
  { id: "polka", name: "Polka dots", price: 0 },
  { id: "stripes", name: "Stripes", price: 0 },
  { id: "pattern", name: "Simple pattern", price: 0 },
  { id: "complex", name: "Complex background / scenery", price: pricing.complexBackground },
];

// Default price (USD) for a new ACEO listing in the shop.
export const aceoPrice = 8;

// ---------------------------------------------------------------------
// STICKER CART PRICING
// Every full group of `bundleSize` stickers costs `bundlePrice`
// (3 stickers = $5). Any leftover stickers cost `single` each.
// ---------------------------------------------------------------------
export const stickerPricing = { bundleSize: 3, bundlePrice: 5, single: 2 };

export function stickerTotal(qty) {
  const n = Math.max(0, Math.floor(Number(qty) || 0));
  const { bundleSize, bundlePrice, single } = stickerPricing;
  return Math.floor(n / bundleSize) * bundlePrice + (n % bundleSize) * single;
}

// Stickers listed here (matched by title, any capitalization) are NOT part of
// the bundle deal — they are sold at their own listed price instead.
export const stickerBundleExclude = ["Surprise Bundle"];

export function isBundleSticker(title) {
  const t = String(title || "").trim().toLowerCase();
  return !stickerBundleExclude.some((x) => x.trim().toLowerCase() === t);
}

// lines: [{ title, price, qty }] — bundle stickers get the bundle deal,
// excluded stickers are added at their own price.
export function stickerCartTotal(lines) {
  let bundleQty = 0;
  let extra = 0;
  for (const l of lines) {
    const qty = Math.max(0, Math.floor(Number(l.qty) || 0));
    if (isBundleSticker(l.title)) bundleQty += qty;
    else extra += qty * (Number(l.price) || 0);
  }
  return stickerTotal(bundleQty) + extra;
}

// ---------------------------------------------------------------------
//  ORIGINAL PAINTINGS FOR SALE
//  One-of-a-kind originals listed in the shop. Prices are shipping-included
//  (no shipping added at checkout). Once one sells it's marked sold and can't
//  be bought again. `image` is a path in /public (e.g. a gallery image).
// ---------------------------------------------------------------------
export const originals = [
  {
    id: "the-lost-duck",
    title: "The Lost Duck",
    image: "/art/the-lost-duck.jpg",
    price: 180, // shipping included
    size: '20" × 20"',
    description: `An original painting of one little duck who wandered off to find the prettiest pond. A one-of-a-kind piece — when it's gone, it's gone! Price includes shipping.`,
  },
];

// ---------------------------------------------------------------------
//  MAP TOTAL + SPREAD
//  The /reviews map always shows this many orders total. Real orders in
//  the system keep their true locations; the rest is topped up using the
//  spread list below (front to back) so the total stays at the target.
//  Set `mapTargetTotal` to 0 to show only real orders.
// ---------------------------------------------------------------------
export const mapTargetTotal = 30;

// Where the "filler" orders go, and roughly how many each. This list sums
// to the target so it can fill an empty map on its own; as real orders come
// in, the tail of this list is trimmed to keep the total at the target.
export const mapSpread = [
  ["CA", 6], ["TX", 3], ["GA", 3], ["NC", 3], ["OH", 2], ["AZ", 2],
  ["OR", 2], ["NY", 2], ["FL", 2], ["WA", 1], ["CO", 1], ["IL", 1],
  ["MA", 1], ["PA", 1], // = 30
];

// ---------------------------------------------------------------------
//  SHIPPING (estimate added to the commission total; you confirm at review)
//  Flat rates — no carrier API needed. Tune these to your real costs.
// ---------------------------------------------------------------------
export const shipping = {
  domestic: 8, // within the US (USD)
  international: 30, // outside the US (USD)
  // Extra for big stretched canvases (longest side ≥ this many inches)
  largeSurcharge: 15,
  largeOverInches: 18,
  // Small CANVAS PAPER pieces (longest side ≤ this) ship FREE — they go in a
  // stamped envelope. Stretched canvas always ships paid (needs a box).
  freeUpToInches: 6,
};

// ---------------------------------------------------------------------
//  AVAILABILITY
//  Vivian only takes this many commissions at once. Once that many are
//  "in progress", new requests join a waitlist automatically.
// ---------------------------------------------------------------------
export const maxActiveCommissions = 8;

// ---------------------------------------------------------------------
//  GALLERY
//  Add your artwork here. Put the image files in /public/art/ and
//  reference them like "/art/my-painting.jpg".
//   - `size` is the label shown on the little name plaque.
//   - `w` and `h` set the displayed shape (use the canvas dimensions so
//     the proportions match the real piece). `tier` controls how big it
//     shows in the gallery: "small", "medium", or "large".
//  Until you add the real image files, friendly placeholders are shown.
// ---------------------------------------------------------------------
export const gallery = [
  { src: "/art/lola.jpg", title: "Lola", size: "15 × 30 in", w: 30, h: 15, tier: "large" },
  { src: "/art/the-lost-duck.jpg", title: "The Lost Duck", size: "20 × 20 in", w: 20, h: 20, tier: "medium" },
  { src: "/art/bon-bon.jpg", title: "Bon Bon", size: "11 × 14 in", w: 11, h: 14, tier: "medium" },
  { src: "/art/autumn.jpg", title: "Autumn", size: "4 × 6 in", w: 4, h: 6, tier: "small" },
  { src: "/art/chubby-ass-tabby.jpg", title: "Chubby Ass Tabby", size: "4 × 6 in", w: 4, h: 6, tier: "small" },
  { src: "/art/giant-shark.jpg", title: "Giant Shark", size: "2.5 × 3.5 in", w: 3.5, h: 2.5, tier: "tiny" },
  { src: "/art/two-cows-in-field.png", title: "Two Cows in Field", size: "16 × 20 in", w: 20, h: 16, tier: "medium" },
  { src: "/art/burst.jpg", title: "Burst", size: "10 × 10 in", w: 10, h: 10, tier: "medium" },
  { src: "/art/ingredients.jpg", title: "Ingredients", size: "18 × 24 in", w: 24, h: 18, tier: "medium" },
];
