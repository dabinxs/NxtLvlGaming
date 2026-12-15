// Stamped & Laser-Engraved Custom Rings Customizer
// Preserves all teammate options + adds 2x Magnified Flat-Band Inspection Preview
// and Single-Line Engraving Fonts matching nextleveltattoos.org (/engraving/rings).

export const RING_OPTIONS = {
  metals: ["Silver", "Gold", "Rose Gold", "Black"],
  finishes: ["Polished", "Brushed", "Matte"],
  sizes: ["5", "6", "7", "8", "9", "10", "11", "12"],
  widths: ["Narrow", "Standard", "Wide"],
  profiles: ["Flat", "Comfort", "Domed"],
  fonts: [
    "Serif",
    "Sans",
    "Monospace",
    "Cinzel",
    "Great Vibes",
    "Sacramento",
    "Tangerine",
    "Special Elite",
    "Oswald",
    "Playfair Display",
  ],
  symbols: ["♥", "★", "∞", "☾", "✦", "•", "♛", "⚡"],
  presets: ["ALWAYS", "FOREVER", "BELIEVE", "BE BRAVE", "LOVE YOU", "STAY STRONG", "GAME ON"],
};

export const createDefaultRing = () => ({
  metal: "Silver",
  finish: "Polished",
  size: "7",
  width: "Standard",
  profile: "Flat",
  font: "Cinzel",
  fontSize: 25,
  spacing: 2,
  outerText: "",
  innerText: "",
  outerPlacement: 0,
  innerPlacement: 0,
  magnifyPreview: true,
  oxidizedDarkStamp: true,
});

export function ringCharacterLimit(design, side) {
  const base = side === "outer" ? 20 : 16;
  return Math.max(
    6,
    base +
      (design.width === "Wide" ? 2 : design.width === "Narrow" ? -4 : 0) +
      (Number(design.size) <= 6 ? -2 : Number(design.size) >= 10 ? 2 : 0) -
      (design.fontSize >= 30 ? 2 : 0)
  );
}

const metalColors = { Silver: "#eef0f2", Gold: "#d5a64a", "Rose Gold": "#d99c92", Black: "#404852" };

export function getRingVisualBounds(bounds, design) {
  const widthScale = design.width === "Wide" ? 1.12 : design.width === "Narrow" ? 0.88 : 1;
  const sizeScale = 0.93 + (Number(design.size) - 5) * 0.016;
  return {
    x: bounds.x + (bounds.width * (1 - sizeScale)) / 2,
    y: bounds.y + (bounds.height * (1 - widthScale)) / 2,
    width: bounds.width * sizeScale,
    height: bounds.height * widthScale,
  };
}

export function ringSafePath(ctx, bounds, side) {
  const sx = bounds.width / 1024,
    sy = bounds.height / 512;
  ctx.beginPath();
  if (side === "inner") {
    ctx.ellipse(bounds.x + 512 * sx, bounds.y + 184 * sy, 299 * sx, 56 * sy, 0, 0, Math.PI * 2);
  } else {
    ctx.moveTo(bounds.x + 185 * sx, bounds.y + 302 * sy);
    ctx.quadraticCurveTo(bounds.x + 512 * sx, bounds.y + 254 * sy, bounds.x + 839 * sx, bounds.y + 302 * sy);
    ctx.lineTo(bounds.x + 839 * sx, bounds.y + 365 * sy);
    ctx.quadraticCurveTo(bounds.x + 512 * sx, bounds.y + 442 * sy, bounds.x + 185 * sx, bounds.y + 365 * sy);
    ctx.closePath();
  }
}

function resolveRingFontFamily(font) {
  if (font === "Sans") return "Arial, sans-serif";
  if (font === "Monospace") return "monospace";
  if (font === "Serif") return "Georgia, serif";
  return `"${font}", Georgia, serif`;
}

