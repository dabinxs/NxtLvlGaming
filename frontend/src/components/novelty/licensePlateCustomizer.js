// Novelty License Plate Customizer — Upgraded with Modern US (All 50 States + DC),
// Vintage US Retro, Worldwide International, and Custom Background/Text Colors
// while preserving 100% of existing teammate exports and options.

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
  overlay: true,
  quantity: 1,
  pair: false,
  template: "",
  view: "Front",
});

export function applyPlateTemplate(d, t) {
  const samples = {
    "Gaming & esports": { category: "Custom / Blank", main: "PLAYER ONE", top: "GAME ON", bottom: "LVL 99", borderColor: "#14a6ff" },
    "Vintage & retro": { category: "Vintage US Classic", vintageId: "ca-1963", main: "ROAD TRIP", top: "EST. 1984", bottom: "CLASSIC", finish: "Brushed metallic" },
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

export function plateHolePoints(b) {
  const insetX = b.width * 0.19,
    insetY = b.height * 0.13;
  return [
    [b.x + insetX, b.y + insetY],
    [b.x + b.width - insetX, b.y + insetY],
    [b.x + insetX, b.y + b.height - insetY],
    [b.x + b.width - insetX, b.y + b.height - insetY],
  ];
}

export function plateHoleOverlap(b, d) {
  if (!b) return false;
  const points = plateHolePoints(b, d);
  const textRects = [
    { x: b.x + b.width * 0.17, y: b.y + b.height * 0.36, w: b.width * 0.66, h: b.height * 0.3 },
    { x: b.x + b.width * 0.2, y: b.y + b.height * 0.19, w: b.width * 0.6, h: b.height * 0.13 },
    { x: b.x + b.width * 0.2, y: b.y + b.height * 0.68, w: b.width * 0.6, h: b.height * 0.13 },
  ];
  return points.some(([x, y]) =>
    textRects.some((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
  );
}

export function drawLicensePlate(ctx, img, b, d) {
  ctx.save();
  const innerX = b.x + b.width * 0.04;
  const innerY = b.y + b.height * 0.11;
  const innerW = b.width * 0.92;
  const innerH = b.height * 0.78;
  const cornerR = Math.min(24, (d.radius || 20) * (b.height / 320));

  // Base metallic template
  if (img) ctx.drawImage(img, b.x, b.y, b.width, b.height);

  // Category-specific plate face rendering (Modern US / Vintage US / Worldwide / Custom BG)
  let mainTextColor = d.customBgEnabled ? d.customTextColor : d.emboss ? "#59616a" : "#172b4d";
  let leftShift = 0;

  if (d.category === "Modern US (50 States)") {
    const st = US_STATES_PLATES.find((s) => s.code === d.usStateCode) || US_STATES_PLATES[0];
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, cornerR);
    ctx.clip();
    const grad = ctx.createLinearGradient(0, innerY, 0, innerY + innerH);
    grad.addColorStop(0, st.bgTop);
    grad.addColorStop(0.32, "#ffffff");
    grad.addColorStop(0.84, st.bgBottom);
    grad.addColorStop(1, st.bar);
    ctx.fillStyle = grad;
    ctx.fillRect(innerX, innerY, innerW, innerH);
    // Top state header accent bar
    ctx.fillStyle = st.bar;
    ctx.globalAlpha = 0.18;
    ctx.fillRect(innerX, innerY, innerW, innerH * 0.24);
    ctx.restore();
    mainTextColor = st.text;
  } else if (d.category === "Vintage US Classic") {
    const vp = VINTAGE_US_PLATES.find((v) => v.id === d.vintageId) || VINTAGE_US_PLATES[0];
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, cornerR);
    ctx.fillStyle = vp.bg;
    ctx.fill();
    ctx.restore();
    mainTextColor = vp.text;
  } else if (d.category === "Worldwide International") {
    const wp = WORLDWIDE_PLATES.find((w) => w.id === d.worldwideId) || WORLDWIDE_PLATES[0];
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, cornerR);
    ctx.clip();
    ctx.fillStyle = wp.bg;
    ctx.fillRect(innerX, innerY, innerW, innerH);
    if (wp.region === "EU" || wp.region === "UK") {
      const stripW = innerW * 0.115;
      ctx.fillStyle = wp.bandColor;
      ctx.fillRect(innerX, innerY, stripW, innerH);
      // 12 Euro gold stars circle + Country letter
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = Math.max(1.5, innerH * 0.02);
      ctx.setLineDash([2, 2.5]);
      ctx.beginPath();
      ctx.arc(innerX + stripW / 2, innerY + innerH * 0.34, stripW * 0.27, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.font = `900 ${Math.max(10, innerH * 0.22)}px Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(wp.countryCode, innerX + stripW / 2, innerY + innerH * 0.74);
      leftShift = stripW * 0.45;
    }
    ctx.restore();
    mainTextColor = wp.text;
  } else if (d.customBgEnabled) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, cornerR);
    ctx.fillStyle = d.customBgColor || "#f8fafc";
    ctx.fill();
    ctx.restore();
  }

  const color = d.material === "Acrylic" ? "#afd9f2" : d.material === "Composite" ? "#d8d9dc" : "#e9ecef";
  if ((d.material !== "Aluminum" || d.finish === "Matte") && d.category === "Custom / Blank" && !d.customBgEnabled) {
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalAlpha = 0.24;
    ctx.fillStyle = color;
    ctx.fillRect(b.x, b.y, b.width, b.height);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  }
  if (d.finish === "Brushed metallic") {
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = "#4e5c69";
    ctx.lineWidth = 1;
    for (let y = innerY; y < innerY + innerH; y += 4) {
      ctx.beginPath();
      ctx.moveTo(innerX + 6, y);
      ctx.lineTo(innerX + innerW - 6, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  const cx = b.x + b.width / 2 + leftShift;
  const font =
    d.font === "Serif"
      ? "Georgia,serif"
      : d.font === "Monospace"
      ? "monospace"
      : ["Anton", "Bebas Neue", "Black Ops One", "Bungee"].includes(d.font)
      ? `"${d.font}", Arial Black, sans-serif`
      : "Arial Black,Arial,sans-serif";
  ctx.textAlign = d.alignment;
  ctx.textBaseline = "middle";
  const textX =
    d.alignment === "left"
      ? b.x + b.width * 0.22 + leftShift
      : d.alignment === "right"
      ? b.x + b.width * 0.78
      : cx;
  const fit = (s, max) => Math.min(max, (b.width * 0.76) / Math.max(1, (s || "").length * 0.62));
  const rows = [
    [d.top, 0.27, fit(d.top, Math.max(10, b.height * 0.095))],
    [d.main, 0.52, fit(d.main, Math.max(14, b.height * 0.27))],
    [d.bottom, 0.77, fit(d.bottom, Math.max(9, b.height * 0.085))],
  ];
  rows.forEach(([str, ry, size]) => {
    if (!str) return;
    ctx.font = `${d.emboss ? "900" : "700"} ${size}px ${font}`;
    ctx.letterSpacing = `${d.spacing}px`;
    ctx.fillStyle = mainTextColor;
    ctx.shadowColor = d.emboss ? "rgba(255,255,255,0.65)" : "transparent";
    ctx.shadowBlur = d.emboss ? 2 : 0;
    ctx.shadowOffsetY = d.emboss ? -1.5 : 0;
    ctx.fillText(str.slice(0, 34), textX, b.y + b.height * ry, b.width * 0.74);
  });

  ctx.shadowColor = "transparent";
  if (d.border !== "None" && d.borderThickness > 0) {
    ctx.strokeStyle = d.borderColor;
    ctx.lineWidth = d.borderThickness;
    ctx.setLineDash(d.border === "Double line" ? [2, 2] : []);
    ctx.beginPath();
    ctx.roundRect(b.x + b.width * 0.065, b.y + b.height * 0.15, b.width * 0.87, b.height * 0.7, Math.max(4, cornerR * 0.7));
    ctx.stroke();
    ctx.setLineDash([]);
    if (d.border === "Double line") {
      ctx.beginPath();
      ctx.roundRect(b.x + b.width * 0.085, b.y + b.height * 0.18, b.width * 0.83, b.height * 0.64, Math.max(3, cornerR * 0.55));
      ctx.stroke();
    }
    if (d.border === "Decorative") {
      ctx.strokeStyle = d.borderColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(b.x + b.width * 0.18, b.y + b.height * 0.33);
      ctx.lineTo(b.x + b.width * 0.82, b.y + b.height * 0.33);
      ctx.moveTo(b.x + b.width * 0.18, b.y + b.height * 0.69);
      ctx.lineTo(b.x + b.width * 0.82, b.y + b.height * 0.69);
      ctx.stroke();
    }
  }

  if (d.holes) {
    plateHolePoints(b, d).forEach(([x, y]) => {
      ctx.beginPath();
      if (d.holeStyle === "Round") ctx.arc(x, y, Math.max(3, b.height * 0.025), 0, Math.PI * 2);
      else ctx.roundRect(x - b.width * 0.045, y - b.height * 0.026, b.width * 0.09, b.height * 0.052, 5);
      ctx.fillStyle = "#07101c";
      ctx.fill();
      if (d.grommets || d.boltCaps) {
        ctx.strokeStyle = d.boltCaps ? d.borderColor : "#c6cbd0";
        ctx.lineWidth = Math.max(2, b.height * 0.012);
        ctx.stroke();
      }
    });
  }
  ctx.restore();
}
