// Novelty License Plate Customizer — Authentic stamped 12"x6" aluminum plate geometry
// (zero chunky chrome picture frame). Renders crisp resolution-independent plates for every
// format (Standard 12x6, Wide 14x8, Square 8x8, Compact 10x5, Euro Strip 20.5x4.5) with
// real US DMV 7"x4.75" slot spacing, embossed perimeter bead, material/finish sheen,
// custom colors, borders, 3D stamped typography, grommets, and domed bolt caps.

export const LICENSE_PLATE_IMAGE = "/novelty-templates/license-plate.png";
export const LICENSE_PLATE_PRINT_AREA = [0.055, 0.065, 0.89, 0.87];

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
  main: "NXT LVL",
  top: "NEW HAMPSHIRE",
  bottom: "LIVE FREE OR DIE",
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
      "Euro Strip 20.5×4.5": 20.5 / 4.5,
    }[d.format] || 2
  );
}

export const PLATE_FORMAT_DIMENSIONS = {
  "Standard 12×6": [12, 6],
  "Wide 14×8": [14, 8],
  "Square 8×8": [8, 8],
  "Compact 10×5": [10, 5],
  "Euro Strip 20.5×4.5": [20.5, 4.5],
};

export function setPlateFormat(design, format) {
  const [width, height] = PLATE_FORMAT_DIMENSIONS[format] || PLATE_FORMAT_DIMENSIONS["Standard 12×6"];
  return { ...design, format, width, height };
}

// Authentic stamped aluminum plate geometry (calibrated to US DMV 12"x6" proportions)
// Slots sit 7.0" apart horizontally (2.5"/12" from edges) and 4.75" apart vertically (0.625"/6" from edges)
const getPlateMetrics = (b, d) => {
  const padX = b.width * 0.022;
  const padY = b.height * 0.032;
  const px = padX;
  const py = padY;
  const pw = b.width - padX * 2;
  const ph = b.height - padY * 2;
  const defaultR = Math.min(pw, ph) * 0.065;
  const r = d.radius !== undefined ? Math.max(4, Math.min(Math.min(pw, ph) * 0.16, (d.radius / 24) * defaultR)) : defaultR;
  const isEuro = d.format === "Euro Strip 20.5×4.5";
  const slotW = Math.min(pw * 0.075, ph * 0.165);
  const slotH = slotW * 0.31;
  const slotOffsets = isEuro
    ? [
        [0.06, 0.5],
        [0.94, 0.5],
      ]
    : [
        [2.5 / 12, 0.625 / 6],
        [9.5 / 12, 0.625 / 6],
        [2.5 / 12, 5.375 / 6],
        [9.5 / 12, 5.375 / 6],
      ];
  const slots = slotOffsets.map(([fx, fy]) => ({
    cx: px + pw * fx,
    cy: py + ph * fy,
    w: slotW,
    h: slotH,
    r: slotH / 2,
  }));
  return { px, py, pw, ph, r, slots, isEuro };
};

export function plateHolePoints(b, d = {}) {
  const m = getPlateMetrics(b, d);
  return m.slots.map((slot) => [b.x + slot.cx, b.y + slot.cy]);
}

