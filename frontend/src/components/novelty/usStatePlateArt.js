// Authentic state plate artwork preloader (NH Moose, NY Liberty, TX Flag & Shape, FL Oranges) + ready listeners
const STATE_ART_URLS = {
  nhMoose: "/novelty-templates/nh-moose-art.png",
  nyLiberty: "/novelty-templates/ny-liberty-art.png",
  txFlag: "/novelty-templates/tx-flag-art.png",
  txShape: "/novelty-templates/tx-shape-art.png",
  flOranges: "/novelty-templates/fl-oranges-art.png",
  gaPeach: "/novelty-templates/ga-peach-art.png",
  ilBg: "/novelty-templates/il-plate-bg.png",
  inBg: "/novelty-templates/in-plate-bg.png",
  iaBg: "/novelty-templates/ia-plate-bg.png",
  ksBg: "/novelty-templates/ks-plate-bg.png",
  kyBg: "/novelty-templates/ky-plate-bg.png",
  laBg: "/novelty-templates/la-plate-bg.png",
  meBg: "/novelty-templates/me-plate-bg.png",
  mdBg: "/novelty-templates/md-plate-bg.png",
  miBg: "/novelty-templates/mi-plate-bg.png",
  mnBg: "/novelty-templates/mn-plate-bg.png",
  msBg: "/novelty-templates/ms-plate-bg.png",
  moBg: "/novelty-templates/mo-plate-bg.png",
  mtBg: "/novelty-templates/mt-plate-bg.png",
  neBg: "/novelty-templates/ne-plate-bg.png",
  nvBg: "/novelty-templates/nv-plate-bg.png",
  njBg: "/novelty-templates/nj-plate-bg.png",
  ndBg: "/novelty-templates/nd-plate-bg.png",
  nmBg: "/novelty-templates/nm-plate-bg.png",
  ohBg: "/novelty-templates/oh-plate-bg.png",
  okBg: "/novelty-templates/ok-plate-bg.png",
  orBg: "/novelty-templates/or-plate-bg.png",
  paBg: "/novelty-templates/pa-plate-bg.png",
  riBg: "/novelty-templates/ri-plate-bg.png",
  scBg: "/novelty-templates/sc-plate-bg.png",
  sdBg: "/novelty-templates/sd-plate-bg.png",
  tnBg: "/novelty-templates/tn-plate-bg.png",
  utBg: "/novelty-templates/ut-plate-bg.png",
  vtBg: "/novelty-templates/vt-plate-bg.png",
  vaBg: "/novelty-templates/va-plate-bg.png",
  waBg: "/novelty-templates/wa-plate-bg.png",
  wvBg: "/novelty-templates/wv-plate-bg.png",
  wiBg: "/novelty-templates/wi-plate-bg.png",
  wyBg: "/novelty-templates/wy-plate-bg.png",
};
const stateArtImages = {};
const stateArtReadyListeners = new Set();

export function onStateArtReady(cb) {
  if (typeof cb !== "function") return () => {};
  stateArtReadyListeners.add(cb);
  return () => stateArtReadyListeners.delete(cb);
}

function notifyStateArtReady() {
  stateArtReadyListeners.forEach((fn) => {
    try { fn(); } catch {}
  });
}

function getStateArtImage(key) {
  if (typeof window === "undefined") return null;
  if (!stateArtImages[key] && STATE_ART_URLS[key]) {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img._loaded = false;
    img.onload = () => {
      img._loaded = true;
      notifyStateArtReady();
    };
    img.src = STATE_ART_URLS[key];
    stateArtImages[key] = img;
  }
  const entry = stateArtImages[key];
  return entry && entry._loaded && entry.naturalWidth > 0 ? entry : null;
}

function ensureNhMooseLoaded() {
  Object.keys(STATE_ART_URLS).forEach((k) => getStateArtImage(k));
}

if (typeof window !== "undefined") {
  ensureNhMooseLoaded();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => notifyStateArtReady()).catch(() => {});
  }
}

function drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha = 1) {
  ctx.save();
  // Subtle diagonal retroreflective metallic sheen across plate face
  const metalSheen = ctx.createLinearGradient(fx, fy, fx + fw * 0.85, fy + fh);
  metalSheen.addColorStop(0, "rgba(255, 255, 255, 0.22)");
  metalSheen.addColorStop(0.32, "rgba(255, 255, 255, 0.04)");
  metalSheen.addColorStop(0.6, "rgba(255, 255, 255, 0.12)");
  metalSheen.addColorStop(1, "rgba(15, 23, 42, 0.09)");
  ctx.fillStyle = metalSheen;
  ctx.globalAlpha = alpha * 0.75;
  ctx.fillRect(fx, fy, fw, fh);

  // Realistic 3D stamped outer channel + raised aluminum bead + inner drop shadow
  ctx.globalAlpha = alpha;
  const r = Math.min(fw, fh) * 0.056;
  ctx.strokeStyle = "rgba(100, 116, 139, 0.52)";
  ctx.lineWidth = Math.max(4.5, fh * 0.024);
  ctx.beginPath();
  ctx.roundRect(fx + fw * 0.011, fy + fh * 0.022, fw * 0.978, fh * 0.956, r);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = Math.max(2.2, fh * 0.01);
  ctx.beginPath();
  ctx.roundRect(fx + fw * 0.018, fy + fh * 0.035, fw * 0.964, fh * 0.93, Math.max(4, r * 0.82));
  ctx.stroke();

  ctx.strokeStyle = "rgba(71, 85, 105, 0.36)";
  ctx.lineWidth = Math.max(1.5, fh * 0.006);
  ctx.beginPath();
  ctx.roundRect(fx + fw * 0.025, fy + fh * 0.048, fw * 0.95, fh * 0.904, Math.max(3, r * 0.72));
  ctx.stroke();
  ctx.restore();
}

// Bespoke, high-detail, "what you see is what you get" Canvas 2D artwork for all
// 50 US States + Washington, D.C. Every state has its own authentic skyline, landmark,
// botanical/wildlife emblem, horizon gradient, and decorative trim — zero generic fallbacks.

function makeAngledGradient(ctx, x, y, w, h, angleDeg, stops) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const len = Math.hypot(w, h) / 2;
  const dx = Math.cos(rad) * len;
  const dy = Math.sin(rad) * len;
  const g = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
  stops.forEach(([pos, color]) => g.addColorStop(pos, color));
  return g;
}

function drawStar(ctx, cx, cy, outerR, innerR, points = 5, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / points;
    const sx = cx + Math.cos(a) * r;
    const sy = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
}

function drawPineTree(ctx, x, baseY, h, color, alpha = 1) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  const w = h * 0.44;
  for (let tier = 0; tier < 3; tier += 1) {
    const ty = baseY - h * (0.34 + tier * 0.25);
    const tw = w * (1 - tier * 0.22);
    const th = h * (0.42 - tier * 0.05);
    ctx.beginPath();
    ctx.moveTo(x, ty - th);
    ctx.lineTo(x + tw / 2, ty);
    ctx.lineTo(x - tw / 2, ty);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillRect(x - w * 0.08, baseY - h * 0.36, w * 0.16, h * 0.36);
  ctx.restore();
}

function drawPalmTree(ctx, bx, by, h, lean, color, alpha = 0.72) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  const topX = bx + lean;
  const topY = by - h;
  ctx.lineWidth = Math.max(3, h * 0.055);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.quadraticCurveTo(bx + lean * 0.4, by - h * 0.55, topX, topY);
  ctx.stroke();
  const fronds = [-2.5, -1.9, -1.25, -0.5, 0.2, 0.85, 1.45];
  fronds.forEach((ang, idx) => {
    const len = h * (idx % 2 === 0 ? 0.42 : 0.34);
    const ex = topX + Math.cos(ang) * len;
    const ey = topY + Math.sin(ang) * len + h * 0.11;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(
      topX + Math.cos(ang) * len * 0.55,
      topY + Math.sin(ang) * len * 0.45 - h * 0.05,
      ex,
      ey
    );
    ctx.quadraticCurveTo(
      topX + Math.cos(ang) * len * 0.5,
      topY + Math.sin(ang) * len * 0.55 + h * 0.04,
      topX,
      topY
    );
    ctx.fill();
  });
  ctx.restore();
}

