// Intention Bracelet Customizer
// Calibrated to the exact 1024x570 transparent front & back intention bracelet PNGs.

export const INTENTION_BRACELET_VIEW_IMAGES = {
  front: "/novelty-templates/intention-bracelet-front.png",
  back: "/novelty-templates/intention-bracelet-back.png",
};

export const normalizeIntentionBraceletView = (view) => (view === "back" ? "back" : "front");

export const INTENTION_BRACELET_OPTIONS = {
  cordColors: [
    { name: "White", hex: "#f4f2ef" }, { name: "Black", hex: "#30303a" },
    { name: "Gray", hex: "#858992" }, { name: "Navy", hex: "#263e70" },
    { name: "Royal Blue", hex: "#2671c2" }, { name: "Red", hex: "#c53845" },
    { name: "Pink", hex: "#db7fad" }, { name: "Green", hex: "#3a946a" },
    { name: "Purple", hex: "#8056a8" }, { name: "Beige", hex: "#bba17e" },
  ],
  finishes: ["Silver", "Gold", "Rose Gold", "Matte Black"],
  shapes: ["Ring", "Circle", "Oval", "Heart", "Hexagon"],
  charms: ["Key", "None", "Heart", "Star", "Moon", "Infinity", "Butterfly"],
  sizes: ["6 in", "6.5 in", "7 in", "7.5 in", "8 in", "8.5 in"],
  intentions: ["HOPE", "LOVE", "COURAGE", "STRENGTH", "BELIEVE", "BREATHE", "GRATITUDE", "DREAM"],
};

export const createDefaultIntentionBracelet = () => ({
  leftCord: "White",
  rightCord: "White",
  word: "",
  shape: "Ring",
  finish: "Silver",
  charm: "Key",
  size: "7 in",
  textSize: 20,
  letterSpacing: 2,
  textRotation: 0,
  textPlacement: "Top arc",
  textX: 0,
  textY: 0,
});

const IMG_W = 1024;
const IMG_H = 570;

const INTENTION_VIEWS = {
  front: {
    plate: { x: 644, y: 432, outer: 117, inner: 66 },
    // Left cord (wearer's left — lower-left arc + knots)
    leftCordMask: [
      "M 160 135 L 274 142 L 320 176 L 295 290 L 520 426 L 548 560 L 160 560 Z",
      "M 480 452 L 580 420 Q 604 432 598 462 L 516 522 Q 485 506 480 452 Z",
    ],
    // Right cord (wearer's right — upper-right arc + knots)
    rightCordMask: [
      "M 546 12 L 870 12 L 870 465 L 748 450 L 730 335 L 524 84 Z",
      "M 688 386 L 774 340 Q 804 365 798 412 L 708 446 Q 682 422 688 386 Z",
    ],
    // Cord knots overlapping the ring (kept cleanly above replacement plates & excluded from plate finish)
    plateKnots: [
      { cord: "left", path: "M 480 452 L 580 420 Q 604 432 598 462 L 516 522 Q 485 506 480 452 Z" },
      { cord: "right", path: "M 688 386 L 774 340 Q 804 365 798 412 L 708 446 Q 682 422 688 386 Z" },
    ],
    // Clasp + jump rings + cord end-caps (follows exact diagonal rims of both metal end-caps)
    hardwareMask: [
      "M 274 142 L 260 12 L 548 12 L 530 78 L 468 198 L 350 198 L 318 176 Z",
    ],
    // Dangling key charm below the closed bottom oval chain link (preserves full oval link when charm = None)
    keyMask: "M 405 196 L 450 196 L 453 182 L 545 182 L 545 348 L 405 348 Z",
    charmAnchor: { ringX: 434, ringY: 193, x: 456, y: 266 },
    showText: true,
    printArea: [0.51, 0.55, 0.24, 0.41],
    placementNorm: [644 / IMG_W, 432 / IMG_H],
  },
  back: {
    plate: { x: 362, y: 428, outer: 117, inner: 66 },
    // Flipped 180°: physical leftCord is now on the RIGHT arc, physical rightCord is on the LEFT arc
    leftCordMask: [
      "M 845 135 L 728 138 L 686 174 L 710 286 L 486 424 L 460 560 L 845 560 Z",
      "M 526 448 L 426 416 Q 402 428 408 458 L 490 518 Q 521 502 526 448 Z",
    ],
    rightCordMask: [
      "M 456 12 L 135 12 L 135 462 L 258 448 L 276 332 L 474 78 Z",
      "M 318 382 L 232 336 Q 202 361 208 408 L 298 442 Q 324 418 318 382 Z",
    ],
    plateKnots: [
      { cord: "left", path: "M 526 448 L 426 416 Q 402 428 408 458 L 490 518 Q 521 502 526 448 Z" },
      { cord: "right", path: "M 318 382 L 232 336 Q 202 361 208 408 L 298 442 Q 324 418 318 382 Z" },
    ],
    hardwareMask: [
      "M 456 12 L 732 12 L 728 138 L 686 174 L 650 196 L 538 196 L 472 76 Z",
    ],
    keyMask: "M 455 182 L 548 182 L 551 195 L 598 195 L 598 348 L 455 348 Z",
    charmAnchor: { ringX: 568, ringY: 192, x: 546, y: 266 },
    showText: false,
    printArea: [0.24, 0.54, 0.24, 0.41],
    placementNorm: [362 / IMG_W, 428 / IMG_H],
  },
};

