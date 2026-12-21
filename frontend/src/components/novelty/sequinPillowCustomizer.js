import { drawStudioRichTextLayer } from "./NoveltyPhase1Tools";

// Sequin & Photo Collage Pillow Customizer
// Calibrated to the exact 1024x1024 transparent front & back sequin pillow templates.

export const SEQUIN_PILLOW_VIEW_IMAGES = {
  front: "/novelty-templates/sequin-pillow-front.png",
  back: "/novelty-templates/sequin-pillow-back.png",
};

export const normalizeSequinPillowView = (view) => (view === "back" ? "back" : "front");

export const SEQUIN_PILLOW_OPTIONS = {
  sequinColors: [
    { name: "Silver", hex: "#f2f2f4" },
    { name: "Gold", hex: "#d8b85d" },
    { name: "Rose Gold", hex: "#dba9a7" },
    { name: "Black", hex: "#383c4c" },
    { name: "Royal Blue", hex: "#3874c4" },
    { name: "Red", hex: "#c13d52" },
    { name: "Pink", hex: "#dc8fba" },
    { name: "Purple", hex: "#8559b0" },
    { name: "Green", hex: "#439775" },
  ],
  backFabricColors: [
    { name: "White", hex: "#f2f2f4" },
    { name: "Black", hex: "#303343" },
    { name: "Gray", hex: "#969ba5" },
    { name: "Navy", hex: "#263756" },
    { name: "Royal Blue", hex: "#3866aa" },
    { name: "Red", hex: "#ad4a55" },
    { name: "Pink", hex: "#d69bb9" },
    { name: "Purple", hex: "#76588e" },
    { name: "Beige", hex: "#bda98b" },
  ],
  shapes: ["Square", "Rectangle", "Round"],
  orientations: ["Landscape", "Portrait"],
  sizes: ["6×9 in (Small)", "14 in", "15×18 in (Large)", "16 in", "18 in", "20 in"],
  graphics: ["None", "Star", "Heart", "Lightning", "Gamepad", "Crown", "Fire"],
  borders: [
    "None",
    "Gold Foil Frame",
    "Festive Holiday",
    "Neon Arcade",
    "Stars & Confetti",
    "Heart Garland",
    "Varsity Stripe",
    "Solid Color Border",
  ],
};

export const createDefaultSequinPillow = () => ({
  sequinColor: "Silver",
  backFabricColor: "White",
  shape: "Square",
  orientation: "Landscape",
  size: "16 in",
  layoutMode: "single", // "single" | "collage"
  hiddenPhoto: null,
  collagePhotos: [], // up to 10 { id, name, imgObj }
  hiddenGraphic: null,
  hiddenText: "",
  hiddenTextStyle: {
    fontFamily: "Anton",
    fontSize: 68,
    fillMode: "solid",
    color: "#ffffff",
    secondaryColor: "#ff8a00",
    outline: false,
    outlineColor: "#000000",
    shadow: false,
    curveAngle: 0,
    x: 0.5,
    y: 0.68,
  },
  graphic: "None",
  borderStyle: "None",
  borderColor: "#f59e0b",
  swipeEnabled: true,
  revealMode: "hidden",
  strokes: [],
});

const getHex = (options, name) => options.find((option) => option.name === name)?.hex || options[0].hex;

const sizeScale = (size) =>
  ({
    "6×9 in (Small)": 0.82,
    "14 in": 0.86,
    "15×18 in (Large)": 1.08,
    "16 in": 1,
    "18 in": 1.1,
    "20 in": 1.2,
  }[size] || 1);

const layerCache = new WeakMap();

export function getSequinPillowBounds(canvasWidth, canvasHeight, image, design) {
  const imageAspect = (image?.naturalWidth || image?.width || 1) / (image?.naturalHeight || image?.height || 1);
  const fitWidth =
    imageAspect > canvasWidth / canvasHeight ? canvasWidth * 0.84 : canvasHeight * 0.84 * imageAspect;
  const fitHeight =
    imageAspect > canvasWidth / canvasHeight ? fitWidth / imageAspect : canvasHeight * 0.84;
  const scale = sizeScale(design.size);
  const isRect = design.shape === "Rectangle";
  const isPortrait = isRect && design.orientation === "Portrait";
  const width = fitWidth * scale * (isRect ? (isPortrait ? 0.84 : 1.14) : 1);
  const height = fitHeight * scale * (isRect ? (isPortrait ? 1.12 : 0.84) : 1);
  return { x: (canvasWidth - width) / 2, y: (canvasHeight - height) / 2, width, height };
}

