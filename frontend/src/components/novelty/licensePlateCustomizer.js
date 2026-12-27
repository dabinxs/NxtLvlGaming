// Novelty License Plate Customizer — Calibrated to the exact 1024x512 transparent
// brushed-chrome license plate template PNG (Front-only view).
// Supports Modern US (All 50 States + DC), Vintage US Retro, Worldwide International,
// Custom Background/Text Colors, 3D Embossing, Borders, Materials/Finishes, and exact
// 4-slot / round mounting hardware with transparent cutouts.

export const LICENSE_PLATE_IMAGE = "/novelty-templates/license-plate.png";
export const LICENSE_PLATE_PRINT_AREA = [0.0796, 0.1895, 0.8408, 0.6230];

export const US_STATES_PLATES = [
  { code: "NH", name: "New Hampshire", slogan: "LIVE FREE OR DIE", bgTop: "#1f5f3b", bgBottom: "#f4f7f5", text: "#14452b", bar: "#1f5f3b" },
  { code: "MA", name: "Massachusetts", slogan: "THE SPIRIT OF AMERICA", bgTop: "#eef2f7", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#b91c1c" },
  { code: "NC", name: "North Carolina", slogan: "FIRST IN FLIGHT", bgTop: "#dbeafe", bgBottom: "#ffffff", text: "#b91c1c", bar: "#1d4ed8" },
  { code: "FL", name: "Florida", slogan: "SUNSHINE STATE", bgTop: "#ecfdf5", bgBottom: "#ffffff", text: "#047857", bar: "#f97316" },
  { code: "NY", name: "New York", slogan: "EXCELSIOR", bgTop: "#0f2859", bgBottom: "#f8fafc", text: "#0f2859", bar: "#eab308" },
  { code: "CA", name: "California", slogan: "GOLDEN STATE", bgTop: "#ffffff", bgBottom: "#f8fafc", text: "#1e3a8a", bar: "#dc2626" },
  { code: "TX", name: "Texas", slogan: "THE LONE STAR STATE", bgTop: "#f8fafc", bgBottom: "#ffffff", text: "#0f172a", bar: "#1e3a8a" },
  { code: "CT", name: "Connecticut", slogan: "CONSTITUTION STATE", bgTop: "#93c5fd", bgBottom: "#f8fafc", text: "#172554", bar: "#1e40af" },
  { code: "AL", name: "Alabama", slogan: "HEART OF DIXIE", bgTop: "#dbeafe", bgBottom: "#fef3c7", text: "#1e3a8a", bar: "#1d4ed8" },
  { code: "AK", name: "Alaska", slogan: "THE LAST FRONTIER", bgTop: "#fde047", bgBottom: "#fef9c3", text: "#172554", bar: "#1e3a8a" },
  { code: "AZ", name: "Arizona", slogan: "GRAND CANYON STATE", bgTop: "#fed7aa", bgBottom: "#ede9fe", text: "#581c87", bar: "#c2410c" },
  { code: "AR", name: "Arkansas", slogan: "THE NATURAL STATE", bgTop: "#bfdbfe", bgBottom: "#ffffff", text: "#991b1b", bar: "#1e40af" },
  { code: "CO", name: "Colorado", slogan: "COLORFUL COLORADO", bgTop: "#166534", bgBottom: "#f8fafc", text: "#14532d", bar: "#166534" },
  { code: "DE", name: "Delaware", slogan: "THE FIRST STATE", bgTop: "#0f172a", bgBottom: "#1e293b", text: "#facc15", bar: "#ca8a04" },
  { code: "DC", name: "Washington, D.C.", slogan: "END TAXATION WITHOUT REPRESENTATION", bgTop: "#ffffff", bgBottom: "#f8fafc", text: "#1e3a8a", bar: "#dc2626" },
  { code: "GA", name: "Georgia", slogan: "PEACH STATE", bgTop: "#ffedd5", bgBottom: "#ffffff", text: "#0f172a", bar: "#ea580c" },
  { code: "HI", name: "Hawaii", slogan: "ALOHA STATE", bgTop: "#ffffff", bgBottom: "#fefce8", text: "#1e293b", bar: "#ef4444" },
  { code: "ID", name: "Idaho", slogan: "SCENIC IDAHO", bgTop: "#dc2626", bgBottom: "#eff6ff", text: "#1e3a8a", bar: "#1d4ed8" },
  { code: "IL", name: "Illinois", slogan: "LAND OF LINCOLN", bgTop: "#93c5fd", bgBottom: "#ffffff", text: "#991b1b", bar: "#1e3a8a" },
  { code: "IN", name: "Indiana", slogan: "CROSSROADS OF AMERICA", bgTop: "#dbeafe", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#1e40af" },
  { code: "IA", name: "Iowa", slogan: "HAWKEYE STATE", bgTop: "#60a5fa", bgBottom: "#ecfccb", text: "#0f172a", bar: "#1d4ed8" },
  { code: "KS", name: "Kansas", slogan: "SUNFLOWER STATE", bgTop: "#7dd3fc", bgBottom: "#fef9c3", text: "#1e3a8a", bar: "#0284c7" },
  { code: "KY", name: "Kentucky", slogan: "UNBRIDLED SPIRIT", bgTop: "#bfdbfe", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#1d4ed8" },
  { code: "LA", name: "Louisiana", slogan: "SPORTSMAN'S PARADISE", bgTop: "#eff6ff", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#dc2626" },
  { code: "ME", name: "Maine", slogan: "VACATIONLAND", bgTop: "#e0f2fe", bgBottom: "#f0fdf4", text: "#0f172a", bar: "#15803d" },
  { code: "MD", name: "Maryland", slogan: "OLD LINE STATE", bgTop: "#fef08a", bgBottom: "#ffffff", text: "#0f172a", bar: "#dc2626" },
  { code: "MI", name: "Michigan", slogan: "PURE MICHIGAN", bgTop: "#dbeafe", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#0284c7" },
  { code: "MN", name: "Minnesota", slogan: "10,000 LAKES", bgTop: "#bae6fd", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#15803d" },
  { code: "MS", name: "Mississippi", slogan: "HOSPITALITY STATE", bgTop: "#1e3a8a", bgBottom: "#fef3c7", text: "#1e3a8a", bar: "#ca8a04" },
  { code: "MO", name: "Missouri", slogan: "SHOW-ME STATE", bgTop: "#dbeafe", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#b91c1c" },
  { code: "MT", name: "Montana", slogan: "TREASURE STATE", bgTop: "#60a5fa", bgBottom: "#eff6ff", text: "#0f172a", bar: "#1e3a8a" },
  { code: "NE", name: "Nebraska", slogan: "CORNHUSKER STATE", bgTop: "#f8fafc", bgBottom: "#fef08a", text: "#1e3a8a", bar: "#ca8a04" },
  { code: "NV", name: "Nevada", slogan: "HOME MEANS NEVADA", bgTop: "#7dd3fc", bgBottom: "#fed7aa", text: "#1e3a8a", bar: "#0369a1" },
  { code: "NJ", name: "New Jersey", slogan: "GARDEN STATE", bgTop: "#fef08a", bgBottom: "#fefce8", text: "#0f172a", bar: "#ca8a04" },
  { code: "NM", name: "New Mexico", slogan: "LAND OF ENCHANTMENT", bgTop: "#fde047", bgBottom: "#facc15", text: "#b91c1c", bar: "#b91c1c" },
  { code: "ND", name: "North Dakota", slogan: "PEACE GARDEN STATE", bgTop: "#7dd3fc", bgBottom: "#fde68a", text: "#0f172a", bar: "#0369a1" },
  { code: "OH", name: "Ohio", slogan: "BIRTHPLACE OF AVIATION", bgTop: "#dbeafe", bgBottom: "#fefce8", text: "#1e3a8a", bar: "#dc2626" },
  { code: "OK", name: "Oklahoma", slogan: "NATIVE AMERICA", bgTop: "#38bdf8", bgBottom: "#ffffff", text: "#0f172a", bar: "#0284c7" },
  { code: "OR", name: "Oregon", slogan: "PACIFIC WONDERLAND", bgTop: "#bae6fd", bgBottom: "#dcfce7", text: "#1e3a8a", bar: "#166534" },
  { code: "PA", name: "Pennsylvania", slogan: "KEYSTONE STATE", bgTop: "#1e3a8a", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#eab308" },
  { code: "RI", name: "Rhode Island", slogan: "OCEAN STATE", bgTop: "#e0f2fe", bgBottom: "#bae6fd", text: "#1e3a8a", bar: "#0369a1" },
  { code: "SC", name: "South Carolina", slogan: "WHILE I BREATHE, I HOPE", bgTop: "#bfdbfe", bgBottom: "#ffedd5", text: "#1e3a8a", bar: "#1e40af" },
  { code: "SD", name: "South Dakota", slogan: "GREAT FACES, GREAT PLACES", bgTop: "#dbeafe", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#b91c1c" },
  { code: "TN", name: "Tennessee", slogan: "THE VOLUNTEER STATE", bgTop: "#1e3a8a", bgBottom: "#f8fafc", text: "#0f172a", bar: "#1e3a8a" },
  { code: "UT", name: "Utah", slogan: "LIFE ELEVATED", bgTop: "#93c5fd", bgBottom: "#ffedd5", text: "#1e3a8a", bar: "#c2410c" },
  { code: "VT", name: "Vermont", slogan: "GREEN MOUNTAIN STATE", bgTop: "#15803d", bgBottom: "#166534", text: "#ffffff", bar: "#f8fafc" },
  { code: "VA", name: "Virginia", slogan: "VIRGINIA IS FOR LOVERS", bgTop: "#ffffff", bgBottom: "#f8fafc", text: "#1e3a8a", bar: "#dc2626" },
  { code: "WA", name: "Washington", slogan: "EVERGREEN STATE", bgTop: "#bae6fd", bgBottom: "#f8fafc", text: "#1e3a8a", bar: "#15803d" },
  { code: "WV", name: "West Virginia", slogan: "WILD, WONDERFUL", bgTop: "#1e3a8a", bgBottom: "#ffffff", text: "#1e3a8a", bar: "#eab308" },
  { code: "WI", name: "Wisconsin", slogan: "AMERICA'S DAIRYLAND", bgTop: "#f8fafc", bgBottom: "#ffffff", text: "#0f172a", bar: "#b91c1c" },
  { code: "WY", name: "Wyoming", slogan: "EQUALITY STATE", bgTop: "#7dd3fc", bgBottom: "#fef3c7", text: "#1e3a8a", bar: "#1e3a8a" },
];

export const VINTAGE_US_PLATES = [
  { id: "ca-1963", name: "1960s California Black & Gold", top: "CALIFORNIA", bottom: "1963 CLASSIC", bg: "#141619", text: "#f59e0b", border: "#f59e0b" },
  { id: "nh-1972", name: "1970s New Hampshire Forest Green", top: "LIVE FREE OR DIE", bottom: "NEW HAMPSHIRE", bg: "#14532d", text: "#f8fafc", border: "#f8fafc" },
  { id: "ny-1974", name: "1970s Empire Gold & Navy", top: "NEW YORK", bottom: "EMPIRE STATE", bg: "#f59e0b", text: "#172554", border: "#172554" },
  { id: "tx-1968", name: "1968 Texas Cream & Midnight", top: "TEXAS", bottom: "HEMISFAIR 68", bg: "#fef3c7", text: "#0f172a", border: "#0f172a" },
  { id: "rt-66", name: "Historic Route 66 Barn Red", top: "ROUTE 66", bottom: "MOTHER ROAD", bg: "#7f1d1d", text: "#fef3c7", border: "#fef3c7" },
];

export const WORLDWIDE_PLATES = [
  { id: "eu-de", name: "Germany (EU Euro-Band D)", countryCode: "D", region: "EU", bg: "#ffffff", text: "#0f172a", bandColor: "#003399" },
  { id: "eu-fr", name: "France (EU Euro-Band F)", countryCode: "F", region: "EU", bg: "#ffffff", text: "#0f172a", bandColor: "#003399" },
  { id: "eu-it", name: "Italy (EU Euro-Band I)", countryCode: "I", region: "EU", bg: "#ffffff", text: "#0f172a", bandColor: "#003399" },
  { id: "uk-gb", name: "United Kingdom Rear Yellow (UK)", countryCode: "UK", region: "UK", bg: "#facc15", text: "#0f172a", bandColor: "#003399" },
  { id: "jp-tokyo", name: "Japan JDM Tokyo White/Green", countryCode: "品川 330", region: "JP", bg: "#f8fafc", text: "#14532d", bandColor: "#14532d" },
  { id: "ca-ont", name: "Canada Ontario Crown Blue", countryCode: "ONTARIO", region: "INTL", bg: "#ffffff", text: "#1d4ed8", bandColor: "#1d4ed8" },
  { id: "au-nsw", name: "Australia NSW Gold & Black", countryCode: "NSW · AUSTRALIA", region: "INTL", bg: "#fbbf24", text: "#0f172a", bandColor: "#0f172a" },
];

export const PLATE_OPTIONS = {
  categories: ["Custom / Blank", "Modern US (50 States)", "Vintage US Classic", "Worldwide International"],
  formats: ["Standard 12×6", "Wide 14×8", "Square 8×8", "Compact 10×5", "Euro Strip 20.5×4.5"],
  materials: ["Aluminum", "Acrylic", "Composite"],
  finishes: ["Matte", "Gloss", "Brushed metallic", "Protective"],
  holeStyles: ["Slotted", "Round"],
  borderStyles: ["None", "Single line", "Double line", "Decorative"],
  fonts: ["Block", "Sans", "Serif", "Monospace", "Anton", "Bebas Neue", "Black Ops One", "Bungee"],
  templates: [
    "Gaming & esports",
    "Vintage & retro",
    "Birthday & events",
    "Business branding",
    "Personalized name",
  ],
};

export const createDefaultPlate = () => ({
  category: "Custom / Blank",
  usStateCode: "NH",
  vintageId: "ca-1963",
  worldwideId: "eu-de",
  customBgEnabled: false,
  customBgColor: "#f8fafc",
  customTextColor: "#172b4d",
  format: "Standard 12×6",
  width: 12,
  height: 6,
  radius: 24,
  material: "Aluminum",
  finish: "Gloss",
  main: "",
  top: "",
  bottom: "",
  font: "Block",
  alignment: "center",
  spacing: 2,
  emboss: true,
  holes: true,
  holeStyle: "Slotted",
  grommets: false,
  boltCaps: false,
  border: "Single line",
  borderColor: "#143b77",
  borderThickness: 5,
  overlay: false,
  quantity: 1,
  pair: false,
  template: "",
  view: "Front",
});

export function applyPlateTemplate(d, t) {
  const samples = {
    "Gaming & esports": { category: "Custom / Blank", main: "PLAYER ONE", top: "GAME ON", bottom: "LVL 99", borderColor: "#14a6ff" },
    "Vintage & retro": { category: "Custom / Blank", customBgEnabled: true, customBgColor: "#141619", customTextColor: "#f59e0b", borderColor: "#f59e0b", main: "ROAD TRIP", top: "EST. 1984", bottom: "CLASSIC", finish: "Brushed metallic" },
    "Birthday & events": { category: "Custom / Blank", main: "HAPPY BDAY", top: "CELEBRATE", bottom: "2026" },
    "Business branding": { category: "Custom / Blank", main: "YOUR BRAND", top: "COMPANY", bottom: "YOURCITY" },
    "Personalized name": { category: "Custom / Blank", main: "YOUR NAME", top: "PERSONALIZED", bottom: "CUSTOM" },
  };
  return { ...d, ...samples[t], template: t };
}

export function applyUsStatePlate(d, stateCode) {
  const st = US_STATES_PLATES.find((s) => s.code === stateCode) || US_STATES_PLATES[0];
  return {
    ...d,
    category: "Modern US (50 States)",
    usStateCode: st.code,
    top: st.name.toUpperCase(),
    bottom: st.slogan,
    borderColor: st.bar,
    customTextColor: st.text,
  };
}

export function applyVintagePlate(d, vintageId) {
  const vp = VINTAGE_US_PLATES.find((v) => v.id === vintageId) || VINTAGE_US_PLATES[0];
  return {
    ...d,
    category: "Vintage US Classic",
    vintageId: vp.id,
    top: vp.top,
    bottom: vp.bottom,
    borderColor: vp.border,
    customTextColor: vp.text,
  };
}

export function applyWorldwidePlate(d, worldwideId) {
  const wp = WORLDWIDE_PLATES.find((w) => w.id === worldwideId) || WORLDWIDE_PLATES[0];
  return {
    ...d,
    category: "Worldwide International",
    worldwideId: wp.id,
    format: wp.region === "EU" || wp.region === "UK" ? "Euro Strip 20.5×4.5" : "Standard 12×6",
    top: wp.region === "JP" ? wp.countryCode : "",
    bottom: wp.region === "INTL" ? wp.countryCode : "",
    borderColor: wp.text,
    customTextColor: wp.text,
  };
}

export function getPlateRatio(d) {
  return (
    {
      "Standard 12×6": 2,
      "Wide 14×8": 1.75,
      "Square 8×8": 1,
      "Compact 10×5": 2,
      "Euro Strip 20.5×4.5": 3.4,
    }[d.format] || 2
  );
}

// Exact calibrated geometry of the 1024x512 brushed-chrome license plate PNG
const IMG_W = 1024;
const IMG_H = 512;

// Inner opening strictly inside the 3D brushed chrome frame (includes the 6px navy rim zone so custom borders replace it cleanly)
const OPENING = { x: 74.5, y: 89.5, w: 875, h: 334, r: 42 };
// Pure white printable face strictly inside the default navy rim
const FACE = { x: 81.5, y: 97, w: 861, h: 319, r: 35 };

// Exact centers & bezel bounds of the 4 real photographed slotted mounting holes on 1024x512
const HOLE_SLOTS = [
  { cx: 257, cy: 112.5, bx: 192, by: 95, bw: 130, bh: 36, r: 18 },
  { cx: 766.5, cy: 112.5, bx: 702, by: 95, bw: 130, bh: 36, r: 18 },
  { cx: 257.5, cy: 400, bx: 192, by: 382, bw: 130, bh: 36, r: 18 },
  { cx: 766.5, cy: 400, bx: 702, by: 382, bw: 130, bh: 36, r: 18 },
];

export function plateHolePoints(b) {
  return HOLE_SLOTS.map((slot) => [
    b.x + (slot.cx / IMG_W) * b.width,
    b.y + (slot.cy / IMG_H) * b.height,
  ]);
}

export function plateHoleOverlap(b, d) {
  if (!b || !d?.holes) return false;
  // Top/bottom text sits in the 360px corridor between left & right slots; flag only if left/right alignment pushes long top/bottom text into slot bezels
  if (d.alignment !== "center" && ((d.top || "").trim().length > 0 || (d.bottom || "").trim().length > 0)) {
    return true;
  }
  return false;
}

export const getLicensePlatePlacementCenter = (canvas) => ({
  x: (canvas?.width || 640) / 2,
  y: (canvas?.height || 440) / 2,
});

let plateBuffer = null;
let holeScratch = null;
const getBuf = (existing, w, h) => {
  const c = existing || document.createElement("canvas");
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  return c;
};

function drawSlotBezelMask(ctx) {
  ctx.beginPath();
  HOLE_SLOTS.forEach((s) => {
    ctx.roundRect(s.bx, s.by, s.bw, s.bh, s.r);
  });
}

function drawMountingHardware(octx, sctx, img, d) {
  if (!d.holes) return;

  if (d.holeStyle === "Round") {
    HOLE_SLOTS.forEach((slot) => {
      const holeR = 13.5;
      // 1. Punch clean transparent circular hole right through the plate
      octx.save();
      octx.globalCompositeOperation = "destination-out";
      octx.beginPath();
      octx.arc(slot.cx, slot.cy, holeR, 0, Math.PI * 2);
      octx.fill();
      octx.restore();

      // 2. Crisp 3D metallic rim around the circular hole
      octx.save();
      const rimGrad = octx.createLinearGradient(slot.cx - 18, slot.cy - 18, slot.cx + 18, slot.cy + 18);
      rimGrad.addColorStop(0, "#eef2f6");
      rimGrad.addColorStop(0.5, "#6b7280");
      rimGrad.addColorStop(1, "#e2e8f0");
      octx.strokeStyle = rimGrad;
      octx.lineWidth = d.grommets ? 6.5 : 4;
      octx.beginPath();
      octx.arc(slot.cx, slot.cy, holeR + (d.grommets ? 3 : 1.8), 0, Math.PI * 2);
      octx.stroke();

      if (d.grommets) {
        octx.strokeStyle = "#334155";
        octx.lineWidth = 1.5;
        octx.beginPath();
        octx.arc(slot.cx, slot.cy, holeR + 6.5, 0, Math.PI * 2);
        octx.stroke();
      }
      octx.restore();

      // 3. Optional 3D Bolt Cap covering the hole
      if (d.boltCaps) {
        drawBoltCap(octx, slot.cx, slot.cy, 19, d.borderColor || "#143b77");
      }
    });
    return;
  }

  // Default "Slotted": composite the 4 real photographed 3D chrome hole bezels cleanly ON TOP
  if (img) {
    sctx.save();
    sctx.globalCompositeOperation = "source-over";
    sctx.globalAlpha = 1;
    sctx.clearRect(0, 0, IMG_W, IMG_H);
    drawSlotBezelMask(sctx);
    sctx.clip();
    sctx.drawImage(img, 0, 0, IMG_W, IMG_H);
    sctx.restore();

    // Erase plate face strictly inside the transparent slot cutouts (using PNG's exact slot alpha)
    octx.save();
    octx.globalCompositeOperation = "destination-out";
    HOLE_SLOTS.forEach((slot) => {
      octx.beginPath();
      octx.roundRect(slot.cx - 51.5, slot.cy - 8.5, 103, 17, 8.5);
      octx.fill();
    });
    octx.restore();

    // Draw real 3D chrome slot bezels cleanly over the plate face
    octx.drawImage(sctx.canvas, 0, 0);

    // Ensure cutouts match PNG's exact anti-aliased alpha
    octx.save();
    octx.globalCompositeOperation = "destination-in";
    octx.drawImage(img, 0, 0, IMG_W, IMG_H);
    octx.restore();
  }

  // Optional Grommets (reinforced brushed steel collar around each slot bezel)
  if (d.grommets) {
    HOLE_SLOTS.forEach((slot) => {
      octx.save();
      const grad = octx.createLinearGradient(slot.bx, slot.by, slot.bx, slot.by + slot.bh);
      grad.addColorStop(0, "#f8fafc");
      grad.addColorStop(0.5, "#94a3b8");
      grad.addColorStop(1, "#475569");
      octx.strokeStyle = grad;
      octx.lineWidth = 4;
      octx.beginPath();
      octx.roundRect(slot.bx + 2, slot.by + 2, slot.bw - 4, slot.bh - 4, slot.r - 1);
      octx.stroke();
      octx.restore();
    });
  }

  // Optional Bolt Caps (domed color-matched caps centered in each slot)
  if (d.boltCaps) {
    HOLE_SLOTS.forEach((slot) => {
      drawBoltCap(octx, slot.cx, slot.cy, 17, d.borderColor || "#143b77");
    });
  }
}

function drawBoltCap(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.shadowColor = "transparent";

  // Metallic specular dome highlight
  const dome = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.32, r * 0.1, cx, cy, r);
  dome.addColorStop(0, "rgba(255,255,255,0.65)");
  dome.addColorStop(0.55, "rgba(255,255,255,0.08)");
  dome.addColorStop(1, "rgba(0,0,0,0.38)");
  ctx.fillStyle = dome;
  ctx.fill();

  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.stroke();
  ctx.restore();
}

export function drawLicensePlate(ctx, img, b, d, options = {}) {
  if (!b) return;
  const forPrintProduction = Boolean(options?.forPrintProduction);

  plateBuffer = getBuf(plateBuffer, IMG_W, IMG_H);
  holeScratch = getBuf(holeScratch, IMG_W, IMG_H);
  const octx = plateBuffer.getContext("2d");
  const sctx = holeScratch.getContext("2d");

  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, IMG_W, IMG_H);

  // 1. Base photographed 3D brushed-chrome frame
  if (img) {
    octx.drawImage(img, 0, 0, IMG_W, IMG_H);
  }

  // 2. Render customized plate face STRICTLY inside the chrome frame opening
  const userCornerR = Math.max(8, Math.min(44, (d.radius ?? 24) * 1.45));
  let mainTextColor = d.customBgEnabled ? d.customTextColor : d.emboss ? "#1f2937" : "#172b4d";
  let leftShift = 0;

  octx.save();
  octx.beginPath();
  octx.roundRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h, OPENING.r);
  octx.clip();

  // Base face fill (replaces default white + navy rim cleanly so all categories & borders are exact)
  if (d.category === "Modern US (50 States)") {
    const st = US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0];
    const grad = octx.createLinearGradient(0, OPENING.y, 0, OPENING.y + OPENING.h);
    grad.addColorStop(0, st.bgTop);
    grad.addColorStop(0.32, "#ffffff");
    grad.addColorStop(0.84, st.bgBottom);
    grad.addColorStop(1, st.bar);
    octx.fillStyle = grad;
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
    // Subtle state top header band
    octx.fillStyle = st.bar;
    octx.globalAlpha = 0.16;
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h * 0.22);
    octx.globalAlpha = 1;
    mainTextColor = st.text;
  } else if (d.category === "Vintage US Classic") {
    const vp = VINTAGE_US_PLATES.find((v) => v.id === d.vintageId) || VINTAGE_US_PLATES[0];
    octx.fillStyle = vp.bg;
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
    mainTextColor = vp.text;
  } else if (d.category === "Worldwide International") {
    const wp = WORLDWIDE_PLATES.find((w) => w.id === d.worldwideId) || WORLDWIDE_PLATES[0];
    octx.fillStyle = wp.bg;
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
    if (wp.region === "EU" || wp.region === "UK") {
      const stripW = FACE.w * 0.11;
      octx.fillStyle = wp.bandColor;
      octx.fillRect(OPENING.x, OPENING.y, stripW + (FACE.x - OPENING.x), OPENING.h);
      // 12 Euro gold stars ring + Country code
      const bandCx = FACE.x + stripW * 0.5;
      octx.strokeStyle = "#facc15";
      octx.lineWidth = 3.5;
      octx.setLineDash([4, 6]);
      octx.beginPath();
      octx.arc(bandCx, FACE.y + FACE.h * 0.34, stripW * 0.27, 0, Math.PI * 2);
      octx.stroke();
      octx.setLineDash([]);
      octx.fillStyle = "#ffffff";
      octx.font = "900 44px Arial, sans-serif";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(wp.countryCode, bandCx, FACE.y + FACE.h * 0.72);
      leftShift = stripW * 0.48;
    }
    mainTextColor = wp.text;
  } else if (d.customBgEnabled) {
    octx.fillStyle = d.customBgColor || "#f8fafc";
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
    mainTextColor = d.customTextColor || "#172b4d";
  } else {
    // Clean default crisp white plate face
    octx.fillStyle = "#fbfbfc";
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
  }

  // Material tint (Acrylic cool gloss / Composite subtle graphite tint / Aluminum crisp metal)
  if (d.category === "Custom / Blank" && !d.customBgEnabled) {
    if (d.material === "Acrylic") {
      octx.fillStyle = "rgba(186, 224, 248, 0.24)";
      octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
    } else if (d.material === "Composite") {
      octx.fillStyle = "rgba(195, 200, 208, 0.28)";
      octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
    }
  }

  // Finish effect (Matte / Gloss / Brushed metallic / Protective)
  if (d.finish === "Brushed metallic") {
    octx.save();
    octx.globalAlpha = 0.14;
    octx.strokeStyle = "#475569";
    octx.lineWidth = 1.2;
    for (let y = OPENING.y; y < OPENING.y + OPENING.h; y += 5) {
      octx.beginPath();
      octx.moveTo(OPENING.x, y);
      octx.lineTo(OPENING.x + OPENING.w, y);
      octx.stroke();
    }
    octx.restore();
  } else if (d.finish === "Gloss" || d.finish === "Protective") {
    octx.save();
    const sheen = octx.createLinearGradient(OPENING.x, OPENING.y, OPENING.x + OPENING.w * 0.7, OPENING.y + OPENING.h);
    sheen.addColorStop(0, "rgba(255,255,255,0.22)");
    sheen.addColorStop(0.35, "rgba(255,255,255,0.03)");
    sheen.addColorStop(0.55, "rgba(255,255,255,0.12)");
    sheen.addColorStop(1, "rgba(0,0,0,0.04)");
    octx.fillStyle = sheen;
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
    octx.restore();
  } else if (d.finish === "Matte") {
    octx.fillStyle = "rgba(15, 23, 42, 0.06)";
    octx.fillRect(OPENING.x, OPENING.y, OPENING.w, OPENING.h);
  }

  // 3. Border & Frame (replaces default navy pinstripe cleanly with user's style, color, thickness & corner radius!)
  if (d.border !== "None" && d.borderThickness > 0) {
    const strokeW = Math.max(2, d.borderThickness * 1.4);
    const pad = strokeW / 2 + 2;
    octx.save();
    octx.strokeStyle = d.borderColor || "#143b77";
    octx.lineWidth = strokeW;
    octx.beginPath();
    octx.roundRect(
      OPENING.x + pad,
      OPENING.y + pad,
      OPENING.w - pad * 2,
      OPENING.h - pad * 2,
      Math.max(8, userCornerR)
    );
    octx.stroke();

    if (d.border === "Double line") {
      const innerPad = pad + strokeW + 3;
      octx.lineWidth = Math.max(2, strokeW * 0.55);
      octx.beginPath();
      octx.roundRect(
        OPENING.x + innerPad,
        OPENING.y + innerPad,
        OPENING.w - innerPad * 2,
        OPENING.h - innerPad * 2,
        Math.max(6, userCornerR - 6)
      );
      octx.stroke();
    } else if (d.border === "Decorative") {
      octx.lineWidth = 3;
      octx.beginPath();
      octx.moveTo(FACE.x + 115 + leftShift, 152);
      octx.lineTo(FACE.x + FACE.w - 115, 152);
      octx.moveTo(FACE.x + 115 + leftShift, 360);
      octx.lineTo(FACE.x + FACE.w - 115, 360);
      octx.stroke();
    }
    octx.restore();
  }

  // 4. Stamped / Embossed Plate Typography (calibrated strictly between the 4 mounting slots!)
  const font =
    d.font === "Serif"
      ? "Georgia, serif"
      : d.font === "Monospace"
      ? "monospace"
      : ["Anton", "Bebas Neue", "Black Ops One", "Bungee"].includes(d.font)
      ? `"${d.font}", "Arial Black", sans-serif`
      : '"Arial Black", Arial, sans-serif';

  const align = d.alignment || "center";
  const centerX = IMG_W / 2 + leftShift;
  const sideCorridorMaxW = d.holes ? 356 : 740;
  const mainMaxW = 790 - leftShift * 1.4;

  const topBottomX =
    align === "left"
      ? (d.holes ? 336 : FACE.x + 42) + leftShift
      : align === "right"
      ? d.holes ? 688 : FACE.x + FACE.w - 42
      : centerX;

  const mainX =
    align === "left"
      ? FACE.x + 42 + leftShift
      : align === "right"
      ? FACE.x + FACE.w - 42
      : centerX;

  const fitSize = (str, maxFont, maxWidth) => {
    const len = Math.max(1, (str || "").length);
    return Math.min(maxFont, maxWidth / (len * 0.64));
  };

  const rows = [
    { str: d.top, x: topBottomX, y: 124, size: fitSize(d.top, 33, sideCorridorMaxW), maxW: sideCorridorMaxW },
    { str: d.main, x: mainX, y: 256, size: fitSize(d.main, 128, mainMaxW), maxW: mainMaxW },
    { str: d.bottom, x: topBottomX, y: 388, size: fitSize(d.bottom, 29, sideCorridorMaxW), maxW: sideCorridorMaxW },
  ];

  octx.save();
  octx.textAlign = align;
  octx.textBaseline = "middle";
  rows.forEach(({ str, x, y, size, maxW }) => {
    const text = (str || "").trim().slice(0, 34);
    if (!text) return;
    octx.font = `${d.emboss ? "900" : "700"} ${Math.round(size)}px ${font}`;
    if ("letterSpacing" in octx) {
      octx.letterSpacing = `${(d.spacing ?? 2) * 1.6}px`;
    }
    if (d.emboss) {
      // Crisp stamped aluminum highlight bevel + drop shadow
      octx.fillStyle = "rgba(255,255,255,0.7)";
      octx.fillText(text, x, y - 2.2, maxW);
      octx.shadowColor = "rgba(0,0,0,0.32)";
      octx.shadowBlur = 3;
      octx.shadowOffsetX = 1.5;
      octx.shadowOffsetY = 2.5;
    } else {
      octx.shadowColor = "transparent";
      octx.shadowBlur = 0;
    }
    octx.fillStyle = mainTextColor;
    octx.fillText(text, x, y, maxW);
  });
  octx.restore();

  // Inner subtle recessed drop-shadow from the chrome bezel onto the plate face
  octx.save();
  octx.strokeStyle = "rgba(0,0,0,0.28)";
  octx.lineWidth = 6;
  octx.beginPath();
  octx.roundRect(OPENING.x - 1, OPENING.y - 1, OPENING.w + 2, OPENING.h + 2, OPENING.r);
  octx.stroke();
  octx.restore();

  octx.restore(); // end OPENING clip

  // 5. Composite exact 3D mounting holes / round holes / grommets / bolt caps
  drawMountingHardware(octx, sctx, img, d);

  // 6. Optional safe-zone overlay guides (hidden during print export)
  if (d.overlay && !forPrintProduction) {
    octx.save();
    octx.strokeStyle = "rgba(56, 189, 248, 0.78)";
    octx.lineWidth = 2.5;
    octx.setLineDash([10, 7]);
    octx.beginPath();
    octx.roundRect(FACE.x + 12, FACE.y + 12, FACE.w - 24, FACE.h - 24, 24);
    octx.stroke();
    if (d.holes) {
      octx.strokeStyle = "rgba(251, 191, 36, 0.85)";
      octx.setLineDash([6, 5]);
      HOLE_SLOTS.forEach((slot) => {
        octx.beginPath();
        if (d.holeStyle === "Round") {
          octx.arc(slot.cx, slot.cy, 24, 0, Math.PI * 2);
        } else {
          octx.roundRect(slot.bx - 6, slot.by - 6, slot.bw + 12, slot.bh + 12, slot.r + 4);
        }
        octx.stroke();
      });
    }
    octx.restore();
  }

  octx.restore();

  // Draw final high-res plate buffer cleanly onto the display canvas
  ctx.drawImage(plateBuffer, b.x, b.y, b.width, b.height);
}