const finishPalette = {
  Silver: ["#fffefa", "#bbc0c5", "#f2f3f4", "#555a61"],
  Gold: ["#fff0aa", "#b67e2e", "#f7d477", "#6f4a17"],
  "Rose Gold": ["#ffe1d4", "#b3736b", "#eab5a3", "#6d423c"],
  "Matte Black": ["#8c929b", "#262d3a", "#4b5360", "#151a22"],
};

const cordHex = (name) =>
  INTENTION_BRACELET_OPTIONS.cordColors.find((option) => option.name === name)?.hex || "#f4f2ef";

export const getIntentionBraceletPrintArea = (view = "front") =>
  (INTENTION_VIEWS[normalizeIntentionBraceletView(view)] || INTENTION_VIEWS.front).printArea;

export const getIntentionBraceletPlacementCenter = (canvas, view = "front") => {
  const w = canvas?.width || 640;
  const h = canvas?.height || 440;
  const cfg = INTENTION_VIEWS[normalizeIntentionBraceletView(view)] || INTENTION_VIEWS.front;
  const aspect = IMG_W / IMG_H;
  const drawW = aspect > w / h ? w * 0.82 : h * 0.82 * aspect;
  const drawH = drawW / aspect;
  const drawX = (w - drawW) / 2;
  const drawY = (h - drawH) / 2;
  return {
    x: drawX + drawW * cfg.placementNorm[0],
    y: drawY + drawH * cfg.placementNorm[1],
  };
};

export function getIntentionBraceletBounds(bounds, size) {
  const scale = { "6 in": 0.86, "6.5 in": 0.93, "7 in": 1, "7.5 in": 1.03, "8 in": 1.06, "8.5 in": 1.09 }[size] || 1;
  const width = bounds.width * scale;
  const height = bounds.height * scale;
  return { x: bounds.x + (bounds.width - width) / 2, y: bounds.y + (bounds.height - height) / 2, width, height };
}

