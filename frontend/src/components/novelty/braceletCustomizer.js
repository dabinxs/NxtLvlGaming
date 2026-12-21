// Temporary preview options. Update these lists when Bead-tastics confirms stock.
export const BRACELET_OPTIONS = {
  colors: [
    { name: "White", hex: "#f4f2ed" }, { name: "Black", hex: "#252630" },
    { name: "Gray", hex: "#858a94" }, { name: "Navy", hex: "#263e70" },
    { name: "Royal Blue", hex: "#2671c2" }, { name: "Blue", hex: "#2671c2" }, { name: "Red", hex: "#c53845" },
    { name: "Pink", hex: "#db7fad" }, { name: "Green", hex: "#3a946a" },
    { name: "Yellow", hex: "#e5bc46" }, { name: "Orange", hex: "#de7a37" },
    { name: "Purple", hex: "#8056a8" }, { name: "Beige", hex: "#bba17e" },
  ],
  cordColors: ["White", "Black", "Gray", "Blue", "Red", "Pink", "Green", "Purple", "Beige"],
  materials: ["Pearl", "Gemstone", "Glass", "Acrylic", "Wood"],
  shapes: ["Round", "Cube", "Oval", "Heart", "Letter"],
  sizes: ["4 mm", "6 mm", "8 mm", "10 mm"],
  charms: ["None", "Heart", "Star", "Moon", "Initials", "Butterfly", "Infinity"],
  finishes: ["Silver", "Gold", "Rose Gold", "Matte Black"],
  presets: ["Classic", "Alternating", "Rainbow", "Ombré"],
};

export const BRACELET_VIEW_IMAGES = {
  front: "/novelty-templates/bracelet-front.png",
  right: "/novelty-templates/bracelet-right.png",
  back: "/novelty-templates/bracelet-back.png",
  left: "/novelty-templates/bracelet-left.png",
};

const normalizeBraceletView = (view) => (
  view === "side" ? "right" : ["front", "left", "right", "back"].includes(view) ? view : "front"
);

