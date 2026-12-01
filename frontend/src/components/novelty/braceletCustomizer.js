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

const BEAD_POSITIONS = [
  [300, 153], [219, 180], [154, 222], [104, 271], [105, 320], [153, 368], [228, 400],
  [724, 153], [805, 180], [870, 222], [920, 271], [919, 320], [871, 368], [796, 400],
  [92, 55], [933, 55],
];
const BEAD_RADIUS = [47, 47, 47, 47, 46, 47, 42, 47, 47, 47, 47, 46, 47, 42, 47, 47];
const FINISH_COLORS = {
  Silver: ["#e5e8ea", "#aeb5bd", "#f6f7f8"],
  Gold: ["#f8d878", "#ae7628", "#fff0a8"],
  "Rose Gold": ["#f0c5b6", "#a76560", "#ffe0d2"],
  "Matte Black": ["#747b89", "#1d2532", "#9ca3b0"],
};

export const createDefaultBracelet = () => ({
  beads: BEAD_POSITIONS.map((_, index) => ({ id: `bead-${index + 1}`, color: "White", material: "Pearl", shape: "Round", size: "8 mm", letter: "A" })),
  cord: "White", charm: "None", charmInitials: "AB", nameplate: { text: "", finish: "Silver" },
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
  const channels = [value >> 16, (value >> 8) & 255, value & 255].map((channel) => Math.max(0, Math.min(255, Math.round(channel * amount))));
  return `rgb(${channels.join(",")})`;
};

function drawBead(ctx, bead, index) {
  const [x, y] = BEAD_POSITIONS[index];
  const radius = BEAD_RADIUS[index] * ({ "4 mm": .64, "6 mm": .82, "8 mm": 1, "10 mm": 1.14 }[bead.size] || 1);
  const color = colorHex(bead.color);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 5;
  ctx.beginPath();
  if (bead.shape === "Cube") ctx.roundRect(x - radius, y - radius, radius * 2, radius * 2, radius * 0.18);
  else if (bead.shape === "Heart") {
    ctx.moveTo(x, y + radius * .85);
    ctx.bezierCurveTo(x - radius * 1.5, y, x - radius * 1.1, y - radius, x, y - radius * .42);
    ctx.bezierCurveTo(x + radius * 1.1, y - radius, x + radius * 1.5, y, x, y + radius * .85);
    ctx.closePath();
  } else ctx.ellipse(x, y, bead.shape === "Oval" ? radius * 1.17 : radius, radius, 0, 0, Math.PI * 2);
  const gradient = ctx.createRadialGradient(x - radius * .42, y - radius * .48, radius * .07, x, y, radius * 1.28);
  gradient.addColorStop(0, bead.material === "Glass" || bead.material === "Pearl" ? "#ffffff" : shade(color, 1.35));
  gradient.addColorStop(.4, color);
  gradient.addColorStop(1, shade(color, bead.material === "Gemstone" ? .42 : .62));
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.lineWidth = bead.material === "Gemstone" ? 3 : 1.5;
  ctx.strokeStyle = bead.material === "Wood" ? shade(color, .55) : "rgba(255,255,255,.45)";
  ctx.stroke();
  if (["Glass", "Pearl", "Acrylic"].includes(bead.material)) {
    ctx.beginPath();
    ctx.ellipse(x - radius * .36, y - radius * .44, radius * .22, radius * .1, -.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.fill();
  }
  if (bead.material === "Wood") {
    ctx.beginPath();
    ctx.arc(x, y, radius * .55, -.7, 1.6);
    ctx.strokeStyle = "rgba(72,40,20,.28)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  if (bead.shape === "Letter") {
    ctx.font = `bold ${Math.round(radius * .9)}px Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(30,35,45,.85)";
    ctx.fillText((bead.letter || "A").slice(0, 1).toUpperCase(), x, y + 2);
  }
  ctx.restore();
}

export function drawBraceletCustomization(ctx, bounds, design) {
  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  ctx.scale(bounds.width / 1024, bounds.height / 512);
  // Keep the photo's real bead texture unless a bead has been customized.
  if (design.cord !== "White") {
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = .82;
    ctx.strokeStyle = colorHex(design.cord);
    ctx.lineWidth = 20;
    ["M 39 62 Q 277 43 439 109", "M 585 109 Q 751 43 982 62", "M 273 400 L 320 402", "M 704 402 L 754 400"].forEach((line) => ctx.stroke(new Path2D(line)));
    ctx.restore();
  }
  design.beads.forEach((bead, index) => {
    if (!BEAD_POSITIONS[index] || (bead.color === "White" && bead.material === "Pearl" && bead.shape === "Round" && bead.size === "8 mm")) return;
    const [x, y] = BEAD_POSITIONS[index];
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.arc(x, y, BEAD_RADIUS[index] + 2, 0, Math.PI * 2);
    ctx.fill();
    drawBead(ctx, bead, index);
  });

  const finish = FINISH_COLORS[design.nameplate.finish] || FINISH_COLORS.Silver;
  ctx.save();
  const plate = new Path2D("M 295 372 Q 512 391 729 372 Q 752 374 751 398 L 747 442 Q 742 462 721 464 Q 512 481 303 464 Q 280 461 276 440 L 273 400 Q 273 379 295 372 Z");
  ctx.clip(plate);
  ctx.globalAlpha = design.nameplate.finish === "Silver" ? .12 : .74;
  const metal = ctx.createLinearGradient(0, 368, 0, 475);
  metal.addColorStop(0, finish[0]); metal.addColorStop(.48, finish[1]); metal.addColorStop(1, finish[2]);
  ctx.fillStyle = metal;
  ctx.fillRect(270, 368, 485, 110);
  ctx.restore();
  if (design.nameplate.text) {
    ctx.save();
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "#ffffff";
    ctx.shadowBlur = 1;
    ctx.fillStyle = design.nameplate.finish === "Matte Black" ? "#e7e9ee" : "#55545a";
    ctx.fillText(design.nameplate.text.slice(0, 18), 512, 420, 385);
    ctx.restore();
  }
  if (design.charm !== "None") {
    const symbols = { Star: "★", Heart: "♥", Moon: "☾", Butterfly: "🦋", Infinity: "∞" };
    ctx.save();
    ctx.strokeStyle = "#aeb5bd";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(512, 355); ctx.lineTo(512, 325); ctx.stroke();
    ctx.shadowColor = "rgba(0,0,0,.5)";
    ctx.shadowBlur = 8;
    ctx.font = design.charm === "Initials" ? "bold 28px Georgia, serif" : "bold 47px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#d8c18d";
    ctx.fillText(design.charm === "Initials" ? (design.charmInitials || "AB").slice(0, 2).toUpperCase() : symbols[design.charm], 512, 324);
    ctx.restore();
  }
  ctx.restore();
}
