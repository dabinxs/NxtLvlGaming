// Illustrative production options. Supplier dimensions and combinations can replace these arrays.
export const RING_OPTIONS = {
  metals: ["Silver", "Gold", "Rose Gold", "Black"],
  finishes: ["Polished", "Brushed", "Matte"],
  sizes: ["5", "6", "7", "8", "9", "10", "11", "12"],
  widths: ["Narrow", "Standard", "Wide"],
  profiles: ["Flat", "Comfort", "Domed"],
  fonts: ["Serif", "Sans", "Monospace"],
  symbols: ["♥", "★", "∞", "☾", "✦", "•"],
  presets: ["ALWAYS", "FOREVER", "BELIEVE", "BE BRAVE", "LOVE YOU", "STAY STRONG"],
};
export const createDefaultRing = () => ({ metal: "Silver", finish: "Polished", size: "7", width: "Standard", profile: "Flat", font: "Serif", fontSize: 25, spacing: 2, outerText: "", innerText: "", outerPlacement: 0, innerPlacement: 0 });
export function ringCharacterLimit(design, side) {
  const base = side === "outer" ? 20 : 16;
  return Math.max(6, base + (design.width === "Wide" ? 2 : design.width === "Narrow" ? -4 : 0) + (Number(design.size) <= 6 ? -2 : Number(design.size) >= 10 ? 2 : 0) - (design.fontSize >= 30 ? 2 : 0));
}
const metalColors = { Silver: "#eef0f2", Gold: "#d5a64a", "Rose Gold": "#d99c92", Black: "#404852" };
export function getRingVisualBounds(bounds, design) {
  const widthScale = design.width === "Wide" ? 1.12 : design.width === "Narrow" ? .88 : 1;
  const sizeScale = .93 + (Number(design.size) - 5) * .016;
  return { x: bounds.x + bounds.width * (1 - sizeScale) / 2, y: bounds.y + bounds.height * (1 - widthScale) / 2, width: bounds.width * sizeScale, height: bounds.height * widthScale };
}
export function ringSafePath(ctx, bounds, side) {
  const sx = bounds.width / 1024, sy = bounds.height / 512;
  ctx.beginPath();
  if (side === "inner") ctx.ellipse(bounds.x + 512 * sx, bounds.y + 184 * sy, 299 * sx, 56 * sy, 0, 0, Math.PI * 2);
  else {
    ctx.moveTo(bounds.x + 185 * sx, bounds.y + 302 * sy);
    ctx.quadraticCurveTo(bounds.x + 512 * sx, bounds.y + 254 * sy, bounds.x + 839 * sx, bounds.y + 302 * sy);
    ctx.lineTo(bounds.x + 839 * sx, bounds.y + 365 * sy);
    ctx.quadraticCurveTo(bounds.x + 512 * sx, bounds.y + 442 * sy, bounds.x + 185 * sx, bounds.y + 365 * sy);
    ctx.closePath();
  }
}

function stampCurvedText(ctx, bounds, design, side) {
  const message = design[`${side}Text`].slice(0, ringCharacterLimit(design, side));
  if (!message) return;
  const sx = bounds.width / 1024, sy = bounds.height / 512;
  const centerX = bounds.x + 512 * sx;
  const fontFamily = design.font === "Sans" ? "Arial, sans-serif" : design.font === "Monospace" ? "monospace" : "Georgia, serif";
  ctx.save(); ringSafePath(ctx, bounds, side); ctx.clip();
  ctx.font = `600 ${design.fontSize * Math.min(sx, sy)}px ${fontFamily}`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const tracking = design.spacing * sx;
  const letters = [...message.toUpperCase()];
  const widths = letters.map((letter) => ctx.measureText(letter).width + tracking);
  const total = widths.reduce((sum, width) => sum + width, 0);
  let x = centerX - total / 2 + design[`${side}Placement`] * sx;
  const dark = design.metal === "Black";
  letters.forEach((letter, index) => {
    const letterX = x + widths[index] / 2;
    const normalized = (letterX - centerX) / (335 * sx);
    const y = bounds.y + (side === "inner" ? 182 + 47 * normalized ** 2 : 338 - 55 * normalized ** 2) * sy;
    const slope = side === "inner" ? 94 * normalized / 335 : -110 * normalized / 335;
    ctx.save(); ctx.translate(letterX, y); ctx.rotate(Math.atan(slope * sy / sx));
    ctx.fillStyle = dark ? "rgba(237,242,246,.62)" : "rgba(29,34,40,.62)";
    ctx.fillText(letter, 0, 0);
    ctx.fillStyle = dark ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.72)";
    ctx.fillText(letter, 0, -1.4 * sy);
    ctx.restore();
    x += widths[index];
  });
  ctx.restore();
}

export function drawRing(ctx, source, bounds, design) {
  ctx.save();
  const visualBounds = getRingVisualBounds(bounds, design);
  const metalCanvas = document.createElement("canvas");
  metalCanvas.width = 1024; metalCanvas.height = 512;
  const metalContext = metalCanvas.getContext("2d");
  metalContext.drawImage(source, 0, 0, 1024, 512);
  if (design.metal !== "Silver" || design.finish !== "Polished") {
    metalContext.globalCompositeOperation = "source-atop";
    metalContext.globalAlpha = design.metal === "Silver" ? .13 : .57;
    metalContext.fillStyle = metalColors[design.metal] || metalColors.Silver;
    metalContext.fillRect(0, 0, 1024, 512);
  }
  ctx.drawImage(metalCanvas, visualBounds.x, visualBounds.y, visualBounds.width, visualBounds.height);
  if (design.profile === "Domed") {
    const glow = ctx.createLinearGradient(0, visualBounds.y + visualBounds.height * .54, 0, visualBounds.y + visualBounds.height * .8);
    glow.addColorStop(0, "rgba(255,255,255,0)"); glow.addColorStop(.5, "rgba(255,255,255,.26)"); glow.addColorStop(1, "rgba(255,255,255,0)");
    ringSafePath(ctx, visualBounds, "outer"); ctx.save(); ctx.clip(); ctx.fillStyle = glow; ctx.fillRect(visualBounds.x, visualBounds.y, visualBounds.width, visualBounds.height); ctx.restore();
  }
  if (design.finish === "Matte") { ctx.save(); ringSafePath(ctx, visualBounds, "outer"); ctx.clip(); ctx.fillStyle = "rgba(65,75,85,.12)"; ctx.fillRect(visualBounds.x, visualBounds.y, visualBounds.width, visualBounds.height); ctx.restore(); }
  stampCurvedText(ctx, visualBounds, design, "inner");
  stampCurvedText(ctx, visualBounds, design, "outer");
  ctx.restore();
  return visualBounds;
}

export function drawRingGuides(ctx, bounds, design) {
  const visualBounds = getRingVisualBounds(bounds, design);
  ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = "rgba(0,153,255,.8)"; ctx.lineWidth = 1.5;
  ["inner", "outer"].forEach((side) => { ringSafePath(ctx, visualBounds, side); ctx.stroke(); });
  ctx.restore();
}