// Exact per-view geometry calibrated to the 4 transparent Bead-tastics bracelet PNGs.
// Beads are listed in back-to-front depth order so overlapping spheres stack naturally.
const BRACELET_VIEWS = {
  front: {
    width: 1024,
    height: 439,
    plateOnTop: true,
    printArea: [0.30, 0.68, 0.39, 0.21],
    placementNorm: [0.49, 0.79],
    beads: [
      { idx: 14, x: 166, y: 82, r: 40 },
      { idx: 15, x: 846, y: 82, r: 40 },
      { idx: 0, x: 318, y: 152, r: 43 },
      { idx: 7, x: 689, y: 152, r: 43 },
      { idx: 1, x: 252, y: 175, r: 43 },
      { idx: 8, x: 755, y: 175, r: 43 },
      { idx: 2, x: 199, y: 205, r: 44 },
      { idx: 9, x: 809, y: 205, r: 44 },
      { idx: 3, x: 160, y: 242, r: 44 },
      { idx: 10, x: 846, y: 242, r: 44 },
      { idx: 4, x: 174, y: 282, r: 46 },
      { idx: 11, x: 834, y: 282, r: 46 },
      { idx: 5, x: 226, y: 316, r: 47 },
      { idx: 12, x: 782, y: 316, r: 47 },
      { idx: 6, x: 282, y: 337, r: 35 },
      { idx: 13, x: 726, y: 337, r: 35 },
    ],
    cordMask: [
      "M 95 45 L 920 45 L 920 185 L 95 185 Z",
      "M 294 316 L 344 316 L 344 366 L 294 366 Z",
      "M 664 316 L 714 316 L 714 366 L 664 366 Z",
    ],
    platePath:
      "M 332 301 Q 502 322 673 301 Q 694 301 694 326 L 693 356 Q 692 377 670 379 Q 502 396 335 379 Q 312 377 312 356 L 312 326 Q 312 301 332 301 Z M 304 333 L 336 333 L 336 353 L 304 353 Z M 668 333 L 700 333 L 700 353 L 668 353 Z",
    plateText: { x: 502, y: 348, angle: 0, maxWidth: 310, fontSize: 28 },
    charmPos: { x: 502, y: 288, stemY: 308 },
  },
  left: {
    width: 1024,
    height: 438,
    plateOnTop: true,
    printArea: [0.08, 0.50, 0.21, 0.36],
    placementNorm: [0.18, 0.70],
    beads: [
      { idx: 14, x: 578, y: 76, r: 40 },
      { idx: 0, x: 480, y: 135, r: 43 },
      { idx: 1, x: 396, y: 132, r: 44 },
      { idx: 2, x: 316, y: 136, r: 44 },
      { idx: 3, x: 237, y: 147, r: 45 },
      { idx: 4, x: 165, y: 169, r: 46 },
      { idx: 5, x: 118, y: 199, r: 47 },
      { idx: 6, x: 103, y: 233, r: 47 },
      { idx: 15, x: 920, y: 206, r: 45 },
      { idx: 7, x: 762, y: 218, r: 45, isExtra: true },
      { idx: 7, x: 760, y: 256, r: 46 },
      { idx: 8, x: 721, y: 287, r: 47 },
      { idx: 9, x: 660, y: 310, r: 48 },
      { idx: 10, x: 582, y: 326, r: 48 },
      { idx: 11, x: 494, y: 336, r: 48 },
      { idx: 12, x: 402, y: 340, r: 48 },
      { idx: 13, x: 324, y: 340, r: 36 },
    ],
    cordMask: [
      "M 505 55 L 985 55 L 985 268 L 725 268 L 725 215 L 505 185 Z",
      "M 55 220 L 95 220 L 95 275 L 55 275 Z",
      "M 252 315 L 298 315 L 298 364 L 252 364 Z",
    ],
    platePath:
      "M 87 220 Q 158 272 272 292 Q 294 297 294 326 L 291 352 Q 288 375 262 374 Q 152 355 87 298 Q 78 286 80 262 L 82 232 Q 83 220 87 220 Z M 254 323 L 292 323 L 292 353 L 254 353 Z",
    plateText: { x: 175, y: 306, angle: 23, maxWidth: 150, fontSize: 22 },
    charmPos: { x: 185, y: 256, stemY: 278 },
  },
  right: {
    width: 1024,
    height: 439,
    plateOnTop: true,
    printArea: [0.71, 0.50, 0.21, 0.36],
    placementNorm: [0.82, 0.70],
    beads: [
      { idx: 15, x: 428, y: 74, r: 40 },
      { idx: 7, x: 542, y: 133, r: 43 },
      { idx: 8, x: 626, y: 131, r: 44 },
      { idx: 9, x: 707, y: 136, r: 44 },
      { idx: 10, x: 785, y: 147, r: 45 },
      { idx: 11, x: 856, y: 169, r: 46 },
      { idx: 12, x: 902, y: 199, r: 47 },
      { idx: 13, x: 916, y: 233, r: 47 },
      { idx: 14, x: 96, y: 206, r: 45 },
      { idx: 0, x: 255, y: 218, r: 45, isExtra: true },
      { idx: 0, x: 259, y: 256, r: 46 },
      { idx: 1, x: 297, y: 287, r: 47 },
      { idx: 2, x: 359, y: 310, r: 48 },
      { idx: 3, x: 437, y: 326, r: 48 },
      { idx: 4, x: 525, y: 336, r: 48 },
      { idx: 5, x: 616, y: 340, r: 48 },
      { idx: 6, x: 695, y: 340, r: 36 },
    ],
    cordMask: [
      "M 35 55 L 518 55 L 518 185 L 295 215 L 295 268 L 35 268 Z",
      "M 926 220 L 966 220 L 966 275 L 926 275 Z",
      "M 722 315 L 768 315 L 768 364 L 722 364 Z",
    ],
    platePath:
      "M 932 220 Q 862 272 748 292 Q 726 297 726 326 L 729 352 Q 732 375 758 374 Q 868 355 932 298 Q 942 286 940 262 L 938 232 Q 937 220 932 220 Z M 728 323 L 766 323 L 766 353 L 728 353 Z",
    plateText: { x: 844, y: 306, angle: -23, maxWidth: 150, fontSize: 22 },
    charmPos: { x: 834, y: 256, stemY: 278 },
  },
  back: {
    width: 1024,
    height: 438,
    plateOnTop: false,
    printArea: [0.35, 0.05, 0.30, 0.22],
    placementNorm: [0.50, 0.17],
    beads: [
      { idx: 13, x: 325, y: 92, r: 41 },
      { idx: 6, x: 699, y: 92, r: 41 },
      { idx: 12, x: 265, y: 108, r: 42 },
      { idx: 5, x: 759, y: 108, r: 42 },
      { idx: 11, x: 209, y: 131, r: 43 },
      { idx: 4, x: 815, y: 131, r: 43 },
      { idx: 10, x: 168, y: 164, r: 44 },
      { idx: 3, x: 856, y: 164, r: 44 },
      { idx: 9, x: 155, y: 201, r: 45 },
      { idx: 2, x: 869, y: 201, r: 45 },
      { idx: 8, x: 171, y: 238, r: 46 },
      { idx: 1, x: 853, y: 238, r: 46 },
      { idx: 7, x: 217, y: 272, r: 47 },
      { idx: 0, x: 807, y: 272, r: 47 },
      { idx: 7, x: 280, y: 297, r: 48, isExtra: true },
      { idx: 0, x: 744, y: 297, r: 48, isExtra: true },
      { idx: 15, x: 135, y: 370, r: 45 },
      { idx: 14, x: 889, y: 370, r: 45 },
    ],
    cordMask: [
      "M 45 275 L 975 275 L 975 430 L 45 430 Z",
      "M 352 60 L 392 60 L 392 104 L 352 104 Z",
      "M 632 60 L 672 60 L 672 104 L 632 104 Z",
    ],
    platePath:
      "M 378 36 Q 512 10 646 36 Q 668 42 668 68 L 664 98 Q 660 116 640 114 Q 512 88 384 114 Q 364 116 360 98 L 356 68 Q 356 42 378 36 Z M 358 67 L 386 67 L 386 92 L 358 92 Z M 638 67 L 666 67 L 666 92 L 638 92 Z",
    plateText: null,
    charmPos: null,
  },
};

