import { CUSTOM_TRUCKER_HAT_CATALOG as catalog } from "../../data/customTruckerHatCatalog";
import { applyPremadeDollOutfit, createDefaultPillowDoll, PILLOW_DOLL_OPTIONS } from "./pillowDollCustomizer";

test("catalog artwork has explicit intrinsic dimensions for canvas cropping", () => {
  const items = [...catalog.patches, ...Object.values(catalog.accessories).flat()];
  const svg = items.filter(item => item.image?.startsWith("data:image/svg+xml"));
  expect(svg.length).toBeGreaterThan(0);
  for (const item of svg) {
    const source = decodeURIComponent(item.image.split(",")[1]);
    const graphic = new DOMParser().parseFromString(source, "image/svg+xml").documentElement;
    const [, , width, height] = graphic.getAttribute("viewBox").split(" ");
    expect(graphic.getAttribute("width")).toEqual(width);
    expect(graphic.getAttribute("height")).toEqual(height);
  }
});

test("each outfit is unique and applies without changing face or size", () => {
  const options = PILLOW_DOLL_OPTIONS;
  const original = { ...createDefaultPillowDoll(), sizePreset: "small", skinTone: "Deep" };
  expect(new Set(options.premadeOutfits.map(o => o.id)).size).toBe(options.premadeOutfits.length);
  for (const outfit of options.premadeOutfits) {
    const result = applyPremadeDollOutfit(original, outfit.id);
    expect(result).toMatchObject({ mode: "wardrobe", outfitId: outfit.id, topColor: outfit.topColor,
      bottomColor: outfit.bottomColor, sizePreset: "small", skinTone: "Deep" });
    expect(options.tops).toContain(result.top);
    expect(options.bottoms).toContain(result.bottom);
    expect(options.shoes).toContain(result.shoe);
  }
});
