import { drawStudioRichTextLayer } from "./NoveltyPhase1Tools";

// Sequin & Photo Collage Pillow Customizer
// Preserves 100% of teammate's interactive sequin swipe engine while adding
// Multi-Photo Collage (up to 10 photos), Holiday/Decorative Borders, and Portrait/Landscape orientation
// matching nextleveltattoos.org (/pillows & /large-pillows).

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
    { name: "White", hex: "#e8e8e9" },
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
const shadeHex = (hex, factor) => {
  const value = Number.parseInt(hex.slice(1), 16);
  const parts = [value >> 16, (value >> 8) & 255, value & 255].map((channel) =>
    Math.min(255, Math.round(channel * factor))
  );
  return `rgb(${parts.join(",")})`;
};
const sizeScale = (size) =>
  ({
    "6×9 in (Small)": 0.82,
    "14 in": 0.86,
    "15×18 in (Large)": 1.08,
    "16 in": 1,
    "18 in": 1.1,
    "20 in": 1.2,
  }[size] || 1);
const textureCache = new WeakMap();
const layerCache = new WeakMap();

function getPillowTexture(image) {
  if (textureCache.has(image)) return textureCache.get(image);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0, 1024, 1024);
  const pixels = context.getImageData(0, 0, 1024, 1024);
  for (let index = 0; index < pixels.data.length; index += 4) {
    const light = Math.max(pixels.data[index], pixels.data[index + 1], pixels.data[index + 2]);
    if (light < 45) pixels.data[index + 3] = 0;
    else if (light < 80) pixels.data[index + 3] = Math.round(((light - 45) / 35) * 255);
  }
  context.putImageData(pixels, 0, 0);
  textureCache.set(image, canvas);
  return canvas;
}

export function getSequinPillowBounds(canvasWidth, canvasHeight, image, design) {
  const imageAspect = (image?.naturalWidth || image?.width || 1) / (image?.naturalHeight || image?.height || 1);
  const fitWidth =
    imageAspect > canvasWidth / canvasHeight ? canvasWidth * 0.82 : canvasHeight * 0.82 * imageAspect;
  const fitHeight =
    imageAspect > canvasWidth / canvasHeight ? fitWidth / imageAspect : canvasHeight * 0.82;
  const scale = sizeScale(design.size);
  const isRect = design.shape === "Rectangle";
  const isPortrait = isRect && design.orientation === "Portrait";
  const width = fitWidth * scale * (isRect ? (isPortrait ? 0.84 : 1.14) : 1);
  const height = fitHeight * scale * (isRect ? (isPortrait ? 1.12 : 0.84) : 1);
  return { x: (canvasWidth - width) / 2, y: (canvasHeight - height) / 2, width, height };
}

export function isInsideSequinPillow(point, bounds, shape) {
  if (
    !bounds ||
    point.x < bounds.x ||
    point.y < bounds.y ||
    point.x > bounds.x + bounds.width ||
    point.y > bounds.y + bounds.height
  )
    return false;
  if (shape !== "Round") return true;
  const dx = (point.x - bounds.x - bounds.width / 2) / (bounds.width / 2);
  const dy = (point.y - bounds.y - bounds.height / 2) / (bounds.height / 2);
  return dx * dx + dy * dy <= 1;
}

function pillowPath(ctx, shape) {
  ctx.beginPath();
  if (shape === "Round") ctx.ellipse(512, 512, 475, 475, 0, 0, Math.PI * 2);
  else ctx.roundRect(15, 20, 994, 984, shape === "Rectangle" ? 95 : 55);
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

// Multi-Photo Collage Grid (1 to 10 photos)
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

function drawDecorativeBorder(ctx, borderStyle, borderColor) {
  if (!borderStyle || borderStyle === "None") return;
  ctx.save();
  const bx = 95,
    by = 100,
    bw = 834,
    bh = 824;
  if (borderStyle === "Gold Foil Frame") {
    const g = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    g.addColorStop(0, "#fef08a");
    g.addColorStop(0.5, "#d97706");
    g.addColorStop(1, "#fde047");
    ctx.strokeStyle = g;
    ctx.lineWidth = 22;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.lineWidth = 6;
    ctx.strokeRect(bx + 26, by + 26, bw - 52, bh - 52);
  } else if (borderStyle === "Festive Holiday") {
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 20;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.setLineDash([28, 22]);
    ctx.strokeStyle = "#16a34a";
    ctx.lineWidth = 20;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.setLineDash([]);
    ctx.font = "44px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ["❄️", "🎄", "🎁", "⭐"].forEach((em, i) => {
      const pts = [
        [bx, by],
        [bx + bw, by],
        [bx, by + bh],
        [bx + bw, by + bh],
      ];
      ctx.fillText(em, pts[i][0], pts[i][1]);
    });
  } else if (borderStyle === "Neon Arcade") {
    ctx.shadowColor = "#00f0ff";
    ctx.shadowBlur = 24;
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 36);
    ctx.stroke();
    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(bx + 20, by + 20, bw - 40, bh - 40, 26);
    ctx.stroke();
  } else if (borderStyle === "Stars & Confetti" || borderStyle === "Heart Garland") {
    const sym = borderStyle === "Heart Garland" ? "♥" : "★";
    ctx.fillStyle = borderStyle === "Heart Garland" ? "#f43f5e" : "#facc15";
    ctx.font = "bold 46px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let x = bx; x <= bx + bw; x += 84) {
      ctx.fillText(sym, x, by);
      ctx.fillText(sym, x, by + bh);
    }
    for (let y = by + 84; y < by + bh; y += 84) {
      ctx.fillText(sym, bx, y);
      ctx.fillText(sym, bx + bw, y);
    }
  } else if (borderStyle === "Varsity Stripe") {
    ctx.strokeStyle = borderColor || "#2563eb";
    ctx.lineWidth = 18;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.strokeRect(bx + 18, by + 18, bw - 36, bh - 36);
  } else if (borderStyle === "Solid Color Border") {
    ctx.strokeStyle = borderColor || "#f59e0b";
    ctx.lineWidth = 28;
    ctx.strokeRect(bx, by, bw, bh);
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
    ? "190px sans-serif"
    : "bold 250px Arial, sans-serif";
  ctx.fillStyle = "#1489e9";
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 7;
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 14;
  ctx.strokeText(symbols[graphic] || "", 512, 500);
  ctx.fillText(symbols[graphic] || "", 512, 500);
  ctx.restore();
}