const FINISH_COLORS = {
  Silver: ["#e5e8ea", "#aeb5bd", "#f6f7f8"],
  Gold: ["#f8d878", "#ae7628", "#fff0a8"],
  "Rose Gold": ["#f0c5b6", "#a76560", "#ffe0d2"],
  "Matte Black": ["#747b89", "#242c39", "#9ca3b0"],
};

export const getBraceletViewPrintArea = (view = "front") => (
  (BRACELET_VIEWS[normalizeBraceletView(view)] || BRACELET_VIEWS.front).printArea
);

export const getBraceletViewPlacementCenter = (canvas, view = "front") => {
  const w = canvas?.width || 640;
  const h = canvas?.height || 440;
  const cfg = BRACELET_VIEWS[normalizeBraceletView(view)] || BRACELET_VIEWS.front;
  const aspect = cfg.width / cfg.height;
  const drawW = aspect > w / h ? w * 0.82 : h * 0.82 * aspect;
  const drawH = drawW / aspect;
  const drawX = (w - drawW) / 2;
  const drawY = (h - drawH) / 2;
  return {
    x: drawX + drawW * cfg.placementNorm[0],
    y: drawY + drawH * cfg.placementNorm[1],
  };
};

export const createDefaultBracelet = () => ({
  beads: Array.from({ length: 16 }, (_, index) => ({
    id: `bead-${index + 1}`,
    color: "White",
    material: "Pearl",
    shape: "Round",
    size: "8 mm",
    letter: "A",
  })),
  cord: "White",
  charm: "None",
  charmInitials: "AB",
  nameplate: { text: "", finish: "Silver" },
});