function stampCurvedText(ctx, bounds, design, side) {
  const raw = design[`${side}Text`] || "";
  const isScript = ["Great Vibes", "Sacramento", "Tangerine"].includes(design.font);
  const message = (isScript ? raw : raw.toUpperCase()).slice(0, ringCharacterLimit(design, side));
  if (!message) return;
  const sx = bounds.width / 1024,
    sy = bounds.height / 512;
  const centerX = bounds.x + 512 * sx;
  const fontFamily = resolveRingFontFamily(design.font);
  ctx.save();
  ringSafePath(ctx, bounds, side);
  ctx.clip();
  ctx.font = `600 ${design.fontSize * Math.min(sx, sy)}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const tracking = design.spacing * sx;
  const letters = [...message];
  const widths = letters.map((letter) => ctx.measureText(letter).width + tracking);
  const total = widths.reduce((sum, width) => sum + width, 0);
  let x = centerX - total / 2 + design[`${side}Placement`] * sx;
  const darkMetal = design.metal === "Black";
  const oxidized = design.oxidizedDarkStamp !== false;

  letters.forEach((letter, index) => {
    const letterX = x + widths[index] / 2;
    const normalized = (letterX - centerX) / (335 * sx);
    const y = bounds.y + (side === "inner" ? 182 + 47 * normalized ** 2 : 338 - 55 * normalized ** 2) * sy;
    const slope = side === "inner" ? (94 * normalized) / 335 : (-110 * normalized) / 335;
    ctx.save();
    ctx.translate(letterX, y);
    ctx.rotate(Math.atan((slope * sy) / sx));
    ctx.fillStyle = darkMetal
      ? "rgba(237,242,246,0.82)"
      : oxidized
      ? "rgba(20,24,30,0.82)"
      : "rgba(90,96,105,0.62)";
    ctx.fillText(letter, 0, 0);
    ctx.fillStyle = darkMetal ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.55)";
    ctx.fillText(letter, 0, -1.2 * sy);
    ctx.restore();
    x += widths[index];
  });
  ctx.restore();
}

export function drawRing(ctx, source, bounds, design) {
  ctx.save();
  const visualBounds = getRingVisualBounds(bounds, design);
  const metalCanvas = document.createElement("canvas");
  metalCanvas.width = 1024;
  metalCanvas.height = 512;
  const metalContext = metalCanvas.getContext("2d");
  metalContext.drawImage(source, 0, 0, 1024, 512);
  if (design.metal !== "Silver" || design.finish !== "Polished") {
    metalContext.globalCompositeOperation = "source-atop";
    metalContext.globalAlpha = design.metal === "Silver" ? 0.13 : 0.57;
    metalContext.fillStyle = metalColors[design.metal] || metalColors.Silver;
    metalContext.fillRect(0, 0, 1024, 512);
  }
  ctx.drawImage(metalCanvas, visualBounds.x, visualBounds.y, visualBounds.width, visualBounds.height);
  if (design.profile === "Domed") {
    const glow = ctx.createLinearGradient(
      0,
      visualBounds.y + visualBounds.height * 0.54,
      0,
      visualBounds.y + visualBounds.height * 0.8
    );
    glow.addColorStop(0, "rgba(255,255,255,0)");
    glow.addColorStop(0.5, "rgba(255,255,255,0.26)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ringSafePath(ctx, visualBounds, "outer");
    ctx.save();
    ctx.clip();
    ctx.fillStyle = glow;
    ctx.fillRect(visualBounds.x, visualBounds.y, visualBounds.width, visualBounds.height);
    ctx.restore();
  }
  if (design.finish === "Matte") {
    ctx.save();
    ringSafePath(ctx, visualBounds, "outer");
    ctx.clip();
    ctx.fillStyle = "rgba(65,75,85,0.12)";
    ctx.fillRect(visualBounds.x, visualBounds.y, visualBounds.width, visualBounds.height);
    ctx.restore();
  }
  stampCurvedText(ctx, visualBounds, design, "inner");
  stampCurvedText(ctx, visualBounds, design, "outer");

  // 2x Magnified Flat-Band Engraving Inspection Bar (matches nextleveltattoos.org /engraving/rings)
  if (design.magnifyPreview && (design.outerText?.trim() || design.innerText?.trim())) {
    const barW = Math.min(bounds.width * 0.92, 460);
    const barH = 54;
    const barX = bounds.x + (bounds.width - barW) / 2;
    const barY = Math.max(10, bounds.y - 16);
    ctx.save();
    const mColor = metalColors[design.metal] || metalColors.Silver;
    const grad = ctx.createLinearGradient(barX, barY, barX, barY + barH);
    grad.addColorStop(0, design.metal === "Black" ? "#545d6a" : "#ffffff");
    grad.addColorStop(0.5, mColor);
    grad.addColorStop(1, design.metal === "Black" ? "#1e242c" : "#9ca3af");
    ctx.fillStyle = grad;
    ctx.strokeStyle = "rgba(56,189,248,0.65)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = design.metal === "Black" ? "#93c5fd" : "#0369a1";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("2× SINGLE-LINE BAND MAGNIFIER", barX + 10, barY + 13);

    const previewStr = design.outerText?.trim() || design.innerText?.trim();
    const isScript = ["Great Vibes", "Sacramento", "Tangerine"].includes(design.font);
    ctx.font = `600 ${Math.min(28, Math.round(design.fontSize * 1.05))}px ${resolveRingFontFamily(design.font)}`;
    ctx.fillStyle = design.metal === "Black" ? "#f1f5f9" : "#1e293b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.letterSpacing = `${design.spacing}px`;
    ctx.fillText(
      isScript ? previewStr : previewStr.toUpperCase(),
      barX + barW / 2,
      barY + 34,
      barW - 24
    );
    ctx.restore();
  }

  ctx.restore();
  return visualBounds;
}

export function drawRingGuides(ctx, bounds, design) {
  const visualBounds = getRingVisualBounds(bounds, design);
  ctx.save();
  ctx.setLineDash([6, 5]);
  ctx.strokeStyle = "rgba(0,153,255,0.8)";
  ctx.lineWidth = 1.5;
  ["inner", "outer"].forEach((side) => {
    ringSafePath(ctx, visualBounds, side);
    ctx.stroke();
  });
  ctx.restore();
}