export function isInsideSequinPillow(point, bounds, shape) {
  if (!bounds) return false;
  const padX = bounds.width * 0.055;
  const padY = bounds.height * 0.065;
  if (
    point.x < bounds.x + padX ||
    point.y < bounds.y + padY ||
    point.x > bounds.x + bounds.width - padX ||
    point.y > bounds.y + bounds.height - padY
  )
    return false;
  if (shape !== "Round") return true;
  const dx = (point.x - bounds.x - bounds.width / 2) / (bounds.width * 0.38);
  const dy = (point.y - bounds.y - bounds.height * 0.51) / (bounds.height * 0.38);
  return dx * dx + dy * dy <= 1;
}

function applyPillowSilhouetteMask(targetCtx, templateImage, shape, side = 1024) {
  targetCtx.save();
  targetCtx.globalCompositeOperation = "destination-in";
  targetCtx.globalAlpha = 1;
  if (shape === "Round") {
    targetCtx.beginPath();
    targetCtx.ellipse(side / 2, side * 0.512, side * 0.38, side * 0.38, 0, 0, Math.PI * 2);
    targetCtx.fill();
  }
  targetCtx.drawImage(templateImage, 0, 0, side, side);
  targetCtx.restore();
}

function coverImage(ctx, image, x, y, width, height) {
  if (!image?.complete || !(image.naturalWidth || image.width)) return;
  const sourceWidth = image.naturalWidth || image.width;
  const sourceHeight = image.naturalHeight || image.height;
  const sourceAspect = sourceWidth / sourceHeight;
  const targetAspect = width / height;
  const drawWidth = sourceAspect > targetAspect ? height * sourceAspect : width;
  const drawHeight = sourceAspect > targetAspect ? height : width / sourceAspect;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
  ctx.restore();
}

// Multi-Photo Collage Grid (1 to 10 photos) fitted cleanly inside the pinched pillow contour
function drawCollageGrid(ctx, photos, areaX, areaY, areaW, areaH) {
  if (!photos?.length) return;
  const valid = photos.filter((p) => p?.imgObj).slice(0, 10);
  const count = valid.length;
  if (!count) return;
  const gap = 12;
  const cols = count === 1 ? 1 : count <= 4 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  const cellH = (areaH - gap * (rows - 1)) / rows;

  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const remaining = count - idx;
    const colsInRow = r === rows - 1 && remaining < cols ? remaining : cols;
    const cellW = (areaW - gap * (colsInRow - 1)) / colsInRow;
    for (let c = 0; c < colsInRow; c++) {
      const item = valid[idx++];
      const cx = areaX + c * (cellW + gap);
      const cy = areaY + r * (cellH + gap);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(cx, cy, cellW, cellH, 16);
      ctx.clip();
      coverImage(ctx, item.imgObj, cx, cy, cellW, cellH);
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(cx, cy, cellW, cellH, 16);
      ctx.stroke();
    }
  }
}

// Decorative borders calibrated strictly inside the pillow's pinched contour (150..874, 155..875)
function drawDecorativeBorder(ctx, borderStyle, borderColor, shape) {
  if (!borderStyle || borderStyle === "None") return;
  ctx.save();
  const isRound = shape === "Round";
  const bx = 152,
    by = 156,
    bw = 720,
    bh = 716;
  const strokeFrame = (inset = 0, radius = 24) => {
    ctx.beginPath();
    if (isRound) ctx.ellipse(512, 524, 345 - inset, 345 - inset, 0, 0, Math.PI * 2);
    else ctx.roundRect(bx + inset, by + inset, bw - inset * 2, bh - inset * 2, radius);
    ctx.stroke();
  };

  if (borderStyle === "Gold Foil Frame") {
    const g = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    g.addColorStop(0, "#fef08a");
    g.addColorStop(0.5, "#d97706");
    g.addColorStop(1, "#fde047");
    ctx.strokeStyle = g;
    ctx.lineWidth = 20;
    strokeFrame(0, 22);
    ctx.lineWidth = 6;
    strokeFrame(24, 14);
  } else if (borderStyle === "Festive Holiday") {
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 18;
    strokeFrame(0, 22);
    ctx.setLineDash([28, 22]);
    ctx.strokeStyle = "#16a34a";
    ctx.lineWidth = 18;
    strokeFrame(0, 22);
    ctx.setLineDash([]);
    if (!isRound) {
      ctx.font = "42px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ["❄️", "🎄", "🎁", "⭐"].forEach((em, i) => {
        const pts = [
          [bx + 8, by + 8],
          [bx + bw - 8, by + 8],
          [bx + 8, by + bh - 8],
          [bx + bw - 8, by + bh - 8],
        ];
        ctx.fillText(em, pts[i][0], pts[i][1]);
      });
    }
  } else if (borderStyle === "Neon Arcade") {
    ctx.shadowColor = "#00f0ff";
    ctx.shadowBlur = 22;
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 14;
    strokeFrame(0, 32);
    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 6;
    strokeFrame(20, 22);
  } else if (borderStyle === "Stars & Confetti" || borderStyle === "Heart Garland") {
    const sym = borderStyle === "Heart Garland" ? "♥" : "★";
    ctx.fillStyle = borderStyle === "Heart Garland" ? "#f43f5e" : "#facc15";
    ctx.font = "bold 40px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (isRound) {
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        ctx.fillText(sym, 512 + Math.cos(a) * 336, 524 + Math.sin(a) * 336);
      }
    } else {
      for (let x = bx; x <= bx + bw; x += 80) {
        ctx.fillText(sym, x, by);
        ctx.fillText(sym, x, by + bh);
      }
      for (let y = by + 80; y < by + bh; y += 80) {
        ctx.fillText(sym, bx, y);
        ctx.fillText(sym, bx + bw, y);
      }
    }
  } else if (borderStyle === "Varsity Stripe") {
    ctx.strokeStyle = borderColor || "#2563eb";
    ctx.lineWidth = 18;
    strokeFrame(0, 20);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    strokeFrame(18, 12);
  } else if (borderStyle === "Solid Color Border") {
    ctx.strokeStyle = borderColor || "#f59e0b";
    ctx.lineWidth = 24;
    strokeFrame(0, 20);
  }
  ctx.restore();
}