export function drawSequinPillow(ctx, templateImage, bounds, design) {
  if (!templateImage || !bounds) return;
  const side = 1024;
  const texture = getPillowTexture(templateImage);
  const cache = layerCache.get(templateImage) || {};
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
    pillowPath(back, design.shape);
    back.clip();
    back.fillStyle = getHex(SEQUIN_PILLOW_OPTIONS.backFabricColors, design.backFabricColor);
    back.fillRect(0, 0, side, side);
    back.globalAlpha = 0.28;
    back.drawImage(texture, 0, 0, side, side);
    back.globalAlpha = 1;
    back.fillStyle = "rgba(0,0,0,0.12)";
    back.fillRect(0, 0, side, side);

    if (design.layoutMode === "collage" && design.collagePhotos?.length) {
      drawCollageGrid(back, design.collagePhotos, 125, 130, 774, 764);
    } else if (design.hiddenPhoto?.imgObj) {
      coverImage(back, design.hiddenPhoto.imgObj, 130, 135, 764, 754);
    }

    if (design.hiddenGraphic?.imgObj) coverImage(back, design.hiddenGraphic.imgObj, 270, 260, 484, 490);
    drawPresetGraphic(back, design.graphic);
    drawDecorativeBorder(back, design.borderStyle, design.borderColor);

    if (design.hiddenText.trim()) {
      back.save();
      back.translate((hiddenTextStyle.x ?? 0.5) * side, (hiddenTextStyle.y ?? 0.68) * side);
      const text = {
        ...hiddenTextStyle,
        text: design.hiddenText.slice(0, 40),
        fontSize: hiddenTextStyle.fontSize || 68,
      };
      back.scale(Math.min(1, 720 / Math.max(1, text.fontSize * text.text.length * 0.65)), 1);
      drawStudioRichTextLayer(back, text);
      back.restore();
    }

    back.save();
    back.globalCompositeOperation = "multiply";
    back.globalAlpha = 0.22;
    back.drawImage(texture, 0, 0, side, side);
    back.globalCompositeOperation = "screen";
    back.globalAlpha = 0.08;
    back.drawImage(texture, 0, 0, side, side);
    back.restore();
    cache.hiddenKey = hiddenKey;
    cache.hiddenCanvas = hidden;
  }

  const sequinKey = [design.shape, design.sequinColor].join("|");
  if (cache.sequinKey !== sequinKey) {
    const sequins = document.createElement("canvas");
    sequins.width = sequins.height = side;
    const top = sequins.getContext("2d");
    pillowPath(top, design.shape);
    top.clip();
    top.drawImage(texture, 0, 0, side, side);
    if (design.sequinColor !== "Silver") {
      top.globalCompositeOperation = "multiply";
      top.fillStyle = getHex(SEQUIN_PILLOW_OPTIONS.sequinColors, design.sequinColor);
      top.fillRect(0, 0, side, side);
      top.globalCompositeOperation = "destination-in";
      top.drawImage(texture, 0, 0, side, side);
    }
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
  ctx.save();
  ctx.beginPath();
  if (design.shape === "Round") ctx.ellipse(512, 512, 505, 505, 0, 0, Math.PI * 2);
  else ctx.roundRect(0, 4, 1024, 1016, design.shape === "Rectangle" ? 105 : 65);
  const fabricEdge = ctx.createLinearGradient(0, 0, 1024, 1024);
  const fabricColor = getHex(SEQUIN_PILLOW_OPTIONS.backFabricColors, design.backFabricColor);
  fabricEdge.addColorStop(0, shadeHex(fabricColor, 1.18));
  fabricEdge.addColorStop(0.42, fabricColor);
  fabricEdge.addColorStop(1, shadeHex(fabricColor, 0.55));
  ctx.fillStyle = fabricEdge;
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 12;
  ctx.fill();
  ctx.restore();
  ctx.shadowColor = "rgba(0,0,0,0.5)";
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