export function plateHoleOverlap(b, d) {
  if (!b || !d?.holes) return false;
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
const getBuf = (existing, w, h) => {
  const c = existing || document.createElement("canvas");
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  return c;
};

function drawPlateSlots(octx, slots, d) {
  if (!d.holes) return;
  const holeR = Math.max(8, slots[0].h * 0.62);

  slots.forEach((slot) => {
    if (d.holeStyle === "Round") {
      // True transparent circular punch-through
      octx.save();
      octx.globalCompositeOperation = "destination-out";
      octx.beginPath();
      octx.arc(slot.cx, slot.cy, holeR, 0, Math.PI * 2);
      octx.fill();
      octx.restore();

      // Subtle stamped aluminum collar rim
      octx.save();
      octx.strokeStyle = "rgba(80, 92, 108, 0.78)";
      octx.lineWidth = Math.max(2, holeR * 0.16);
      octx.beginPath();
      octx.arc(slot.cx, slot.cy, holeR + 1, 0, Math.PI * 2);
      octx.stroke();

      if (d.grommets) {
        octx.strokeStyle = "#cbd5e1";
        octx.lineWidth = Math.max(4, holeR * 0.34);
        octx.beginPath();
        octx.arc(slot.cx, slot.cy, holeR + 4, 0, Math.PI * 2);
        octx.stroke();
        octx.strokeStyle = "#475569";
        octx.lineWidth = 1.5;
        octx.beginPath();
        octx.arc(slot.cx, slot.cy, holeR + 6.5, 0, Math.PI * 2);
        octx.stroke();
      }
      octx.restore();

      if (d.boltCaps) {
        drawBoltCap(octx, slot.cx, slot.cy, holeR * 1.25, d.borderColor || "#143b77");
      }
      return;
    }

    // Authentic US stamped slotted capsule (true transparent punch-through)
    octx.save();
    octx.globalCompositeOperation = "destination-out";
    octx.beginPath();
    octx.roundRect(slot.cx - slot.w / 2, slot.cy - slot.h / 2, slot.w, slot.h, slot.r);
    octx.fill();
    octx.restore();

    // Subtle stamped collar highlight + thin aluminum edge thickness
    octx.save();
    octx.strokeStyle = "rgba(255, 255, 255, 0.7)";
    octx.lineWidth = Math.max(2.5, slot.h * 0.16);
    octx.beginPath();
    octx.roundRect(slot.cx - slot.w / 2 - 2.5, slot.cy - slot.h / 2 - 2.5, slot.w + 5, slot.h + 5, slot.r + 2.5);
    octx.stroke();

    octx.strokeStyle = "rgba(86, 98, 114, 0.85)";
    octx.lineWidth = Math.max(2, slot.h * 0.12);
    octx.beginPath();
    octx.roundRect(slot.cx - slot.w / 2 - 0.5, slot.cy - slot.h / 2 - 0.5, slot.w + 1, slot.h + 1, slot.r + 0.5);
    octx.stroke();

    if (d.grommets) {
      octx.strokeStyle = "#94a3b8";
      octx.lineWidth = Math.max(3, slot.h * 0.22);
      octx.beginPath();
      octx.roundRect(slot.cx - slot.w / 2 - 3, slot.cy - slot.h / 2 - 3, slot.w + 6, slot.h + 6, slot.r + 3);
      octx.stroke();
    }
    octx.restore();

    if (d.boltCaps) {
      drawBoltCap(octx, slot.cx, slot.cy, slot.h * 0.82, d.borderColor || "#143b77");
    }
  });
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

  const dome = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.32, r * 0.1, cx, cy, r);
  dome.addColorStop(0, "rgba(255,255,255,0.68)");
  dome.addColorStop(0.55, "rgba(255,255,255,0.08)");
  dome.addColorStop(1, "rgba(0,0,0,0.38)");
  ctx.fillStyle = dome;
  ctx.fill();

  ctx.lineWidth = 1.8;
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.stroke();
  ctx.restore();
}

