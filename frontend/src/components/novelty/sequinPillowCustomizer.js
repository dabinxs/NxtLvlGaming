import { drawStudioRichTextLayer } from "./NoveltyPhase1Tools";

// Illustrative preview choices. Replace these lists when supplier options are confirmed.
export const SEQUIN_PILLOW_OPTIONS = {
  sequinColors: [
    { name: "Silver", hex: "#f2f2f4" }, { name: "Gold", hex: "#d8b85d" },
    { name: "Rose Gold", hex: "#dba9a7" }, { name: "Black", hex: "#383c4c" },
    { name: "Royal Blue", hex: "#3874c4" }, { name: "Red", hex: "#c13d52" },
    { name: "Pink", hex: "#dc8fba" }, { name: "Purple", hex: "#8559b0" },
    { name: "Green", hex: "#439775" },
  ],
  backFabricColors: [
    { name: "White", hex: "#e8e8e9" }, { name: "Black", hex: "#303343" },
    { name: "Gray", hex: "#969ba5" }, { name: "Navy", hex: "#263756" },
    { name: "Royal Blue", hex: "#3866aa" }, { name: "Red", hex: "#ad4a55" },
    { name: "Pink", hex: "#d69bb9" }, { name: "Purple", hex: "#76588e" },
    { name: "Beige", hex: "#bda98b" },
  ],
  shapes: ["Square", "Rectangle", "Round"],
  sizes: ["14 in", "16 in", "18 in", "20 in"],
  graphics: ["None", "Star", "Heart", "Lightning", "Gamepad"],
};

export const createDefaultSequinPillow = () => ({
  sequinColor: "Silver",
  backFabricColor: "White",
  shape: "Square",
  size: "16 in",
  hiddenPhoto: null,
  hiddenGraphic: null,
  hiddenText: "",
  hiddenTextStyle: {
    fontFamily: "Anton", fontSize: 68, fillMode: "solid", color: "#ffffff",
    secondaryColor: "#ff8a00", outline: false, outlineColor: "#000000",
    shadow: false, curveAngle: 0, x: 0.5, y: 0.68,
  },
  graphic: "None",
  swipeEnabled: true,
  revealMode: "hidden",
  strokes: [],
});

const getHex = (options, name) => options.find((option) => option.name === name)?.hex || options[0].hex;
const shadeHex = (hex, factor) => {
  const value = Number.parseInt(hex.slice(1), 16);
  const parts = [value >> 16, (value >> 8) & 255, value & 255].map((channel) => Math.min(255, Math.round(channel * factor)));
  return `rgb(${parts.join(",")})`;
};
const sizeScale = (size) => ({ "14 in": .86, "16 in": 1, "18 in": 1.1, "20 in": 1.2 }[size] || 1);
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
    else if (light < 80) pixels.data[index + 3] = Math.round((light - 45) / 35 * 255);
  }
  context.putImageData(pixels, 0, 0);
  textureCache.set(image, canvas);
  return canvas;
}

export function getSequinPillowBounds(canvasWidth, canvasHeight, image, design) {
  const imageAspect = (image?.naturalWidth || image?.width || 1) / (image?.naturalHeight || image?.height || 1);
  const fitWidth = imageAspect > canvasWidth / canvasHeight ? canvasWidth * .82 : canvasHeight * .82 * imageAspect;
  const fitHeight = imageAspect > canvasWidth / canvasHeight ? fitWidth / imageAspect : canvasHeight * .82;
  const scale = sizeScale(design.size);
  const width = fitWidth * scale * (design.shape === "Rectangle" ? 1.12 : 1);
  const height = fitHeight * scale * (design.shape === "Rectangle" ? .84 : 1);
  return { x: (canvasWidth - width) / 2, y: (canvasHeight - height) / 2, width, height };
}

export function isInsideSequinPillow(point, bounds, shape) {
  if (!bounds || point.x < bounds.x || point.y < bounds.y || point.x > bounds.x + bounds.width || point.y > bounds.y + bounds.height) return false;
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
  ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function drawPresetGraphic(ctx, graphic) {
  if (graphic === "None") return;
  const symbols = { Star: "★", Heart: "♥", Lightning: "ϟ", Gamepad: "🎮" };
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = graphic === "Gamepad" ? "190px sans-serif" : "bold 250px Arial, sans-serif";
  ctx.fillStyle = "#1489e9";
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 7;
  ctx.shadowColor = "rgba(0,0,0,.5)";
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
  const hiddenKey = [design.shape, design.backFabricColor, design.hiddenPhoto?.id, design.hiddenGraphic?.id, design.graphic, design.hiddenText, JSON.stringify(hiddenTextStyle)].join("|");
  if (cache.hiddenKey !== hiddenKey) {
    const hidden = document.createElement("canvas");
    hidden.width = hidden.height = side;
    const back = hidden.getContext("2d");
    pillowPath(back, design.shape);
    back.clip();
    back.fillStyle = getHex(SEQUIN_PILLOW_OPTIONS.backFabricColors, design.backFabricColor);
    back.fillRect(0, 0, side, side);
    back.globalAlpha = .28;
    back.drawImage(texture, 0, 0, side, side);
    back.globalAlpha = 1;
    back.fillStyle = "rgba(0,0,0,.12)";
    back.fillRect(0, 0, side, side);
    if (design.hiddenPhoto?.imgObj) coverImage(back, design.hiddenPhoto.imgObj, 130, 135, 764, 754);
    if (design.hiddenGraphic?.imgObj) coverImage(back, design.hiddenGraphic.imgObj, 270, 260, 484, 490);
    drawPresetGraphic(back, design.graphic);
    if (design.hiddenText.trim()) {
      back.save();
      back.translate((hiddenTextStyle.x ?? 0.5) * side, (hiddenTextStyle.y ?? 0.68) * side);
      const text = { ...hiddenTextStyle, text: design.hiddenText.slice(0, 40), fontSize: hiddenTextStyle.fontSize || 68 };
      back.scale(Math.min(1, 720 / Math.max(1, text.fontSize * text.text.length * 0.65)), 1);
      drawStudioRichTextLayer(back, text);
      back.restore();
    }
    // Keep highlights and shadows visible through the revealed artwork.
    back.save();
    back.globalCompositeOperation = "multiply";
    back.globalAlpha = .22;
    back.drawImage(texture, 0, 0, side, side);
    back.globalCompositeOperation = "screen";
    back.globalAlpha = .08;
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
      if (stroke.length === 1) top.lineTo(stroke[0].x * side + .1, stroke[0].y * side + .1);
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
  fabricEdge.addColorStop(.42, fabricColor);
  fabricEdge.addColorStop(1, shadeHex(fabricColor, .55));
  ctx.fillStyle = fabricEdge;
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 12;
  ctx.fill();
  ctx.restore();
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 12;
  ctx.drawImage(cache.hiddenCanvas, 0, 0);
  ctx.shadowColor = "transparent";
  if (design.revealMode !== "revealed") ctx.drawImage(revealedSequins, 0, 0);
  if (design.previewHiddenText && design.hiddenText?.trim()) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.translate((hiddenTextStyle.x ?? 0.5) * side, (hiddenTextStyle.y ?? 0.68) * side);
    drawStudioRichTextLayer(ctx, { ...hiddenTextStyle, text: design.hiddenText.slice(0, 40), fontSize: hiddenTextStyle.fontSize || 68 });
    ctx.restore();
  }
  ctx.restore();
}
