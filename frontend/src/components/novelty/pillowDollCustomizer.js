// Stuff Your Face — Pillow People, Voodoo Dolls & Mascot Contour Builder
// Calibrated to the exact 845x1024 transparent plush doll front & back templates.

export const PILLOW_DOLL_VIEW_IMAGES = {
  front: "/novelty-templates/pillow-doll-front.png",
  back: "/novelty-templates/pillow-doll-back.png",
};

export const normalizePillowDollView = (view) => (view === "back" ? "back" : "front");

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
    { id: "campus-spirit", name: "Campus Spirit", top: "Hoodie", topColor: "#452987", bottom: "Sweatpants", bottomColor: "#f3b631", shoe: "High Tops", shoeColor: "#ffffff", accent: "hoodie" },
    { id: "spring-break", name: "Spring Break", top: "Tank Top", topColor: "#00a6ac", bottom: "Board Shorts", bottomColor: "#fc6475", shoe: "Sandals", shoeColor: "#172a4a", accent: "floral" },
    { id: "formal-night", name: "Formal Night", top: "Suit Jacket", topColor: "#832848", bottom: "Dress Pants", bottomColor: "#171727", shoe: "Dress Shoes", shoeColor: "#151a23", accent: "tie" },
    { id: "game-day", name: "Game Day", top: "Long Sleeve", topColor: "#1464c8", bottom: "Shorts", bottomColor: "#fcfcfc", shoe: "Sneakers", shoeColor: "#ef5437", accent: "cheer" },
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

// Exact 845x1024 plush doll anatomical zones
const DOLL_W = 845;
const DOLL_H = 1024;
const DOLL_CX = 418;
const NECK_Y = 465;
const WAIST_Y = 710;

// Exact arm/torso/leg zone paths in 845x1024 template coordinates
// (outer borders intentionally overshoot because destination-in trims strictly to PNG alpha!)
const DOLL_PATHS = {
  // Torso only (Tank Top — excludes both angled plush arms)
  torsoOnly:
    "M 282 465 L 552 465 Q 558 535 575 612 L 605 712 L 230 712 L 260 612 Q 277 535 282 465 Z",
  // Torso + short sleeves (cuts diagonally across upper half of each angled plush arm)
  torsoShortSleeve:
    "M 175 465 L 660 465 L 690 578 L 622 640 L 575 612 L 605 712 L 230 712 L 260 612 L 212 640 L 145 578 Z",
  // Torso + long sleeves (covers arms down to wrists, leaving rounded plush hand tips in skin tone)
  torsoLongSleeve:
    "M 80 465 L 755 465 L 755 642 L 642 695 L 575 612 L 605 712 L 230 712 L 260 612 L 194 695 L 80 642 Z",
  // Full body below neck (for Voodoo burlap/robe or Footsie Onesie)
  fullBody: "M 0 465 L 845 465 L 845 1024 L 0 1024 Z",
  // Bottoms: Shorts / Board Shorts (tucked between hands at waist, flares out below hands at y=760)
  shorts: "M 226 710 L 610 710 L 614 756 L 655 760 L 655 846 L 180 846 L 180 760 L 222 756 Z",
  // Bottoms: Long Pants (tucked between hands at waist, flares out below hands at y=760)
  longPants: "M 226 710 L 610 710 L 614 756 L 655 760 L 655 928 L 180 928 L 180 760 L 222 756 Z",
  // Shoes: Low (Sneakers, Sandals, Dress Shoes, Slippers)
  shoesLow: "M 180 916 L 655 916 L 655 1024 L 180 1024 Z",
  // Shoes: High (Boots, High Tops)
  shoesHigh: "M 180 872 L 655 872 L 655 1024 L 180 1024 Z",
};