function platePath(ctx, plate, shape) {
  ctx.beginPath();
  if (shape === "Ring") {
    ctx.arc(plate.x, plate.y, plate.outer, 0, Math.PI * 2);
    ctx.moveTo(plate.x + plate.inner, plate.y);
    ctx.arc(plate.x, plate.y, plate.inner, 0, Math.PI * 2);
  } else if (shape === "Circle") {
    ctx.arc(plate.x, plate.y, 112, 0, Math.PI * 2);
  } else if (shape === "Oval") {
    ctx.ellipse(plate.x, plate.y, 122, 92, 0, 0, Math.PI * 2);
  } else if (shape === "Heart") {
    ctx.moveTo(plate.x, plate.y + 106);
    ctx.bezierCurveTo(plate.x - 165, plate.y + 10, plate.x - 126, plate.y - 112, plate.x, plate.y - 54);
    ctx.bezierCurveTo(plate.x + 126, plate.y - 112, plate.x + 165, plate.y + 10, plate.x, plate.y + 106);
    ctx.closePath();
  } else {
    for (let index = 0; index < 6; index += 1) {
      const angle = -Math.PI / 2 + (index * Math.PI) / 3;
      const x = plate.x + Math.cos(angle) * 114;
      const y = plate.y + Math.sin(angle) * 114;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
}

let intentionBuffer = null;
let intentionScratch = null;
const getBuf = (existing, w, h) => {
  const c = existing || document.createElement("canvas");
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  return c;
};

function drawTintedRegion(octx, sctx, source, maskPaths, excludePaths, color, alpha) {
  sctx.save();
  sctx.globalCompositeOperation = "source-over";
  sctx.globalAlpha = 1;
  sctx.clearRect(0, 0, IMG_W, IMG_H);
  sctx.fillStyle = color;
  maskPaths.forEach((p) => sctx.fill(new Path2D(p)));
  if (excludePaths?.length) {
    sctx.globalCompositeOperation = "destination-out";
    excludePaths.forEach((p) => sctx.fill(new Path2D(p)));
  }
  sctx.restore();

  octx.save();
  octx.globalCompositeOperation = "multiply";
  octx.globalAlpha = alpha;
  octx.drawImage(sctx.canvas, 0, 0);
  octx.restore();
}

function drawAlternativePlate(octx, sctx, source, cfg, design) {
  const { plate } = cfg;
  const colors = finishPalette[design.finish] || finishPalette.Silver;

  // Cleanly erase original ring plate (keeping background 100% transparent!)
  octx.save();
  octx.globalCompositeOperation = "destination-out";
  octx.beginPath();
  octx.arc(plate.x, plate.y, plate.outer + 3, 0, Math.PI * 2);
  octx.fill();
  octx.restore();

  // Draw new brushed metallic plate in chosen shape & finish
  octx.save();
  platePath(octx, plate, design.shape);
  const gradient = octx.createLinearGradient(
    plate.x - 120,
    plate.y - 115,
    plate.x + 118,
    plate.y + 115
  );
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.35, colors[1]);
  gradient.addColorStop(0.68, colors[2]);
  gradient.addColorStop(1, colors[3]);
  octx.shadowColor = "rgba(0,0,0,0.45)";
  octx.shadowBlur = 12;
  octx.shadowOffsetY = 6;
  octx.fillStyle = gradient;
  octx.fill();
  octx.shadowColor = "transparent";
  octx.lineWidth = 4;
  octx.strokeStyle = colors[3];
  octx.stroke();
  octx.restore();

  // Redraw the real photographed cord knots cleanly ON TOP of the new plate edges (with cord colors!)
  cfg.plateKnots.forEach(({ cord, path }) => {
    const cordName = cord === "left" ? design.leftCord : design.rightCord;
    sctx.save();
    sctx.globalCompositeOperation = "source-over";
    sctx.globalAlpha = 1;
    sctx.clearRect(0, 0, IMG_W, IMG_H);
    sctx.clip(new Path2D(path));
    sctx.drawImage(source, 0, 0, IMG_W, IMG_H);
    if (cordName !== "White") {
      sctx.globalCompositeOperation = "multiply";
      sctx.globalAlpha = 0.88;
      sctx.fillStyle = cordHex(cordName);
      sctx.fillRect(0, 0, IMG_W, IMG_H);
    }
    sctx.globalCompositeOperation = "destination-in";
    sctx.globalAlpha = 1;
    sctx.drawImage(source, 0, 0, IMG_W, IMG_H);
    sctx.restore();
    octx.drawImage(sctx.canvas, 0, 0);
  });
}

function drawCharmReplacement(octx, cfg, design) {
  if (design.charm === "Key") return;
  // Cleanly erase photographed key charm via destination-out (transparent over studio grid!)
  octx.save();
  octx.globalCompositeOperation = "destination-out";
  octx.fill(new Path2D(cfg.keyMask));
  octx.restore();

  if (design.charm === "None") return;

  const symbols = { Heart: "♥", Star: "★", Moon: "☾", Infinity: "∞", Butterfly: "🦋" };
  const { ringX, ringY, x, y } = cfg.charmAnchor;
  const colors = finishPalette[design.finish] || finishPalette.Silver;

  octx.save();
  // Connecting bail / jump link from bottom clasp ring to charm
  octx.strokeStyle = colors[1];
  octx.lineWidth = 5;
  octx.beginPath();
  octx.moveTo(ringX, ringY);
  octx.lineTo(x, y - 34);
  octx.stroke();

  const gradient = octx.createLinearGradient(x - 45, y - 45, x + 45, y + 45);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.5, colors[1]);
  gradient.addColorStop(1, colors[2]);
  octx.font =
    design.charm === "Butterfly"
      ? "78px Segoe UI Emoji, sans-serif"
      : "bold 92px Georgia, serif";
  octx.textAlign = "center";
  octx.textBaseline = "middle";
  octx.shadowColor = "rgba(0,0,0,0.5)";
  octx.shadowBlur = 8;
  octx.shadowOffsetY = 5;
  octx.lineWidth = 2.5;
  octx.strokeStyle = colors[3];
  octx.fillStyle = gradient;
  octx.strokeText(symbols[design.charm] || "", x, y);
  octx.fillText(symbols[design.charm] || "", x, y);
  octx.restore();
}

