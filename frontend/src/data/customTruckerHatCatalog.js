// Supplier controlled catalog for the trucker hat builder.
// Includes real local patch assets + SVG die-cut patch backing frames & accessories
// while keeping prices null until confirmed supplier pricing is provided.

// Canvas source cropping needs intrinsic dimensions, especially for long chains.
const svgDataUri = svg => {
  const sized = svg.replace(/viewBox="0 0 (\d+) (\d+)"/, 'width="$1" height="$2" $&');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sized)}`;
};

const DIE_CUT_PATCH_FRAMES = [
  {
    id: "frame-leather-shield",
    name: "Rawhide Leather Shield Blank",
    category: "Die-Cut Blanks",
    price: null,
    image: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><path d="M26 22 H154 V96 C154 134 90 162 90 162 C90 162 26 134 26 96 Z" fill="#9a5b32" stroke="#4a2511" stroke-width="6"/><path d="M35 31 H145 V94 C145 125 90 150 90 150 C90 150 35 125 35 94 Z" fill="none" stroke="#f3d5b5" stroke-width="2.5" stroke-dasharray="6 4"/></svg>`
    ),
  },
  {
    id: "frame-circle-twill",
    name: "Circle Embroidered Twill Blank",
    category: "Die-Cut Blanks",
    price: null,
    image: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><circle cx="90" cy="90" r="74" fill="#f8fafc" stroke="#0f172a" stroke-width="8"/><circle cx="90" cy="90" r="63" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6 4"/></svg>`
    ),
  },
  {
    id: "frame-hexagon-charcoal",
    name: "Hexagon Charcoal Leatherette Blank",
    category: "Die-Cut Blanks",
    price: null,
    image: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><polygon points="90,14 158,52 158,128 90,166 22,128 22,52" fill="#1e293b" stroke="#94a3b8" stroke-width="6"/><polygon points="90,25 148,58 148,122 90,155 32,122 32,58" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/></svg>`
    ),
  },
  {
    id: "frame-rect-gold",
    name: "Varsity Gold Merrowed Patch Blank",
    category: "Die-Cut Blanks",
    price: null,
    image: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 140"><rect x="12" y="18" width="196" height="104" rx="18" fill="#172554" stroke="#facc15" stroke-width="8"/><rect x="24" y="30" width="172" height="80" rx="12" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 4"/></svg>`
    ),
  },
  {
    id: "frame-oval-vintage",
    name: "Vintage Oval Saddle Patch Blank",
    category: "Die-Cut Blanks",
    price: null,
    image: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 150"><ellipse cx="110" cy="75" rx="96" ry="58" fill="#7c2d12" stroke="#fed7aa" stroke-width="6"/><ellipse cx="110" cy="75" rx="84" ry="47" fill="none" stroke="#fdba74" stroke-width="2.5" stroke-dasharray="6 4"/></svg>`
    ),
  },
  {
    id: "patch-star-shield",
    name: "Star Shield Patch",
    category: "Premium Patches",
    price: null,
    image: "/novelty-premium-patches/star-shield.png",
  },
  {
    id: "patch-game-over",
    name: "Game Over Patch",
    category: "Premium Patches",
    price: null,
    image: "/novelty-premium-patches/game-over.png",
  },
  {
    id: "patch-flaming-dice",
    name: "Flaming Dice Patch",
    category: "Premium Patches",
    price: null,
    image: "/novelty-premium-patches/flaming-dice.png",
  },
  {
    id: "patch-all-in",
    name: "All In Patch",
    category: "Premium Patches",
    price: null,
    image: "/novelty-premium-patches/all-in.png",
  },
  {
    id: "patch-celtics",
    name: "Boston Celtics Patch",
    category: "Sports",
    price: null,
    image: "/novelty-basketball-patches/celtics.png",
  },
  {
    id: "patch-lakers",
    name: "LA Lakers Patch",
    category: "Sports",
    price: null,
    image: "/novelty-basketball-patches/lakers.png",
  },
  {
    id: "patch-bulls",
    name: "Chicago Bulls Patch",
    category: "Sports",
    price: null,
    image: "/novelty-basketball-patches/bulls.png",
  },
];