export function drawLicensePlate(ctx, _img, b, d, options = {}) {
  if (!b) return;
  const forPrintProduction = Boolean(options?.forPrintProduction);
  const artworkOnly = Boolean(options?.artworkOnly);

  // Render at high resolution (2x display bounds, capped cleanly)
  const scale = 2;
  const bw = Math.max(320, Math.round(b.width * scale));
  const bh = Math.max(160, Math.round(b.height * scale));
  const localBounds = { x: 0, y: 0, width: bw, height: bh };
  const { px, py, pw, ph, r, slots, isEuro } = getPlateMetrics(localBounds, d);

  plateBuffer = getBuf(plateBuffer, bw, bh);
  const octx = plateBuffer.getContext("2d");

  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, bw, bh);

  let mainTextColor = d.customBgEnabled ? d.customTextColor : d.emboss ? "#1f2937" : "#0f172a";
  let leftShift = 0;

  const inset = Math.max(3, Math.min(pw, ph) * 0.008);
  const fx = px + inset;
  const fy = py + inset;
  const fw = pw - inset * 2;
  const fh = ph - inset * 2;
  const fr = Math.max(3, r - inset);

  if (!artworkOnly) {

  // 1. Soft realistic ambient drop shadow beneath the plate (hidden during flat print export)
  if (!forPrintProduction) {
    octx.save();
    octx.shadowColor = "rgba(0,0,0,0.52)";
    octx.shadowBlur = Math.max(12, bh * 0.045);
    octx.shadowOffsetY = Math.max(4, bh * 0.015);
    octx.fillStyle = "#d1d5db";
    octx.beginPath();
    octx.roundRect(px, py, pw, ph, r);
    octx.fill();
    octx.restore();
  }

  // 2. Thin stamped aluminum outer rim (realistic 2mm metal thickness — NOT a chunky chrome frame)
  octx.save();
  octx.beginPath();
  octx.roundRect(px, py, pw, ph, r);
  octx.fillStyle = "#94a3b8";
  octx.fill();
  octx.restore();

  // 3. Clipped plate face (clean glossy white enamel by default)
  octx.save();
  octx.beginPath();
  octx.roundRect(fx, fy, fw, fh, fr);
  octx.clip();

  if (d.category === "Modern US (50 States)") {
    const st = US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0];
    const grad = octx.createLinearGradient(0, fy, 0, fy + fh);
    grad.addColorStop(0, st.bgTop);
    grad.addColorStop(0.32, "#ffffff");
    grad.addColorStop(0.84, st.bgBottom);
    grad.addColorStop(1, st.bar);
    octx.fillStyle = grad;
    octx.fillRect(fx, fy, fw, fh);
    octx.fillStyle = st.bar;
    octx.globalAlpha = 0.14;
    octx.fillRect(fx, fy, fw, fh * 0.22);
    octx.globalAlpha = 1;
    mainTextColor = st.text;
  } else if (d.category === "Vintage US Classic") {
    const vp = VINTAGE_US_PLATES.find((v) => v.id === d.vintageId) || VINTAGE_US_PLATES[0];
    octx.fillStyle = vp.bg;
    octx.fillRect(fx, fy, fw, fh);
    mainTextColor = vp.text;
  } else if (d.category === "Worldwide International") {
    const wp = WORLDWIDE_PLATES.find((w) => w.id === d.worldwideId) || WORLDWIDE_PLATES[0];
    octx.fillStyle = wp.bg;
    octx.fillRect(fx, fy, fw, fh);
    if (wp.region === "EU" || wp.region === "UK") {
      const stripW = fw * 0.105;
      octx.fillStyle = wp.bandColor;
      octx.fillRect(fx, fy, stripW, fh);
      const bandCx = fx + stripW * 0.5;
      octx.strokeStyle = "#facc15";
      octx.lineWidth = Math.max(2, stripW * 0.045);
      octx.setLineDash([4, 5]);
      octx.beginPath();
      octx.arc(bandCx, fy + fh * 0.34, stripW * 0.26, 0, Math.PI * 2);
      octx.stroke();
      octx.setLineDash([]);
      octx.fillStyle = "#ffffff";
      octx.font = `900 ${Math.round(stripW * 0.5)}px Arial, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(wp.countryCode, bandCx, fy + fh * 0.72);
      leftShift = stripW * 0.48;
    }
    mainTextColor = wp.text;
  } else if (d.customBgEnabled) {
    octx.fillStyle = d.customBgColor || "#f8fafc";
    octx.fillRect(fx, fy, fw, fh);
    mainTextColor = d.customTextColor || "#0f172a";
  } else {
    // Authentic crisp white enamel stamped aluminum plate face
    const faceGrad = octx.createLinearGradient(0, fy, 0, fy + fh);
    faceGrad.addColorStop(0, "#f8fafc");
    faceGrad.addColorStop(0.18, "#ffffff");
    faceGrad.addColorStop(0.62, "#f4f6f9");
    faceGrad.addColorStop(1, "#e5e9f0");
    octx.fillStyle = faceGrad;
    octx.fillRect(fx, fy, fw, fh);
  }

  // Material tint (when using default blank surface)
  if (d.category === "Custom / Blank" && !d.customBgEnabled) {
    if (d.material === "Acrylic") {
      octx.fillStyle = "rgba(186, 224, 248, 0.18)";
      octx.fillRect(fx, fy, fw, fh);
    } else if (d.material === "Composite") {
      octx.fillStyle = "rgba(195, 200, 208, 0.22)";
      octx.fillRect(fx, fy, fw, fh);
    }
  }

  // Finish effect (Matte / Gloss / Brushed metallic / Protective)
  if (d.finish === "Brushed metallic") {
    octx.save();
    octx.globalAlpha = 0.11;
    octx.strokeStyle = "#475569";
    octx.lineWidth = 1;
    for (let y = fy; y < fy + fh; y += 5) {
      octx.beginPath();
      octx.moveTo(fx, y);
      octx.lineTo(fx + fw, y);
      octx.stroke();
    }
    octx.restore();
  } else if (d.finish === "Gloss" || d.finish === "Protective") {
    octx.save();
    const sheen = octx.createLinearGradient(fx, fy, fx + fw * 0.72, fy + fh);
    sheen.addColorStop(0, "rgba(255,255,255,0.28)");
    sheen.addColorStop(0.32, "rgba(255,255,255,0.03)");
    sheen.addColorStop(0.54, "rgba(255,255,255,0.16)");
    sheen.addColorStop(1, "rgba(0,0,0,0.04)");
    octx.fillStyle = sheen;
    octx.fillRect(fx, fy, fw, fh);
    octx.restore();
  } else if (d.finish === "Matte") {
    octx.fillStyle = "rgba(15, 23, 42, 0.05)";
    octx.fillRect(fx, fy, fw, fh);
  }

  // 4. Authentic stepped embossed perimeter border bead around the plate edge
  const beadPad = Math.min(pw, ph) * 0.028;
  octx.save();
  octx.strokeStyle = "rgba(148, 163, 184, 0.42)";
  octx.lineWidth = Math.max(2, beadPad * 0.24);
  octx.beginPath();
  octx.roundRect(fx + beadPad + 1, fy + beadPad + 1.5, fw - beadPad * 2, fh - beadPad * 2, Math.max(4, fr - beadPad * 0.7));
  octx.stroke();
  octx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  octx.lineWidth = Math.max(1.5, beadPad * 0.16);
  octx.beginPath();
  octx.roundRect(fx + beadPad, fy + beadPad, fw - beadPad * 2, fh - beadPad * 2, Math.max(4, fr - beadPad * 0.7));
  octx.stroke();
  octx.restore();

  // 5. Optional custom Border & Frame
  if (d.border !== "None" && d.borderThickness > 0) {
    const strokeW = Math.max(2, d.borderThickness * (Math.min(pw, ph) / 360));
    const bPad = beadPad + strokeW * 0.75 + 2;
    octx.save();
    octx.strokeStyle = d.borderColor || "#143b77";
    octx.lineWidth = strokeW;
    octx.beginPath();
    octx.roundRect(fx + bPad, fy + bPad, fw - bPad * 2, fh - bPad * 2, Math.max(4, fr - bPad * 0.6));
    octx.stroke();

    if (d.border === "Double line") {
      const innerPad = bPad + strokeW + Math.max(4, strokeW * 0.7);
      octx.lineWidth = Math.max(1.5, strokeW * 0.55);
      octx.beginPath();
      octx.roundRect(fx + innerPad, fy + innerPad, fw - innerPad * 2, fh - innerPad * 2, Math.max(3, fr - innerPad * 0.55));
      octx.stroke();
    } else if (d.border === "Decorative") {
      octx.lineWidth = Math.max(2, strokeW * 0.55);
      octx.beginPath();
      octx.moveTo(fx + fw * 0.14 + leftShift, fy + fh * 0.23);
      octx.lineTo(fx + fw * 0.86, fy + fh * 0.23);
      octx.moveTo(fx + fw * 0.14 + leftShift, fy + fh * 0.77);
      octx.lineTo(fx + fw * 0.86, fy + fh * 0.77);
      octx.stroke();
    }
    octx.restore();
  }

  } else if (d.category === "Modern US (50 States)") {
    mainTextColor = (US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0]).text;
  } else if (d.category === "Vintage US Classic") {
    mainTextColor = (VINTAGE_US_PLATES.find((v) => v.id === d.vintageId) || VINTAGE_US_PLATES[0]).text;
  } else if (d.category === "Worldwide International") {
    const plate = WORLDWIDE_PLATES.find((w) => w.id === d.worldwideId) || WORLDWIDE_PLATES[0];
    mainTextColor = plate.text;
    if (plate.region === "EU" || plate.region === "UK") leftShift = fw * 0.105 * 0.48;
  }

  // 6. Stamped / Embossed Plate Typography (calibrated strictly between the 4 US DMV slots)
  const font =
    d.font === "Serif"
      ? "Georgia, serif"
      : d.font === "Monospace"
      ? "monospace"
      : ["Anton", "Bebas Neue", "Black Ops One", "Bungee"].includes(d.font)
      ? `"${d.font}", "Arial Black", sans-serif`
      : '"Arial Black", Arial, sans-serif';

  const align = d.alignment || "center";
  const centerX = fx + fw / 2 + leftShift;
  const sideCorridorMaxW = d.holes && !isEuro ? fw * 0.42 : fw * 0.82;
  const mainMaxW = fw * 0.88 - leftShift * 1.4;

  const topBottomX =
    align === "left"
      ? (d.holes && !isEuro ? fx + fw * 0.30 : fx + fw * 0.08) + leftShift
      : align === "right"
      ? d.holes && !isEuro ? fx + fw * 0.70 : fx + fw * 0.92
      : centerX;

  const mainX =
    align === "left"
      ? fx + fw * 0.07 + leftShift
      : align === "right"
      ? fx + fw * 0.93
      : centerX;

  const fitSize = (str, maxFont, maxWidth) => {
    const len = Math.max(1, (str || "").length);
    return Math.min(maxFont, maxWidth / (len * 0.63));
  };

  const rows = [
    { str: d.top, x: topBottomX, y: fy + fh * 0.125, size: fitSize(d.top, fh * 0.09, sideCorridorMaxW), maxW: sideCorridorMaxW },
    { str: d.main, x: mainX, y: fy + fh * 0.515, size: fitSize(d.main, fh * 0.35, mainMaxW), maxW: mainMaxW },
    { str: d.bottom, x: topBottomX, y: fy + fh * 0.885, size: fitSize(d.bottom, fh * 0.078, sideCorridorMaxW), maxW: sideCorridorMaxW },
  ];

  octx.save();
  octx.textAlign = align;
  octx.textBaseline = "middle";
  rows.forEach(({ str, x, y, size, maxW }) => {
    const text = (str || "").trim().slice(0, 34);
    if (!text) return;
    octx.font = `${d.emboss ? "900" : "700"} ${Math.round(size)}px ${font}`;
    if ("letterSpacing" in octx) {
      octx.letterSpacing = `${(d.spacing ?? 2) * (fw / 560)}px`;
    }
    if (d.emboss) {
      octx.fillStyle = "rgba(255,255,255,0.68)";
      octx.fillText(text, x, y - Math.max(1.5, size * 0.03), maxW);
      octx.shadowColor = "rgba(0,0,0,0.3)";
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

  if (artworkOnly) {
    octx.restore();
    ctx.drawImage(plateBuffer, b.x, b.y, b.width, b.height);
    return;
  }

  // Crisp subtle inner edge bevel highlight
  octx.save();
  octx.strokeStyle = "rgba(255,255,255,0.5)";
  octx.lineWidth = 2;
  octx.beginPath();
  octx.roundRect(fx + 1, fy + 1, fw - 2, fh - 2, fr);
  octx.stroke();
  octx.restore();

  octx.restore(); // end plate face clip

  // Thin crisp metallic outer hairline border
  octx.save();
  octx.strokeStyle = "rgba(100, 116, 139, 0.72)";
  octx.lineWidth = Math.max(1.5, Math.min(pw, ph) * 0.004);
  octx.beginPath();
  octx.roundRect(px + 0.5, py + 0.5, pw - 1, ph - 1, r);
  octx.stroke();
  octx.restore();

  // 7. Punch exact US DMV transparent mounting slots / round holes / grommets / bolt caps
  drawPlateSlots(octx, slots, d);

  // 8. Optional safe-zone overlay guides (hidden during print export)
  if (d.overlay && !forPrintProduction) {
    octx.save();
    octx.strokeStyle = "rgba(56, 189, 248, 0.8)";
    octx.lineWidth = 2.5;
    octx.setLineDash([10, 7]);
    octx.beginPath();
    octx.roundRect(fx + fw * 0.055, fy + fh * 0.065, fw * 0.89, fh * 0.87, Math.max(6, fr * 0.75));
    octx.stroke();
    if (d.holes) {
      octx.strokeStyle = "rgba(251, 191, 36, 0.88)";
      octx.setLineDash([6, 5]);
      slots.forEach((slot) => {
        octx.beginPath();
        if (d.holeStyle === "Round") {
          octx.arc(slot.cx, slot.cy, Math.max(14, slot.h * 0.95), 0, Math.PI * 2);
        } else {
          octx.roundRect(slot.cx - slot.w / 2 - 7, slot.cy - slot.h / 2 - 7, slot.w + 14, slot.h + 14, slot.r + 7);
        }
        octx.stroke();
      });
    }
    octx.restore();
  }

  octx.restore();

  ctx.drawImage(plateBuffer, b.x, b.y, b.width, b.height);
}