function drawStampedText(octx, cfg, design) {
  if (!cfg.showText) return;
  const word = design.word.trim().slice(0, 18).toUpperCase();
  if (!word) return;
  const { plate } = cfg;

  octx.save();
  platePath(octx, plate, design.shape);
  octx.clip("evenodd");
  octx.translate(plate.x + design.textX, plate.y + design.textY);
  octx.rotate((design.textRotation * Math.PI) / 180);
  const scaledSize = Math.max(11, Math.round(design.textSize * 0.88));
  octx.font = `600 ${scaledSize}px Georgia, serif`;
  octx.textAlign = "center";
  octx.textBaseline = "middle";
  octx.fillStyle =
    design.finish === "Matte Black"
      ? "#e3e7ee"
      : design.finish === "Gold"
        ? "#52380f"
        : "#45484f";
  octx.shadowColor = design.finish === "Matte Black" ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.75)";
  octx.shadowBlur = 1;

  const letters = [...word];
  if (design.shape === "Ring" || design.textPlacement.includes("arc")) {
    const radius = design.shape === "Ring" ? 91 : design.shape === "Oval" ? 68 : 80;
    const widths = letters.map((letter) => octx.measureText(letter).width + design.letterSpacing);
    const totalAngle = widths.reduce((sum, width) => sum + width, 0) / radius;
    const bottom = design.textPlacement === "Bottom arc";
    const left = design.textPlacement === "Left arc";
    const right = design.textPlacement === "Right arc";
    const center = bottom ? Math.PI / 2 : left ? Math.PI : right ? 0 : -Math.PI / 2;
    let angle = center + (bottom || left ? totalAngle / 2 : -totalAngle / 2);
    letters.forEach((letter, index) => {
      const step = widths[index] / radius;
      angle += (bottom || left ? -step : step) / 2;
      octx.save();
      octx.translate(Math.cos(angle) * radius, Math.sin(angle) * radius);
      octx.rotate(angle + (bottom || left ? -Math.PI / 2 : Math.PI / 2));
      octx.fillText(letter, 0, 0);
      octx.restore();
      angle += (bottom || left ? -step : step) / 2;
    });
  } else {
    const widths = letters.map((letter) => octx.measureText(letter).width + design.letterSpacing);
    let x = -widths.reduce((sum, width) => sum + width, 0) / 2;
    const y = design.textPlacement === "Upper center" ? -40 : design.textPlacement === "Lower center" ? 40 : 0;
    letters.forEach((letter, index) => {
      octx.fillText(letter, x + widths[index] / 2, y);
      x += widths[index];
    });
  }
  octx.restore();
}

