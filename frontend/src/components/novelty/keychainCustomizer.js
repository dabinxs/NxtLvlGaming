// Temporary preview options; replace with supplier-approved combinations and dimensions.
export const KEYCHAIN_OPTIONS = {
  materials: ["Wood", "Stainless Steel", "Brushed Aluminum", "Black Anodized Aluminum", "Clear Acrylic"],
  shapes: ["Oval", "Circle", "Rectangle", "Rounded rectangle", "Heart"],
  sizes: ["Small", "Medium", "Large"],
  ringFinishes: ["Silver", "Gold", "Rose Gold", "Matte Black"],
};

const blankSide = () => ({ text: "", photo: null, photoName: "", contrast: 60 });
export const createDefaultKeychain = () => ({ material: "Wood", shape: "Oval", size: "Medium", ringFinish: "Silver", activeSide: "Front", front: blankSide(), back: blankSide() });
const sourceWidth = 682;
const sourceHeight = 1024;
const fob = { x: 341, y: 685, width: 440, height: 628 };
const safeInset = 0.16;
const sizeScale = { Small: .84, Medium: 1, Large: 1.1 };

export function keychainSurfacePath(ctx, bounds, design, safe = false) {
  const scale = sizeScale[design.size] || 1;
  const w = fob.width * scale * (safe ? 1 - safeInset * 2 : 1);
  const h = fob.height * scale * (safe ? 1 - safeInset * 2 : 1);
  const cx = bounds.x + bounds.width * fob.x / sourceWidth;
  const cy = bounds.y + bounds.height * fob.y / sourceHeight;
  const rx = w * bounds.width / sourceWidth / 2;
  const ry = h * bounds.height / sourceHeight / 2;
  ctx.beginPath();
  if (design.shape === "Circle") ctx.ellipse(cx, cy, Math.min(rx, ry), Math.min(rx, ry), 0, 0, Math.PI * 2);
  else if (design.shape === "Rectangle" || design.shape === "Rounded rectangle") {
    const rectangleHeight = Math.min(ry * 2, rx * 2.2);
    ctx.roundRect(cx - rx, cy - rectangleHeight / 2, rx * 2, rectangleHeight, design.shape === "Rectangle" ? 7 : 30);
  } else if (design.shape === "Heart") {
    ctx.moveTo(cx, cy + ry * .85);
    ctx.bezierCurveTo(cx - rx * 1.2, cy + ry * .08, cx - rx, cy - ry * .8, cx, cy - ry * .37);
    ctx.bezierCurveTo(cx + rx, cy - ry * .8, cx + rx * 1.2, cy + ry * .08, cx, cy + ry * .85);
    ctx.closePath();
  } else ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
}

export function keychainSafeArea(ctx, bounds, design) { keychainSurfacePath(ctx, bounds, design, true); }

const materials = {
  Wood: ["#f8d5a5", "#c88145", "#8c4c26", "#4c2917"],
  "Stainless Steel": ["#f7f9fa", "#9ba5ae", "#d5dce1", "#46515c"],
  "Brushed Aluminum": ["#e5e8e8", "#8d989f", "#bfc8cb", "#505d66"],
  "Black Anodized Aluminum": ["#69727c", "#1b222d", "#333e4a", "#090e15"],
  "Clear Acrylic": ["#eafaff", "#819fae", "#d8effa", "#59798e"],
};
const ringColors = { Silver: "#d8dadd", Gold: "#d4a64e", "Rose Gold": "#d6958b", "Matte Black": "#313843" };