function drawPresetGraphic(ctx, graphic) {
  if (graphic === "None") return;
  const symbols = {
    Star: "★",
    Heart: "♥",
    Lightning: "ϟ",
    Gamepad: "🎮",
    Crown: "👑",
    Fire: "🔥",
  };
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = ["Gamepad", "Crown", "Fire"].includes(graphic)
    ? "180px sans-serif"
    : "bold 230px Arial, sans-serif";
  ctx.fillStyle = "#1489e9";
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 7;
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 14;
  ctx.strokeText(symbols[graphic] || "", 512, 505);
  ctx.fillText(symbols[graphic] || "", 512, 505);
  ctx.restore();
}

export function drawSequinPillow(ctx, templateImage, bounds, design, view = "front") {
  if (!templateImage || !bounds) return;
  const side = 1024;
  const isBack = normalizeSequinPillowView(view) === "back";
  const cache = layerCache.get(templateImage) || {};

  // ================= BACK VIEW (BACK FABRIC SIDE) =================
  if (isBack) {
    const backKey = [design.shape, design.backFabricColor].join("|");
    if (cache.backKey !== backKey) {
      const backCanvas = document.createElement("canvas");
      backCanvas.width = backCanvas.height = side;
      const bctx = backCanvas.getContext("2d");
      bctx.drawImage(templateImage, 0, 0, side, side);
      const backColor = getHex(SEQUIN_PILLOW_OPTIONS.backFabricColors, design.backFabricColor);
      bctx.globalCompositeOperation = "multiply";
      bctx.globalAlpha = design.backFabricColor === "White" ? 0.35 : 0.90;
      bctx.fillStyle = backColor;
      bctx.fillRect(0, 0, side, side);
      applyPillowSilhouetteMask(bctx, templateImage, design.shape, side);
      cache.backKey = backKey;
      cache.backCanvas = backCanvas;
      layerCache.set(templateImage, cache);
    }

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 10;
    ctx.drawImage(cache.backCanvas, bounds.x, bounds.y, bounds.width, bounds.height);
    ctx.restore();
    return;
  }

  // ================= FRONT VIEW (INTERACTIVE REVERSIBLE SEQUIN SURFACE) =================
  const hiddenTextStyle = design.hiddenTextStyle || createDefaultSequinPillow().hiddenTextStyle;
  const collageKey = (design.collagePhotos || []).map((p) => p.id).join(",");
  const hiddenKey = [
    design.shape,
    design.orientation,
    design.backFabricColor,
    design.layoutMode,
    design.hiddenPhoto?.id,
    collageKey,
    design.hiddenGraphic?.id,
    design.graphic,
    design.borderStyle,
    design.borderColor,
    design.hiddenText,
    JSON.stringify(hiddenTextStyle),
  ].join("|");

  if (cache.hiddenKey !== hiddenKey) {
    const hidden = document.createElement("canvas");
    hidden.width = hidden.height = side;
    const back = hidden.getContext("2d");

    // Base reversible white sequin side with real sequin shading
    back.drawImage(templateImage, 0, 0, side, side);
    if (design.backFabricColor && design.backFabricColor !== "White") {
      back.save();
      back.globalCompositeOperation = "multiply";
      back.globalAlpha = 0.22;
      back.fillStyle = getHex(SEQUIN_PILLOW_OPTIONS.backFabricColors, design.backFabricColor);
      back.fillRect(0, 0, side, side);
      back.restore();
    }

    // Hidden photo or multi-photo collage inside the curved pillow silhouette
    if (design.layoutMode === "collage" && design.collagePhotos?.length) {
      drawCollageGrid(back, design.collagePhotos, 148, 154, 728, 720);
    } else if (design.hiddenPhoto?.imgObj) {
      coverImage(back, design.hiddenPhoto.imgObj, 60, 68, 904, 900);
    }

    if (design.hiddenGraphic?.imgObj) coverImage(back, design.hiddenGraphic.imgObj, 270, 265, 484, 490);
    drawPresetGraphic(back, design.graphic);
    drawDecorativeBorder(back, design.borderStyle, design.borderColor, design.shape);

    if (design.hiddenText?.trim()) {
      back.save();
      back.translate((hiddenTextStyle.x ?? 0.5) * side, (hiddenTextStyle.y ?? 0.68) * side);
      const text = {
        ...hiddenTextStyle,
        text: design.hiddenText.slice(0, 40),
        fontSize: hiddenTextStyle.fontSize || 68,
      };
      back.scale(Math.min(1, 660 / Math.max(1, text.fontSize * text.text.length * 0.65)), 1);
      drawStudioRichTextLayer(back, text);
      back.restore();
    }

    // Blend subtle sequin disc shading over the revealed artwork so it looks truly printed on sequins
    back.save();
    back.globalCompositeOperation = "multiply";
    back.globalAlpha = 0.28;
    back.drawImage(templateImage, 0, 0, side, side);
    back.globalCompositeOperation = "screen";
    back.globalAlpha = 0.08;
    back.drawImage(templateImage, 0, 0, side, side);
    back.restore();

    // Trim strictly to the exact curved sequin pillow PNG silhouette
    applyPillowSilhouetteMask(back, templateImage, design.shape, side);

    cache.hiddenKey = hiddenKey;
    cache.hiddenCanvas = hidden;
  }

  const sequinKey = [design.shape, design.sequinColor].join("|");
  if (cache.sequinKey !== sequinKey) {
    const sequins = document.createElement("canvas");
    sequins.width = sequins.height = side;
    const top = sequins.getContext("2d");
    top.drawImage(templateImage, 0, 0, side, side);
    if (design.sequinColor !== "Silver") {
      top.globalCompositeOperation = "multiply";
      top.globalAlpha = 0.92;
      top.fillStyle = getHex(SEQUIN_PILLOW_OPTIONS.sequinColors, design.sequinColor);
      top.fillRect(0, 0, side, side);
    }
    applyPillowSilhouetteMask(top, templateImage, design.shape, side);
    cache.sequinKey = sequinKey;
    cache.sequinCanvas = sequins;
  }
  layerCache.set(templateImage, cache);

  let revealedSequins = cache.sequinCanvas;
  if (design.revealMode === "custom") {
    revealedSequins = document.createElement("canvas");
    revealedSequins.width = revealedSequins.height = side;
    const top = revealedSequins.getContext("2d");
    top.drawImage(cache.sequinCanvas, 0, 0);
    top.globalCompositeOperation = "destination-out";
    top.lineCap = "round";
    top.lineJoin = "round";
    top.lineWidth = 150;
    design.strokes.forEach((stroke) => {
      if (!stroke.length) return;
      top.beginPath();
      top.moveTo(stroke[0].x * side, stroke[0].y * side);
      if (stroke.length === 1) top.lineTo(stroke[0].x * side + 0.1, stroke[0].y * side + 0.1);
      stroke.slice(1).forEach((point) => top.lineTo(point.x * side, point.y * side));
      top.stroke();
    });
  }

  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  ctx.scale(bounds.width / side, bounds.height / side);
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 12;
  ctx.drawImage(cache.hiddenCanvas, 0, 0);
  ctx.shadowColor = "transparent";
  if (design.revealMode !== "revealed") ctx.drawImage(revealedSequins, 0, 0);

  if (design.previewHiddenText && design.hiddenText?.trim()) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.translate((hiddenTextStyle.x ?? 0.5) * side, (hiddenTextStyle.y ?? 0.68) * side);
    drawStudioRichTextLayer(ctx, {
      ...hiddenTextStyle,
      text: design.hiddenText.slice(0, 40),
      fontSize: hiddenTextStyle.fontSize || 68,
    });
    ctx.restore();
  }
  ctx.restore();
}
