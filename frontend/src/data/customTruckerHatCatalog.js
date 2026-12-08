// Supplier controlled catalog for the trucker hat builder.
// Keep prices unset until confirmed supplier pricing is provided. Replace the
// starter model and catalog entries with supplier SKUs and approved assets.
export const CUSTOM_TRUCKER_HAT_CATALOG = {
  currency: "USD",
  models: [
    {
      id: "current-trucker-template",
      name: "Current Trucker Hat Template",
      sku: null,
      basePrice: null,
      images: {
        front: "/novelty-templates/hat-front.jpg",
        right: "/novelty-templates/hat-side.jpg",
        back: "/novelty-templates/hat-back.jpg",
        left: "/novelty-templates/hat-side.jpg",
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
  // Add supplier approved entries with: id, name, category, productId, price,
  // image, dimensions, views, and compatibleModels. Empty catalog is deliberate.
  patches: [],
  accessories: { chains: [], charms: [], pins: [], bows: [], accents: [] },
  colorAvailability: { byPart: {}, combinations: [] },
  upgrades: [],
  customLogoUploads: true,
};

export const getTruckerHatPrice = (model, patches, accessories, upgrades = []) => {
  const items = [model, ...patches, ...accessories, ...upgrades];
  if (items.some((item) => !Number.isFinite(item?.price ?? item?.basePrice))) return null;
  return items.reduce((sum, item) => sum + (item.price ?? item.basePrice ?? 0), 0);
};