export function drawIntentionBracelet(ctx, source, bounds, design, view = "front") {
  if (!source || !bounds) return;
  const cfg = INTENTION_VIEWS[normalizeIntentionBraceletView(view)] || INTENTION_VIEWS.front;

  intentionBuffer = getBuf(intentionBuffer, IMG_W, IMG_H);
  intentionScratch = getBuf(intentionScratch, IMG_W, IMG_H);
  const octx = intentionBuffer.getContext("2d");
  const sctx = intentionScratch.getContext("2d");

  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, IMG_W, IMG_H);
  octx.drawImage(source, 0, 0, IMG_W, IMG_H);

  // 1. Tint Left Cord & Right Cord (excluding metal ring outside the knots & clasp hardware)
  const knotPaths = cfg.plateKnots.map((k) => k.path);
  const ringExclude = `M ${cfg.plate.x + cfg.plate.outer} ${cfg.plate.y} A ${cfg.plate.outer} ${cfg.plate.outer} 0 1 0 ${cfg.plate.x - cfg.plate.outer} ${cfg.plate.y} A ${cfg.plate.outer} ${cfg.plate.outer} 0 1 0 ${cfg.plate.x + cfg.plate.outer} ${cfg.plate.y} Z`;

  if (design.leftCord && design.leftCord !== "White") {
    // Main left cord arc (excluding metal ring & clasp)
    drawTintedRegion(octx, sctx, source, [cfg.leftCordMask[0]], [ringExclude, ...cfg.hardwareMask], cordHex(design.leftCord), 0.88);
    // Left cord knot overlapping the ring
    drawTintedRegion(octx, sctx, source, [cfg.leftCordMask[1]], null, cordHex(design.leftCord), 0.88);
  }
  if (design.rightCord && design.rightCord !== "White") {
    // Main right cord arc (excluding metal ring & clasp)
    drawTintedRegion(octx, sctx, source, [cfg.rightCordMask[0]], [ringExclude, ...cfg.hardwareMask], cordHex(design.rightCord), 0.88);
    // Right cord knot overlapping the ring
    drawTintedRegion(octx, sctx, source, [cfg.rightCordMask[1]], null, cordHex(design.rightCord), 0.88);
  }

  // 2. Apply Metal Finish to Clasp, Cord End-Caps, Key Charm & Ring Plate (excluding cord knots!)
  if (design.finish && design.finish !== "Silver") {
    const metalColor =
      design.finish === "Matte Black"
        ? "#3d4452"
        : finishPalette[design.finish]?.[2] || "#f2f3f4";
    const metalAlpha = design.finish === "Matte Black" ? 0.86 : 0.82;
    const metalZones = [...cfg.hardwareMask];
    if (design.charm === "Key") metalZones.push(cfg.keyMask);
    if (design.shape === "Ring") metalZones.push(ringExclude);
    drawTintedRegion(
      octx,
      sctx,
      source,
      metalZones,
      [...knotPaths],
      metalColor,
      metalAlpha
    );
  }

  // 3. Clip base tinted cords & metal strictly to PNG alpha silhouette
  octx.globalCompositeOperation = "destination-in";
  octx.globalAlpha = 1;
  octx.drawImage(source, 0, 0, IMG_W, IMG_H);
  octx.globalCompositeOperation = "source-over";

  // 4. Alternative plate shape (Circle / Oval / Heart / Hexagon)
  if (design.shape !== "Ring") {
    drawAlternativePlate(octx, sctx, source, cfg, design);
  }

  // 5. Symbolic charm replacement (Key / None / Heart / Star / Moon / Infinity / Butterfly)
  drawCharmReplacement(octx, cfg, design);

  // 6. Stamped intention word (front view, clipped strictly inside metal plate)
  drawStampedText(octx, cfg, design);

  octx.restore();
  ctx.drawImage(intentionBuffer, bounds.x, bounds.y, bounds.width, bounds.height);
}