export function drawKeychain(ctx, source, bounds, design, photoImage) {
  const { x, y, width, height } = bounds;
  const sx = width / sourceWidth;
  const sy = height / sourceHeight;
  const side = design.activeSide === "Back" ? design.back : design.front;
  ctx.save();
  // Keep the photographed hardware and its reflections.
  ctx.beginPath(); ctx.rect(x, y, width, height * .386); ctx.clip();
  ctx.drawImage(source, x, y, width, height);
  if (design.ringFinish !== "Silver") {
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = .7;
    ctx.fillStyle = ringColors[design.ringFinish];
    ctx.fillRect(x, y, width, height * .386);
  }
  ctx.restore();
  ctx.save();
  const palette = materials[design.material] || materials.Wood;
  const gradient = ctx.createLinearGradient(x + width * .2, y + height * .42, x + width * .75, y + height);
  palette.forEach((color, index) => gradient.addColorStop(index / 3, color));
  keychainSurfacePath(ctx, bounds, design);
  ctx.shadowColor = "rgba(0,0,0,.55)"; ctx.shadowBlur = 13 * sx; ctx.shadowOffsetY = 9 * sy;
  ctx.fillStyle = gradient; ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.save(); keychainSurfacePath(ctx, bounds, design); ctx.clip();
  if (design.material === "Wood") {
    if (design.shape === "Oval" && design.size === "Medium") {
      ctx.globalAlpha = .65;
      ctx.globalCompositeOperation = "multiply";
      ctx.drawImage(source, x, y, width, height);
    } else {
      ctx.strokeStyle = "rgba(103,53,25,.17)";
      ctx.lineWidth = Math.max(1, sx);
      for (let index = -11; index <= 11; index += 1) {
        const grainX = x + width * (fob.x + index * 19) / sourceWidth;
        ctx.beginPath();
        ctx.moveTo(grainX, y + height * .38);
        ctx.bezierCurveTo(grainX - 12 * sx, y + height * .56, grainX + 10 * sx, y + height * .8, grainX - 8 * sx, y + height);
        ctx.stroke();
      }
    }
  } else if (design.material !== "Clear Acrylic") {
    ctx.globalAlpha = .13;
    ctx.globalCompositeOperation = "screen";
    ctx.drawImage(source, x, y, width, height);
  }
  ctx.restore();
  keychainSurfacePath(ctx, bounds, design);
  ctx.strokeStyle = palette[3]; ctx.lineWidth = 4 * sx; ctx.stroke();
  ctx.save(); keychainSafeArea(ctx, bounds, design); ctx.clip();
  const contrast = side.contrast / 100;
  const cx = x + width * fob.x / sourceWidth;
  const cy = y + height * fob.y / sourceHeight;
  const engravingColor = design.material === "Black Anodized Aluminum" ? "#c5d2df" : design.material === "Clear Acrylic" ? "#f0fcff" : design.material === "Wood" ? "#562b19" : "#343e46";
  if (photoImage?.complete && photoImage.naturalWidth) {
    const pw = width * .47, ph = height * .29;
    const px = cx - pw / 2, py = cy - height * .11;
    ctx.save();
    ctx.filter = `grayscale(1) contrast(${1 + contrast * 2}) brightness(${design.material === "Black Anodized Aluminum" ? 1.25 : .8})`;
    ctx.globalAlpha = .25 + contrast * .55;
    ctx.drawImage(photoImage, px, py, pw, ph);
    ctx.restore();
  }
  if (side.text.trim()) {
    ctx.save();
    ctx.font = `600 ${Math.round(31 * sx)}px Georgia, serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = engravingColor; ctx.globalAlpha = .3 + contrast * .68;
    ctx.shadowColor = design.material === "Wood" ? "rgba(45,17,5,.75)" : "rgba(255,255,255,.65)";
    ctx.shadowBlur = 2 * sx; ctx.shadowOffsetY = sy;
    const words = side.text.trim().slice(0, 32).match(/.{1,16}(?:\s|$)/g) || [side.text.trim().slice(0, 16)];
    words.slice(0, 2).forEach((line, index) => ctx.fillText(line.trim(), cx, cy + height * (.18 + index * .045), width * .47));
    ctx.restore();
  }
  ctx.restore();
  // The dashed guide is inside the physical surface and is excluded from submitted export below.
  ctx.restore();
}

export function drawKeychainSafeGuide(ctx, bounds, design) {
  ctx.save(); keychainSafeArea(ctx, bounds, design);
  ctx.setLineDash([6, 5]); ctx.strokeStyle = "rgba(0,153,255,.85)"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