export const getPillowDollPlacementCenter = (canvas, bounds, isHead = false) => {
  if (bounds) {
    return {
      x: bounds.x + bounds.width * (DOLL_CX / DOLL_W),
      y: bounds.y + bounds.height * (isHead ? 248 / DOLL_H : 585 / DOLL_H),
    };
  }
  const w = canvas?.width || 640;
  const h = canvas?.height || 440;
  const aspect = DOLL_W / DOLL_H;
  const drawH = h * 0.82;
  const drawW = drawH * aspect;
  const drawX = (w - drawW) / 2;
  const drawY = (h - drawH) / 2;
  return {
    x: drawX + drawW * (DOLL_CX / DOLL_W),
    y: drawY + drawH * (isHead ? 248 / DOLL_H : 585 / DOLL_H),
  };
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

let dollBuffer = null;
const getDollBuffer = (width, height) => {
  if (!dollBuffer) dollBuffer = document.createElement("canvas");
  if (dollBuffer.width !== width || dollBuffer.height !== height) {
    dollBuffer.width = width;
    dollBuffer.height = height;
  }
  return dollBuffer;
};

export function drawPillowDollCustomization(ctx, templateImg, bounds, dollDesign, view = "front") {
  if (!bounds || !templateImg) return;
  const { x, y, width: w, height: h } = bounds;
  const isBack = normalizePillowDollView(view) === "back";

  // Standard Plush Template mode: crisp transparent doll photo (+ subtle head guide if enabled? keep clean!)
  if (!dollDesign || dollDesign.mode === "template") {
    ctx.drawImage(templateImg, x, y, w, h);
    return;
  }

  const imgW = templateImg.naturalWidth || templateImg.width || DOLL_W;
  const imgH = templateImg.naturalHeight || templateImg.height || DOLL_H;
  const off = getDollBuffer(imgW, imgH);
  const octx = off.getContext("2d");

  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, imgW, imgH);
  octx.drawImage(templateImg, 0, 0, imgW, imgH);
  octx.scale(imgW / DOLL_W, imgH / DOLL_H);

  // Helper to cleanly replace a zone with fresh base plush fabric + multiply tint
  const paintZone = (pathStr, color, alpha = 0.92) => {
    const p = new Path2D(pathStr);
    octx.save();
    octx.clip(p);
    octx.globalCompositeOperation = "source-over";
    octx.globalAlpha = 1;
    octx.drawImage(templateImg, 0, 0, DOLL_W, DOLL_H);
    octx.globalCompositeOperation = "multiply";
    octx.globalAlpha = alpha;
    octx.fillStyle = color;
    octx.fill(p);
    octx.restore();
  };

  const skin = skinHex(dollDesign.skinTone);

  if (dollDesign.mode === "mascot") {
    // Clean mascot contour doll: full plush silhouette + inner dashed cut/stitch guide
    octx.setTransform(1, 0, 0, 1, 0, 0);
    octx.globalCompositeOperation = "destination-in";
    octx.globalAlpha = 1;
    octx.drawImage(templateImg, 0, 0, imgW, imgH);
    octx.restore();

    ctx.drawImage(off, x, y, w, h);

    if (dollDesign.showCutStitchGuide) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(w / DOLL_W, h / DOLL_H);
      ctx.setLineDash([12, 8]);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(56,189,248,0.85)";
      ctx.beginPath();
      ctx.ellipse(DOLL_CX, 248, 212, 196, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(245, 488, 346, 212, 34);
      ctx.stroke();
      ctx.restore();
    }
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

    // 1. Tint entire doll with skin tone first (head + bare skin)
    if (dollDesign.skinTone !== "No Skin") {
      paintZone("M 0 0 L 845 0 L 845 1024 L 0 1024 Z", skin, 0.88);
    }

    // 2. Paint burlap / robe / rag dress over body below neck crease
    const voodooBodyPath =
      style === "Rag Dress" || style === "Mystic Robe"
        ? DOLL_PATHS.fullBody
        : DOLL_PATHS.fullBody;
    paintZone(voodooBodyPath, burlap, 0.92);

    // Subtle burlap cross-weave texture over body
    octx.save();
    octx.clip(new Path2D(DOLL_PATHS.fullBody));
    octx.strokeStyle = "rgba(0,0,0,0.10)";
    octx.lineWidth = 2;
    for (let gx = 90; gx <= 750; gx += 26) {
      octx.beginPath();
      octx.moveTo(gx, NECK_Y);
      octx.lineTo(gx, DOLL_H);
      octx.stroke();
    }
    for (let gy = NECK_Y; gy <= DOLL_H; gy += 26) {
      octx.beginPath();
      octx.moveTo(90, gy);
      octx.lineTo(750, gy);
      octx.stroke();
    }

    // Neck stitch ring
    octx.strokeStyle = "rgba(255,255,255,0.72)";
    octx.lineWidth = 4;
    octx.setLineDash([12, 8]);
    octx.beginPath();
    octx.moveTo(275, NECK_Y + 6);
    octx.lineTo(560, NECK_Y + 6);
    octx.stroke();
    octx.setLineDash([]);

    if (!isBack) {
      // Stitched Voodoo Heart on front chest
      const hx = DOLL_CX - 62;
      const hy = 588;
      const hr = 44;
      octx.fillStyle = "#e11d48";
      octx.beginPath();
      octx.moveTo(hx, hy + hr);
      octx.bezierCurveTo(hx - hr * 1.4, hy, hx - hr, hy - hr, hx, hy - hr * 0.35);
      octx.bezierCurveTo(hx + hr, hy - hr, hx + hr * 1.4, hy, hx, hy + hr);
      octx.fill();
      octx.strokeStyle = "rgba(255,255,255,0.85)";
      octx.lineWidth = 3;
      octx.setLineDash([7, 5]);
      octx.stroke();
      octx.setLineDash([]);

      // Voodoo Pin stuck into heart
      octx.strokeStyle = "#cbd5e1";
      octx.lineWidth = 5;
      octx.beginPath();
      octx.moveTo(hx - 6, hy - 4);
      octx.lineTo(hx - 78, hy - 68);
      octx.stroke();
      octx.fillStyle = "#ef4444";
      octx.beginPath();
      octx.arc(hx - 78, hy - 68, 12, 0, Math.PI * 2);
      octx.fill();

      // Cross stitches on right chest
      octx.strokeStyle = "rgba(255,255,255,0.78)";
      octx.lineWidth = 4;
      for (let sy = 530; sy <= 680; sy += 34) {
        octx.beginPath();
        octx.moveTo(DOLL_CX + 38, sy);
        octx.lineTo(DOLL_CX + 96, sy + 12);
        octx.stroke();
      }
    } else {
      // Back center patchwork cross-stitches along the real plush back seam
      octx.strokeStyle = "rgba(255,255,255,0.75)";
      octx.lineWidth = 4;
      for (let sy = 500; sy <= 695; sy += 36) {
        octx.beginPath();
        octx.moveTo(DOLL_CX - 22, sy);
        octx.lineTo(DOLL_CX + 22, sy + 10);
        octx.stroke();
      }
    }
    octx.restore();

    // Clip strictly to exact plush doll alpha silhouette
    octx.setTransform(1, 0, 0, 1, 0, 0);
    octx.globalCompositeOperation = "destination-in";
    octx.globalAlpha = 1;
    octx.drawImage(templateImg, 0, 0, imgW, imgH);
    octx.restore();

    ctx.drawImage(off, x, y, w, h);

    if (dollDesign.showCutStitchGuide && !isBack) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(w / DOLL_W, h / DOLL_H);
      ctx.setLineDash([12, 8]);
      ctx.strokeStyle = "rgba(56,189,248,0.85)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(DOLL_CX, 248, 205, 190, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    return;
  }

  // ================= WARDROBE CHARACTER BUILDER ("STUFF YOUR FACE") =================
  const isShortSleeve = ["T-Shirt", "Polo"].includes(dollDesign.top);
  const isTank = dollDesign.top === "Tank Top";
  const isShorts = ["Shorts", "Board Shorts"].includes(dollDesign.bottom);
  const isHighShoes = ["Boots", "High Tops"].includes(dollDesign.shoe);
  const isOnesie = dollDesign.accent === "onesie";

  // 1. Base skin tone across entire plush doll (head, bare arms/hands, bare lower legs)
  if (dollDesign.skinTone !== "No Skin") {
    paintZone("M 0 0 L 845 0 L 845 1024 L 0 1024 Z", skin, 0.88);
  }

  // 2. Bottoms (Shorts / Long Pants / Cheer Skirt)
  const bottomColor = dollDesign.bottomColor || "#244c8a";
  paintZone(isShorts ? DOLL_PATHS.shorts : DOLL_PATHS.longPants, bottomColor, 0.92);

  if (dollDesign.accent === "cheer") {
    // Cheer pleated skirt hem stripe
    octx.save();
    octx.clip(new Path2D(DOLL_PATHS.shorts));
    octx.strokeStyle = "rgba(255,255,255,0.82)";
    octx.lineWidth = 8;
    octx.beginPath();
    octx.moveTo(205, 826);
    octx.lineTo(630, 826);
    octx.stroke();
    octx.restore();
  }

  if (dollDesign.bottom === "Jeans") {
    // Subtle denim stitching & pockets
    octx.save();
    octx.clip(new Path2D(DOLL_PATHS.longPants));
    octx.strokeStyle = "rgba(253,224,71,0.55)";
    octx.lineWidth = 3;
    octx.setLineDash([8, 6]);
    octx.beginPath();
    octx.moveTo(225, WAIST_Y + 12);
    octx.lineTo(610, WAIST_Y + 12);
    octx.stroke();
    if (!isBack) {
      // Front fly stitch
      octx.beginPath();
      octx.moveTo(DOLL_CX, WAIST_Y + 12);
      octx.lineTo(DOLL_CX, WAIST_Y + 66);
      octx.stroke();
    } else {
      // Two back denim pockets
      octx.strokeRect(272, WAIST_Y + 28, 92, 74);
      octx.strokeRect(472, WAIST_Y + 28, 92, 74);
    }
    octx.setLineDash([]);
    octx.restore();
  }

  // 3. Top (Tank Top / Short Sleeve / Long Sleeve / Onesie)
  const topPath = isOnesie
    ? DOLL_PATHS.torsoLongSleeve
    : isTank
      ? DOLL_PATHS.torsoOnly
      : isShortSleeve
        ? DOLL_PATHS.torsoShortSleeve
        : DOLL_PATHS.torsoLongSleeve;
  const topColor = dollDesign.topColor || "#0088ee";
  paintZone(topPath, topColor, 0.92);

  // 4. Wardrobe details clipped cleanly inside the top zone
  octx.save();
  octx.clip(new Path2D(topPath));

  if (dollDesign.top === "Flannel" || dollDesign.accent === "plaid") {
    octx.strokeStyle = "rgba(0,0,0,0.24)";
    octx.lineWidth = 10;
    for (let px = 140; px <= 700; px += 52) {
      octx.beginPath();
      octx.moveTo(px, NECK_Y);
      octx.lineTo(px, WAIST_Y + 10);
      octx.stroke();
    }
    for (let py = NECK_Y + 20; py <= WAIST_Y; py += 50) {
      octx.beginPath();
      octx.moveTo(100, py);
      octx.lineTo(745, py);
      octx.stroke();
    }
  }

  if (dollDesign.accent === "floral") {
    octx.fillStyle = "rgba(255,255,255,0.45)";
    [
      [310, 535], [495, 520], [385, 615], [520, 645], [295, 655], [440, 565],
    ].forEach(([fx, fy]) => {
      octx.beginPath();
      octx.arc(fx, fy, 15, 0, Math.PI * 2);
      octx.fill();
    });
  }

  if (!isBack) {
    // FRONT-ONLY TOP DETAILS
    if (dollDesign.top === "Suit Jacket" || dollDesign.accent === "tie") {
      octx.fillStyle = "#ffffff";
      octx.beginPath();
      octx.moveTo(DOLL_CX - 62, NECK_Y);
      octx.lineTo(DOLL_CX + 62, NECK_Y);
      octx.lineTo(DOLL_CX, 625);
      octx.closePath();
      octx.fill();
      octx.fillStyle = "#dc2626";
      octx.beginPath();
      octx.moveTo(DOLL_CX, NECK_Y + 8);
      octx.lineTo(DOLL_CX + 22, 588);
      octx.lineTo(DOLL_CX, 632);
      octx.lineTo(DOLL_CX - 22, 588);
      octx.closePath();
      octx.fill();
    } else if (dollDesign.top === "Leather Jacket" || dollDesign.accent === "zipper") {
      octx.fillStyle = "#e2e8f0";
      octx.fillRect(DOLL_CX - 30, NECK_Y, 60, WAIST_Y - NECK_Y + 4);
      octx.strokeStyle = "#94a3b8";
      octx.lineWidth = 6;
      octx.beginPath();
      octx.moveTo(DOLL_CX + 34, NECK_Y + 8);
      octx.lineTo(DOLL_CX + 34, WAIST_Y);
      octx.stroke();
    } else if (dollDesign.top === "Hoodie") {
      octx.fillStyle = "rgba(0,0,0,0.18)";
      octx.beginPath();
      octx.roundRect(DOLL_CX - 98, 608, 196, 78, 20);
      octx.fill();
      octx.strokeStyle = "#f8fafc";
      octx.lineWidth = 5;
      octx.beginPath();
      octx.moveTo(DOLL_CX - 28, NECK_Y + 8);
      octx.lineTo(DOLL_CX - 28, 558);
      octx.moveTo(DOLL_CX + 28, NECK_Y + 8);
      octx.lineTo(DOLL_CX + 28, 558);
      octx.stroke();
    } else if (dollDesign.top === "Polo") {
      octx.strokeStyle = "rgba(255,255,255,0.65)";
      octx.lineWidth = 5;
      octx.beginPath();
      octx.moveTo(DOLL_CX - 54, NECK_Y + 6);
      octx.lineTo(DOLL_CX, NECK_Y + 56);
      octx.lineTo(DOLL_CX + 54, NECK_Y + 6);
      octx.stroke();
    }

    if (dollDesign.accent === "superhero") {
      octx.fillStyle = "#facc15";
      octx.strokeStyle = "#dc2626";
      octx.lineWidth = 6;
      octx.beginPath();
      octx.moveTo(DOLL_CX, 514);
      octx.lineTo(DOLL_CX + 72, 574);
      octx.lineTo(DOLL_CX, 636);
      octx.lineTo(DOLL_CX - 72, 574);
      octx.closePath();
      octx.fill();
      octx.stroke();
    }

    if (dollDesign.chestBadgeText?.trim()) {
      octx.save();
      octx.font = '900 44px "Anton", sans-serif';
      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.shadowColor = "rgba(0,0,0,0.65)";
      octx.shadowBlur = 8;
      octx.fillText(dollDesign.chestBadgeText.trim().toUpperCase().slice(0, 12), DOLL_CX, 578, 250);
      octx.restore();
    }
  } else {
    // BACK-ONLY TOP DETAILS
    if (dollDesign.top === "Hoodie") {
      // Draped hood resting on upper back
      octx.fillStyle = "rgba(0,0,0,0.16)";
      octx.beginPath();
      octx.moveTo(DOLL_CX - 115, NECK_Y);
      octx.quadraticCurveTo(DOLL_CX, 588, DOLL_CX + 115, NECK_Y);
      octx.closePath();
      octx.fill();
    }
    if (dollDesign.accent === "superhero") {
      // Red superhero cape draped across the back!
      octx.restore();
      paintZone("M 265 468 L 570 468 L 620 845 L 215 845 Z", "#dc2626", 0.92);
      octx.save();
    }
  }
  octx.restore();

  // 5. Shoes (Sneakers, Boots, Sandals, Dress Shoes, High Tops, Slippers)
  const shoePath = isHighShoes ? DOLL_PATHS.shoesHigh : DOLL_PATHS.shoesLow;
  paintZone(shoePath, dollDesign.shoeColor || "#f8fafc", 0.94);

  // Crisp shoe cuff/sole accent line
  octx.save();
  octx.clip(new Path2D(shoePath));
  const shoeTopY = isHighShoes ? 876 : 920;
  octx.strokeStyle = "rgba(15,23,42,0.35)";
  octx.lineWidth = 4;
  octx.beginPath();
  octx.moveTo(210, shoeTopY);
  octx.lineTo(630, shoeTopY);
  octx.stroke();
  octx.restore();

  // 6. Clip EVERYTHING strictly to the plush doll's exact transparent PNG alpha silhouette!
  octx.setTransform(1, 0, 0, 1, 0, 0);
  octx.globalCompositeOperation = "destination-in";
  octx.globalAlpha = 1;
  octx.drawImage(templateImg, 0, 0, imgW, imgH);
  octx.restore();

  // Draw the finished plush doll onto the main canvas
  ctx.drawImage(off, x, y, w, h);

  // 7. Optional Head Alignment Guide Ring (front view only)
  if (dollDesign.showCutStitchGuide && !isBack) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w / DOLL_W, h / DOLL_H);
    ctx.setLineDash([12, 8]);
    ctx.strokeStyle = "rgba(56,189,248,0.85)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(DOLL_CX, 248, 205, 190, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}
