// Illustrative choices. Replace these arrays when the supplier confirms production options.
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
  textSize: 22,
  letterSpacing: 2,
  textRotation: 0,
  textPlacement: "Top arc",
  textX: 0,
  textY: 0,
});

const plate = { x: 402, y: 581, outer: 158, inner: 84 };
const finishPalette = {
  Silver: ["#fffefa", "#bbc0c5", "#f2f3f4", "#555a61"],
  Gold: ["#fff0aa", "#ad772e", "#f7d477", "#77501e"],
  "Rose Gold": ["#ffe1d4", "#a96c65", "#eab5a3", "#754842"],
  "Matte Black": ["#8c929b", "#222833", "#464d58", "#151a22"],
};
const cordHex = (name) => INTENTION_BRACELET_OPTIONS.cordColors.find((option) => option.name === name)?.hex || "#f4f2ef";
const cordCache = new WeakMap();

export function getIntentionBraceletBounds(bounds, size) {
  const scale = { "6 in": .86, "6.5 in": .93, "7 in": 1, "7.5 in": 1.03, "8 in": 1.06, "8.5 in": 1.09 }[size] || 1;
  const width = bounds.width * scale;
  const height = bounds.height * scale;
  return { x: bounds.x + (bounds.width - width) / 2, y: bounds.y + (bounds.height - height) / 2, width, height };
}

