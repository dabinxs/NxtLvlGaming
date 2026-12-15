// Stuff Your Face — Pillow People, Voodoo Dolls & Mascot Contour Builder
// Matches nextleveltattoos.org (/stuff-your-face, /large-stuff-your-face, /voodoo-dolls)
// while preserving teammate's Body Size width/height controls.

export const PILLOW_DOLL_OPTIONS = {
  modes: [
    { id: "template", label: "Standard Plush Template" },
    { id: "wardrobe", label: "Stuff Your Face (Wardrobe)" },
    { id: "voodoo", label: "Voodoo Doll Edition" },
    { id: "mascot", label: "Mascot Photo Contour Doll" },
  ],
  sizePresets: [
    { id: "small", label: "Small Doll (3 × 2¾″ Head)", width: 14.5, height: 16.0, headPreset: "small-doll" },
    { id: "large", label: "Large Doll (6.6 × 7.6″ Head)", width: 18.9, height: 20.3, headPreset: "large-doll" },
  ],
  skinTones: [
    { name: "Light", hex: "#fde2cc" },
    { name: "Fair", hex: "#f7cba5" },
    { name: "Medium", hex: "#e0a575" },
    { name: "Tan", hex: "#c68452" },
    { name: "Deep", hex: "#945831" },
    { name: "Dark", hex: "#5c341c" },
    { name: "No Skin", hex: "#e2e8f0" },
  ],
  tops: ["T-Shirt", "Polo", "Hoodie", "Long Sleeve", "Tank Top", "Flannel", "Leather Jacket", "Suit Jacket"],
  bottoms: ["Jeans", "Chinos", "Shorts", "Sweatpants", "Board Shorts", "Dress Pants"],
  shoes: ["Sneakers", "Boots", "Sandals", "Dress Shoes", "High Tops", "Slippers"],
  voodooStyles: ["Classic Voodoo", "Mystic Robe", "Rag Dress", "Shaman"],
  premadeOutfits: [
    { id: "tee-jeans", name: "Tee & Jeans", top: "T-Shirt", topColor: "#0088ee", bottom: "Jeans", bottomColor: "#244c8a", shoe: "Sneakers", shoeColor: "#f8fafc", accent: "none" },
    { id: "polo-khakis", name: "Polo & Khakis", top: "Polo", topColor: "#1d3557", bottom: "Chinos", bottomColor: "#c8a97e", shoe: "Dress Shoes", shoeColor: "#5c3a21", accent: "collar" },
    { id: "leather-jeans", name: "Leather & Jeans", top: "Leather Jacket", topColor: "#1f242b", bottom: "Jeans", bottomColor: "#1d3b6e", shoe: "Boots", shoeColor: "#18181b", accent: "zipper" },
    { id: "hoodie-jeans", name: "Hoodie & Jeans", top: "Hoodie", topColor: "#dc2626", bottom: "Jeans", bottomColor: "#1e3a8a", shoe: "High Tops", shoeColor: "#ef4444", accent: "hoodie" },
    { id: "business-suit", name: "Business Suit", top: "Suit Jacket", topColor: "#1e293b", bottom: "Dress Pants", bottomColor: "#1e293b", shoe: "Dress Shoes", shoeColor: "#0f172a", accent: "tie" },
    { id: "flannel-jeans", name: "Flannel & Jeans", top: "Flannel", topColor: "#b91c1c", bottom: "Jeans", bottomColor: "#254e8f", shoe: "Boots", shoeColor: "#78350f", accent: "plaid" },
    { id: "swimsuit", name: "Swimsuit", top: "Tank Top", topColor: "#ec4899", bottom: "Shorts", bottomColor: "#ec4899", shoe: "Sandals", shoeColor: "#f59e0b", accent: "none" },
    { id: "trunks-tee", name: "Trunks & Tee", top: "T-Shirt", topColor: "#06b6d4", bottom: "Board Shorts", bottomColor: "#f97316", shoe: "Sandals", shoeColor: "#fde047", accent: "wave" },
    { id: "superhero", name: "Superhero", top: "Long Sleeve", topColor: "#2563eb", bottom: "Dress Pants", bottomColor: "#2563eb", shoe: "Boots", shoeColor: "#dc2626", accent: "superhero" },
    { id: "cowboy", name: "Cowboy", top: "Flannel", topColor: "#d97706", bottom: "Jeans", bottomColor: "#1e40af", shoe: "Boots", shoeColor: "#5c3317", accent: "cowboy" },
    { id: "cheerleader", name: "Cheerleader", top: "Tank Top", topColor: "#7c3aed", bottom: "Shorts", bottomColor: "#7c3aed", shoe: "Sneakers", shoeColor: "#ffffff", accent: "cheer" },
    { id: "hawaiian-shorts", name: "Hawaiian & Shorts", top: "Polo", topColor: "#10b981", bottom: "Board Shorts", bottomColor: "#eab308", shoe: "Sandals", shoeColor: "#92400e", accent: "floral" },
    { id: "hoodie-sweats", name: "Hoodie & Sweats", top: "Hoodie", topColor: "#6366f1", bottom: "Sweatpants", bottomColor: "#475569", shoe: "Slippers", shoeColor: "#cbd5e1", accent: "hoodie" },
    { id: "footsie-onesie", name: "Footsie Onesie", top: "Hoodie", topColor: "#38bdf8", bottom: "Sweatpants", bottomColor: "#38bdf8", shoe: "Slippers", shoeColor: "#bae6fd", accent: "onesie" },
  ],
};