export const applyBraceletPreset = (current, preset) => {
  const rainbow = ["Red", "Orange", "Yellow", "Green", "Royal Blue", "Purple", "Pink"];
  return {
    ...current,
    beads: current.beads.map((bead, index) => ({
      ...bead,
      color: preset === "Alternating" ? (index % 2 ? "Black" : "White")
        : preset === "Rainbow" ? rainbow[index % rainbow.length]
          : preset === "Ombré" ? ["White", "Pink", "Pink", "Purple", "Purple", "Navy", "Navy"][index % 7]
            : "White",
    })),
  };
};

const colorHex = (name) => BRACELET_OPTIONS.colors.find((entry) => entry.name === name)?.hex || "#f4f2ed";
const shade = (hex, amount) => {
  const value = parseInt(hex.slice(1), 16);
  const channels = [value >> 16, (value >> 8) & 255, value & 255].map((channel) =>
    Math.max(0, Math.min(255, Math.round(channel * amount)))
  );
  return `rgb(${channels.join(",")})`;
};

let braceletOffscreen = null;
let braceletScratch = null;
const getCanvasBuffer = (existing, width, height) => {
  const canvas = existing || document.createElement("canvas");
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  return canvas;
};

function drawCustomBead(ctx, bead, slot) {
  const { x, y, r, isExtra } = slot;
  const effectiveShape = isExtra && bead.shape === "Letter" ? "Round" : bead.shape;
  const radius = r * ({ "4 mm": 0.64, "6 mm": 0.82, "8 mm": 0.97, "10 mm": 1.12 }[bead.size] || 0.97);
  const color = colorHex(bead.color);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  if (effectiveShape === "Cube") {
    ctx.roundRect(x - radius * 0.92, y - radius * 0.92, radius * 1.84, radius * 1.84, radius * 0.22);
  } else if (effectiveShape === "Heart") {
    ctx.moveTo(x, y + radius * 0.85);
    ctx.bezierCurveTo(x - radius * 1.45, y, x - radius * 1.05, y - radius, x, y - radius * 0.42);
    ctx.bezierCurveTo(x + radius * 1.05, y - radius, x + radius * 1.45, y, x, y + radius * 0.85);
    ctx.closePath();
  } else {
    ctx.ellipse(x, y, effectiveShape === "Oval" ? radius * 1.15 : radius, radius, 0, 0, Math.PI * 2);
  }
  const gradient = ctx.createRadialGradient(x - radius * 0.38, y - radius * 0.44, radius * 0.08, x, y, radius * 1.24);
  gradient.addColorStop(0, bead.material === "Glass" || bead.material === "Pearl" ? "#ffffff" : shade(color, 1.32));
  gradient.addColorStop(0.45, color);
  gradient.addColorStop(1, shade(color, bead.material === "Gemstone" ? 0.44 : 0.64));
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.lineWidth = bead.material === "Gemstone" ? 2.5 : 1.4;
  ctx.strokeStyle = bead.material === "Wood" ? shade(color, 0.55) : "rgba(255,255,255,0.4)";
  ctx.stroke();
  if (["Glass", "Pearl", "Acrylic"].includes(bead.material)) {
    ctx.beginPath();
    ctx.ellipse(x - radius * 0.34, y - radius * 0.42, radius * 0.21, radius * 0.1, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.52)";
    ctx.fill();
  }
  if (bead.material === "Wood") {
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.55, -0.7, 1.6);
    ctx.strokeStyle = "rgba(72,40,20,0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  if (effectiveShape === "Letter") {
    ctx.font = `bold ${Math.round(radius * 0.92)}px Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = bead.color === "Black" || bead.color === "Navy" ? "#f4f6fa" : "rgba(26,31,42,0.88)";
    ctx.fillText((bead.letter || "A").slice(0, 1).toUpperCase(), x, y + 2);
  }
  ctx.restore();
}

function drawPlateLayer(targetCtx, scratchCtx, image, cfg, finishName) {
  const { width, height, platePath } = cfg;
  const plate = new Path2D(platePath);
  const finish = FINISH_COLORS[finishName] || FINISH_COLORS.Silver;
  const metal = scratchCtx.createLinearGradient(0, 0, 0, height);
  metal.addColorStop(0, finish[0]);
  metal.addColorStop(0.5, finish[1]);
  metal.addColorStop(1, finish[2]);

  scratchCtx.save();
  scratchCtx.globalCompositeOperation = "source-over";
  scratchCtx.globalAlpha = 1;
  scratchCtx.clearRect(0, 0, width, height);
  scratchCtx.clip(plate, "evenodd");
  scratchCtx.drawImage(image, 0, 0, width, height);
  if (finishName !== "Silver") {
    scratchCtx.globalCompositeOperation = "multiply";
    scratchCtx.globalAlpha = finishName === "Matte Black" ? 0.85 : 0.80;
    scratchCtx.fillStyle = metal;
    scratchCtx.fillRect(0, 0, width, height);
  }
  scratchCtx.globalCompositeOperation = "destination-in";
  scratchCtx.globalAlpha = 1;
  scratchCtx.drawImage(image, 0, 0, width, height);
  scratchCtx.restore();

  targetCtx.drawImage(scratchCtx.canvas, 0, 0);
}

export function drawBraceletCustomization(ctx, image, bounds, view, design) {
  if (!image) return;
  const normalized = normalizeBraceletView(view);
  const cfg = BRACELET_VIEWS[normalized] || BRACELET_VIEWS.front;
  const { width, height } = cfg;

  braceletOffscreen = getCanvasBuffer(braceletOffscreen, width, height);
  braceletScratch = getCanvasBuffer(braceletScratch, width, height);
  const octx = braceletOffscreen.getContext("2d");
  const sctx = braceletScratch.getContext("2d");

  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, width, height);
  octx.drawImage(image, 0, 0, width, height);

  // 1. Tint braided cord & macrame sliding knot (excluding beads and metal nameplate)
  if (design.cord && design.cord !== "White") {
    sctx.save();
    sctx.globalCompositeOperation = "source-over";
    sctx.globalAlpha = 1;
    sctx.clearRect(0, 0, width, height);
    sctx.fillStyle = colorHex(design.cord);
    cfg.cordMask.forEach((path) => sctx.fill(new Path2D(path)));
    sctx.globalCompositeOperation = "destination-out";
    cfg.beads.forEach((slot) => {
      sctx.beginPath();
      sctx.arc(slot.x, slot.y, slot.r + 1, 0, Math.PI * 2);
      sctx.fill();
    });
    sctx.fill(new Path2D(cfg.platePath), "evenodd");
    sctx.restore();

    octx.save();
    octx.globalCompositeOperation = "multiply";
    octx.globalAlpha = 0.88;
    octx.drawImage(braceletScratch, 0, 0);
    octx.restore();
  }

  // 2. Apply metal finish on back nameplate before beads if nameplate sits behind beads
  if (!cfg.plateOnTop) {
    drawPlateLayer(octx, sctx, image, cfg, design.nameplate.finish);
  }

  // 3. Clip base bracelet (cord + default white beads + back plate) strictly to PNG alpha
  octx.globalCompositeOperation = "destination-in";
  octx.globalAlpha = 1;
  octx.drawImage(image, 0, 0, width, height);
  octx.globalCompositeOperation = "source-over";

  // 4. Customize beads in exact back-to-front depth order
  cfg.beads.forEach((slot) => {
    const bead = design.beads[slot.idx];
    if (!bead) return;
    const isDefault =
      bead.color === "White" &&
      bead.material === "Pearl" &&
      bead.shape === "Round" &&
      bead.size === "8 mm";
    if (isDefault) return;

    const isPhotoTintOnly =
      bead.material === "Pearl" &&
      (bead.shape === "Round" || (slot.isExtra && bead.shape === "Letter")) &&
      bead.size === "8 mm";

    if (isPhotoTintOnly) {
      // Preserve real studio pearl highlights & ambient occlusion via photo multiply
      sctx.save();
      sctx.globalCompositeOperation = "source-over";
      sctx.globalAlpha = 1;
      sctx.clearRect(0, 0, width, height);
      sctx.beginPath();
      sctx.arc(slot.x, slot.y, slot.r, 0, Math.PI * 2);
      sctx.clip();
      sctx.drawImage(image, 0, 0, width, height);
      sctx.globalCompositeOperation = "multiply";
      sctx.globalAlpha = 0.90;
      sctx.fillStyle = colorHex(bead.color);
      sctx.fillRect(slot.x - slot.r, slot.y - slot.r, slot.r * 2, slot.r * 2);
      sctx.globalCompositeOperation = "destination-in";
      sctx.globalAlpha = 1;
      sctx.drawImage(image, 0, 0, width, height);
      sctx.restore();
      octx.drawImage(braceletScratch, 0, 0);
    } else {
      // If bead is smaller or non-round, clear only the original white sphere cleanly
      if (bead.size === "4 mm" || bead.size === "6 mm" || bead.shape === "Heart" || bead.shape === "Cube") {
        octx.save();
        octx.globalCompositeOperation = "destination-out";
        octx.beginPath();
        octx.arc(slot.x, slot.y, slot.r * 0.94, 0, Math.PI * 2);
        octx.fill();
        octx.restore();
      }
      drawCustomBead(octx, bead, slot);
    }
  });

  // 5. Redraw foreground nameplate cleanly ON TOP of partially-occluded adjacent beads
  if (cfg.plateOnTop) {
    drawPlateLayer(octx, sctx, image, cfg, design.nameplate.finish);
  }

  // 6. Engraved nameplate text (perspective-aligned on front, left, and right)
  if (cfg.plateText && design.nameplate.text) {
    const { x, y, angle, maxWidth, fontSize } = cfg.plateText;
    octx.save();
    octx.translate(x, y);
    if (angle) octx.rotate((angle * Math.PI) / 180);
    octx.font = `bold ${fontSize}px Georgia, serif`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.shadowColor = design.nameplate.finish === "Matte Black" ? "rgba(0,0,0,0.45)" : "rgba(255,255,255,0.65)";
    octx.shadowBlur = 1;
    octx.fillStyle =
      design.nameplate.finish === "Matte Black"
        ? "#e7e9ee"
        : design.nameplate.finish === "Gold"
          ? "#553d12"
          : "#4f4f56";
    octx.fillText(design.nameplate.text.slice(0, 18), 0, 0, maxWidth);
    octx.restore();
  }

  // 7. Charm accent anchored cleanly to the nameplate
  if (cfg.charmPos && design.charm && design.charm !== "None") {
    const symbols = { Star: "★", Heart: "♥", Moon: "☾", Butterfly: "🦋", Infinity: "∞" };
    const { x, y, stemY } = cfg.charmPos;
    const charmColor =
      design.nameplate.finish === "Gold"
        ? "#e8c45e"
        : design.nameplate.finish === "Rose Gold"
          ? "#dfa090"
          : design.nameplate.finish === "Matte Black"
            ? "#9ca3b0"
            : "#d6dbe2";
    octx.save();
    octx.strokeStyle = charmColor;
    octx.lineWidth = 4;
    octx.beginPath();
    octx.moveTo(x, stemY);
    octx.lineTo(x, y + 6);
    octx.stroke();
    octx.shadowColor = "rgba(0,0,0,0.5)";
    octx.shadowBlur = 8;
    octx.font = design.charm === "Initials" ? "bold 26px Georgia, serif" : "bold 42px sans-serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = charmColor;
    octx.fillText(
      design.charm === "Initials" ? (design.charmInitials || "AB").slice(0, 2).toUpperCase() : symbols[design.charm],
      x,
      y - 6
    );
    octx.restore();
  }

  octx.restore();
  ctx.drawImage(braceletOffscreen, bounds.x, bounds.y, bounds.width, bounds.height);
}
