// Authentic state plate artwork preloader (NH Moose, NY Liberty, TX Flag & Shape, FL Oranges) + ready listeners
const STATE_ART_URLS = {
  nhMoose: "/novelty-templates/nh-moose-art.png",
  nyLiberty: "/novelty-templates/ny-liberty-art.png",
  txFlag: "/novelty-templates/tx-flag-art.png",
  txShape: "/novelty-templates/tx-shape-art.png",
  flOranges: "/novelty-templates/fl-oranges-art.png",
  gaPeach: "/novelty-templates/ga-peach-art.png",
  ksBg: "/novelty-templates/ks-plate-bg.png",
  kyBg: "/novelty-templates/ky-plate-bg.png",
  laBg: "/novelty-templates/la-plate-bg.png",
  meBg: "/novelty-templates/me-plate-bg.png",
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
  if (code === "CA") {
    return {
      regMonth: { x: fx + fw * 0.036, y: fy + fh * 0.082, w: fw * 0.142, h: fh * 0.178 },
      regYear: { x: fx + fw * 0.816, y: fy + fh * 0.082, w: fw * 0.148, h: fh * 0.178 },
    };
  }
  if (code === "MA") {
    return {
      regMonth: { x: fx + fw * 0.036, y: fy + fh * 0.068, w: fw * 0.132, h: fh * 0.155 },
      regYear: { x: fx + fw * 0.828, y: fy + fh * 0.04, w: fw * 0.128, h: fh * 0.22 },
    };
  }
  if (code === "NH") {
    return {
      regMonth: { x: fx + fw * 0.044, y: fy + fh * 0.755, w: fw * 0.086, h: fh * 0.18 },
      regYear: { x: fx + fw * 0.864, y: fy + fh * 0.745, w: fw * 0.092, h: fh * 0.185 },
    };
  }
  if (code === "NY") {
    return {
      regYear: { x: fx + fw * 0.565, y: fy + fh * 0.30, w: fw * 0.375, h: fh * 0.46 },
    };
  }
  if (code === "TX") {
    return {
      regYear: { x: fx + fw * 0.505, y: fy + fh * 0.31, w: fw * 0.435, h: fh * 0.47 },
    };
  }
  if (code === "FL") {
    return {
      regYear: { x: fx + fw * 0.52, y: fy + fh * 0.27, w: fw * 0.42, h: fh * 0.50 },
    };
  }
  if (code === "CO") {
    return {
      regMonth: { x: fx + fw * 0.036, y: fy + fh * 0.755, w: fw * 0.13, h: fh * 0.18 },
      regYear: { x: fx + fw * 0.834, y: fy + fh * 0.752, w: fw * 0.13, h: fh * 0.182 },
    };
  }
  if (code === "AZ") {
    return {
      regMonth: { x: fx + fw * 0.032, y: fy + fh * 0.064, w: fw * 0.128, h: fh * 0.168 },
      regYear: { x: fx + fw * 0.838, y: fy + fh * 0.06, w: fw * 0.13, h: fh * 0.17 },
    };
  }
  if (code === "HI") {
    return {
      regMonth: { x: fx + fw * 0.822, y: fy + fh * 0.048, w: fw * 0.138, h: fh * 0.095 },
      regYear: { x: fx + fw * 0.822, y: fy + fh * 0.143, w: fw * 0.138, h: fh * 0.068 },
    };
  }
  if (code === "NC") {
    return {
      regYear: { x: fx + fw * 0.816, y: fy + fh * 0.068, w: fw * 0.132, h: fh * 0.205 },
    };
  }
  if (code === "CT") {
    return {
      regYear: { x: fx + fw * 0.835, y: fy + fh * 0.068, w: fw * 0.125, h: fh * 0.17 },
    };
  }
  if (code === "AL") {
    return {
      regMonth: { x: fx + fw * 0.04, y: fy + fh * 0.728, w: fw * 0.132, h: fh * 0.2 },
      regYear: { x: fx + fw * 0.81, y: fy + fh * 0.722, w: fw * 0.13, h: fh * 0.2 },
    };
  }
  if (code === "AR") {
    return {
      regMonth: { x: fx + fw * 0.052, y: fy + fh * 0.095, w: fw * 0.13, h: fh * 0.178 },
      regYear: { x: fx + fw * 0.816, y: fy + fh * 0.1, w: fw * 0.128, h: fh * 0.175 },
    };
  }
  if (code === "DE") {
    return {
      regYear: { x: fx + fw * 0.51, y: fy + fh * 0.29, w: fw * 0.42, h: fh * 0.46 },
    };
  }
  if (code === "AK") {
    return {
      regMonth: { x: fx + fw * 0.054, y: fy + fh * 0.036, w: fw * 0.09, h: fh * 0.168 },
      regYear: { x: fx + fw * 0.858, y: fy + fh * 0.028, w: fw * 0.094, h: fh * 0.172 },
    };
  }
  if (code === "DC") {
    return {
      regMonth: { x: fx + fw * 0.04, y: fy + fh * 0.052, w: fw * 0.125, h: fh * 0.15 },
      regYear: { x: fx + fw * 0.832, y: fy + fh * 0.052, w: fw * 0.125, h: fh * 0.15 },
    };
  }
  if (code === "GA") {
    return {
      regYear: { x: fx + fw * 0.52, y: fy + fh * 0.25, w: fw * 0.42, h: fh * 0.52 },
    };
  }
  if (code === "ID") {
    return {
      regYear: { x: fx + fw * 0.796, y: fy + fh * 0.792, w: fw * 0.068, h: fh * 0.168 },
      regMonth: { x: fx + fw * 0.864, y: fy + fh * 0.792, w: fw * 0.106, h: fh * 0.168 },
    };
  }
  if (code === "IL") {
    return {
      regYear: { x: fx + fw * 0.825, y: fy + fh * 0.072, w: fw * 0.136, h: fh * 0.168 },
    };
  }
  if (code === "IN") {
    return {
      regMonth: { x: fx + fw * 0.02, y: fy + fh * 0.055, w: fw * 0.165, h: fh * 0.155 },
      regYear: { x: fx + fw * 0.82, y: fy + fh * 0.055, w: fw * 0.145, h: fh * 0.155 },
    };
  }
  if (code === "IA") {
    return {
      regYear: { x: fx + fw * 0.052, y: fy + fh * 0.785, w: fw * 0.125, h: fh * 0.155 },
    };
  }
  if (code === "KS") {
    return {
      regCounty: { x: fx + fw * 0.036, y: fy + fh * 0.058, w: fw * 0.126, h: fh * 0.252 },
      regMonth: { x: fx + fw * 0.826, y: fy + fh * 0.054, w: fw * 0.128, h: fh * 0.132 },
      regYear: { x: fx + fw * 0.814, y: fy + fh * 0.196, w: fw * 0.134, h: fh * 0.136 },
    };
  }
  if (code === "KY") {
    return {
      regCounty: { x: fx + fw * 0.34, y: fy + fh * 0.185, w: fw * 0.3, h: fh * 0.092 },
      regYear: { x: fx + fw * 0.82, y: fy + fh * 0.785, w: fw * 0.055, h: fh * 0.16 },
      regMonth: { x: fx + fw * 0.875, y: fy + fh * 0.785, w: fw * 0.072, h: fh * 0.16 },
    };
  }
  if (code === "LA") {
    return {
      regMonth: { x: fx + fw * 0.818, y: fy + fh * 0.758, w: fw * 0.044, h: fh * 0.178 },
      regYear: { x: fx + fw * 0.862, y: fy + fh * 0.758, w: fw * 0.086, h: fh * 0.178 },
    };
  }
  if (code === "ME") {
    return {
      regMonth: { x: fx + fw * 0.851, y: fy + fh * 0.032, w: fw * 0.128, h: fh * 0.172 },
      regYear: { x: fx + fw * 0.854, y: fy + fh * 0.82, w: fw * 0.125, h: fh * 0.149 },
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

      // Bottom-left editable crimson-red ALABAMA month sticker (default: FEB)
      const alMonth = (d.regMonth !== undefined ? d.regMonth : "FEB").trim();
      if (alMonth) {
        ctx.save();
        const mx = fx + fw * 0.04;
        const my = fy + fh * 0.728;
        const mw = fw * 0.132;
        const mh = fh * 0.2;
        ctx.fillStyle = "#dc2626";
        ctx.beginPath();
        ctx.roundRect(mx, my, mw, mh, 4);
        ctx.fill();
        ctx.fillStyle = d.regMonthColor || "#ffffff";
        ctx.font = `700 ${Math.round(mh * 0.16)}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("ALABAMA", mx + mw * 0.5, my + mh * 0.18, mw * 0.88);
        ctx.font = `800 ${Math.round(mh * 0.6)}px "Oswald", Arial, sans-serif`;
        ctx.fillText(alMonth.slice(0, 6), mx + mw * 0.5, my + mh * 0.62, mw * 0.88);
        ctx.restore();
      }

      // Bottom-right editable crimson-red ALABAMA year sticker (default: 26)
      const alYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (alYear) {
        ctx.save();
        const yx = fx + fw * 0.81;
        const yy = fy + fh * 0.722;
        const yw = fw * 0.13;
        const yh = fh * 0.2;
        ctx.fillStyle = d.regYearBg || "#c92a2a";
        ctx.beginPath();
        ctx.roundRect(yx, yy, yw, yh, 4);
        ctx.fill();
        ctx.fillStyle = d.regYearColor || "#ffffff";
        ctx.font = `800 ${Math.round(yh * 0.54)}px "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(alYear.slice(0, 6), yx + yw * 0.42, yy + yh * 0.42, yw * 0.68);
        ctx.save();
        ctx.translate(yx + yw * 0.84, yy + yh * 0.42);
        ctx.rotate(Math.PI / 2);
        ctx.font = `700 ${Math.round(yh * 0.2)}px Arial, sans-serif`;
        ctx.fillText("ALA", 0, 0);
        ctx.restore();
        ctx.font = `700 ${Math.round(yh * 0.17)}px monospace`;
        ctx.fillText("02-071770", yx + yw * 0.5, yy + yh * 0.84, yw * 0.86);
        ctx.restore();
      }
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

      // Top-left editable royal-blue Alaska Month sticker (default: OCT)
      const akMonth = (d.regMonth !== undefined ? d.regMonth : "OCT").trim();
      if (akMonth) {
        ctx.save();
        const mx = fx + fw * 0.054;
        const my = fy + fh * 0.036;
        const mw = fw * 0.09;
        const mh = fh * 0.168;
        ctx.fillStyle = "#0d2d9c";
        ctx.fillRect(mx, my, mw, mh);
        ctx.fillStyle = d.regMonthColor || "#ffffff";
        ctx.font = `700 ${Math.round(mh * 0.52)}px "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(akMonth.slice(0, 6), mx + mw * 0.5, my + mh * 0.54, mw * 0.86);
        ctx.restore();
      }

      // Top-right editable white Alaska Year/Date sticker (default: 26)
      const akYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (akYear) {
        ctx.save();
        const yx = fx + fw * 0.858;
        const yy = fy + fh * 0.028;
        const yw = fw * 0.094;
        const yh = fh * 0.172;
        ctx.fillStyle = d.regYearBg || "#e6eff5";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = Math.max(1.5, fh * 0.005);
        ctx.beginPath();
        ctx.roundRect(yx, yy, yw, yh, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = d.regYearColor || "#0b1d4a";
        ctx.font = `700 ${Math.round(yh * 0.17)}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("H429888", yx + yw * 0.5, yy + yh * 0.22, yw * 0.86);
        ctx.font = `800 ${Math.round(yh * 0.56)}px "Inter", "Oswald", Arial, sans-serif`;
        ctx.fillText(akYear.slice(0, 6), yx + yw * 0.5, yy + yh * 0.65, yw * 0.86);
        ctx.restore();
      }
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

      // Top-left editable golden-yellow month/fleet decal (default: FLT)
      const azMonth = (d.regMonth !== undefined ? d.regMonth : "FLT").trim();
      if (azMonth) {
        ctx.save();
        const mx = fx + fw * 0.032;
        const my = fy + fh * 0.064;
        const mw = fw * 0.128;
        const mh = fh * 0.168;
        ctx.fillStyle = "#ebb305";
        ctx.strokeStyle = "rgba(120, 53, 15, 0.3)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeRect(mx, my, mw, mh);
        ctx.fillStyle = d.regMonthColor || "#09090b";
        ctx.font = `700 ${Math.round(mh * 0.76)}px "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(azMonth.slice(0, 6), mx + mw * 0.5, my + mh * 0.54, mw * 0.88);
        ctx.restore();
      }

      // Top-right editable black registration year/perm decal (default: 2026)
      const azYear = (d.regYear !== undefined ? d.regYear : "2026").trim();
      if (azYear) {
        ctx.save();
        const yx = fx + fw * 0.838;
        const yy = fy + fh * 0.06;
        const yw = fw * 0.13;
        const yh = fh * 0.17;
        ctx.fillStyle = d.regYearBg || "#09090b";
        ctx.beginPath();
        ctx.roundRect(yx, yy, yw, yh, 3);
        ctx.fill();
        ctx.fillStyle = d.regYearColor || "#ffffff";
        ctx.font = `700 ${Math.round(yh * 0.52)}px "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(azYear.slice(0, 6), yx + yw * 0.43, yy + yh * 0.38, yw * 0.72);
        ctx.font = `700 ${Math.round(yh * 0.24)}px "Oswald", Arial, sans-serif`;
        ctx.fillText("AZ", yx + yw * 0.87, yy + yh * 0.38);
        // Tiny white serial strip along bottom of black sticker
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(yx + yw * 0.18, yy + yh * 0.66, yw * 0.62, yh * 0.24);
        ctx.fillStyle = "#09090b";
        ctx.font = `700 ${Math.round(yh * 0.18)}px monospace`;
        ctx.fillText("A242963", yx + yw * 0.49, yy + yh * 0.79, yw * 0.58);
        ctx.restore();
      }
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

      // Top-left editable white Arkansas month sticker (default: "6" in crimson)
      const arMonth = (d.regMonth !== undefined ? d.regMonth : "6").trim();
      if (arMonth) {
        ctx.save();
        const mx = fx + fw * 0.052;
        const my = fy + fh * 0.095;
        const mw = fw * 0.13;
        const mh = fh * 0.178;
        ctx.fillStyle = "#eceff2";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.55)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeRect(mx, my, mw, mh);
        ctx.save();
        ctx.translate(mx + mw * 0.13, my + mh * 0.5);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = "#b91c1c";
        ctx.font = `700 ${Math.round(mh * 0.16)}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("JUN-ARK", 0, 0);
        ctx.restore();
        ctx.fillStyle = d.regMonthColor || "#b91c1c";
        ctx.font = `700 ${Math.round(mh * (arMonth.length > 2 ? 0.48 : 0.78))}px "Inter", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(arMonth.slice(0, 6), mx + mw * 0.56, my + mh * 0.53, mw * 0.68);
        ctx.restore();
      }

      // Top-right editable crimson-red Arkansas year sticker (default: "26")
      const arYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (arYear) {
        ctx.save();
        const yx = fx + fw * 0.816;
        const yy = fy + fh * 0.1;
        const yw = fw * 0.128;
        const yh = fh * 0.175;
        ctx.fillStyle = d.regYearBg || "#dc2626";
        ctx.fillRect(yx, yy, yw, yh);
        ctx.fillStyle = d.regYearColor || "#111827";
        ctx.font = `800 ${Math.round(yh * (arYear.length > 2 ? 0.46 : 0.66))}px "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(arYear.slice(0, 6), yx + yw * 0.5, yy + yh * 0.55, yw * 0.64);
        ctx.save();
        ctx.translate(yx + yw * 0.88, yy + yh * 0.5);
        ctx.rotate(-Math.PI / 2);
        ctx.font = `700 ${Math.round(yh * 0.14)}px Arial, sans-serif`;
        ctx.fillText("ARKANSAS", 0, 0, yh * 0.85);
        ctx.restore();
        ctx.restore();
      }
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

      // Top-left editable white month decal (default: MAR)
      const caMonth = (d.regMonth !== undefined ? d.regMonth : "MAR").trim();
      if (caMonth) {
        ctx.save();
        const mx = fx + fw * 0.036;
        const my = fy + fh * 0.082;
        const mw = fw * 0.142;
        const mh = fh * 0.178;
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.55)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeRect(mx, my, mw, mh);
        ctx.strokeStyle = "rgba(185, 28, 28, 0.35)";
        ctx.beginPath();
        ctx.moveTo(mx + mw + 2, my + 1);
        ctx.lineTo(mx + mw + 2, my + mh - 1);
        ctx.stroke();
        ctx.fillStyle = d.regMonthColor || "#163b8c";
        ctx.font = `700 ${Math.round(mh * 0.78)}px "Oswald", "Arial Narrow", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(caMonth.slice(0, 6), mx + mw * 0.5, my + mh * 0.54, mw * 0.9);
        ctx.restore();
      }

      // Top-right editable teal CA year registration decal (default: 2026)
      const caYear = (d.regYear !== undefined ? d.regYear : "2026").trim();
      if (caYear) {
        ctx.save();
        const yx = fx + fw * 0.816;
        const yy = fy + fh * 0.082;
        const yw = fw * 0.148;
        const yh = fh * 0.178;
        if (d.regYearBg) {
          ctx.fillStyle = d.regYearBg;
        } else {
          const tealG = ctx.createLinearGradient(yx, yy, yx + yw, yy + yh);
          tealG.addColorStop(0, "#14b8a6");
          tealG.addColorStop(1, "#0d9488");
          ctx.fillStyle = tealG;
        }
        ctx.strokeStyle = "rgba(15, 23, 42, 0.35)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.fillRect(yx, yy, yw, yh);
        ctx.strokeRect(yx, yy, yw, yh);
        ctx.fillStyle = d.regYearColor || "#0f172a";
        ctx.font = `700 ${Math.round(yh * 0.48)}px "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(caYear.slice(0, 6), yx + yw * 0.53, yy + yh * 0.42, yw * 0.74);
        ctx.font = `700 ${Math.round(yh * 0.19)}px Arial, sans-serif`;
        ctx.fillText("CA", yx + yw * 0.13, yy + yh * 0.38);
        ctx.font = `600 ${Math.round(yh * 0.21)}px monospace`;
        ctx.fillText("D 2539135", yx + yw * 0.5, yy + yh * 0.8);
        ctx.restore();
      }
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

      // Bottom-left editable white Colorado month sticker (default: 11 in royal blue)
      const coMonth = (d.regMonth !== undefined ? d.regMonth : "11").trim();
      if (coMonth) {
        ctx.save();
        const mx = fx + fw * 0.036;
        const my = fy + fh * 0.755;
        const mw = fw * 0.13;
        const mh = fh * 0.18;
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.45)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(mx, my, mw, mh, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = d.regMonthColor || "#1d4ed8";
        ctx.font = `800 ${Math.round(mh * (coMonth.length > 2 ? 0.44 : 0.62))}px "Inter", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(coMonth.slice(0, 6), mx + mw * 0.5, my + mh * 0.48, mw * 0.72);
        ctx.font = `700 ${Math.round(mh * 0.16)}px Arial, sans-serif`;
        ctx.fillText("COLORADO", mx + mw * 0.5, my + mh * 0.87, mw * 0.88);
        ctx.restore();
      }

      // Bottom-right editable golden-yellow Colorado year sticker (default: 26)
      const coYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (coYear) {
        ctx.save();
        const yx = fx + fw * 0.834;
        const yy = fy + fh * 0.752;
        const yw = fw * 0.13;
        const yh = fh * 0.182;
        ctx.fillStyle = d.regYearBg || "#eab308";
        ctx.strokeStyle = "rgba(146, 64, 14, 0.32)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(yx, yy, yw, yh, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = d.regYearColor || "#18181b";
        ctx.font = `800 ${Math.round(yh * (coYear.length > 2 ? 0.44 : 0.62))}px "Inter", "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(coYear.slice(0, 6), yx + yw * 0.44, yy + yh * 0.46, yw * 0.72);
        ctx.font = `700 ${Math.round(yh * 0.16)}px monospace`;
        ctx.fillText("R 621533", yx + yw * 0.46, yy + yh * 0.85, yw * 0.82);
        ctx.restore();
      }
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

      // Optional top-right editable registration date sticker (clean blank by default like photo; appears immediately if user enters a date!)
      const ctYear = (d.regYear !== undefined ? d.regYear : "").trim();
      if (ctYear) {
        ctx.save();
        const yx = fx + fw * 0.835;
        const yy = fy + fh * 0.068;
        const yw = fw * 0.125;
        const yh = fh * 0.17;
        ctx.fillStyle = d.regYearBg || "#182d6b";
        ctx.beginPath();
        ctx.roundRect(yx, yy, yw, yh, 4);
        ctx.fill();
        ctx.fillStyle = d.regYearColor || "#ffffff";
        ctx.font = `700 ${Math.round(yh * 0.18)}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("CONNECTICUT", yx + yw * 0.5, yy + yh * 0.22, yw * 0.88);
        ctx.font = `800 ${Math.round(yh * 0.52)}px "Oswald", Arial, sans-serif`;
        ctx.fillText(ctYear.slice(0, 6), yx + yw * 0.5, yy + yh * 0.64, yw * 0.86);
        ctx.restore();
      }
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

      // Top-left & Top-right corner boxes ("SEE WINDOW STICKER" by default — or custom Month / Date when edited!)
      const dcMonth = (d.regMonth !== undefined ? d.regMonth : "").trim();
      const dcYear = (d.regYear !== undefined ? d.regYear : "").trim();
      const drawDcCornerBox = (bx, val, isRight) => {
        ctx.save();
        const by = fy + fh * 0.052;
        const bw = fw * 0.125;
        const bh = fh * 0.148;
        ctx.strokeStyle = "rgba(100, 116, 139, 0.32)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.strokeRect(bx, by, bw, bh);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        if (val) {
          if (isRight && d.regYearBg) {
            ctx.fillStyle = d.regYearBg;
            ctx.fillRect(bx, by, bw, bh);
          }
          ctx.fillStyle = isRight ? (d.regYearColor || "#1648a8") : (d.regMonthColor || "#1648a8");
          ctx.font = `800 ${Math.round(bh * 0.62)}px "Oswald", Arial, sans-serif`;
          ctx.fillText(val.slice(0, 6), bx + bw * 0.5, by + bh * 0.54, bw * 0.88);
        } else {
          ctx.fillStyle = "#1648a8";
          ctx.font = `700 ${Math.round(bh * 0.24)}px "Inter", Arial, sans-serif`;
          ctx.fillText("SEE", bx + bw * 0.5, by + bh * 0.23, bw * 0.9);
          ctx.fillText("WINDOW", bx + bw * 0.5, by + bh * 0.5, bw * 0.9);
          ctx.fillText("STICKER", bx + bw * 0.5, by + bh * 0.78, bw * 0.9);
        }
        ctx.restore();
      };
      drawDcCornerBox(fx + fw * 0.04, dcMonth, false);
      drawDcCornerBox(fx + fw * 0.832, dcYear, true);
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

      // Top-right editable black Hawaii Month + Year registration decal (default: JAN / 2026)
      const hiMonth = (d.regMonth !== undefined ? d.regMonth : "JAN").trim();
      const hiYear = (d.regYear !== undefined ? d.regYear : "2026").trim();
      if (hiMonth || hiYear) {
        ctx.save();
        const sx = fx + fw * 0.891;
        const sy = fy + fh * 0.128;
        const sw = fw * 0.136;
        const sh = fh * 0.155;
        ctx.translate(sx, sy);
        ctx.rotate(-0.025);
        ctx.fillStyle = d.regYearBg || "#09090b";
        ctx.strokeStyle = "rgba(255,255,255,0.28)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(-sw / 2, -sh / 2, sw, sh, 3);
        ctx.fill();
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        if (hiMonth) {
          ctx.fillStyle = d.regMonthColor || "#ffffff";
          ctx.font = `800 ${Math.round(sh * 0.52)}px "Inter", Arial, sans-serif`;
          ctx.fillText(hiMonth.slice(0, 6), 0, -sh * 0.1, sw * 0.84);
        }
        if (hiYear) {
          ctx.fillStyle = d.regYearColor || "#e2e8f0";
          ctx.font = `700 ${Math.round(sh * 0.27)}px "Oswald", monospace`;
          ctx.fillText(`${hiYear.slice(0, 6)}  KBH659`, 0, sh * 0.32, sw * 0.88);
        }
        ctx.restore();
      }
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

      // Bottom-right editable white Idaho Year + Month sticker (vertical blue Year + big bold blue Month + serial!)
      const idMonth = (d.regMonth !== undefined ? d.regMonth : "8").trim();
      const idYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (idMonth || idYear) {
        ctx.save();
        const sx = fx + fw * 0.796;
        const sy = fy + fh * 0.792;
        const sw = fw * 0.174;
        const sh = fh * 0.168;
        ctx.fillStyle = d.regYearBg || "#f1f5f9";
        ctx.strokeStyle = "rgba(15, 23, 42, 0.35)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(sx, sy, sw, sh, 6);
        ctx.fill();
        ctx.stroke();

        // Vertical blue Year on left of sticker
        if (idYear) {
          ctx.save();
          ctx.translate(sx + sw * 0.15, sy + sh * 0.52);
          ctx.rotate(-Math.PI / 2);
          ctx.fillStyle = d.regYearColor || "#2544d6";
          ctx.font = `800 ${Math.round(sh * 0.34)}px "Inter", Arial, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(idYear.slice(0, 4), 0, 0, sh * 0.84);
          ctx.restore();
        }
        // Big bold blue Month in center of sticker
        if (idMonth) {
          ctx.fillStyle = d.regMonthColor || "#2544d6";
          ctx.font = `800 ${Math.round(sh * (idMonth.length > 2 ? 0.48 : 0.74))}px "Inter", Arial, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(idMonth.slice(0, 4), sx + sw * 0.52, sy + sh * 0.54, sw * 0.42);
        }
        // Tiny boxed vertical serial on right edge of sticker
        ctx.strokeStyle = "#2544d6";
        ctx.lineWidth = 1;
        ctx.strokeRect(sx + sw * 0.77, sy + sh * 0.14, sw * 0.16, sh * 0.72);
        ctx.save();
        ctx.translate(sx + sw * 0.85, sy + sh * 0.5);
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = "#1e293b";
        ctx.font = `700 ${Math.round(sh * 0.16)}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("070893", 0, 0, sh * 0.68);
        ctx.restore();
        ctx.restore();
      }
      break;
    }

    case "IL": {
      // Illinois — Exact Land of Lincoln photo template: vivid azure sky fading to crisp white,
      // white Chicago Willis Tower skyline + prairie windmill + Springfield Capitol Dome, left engraved Lincoln portrait,
      // and top-right tilted golden-yellow editable Date sticker!
      const ilGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      ilGrad.addColorStop(0, c1);
      ilGrad.addColorStop(0.36, "#4ec0fa");
      ilGrad.addColorStop(0.68, "#d9effa");
      ilGrad.addColorStop(1, c2);
      ctx.fillStyle = ilGrad;
      ctx.fillRect(fx, fy, fw, fh);

      // White Chicago Willis Tower skyline (left-mid) & Springfield State Capitol Dome (right) silhouettes!
      ctx.save();
      ctx.fillStyle = "#f4f7fa";
      ctx.globalAlpha = Math.min(1, alpha * 0.94);
      // Willis Tower & twin antennas
      ctx.fillRect(fx + fw * 0.175, fy + fh * 0.2, fw * 0.036, fh * 0.65);
      ctx.fillRect(fx + fw * 0.184, fy + fh * 0.135, fw * 0.005, fh * 0.07);
      ctx.fillRect(fx + fw * 0.197, fy + fh * 0.135, fw * 0.005, fh * 0.07);
      // Downtown Chicago skyline blocks
      [
        [0.215, 0.042, 0.44], [0.26, 0.055, 0.56], [0.318, 0.048, 0.48],
        [0.37, 0.05, 0.42], [0.425, 0.045, 0.34],
      ].forEach(([rx, rw, rh]) => {
        ctx.fillRect(fx + fw * rx, fy + fh * (0.85 - rh), fw * rw, fh * rh);
      });
      // Subtle prairie windmill in center horizon
      ctx.strokeStyle = "rgba(148, 163, 184, 0.42)";
      ctx.lineWidth = Math.max(1.5, fh * 0.006);
      const wx = fx + fw * 0.515;
      const wy = fy + fh * 0.52;
      ctx.beginPath();
      ctx.moveTo(wx - fw * 0.015, fy + fh * 0.78);
      ctx.lineTo(wx, wy);
      ctx.lineTo(wx + fw * 0.015, fy + fh * 0.78);
      ctx.stroke();
      for (let b = 0; b < 10; b += 1) {
        const a = (b / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + Math.cos(a) * fh * 0.068, wy + Math.sin(a) * fh * 0.068);
        ctx.stroke();
      }
      // Springfield Illinois State Capitol Dome silhouette on right
      const cx = fx + fw * 0.775;
      ctx.beginPath();
      ctx.arc(cx, fy + fh * 0.46, fw * 0.072, Math.PI, 0);
      ctx.lineTo(cx + fw * 0.072, fy + fh * 0.85);
      ctx.lineTo(cx - fw * 0.072, fy + fh * 0.85);
      ctx.closePath();
      ctx.fill();
      // Capitol lantern cupola & spire
      ctx.fillRect(cx - fw * 0.018, fy + fh * 0.21, fw * 0.036, fh * 0.14);
      ctx.beginPath();
      ctx.arc(cx, fy + fh * 0.21, fw * 0.018, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(cx - fw * 0.003, fy + fh * 0.09, fw * 0.006, fh * 0.12);
      ctx.restore();

      // Engraved monochrome Abraham Lincoln portrait & dark charcoal suit peeking from left edge!
      ctx.save();
      const lx = fx + fw * 0.032;
      // Dark tailored suit coat & shoulders
      ctx.fillStyle = "#33312e";
      ctx.globalAlpha = alpha * 0.88;
      ctx.beginPath();
      ctx.moveTo(lx, fy + fh * 0.94);
      ctx.lineTo(lx, fy + fh * 0.74);
      ctx.quadraticCurveTo(lx + fw * 0.14, fy + fh * 0.66, lx + fw * 0.21, fy + fh * 0.82);
      ctx.lineTo(lx + fw * 0.238, fy + fh * 0.94);
      ctx.closePath();
      ctx.fill();
      // White dress shirt & bowtie
      ctx.fillStyle = "#e5e7eb";
      ctx.beginPath();
      ctx.moveTo(lx, fy + fh * 0.7);
      ctx.lineTo(lx + fw * 0.08, fy + fh * 0.72);
      ctx.lineTo(lx + fw * 0.04, fy + fh * 0.84);
      ctx.lineTo(lx, fy + fh * 0.82);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#4b4945";
      ctx.fillRect(lx, fy + fh * 0.72, fw * 0.045, fh * 0.045);

      // Engraved monochrome Lincoln head, tousled hair & iconic chin beard
      ctx.fillStyle = "#78756f";
      ctx.globalAlpha = alpha * 0.82;
      ctx.beginPath();
      ctx.ellipse(lx + fw * 0.042, fy + fh * 0.36, fw * 0.068, fh * 0.23, -0.05, 0, Math.PI * 2);
      ctx.fill();
      // Pale engraved lit face highlight
      ctx.fillStyle = "#e6e8ea";
      ctx.globalAlpha = alpha * 0.9;
      ctx.beginPath();
      ctx.ellipse(lx + fw * 0.036, fy + fh * 0.42, fw * 0.052, fh * 0.17, 0.02, 0, Math.PI * 2);
      ctx.fill();
      // Iconic beard, brow & eye engraving lines
      ctx.fillStyle = "#52504c";
      ctx.globalAlpha = alpha * 0.76;
      ctx.beginPath();
      ctx.arc(lx + fw * 0.042, fy + fh * 0.56, fw * 0.046, 0.1, Math.PI - 0.1);
      ctx.fill();
      ctx.fillRect(lx + fw * 0.02, fy + fh * 0.38, fw * 0.042, fh * 0.022);
      ctx.beginPath();
      ctx.arc(lx + fw * 0.046, fy + fh * 0.415, fw * 0.008, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.92);

      // Top-right editable tilted golden-yellow Illinois Date sticker (default: 08-26)
      const ilYear = (d.regYear !== undefined ? d.regYear : "08-26").trim();
      if (ilYear) {
        ctx.save();
        const sx = fx + fw * 0.893;
        const sy = fy + fh * 0.156;
        const sw = fw * 0.136;
        const sh = fh * 0.168;
        ctx.translate(sx, sy);
        ctx.rotate(-0.075);
        ctx.fillStyle = d.regYearBg || "#facc15";
        ctx.shadowColor = "rgba(0,0,0,0.16)";
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.roundRect(-sw / 2, -sh / 2, sw, sh, 3);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = d.regYearColor || "#111827";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.round(sh * 0.16)}px Arial, sans-serif`;
        ctx.fillText("AN51743", 0, -sh * 0.34, sw * 0.86);
        ctx.font = `800 ${Math.round(sh * 0.46)}px "Oswald", Arial, sans-serif`;
        ctx.fillText(ilYear.slice(0, 6), 0, sh * 0.02, sw * 0.88);
        ctx.font = `700 ${Math.round(sh * 0.15)}px monospace`;
        ctx.fillText("8HBC29787", 0, sh * 0.35, sw * 0.86);
        ctx.restore();
      }
      break;
    }

    case "IN": {
      // Indiana — Exact Covered Bridge photo template: soft pale-blue sky with wispy clouds,
      // lush green creek banks & pines, iconic crimson-red Indiana covered bridge over a winding blue creek,
      // top-left editable date "10-28", top-right editable year "26", and bottom-right white county badge "64"!
      const inSky = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      inSky.addColorStop(0, c1);
      inSky.addColorStop(0.28, "#cce4ef");
      inSky.addColorStop(0.55, c2);
      inSky.addColorStop(1, "#f6f9fb");
      ctx.fillStyle = inSky;
      ctx.fillRect(fx, fy, fw, fh);

      // Soft wispy sky clouds
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.78;
      [[0.23, 0.13, 0.045, 0.015], [0.74, 0.09, 0.045, 0.016], [0.79, 0.17, 0.055, 0.018]].forEach(([rx, ry, rw, rh]) => {
        ctx.beginPath();
        ctx.ellipse(fx + fw * rx, fy + fh * ry, fw * rw, fh * rh, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Misty background trees on left & right of covered bridge
      ctx.save();
      ctx.fillStyle = "#9abaa4";
      ctx.globalAlpha = alpha * 0.72;
      [[0.11, 0.81, 0.085], [0.2, 0.83, 0.075], [0.29, 0.79, 0.068], [0.7, 0.8, 0.068], [0.77, 0.82, 0.055], [0.85, 0.8, 0.065]].forEach(([rx, ry, rr]) => {
        ctx.beginPath();
        ctx.arc(fx + fw * rx, fy + fh * ry, fh * rr * scale, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Sparkling light-blue creek flowing beneath the bridge
      ctx.save();
      ctx.fillStyle = "#9bd0eb";
      ctx.globalAlpha = alpha * 0.9;
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.34, fy + fh * 0.98);
      ctx.quadraticCurveTo(fx + fw * 0.48, fy + fh * 0.84, fx + fw * 0.56, fy + fh * 0.98);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Iconic Crimson-Red Indiana Covered Bridge centered at bottom!
      ctx.save();
      const bx = fx + fw * 0.29;
      const bw = fw * 0.37;
      const by = fy + fh * 0.745;
      const bh = fh * 0.145;
      // Stone bridge piers
      ctx.fillStyle = "#64748b";
      ctx.fillRect(bx + bw * 0.22, by + bh * 0.78, bw * 0.07, fh * 0.09);
      ctx.fillRect(bx + bw * 0.7, by + bh * 0.78, bw * 0.07, fh * 0.09);
      // Red timber covered bridge body
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(bx + bw * 0.02, by + bh * 0.26, bw * 0.96, bh * 0.72);
      // Open upper timber lattice truss gallery
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(bx + bw * 0.08, by + bh * 0.28, bw * 0.84, bh * 0.22);
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = Math.max(1.2, fh * 0.005);
      for (let t = 0; t < 12; t += 1) {
        const tx1 = bx + bw * (0.08 + (t / 12) * 0.84);
        const tx2 = bx + bw * (0.08 + ((t + 1) / 12) * 0.84);
        ctx.beginPath();
        ctx.moveTo(tx1, by + bh * 0.5);
        ctx.lineTo((tx1 + tx2) / 2, by + bh * 0.28);
        ctx.lineTo(tx2, by + bh * 0.5);
        ctx.stroke();
      }
      // Sloped grey shingled roof
      ctx.fillStyle = "#d1d5db";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = Math.max(1.5, fh * 0.006);
      ctx.beginPath();
      ctx.moveTo(bx, by + bh * 0.28);
      ctx.lineTo(bx + bw * 0.02, by);
      ctx.lineTo(bx + bw * 0.98, by);
      ctx.lineTo(bx + bw, by + bh * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Deep forest-green foreground riverbanks & framing evergreen trees on left & right flanks
      ctx.save();
      ctx.fillStyle = "#206638";
      ctx.globalAlpha = Math.min(1, alpha * 0.96);
      // Left bank
      ctx.beginPath();
      ctx.moveTo(fx, fy + fh);
      ctx.lineTo(fx, fy + fh * 0.86);
      ctx.quadraticCurveTo(fx + fw * 0.24, fy + fh * 0.84, fx + fw * 0.4, fy + fh);
      ctx.closePath();
      ctx.fill();
      // Right bank
      ctx.beginPath();
      ctx.moveTo(fx + fw, fy + fh);
      ctx.lineTo(fx + fw, fy + fh * 0.82);
      ctx.quadraticCurveTo(fx + fw * 0.72, fy + fh * 0.84, fx + fw * 0.56, fy + fh);
      ctx.closePath();
      ctx.fill();
      drawPineTree(ctx, fx + fw * 0.028, fy + fh * 0.92, fh * 0.42 * scale, "#1d5c32", 0.95);
      drawPineTree(ctx, fx + fw * 0.97, fy + fh * 0.92, fh * 0.46 * scale, "#1d5c32", 0.95);
      ctx.restore();

      // Bottom-right white Indiana county badge ("64")
      ctx.save();
      const cbX = fx + fw * 0.83;
      const cbY = fy + fh * 0.79;
      const cbW = fw * 0.135;
      const cbH = fh * 0.19;
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.roundRect(cbX, cbY, cbW, cbH, 8);
      ctx.fill();
      ctx.fillStyle = "#1b3564";
      ctx.font = `800 ${Math.round(cbH * 0.68)}px "Inter", Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("64", cbX + cbW * 0.5, cbY + cbH * 0.54);
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.75);

      // Top-left editable navy expiration Month-Day (default: 10-28)
      const inMonth = (d.regMonth !== undefined ? d.regMonth : "10-28").trim();
      if (inMonth) {
        ctx.save();
        ctx.fillStyle = d.regMonthColor || "#1b3564";
        ctx.font = `700 ${Math.round(fh * 0.135)}px "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(inMonth.slice(0, 6), fx + fw * 0.095, fy + fh * 0.135, fw * 0.16);
        ctx.restore();
      }

      // Top-right editable navy Year (default: 26)
      const inYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (inYear) {
        ctx.save();
        if (d.regYearBg) {
          ctx.fillStyle = d.regYearBg;
          ctx.fillRect(fx + fw * 0.83, fy + fh * 0.06, fw * 0.125, fh * 0.145);
        }
        ctx.fillStyle = d.regYearColor || "#1b3564";
        ctx.font = `800 ${Math.round(fh * 0.145)}px "Inter", "Oswald", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(inYear.slice(0, 6), fx + fw * 0.892, fy + fh * 0.135, fw * 0.13);
        ctx.restore();
      }
      break;
    }

    case "IA": {
      // Iowa — Exact photo template: vibrant azure sky fading smoothly into crisp white,
      // soft white Des Moines city skyline silhouette behind IOWA, warm-grey engraved barn & twin domed silos on right,
      // center faint security thread, and bottom-left editable Date sticker (bottom text defaults to "HAWKEYE STREET"!)
      const iaSky = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      iaSky.addColorStop(0, c1);
      iaSky.addColorStop(0.24, "#4aaee3");
      iaSky.addColorStop(0.45, c2);
      iaSky.addColorStop(1, "#dfe5ea");
      ctx.fillStyle = iaSky;
      ctx.fillRect(fx, fy, fw, fh);

      // Soft pale-white city skyline silhouette behind IOWA
      ctx.save();
      ctx.fillStyle = "#e8f2f8";
      ctx.globalAlpha = alpha * 0.72;
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.28, fy + fh * 0.6);
      ctx.lineTo(fx + fw * 0.28, fy + fh * 0.22);
      ctx.lineTo(fx + fw * 0.36, fy + fh * 0.17);
      ctx.lineTo(fx + fw * 0.42, fy + fh * 0.22);
      ctx.lineTo(fx + fw * 0.42, fy + fh * 0.27);
      ctx.lineTo(fx + fw * 0.56, fy + fh * 0.27);
      ctx.lineTo(fx + fw * 0.56, fy + fh * 0.16);
      ctx.lineTo(fx + fw * 0.7, fy + fh * 0.16);
      ctx.lineTo(fx + fw * 0.7, fy + fh * 0.28);
      ctx.lineTo(fx + fw * 0.74, fy + fh * 0.28);
      ctx.lineTo(fx + fw * 0.79, fy + fh * 0.21);
      ctx.lineTo(fx + fw * 0.85, fy + fh * 0.28);
      ctx.lineTo(fx + fw * 0.85, fy + fh * 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Subtle vertical wavy security thread down center of Iowa plate
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
      ctx.lineWidth = Math.max(1.2, fw * 0.003);
      ctx.beginPath();
      for (let i = 0; i <= 32; i += 1) {
        const t = i / 32;
        const x = fx + fw * 0.49 + Math.sin(t * Math.PI * 8) * fw * 0.012;
        const y = fy + fh * (0.04 + t * 0.92);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Warm-grey engraved rural Iowa farmstead (barn center + twin domed grain silos on right flank!)
      ctx.save();
      ctx.strokeStyle = "#8a857c";
      ctx.fillStyle = "#9e9990";
      ctx.globalAlpha = alpha * 0.58;
      // Horizon farm field contour
      ctx.lineWidth = Math.max(1.4, fh * 0.005);
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.18, fy + fh * 0.79);
      ctx.quadraticCurveTo(fx + fw * 0.5, fy + fh * 0.74, fx + fw * 0.96, fy + fh * 0.79);
      ctx.stroke();

      // Classic gambrel barn in center-bottom
      drawBarn(ctx, fx + fw * 0.49, fy + fh * 0.77, fw * 0.11 * scale, fh * 0.18 * scale, "#8a857c", alpha * 0.52);

      // Tall iconic twin domed farm silos on right flank
      const drawSilo = (sx, sw, topY, botY) => {
        ctx.strokeStyle = "#8a857c";
        ctx.lineWidth = Math.max(1.6, fh * 0.006);
        ctx.strokeRect(sx, topY, sw, botY - topY);
        ctx.beginPath();
        ctx.arc(sx + sw / 2, topY, sw / 2, Math.PI, 0);
        ctx.stroke();
        // Horizontal silo hoop bands
        for (let b = 1; b <= 6; b += 1) {
          const by = topY + ((botY - topY) * b) / 7;
          ctx.beginPath();
          ctx.moveTo(sx, by);
          ctx.lineTo(sx + sw, by);
          ctx.stroke();
        }
      };
      drawSilo(fx + fw * 0.855, fw * 0.068 * scale, fy + fh * 0.42, fy + fh * 0.79);
      drawSilo(fx + fw * 0.805, fw * 0.052 * scale, fy + fh * 0.46, fy + fh * 0.79);
      // Outbuilding shed on far right
      ctx.strokeRect(fx + fw * 0.86, fy + fh * 0.71, fw * 0.105, fh * 0.085);
      ctx.restore();

      drawStampedAluminumRim(ctx, fx, fy, fw, fh, alpha * 0.88);

      // Bottom-left editable Iowa registration sticker well (silver metallic base + editable Date!)
      const iaYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      ctx.save();
      const yx = fx + fw * 0.052;
      const yy = fy + fh * 0.785;
      const yw = fw * 0.125;
      const yh = fh * 0.155;
      ctx.fillStyle = d.regYearBg || (iaYear ? "#0b2278" : "#9ca3af");
      ctx.beginPath();
      ctx.roundRect(yx, yy, yw, yh, 5);
      ctx.fill();
      if (iaYear) {
        ctx.fillStyle = d.regYearColor || "#ffffff";
        ctx.font = `700 ${Math.round(yh * 0.2)}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("IOWA", yx + yw * 0.5, yy + yh * 0.24, yw * 0.86);
        ctx.font = `800 ${Math.round(yh * 0.56)}px "Oswald", Arial, sans-serif`;
        ctx.fillText(iaYear.slice(0, 6), yx + yw * 0.5, yy + yh * 0.66, yw * 0.86);
      }
      ctx.restore();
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

      // Top-right editable white Month sticker (default: MAR)
      const ksMonth = (d.regMonth !== undefined ? d.regMonth : "MAR").trim();
      if (ksMonth) {
        ctx.save();
        const mx = fx + fw * 0.826;
        const my = fy + fh * 0.054;
        const mw = fw * 0.128;
        const mh = fh * 0.132;
        ctx.fillStyle = "#f4f6f8";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.55)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(mx, my, mw, mh, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = d.regMonthColor || "#0b0d12";
        ctx.font = `700 ${Math.round(mh * 0.76)}px "Oswald", "Arial Narrow", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ksMonth.slice(0, 6), mx + mw * 0.5, my + mh * 0.54, mw * 0.88);
        ctx.restore();
      }

      // Top-right editable bright yellow Year/Date sticker right below MAR (default: 03)
      const ksYear = (d.regYear !== undefined ? d.regYear : "03").trim();
      if (ksYear) {
        ctx.save();
        const yx = fx + fw * 0.814;
        const yy = fy + fh * 0.196;
        const yw = fw * 0.134;
        const yh = fh * 0.136;
        ctx.fillStyle = d.regYearBg || "#facc15";
        ctx.strokeStyle = "rgba(161, 98, 7, 0.55)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(yx, yy, yw, yh, 5);
        ctx.fill();
        ctx.stroke();

        // Vertical tiny AUTO on left & KANSAS on right
        ctx.fillStyle = d.regYearColor || "#0b0d12";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.save();
        ctx.translate(yx + yw * 0.11, yy + yh * 0.5);
        ctx.rotate(Math.PI / 2);
        ctx.font = `800 ${Math.round(yh * 0.2)}px Arial, sans-serif`;
        ctx.fillText("AUTO", 0, 0, yh * 0.85);
        ctx.restore();

        ctx.save();
        ctx.translate(yx + yw * 0.9, yy + yh * 0.5);
        ctx.rotate(Math.PI / 2);
        ctx.font = `800 ${Math.round(yh * 0.17)}px Arial, sans-serif`;
        ctx.fillText("KANSAS", 0, 0, yh * 0.85);
        ctx.restore();

        // Bold Year/Date + serial number
        ctx.font = `800 ${Math.round(yh * 0.54)}px "Inter", "Oswald", Arial, sans-serif`;
        ctx.fillText(ksYear.slice(0, 6), yx + yw * 0.5, yy + yh * 0.36, yw * 0.62);
        ctx.font = `800 ${Math.round(yh * 0.24)}px monospace`;
        ctx.fillText("1051911", yx + yw * 0.5, yy + yh * 0.78, yw * 0.68);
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

      // Bottom-right editable tilted Kentucky registration sticker (KY 98 | 11 | N828890)
      const kyYear = (d.regYear !== undefined ? d.regYear : "98").trim();
      const kyMonth = (d.regMonth !== undefined ? d.regMonth : "11").trim();
      if (kyYear || kyMonth) {
        ctx.save();
        const sx = fx + fw * 0.882;
        const sy = fy + fh * 0.865;
        const sw = fw * 0.122;
        const sh = fh * 0.155;
        ctx.translate(sx, sy);
        ctx.rotate(0.055);
        // Subtle red under-sticker edge peeking on top-right just like Pic 2!
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(-sw * 0.44, -sh * 0.54, sw * 0.98, sh * 0.94);

        // Main royal-blue Kentucky decal frame
        ctx.fillStyle = d.regYearBg || "#0a429e";
        ctx.fillRect(-sw / 2, -sh / 2, sw, sh);

        // Top-left KY + Year
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = d.regYearColor || "#f8fafc";
        ctx.font = `700 ${Math.round(sh * 0.18)}px Arial, sans-serif`;
        ctx.fillText("KY", -sw * 0.31, -sh * 0.31);
        if (kyYear) {
          ctx.font = `800 ${Math.round(sh * 0.2)}px "Inter", Arial, sans-serif`;
          ctx.fillText(kyYear.slice(0, 4), -sw * 0.31, -sh * 0.11, sw * 0.32);
        }

        // Top-right bold Month ("11")
        if (kyMonth) {
          ctx.fillStyle = d.regMonthColor || "#ffffff";
          ctx.font = `800 ${Math.round(sh * (kyMonth.length > 2 ? 0.36 : 0.48))}px "Inter", "Oswald", Arial, sans-serif`;
          ctx.fillText(kyMonth.slice(0, 4), sw * 0.16, -sh * 0.16, sw * 0.56);
        }

        // Bottom white serial strip ("N828890")
        ctx.fillStyle = "#f1f5f9";
        ctx.fillRect(-sw * 0.42, sh * 0.08, sw * 0.84, sh * 0.34);
        ctx.fillStyle = "#111827";
        ctx.font = `700 ${Math.round(sh * 0.24)}px monospace`;
        ctx.fillText("N828890", 0, sh * 0.26, sw * 0.8);
        ctx.restore();
      }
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

      // Bottom-right editable white Louisiana registration sticker (vertical APR + LOUISIANA + 12 + NNR611)
      const laMonth = (d.regMonth !== undefined ? d.regMonth : "APR").trim();
      const laYear = (d.regYear !== undefined ? d.regYear : "12").trim();
      if (laMonth || laYear) {
        ctx.save();
        const sx = fx + fw * 0.818;
        const sy = fy + fh * 0.758;
        const sw = fw * 0.13;
        const sh = fh * 0.178;
        ctx.fillStyle = d.regYearBg || "#eef1f5";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.52)";
        ctx.lineWidth = Math.max(1.2, fh * 0.004);
        ctx.beginPath();
        ctx.roundRect(sx, sy, sw, sh, 5);
        ctx.fill();
        ctx.stroke();

        // Vertically stacked Month letters ("A / P / R") along the left edge of the sticker
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        if (laMonth) {
          const letters = laMonth.slice(0, 4).split("");
          ctx.fillStyle = d.regMonthColor || "#0f2347";
          ctx.font = `800 ${Math.round(sh * 0.27)}px "Oswald", Arial, sans-serif`;
          letters.forEach((ch, idx) => {
            const ly = sy + sh * (0.28 + idx * (0.56 / Math.max(2, letters.length - 1)));
            ctx.fillText(ch, sx + sw * 0.16, ly);
          });
        }

        // Top-right tiny "LOUISIANA" + huge bold Year ("12") + bottom serial ("NNR611")
        ctx.fillStyle = d.regYearColor || "#0f2347";
        ctx.font = `800 ${Math.round(sh * 0.14)}px Arial, sans-serif`;
        ctx.fillText("LOUISIANA", sx + sw * 0.58, sy + sh * 0.17, sw * 0.68);
        if (laYear) {
          ctx.font = `800 ${Math.round(sh * (laYear.length > 2 ? 0.36 : 0.54))}px "Inter", "Oswald", Arial, sans-serif`;
          ctx.fillText(laYear.slice(0, 6), sx + sw * 0.58, sy + sh * 0.53, sw * 0.66);
        }
        ctx.font = `700 ${Math.round(sh * 0.15)}px monospace`;
        ctx.fillText("NNR611", sx + sw * 0.58, sy + sh * 0.87, sw * 0.66);
        ctx.restore();
      }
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

      // Top-right editable white Maine Month sticker (default: OCT + serial 0216739)
      const meMonth = (d.regMonth !== undefined ? d.regMonth : "OCT").trim();
      if (meMonth) {
        ctx.save();
        const mx = fx + fw * 0.851;
        const my = fy + fh * 0.032;
        const mw = fw * 0.128;
        const mh = fh * 0.172;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = d.regMonthColor || "#0b0d12";
        ctx.font = `700 ${Math.round(mh * (meMonth.length > 3 ? 0.48 : 0.64))}px "Oswald", "Arial Narrow", sans-serif`;
        ctx.fillText(meMonth.slice(0, 6), mx + mw * 0.5, my + mh * 0.44, mw * 0.86);
        ctx.font = `700 ${Math.round(mh * 0.19)}px monospace`;
        ctx.fillText("0216739", mx + mw * 0.5, my + mh * 0.84, mw * 0.86);
        ctx.restore();
      }

      // Bottom-right editable red Maine Year/Date sticker (default: MAINE + 04 + serial 0922274)
      const meYear = (d.regYear !== undefined ? d.regYear : "04").trim();
      if (meYear || d.regYearBg) {
        ctx.save();
        const yx = fx + fw * 0.854;
        const yy = fy + fh * 0.82;
        const yw = fw * 0.125;
        const yh = fh * 0.149;
        if (d.regYearBg) {
          ctx.fillStyle = d.regYearBg;
          ctx.beginPath();
          ctx.roundRect(yx + 1, yy + 1, yw - 2, yh - 2, 6);
          ctx.fill();
        }
        if (meYear) {
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = d.regYearColor || "#0b0d12";
          ctx.font = `800 ${Math.round(yh * 0.21)}px "Inter", Arial, sans-serif`;
          ctx.fillText("MAINE", yx + yw * 0.5, yy + yh * 0.19, yw * 0.82);

          // Wide bold Maine year digits ("04") matching Pic 2
          ctx.save();
          ctx.translate(yx + yw * 0.5, yy + yh * 0.54);
          ctx.scale(meYear.length <= 2 ? 1.24 : 1, 1);
          ctx.font = `900 ${Math.round(yh * (meYear.length > 2 ? 0.36 : 0.46))}px "Inter", "Arial Black", sans-serif`;
          ctx.fillText(meYear.slice(0, 6), 0, 0, yw * (meYear.length <= 2 ? 0.68 : 0.84));
          ctx.restore();

          ctx.font = `700 ${Math.round(yh * 0.2)}px monospace`;
          ctx.fillText("0922274", yx + yw * 0.5, yy + yh * 0.86, yw * 0.84);
        }
        ctx.restore();
      }
      break;
    }

    case "MD": {
      // Maryland — Unmistakable iconic Calvert gold-and-black diagonal checks & Crossland red-and-white heraldic bottom banner!
      const bandH = fh * 0.18;
      ctx.save();
      ctx.globalAlpha = alpha * 0.82;
      // Top-left & bottom-right Calvert black/gold diagonal checks
      const tileW = fw * 0.075;
      for (let i = 0; i < 7; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? "#facc15" : "#0f172a";
        ctx.fillRect(fx + i * tileW, fy + fh - bandH, tileW + 1, bandH * 0.5);
        ctx.fillStyle = i % 2 === 0 ? "#0f172a" : "#facc15";
        ctx.fillRect(fx + i * tileW, fy + fh - bandH * 0.5, tileW + 1, bandH * 0.5);
      }
      // Bottom-right Crossland crimson & white quartered blocks
      for (let i = 7; i < 14; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? "#dc2626" : "#ffffff";
        ctx.fillRect(fx + i * tileW, fy + fh - bandH, tileW + 1, bandH * 0.5);
        ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#dc2626";
        ctx.fillRect(fx + i * tileW, fy + fh - bandH * 0.5, tileW + 1, bandH * 0.5);
      }
      // Subtle heraldic shield watermark in center
      ctx.fillStyle = "#facc15";
      ctx.globalAlpha = alpha * 0.14;
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.38, fy + fh * 0.24);
      ctx.lineTo(fx + fw * 0.62, fy + fh * 0.24);
      ctx.lineTo(fx + fw * 0.62, fy + fh * 0.56);
      ctx.quadraticCurveTo(fx + fw * 0.5, fy + fh * 0.78, fx + fw * 0.38, fy + fh * 0.56);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, "#dc2626", alpha * 0.65, "band");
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

      // Top-left editable crimson month text printed cleanly left of top-left mounting slot (default: FEB)
      const maMonth = (d.regMonth !== undefined ? d.regMonth : "FEB").trim();
      if (maMonth) {
        ctx.save();
        ctx.fillStyle = d.regMonthColor || "#b8141a";
        ctx.font = `700 ${Math.round(fh * 0.128)}px "Inter", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(maMonth.slice(0, 6), fx + fw * 0.102, fy + fh * 0.145, fw * 0.125);
        ctx.restore();
      }

      // Top-right editable golden-yellow slightly tilted Massachusetts registration sticker (default: 26)
      const maYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (maYear) {
        ctx.save();
        const sx = fx + fw * 0.892;
        const sy = fy + fh * 0.15;
        const sw = fw * 0.128;
        const sh = fh * 0.22;
        ctx.translate(sx, sy);
        ctx.rotate(0.065);
        ctx.fillStyle = d.regYearBg || "#d9ad07";
        ctx.shadowColor = "rgba(0,0,0,0.16)";
        ctx.shadowBlur = 4;
        ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
        ctx.shadowBlur = 0;
        ctx.fillStyle = d.regYearColor || "#111827";
        ctx.font = `700 ${Math.round(sh * 0.14)}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Massachusetts", 0, -sh * 0.3, sw * 0.9);
        ctx.font = `800 ${Math.round(sh * 0.56)}px "Oswald", Arial, sans-serif`;
        ctx.fillText(maYear.slice(0, 6), 0, sh * 0.15, sw * 0.85);
        ctx.restore();
      }
      break;
    }

    case "MI": {
      // Michigan — Pure Michigan Mackinac Bridge spanning Great Lakes turquoise & cobalt waters
      drawSunburst(ctx, fx + fw * 0.5, fy + fh * 0.44, fh * 0.36 * scale, "#bae6fd", alpha * 0.55, 12);
      drawSuspensionBridge(ctx, fx, fy, fw, fh, "#0369a1", alpha * 0.36, { deckY: 0.74, towerTop: 0.28, t1: 0.26, t2: 0.74 });
      drawWaveBand(ctx, fx, fy, fw, fh, 0.78, 0.024, 3.5, 0.4, "#38bdf8", alpha * 0.4);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.88, 0.02, 4, 1.9, "#0284c7", alpha * 0.5);
      break;
    }

    case "MN": {
      // Minnesota — 10,000 Lakes Northwoods pine shoreline + glassy cerulean lake reflections & canoe silhouette
      drawWaveBand(ctx, fx, fy, fw, fh, 0.73, 0.024, 3, 0.5, "#38bdf8", alpha * 0.42);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.85, 0.018, 4.2, 2.2, "#0369a1", alpha * 0.48);
      for (let i = 0; i < 5; i += 1) {
        drawPineTree(ctx, fx + fw * (0.05 + i * 0.04), fy + fh * 0.76, fh * (0.34 - i * 0.03), "#14532d", alpha * 0.55);
        drawPineTree(ctx, fx + fw * (0.95 - i * 0.04), fy + fh * 0.76, fh * (0.34 - i * 0.03), "#14532d", alpha * 0.55);
      }
      // North Star emblem top center-right
      ctx.save();
      ctx.fillStyle = "#0369a1";
      ctx.globalAlpha = alpha * 0.28;
      drawStar(ctx, fx + fw * 0.5, fy + fh * 0.46, fh * 0.16 * scale, fh * 0.05 * scale, 4);
      ctx.fill();
      ctx.restore();
      break;
    }

    case "MS": {
      // Mississippi — Luminous blooming white-and-gold Magnolia blossom centered on warm golden-cream river sky
      drawBlossom(ctx, fx + fw * 0.5, fy + fh * 0.52, fh * 0.36 * scale, "#ffffff", "#f59e0b", 8, alpha * 0.72);
      drawBlossom(ctx, fx + fw * 0.5, fy + fh * 0.52, fh * 0.26 * scale, "#fef3c7", "#b45309", 8, alpha * 0.55);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.85, 0.024, 3, 0.4, "#1e3a8a", alpha * 0.24);
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, "#ca8a04", alpha * 0.65, "double");
      break;
    }

    case "MO": {
      // Missouri — Iconic soaring St. Louis Gateway Arch over Mississippi River waves & red-white-blue ribbon
      const cx = fx + fw * 0.5;
      const base = fy + fh * 0.86;
      ctx.save();
      ctx.strokeStyle = "#64748b";
      ctx.globalAlpha = alpha * 0.34;
      ctx.lineWidth = Math.max(8, fh * 0.045 * scale);
      ctx.beginPath();
      ctx.moveTo(cx - fw * 0.2, base);
      ctx.bezierCurveTo(cx - fw * 0.13, fy + fh * 0.16, cx + fw * 0.13, fy + fh * 0.16, cx + fw * 0.2, base);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.48;
      ctx.lineWidth = Math.max(3, fh * 0.015);
      ctx.stroke();
      ctx.restore();
      drawWaveBand(ctx, fx, fy, fw, fh, 0.83, 0.022, 3, 0.3, "#1d4ed8", alpha * 0.34);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.91, 0.018, 3, 1.5, "#dc2626", alpha * 0.38);
      break;
    }

    case "MT": {
      // Montana — Iconic Big Sky Country Glacier National Park peaks + vast alpine cobalt sky + pine ridge
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.78], [0.14, 0.44], [0.27, 0.68], [0.44, 0.38], [0.6, 0.65], [0.76, 0.42], [0.9, 0.64], [1, 0.72]],
        "#1e3a8a", alpha * 0.34, "#ffffff"
      );
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.88], [0.22, 0.68], [0.46, 0.82], [0.72, 0.64], [1, 0.84]],
        "#1d4ed8", alpha * 0.26
      );
      for (let i = 0; i < 8; i += 1) {
        drawPineTree(ctx, fx + fw * (0.05 + i * 0.125), fy + fh * 0.99, fh * (0.2 + (i % 2) * 0.08), "#0f172a", alpha * 0.36);
      }
      break;
    }

    case "NE": {
      // Nebraska — Iconic Chimney Rock spire silhouette against glowing golden-amber prairie sunrise
      drawSunburst(ctx, fx + fw * 0.72, fy + fh * 0.42, fh * 0.36 * scale, "#fde047", alpha * 0.58, 12);
      // Chimney Rock silhouette on left
      ctx.save();
      ctx.fillStyle = "#92400e";
      ctx.globalAlpha = alpha * 0.38;
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.04, fy + fh * 0.88);
      ctx.lineTo(fx + fw * 0.14, fy + fh * 0.68);
      ctx.lineTo(fx + fw * 0.155, fy + fh * 0.4);
      ctx.lineTo(fx + fw * 0.175, fy + fh * 0.4);
      ctx.lineTo(fx + fw * 0.19, fy + fh * 0.68);
      ctx.lineTo(fx + fw * 0.3, fy + fh * 0.88);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      drawWaveBand(ctx, fx, fy, fw, fh, 0.82, 0.03, 2.4, 0.5, "#ca8a04", alpha * 0.4);
      break;
    }

    case "NV": {
      // Nevada — Dramatic Sierra Nevada sunset desert ridges + silver-blue alpine twilight & glowing Battle Born star
      const nvGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      nvGrad.addColorStop(0, c1);
      nvGrad.addColorStop(0.52, c2);
      nvGrad.addColorStop(1, "#0369a1");
      ctx.fillStyle = nvGrad;
      ctx.fillRect(fx, fy, fw, fh);

      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.78], [0.2, 0.52], [0.38, 0.72], [0.58, 0.48], [0.78, 0.7], [0.92, 0.54], [1, 0.76]],
        "#0c4a6e", alpha * 0.38, "#fef3c7"
      );
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.45;
      drawStar(ctx, fx + fw * 0.13, fy + fh * 0.28, fh * 0.08 * scale, fh * 0.034 * scale, 5);
      ctx.fill();
      ctx.restore();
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

      // Bottom-left editable white month decal (default: "2")
      const nhMonth = (d.regMonth !== undefined ? d.regMonth : "2").trim();
      if (nhMonth) {
        ctx.save();
        const mlX = fx + fw * 0.044;
        const mlY = fy + fh * 0.755;
        const mlW = fw * 0.086;
        const mlH = fh * 0.18;
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.45)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.fillRect(mlX, mlY, mlW, mlH);
        ctx.strokeRect(mlX, mlY, mlW, mlH);
        ctx.fillStyle = d.regMonthColor || "#275d38";
        ctx.font = `800 ${Math.round(mlH * (nhMonth.length > 2 ? 0.4 : 0.62))}px "Inter", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(nhMonth.slice(0, 6), mlX + mlW * 0.5, mlY + mlH * 0.52, mlW * 0.86);
        ctx.font = `700 ${Math.round(mlH * 0.13)}px Arial, sans-serif`;
        ctx.fillText("NEW HAMPSHIRE", mlX + mlW * 0.5, mlY + mlH * 0.89, mlW * 0.9);
        ctx.restore();
      }

      // Bottom-right editable golden-amber year decal (default: "2026")
      const nhYear = (d.regYear !== undefined ? d.regYear : "2026").trim();
      if (nhYear) {
        ctx.save();
        const yrX = fx + fw * 0.864;
        const yrY = fy + fh * 0.745;
        const yrW = fw * 0.092;
        const yrH = fh * 0.185;
        ctx.fillStyle = d.regYearBg || "#dfc053";
        ctx.strokeStyle = "rgba(146, 64, 14, 0.38)";
        ctx.lineWidth = Math.max(1, fh * 0.004);
        ctx.fillRect(yrX, yrY, yrW, yrH);
        ctx.strokeRect(yrX, yrY, yrW, yrH);
        ctx.fillStyle = d.regYearColor || "#292524";
        ctx.font = `700 ${Math.round(yrH * 0.13)}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("NEW HAMPSHIRE", yrX + yrW * 0.5, yrY + yrH * 0.16, yrW * 0.9);
        ctx.font = `700 ${Math.round(yrH * 0.45)}px "Oswald", Arial, sans-serif`;
        ctx.fillText(nhYear.slice(0, 6), yrX + yrW * 0.5, yrY + yrH * 0.52, yrW * 0.86);
        ctx.font = `600 ${Math.round(yrH * 0.16)}px monospace`;
        ctx.fillText("0122325", yrX + yrW * 0.5, yrY + yrH * 0.84, yrW * 0.88);
        ctx.restore();
      }
      break;
    }

    case "NJ": {
      // New Jersey — Iconic Garden State pale-gold vertical fade + Atlantic Cape May Lighthouse & garden contours
      const njGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      njGrad.addColorStop(0, c1);
      njGrad.addColorStop(0.55, c2);
      njGrad.addColorStop(1, "#ffffff");
      ctx.fillStyle = njGrad;
      ctx.fillRect(fx, fy, fw, fh);

      drawLighthouse(ctx, fx + fw * 0.88, fy + fh * 0.88, fh * 0.5 * scale, "#ffffff", "#ca8a04", "#fef08a", alpha * 0.55);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.85, 0.02, 3.2, 0.4, "#0284c7", alpha * 0.22);
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, "#ca8a04", alpha * 0.55, "line");
      break;
    }

    case "NM": {
      // New Mexico — Iconic Turquoise / Sunburst plate with unmistakable bold Zia Sun symbol & Southwest desert border!
      const cx = fx + fw * 0.5;
      const cy = fy + fh * 0.52;
      const r = fh * 0.14 * scale;
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha * 0.48;
      ctx.lineWidth = Math.max(4, fh * 0.02);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // 4 cardinal groups of 4 Zia rays
      [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((dir) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(dir);
        [-1.5, -0.5, 0.5, 1.5].forEach((offset, idx) => {
          const rayLen = idx === 1 || idx === 2 ? r * 1.9 : r * 1.48;
          ctx.lineWidth = Math.max(3, fh * 0.015);
          ctx.beginPath();
          ctx.moveTo(r * 1.12, offset * fh * 0.036);
          ctx.lineTo(r + rayLen, offset * fh * 0.036);
          ctx.stroke();
        });
        ctx.restore();
      });
      // Southwest stepped geometric corner border
      ctx.lineWidth = Math.max(2.5, fh * 0.011);
      ctx.strokeRect(fx + fw * 0.026, fy + fh * 0.05, fw * 0.948, fh * 0.9);
      ctx.restore();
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

      // Top-right iconic teal NC registration sticker with white North Carolina state silhouette & editable Date!
      const ncYear = (d.regYear !== undefined ? d.regYear : "26").trim();
      if (ncYear) {
        ctx.save();
        const yx = fx + fw * 0.816;
        const yy = fy + fh * 0.068;
        const yw = fw * 0.132;
        const yh = fh * 0.205;
        ctx.fillStyle = d.regYearBg || "#14a8a2";
        ctx.beginPath();
        ctx.roundRect(yx, yy, yw, yh, 4);
        ctx.fill();

        // Stylized white North Carolina state outline at top of sticker
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(yx + yw * 0.06, yy + yh * 0.38);
        ctx.lineTo(yx + yw * 0.34, yy + yh * 0.12);
        ctx.lineTo(yx + yw * 0.92, yy + yh * 0.1);
        ctx.lineTo(yx + yw * 0.95, yy + yh * 0.32);
        ctx.lineTo(yx + yw * 0.72, yy + yh * 0.54);
        ctx.lineTo(yx + yw * 0.52, yy + yh * 0.42);
        ctx.lineTo(yx + yw * 0.28, yy + yh * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = d.regYearBg || "#14a8a2";
        ctx.font = `800 ${Math.round(yh * 0.24)}px "Inter", Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("NC", yx + yw * 0.62, yy + yh * 0.28);

        // Editable Year / Date on lower-left of teal sticker
        ctx.fillStyle = d.regYearColor || "#ffffff";
        ctx.font = `700 ${Math.round(yh * 0.36)}px "Oswald", Arial, sans-serif`;
        ctx.fillText(ncYear.slice(0, 6), yx + yw * 0.18, yy + yh * 0.76, yw * 0.32);

        // White serial rectangle on lower-right
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(yx + yw * 0.34, yy + yh * 0.58, yw * 0.6, yh * 0.33);
        ctx.fillStyle = "#18181b";
        ctx.font = `700 ${Math.round(yh * 0.16)}px monospace`;
        ctx.fillText("PX21065", yx + yw * 0.64, yy + yh * 0.75, yw * 0.55);
        ctx.restore();
      }
      break;
    }

    case "ND": {
      // North Dakota — Iconic Badlands striated sunrise mesas + golden wheat prairie + bison silhouette
      drawSunburst(ctx, fx + fw * 0.5, fy + fh * 0.55, fh * 0.42 * scale, "#fde047", alpha * 0.55, 14);
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.84], [0.16, 0.64], [0.28, 0.66], [0.42, 0.78], [0.64, 0.74], [0.78, 0.62], [0.9, 0.66], [1, 0.82]],
        "#b45309", alpha * 0.36
      );
      // Bison silhouette bottom-left
      ctx.save();
      ctx.fillStyle = "#451a03";
      ctx.globalAlpha = alpha * 0.52;
      const gx = fx + fw * 0.15;
      const gy = fy + fh * 0.86;
      ctx.beginPath();
      ctx.ellipse(gx, gy - fh * 0.08, fw * 0.052, fh * 0.068, 0, 0, Math.PI * 2);
      ctx.ellipse(gx - fw * 0.036, gy - fh * 0.11, fw * 0.036, fh * 0.055, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(gx - fw * 0.045, gy - fh * 0.04, fw * 0.012, fh * 0.075);
      ctx.fillRect(gx + fw * 0.025, gy - fh * 0.04, fw * 0.012, fh * 0.075);
      ctx.restore();
      break;
    }

    case "OH": {
      // Ohio — Birthplace of Aviation sweeping Ohio burgee pennant stripe, biplane & rolling farmland sunrise
      drawSunburst(ctx, fx + fw * 0.5, fy + fh * 0.64, fh * 0.42 * scale, "#fef08a", alpha * 0.55, 12);
      // Sweeping crimson & cobalt Ohio ribbon banner at top
      ctx.save();
      ctx.fillStyle = "#dc2626";
      ctx.globalAlpha = alpha * 0.42;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + fw, fy);
      ctx.lineTo(fx + fw, fy + fh * 0.16);
      ctx.quadraticCurveTo(fx + fw * 0.5, fy + fh * 0.28, fx, fy + fh * 0.14);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      drawWaveBand(ctx, fx, fy, fw, fh, 0.8, 0.035, 2.5, 0.6, "#16a34a", alpha * 0.3);
      drawBarn(ctx, fx + fw * 0.85, fy + fh * 0.86, fw * 0.1, fh * 0.22, "#991b1b", alpha * 0.42);
      break;
    }

    case "OK": {
      // Oklahoma — Iconic turquoise sky + soaring Scissor-Tailed Flycatcher silhouette + Osage feathered star medallion
      const cx = fx + fw * 0.5;
      const cy = fy + fh * 0.52;
      ctx.save();
      // Soaring stylized scissor-tail bird watermark
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.34;
      ctx.beginPath();
      ctx.moveTo(cx - fw * 0.28, cy - fh * 0.12);
      ctx.quadraticCurveTo(cx - fw * 0.04, cy - fh * 0.24, cx + fw * 0.22, cy - fh * 0.04);
      ctx.quadraticCurveTo(cx - fw * 0.02, cy + fh * 0.08, cx - fw * 0.28, cy - fh * 0.12);
      ctx.fill();
      // Forked scissor tail feathers
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(3, fh * 0.015);
      ctx.beginPath();
      ctx.moveTo(cx + fw * 0.12, cy - fh * 0.04);
      ctx.lineTo(cx + fw * 0.34, cy + fh * 0.12);
      ctx.moveTo(cx + fw * 0.12, cy - fh * 0.02);
      ctx.lineTo(cx + fw * 0.31, cy + fh * 0.22);
      ctx.stroke();
      ctx.restore();
      drawWaveBand(ctx, fx, fy, fw, fh, 0.84, 0.025, 2.5, 0.4, "#c2410c", alpha * 0.34);
      break;
    }

    case "OR": {
      // Oregon — Iconic centered towering Douglas Fir evergreen tree + Mt. Hood alpine silhouette & Pacific lavender-peach sky
      const orGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      orGrad.addColorStop(0, c1);
      orGrad.addColorStop(0.5, "#fde68a");
      orGrad.addColorStop(1, c2);
      ctx.fillStyle = orGrad;
      ctx.fillRect(fx, fy, fw, fh);

      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.85], [0.2, 0.68], [0.5, 0.42], [0.8, 0.7], [1, 0.86]],
        "#475569", alpha * 0.24, "#ffffff"
      );
      drawPineTree(ctx, fx + fw * 0.5, fy + fh * 0.92, fh * 0.68 * scale, "#14532d", alpha * 0.44);
      drawPineTree(ctx, fx + fw * 0.12, fy + fh * 0.95, fh * 0.36 * scale, "#166534", alpha * 0.35);
      drawPineTree(ctx, fx + fw * 0.88, fy + fh * 0.95, fh * 0.36 * scale, "#166534", alpha * 0.35);
      break;
    }

    case "PA": {
      // Pennsylvania — Unmistakable navy-white-gold tricolor heritage bands + crisp Keystone watermark emblem
      ctx.save();
      ctx.fillStyle = "#1e3a8a";
      ctx.globalAlpha = alpha * 0.88;
      ctx.fillRect(fx, fy, fw, fh * 0.22);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(fx, fy + fh * 0.8, fw, fh * 0.2);

      // Centered Keystone watermark
      const cx = fx + fw * 0.5;
      const cy = fy + fh * 0.51;
      const kw = fh * 0.44 * scale;
      const kh = fh * 0.46 * scale;
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha * 0.18;
      ctx.beginPath();
      ctx.moveTo(cx - kw * 0.44, cy - kh * 0.5);
      ctx.lineTo(cx + kw * 0.44, cy - kh * 0.5);
      ctx.lineTo(cx + kw * 0.56, cy - kh * 0.22);
      ctx.lineTo(cx + kw * 0.35, cy + kh * 0.5);
      ctx.lineTo(cx - kw * 0.35, cy + kh * 0.5);
      ctx.lineTo(cx - kw * 0.56, cy - kh * 0.22);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }

    case "RI": {
      // Rhode Island — Signature Ocean State sweeping turquoise wave + crisp nautical Anchor emblem
      drawWaveBand(ctx, fx, fy, fw, fh, 0.58, 0.08 * scale, 2.2, 0.2, "#38bdf8", alpha * 0.34);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.72, 0.06 * scale, 2.8, 1.4, "#0284c7", alpha * 0.44);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.85, 0.035, 3.2, 2.6, "#0369a1", alpha * 0.55);

      // Nautical Anchor watermark
      const cx = fx + fw * 0.14;
      const cy = fy + fh * 0.52;
      const r = fh * 0.22 * scale;
      ctx.save();
      ctx.strokeStyle = "#0c4a6e";
      ctx.globalAlpha = alpha * 0.36;
      ctx.lineWidth = Math.max(4, fh * 0.02);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.7, r * 0.22, 0, Math.PI * 2);
      ctx.moveTo(cx, cy - r * 0.48);
      ctx.lineTo(cx, cy + r * 0.85);
      ctx.moveTo(cx - r * 0.52, cy - r * 0.18);
      ctx.lineTo(cx + r * 0.52, cy - r * 0.18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.25, r * 0.65, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case "SC": {
      // South Carolina — Iconic Palmetto Tree & Crescent Moon centered against Charleston indigo-to-peach sunrise
      const scGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      scGrad.addColorStop(0, c1);
      scGrad.addColorStop(0.55, "#ffffff");
      scGrad.addColorStop(1, c2);
      ctx.fillStyle = scGrad;
      ctx.fillRect(fx, fy, fw, fh);

      drawPalmTree(ctx, fx + fw * 0.5, fy + fh * 0.9, fh * 0.62 * scale, 0, accent, alpha * 0.34);
      // Iconic Crescent Moon top-left
      ctx.save();
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha * 0.42;
      const mx = fx + fw * 0.18;
      const my = fy + fh * 0.34;
      const mr = fh * 0.12 * scale;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0.3, Math.PI * 1.75);
      ctx.arc(mx + mr * 0.42, my - mr * 0.14, mr * 0.86, Math.PI * 1.62, 0.42, true);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }

    case "SD": {
      // South Dakota — Iconic Mount Rushmore granite ridge silhouette + Black Hills pine horizon & prairie sunset
      drawSunburst(ctx, fx + fw * 0.5, fy + fh * 0.48, fh * 0.44 * scale, "#fde68a", alpha * 0.55, 14);
      // Mount Rushmore stylized 4-crest granite cliff silhouette
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [
          [0, 0.85], [0.18, 0.62], [0.28, 0.52], [0.35, 0.58], [0.43, 0.48],
          [0.51, 0.56], [0.58, 0.49], [0.66, 0.56], [0.74, 0.52], [0.85, 0.68], [1, 0.84],
        ],
        "#78350f", alpha * 0.34, "#fef3c7"
      );
      for (let i = 0; i < 8; i += 1) {
        drawPineTree(ctx, fx + fw * (0.06 + i * 0.125), fy + fh * 0.98, fh * 0.22, "#14532d", alpha * 0.38);
      }
      break;
    }

    case "TN": {
      // Tennessee — Iconic Deep Navy plate with Smoky Mountains misty layered ridges & centered Tri-Star Crimson Medallion!
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.78], [0.2, 0.54], [0.42, 0.7], [0.65, 0.5], [0.85, 0.68], [1, 0.76]],
        "#3b82f6", alpha * 0.25
      );
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.88], [0.26, 0.66], [0.54, 0.8], [0.78, 0.64], [1, 0.86]],
        "#0f172a", alpha * 0.42
      );

      // Iconic Tri-Star crimson medallion with white ring
      const cx = fx + fw * 0.5;
      const cy = fy + fh * 0.52;
      const mr = fh * 0.27 * scale;
      ctx.save();
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha * 0.34;
      ctx.beginPath();
      ctx.arc(cx, cy, mr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.48;
      ctx.lineWidth = Math.max(2.5, fh * 0.012);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.55;
      [[0, -0.44], [-0.4, 0.3], [0.4, 0.3]].forEach(([ox, oy]) => {
        drawStar(ctx, cx + ox * mr, cy + oy * mr, mr * 0.32, mr * 0.13, 5);
        ctx.fill();
      });
      ctx.restore();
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
      // Utah — Unmistakable Delicate Arch glowing sandstone silhouette against crimson Moab canyon sky!
      const utGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      utGrad.addColorStop(0, c1);
      utGrad.addColorStop(0.5, "#fb923c");
      utGrad.addColorStop(1, "#9a3412");
      ctx.fillStyle = utGrad;
      ctx.fillRect(fx, fy, fw, fh);

      drawSunburst(ctx, fx + fw * 0.24, fy + fh * 0.42, fh * 0.34 * scale, "#fef08a", alpha * 0.52, 12);
      // Iconic Delicate Arch on right
      ctx.save();
      ctx.fillStyle = "#7c2d12";
      ctx.globalAlpha = alpha * 0.52;
      const ax = fx + fw * 0.78;
      const ab = fy + fh * 0.94;
      ctx.beginPath();
      ctx.moveTo(ax - fw * 0.13, ab);
      ctx.lineTo(ax - fw * 0.1, fy + fh * 0.46);
      ctx.quadraticCurveTo(ax, fy + fh * 0.28, ax + fw * 0.11, fy + fh * 0.48);
      ctx.lineTo(ax + fw * 0.14, ab);
      ctx.lineTo(ax + fw * 0.06, ab);
      ctx.lineTo(ax + fw * 0.05, fy + fh * 0.56);
      ctx.quadraticCurveTo(ax, fy + fh * 0.42, ax - fw * 0.045, fy + fh * 0.56);
      ctx.lineTo(ax - fw * 0.055, ab);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }

    case "VT": {
      // Vermont — Iconic rich Forest Green plate with Green Mountain ridges, golden maple leaf watermark & white pinstripe frame
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.84], [0.22, 0.58], [0.46, 0.74], [0.72, 0.52], [0.9, 0.72], [1, 0.82]],
        "#86efac", alpha * 0.22
      );
      // Golden maple leaf watermark on left
      ctx.save();
      ctx.fillStyle = "#fde047";
      ctx.globalAlpha = alpha * 0.28;
      drawStar(ctx, fx + fw * 0.14, fy + fh * 0.5, fh * 0.16 * scale, fh * 0.08 * scale, 7);
      ctx.fill();
      ctx.restore();
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, "#ffffff", alpha * 0.62, "double");
      break;
    }

    case "VA": {
      // Virginia — Refined Blue Ridge Parkway misty mountain layers + Dogwood blossom emblem & crisp colonial crimson pinstripe
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.84], [0.22, 0.66], [0.46, 0.78], [0.72, 0.64], [1, 0.82]],
        "#1e3a8a", alpha * 0.18
      );
      drawBlossom(ctx, fx + fw * 0.13, fy + fh * 0.52, fh * 0.14 * scale, "#ffffff", "#facc15", 4, alpha * 0.65);
      drawBlossom(ctx, fx + fw * 0.87, fy + fh * 0.52, fh * 0.14 * scale, "#ffffff", "#facc15", 4, alpha * 0.65);
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, "#dc2626", alpha * 0.52, "line");
      break;
    }

    case "WA": {
      // Washington — Iconic towering snow-capped Mount Rainier centered over Puget Sound evergreen pines!
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.86], [0.22, 0.68], [0.44, 0.4], [0.5, 0.34], [0.56, 0.4], [0.78, 0.68], [1, 0.84]],
        "#334155", alpha * 0.34, "#ffffff"
      );
      for (let i = 0; i < 11; i += 1) {
        drawPineTree(ctx, fx + fw * (0.04 + i * 0.092), fy + fh * 0.98, fh * (0.22 + (i % 3) * 0.06), "#14532d", alpha * 0.45);
      }
      break;
    }

    case "WV": {
      // West Virginia — Iconic New River Gorge steel arch bridge spanning Appalachian hills in Navy & Mountaineer Gold
      ctx.save();
      ctx.fillStyle = "#1e3a8a";
      ctx.globalAlpha = alpha * 0.86;
      ctx.fillRect(fx, fy, fw, fh * 0.21);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(fx, fy + fh * 0.21, fw, fh * 0.032);
      ctx.restore();

      // New River Gorge steel arch
      ctx.save();
      ctx.strokeStyle = "#1e3a8a";
      ctx.globalAlpha = alpha * 0.34;
      ctx.lineWidth = Math.max(4, fh * 0.02);
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.08, fy + fh * 0.88);
      ctx.quadraticCurveTo(fx + fw * 0.5, fy + fh * 0.42, fx + fw * 0.92, fy + fh * 0.88);
      ctx.stroke();
      ctx.lineWidth = Math.max(2.5, fh * 0.012);
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.04, fy + fh * 0.62);
      ctx.lineTo(fx + fw * 0.96, fy + fh * 0.62);
      ctx.stroke();
      ctx.restore();
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.88], [0.24, 0.68], [0.5, 0.86], [0.76, 0.68], [1, 0.88]],
        "#15803d", alpha * 0.26
      );
      break;
    }

    case "WI": {
      // Wisconsin — Iconic America's Dairyland red barn & silo + sparkling Lake Michigan sailboat & golden sunrise
      drawSunburst(ctx, fx + fw * 0.72, fy + fh * 0.36, fh * 0.3 * scale, "#fde047", alpha * 0.55, 12);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.78, 0.03, 2.6, 0.5, "#16a34a", alpha * 0.32);
      drawWaveBand(ctx, fx, fy, fw, fh, 0.86, 0.02, 3.6, 1.4, "#0284c7", alpha * 0.38);
      drawBarn(ctx, fx + fw * 0.14, fy + fh * 0.84, fw * 0.12 * scale, fh * 0.26 * scale, "#b91c1c", alpha * 0.56);
      // Sailboat on Lake Michigan right side
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = alpha * 0.7;
      const sx = fx + fw * 0.86;
      const sy = fy + fh * 0.84;
      ctx.beginPath();
      ctx.moveTo(sx, sy - fh * 0.22);
      ctx.lineTo(sx + fw * 0.045, sy - fh * 0.04);
      ctx.lineTo(sx, sy - fh * 0.04);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#1e3a8a";
      ctx.beginPath();
      ctx.moveTo(sx - fw * 0.035, sy - fh * 0.03);
      ctx.lineTo(sx + fw * 0.055, sy - fh * 0.03);
      ctx.lineTo(sx + fw * 0.04, sy + fh * 0.02);
      ctx.lineTo(sx - fw * 0.02, sy + fh * 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }

    case "WY": {
      // Wyoming — Iconic Grand Tetons jagged snow peaks + Bucking Bronco western silhouette + rustic frontier fence!
      drawSunburst(ctx, fx + fw * 0.78, fy + fh * 0.34, fh * 0.34 * scale, "#fde68a", alpha * 0.55, 12);
      drawMountainRange(
        ctx, fx, fy, fw, fh,
        [[0, 0.84], [0.16, 0.62], [0.28, 0.42], [0.36, 0.58], [0.48, 0.34], [0.6, 0.58], [0.74, 0.48], [0.88, 0.68], [1, 0.82]],
        "#1e3a8a", alpha * 0.36, "#ffffff"
      );
      // Stylized Western Cowboy Bronco emblem on left
      ctx.save();
      ctx.fillStyle = "#1e3a8a";
      ctx.globalAlpha = alpha * 0.46;
      const bx = fx + fw * 0.14;
      const by = fy + fh * 0.58;
      ctx.beginPath();
      ctx.ellipse(bx, by, fw * 0.038, fh * 0.052, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(bx - fw * 0.01, by - fh * 0.09, fh * 0.028, 0, Math.PI * 2);
      ctx.fill();
      // Cowboy hat brim
      ctx.fillRect(bx - fw * 0.035, by - fh * 0.115, fw * 0.05, fh * 0.012);
      ctx.restore();
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, "#92400e", alpha * 0.55, "double");
      break;
    }

    default: {
      drawAuthenticHeaderTrim(ctx, fx, fy, fw, fh, bar, alpha * 0.55, "double");
      break;
    }
  }

  // Subtle authentic registration corner tab accent (CA, MA, NH draw their own exact photo-authentic decals)
  if (!["CA", "MA", "NH", "NY", "TX", "FL", "CO", "AZ", "HI", "NC", "CT", "AL", "AR", "DE", "AK", "DC", "GA", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME"].includes(code)) {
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