export const CUSTOM_TRUCKER_HAT_CATALOG = {
  currency: "USD",
  models: [
    {
      id: "current-trucker-template",
      name: "Classic 5-Panel Mesh Trucker Hat",
      sku: null,
      basePrice: null,
      images: {
        front: "/novelty-templates/hat-front.png",
        right: "/novelty-templates/hat-right.png",
        back: "/novelty-templates/hat-back.png",
        left: "/novelty-templates/hat-left.png",
      },
      designAreas: {},
      illustrative: true,
    },
  ],
  colors: [
    { id: "white", name: "White", hex: "#f5f5f2" },
    { id: "black", name: "Black", hex: "#202431" },
    { id: "gray", name: "Gray", hex: "#858a94" },
    { id: "navy-blue", name: "Navy Blue", hex: "#253d68" },
    { id: "royal-blue", name: "Royal Blue", hex: "#2263ba" },
    { id: "red", name: "Red", hex: "#bd343b" },
    { id: "pink", name: "Pink", hex: "#d879a5" },
    { id: "green", name: "Green", hex: "#34835a" },
    { id: "yellow", name: "Yellow", hex: "#e6b83f" },
    { id: "orange", name: "Orange", hex: "#db7636" },
    { id: "purple", name: "Purple", hex: "#7654a4" },
    { id: "beige", name: "Beige", hex: "#b89c78" },
  ],
  patches: DIE_CUT_PATCH_FRAMES,
  accessories: {
    chains: [
      {
        id: "acc-silver-chain",
        name: "Silver Curb Brim Chain",
        category: "Chains",
        price: null,
        maxDisplaySize: 195,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 70"><path d="M16 18 Q130 62 244 18" fill="none" stroke="#e2e8f0" stroke-width="9" stroke-linecap="round" stroke-dasharray="14 7"/><path d="M16 18 Q130 62 244 18" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-dasharray="14 7"/></svg>`
        ),
      },
      {
        id: "acc-gold-chain",
        name: "Gold Rope Brim Chain",
        category: "Chains",
        price: null,
        maxDisplaySize: 195,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 70"><path d="M16 18 Q130 62 244 18" fill="none" stroke="#facc15" stroke-width="9" stroke-linecap="round" stroke-dasharray="14 7"/><path d="M16 18 Q130 62 244 18" fill="none" stroke="#a16207" stroke-width="3" stroke-linecap="round" stroke-dasharray="14 7"/></svg>`
        ),
      },
    ],
    pins: [
      {
        id: "acc-safety-pin",
        name: "Chrome Safety Pin",
        category: "Pins",
        price: null,
        maxDisplaySize: 72,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="24" y="38" width="54" height="20" rx="10" fill="none" stroke="#cbd5e1" stroke-width="6"/><circle cx="24" cy="48" r="8" fill="#94a3b8"/></svg>`
        ),
      },
      {
        id: "acc-gold-star-pin",
        name: "Enamel Gold Star Pin",
        category: "Pins",
        price: null,
        maxDisplaySize: 64,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="50,10 62,36 90,39 69,58 75,86 50,72 25,86 31,58 10,39 38,36" fill="#facc15" stroke="#854d0e" stroke-width="5"/></svg>`
        ),
      },
    ],
    charms: [
      {
        id: "acc-bolt-charm",
        name: "Neon Lightning Charm",
        category: "Charms",
        price: null,
        maxDisplaySize: 68,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="58,8 22,56 48,56 40,92 78,42 52,42" fill="#38bdf8" stroke="#0369a1" stroke-width="5"/></svg>`
        ),
      },
    ],
    bows: [
      {
        id: "acc-ribbon-bow",
        name: "Side Satin Bow Accent",
        category: "Bows",
        price: null,
        maxDisplaySize: 76,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><path d="M60 45 L18 18 V72 Z M60 45 L102 18 V72 Z" fill="#ec4899" stroke="#9d174d" stroke-width="4"/><circle cx="60" cy="45" r="10" fill="#f472b6"/></svg>`
        ),
      },
    ],
    accents: [],
  },
  colorAvailability: { byPart: {}, combinations: [] },
  upgrades: [],
  customLogoUploads: true,
};

export const getTruckerHatPrice = (model, patches, accessories, upgrades = []) => {
  const items = [model, ...patches, ...accessories, ...upgrades];
  if (items.some((item) => !Number.isFinite(item?.price ?? item?.basePrice))) return null;
  return items.reduce((sum, item) => sum + (item.price ?? item.basePrice ?? 0), 0);
};