export const createDefaultPillowDoll = () => ({
  mode: "template", // "template" | "wardrobe" | "voodoo" | "mascot"
  sizePreset: "large",
  skinTone: "Fair",
  outfitId: "hoodie-jeans",
  top: "Hoodie",
  topColor: "#0088ee",
  bottom: "Jeans",
  bottomColor: "#244c8a",
  shoe: "Sneakers",
  shoeColor: "#f8fafc",
  accent: "hoodie",
  voodooStyle: "Classic Voodoo",
  showCutStitchGuide: true,
  chestBadgeText: "",
});

export const applyPremadeDollOutfit = (current, outfitId) => {
  const found = PILLOW_DOLL_OPTIONS.premadeOutfits.find((o) => o.id === outfitId);
  if (!found) return current;
  return {
    ...current,
    mode: "wardrobe",
    outfitId: found.id,
    top: found.top,
    topColor: found.topColor,
    bottom: found.bottom,
    bottomColor: found.bottomColor,
    shoe: found.shoe,
    shoeColor: found.shoeColor,
    accent: found.accent,
  };
};

const skinHex = (name) =>
  PILLOW_DOLL_OPTIONS.skinTones.find((s) => s.name === name)?.hex || "#f7cba5";

export function drawPillowDollCustomization(ctx, templateImg, bounds, dollDesign) {
  if (!bounds) return;
  const { x, y, width: w, height: h } = bounds;

  // In standard template mode, simply draw the clean plush doll template photo
  if (!dollDesign || dollDesign.mode === "template") {
    if (templateImg) ctx.drawImage(templateImg, x, y, w, h);
    return;
  }

  ctx.save();
  // Base plush pillow contour backing
  if (templateImg) {
    ctx.save();
    ctx.globalAlpha = dollDesign.mode === "mascot" ? 0.35 : 0.92;
    ctx.drawImage(templateImg, x, y, w, h);
    ctx.restore();
  }

  const cx = x + w * 0.5;
  const skin = skinHex(dollDesign.skinTone);

  if (dollDesign.mode === "mascot") {
    // Draw plush die-cut contour pillow outline + seam guide for mascot full-body photos
    ctx.save();
    ctx.fillStyle = "#f8fafc";
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.roundRect(x + w * 0.14, y + h * 0.05, w * 0.72, h * 0.9, Math.min(w, h) * 0.24);
    ctx.fill();
    ctx.shadowColor = "transparent";
    if (dollDesign.showCutStitchGuide) {
      ctx.setLineDash([7, 5]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#38bdf8";
      ctx.beginPath();
      ctx.roundRect(x + w * 0.165, y + h * 0.075, w * 0.67, h * 0.85, Math.min(w, h) * 0.22);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
    return;
  }

  if (dollDesign.mode === "voodoo") {
    const style = dollDesign.voodooStyle || "Classic Voodoo";
    const burlap =
      style === "Mystic Robe"
        ? "#4c1d95"
        : style === "Rag Dress"
        ? "#9f1239"
        : style === "Shaman"
        ? "#14532d"
        : "#b5895a";

    // Voodoo plush outer seam cushion
    ctx.save();
    ctx.fillStyle = "#f4efe6";
    ctx.shadowColor = "rgba(0,0,0,0.4)";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.roundRect(x + w * 0.17, y + h * 0.04, w * 0.66, h * 0.92, w * 0.22);
    ctx.fill();
    ctx.restore();

    // Head zone placeholder ring (where guest face cutout snaps)
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(cx, y + h * 0.24, w * 0.16, h * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Arms
    ctx.fillStyle = burlap;
    ctx.save();
    ctx.translate(cx - w * 0.18, y + h * 0.45);
    ctx.rotate(-0.35);
    ctx.beginPath();
    ctx.roundRect(-w * 0.11, -h * 0.045, w * 0.18, h * 0.1, 16);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(cx + w * 0.18, y + h * 0.45);
    ctx.rotate(0.35);
    ctx.beginPath();
    ctx.roundRect(-w * 0.07, -h * 0.045, w * 0.18, h * 0.1, 16);
    ctx.fill();
    ctx.restore();

    // Legs
    ctx.beginPath();
    ctx.roundRect(cx - w * 0.15, y + h * 0.66, w * 0.12, h * 0.22, 18);
    ctx.roundRect(cx + w * 0.03, y + h * 0.66, w * 0.12, h * 0.22, 18);
    ctx.fill();

    // Torso / Robe
    ctx.beginPath();
    if (style === "Rag Dress" || style === "Mystic Robe") {
      ctx.moveTo(cx - w * 0.15, y + h * 0.37);
      ctx.lineTo(cx + w * 0.15, y + h * 0.37);
      ctx.lineTo(cx + w * 0.21, y + h * 0.72);
      ctx.lineTo(cx - w * 0.21, y + h * 0.72);
      ctx.closePath();
    } else {
      ctx.roundRect(cx - w * 0.16, y + h * 0.37, w * 0.32, h * 0.32, 18);
    }
    ctx.fill();

    // Stitched Voodoo Heart & Cross Stitches
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    const hx = cx - w * 0.055;
    const hy = y + h * 0.49;
    const hr = w * 0.042;
    ctx.moveTo(hx, hy + hr);
    ctx.bezierCurveTo(hx - hr * 1.4, hy, hx - hr, hy - hr, hx, hy - hr * 0.35);
    ctx.bezierCurveTo(hx + hr, hy - hr, hx + hr * 1.4, hy, hx, hy + hr);
    ctx.fill();

    // Voodoo Pins
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy - 2);
    ctx.lineTo(hx - w * 0.09, hy - h * 0.07);
    ctx.stroke();
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(hx - w * 0.09, hy - h * 0.07, 5, 0, Math.PI * 2);
    ctx.fill();

    // Seam stitches
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 2;
    for (let sy = y + h * 0.41; sy < y + h * 0.65; sy += h * 0.045) {
      ctx.beginPath();
      ctx.moveTo(cx + w * 0.03, sy);
      ctx.lineTo(cx + w * 0.09, sy + 4);
      ctx.stroke();
    }

    // Face Target Dashed Ring
    if (dollDesign.showCutStitchGuide) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "rgba(56,189,248,0.8)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, y + h * 0.24, w * 0.15, h * 0.13, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
    return;
  }

  // ================= WARDROBE CHARACTER BUILDER ("STUFF YOUR FACE") =================
  const isShortSleeve = ["T-Shirt", "Polo", "Tank Top"].includes(dollDesign.top);
  const isShorts = ["Shorts", "Board Shorts"].includes(dollDesign.bottom);

  // Superhero cape behind body
  if (dollDesign.accent === "superhero") {
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.16, y + h * 0.37);
    ctx.lineTo(cx + w * 0.16, y + h * 0.37);
    ctx.lineTo(cx + w * 0.26, y + h * 0.82);
    ctx.lineTo(cx - w * 0.26, y + h * 0.82);
    ctx.closePath();
    ctx.fill();
  }

  // Head & Neck Anchor (Skin Tone)
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.045, y + h * 0.31, w * 0.09, h * 0.08, 8);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, y + h * 0.22, w * 0.155, h * 0.135, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bare skin arms & hands
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.27, y + h * 0.39, w * 0.11, h * 0.24, 14);
  ctx.roundRect(cx + w * 0.16, y + h * 0.39, w * 0.11, h * 0.24, 14);
  ctx.fill();

  // Bare skin lower legs
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.145, y + h * 0.62, w * 0.115, h * 0.25, 14);
  ctx.roundRect(cx + w * 0.03, y + h * 0.62, w * 0.115, h * 0.25, 14);
  ctx.fill();

  // BOTTOMS (Jeans, Chinos, Shorts, Sweatpants, Board Shorts, Dress Pants)
  const legH = isShorts ? h * 0.13 : h * 0.23;
  ctx.fillStyle = dollDesign.bottomColor || "#244c8a";
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.16, y + h * 0.58, w * 0.32, h * 0.08, 8);
  ctx.roundRect(cx - w * 0.155, y + h * 0.62, w * 0.135, legH, 10);
  ctx.roundRect(cx + w * 0.02, y + h * 0.62, w * 0.135, legH, 10);
  ctx.fill();

  if (dollDesign.accent === "cheer") {
    // Cheer pleated skirt overlay
    ctx.fillStyle = dollDesign.bottomColor || "#7c3aed";
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.16, y + h * 0.58);
    ctx.lineTo(cx + w * 0.16, y + h * 0.58);
    ctx.lineTo(cx + w * 0.21, y + h * 0.71);
    ctx.lineTo(cx - w * 0.21, y + h * 0.71);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.19, y + h * 0.69);
    ctx.lineTo(cx + w * 0.19, y + h * 0.69);
    ctx.stroke();
  }

  // TOPS (T-Shirt, Polo, Hoodie, Long Sleeve, Tank Top, Flannel, Leather Jacket, Suit Jacket)
  ctx.fillStyle = dollDesign.topColor || "#0088ee";
  // Sleeves (unless Tank Top)
  if (dollDesign.top !== "Tank Top") {
    const sleeveH = isShortSleeve ? h * 0.11 : h * 0.21;
    ctx.beginPath();
    ctx.roundRect(cx - w * 0.275, y + h * 0.38, w * 0.12, sleeveH, 12);
    ctx.roundRect(cx + w * 0.155, y + h * 0.38, w * 0.12, sleeveH, 12);
    ctx.fill();
  }
  // Torso
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.17, y + h * 0.37, w * 0.34, h * 0.24, 14);
  ctx.fill();

  // Wardrobe Details (Plaid, Suit Tie, Leather Zipper, Hoodie Pocket/Strings, Superhero Emblem)
  if (dollDesign.top === "Flannel" || dollDesign.accent === "plaid") {
    ctx.save();
    ctx.strokeStyle = "rgba(0,0,0,0.28)";
    ctx.lineWidth = 4;
    for (let px = cx - w * 0.13; px <= cx + w * 0.13; px += w * 0.065) {
      ctx.beginPath();
      ctx.moveTo(px, y + h * 0.38);
      ctx.lineTo(px, y + h * 0.6);
      ctx.stroke();
    }
    for (let py = y + h * 0.42; py <= y + h * 0.58; py += h * 0.055) {
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.16, py);
      ctx.lineTo(cx + w * 0.16, py);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (dollDesign.top === "Suit Jacket" || dollDesign.accent === "tie") {
    // White dress shirt V & red power tie
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.055, y + h * 0.37);
    ctx.lineTo(cx + w * 0.055, y + h * 0.37);
    ctx.lineTo(cx, y + h * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.moveTo(cx, y + h * 0.38);
    ctx.lineTo(cx + w * 0.022, y + h * 0.49);
    ctx.lineTo(cx, y + h * 0.54);
    ctx.lineTo(cx - w * 0.022, y + h * 0.49);
    ctx.closePath();
    ctx.fill();
  } else if (dollDesign.top === "Leather Jacket" || dollDesign.accent === "zipper") {
    // Inner tee + metallic zipper
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(cx - w * 0.03, y + h * 0.37, w * 0.06, h * 0.23);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + w * 0.035, y + h * 0.38);
    ctx.lineTo(cx + w * 0.035, y + h * 0.6);
    ctx.stroke();
  } else if (dollDesign.top === "Hoodie") {
    // Kangaroo pocket & drawstrings
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.beginPath();
    ctx.roundRect(cx - w * 0.11, y + h * 0.5, w * 0.22, h * 0.085, 8);
    ctx.fill();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.03, y + h * 0.38);
    ctx.lineTo(cx - w * 0.03, y + h * 0.45);
    ctx.moveTo(cx + w * 0.03, y + h * 0.38);
    ctx.lineTo(cx + w * 0.03, y + h * 0.45);
    ctx.stroke();
  }

  if (dollDesign.accent === "superhero") {
    // Gold diamond chest crest
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, y + h * 0.41);
    ctx.lineTo(cx + w * 0.075, y + h * 0.465);
    ctx.lineTo(cx, y + h * 0.525);
    ctx.lineTo(cx - w * 0.075, y + h * 0.465);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  if (dollDesign.chestBadgeText?.trim()) {
    ctx.save();
    ctx.font = `900 ${Math.max(11, Math.round(w * 0.05))}px "Anton", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.65)";
    ctx.shadowBlur = 4;
    ctx.fillText(dollDesign.chestBadgeText.trim().toUpperCase().slice(0, 12), cx, y + h * 0.465, w * 0.28);
    ctx.restore();
  }

  // SHOES (Sneakers, Boots, Sandals, Dress Shoes, High Tops, Slippers)
  const shoeY = y + h * 0.83;
  const shoeH = ["Boots", "High Tops"].includes(dollDesign.shoe) ? h * 0.085 : h * 0.055;
  ctx.fillStyle = dollDesign.shoeColor || "#f8fafc";
  ctx.strokeStyle = "rgba(15,23,42,0.45)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.175, shoeY - (shoeH - h * 0.055), w * 0.155, shoeH, 10);
  ctx.roundRect(cx + w * 0.02, shoeY - (shoeH - h * 0.055), w * 0.155, shoeH, 10);
  ctx.fill();
  ctx.stroke();

  // Head Cutout Target Guide Ring
  if (dollDesign.showCutStitchGuide) {
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "rgba(56,189,248,0.85)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx, y + h * 0.22, w * 0.155, h * 0.135, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}