function platePath(ctx, shape) {
  ctx.beginPath();
  if (shape === "Ring") {
    ctx.arc(plate.x, plate.y, plate.outer, 0, Math.PI * 2);
    ctx.moveTo(plate.x + plate.inner, plate.y);
    ctx.arc(plate.x, plate.y, plate.inner, 0, Math.PI * 2);
  } else if (shape === "Circle") ctx.arc(plate.x, plate.y, 149, 0, Math.PI * 2);
  else if (shape === "Oval") ctx.ellipse(plate.x, plate.y, 158, 119, 0, 0, Math.PI * 2);
  else if (shape === "Heart") {
    ctx.moveTo(plate.x, plate.y + 137);
    ctx.bezierCurveTo(plate.x - 214, plate.y + 14, plate.x - 164, plate.y - 146, plate.x, plate.y - 72);
    ctx.bezierCurveTo(plate.x + 164, plate.y - 146, plate.x + 214, plate.y + 14, plate.x, plate.y + 137);
    ctx.closePath();
  } else {
    for (let index = 0; index < 6; index += 1) {
      const angle = -Math.PI / 2 + index * Math.PI / 3;
      const x = plate.x + Math.cos(angle) * 151;
      const y = plate.y + Math.sin(angle) * 151;
      if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
}

function drawTintedCord(ctx, source, color, pathText, width) {
  if (color === "White") return;
  const key = `${color}:${pathText}`;
  let cached = cordCache.get(source);
  if (!cached) {
    cached = new Map();
    cordCache.set(source, cached);
  }
  if (cached.has(key)) {
    ctx.drawImage(cached.get(key), 0, 0);
    return;
  }
  const mask = document.createElement("canvas");
  mask.width = 1024;
  mask.height = 819;
  const masked = mask.getContext("2d");
  masked.drawImage(source, 0, 0, 1024, 819);
  masked.globalCompositeOperation = "destination-in";
  masked.strokeStyle = "#fff";
  masked.lineWidth = width;
  masked.lineCap = "round";
  masked.lineJoin = "round";
  masked.stroke(new Path2D(pathText));
  masked.globalCompositeOperation = "multiply";
  masked.fillStyle = cordHex(color);
  masked.fillRect(0, 0, 1024, 819);
  masked.globalCompositeOperation = "destination-in";
  masked.strokeStyle = "#fff";
  masked.stroke(new Path2D(pathText));
  cached.set(key, mask);
  ctx.drawImage(mask, 0, 0);
}

function drawAlternativePlate(ctx, source, shape, finish) {
  ctx.save();
  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.arc(plate.x, plate.y, 167, 0, Math.PI * 2);
  ctx.fill();
  const colors = finishPalette[finish] || finishPalette.Silver;
  platePath(ctx, shape);
  const gradient = ctx.createLinearGradient(plate.x - 160, plate.y - 150, plate.x + 154, plate.y + 155);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(.34, colors[1]);
  gradient.addColorStop(.65, colors[2]);
  gradient.addColorStop(1, colors[3]);
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 7;
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.lineWidth = 5;
  ctx.strokeStyle = colors[3];
  ctx.stroke();
  ctx.save();
  platePath(ctx, shape);
  ctx.clip("evenodd");
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = .15;
  ctx.drawImage(source, 0, 0, 1024, 819);
  ctx.restore();
  // Keep the photographed cord knots above the replacement plate.
  ["M 175 475 L 258 474 L 339 533 L 345 598 L 291 633 L 181 592 Z",
    "M 435 565 L 530 565 L 620 632 L 609 725 L 518 717 L 440 651 Z"].forEach((outline) => {
    ctx.save();
    ctx.clip(new Path2D(outline));
    ctx.drawImage(source, 0, 0, 1024, 819);
    ctx.restore();
  });
  ctx.restore();
}

function drawPlateFinish(ctx, source, design) {
  if (design.shape !== "Ring") return drawAlternativePlate(ctx, source, design.shape, design.finish);
  if (design.finish === "Silver") return;
  ctx.save();
  platePath(ctx, "Ring");
  ctx.clip("evenodd");
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = .85;
  ctx.fillStyle = finishPalette[design.finish]?.[2] || "#f2f3f4";
  ctx.fillRect(235, 415, 340, 330);
  ctx.restore();
}

function drawCharm(ctx, design) {
  if (design.charm === "Key") return;
  ctx.save();
  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.moveTo(626, 222);
  ctx.lineTo(697, 251);
  ctx.lineTo(662, 338);
  ctx.lineTo(614, 371);
  ctx.lineTo(589, 445);
  ctx.lineTo(506, 448);
  ctx.lineTo(508, 379);
  ctx.lineTo(565, 319);
  ctx.lineTo(572, 257);
  ctx.closePath();
  ctx.fill();
  if (design.charm !== "None") {
    const symbols = { Heart: "♥", Star: "★", Moon: "☾", Infinity: "∞", Butterfly: "🦋" };
    ctx.beginPath();
    ctx.arc(636, 224, 10, 0, Math.PI * 2);
    ctx.strokeStyle = "#bfc3c7";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(636, 230);
    ctx.lineTo(600, 275);
    ctx.stroke();
    const colors = finishPalette[design.finish] || finishPalette.Silver;
    const gradient = ctx.createLinearGradient(545, 270, 654, 390);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(.5, colors[1]);
    gradient.addColorStop(1, colors[2]);
    ctx.font = design.charm === "Butterfly" ? "105px Segoe UI Emoji, sans-serif" : "bold 125px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,.6)";
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 6;
    ctx.lineWidth = 3;
    ctx.strokeStyle = colors[3];
    ctx.fillStyle = gradient;
    ctx.strokeText(symbols[design.charm], 598, 340);
    ctx.fillText(symbols[design.charm], 598, 340);
  }
  ctx.restore();
}

function drawStampedText(ctx, design) {
  const word = design.word.trim().slice(0, 18).toUpperCase();
  if (!word) return;
  ctx.save();
  platePath(ctx, design.shape);
  ctx.clip("evenodd");
  ctx.translate(plate.x + design.textX, plate.y + design.textY);
  ctx.rotate(design.textRotation * Math.PI / 180);
  ctx.font = `600 ${design.textSize}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = design.finish === "Matte Black" ? "#dce0e4" : "#4b4d51";
  ctx.shadowColor = design.finish === "Matte Black" ? "#000" : "rgba(255,255,255,.8)";
  ctx.shadowBlur = 1;
  const letters = [...word];
  if (design.shape === "Ring" || design.textPlacement.includes("arc")) {
    const radius = design.shape === "Ring" ? 118 : design.shape === "Oval" ? 87 : 105;
    const widths = letters.map((letter) => ctx.measureText(letter).width + design.letterSpacing);
    const totalAngle = widths.reduce((sum, width) => sum + width, 0) / radius;
    const bottom = design.textPlacement === "Bottom arc";
    const left = design.textPlacement === "Left arc";
    const right = design.textPlacement === "Right arc";
    const center = bottom ? Math.PI / 2 : left ? Math.PI : right ? 0 : -Math.PI / 2;
    let angle = center + (bottom || left ? totalAngle / 2 : -totalAngle / 2);
    letters.forEach((letter, index) => {
      const step = widths[index] / radius;
      angle += (bottom || left ? -step : step) / 2;
      ctx.save();
      ctx.translate(Math.cos(angle) * radius, Math.sin(angle) * radius);
      ctx.rotate(angle + (bottom || left ? -Math.PI / 2 : Math.PI / 2));
      ctx.fillText(letter, 0, 0);
      ctx.restore();
      angle += (bottom || left ? -step : step) / 2;
    });
  } else {
    const widths = letters.map((letter) => ctx.measureText(letter).width + design.letterSpacing);
    let x = -widths.reduce((sum, width) => sum + width, 0) / 2;
    const y = design.textPlacement === "Upper center" ? -54 : design.textPlacement === "Lower center" ? 54 : 0;
    letters.forEach((letter, index) => {
      ctx.fillText(letter, x + widths[index] / 2, y);
      x += widths[index];
    });
  }
  ctx.restore();
}

export function drawIntentionBracelet(ctx, source, bounds, design) {
  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  ctx.scale(bounds.width / 1024, bounds.height / 819);
  ctx.drawImage(source, 0, 0, 1024, 819);
  drawTintedCord(ctx, source, design.leftCord, "M 504 44 C 317 24 150 109 114 273 C 81 385 125 475 225 533", 47);
  drawTintedCord(ctx, source, design.rightCord, "M 542 667 C 679 718 861 647 922 514 C 979 394 921 293 831 224", 60);
  drawPlateFinish(ctx, source, design);
  drawCharm(ctx, design);
  drawStampedText(ctx, design);
  ctx.restore();
}