function drawMountainRange(ctx, fx, fy, fw, fh, peaks, color, alpha, snowColor = null) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(fx, fy + fh);
  peaks.forEach(([rx, ry]) => ctx.lineTo(fx + fw * rx, fy + fh * ry));
  ctx.lineTo(fx + fw, fy + fh);
  ctx.closePath();
  ctx.fill();

  if (snowColor) {
    ctx.fillStyle = snowColor;
    ctx.globalAlpha = Math.min(0.9, alpha * 1.15);
    for (let i = 1; i < peaks.length - 1; i += 1) {
      const [px, py] = peaks[i];
      const [lx, ly] = peaks[i - 1];
      const [rx, ry] = peaks[i + 1];
      if (py < ly && py < ry) {
        const capDrop = Math.min(ly - py, ry - py) * 0.38;
        const leftX = px - (px - lx) * 0.36;
        const rightX = px + (rx - px) * 0.36;
        ctx.beginPath();
        ctx.moveTo(fx + fw * px, fy + fh * py);
        ctx.lineTo(fx + fw * rightX, fy + fh * (py + capDrop));
        ctx.lineTo(fx + fw * (px + (rightX - px) * 0.35), fy + fh * (py + capDrop * 0.72));
        ctx.lineTo(fx + fw * px, fy + fh * (py + capDrop * 1.1));
        ctx.lineTo(fx + fw * (px - (px - leftX) * 0.35), fy + fh * (py + capDrop * 0.74));
        ctx.lineTo(fx + fw * leftX, fy + fh * (py + capDrop));
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function drawWaveBand(ctx, fx, fy, fw, fh, yRatio, ampRatio, freq, phase, color, alpha) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(fx, fy + fh);
  ctx.lineTo(fx, fy + fh * yRatio);
  for (let i = 0; i <= 48; i += 1) {
    const t = i / 48;
    const wy = fy + fh * yRatio + Math.sin(t * Math.PI * freq + phase) * fh * ampRatio;
    ctx.lineTo(fx + fw * t, wy);
  }
  ctx.lineTo(fx + fw, fy + fh);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSuspensionBridge(ctx, fx, fy, fw, fh, color, alpha, opts = {}) {
  const deckY = fy + fh * (opts.deckY ?? 0.78);
  const t1x = fx + fw * (opts.t1 ?? 0.27);
  const t2x = fx + fw * (opts.t2 ?? 0.73);
  const towerTop = fy + fh * (opts.towerTop ?? 0.32);
  const tw = fw * 0.022;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;

  // Towers + crossbars
  [t1x, t2x].forEach((tx) => {
    ctx.fillRect(tx - tw / 2, towerTop, tw * 0.34, deckY - towerTop + fh * 0.14);
    ctx.fillRect(tx + tw * 0.16, towerTop, tw * 0.34, deckY - towerTop + fh * 0.14);
    for (let k = 0; k < 3; k += 1) {
      const cy = towerTop + (deckY - towerTop) * (0.14 + k * 0.27);
      ctx.fillRect(tx - tw / 2, cy, tw, fh * 0.02);
    }
  });

  // Main catenary cables
  ctx.lineWidth = Math.max(2.2, fh * 0.011);
  ctx.beginPath();
  ctx.moveTo(fx, deckY);
  ctx.quadraticCurveTo(t1x - fw * 0.1, deckY - fh * 0.05, t1x, towerTop + fh * 0.03);
  ctx.quadraticCurveTo((t1x + t2x) / 2, deckY + fh * 0.02, t2x, towerTop + fh * 0.03);
  ctx.quadraticCurveTo(t2x + fw * 0.1, deckY - fh * 0.05, fx + fw, deckY);
  ctx.stroke();

  // Vertical suspender cables
  ctx.lineWidth = Math.max(1, fh * 0.004);
  for (let i = 1; i <= 18; i += 1) {
    const t = i / 19;
    const sx = t1x + (t2x - t1x) * t;
    const u = 1 - t;
    const cy = u * u * (towerTop + fh * 0.03) + 2 * u * t * (deckY + fh * 0.02) + t * t * (towerTop + fh * 0.03);
    ctx.beginPath();
    ctx.moveTo(sx, cy);
    ctx.lineTo(sx, deckY);
    ctx.stroke();
  }

  // Road deck
  ctx.lineWidth = Math.max(3, fh * 0.016);
  ctx.beginPath();
  ctx.moveTo(fx, deckY);
  ctx.lineTo(fx + fw, deckY);
  ctx.stroke();
  ctx.restore();
}

function drawLighthouse(ctx, x, baseY, h, bodyColor, stripeColor, beamColor, alpha = 0.8) {
  ctx.save();
  // Sweeping light beams
  const lampY = baseY - h * 0.84;
  const gL = ctx.createLinearGradient(x, lampY, x - h * 1.9, lampY - h * 0.25);
  gL.addColorStop(0, beamColor);
  gL.addColorStop(1, "transparent");
  ctx.fillStyle = gL;
  ctx.globalAlpha = alpha * 0.42;
  ctx.beginPath();
  ctx.moveTo(x, lampY);
  ctx.lineTo(x - h * 1.9, lampY - h * 0.36);
  ctx.lineTo(x - h * 1.9, lampY + h * 0.14);
  ctx.closePath();
  ctx.fill();

  const gR = ctx.createLinearGradient(x, lampY, x + h * 1.9, lampY - h * 0.25);
  gR.addColorStop(0, beamColor);
  gR.addColorStop(1, "transparent");
  ctx.fillStyle = gR;
  ctx.beginPath();
  ctx.moveTo(x, lampY);
  ctx.lineTo(x + h * 1.9, lampY - h * 0.36);
  ctx.lineTo(x + h * 1.9, lampY + h * 0.14);
  ctx.closePath();
  ctx.fill();

  // Tapered tower
  ctx.globalAlpha = alpha;
  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.moveTo(x - h * 0.14, baseY);
  ctx.lineTo(x - h * 0.08, baseY - h * 0.78);
  ctx.lineTo(x + h * 0.08, baseY - h * 0.78);
  ctx.lineTo(x + h * 0.14, baseY);
  ctx.closePath();
  ctx.fill();

  // Signature stripes
  ctx.fillStyle = stripeColor;
  ctx.fillRect(x - h * 0.115, baseY - h * 0.48, h * 0.23, h * 0.15);
  ctx.fillRect(x - h * 0.095, baseY - h * 0.72, h * 0.19, h * 0.1);

  // Lantern room & cap
  ctx.fillStyle = beamColor;
  ctx.fillRect(x - h * 0.075, baseY - h * 0.9, h * 0.15, h * 0.11);
  ctx.fillStyle = stripeColor;
  ctx.beginPath();
  ctx.moveTo(x - h * 0.1, baseY - h * 0.9);
  ctx.lineTo(x, baseY - h);
  ctx.lineTo(x + h * 0.1, baseY - h * 0.9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSunburst(ctx, cx, cy, r, color, alpha, rays = 14) {
  ctx.save();
  const g = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
  g.addColorStop(0, color);
  g.addColorStop(0.55, color);
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.globalAlpha = alpha * 0.35;
  for (let i = 0; i < rays; i += 1) {
    const a1 = (i / rays) * Math.PI * 2;
    const a2 = a1 + (Math.PI / rays) * 0.52;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a1) * r * 1.45, cy + Math.sin(a1) * r * 1.45);
    ctx.lineTo(cx + Math.cos(a2) * r * 1.45, cy + Math.sin(a2) * r * 1.45);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawBlossom(ctx, cx, cy, r, petalColor, centerColor, petals = 6, alpha = 0.55) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;
  for (let i = 0; i < petals; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petals);
    ctx.fillStyle = petalColor;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.56, r * 0.34, r * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSkyline(ctx, fx, fy, fw, fh, buildings, color, alpha) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  buildings.forEach(([rx, rw, rh, spire]) => {
    const bx = fx + fw * rx;
    const bw = fw * rw;
    const bh = fh * rh;
    const by = fy + fh - bh;
    ctx.fillRect(bx, by, bw, bh);
    if (spire) {
      ctx.beginPath();
      ctx.moveTo(bx + bw * 0.5, by - fh * spire);
      ctx.lineTo(bx + bw * 0.68, by);
      ctx.lineTo(bx + bw * 0.32, by);
      ctx.closePath();
      ctx.fill();
    }
  });
  ctx.restore();
}

function drawCactus(ctx, x, baseY, h, color, alpha = 0.72) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalAlpha = alpha;
  const w = Math.max(4, h * 0.14);
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.lineTo(x, baseY - h);
  ctx.stroke();

  ctx.lineWidth = w * 0.78;
  ctx.beginPath();
  ctx.moveTo(x, baseY - h * 0.45);
  ctx.lineTo(x - h * 0.24, baseY - h * 0.45);
  ctx.lineTo(x - h * 0.24, baseY - h * 0.74);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, baseY - h * 0.58);
  ctx.lineTo(x + h * 0.22, baseY - h * 0.58);
  ctx.lineTo(x + h * 0.22, baseY - h * 0.84);
  ctx.stroke();
  ctx.restore();
}

function drawBarn(ctx, x, baseY, w, h, color, alpha = 0.65) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  // Gambrel barn
  ctx.beginPath();
  ctx.moveTo(x - w * 0.5, baseY);
  ctx.lineTo(x - w * 0.5, baseY - h * 0.56);
  ctx.lineTo(x - w * 0.34, baseY - h * 0.84);
  ctx.lineTo(x, baseY - h);
  ctx.lineTo(x + w * 0.34, baseY - h * 0.84);
  ctx.lineTo(x + w * 0.5, baseY - h * 0.56);
  ctx.lineTo(x + w * 0.5, baseY);
  ctx.closePath();
  ctx.fill();
  // Silo
  ctx.fillRect(x + w * 0.54, baseY - h * 0.92, w * 0.22, h * 0.92);
  ctx.beginPath();
  ctx.arc(x + w * 0.65, baseY - h * 0.92, w * 0.11, Math.PI, 0);
  ctx.fill();
  ctx.restore();
}

function drawSubtleCenterReadabilityVeil(ctx, fx, fy, fw, fh, baseColor, opacity = 0.22) {
  ctx.save();
  const g = ctx.createRadialGradient(
    fx + fw * 0.5,
    fy + fh * 0.52,
    fh * 0.08,
    fx + fw * 0.5,
    fy + fh * 0.52,
    fw * 0.44
  );
  g.addColorStop(0, baseColor);
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.globalAlpha = opacity;
  ctx.fillRect(fx, fy, fw, fh);
  ctx.restore();
}

function drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, barColor, alpha = 0.85, style = "line") {
  ctx.save();
  ctx.globalAlpha = alpha;
  if (style === "band") {
    ctx.fillStyle = barColor;
    ctx.fillRect(fx, fy, fw, fh * 0.035);
    ctx.fillRect(fx, fy + fh * 0.965, fw, fh * 0.035);
  } else if (style === "double") {
    ctx.strokeStyle = barColor;
    ctx.lineWidth = Math.max(2, fh * 0.009);
    ctx.strokeRect(fx + fw * 0.018, fy + fh * 0.032, fw * 0.964, fh * 0.936);
    ctx.lineWidth = Math.max(1, fh * 0.004);
    ctx.strokeRect(fx + fw * 0.028, fy + fh * 0.052, fw * 0.944, fh * 0.896);
  } else {
    ctx.fillStyle = barColor;
    ctx.fillRect(fx + fw * 0.06, fy + fh * 0.215, fw * 0.88, Math.max(2, fh * 0.008));
    ctx.fillRect(fx + fw * 0.06, fy + fh * 0.795, fw * 0.88, Math.max(2, fh * 0.008));
  }
  ctx.restore();
}

function drawCornerRegistrationTab(ctx, fx, fy, fw, fh, color, alpha = 0.24) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, fh * 0.005);
  ctx.beginPath();
  ctx.roundRect(fx + fw * 0.855, fy + fh * 0.055, fw * 0.11, fh * 0.115, 4);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha * 0.45;
  ctx.fillRect(fx + fw * 0.865, fy + fh * 0.075, fw * 0.09, fh * 0.028);
  ctx.restore();
}

export function getAuthenticStateDecalBoxes(fx, fy, fw, fh, code) {
  if (code === "KS") {
    return {
      regCounty: { x: fx + fw * 0.036, y: fy + fh * 0.058, w: fw * 0.126, h: fh * 0.252 },
    };
  }
  if (code === "KY") {
    return {
      regCounty: { x: fx + fw * 0.34, y: fy + fh * 0.185, w: fw * 0.3, h: fh * 0.092 },
    };
  }
  if (code === "WY") {
    return {
      regCounty: { x: fx + fw * 0.035, y: fy + fh * 0.25, w: fw * 0.115, h: fh * 0.49 },
    };
  }
  return null;
}

export function drawDetailedUsStateBackground(ctx, fx, fy, fw, fh, d, st) {
  const code = st?.code || d.usStateCode || "NH";
  const c1 = d.bgColor1 || st.bgTop;
  const c2 = d.bgColor2 || st.bgBottom;
  const accent = d.bgAccentColor || st.accent || st.bar;
  const bar = st.bar || accent;
  const alpha = Math.max(0.15, Math.min(1, d.bgOpacity ?? 0.9));
  const scale = Math.max(0.55, Math.min(1.85, d.bgScale ?? 1));
  const angle = d.bgAngle ?? 180;

  ctx.save();
  // Base editable gradient sky/enamel
  ctx.fillStyle = makeAngledGradient(ctx, fx, fy, fw, fh, angle, [
    [0, c1],
    [0.58, c2],
    [1, c2],
  ]);
  ctx.fillRect(fx, fy, fw, fh);

  if (d.bgFlip) {
    ctx.translate(fx + fw / 2, fy + fh / 2);
    ctx.scale(-1, 1);
    ctx.translate(-(fx + fw / 2), -(fy + fh / 2));
  }

  switch (code) {
    case "AL": {
      // Alabama — Exact photo template: realistic brushed silver-white aluminum, softly faded waving US Flag
      // watermark across the plate, top-right crimson "HEART OF DIXIE" heart badge, bottom-left red FEB & bottom-right red year decals!
      const alBase = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      alBase.addColorStop(0, c1);
      alBase.addColorStop(0.5, "#eceff3");
      alBase.addColorStop(1, c2);
      ctx.fillStyle = alBase;
      ctx.fillRect(fx, fy, fw, fh);

      // Subtle vertical/horizontal brushed aluminum micro-lines
      ctx.save();
      ctx.strokeStyle = "rgba(100, 116, 139, 0.07)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 42; i += 1) {
        const lx = fx + (i / 42) * fw;
        ctx.beginPath();
        ctx.moveTo(lx, fy);
        ctx.lineTo(lx, fy + fh);
        ctx.stroke();
      }
      ctx.restore();

      // Softly muted waving American Flag graphic sweeping behind plate text
      ctx.save();
      ctx.globalAlpha = alpha * 0.34;
      const stripeCount = 13;
      const stripeH = (fh * 0.86) / stripeCount;
      for (let s = 0; s < stripeCount; s += 1) {
        if (s % 2 !== 0) continue;
        const y0 = fy + fh * 0.08 + s * stripeH;
        ctx.fillStyle = "#b91c1c";
        ctx.beginPath();
        for (let i = 0; i <= 36; i += 1) {
          const t = i / 36;
          const x = fx + fw * (0.03 + t * 0.92);
          const wave = Math.sin(t * Math.PI * 2.1 - 0.3) * fh * 0.075 + t * fh * 0.09;
          if (i === 0) ctx.moveTo(x, y0 + wave);
          else ctx.lineTo(x, y0 + wave);
        }
        for (let i = 36; i >= 0; i -= 1) {
          const t = i / 36;
          const x = fx + fw * (0.03 + t * 0.92);
          const wave = Math.sin(t * Math.PI * 2.1 - 0.3) * fh * 0.075 + t * fh * 0.09;
          ctx.lineTo(x, y0 + stripeH * 0.92 + wave);
        }
        ctx.closePath();
        ctx.fill();
      }

      // Waving blue star canton sweeping diagonally down on left flank
      ctx.fillStyle = "#1e40af";
      ctx.globalAlpha = alpha * 0.42;
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.03, fy + fh * 0.07);
      ctx.quadraticCurveTo(fx + fw * 0.16, fy + fh * 0.06, fx + fw * 0.28, fy + fh * 0.44);
      ctx.lineTo(fx + fw * 0.34, fy + fh * 0.72);
      ctx.quadraticCurveTo(fx + fw * 0.2, fy + fh * 0.56, fx + fw * 0.03, fy + fh * 0.54);
      ctx.closePath();
      ctx.fill();

      // White stars inside the flag canton
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.65;
      const flagStars = [
        [0.06, 0.12], [0.11, 0.16], [0.16, 0.22],
        [0.07, 0.24], [0.13, 0.28], [0.19, 0.35],
        [0.08, 0.36], [0.14, 0.42], [0.21, 0.48],
        [0.09, 0.47], [0.16, 0.52], [0.24, 0.58],
      ];
      flagStars.forEach(([rx, ry]) => {
        drawStar(ctx, fx + fw * rx, fy + fh * ry, fh * 0.028 * scale, fh * 0.012 * scale, 5);
        ctx.fill();
      });
      ctx.restore();

      // Top-right iconic crimson "HEART OF DIXIE" heart badge
      ctx.save();
      const hx = fx + fw * 0.858;
      const hy = fy + fh * 0.145;
      const hs = fh * 0.095 * scale;
      ctx.fillStyle = "#be313b";
      ctx.globalAlpha = Math.min(1, alpha * 0.94);
      ctx.beginPath();
      ctx.moveTo(hx, hy + hs * 0.95);
      ctx.bezierCurveTo(hx - hs * 1.4, hy + hs * 0.12, hx - hs * 1.15, hy - hs * 0.95, hx, hy - hs * 0.32);
      ctx.bezierCurveTo(hx + hs * 1.15, hy - hs * 0.95, hx + hs * 1.4, hy + hs * 0.12, hx, hy + hs * 0.95);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(hs * 0.32)}px "Inter", Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("HEART", hx, hy - hs * 0.22);
      ctx.fillText("OF", hx, hy + hs * 0.08);
      ctx.fillText("DIXIE", hx, hy + hs * 0.38);
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.92);
      break;
    }

    case "AK": {
      // Alaska — Exact The Last Frontier photo template: rich golden-amber reflective aluminum,
      // center waving navy Alaska Flag on flagpole with Big Dipper + North Star, top-left blue OCT & top-right white year decals!
      const akGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      akGrad.addColorStop(0, c1);
      akGrad.addColorStop(0.55, "#e6b43c");
      akGrad.addColorStop(1, c2);
      ctx.fillStyle = akGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Subtle embossed corner sticker well ridges (just like real Alaska stamped plates)
      ctx.save();
      ctx.strokeStyle = "rgba(120, 53, 15, 0.22)";
      ctx.lineWidth = Math.max(2, fh * 0.008);
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.015, fy + fh * 0.22);
      ctx.lineTo(fx + fw * 0.165, fy + fh * 0.22);
      ctx.lineTo(fx + fw * 0.165, fy + fh * 0.02);
      ctx.moveTo(fx + fw * 0.835, fy + fh * 0.02);
      ctx.lineTo(fx + fw * 0.835, fy + fh * 0.215);
      ctx.lineTo(fx + fw * 0.985, fy + fh * 0.215);
      ctx.stroke();
      ctx.restore();

      // Iconic center waving Alaska state flag on flagpole with curled halyard rope & 8 golden stars!
      ctx.save();
      const poleX = fx + fw * 0.458;
      const poleTop = fy + fh * 0.365;
      const poleBot = fy + fh * 0.655;
      const flagW = fw * 0.118 * scale;
      const flagH = fh * 0.215 * scale;

      // Flagpole + finial ball + looped halyard rope
      ctx.strokeStyle = "#0b1d4a";
      ctx.fillStyle = "#0b1d4a";
      ctx.lineWidth = Math.max(2.5, fw * 0.0055);
      ctx.beginPath();
      ctx.moveTo(poleX, poleTop);
      ctx.lineTo(poleX, poleBot);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(poleX, poleTop, Math.max(3, fw * 0.007), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = Math.max(1.8, fw * 0.0035);
      ctx.beginPath();
      ctx.moveTo(poleX, poleTop + flagH * 0.06);
      ctx.bezierCurveTo(poleX - fw * 0.022, poleTop + flagH * 0.25, poleX - fw * 0.024, poleTop + flagH * 0.56, poleX, poleTop + flagH * 0.68);
      ctx.stroke();

      // Waving navy Alaska flag silhouette
      ctx.beginPath();
      ctx.moveTo(poleX + fw * 0.004, poleTop + flagH * 0.05);
      ctx.bezierCurveTo(poleX + flagW * 0.42, poleTop - flagH * 0.08, poleX + flagW * 0.72, poleTop + flagH * 0.34, poleX + flagW, poleTop + flagH * 0.36);
      ctx.quadraticCurveTo(poleX + flagW * 0.9, poleTop + flagH * 0.72, poleX + flagW * 0.96, poleTop + flagH * 1.16);
      ctx.bezierCurveTo(poleX + flagW * 0.65, poleTop + flagH * 0.95, poleX + flagW * 0.35, poleTop + flagH * 0.85, poleX + fw * 0.004, poleTop + flagH * 0.94);
      ctx.closePath();
      ctx.fill();

      // Golden Big Dipper + North Star inside the waving Alaska flag
      ctx.fillStyle = "#facc15";
      const akStars = [
        [0.18, 0.42, 0.014], [0.29, 0.48, 0.014], [0.39, 0.56, 0.014],
        [0.5, 0.66, 0.014], [0.52, 0.82, 0.014], [0.68, 0.84, 0.014],
        [0.71, 0.66, 0.014], [0.8, 0.44, 0.022], // North Star
      ];
      akStars.forEach(([sx, sy, sr]) => {
        drawStar(ctx, poleX + flagW * sx, poleTop + flagH * sy, fh * sr * scale, fh * sr * 0.45 * scale, 5);
        ctx.fill();
      });
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.82);
      break;
    }

    case "AZ": {
      // Arizona — Exact Grand Canyon State photo template: turquoise-to-mist-to-amber sunset sky,
      // plum mountain ridge, pale setting sun, tall left saguaro cactus, FLT yellow tag & black PERM/year sticker!
      const azSky = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      azSky.addColorStop(0, c1);
      azSky.addColorStop(0.26, "#b8d5da");
      azSky.addColorStop(0.54, c2);
      azSky.addColorStop(0.78, "#f7c46a");
      azSky.addColorStop(0.95, "#e08c28");
      ctx.fillStyle = azSky;
      ctx.fillRect(fx, fy, fw, fh);

      // Soft pale glowing setting sun peeking behind the mountain saddle
      ctx.save();
      ctx.fillStyle = "#eef2f6";
      ctx.globalAlpha = Math.min(1, alpha * 0.92);
      ctx.beginPath();
      ctx.arc(fx + fw * 0.41, fy + fh * 0.855, fh * 0.095 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Deep plum/eggplant rugged Grand Canyon mountain ridge across the bottom
      ctx.save();
      ctx.fillStyle = "#48142f";
      ctx.globalAlpha = Math.min(1, alpha * 0.96);
      ctx.beginPath();
      ctx.moveTo(fx, fy + fh);
      ctx.lineTo(fx, fy + fh * 0.92);
      ctx.lineTo(fx + fw * 0.06, fy + fh * 0.87);
      ctx.lineTo(fx + fw * 0.14, fy + fh * 0.77);
      ctx.lineTo(fx + fw * 0.17, fy + fh * 0.75);
      ctx.lineTo(fx + fw * 0.21, fy + fh * 0.79);
      ctx.lineTo(fx + fw * 0.24, fy + fh * 0.74);
      ctx.lineTo(fx + fw * 0.29, fy + fh * 0.79);
      ctx.lineTo(fx + fw * 0.34, fy + fh * 0.77);
      ctx.lineTo(fx + fw * 0.41, fy + fh * 0.86);
      ctx.lineTo(fx + fw * 0.52, fy + fh * 0.88);
      ctx.lineTo(fx + fw * 0.68, fy + fh * 0.905);
      ctx.lineTo(fx + fw * 0.86, fy + fh * 0.915);
      ctx.lineTo(fx + fw, fy + fh * 0.925);
      ctx.lineTo(fx + fw, fy + fh);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Iconic dark plum Saguaro cacti (tall prominent left saguaro + tiny mid & far-right saguaros)
      drawCactus(ctx, fx + fw * 0.082, fy + fh * 0.99, fh * 0.56 * scale, "#48142f", Math.min(1, alpha * 0.96));
      drawCactus(ctx, fx + fw * 0.486, fy + fh * 0.89, fh * 0.14 * scale, "#48142f", Math.min(1, alpha * 0.92));
      drawCactus(ctx, fx + fw * 0.434, fy + fh * 0.87, fh * 0.075 * scale, "#48142f", Math.min(1, alpha * 0.9));
      drawCactus(ctx, fx + fw * 0.506, fy + fh * 0.89, fh * 0.065 * scale, "#48142f", Math.min(1, alpha * 0.9));
      drawCactus(ctx, fx + fw * 0.978, fy + fh * 0.94, fh * 0.16 * scale, "#48142f", Math.min(1, alpha * 0.92));

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.72);
      break;
    }

    case "AR": {
      // Arkansas — Exact The Natural State photo template: sky-blue top fading smoothly to pearlescent metallic silver,
      // detailed engraved silver faceted diamond watermark centered, top-left white month "6" & top-right red year decals!
      const arGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      arGrad.addColorStop(0, c1);
      arGrad.addColorStop(0.28, "#a6d1e6");
      arGrad.addColorStop(0.5, c2);
      arGrad.addColorStop(1, "#cfd6dc");
      ctx.fillStyle = arGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Detailed realistic engraved silver-grey faceted diamond watermark in exact center
      ctx.save();
      const cx = fx + fw * 0.5;
      const cy = fy + fh * 0.54;
      const dw = fw * 0.3 * scale;
      const dh = fh * 0.4 * scale;
      const topY = cy - dh * 0.48;
      const girdleY = cy - dh * 0.16;
      const botY = cy + dh * 0.52;

      // Soft translucent metallic facet fills
      const dg = ctx.createLinearGradient(cx - dw * 0.5, topY, cx + dw * 0.5, botY);
      dg.addColorStop(0, "rgba(148, 163, 184, 0.34)");
      dg.addColorStop(0.5, "rgba(255, 255, 255, 0.42)");
      dg.addColorStop(1, "rgba(100, 116, 139, 0.36)");
      ctx.fillStyle = dg;
      ctx.globalAlpha = alpha * 0.85;
      ctx.beginPath();
      ctx.moveTo(cx - dw * 0.34, topY);
      ctx.lineTo(cx + dw * 0.34, topY);
      ctx.lineTo(cx + dw * 0.52, girdleY);
      ctx.lineTo(cx, botY);
      ctx.lineTo(cx - dw * 0.52, girdleY);
      ctx.closePath();
      ctx.fill();

      // Crisp geometric diamond crown & pavilion facet lines
      ctx.strokeStyle = "rgba(100, 116, 139, 0.52)";
      ctx.lineWidth = Math.max(1.2, fh * 0.0045);
      ctx.stroke();
      ctx.beginPath();
      // Girdle & table
      ctx.moveTo(cx - dw * 0.52, girdleY);
      ctx.lineTo(cx + dw * 0.52, girdleY);
      ctx.moveTo(cx - dw * 0.24, topY);
      ctx.lineTo(cx - dw * 0.32, girdleY);
      ctx.lineTo(cx, botY);
      ctx.moveTo(cx + dw * 0.24, topY);
      ctx.lineTo(cx + dw * 0.32, girdleY);
      ctx.lineTo(cx, botY);
      // Inner crown & pavilion star facets
      ctx.moveTo(cx - dw * 0.14, topY);
      ctx.lineTo(cx - dw * 0.12, girdleY);
      ctx.lineTo(cx, botY);
      ctx.moveTo(cx + dw * 0.14, topY);
      ctx.lineTo(cx + dw * 0.12, girdleY);
      ctx.lineTo(cx, botY);
      ctx.moveTo(cx - dw * 0.34, topY);
      ctx.lineTo(cx - dw * 0.12, girdleY);
      ctx.moveTo(cx + dw * 0.34, topY);
      ctx.lineTo(cx + dw * 0.12, girdleY);
      ctx.moveTo(cx, topY);
      ctx.lineTo(cx - dw * 0.12, girdleY);
      ctx.moveTo(cx, topY);
      ctx.lineTo(cx + dw * 0.12, girdleY);
      ctx.stroke();
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.94);
      break;
    }

    case "CA": {
      // California — Authentic pearlescent stamped aluminum + MAR navy month decal + teal 2026 registration decal
      const caGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      caGrad.addColorStop(0, c1);
      caGrad.addColorStop(0.5, "#f7f8fa");
      caGrad.addColorStop(1, c2);
      ctx.fillStyle = caGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Subtle reflective pearlescent micro-grain
      ctx.save();
      ctx.fillStyle = "rgba(148, 163, 184, 0.08)";
      for (let i = 0; i < 60; i += 1) {
        const gx = fx + ((i * 73) % 98) * 0.01 * fw;
        const gy = fy + ((i * 41) % 96) * 0.01 * fh;
        ctx.fillRect(gx, gy, 2, 2);
      }
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.95);
      break;
    }

    case "CO": {
      // Colorado — Exact photo template: crisp white reflective base, deep forest-green Rocky Mountain sky top band,
      // jagged white peaks with painterly cool-grey alpine crag shading, bottom-left blue month & bottom-right yellow year decals!
      const coBase = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      coBase.addColorStop(0, c2);
      coBase.addColorStop(1, "#e6eaee");
      ctx.fillStyle = coBase;
      ctx.fillRect(fx, fy, fw, fh);

      // Iconic deep forest-green sky above the jagged snow-white Rocky Mountains
      const ridgePts = [
        [0.015, 0.28], [0.06, 0.22], [0.11, 0.19], [0.17, 0.23],
        [0.24, 0.18], [0.28, 0.12], [0.33, 0.14], [0.38, 0.19],
        [0.42, 0.24], [0.48, 0.21], [0.53, 0.24], [0.59, 0.16],
        [0.66, 0.11], [0.71, 0.16], [0.77, 0.18], [0.81, 0.22],
        [0.85, 0.16], [0.91, 0.18], [0.96, 0.24], [0.985, 0.28],
      ];
      ctx.save();
      ctx.fillStyle = c1;
      ctx.globalAlpha = Math.min(1, alpha * 0.98);
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + fw, fy);
      ctx.lineTo(fx + fw, fy + fh * 0.28);
      for (let i = ridgePts.length - 1; i >= 0; i -= 1) {
        ctx.lineTo(fx + fw * ridgePts[i][0], fy + fh * ridgePts[i][1]);
      }
      ctx.closePath();
      ctx.fill();

      // Deep evergreen perimeter border matching real Colorado plate
      const br = Math.min(fw, fh) * 0.062;
      ctx.strokeStyle = c1;
      ctx.lineWidth = Math.max(5, fh * 0.024);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.012, fy + fh * 0.022, fw * 0.976, fh * 0.956, br);
      ctx.stroke();

      // Crisp cool-grey rocky mountain crag shading cascading down the white snow peaks
      ctx.fillStyle = "#9aa3ac";
      ctx.globalAlpha = alpha * 0.55;
      const crags = [
        [[0.07, 0.25], [0.11, 0.23], [0.15, 0.34], [0.1, 0.31], [0.05, 0.42]],
        [[0.22, 0.24], [0.27, 0.17], [0.34, 0.33], [0.28, 0.28], [0.23, 0.42], [0.19, 0.32]],
        [[0.41, 0.27], [0.47, 0.24], [0.53, 0.38], [0.46, 0.34], [0.4, 0.44]],
        [[0.58, 0.24], [0.66, 0.15], [0.73, 0.3], [0.68, 0.26], [0.64, 0.42], [0.58, 0.33]],
        [[0.82, 0.24], [0.87, 0.19], [0.94, 0.33], [0.88, 0.29], [0.84, 0.42]],
      ];
      crags.forEach((poly) => {
        ctx.beginPath();
        poly.forEach(([rx, ry], idx) => {
          if (idx === 0) ctx.moveTo(fx + fw * rx, fy + fh * ry);
          else ctx.lineTo(fx + fw * rx, fy + fh * ry);
        });
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.55);
      break;
    }

    case "CT": {
      // Connecticut — Exact Constitution State photo template: serene sky-blue to pearlescent-cream vertical fade,
      // crisp deep navy rounded outer border, iconic top-left Connecticut state silhouette, optional editable date decal!
      const ctGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      ctGrad.addColorStop(0, c1);
      ctGrad.addColorStop(0.32, "#7ec1e6");
      ctGrad.addColorStop(0.68, "#e6f1f5");
      ctGrad.addColorStop(1, c2);
      ctx.fillStyle = ctGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Authentic Connecticut dark navy outer rounded border
      ctx.save();
      const br = Math.min(fw, fh) * 0.06;
      ctx.strokeStyle = d.borderColor || "#182d6b";
      ctx.lineWidth = Math.max(4.5, fh * 0.022);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.015, fy + fh * 0.028, fw * 0.97, fh * 0.944, br);
      ctx.stroke();
      ctx.restore();

      // Iconic top-left Connecticut state silhouette (rectangle with classic southwest panhandle!)
      ctx.save();
      ctx.fillStyle = accent || "#182d6b";
      ctx.globalAlpha = Math.min(1, alpha * 0.96);
      const sx = fx + fw * 0.066;
      const sy = fy + fh * 0.095;
      const sw = fw * 0.098 * scale;
      const sh = fh * 0.145 * scale;
      ctx.beginPath();
      ctx.moveTo(sx + sw * 0.14, sy);
      ctx.lineTo(sx + sw * 0.98, sy + sh * 0.02);
      ctx.lineTo(sx + sw * 0.95, sy + sh * 0.7);
      ctx.lineTo(sx + sw * 0.72, sy + sh * 0.76);
      ctx.lineTo(sx + sw * 0.36, sy + sh * 0.85);
      ctx.lineTo(sx + sw * 0.1, sy + sh * 1.04); // signature SW panhandle tip
      ctx.lineTo(sx, sy + sh * 0.92);
      ctx.lineTo(sx + sw * 0.08, sy + sh * 0.74);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.65);
      break;
    }

    case "DE": {
      // Delaware — Exact The First State photo template: deep colonial navy blue enamel,
      // bold butter-gold rounded perimeter border, embossed inner navy channel, and embossed butter-gold
      // Delaware state silhouette centered between EST & 1787 (NO top-right "Classic" text!)
      const deGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      deGrad.addColorStop(0, c1);
      deGrad.addColorStop(1, c2);
      ctx.fillStyle = deGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Bold butter-gold outer perimeter border
      ctx.save();
      const br = Math.min(fw, fh) * 0.068;
      ctx.strokeStyle = accent || "#f8ee98";
      ctx.lineWidth = Math.max(6, fh * 0.032);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.018, fy + fh * 0.032, fw * 0.964, fh * 0.936, br);
      ctx.stroke();

      // Recessed inner navy stamped channel highlight/shadow
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = Math.max(2, fh * 0.01);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.034, fy + fh * 0.064, fw * 0.932, fh * 0.872, Math.max(6, br * 0.72));
      ctx.stroke();
      ctx.strokeStyle = "rgba(0, 0, 0, 0.38)";
      ctx.lineWidth = Math.max(2, fh * 0.01);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.038, fy + fh * 0.072, fw * 0.924, fh * 0.856, Math.max(6, br * 0.68));
      ctx.stroke();

      // Authentic embossed butter-gold Delaware state silhouette centered between EST & 1787
      const dx = fx + fw * 0.422;
      const dy = fy + fh * 0.36;
      const dw = fw * 0.072 * scale;
      const dh = fh * 0.305 * scale;
      const drawDeShape = (ox, oy) => {
        ctx.beginPath();
        ctx.moveTo(dx + ox + dw * 0.08, dy + oy + dh * 0.08);
        ctx.quadraticCurveTo(dx + ox + dw * 0.34, dy + oy - dh * 0.04, dx + ox + dw * 0.64, dy + oy + dh * 0.03);
        ctx.quadraticCurveTo(dx + ox + dw * 0.42, dy + oy + dh * 0.18, dx + ox + dw * 0.42, dy + oy + dh * 0.34);
        ctx.quadraticCurveTo(dx + ox + dw * 0.64, dy + oy + dh * 0.56, dx + ox + dw * 0.78, dy + oy + dh * 0.75);
        ctx.lineTo(dx + ox + dw * 0.96, dy + oy + dh * 0.76);
        ctx.lineTo(dx + ox + dw * 0.92, dy + oy + dh * 1.0);
        ctx.lineTo(dx + ox + dw * 0.12, dy + oy + dh * 1.0);
        ctx.lineTo(dx + ox + dw * 0.06, dy + oy + dh * 0.14);
        ctx.closePath();
      };
      // Stamped emboss drop shadow behind Delaware state silhouette
      ctx.fillStyle = "rgba(0, 12, 32, 0.58)";
      drawDeShape(-fw * 0.005, -fh * 0.008);
      ctx.fill();
      ctx.fillStyle = "rgba(120, 160, 210, 0.35)";
      drawDeShape(-fw * 0.003, -fh * 0.006);
      ctx.fill();
      ctx.fillStyle = accent || "#f8ee98";
      drawDeShape(0, 0);
      ctx.fill();
      ctx.restore();
      break;
    }

    case "DC": {
      // Washington, D.C. — Exact photo template: clean reflective silver-white aluminum, twin crimson horizontal
      // divider lines, iconic center DC Flag (3 red stars over 2 red bars), and editable corner registration boxes!
      const dcBase = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      dcBase.addColorStop(0, c1);
      dcBase.addColorStop(0.55, "#f3f5f7");
      dcBase.addColorStop(1, c2);
      ctx.fillStyle = dcBase;
      ctx.fillRect(fx, fy, fw, fh);

      // Bold crimson horizontal top & bottom divider bars
      ctx.save();
      ctx.fillStyle = accent || "#cc2229";
      ctx.globalAlpha = Math.min(1, alpha * 0.96);
      ctx.fillRect(fx + fw * 0.032, fy + fh * 0.215, fw * 0.936, Math.max(4, fh * 0.016));
      ctx.fillRect(fx + fw * 0.032, fy + fh * 0.778, fw * 0.936, Math.max(4, fh * 0.016));

      // Iconic center DC Flag emblem (3 crimson stars over 2 crimson horizontal bars) cleanly between DA and 9836!
      const flagX = fx + fw * 0.308;
      const flagW = fw * 0.112 * scale;
      [0.16, 0.5, 0.84].forEach((rx) => {
        drawStar(ctx, flagX + flagW * rx, fy + fh * 0.422, fh * 0.038 * scale, fh * 0.016 * scale, 5);
        ctx.fill();
      });
      ctx.fillRect(flagX, fy + fh * 0.482, flagW, fh * 0.044);
      ctx.fillRect(flagX, fy + fh * 0.562, flagW, fh * 0.044);
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.92);
      break;
    }

    case "FL": {
      // Florida — Exact Classic photo template: crisp white enamel, forest green perimeter border,
      // embossed inner rim, authentic center Florida oranges & blossoms (NO top-right "Classic" watermark!)
      const flGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      flGrad.addColorStop(0, c1);
      flGrad.addColorStop(1, c2);
      ctx.fillStyle = flGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Forest green outer rounded perimeter border
      ctx.save();
      const br = Math.min(fw, fh) * 0.065;
      ctx.strokeStyle = d.borderColor || "#244c2e";
      ctx.lineWidth = Math.max(5, fh * 0.024);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.012, fy + fh * 0.024, fw * 0.976, fh * 0.952, br);
      ctx.stroke();
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.55);

      // Authentic center Florida oranges & white blossoms illustration
      const flArt = getStateArtImage("flOranges");
      if (flArt) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(
          flArt,
          fx + fw * 0.344,
          fy + fh * 0.305,
          fw * 0.172 * Math.min(1.15, scale),
          fh * 0.425 * Math.min(1.15, scale)
        );
        ctx.restore();
      } else {
        // Fallback citrus glow while PNG loads
        ctx.save();
        ctx.fillStyle = "#f97316";
        ctx.globalAlpha = alpha * 0.75;
        ctx.beginPath();
        ctx.arc(fx + fw * 0.42, fy + fh * 0.54, fh * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case "GA": {
      // Georgia — Exact Classic Peach State photo template: crisp white enamel, brick-crimson rounded outer
      // perimeter border, embossed inner rim, and authentic center Georgia Peach & leaves (NO top-right "Classic" text!)
      const gaBase = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      gaBase.addColorStop(0, c1);
      gaBase.addColorStop(1, c2);
      ctx.fillStyle = gaBase;
      ctx.fillRect(fx, fy, fw, fh);

      // Brick-crimson outer rounded perimeter border
      ctx.save();
      const br = Math.min(fw, fh) * 0.065;
      ctx.strokeStyle = d.borderColor || "#be2d31";
      ctx.lineWidth = Math.max(5.5, fh * 0.026);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.012, fy + fh * 0.024, fw * 0.976, fh * 0.952, br);
      ctx.stroke();
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.55);

      // Authentic extracted Georgia Peach & twin green leaves illustration
      const gaArt = getStateArtImage("gaPeach");
      if (gaArt) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(
          gaArt,
          fx + fw * 0.34,
          fy + fh * 0.3,
          fw * 0.19 * Math.min(1.15, scale),
          fh * 0.42 * Math.min(1.15, scale)
        );
        ctx.restore();
      }
      break;
    }

    case "HI": {
      // Hawaii — Exact Aloha State photo template: clean pearlescent white stamped aluminum,
      // soft luminous airbrushed magenta-yellow-cyan rainbow arc, top-right black JAN / 2026 registration sticker!
      const hiBase = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      hiBase.addColorStop(0, c1);
      hiBase.addColorStop(0.5, "#f6f8fa");
      hiBase.addColorStop(1, c2);
      ctx.fillStyle = hiBase;
      ctx.fillRect(fx, fy, fw, fh);

      // Soft airbrushed 3-band Hawaiian rainbow arc (pink -> yellow -> sky blue, feathered softly just like the real plate!)
      const cx = fx + fw * 0.49;
      const cy = fy + fh * 1.14;
      const baseR = fh * 1.0 * scale;
      ctx.save();
      const rainbowLayers = [
        { r: baseR + fh * 0.032, w: fh * 0.088, col: "rgba(244, 63, 142, 0.28)" },
        { r: baseR + fh * 0.025, w: fh * 0.052, col: "rgba(244, 63, 142, 0.56)" },
        { r: baseR - fh * 0.03, w: fh * 0.082, col: "rgba(250, 204, 21, 0.36)" },
        { r: baseR - fh * 0.032, w: fh * 0.048, col: "rgba(250, 204, 21, 0.72)" },
        { r: baseR - fh * 0.095, w: fh * 0.078, col: "rgba(56, 189, 248, 0.28)" },
        { r: baseR - fh * 0.096, w: fh * 0.042, col: "rgba(56, 189, 248, 0.58)" },
      ];
      rainbowLayers.forEach(({ r, w, col }) => {
        ctx.strokeStyle = col;
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.lineWidth = w;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      });
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.92);
      break;
    }

    case "ID": {
      // Idaho — Exact Scenic Idaho / Famous Potatoes photo template: rich crimson top fading smoothly to snow white,
      // cobalt-blue snow-flecked Sawtooth mountain range, dense midnight-navy pine treeline + towering right pine tree,
      // and bottom-right white editable Year + Month decal!
      const idGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      idGrad.addColorStop(0, c1);
      idGrad.addColorStop(0.26, "#c21c27");
      idGrad.addColorStop(0.42, "#f8fafc");
      idGrad.addColorStop(0.7, "#eef2f6");
      idGrad.addColorStop(1, "#091746");
      ctx.fillStyle = idGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Cobalt-blue jagged Sawtooth Mountain range across lower-mid plate
      const idPeaks = [
        [0, 0.59], [0.06, 0.65], [0.11, 0.6], [0.16, 0.66], [0.22, 0.65],
        [0.29, 0.72], [0.36, 0.68], [0.44, 0.76], [0.51, 0.7], [0.59, 0.66],
        [0.67, 0.59], [0.74, 0.63], [0.84, 0.59], [0.92, 0.55], [1, 0.6],
      ];
      drawMountainRange(ctx, fx, fy, fw, fh, idPeaks, "#5582d0", Math.min(1, alpha * 0.96), "#f8fafc");

      // Dense midnight-navy forest base & jagged evergreen treeline across the bottom
      ctx.save();
      ctx.fillStyle = "#091746";
      ctx.globalAlpha = Math.min(1, alpha * 0.98);
      ctx.fillRect(fx, fy + fh * 0.825, fw, fh * 0.175);
      for (let i = 0; i < 34; i += 1) {
        const tx = fx + fw * (0.01 + (i / 33) * 0.98);
        const th = fh * (0.075 + ((i * 29) % 10) * 0.008);
        drawPineTree(ctx, tx, fy + fh * 0.84, th, "#091746", 0.98);
      }
      // Iconic towering tall navy evergreen pine tree silhouette rising on the far right flank!
      drawPineTree(ctx, fx + fw * 0.935, fy + fh * 0.84, fh * 0.49 * scale, "#07143d", 0.98);
      drawPineTree(ctx, fx + fw * 0.885, fy + fh * 0.84, fh * 0.2 * scale, "#07143d", 0.96);
      drawPineTree(ctx, fx + fw * 0.78, fy + fh * 0.84, fh * 0.14 * scale, "#07143d", 0.95);
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.75);
      break;
    }

    case "IL": {
      // Photo-authentic Illinois Land of Lincoln plate template (no date decals)
      const ilImg = getStateArtImage("ilBg");
      if (ilImg) {
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.drawImage(ilImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#eef2f6";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "IN": {
      // Photo-authentic Indiana Covered Bridge plate template (no date decals)
      const inImg = getStateArtImage("inBg");
      if (inImg) {
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.drawImage(inImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#92cbde";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "IA": {
      // Photo-authentic Iowa City & Country Skyline plate template (no date decals)
      const iaImg = getStateArtImage("iaBg");
      if (iaImg) {
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.drawImage(iaImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#e8eef3";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "KS": {
      // Kansas — Exact Image 1 Capitol & Golden Wheat background + Image 2 JO county, MAR month, and yellow 03 year decals!
      const ksBgImg = getStateArtImage("ksBg");
      if (ksBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(ksBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const ksFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        ksFallback.addColorStop(0, c1);
        ksFallback.addColorStop(0.75, "#f8fafc");
        ksFallback.addColorStop(1, c2);
        ctx.fillStyle = ksFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.72);

      // Top-left editable white County sticker (default: JO)
      const ksCounty = (d.regCounty !== undefined ? d.regCounty : "JO").trim();
      if (ksCounty) {
        ctx.save();
        const cx = fx + fw * 0.036;
        const cy = fy + fh * 0.058;
        const cw = fw * 0.126;
        const ch = fh * 0.252;
        ctx.fillStyle = "#f4f6f8";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.55)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(cx, cy, cw, ch, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = d.regCountyColor || "#0b0d12";
        ctx.font = `700 ${Math.round(ch * 0.74)}px "Oswald", "Arial Narrow", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ksCounty.slice(0, 4), cx + cw * 0.5, cy + ch * 0.54, cw * 0.86);
        ctx.restore();
      }
      break;
    }

    case "KY": {
      // Kentucky — Exact Image 1 Twin Spires & Mare/Foal background + Image 2 MARSHALL county strip & KY 98 11 sticker!
      const kyBgImg = getStateArtImage("kyBg");
      if (kyBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(kyBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const kyFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        kyFallback.addColorStop(0, c1);
        kyFallback.addColorStop(1, c2);
        ctx.fillStyle = kyFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }

      // Center blue banner editable County sticker (default: MARSHALL)
      const kyCounty = (d.regCounty !== undefined ? d.regCounty : "MARSHALL").trim();
      if (kyCounty) {
        ctx.save();
        const cx = fx + fw * 0.345;
        const cy = fy + fh * 0.192;
        const cw = fw * 0.29;
        const ch = fh * 0.078;
        ctx.fillStyle = "#043c92";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.fillRect(cx, cy, cw, ch);
        ctx.strokeRect(cx, cy, cw, ch);
        ctx.fillStyle = d.regCountyColor || "#e8edf3";
        ctx.font = `800 ${Math.round(ch * 0.78)}px "Inter", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(kyCounty.slice(0, 14), cx + cw * 0.5, cy + ch * 0.54, cw * 0.9);
        ctx.restore();
      }

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.72);
      break;
    }

    case "LA": {
      // Louisiana — Exact Image 1 Pelican & Sunset Gradient background + Image 2 bottom-right APR / 12 sticker!
      const laBgImg = getStateArtImage("laBg");
      if (laBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(laBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const laFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        laFallback.addColorStop(0, c1);
        laFallback.addColorStop(0.6, "#f7f3eb");
        laFallback.addColorStop(1, c2);
        ctx.fillStyle = laFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.45);
      break;
    }

    case "ME": {
      // Maine — Exact Image 1 Chickadee, Pinecone, MAINE & Vacationland background + Image 2 OCT & red 04 date stickers!
      const meBgImg = getStateArtImage("meBg");
      if (meBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(meBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const meFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        meFallback.addColorStop(0, c1);
        meFallback.addColorStop(0.75, "#f1f3f5");
        meFallback.addColorStop(1, c2);
        ctx.fillStyle = meFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.32);
      break;
    }

    case "MD": {
      // Maryland — Exact Image 1 waving Calvert & Crossland flag + crimson script Maryland background (clean, no date decals!)
      const mdBgImg = getStateArtImage("mdBg");
      if (mdBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(mdBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const mdFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        mdFallback.addColorStop(0, c1);
        mdFallback.addColorStop(1, c2);
        ctx.fillStyle = mdFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.62);
      break;
    }

    case "MA": {
      // Massachusetts — Authentic Spirit of America pearlescent white aluminum + center wavy security thread + red FEB + yellow registration decal
      const maGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      maGrad.addColorStop(0, c1);
      maGrad.addColorStop(0.5, "#f9fafb");
      maGrad.addColorStop(1, c2);
      ctx.fillStyle = maGrad;
      ctx.fillRect(fx, fy, fw, fh);

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.95);

      // Authentic Massachusetts vertical wavy security thread running down the center
      ctx.save();
      const tx = fx + fw * 0.488;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.36)";
      ctx.lineWidth = Math.max(1.5, fw * 0.004);
      for (let strand = 0; strand < 2; strand += 1) {
        ctx.beginPath();
        for (let i = 0; i <= 40; i += 1) {
          const t = i / 40;
          const sy = fy + fh * (0.02 + t * 0.96);
          const sx = tx + Math.sin(t * Math.PI * 10 + strand * Math.PI) * fw * 0.011;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      ctx.restore();
      break;
    }

    case "MI": {
      // Michigan — Exact Image 1 Pure Michigan & Mackinac Bridge sunset background (clean, no date decal!)
      const miBgImg = getStateArtImage("miBg");
      if (miBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(miBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const miFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        miFallback.addColorStop(0, c1);
        miFallback.addColorStop(1, c2);
        ctx.fillStyle = miFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "MN": {
      // Minnesota — Exact Image 1 Explore Minnesota / 10,000 Lakes background (clean, no date decals!)
      const mnBgImg = getStateArtImage("mnBg");
      if (mnBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(mnBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const mnFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        mnFallback.addColorStop(0, c1);
        mnFallback.addColorStop(1, c2);
        ctx.fillStyle = mnFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.45);
      break;
    }

    case "MS": {
      // Mississippi — Exact Image 1 Magnolia & Gold-to-Emerald gradient background (clean, no date decals!)
      const msBgImg = getStateArtImage("msBg");
      if (msBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(msBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const msFallback = ctx.createLinearGradient(fx, fy, fx + fw, fy);
        msFallback.addColorStop(0, c1);
        msFallback.addColorStop(0.5, "#f3f4f6");
        msFallback.addColorStop(1, c2);
        ctx.fillStyle = msFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "MO": {
      // Missouri — Exact Image 1 Show Me State, Missouri outline & Eastern Bluebird background (clean, no date decals!)
      const moBgImg = getStateArtImage("moBg");
      if (moBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(moBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const moFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        moFallback.addColorStop(0, c1);
        moFallback.addColorStop(1, c2);
        ctx.fillStyle = moFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.45);
      break;
    }

    case "MT": {
      // Montana — Exact Image 1 Big Sky sunset mountain ridge, state outline & steer skull background (clean, no date decals!)
      const mtBgImg = getStateArtImage("mtBg");
      if (mtBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(mtBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const mtFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        mtFallback.addColorStop(0, c1);
        mtFallback.addColorStop(1, c2);
        ctx.fillStyle = mtFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.4);
      break;
    }

    case "NE": {
      // Nebraska — Exact Image 1 Chimney Rock, Windmill & Skyline sunset background (clean, no date decals!)
      const neBgImg = getStateArtImage("neBg");
      if (neBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(neBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const neFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        neFallback.addColorStop(0, c1);
        neFallback.addColorStop(0.35, c2);
        neFallback.addColorStop(1, "#f2f1eb");
        ctx.fillStyle = neFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.45);
      break;
    }

    case "NV": {
      // Nevada — Exact Image 1 Sierra Nevada Sunset & The Silver State background (clean, no date decals!)
      const nvBgImg = getStateArtImage("nvBg");
      if (nvBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(nvBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const nvFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        nvFallback.addColorStop(0, c1);
        nvFallback.addColorStop(0.55, c2);
        nvFallback.addColorStop(1, "#0c4a6e");
        ctx.fillStyle = nvFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.45);
      break;
    }

    case "NH": {
      // New Hampshire — Authentic Moose Conservation plate: sunlit cream-blue sky, sky-blue White Mountains ridge,
      // misty icy lake foreground, authentic painted NH Moose on mossy rocks, bottom-left month & bottom-right year decals!
      ensureNhMooseLoaded();
      const nhSky = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      nhSky.addColorStop(0, c1);
      nhSky.addColorStop(0.24, "#eef5fa");
      nhSky.addColorStop(0.55, c2);
      nhSky.addColorStop(1, "#c7dfee");
      ctx.fillStyle = nhSky;
      ctx.fillRect(fx, fy, fw, fh);

      // Soft warm sunrise clouds along top sky
      ctx.save();
      const cloudG = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh * 0.28);
      cloudG.addColorStop(0, "rgba(254, 243, 199, 0.55)");
      cloudG.addColorStop(0.5, "rgba(255, 255, 255, 0.65)");
      cloudG.addColorStop(1, "rgba(254, 215, 170, 0.5)");
      ctx.fillStyle = cloudG;
      ctx.fillRect(fx, fy, fw, fh * 0.25);
      ctx.restore();

      // Iconic sky-blue White Mountains & distant lake horizon band
      ctx.save();
      ctx.fillStyle = "#7ab6e6";
      ctx.globalAlpha = alpha * 0.78;
      ctx.beginPath();
      ctx.moveTo(fx, fy + fh * 0.34);
      ctx.lineTo(fx, fy + fh * 0.14);
      ctx.lineTo(fx + fw * 0.12, fy + fh * 0.09);
      ctx.lineTo(fx + fw * 0.26, fy + fh * 0.22);
      ctx.lineTo(fx + fw * 0.38, fy + fh * 0.15);
      ctx.lineTo(fx + fw * 0.53, fy + fh * 0.16);
      ctx.lineTo(fx + fw * 0.68, fy + fh * 0.2);
      ctx.lineTo(fx + fw * 0.8, fy + fh * 0.18);
      ctx.lineTo(fx + fw * 0.92, fy + fh * 0.22);
      ctx.lineTo(fx + fw, fy + fh * 0.2);
      ctx.lineTo(fx + fw, fy + fh * 0.34);
      ctx.closePath();
      ctx.fill();

      // Pale misty lake surface shimmer bands
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.fillRect(fx, fy + fh * 0.34, fw, fh * 0.22);
      ctx.fillStyle = "rgba(186, 224, 245, 0.4)";
      ctx.fillRect(fx, fy + fh * 0.56, fw, fh * 0.16);
      ctx.restore();

      // Authentic illustrated New Hampshire Moose on mossy rocky shoreline (left flank)
      const mooseArt = getStateArtImage("nhMoose");
      if (mooseArt) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(
          mooseArt,
          fx + fw * 0.014,
          fy + fh * 0.135,
          fw * 0.278 * Math.min(1.15, scale),
          fh * 0.635 * Math.min(1.15, scale)
        );
        ctx.restore();
      } else {
        // Clean instant fallback silhouette before image resolves
        ctx.save();
        ctx.fillStyle = "#7c5c3e";
        ctx.globalAlpha = alpha * 0.72;
        ctx.beginPath();
        ctx.ellipse(fx + fw * 0.12, fy + fh * 0.42, fw * 0.08, fh * 0.12, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.92);
      break;
    }

    case "NJ": {
      // New Jersey — Exact Image 1 Garden State golden-yellow fade & NJ state silhouette background (clean, no date decals!)
      const njBgImg = getStateArtImage("njBg");
      if (njBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(njBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const njFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        njFallback.addColorStop(0, c1);
        njFallback.addColorStop(1, c2);
        ctx.fillStyle = njFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.4);
      break;
    }

    case "NM": {
      // New Mexico — Exact Image 1 Turquoise Centennial Zia Sun background (clean, no date decals!)
      const nmBgImg = getStateArtImage("nmBg");
      if (nmBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(nmBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = c1;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.28);
      break;
    }

    case "NY": {
      // New York — Exact Classic Liberty photo template: crisp white enamel, navy outer perimeter border,
      // bold crimson top & bottom stripes, iconic red Statue of Liberty center graphic (NO top-right "Classic" text!)
      const nyGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      nyGrad.addColorStop(0, c1);
      nyGrad.addColorStop(1, c2);
      ctx.fillStyle = nyGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Bold crimson top & bottom horizontal accent bars inside the navy perimeter border
      ctx.save();
      ctx.fillStyle = accent || "#c92a2a";
      ctx.globalAlpha = alpha;
      ctx.fillRect(fx + fw * 0.015, fy + fh * 0.038, fw * 0.97, fh * 0.038);
      ctx.fillRect(fx + fw * 0.015, fy + fh * 0.924, fw * 0.97, fh * 0.038);

      // Crisp navy blue outer rounded perimeter border
      const br = Math.min(fw, fh) * 0.065;
      ctx.strokeStyle = d.borderColor || "#284b86";
      ctx.lineWidth = Math.max(5, fh * 0.024);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.012, fy + fh * 0.022, fw * 0.976, fh * 0.956, br);
      ctx.stroke();
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.5);

      // Iconic red Statue of Liberty center graphic
      const nyArt = getStateArtImage("nyLiberty");
      if (nyArt) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(
          nyArt,
          fx + fw * 0.445,
          fy + fh * 0.145,
          fw * 0.135 * Math.min(1.15, scale),
          fh * 0.65 * Math.min(1.15, scale)
        );
        ctx.restore();
      }
      break;
    }

    case "NC": {
      // North Carolina — Exact First in Flight photo template: crisp white reflective aluminum,
      // detailed sky-blue Wright Brothers biplane angling upward across top center, sweeping Kitty Hawk sea-oats
      // grass blades & blue sandy shore along bottom, and iconic teal NC state-outline registration year sticker!
      const ncBase = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      ncBase.addColorStop(0, c1);
      ncBase.addColorStop(0.55, "#ffffff");
      ncBase.addColorStop(1, c2);
      ctx.fillStyle = ncBase;
      ctx.fillRect(fx, fy, fw, fh);

      // Detailed angled sky-blue Wright Flyer biplane behind "First in Flight"
      ctx.save();
      const bx = fx + fw * 0.495;
      const by = fy + fh * 0.195;
      ctx.translate(bx, by);
      ctx.rotate(-0.27);
      const bw = fw * 0.31 * scale;
      const bh = fh * 0.16 * scale;
      ctx.strokeStyle = "#3b97dc";
      ctx.fillStyle = "#3b97dc";
      ctx.globalAlpha = alpha * 0.85;
      // Upper & lower curved biplane wings
      ctx.lineWidth = Math.max(4, fh * 0.018);
      ctx.beginPath();
      ctx.moveTo(-bw * 0.5, -bh * 0.45);
      ctx.quadraticCurveTo(0, -bh * 0.62, bw * 0.5, -bh * 0.45);
      ctx.stroke();
      ctx.lineWidth = Math.max(3.5, fh * 0.015);
      ctx.beginPath();
      ctx.moveTo(-bw * 0.52, bh * 0.36);
      ctx.quadraticCurveTo(0, bh * 0.22, bw * 0.52, bh * 0.36);
      ctx.stroke();
      // Vertical struts & cross-bracing rigging wires
      ctx.lineWidth = Math.max(1.5, fh * 0.006);
      [-0.44, -0.32, -0.18, -0.04, 0.1, 0.24, 0.38, 0.46].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(bw * rx, -bh * 0.52);
        ctx.lineTo(bw * rx, bh * 0.36);
        ctx.stroke();
      });
      ctx.lineWidth = Math.max(1, fh * 0.004);
      [-0.44, -0.18, 0.1, 0.32].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(bw * rx, -bh * 0.5);
        ctx.lineTo(bw * (rx + 0.14), bh * 0.34);
        ctx.moveTo(bw * (rx + 0.14), -bh * 0.5);
        ctx.lineTo(bw * rx, bh * 0.34);
        ctx.stroke();
      });
      // Twin landing skids & front canard rudder
      ctx.lineWidth = Math.max(2.2, fh * 0.009);
      ctx.beginPath();
      ctx.moveTo(-bw * 0.28, bh * 0.66);
      ctx.lineTo(bw * 0.26, bh * 0.5);
      ctx.moveTo(-bw * 0.36, bh * 0.56);
      ctx.lineTo(bw * 0.16, bh * 0.42);
      ctx.stroke();
      ctx.restore();

      // Sweeping sky-blue Kitty Hawk coastal dune sea-oats grass & shoreline along the entire bottom!
      ctx.save();
      ctx.fillStyle = "#3b97dc";
      ctx.strokeStyle = "#3b97dc";
      ctx.globalAlpha = alpha * 0.85;
      // Uneven sandy shoreline base strip
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.025, fy + fh * 0.945);
      ctx.lineTo(fx + fw * 0.025, fy + fh * 0.865);
      for (let i = 0; i <= 32; i += 1) {
        const t = i / 32;
        const gy = fy + fh * (0.865 + Math.sin(t * Math.PI * 7) * 0.022 + Math.cos(t * Math.PI * 13) * 0.012);
        ctx.lineTo(fx + fw * (0.025 + t * 0.95), gy);
      }
      ctx.lineTo(fx + fw * 0.975, fy + fh * 0.945);
      ctx.closePath();
      ctx.fill();

      // Sweeping wind-blown Kitty Hawk dune grass blades arching across lower plate
      ctx.lineWidth = Math.max(1.4, fh * 0.0055);
      ctx.lineCap = "round";
      for (let i = 0; i < 46; i += 1) {
        const gx = fx + fw * (0.035 + (i / 45) * 0.93);
        const hBlade = fh * (0.14 + ((i * 37) % 16) * 0.012) * scale;
        const lean = -fw * (0.028 + ((i * 19) % 10) * 0.004);
        ctx.beginPath();
        ctx.moveTo(gx, fy + fh * 0.9);
        ctx.quadraticCurveTo(gx + lean * 0.35, fy + fh * 0.9 - hBlade * 0.62, gx + lean, fy + fh * 0.9 - hBlade);
        ctx.stroke();
      }
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.88);
      break;
    }

    case "ND": {
      // North Dakota — Exact Image 1 Discover the Spirit, Bison, Badlands & Wheat background (clean, no date decals!)
      const ndBgImg = getStateArtImage("ndBg");
      if (ndBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(ndBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const ndFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        ndFallback.addColorStop(0, c1);
        ndFallback.addColorStop(1, c2);
        ctx.fillStyle = ndFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.42);
      break;
    }

    case "OH": {
      // Ohio — Exact Image 1 stamped white & royal-blue OHIO / THE BUCKEYE STATE background (clean, no date decals!)
      const ohBgImg = getStateArtImage("ohBg");
      if (ohBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(ohBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.3);
      break;
    }

    case "OK": {
      // Oklahoma — Exact Image 1 Sacred Rain Arrow & Native America background (clean, no date decals!)
      const okBgImg = getStateArtImage("okBg");
      if (okBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(okBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.32);
      break;
    }

    case "OR": {
      // Oregon — Exact Image 1 sky-blue Douglas Fir & Beaver State background (clean, no date decals!)
      const orBgImg = getStateArtImage("orBg");
      if (orBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(orBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#b0d6f2";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.32);
      break;
    }

    case "PA": {
      // Pennsylvania — Exact Image 1 blue-white-gold tricolor & centered Keystone background (clean, no date decals!)
      const paBgImg = getStateArtImage("paBg");
      if (paBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(paBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.32);
      break;
    }

    case "RI": {
      // Rhode Island — Exact Image 1 Ocean State waves & anchor background (clean, no date decals!)
      const riBgImg = getStateArtImage("riBg");
      if (riBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(riBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#cceeff";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.32);
      break;
    }

    case "SC": {
      // South Carolina — Exact Image 1 Palmetto Tree, Crescent Moon & Sunrise background (clean, no date decals!)
      const scBgImg = getStateArtImage("scBg");
      if (scBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(scBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        const scFallback = ctx.createLinearGradient(fx, fy, fx, fy + fh);
        scFallback.addColorStop(0, c1);
        scFallback.addColorStop(0.55, "#ffffff");
        scFallback.addColorStop(1, c2);
        ctx.fillStyle = scFallback;
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "SD": {
      // South Dakota — Exact Image 1 Mount Rushmore & Great Faces. Great Places. background (clean, no date decals!)
      const sdBgImg = getStateArtImage("sdBg");
      if (sdBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(sdBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#0284c7";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "TN": {
      // Tennessee — Exact Image 1 Midnight Navy & Tri-Star In God We Trust background (clean, no date decals!)
      const tnBgImg = getStateArtImage("tnBg");
      if (tnBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(tnBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#081c4b";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.28);
      break;
    }

    case "TX": {
      // Texas — Exact Classic photo template: crisp white enamel, navy blue perimeter border,
      // top-left waving Texas flag + center red Texas state silhouette (NO top-right "Classic" watermark!)
      const txGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      txGrad.addColorStop(0, c1);
      txGrad.addColorStop(1, c2);
      ctx.fillStyle = txGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // Crisp navy blue outer rounded perimeter border
      ctx.save();
      const br = Math.min(fw, fh) * 0.065;
      ctx.strokeStyle = d.borderColor || "#284b86";
      ctx.lineWidth = Math.max(5, fh * 0.024);
      ctx.beginPath();
      ctx.roundRect(fx + fw * 0.012, fy + fh * 0.024, fw * 0.976, fh * 0.952, br);
      ctx.stroke();
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.55);

      // Top-left waving Texas flag
      const txFlagArt = getStateArtImage("txFlag");
      if (txFlagArt) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(
          txFlagArt,
          fx + fw * 0.235,
          fy + fh * 0.068,
          fw * 0.215 * Math.min(1.15, scale),
          fh * 0.26 * Math.min(1.15, scale)
        );
        ctx.restore();
      }

      // Center red Texas state silhouette
      const txShapeArt = getStateArtImage("txShape");
      if (txShapeArt) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(
          txShapeArt,
          fx + fw * 0.392,
          fy + fh * 0.485,
          fw * 0.106 * Math.min(1.15, scale),
          fh * 0.195 * Math.min(1.15, scale)
        );
        ctx.restore();
      }
      break;
    }

    case "UT": {
      // Utah — Exact Image 1 Moab Delicate Arch & Life Elevated background (clean, no date decals!)
      const utBgImg = getStateArtImage("utBg");
      if (utBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(utBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.32);
      break;
    }

    case "VT": {
      // Vermont — Exact Image 1 Forest Green & White Pine Tree background (clean, no date decals!)
      const vtBgImg = getStateArtImage("vtBg");
      if (vtBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(vtBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#064e31";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.28);
      break;
    }

    case "VA": {
      // Virginia — Exact Image 1 crisp white VIRGINIA / VIRGINIA IS FOR LOVERS background (clean, no date decals!)
      const vaBgImg = getStateArtImage("vaBg");
      if (vaBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(vaBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#f4f5f7";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "WA": {
      // Washington — Exact Image 1 Mount Rainier & Evergreen State background (clean, no date decals!)
      const waBgImg = getStateArtImage("waBg");
      if (waBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(waBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#f1f5f9";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "WV": {
      // West Virginia — Exact Image 1 Wild, Wonderful navy bar & white face background (clean, no date decals!)
      const wvBgImg = getStateArtImage("wvBg");
      if (wvBgImg) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha + 0.08);
        ctx.drawImage(wvBgImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#f5f7f9";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "WI": {
      // Photo-authentic Wisconsin "America's Dairyland" plate template (no date decals)
      const wiImg = getStateArtImage("wiBg");
      if (wiImg) {
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.drawImage(wiImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    case "WY": {
      // Photo-authentic Wyoming Bucking Horse & Grand Tetons plate template (no date decals)
      const wyImg = getStateArtImage("wyBg");
      if (wyImg) {
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.drawImage(wyImg, fx, fy, fw, fh);
        ctx.restore();
      } else {
        ctx.fillStyle = "#e6edf4";
        ctx.fillRect(fx, fy, fw, fh);
      }
      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.35);
      break;
    }

    default: {
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, bar, alpha * 0.55, "double");
      break;
    }
  }

  // Subtle authentic registration corner tab accent (CA, MA, NH draw their own exact photo-authentic decals)
  if (!["CA", "MA", "NH", "NY", "TX", "FL", "CO", "AZ", "HI", "NC", "CT", "AL", "AR", "DE", "AK", "DC", "GA", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NJ", "ND", "NM", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "UT", "VT", "VA", "WA", "WV", "WI", "WY"].includes(code)) {
    drawCornerRegistrationTab(ctx, fx, fy, fw, fh, st?.text || accent, alpha * 0.2);
  }

  // Subtle metallic stamped sheen across the enamel so every state plate feels physically printed
  const sheen = ctx.createLinearGradient(fx, fy, fx + fw * 0.4, fy + fh);
  sheen.addColorStop(0, "rgba(255,255,255,0.18)");
  sheen.addColorStop(0.45, "rgba(255,255,255,0.03)");
  sheen.addColorStop(1, "rgba(0,0,0,0.06)");
  ctx.fillStyle = sheen;
  ctx.fillRect(fx, fy, fw, fh);

  ctx.restore();
}
