import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Printer,
  FlipHorizontal,
  FlipVertical,
  RotateCw,
  Download,
  Trash2,
  Copy,
  QrCode,
  Star,
  BarChart3,
  MessageSquare,
  Layers,
  RefreshCw,
  CheckCircle2,
  Upload,
  Grid,
  Move,
  SlidersHorizontal,
  Search,
  Lock,
} from "lucide-react";
import { StudioModalDialog } from "./NoveltyPhase1Tools";
import { supabase, CMS_MEDIA_BUCKET } from "../../lib/supabase";

// ============================================================================
// PAPER SPECS & PRINT CONSTANTS (Carbon Copy of nextleveltattoos.org /print)
// ============================================================================
export const PAPER_SPECS = [
  { id: "letter", label: 'Letter (8.5 × 11")', wIn: 8.5, hIn: 11, cssSize: "8.5in 11in" },
  { id: "legal", label: 'Legal — Socks Sheet (8.5 × 14")', wIn: 8.5, hIn: 14, cssSize: "8.5in 14in" },
  { id: "hat-3x4", label: 'Hat Design Box (3 × 4")', wIn: 3, hIn: 4, cssSize: "3in 4in" },
  { id: "plate-12x6", label: 'License Plate (12 × 6")', wIn: 6, hIn: 12, cssSize: "6in 12in" },
  { id: "tabloid", label: 'Tabloid (11 × 17")', wIn: 11, hIn: 17, cssSize: "11in 17in" },
  { id: "a4", label: "A4 (210 × 297 mm)", wIn: 8.27, hIn: 11.69, cssSize: "A4" },
  { id: "a3", label: "A3 (297 × 420 mm)", wIn: 11.69, hIn: 16.54, cssSize: "A3" },
];

export function getNoveltyPrintSettings(productId) {
  if (productId === "custom-socks") return { paperId: "legal", orientation: "portrait" };
  if (productId === "trucker-hats" || productId === "hats-beanies") {
    return { paperId: "hat-3x4", orientation: "portrait" };
  }
  if (productId === "license-plate") return { paperId: "plate-12x6", orientation: "landscape" };
  return { paperId: "letter", orientation: "portrait" };
}

export const CROP_PRESETS = [
  { id: "free", label: "Full Canvas", ratio: null },
  { id: "1:1", label: "1:1 Square", ratio: 1 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "3:4", label: "3:4", ratio: 3 / 4 },
  { id: "hat-3x4", label: 'Hat Design Box 3×4"', ratio: 3 / 4 },
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "letter", label: 'Letter 8.5×11"', ratio: 8.5 / 11 },
  { id: "legal", label: 'Legal 8.5×14" (Socks)', ratio: 8.5 / 14 },
  { id: "tabloid", label: 'Tabloid 11×17"', ratio: 11 / 17 },
  { id: "a4", label: "A4", ratio: 210 / 297 },
  { id: "plate-2:1", label: 'Plate / Roll 2:1 (12×6")', ratio: 2 },
  { id: "roll-3:1", label: "Roll 3:1", ratio: 3 },
  { id: "roll-4:1", label: "Roll 4:1", ratio: 4 },
];

const LOCAL_QUEUE_KEY = "nxtlvl-novelty-print-queue-v1";
const LOCAL_FEEDBACK_KEY = "nxtlvl-novelty-guest-feedback-v1";
const LOCAL_TICKET_COUNTER_KEY = "nxtlvl-novelty-ticket-seq-v1";
const LOCAL_EPOCH_KEY = "nxtlvl-novelty-creation-epoch-v1";
const LAST_GUEST_TICKET_KEY = "nxtlvl-last-guest-ticket-v1";
const OPERATOR_PIN_KEY = "nxtlvl-operator-pin-v1";

// Valid 1x1 PNG blob (< 100 bytes) for RLS-compliant status/kiosk beacons under `novelty-designs/%`
let tinyStatusPngBlobCache = null;
async function getStatusBeaconPngBlob() {
  if (tinyStatusPngBlobCache) return tinyStatusPngBlobCache;
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#10b981";
  ctx.fillRect(0, 0, 1, 1);
  tinyStatusPngBlobCache = await new Promise((resolve) => c.toBlob((b) => resolve(b), "image/png"));
  return tinyStatusPngBlobCache;
}

export function getNextQueueTicketNumber() {
  const curr = Number(localStorage.getItem(LOCAL_TICKET_COUNTER_KEY) || "100");
  const next = curr + 1;
  localStorage.setItem(LOCAL_TICKET_COUNTER_KEY, String(next));
  return next;
}

export function loadLocalPrintQueue() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_QUEUE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveLocalPrintQueue(items) {
  try {
    localStorage.setItem(LOCAL_QUEUE_KEY, JSON.stringify(items.slice(0, 120)));
  } catch (e) {
    console.warn("Queue storage trim:", e);
    localStorage.setItem(LOCAL_QUEUE_KEY, JSON.stringify(items.slice(0, 35)));
  }
}

// Convert any dataURL/URL image into a clean Blob under 4.2MB for `cms-media` (5MB bucket limit)
async function prepareQueueUploadBlob(imageDataUrl) {
  const res = await fetch(imageDataUrl);
  const rawBlob = await res.blob();
  if (rawBlob.size <= 4_200_000 && (rawBlob.type === "image/png" || rawBlob.type === "image/jpeg")) {
    return {
      blob: rawBlob,
      contentType: rawBlob.type,
      ext: rawBlob.type === "image/jpeg" ? ".jpg" : ".png",
    };
  }
  const img = await new Promise((resolve, reject) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = imageDataUrl;
  });
  const w = img.naturalWidth || img.width || 1200;
  const h = img.naturalHeight || img.height || 900;
  const scale = Math.min(1, 3840 / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * scale));
  c.height = Math.max(1, Math.round(h * scale));
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0, c.width, c.height);
  let jpegBlob;
  for (const quality of [0.98, 0.93, 0.85]) {
    jpegBlob = await new Promise(resolve => c.toBlob(resolve, "image/jpeg", quality));
    if (jpegBlob && jpegBlob.size <= 4_200_000) break;
  }
  if (!jpegBlob) throw new Error("Could not encode print artwork");
  return { blob: jpegBlob, contentType: "image/jpeg", ext: ".jpg" };
}

export async function fetchRemotePrintedIdsSet() {
  const printedIds = new Set();
  try {
    const { data } = await supabase.storage
      .from(CMS_MEDIA_BUCKET)
      .list("novelty-designs/print-status", {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      });
    if (Array.isArray(data)) {
      data.forEach((f) => {
        const m = String(f?.name || "").match(/^printed__([a-zA-Z0-9-]+)\.png$/);
        if (m) printedIds.add(m[1]);
      });
    }
  } catch {
    // Offline fallback
  }
  return printedIds;
}

export async function writeRemotePrintedBeacon(jobId) {
  try {
    const blob = await getStatusBeaconPngBlob();
    if (!blob || !jobId) return;
    await supabase.storage
      .from(CMS_MEDIA_BUCKET)
      .upload(`novelty-designs/print-status/printed__${jobId}.png`, blob, {
        contentType: "image/png",
        cacheControl: "300",
        upsert: false,
      });
  } catch {
    // Ignore duplicate beacon or offline state
  }
}

export async function fetchCrossDeviceWaitingQueueCount() {
  const local = loadLocalPrintQueue();
  const byId = new Map();
  local.forEach((j) => byId.set(j.id, j.status === "printed" ? "printed" : "queued"));
  try {
    const [queueRes, printedIds] = await Promise.all([
      supabase.storage.from(CMS_MEDIA_BUCKET).list("novelty-designs/print-queue", {
        limit: 80,
        sortBy: { column: "created_at", order: "desc" },
      }),
      fetchRemotePrintedIdsSet(),
    ]);
    byId.forEach((status, id) => {
      if (printedIds.has(id)) byId.set(id, "printed");
    });
    if (Array.isArray(queueRes?.data)) {
      queueRes.data.forEach((f) => {
        const m = String(f?.name || "").match(
          /^t(\d+)__([a-z0-9-]+)__(m0|m1)__([a-zA-Z0-9-]+)\.(png|jpg|jpeg)$/i
        );
        if (m && !byId.has(m[4])) {
          byId.set(m[4], printedIds.has(m[4]) ? "printed" : "queued");
        }
      });
    }
  } catch {
    // Offline fallback uses local queue count
  }
  let waiting = 0;
  byId.forEach((st) => {
    if (st !== "printed") waiting++;
  });
  return waiting;
}

export async function updateQueuedJobEditedImage(jobId, editedDataUrl) {
  if (!jobId || !editedDataUrl) return null;
  let updatedUrl = editedDataUrl;
  try {
    const { blob, contentType, ext } = await prepareQueueUploadBlob(editedDataUrl);
    const editPath = `novelty-designs/print-queue-edits/${jobId}-${Date.now()}${ext}`;
    const { error } = await supabase.storage.from(CMS_MEDIA_BUCKET).upload(editPath, blob, {
      contentType,
      cacheControl: "3600",
      upsert: false,
    });
    if (!error) {
      const { data: pub } = supabase.storage.from(CMS_MEDIA_BUCKET).getPublicUrl(editPath);
      if (pub?.publicUrl) {
        updatedUrl = pub.publicUrl;
        await supabase
          .from("novelty_design_submissions")
          .update({ image_url: updatedUrl, image_path: editPath })
          .eq("id", jobId);
      }
    }
  } catch {
    // Local queue edit still succeeds offline
  }
  const nextQueue = loadLocalPrintQueue().map((j) =>
    j.id === jobId ? { ...j, localDataUrl: editedDataUrl, imageUrl: updatedUrl } : j
  );
  saveLocalPrintQueue(nextQueue);
  return updatedUrl;
}

export async function enqueueNoveltyPrintJob({
  imageDataUrl,
  productId,
  productTitle,
  title,
  mirror = false,
  notes = "",
  requireRemote = false,
}) {
  // Coordinate sequential ticket numbers across all event iPads/phones via cms-media list
  let ticketNumber = getNextQueueTicketNumber();
  let remoteWaitingCount = 0;
  try {
    const [queueListRes, printedIds] = await Promise.all([
      supabase.storage.from(CMS_MEDIA_BUCKET).list("novelty-designs/print-queue", {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      }),
      fetchRemotePrintedIdsSet(),
    ]);
    if (Array.isArray(queueListRes?.data)) {
      let maxRemoteTicket = 100;
      queueListRes.data.forEach((f) => {
        const m = String(f?.name || "").match(/^t(\d+)__([a-z0-9-]+)__(m0|m1)__([a-zA-Z0-9-]+)\.(png|jpg|jpeg)$/i);
        if (m) {
          const tNum = Number(m[1]);
          if (tNum > maxRemoteTicket) maxRemoteTicket = tNum;
          if (!printedIds.has(m[4])) remoteWaitingCount++;
        }
      });
      if (maxRemoteTicket >= ticketNumber) {
        ticketNumber = maxRemoteTicket + 1;
        localStorage.setItem(LOCAL_TICKET_COUNTER_KEY, String(ticketNumber));
      }
    }
  } catch {
    // Offline fallback keeps local counter
  }

  const existing = loadLocalPrintQueue();
  const localUnprintedCount = existing.filter((j) => j.status !== "printed").length;
  const unprintedCount = Math.max(localUnprintedCount, remoteWaitingCount);
  const estimateMinutes = Math.max(1, Math.ceil((unprintedCount + 1) * 1.5));
  const id = crypto.randomUUID ? crypto.randomUUID() : `job-${Date.now()}-${ticketNumber}`;
  const safeProd = String(productId || "trucker-hats")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");

  let finalImageUrl = imageDataUrl;

  // Cross-device Supabase upload strictly inside `novelty-designs/%` with `upsert: false` & `status: 'new'`
  // (100% compliant with cms_setup.sql RLS for both anon guest kiosks and authenticated operators!)
  try {
    const { blob, contentType, ext } = await prepareQueueUploadBlob(imageDataUrl);
    const storagePath = `novelty-designs/print-queue/t${ticketNumber}__${safeProd}__${mirror ? "m1" : "m0"}__${id}${ext}`;
    const { error: upErr } = await supabase.storage.from(CMS_MEDIA_BUCKET).upload(storagePath, blob, {
      contentType,
      cacheControl: "3600",
      upsert: false,
    });
    if (requireRemote && upErr) throw upErr;
    if (!upErr) {
      const { data: pub } = supabase.storage.from(CMS_MEDIA_BUCKET).getPublicUrl(storagePath);
      if (pub?.publicUrl) finalImageUrl = pub.publicUrl;
      const { error: metadataError } = await supabase.from("novelty_design_submissions").insert({
        id,
        product_id: productId || safeProd,
        product_title: productTitle || "Custom Novelty",
        image_url: finalImageUrl,
        image_path: storagePath,
        styles: [`Ticket #${ticketNumber}`, mirror ? "Mirrored" : "Standard"],
        description: `[PRINT QUEUE #${ticketNumber}] ${title || productTitle}${notes ? ` — ${notes}` : ""}`,
        status: "new", // Matches CHECK (status in ('new','reviewing','quoted','complete')) & anon RLS!
      });
      // The station lists uploaded queue images independently of the metadata table.
      if (metadataError) console.warn("Queue metadata unavailable", metadataError.message);
    }
  } catch (error) {
    if (requireRemote && finalImageUrl === imageDataUrl) throw error;
    // Offline conference Wi-Fi fallback: local queue still works instantaneously
  }

  localStorage.setItem(LAST_GUEST_TICKET_KEY, String(ticketNumber));

  const job = {
    id,
    ticketNumber,
    estimateMinutes,
    productId,
    productTitle,
    queue: productId,
    title: title || `${productTitle} #${ticketNumber}`,
    imageUrl: finalImageUrl,
    localDataUrl: imageDataUrl,
    mirror,
    status: "queued",
    createdAt: new Date().toISOString(),
  };

  const nextQueue = [job, ...existing];
  try {
    saveLocalPrintQueue(nextQueue);
  } catch (error) {
    if (!requireRemote) throw error;
    // The station can already retrieve the uploaded image.
    console.warn("Could not cache the remote job", error);
  }
  return job;
}

// ============================================================================
// PURE-JS MULTI-PAGE PDF 1.4 GENERATOR (Zero External Dependencies, Popup-Proof)
// ============================================================================
async function normalizeImageToJpegBytes(src, { mirror = false, scalePct = 100 } = {}) {
  const img = await new Promise((resolve, reject) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve(im);
    im.onerror = () => reject(new Error("Could not load print image for PDF export."));
    im.src = src;
  });
  const w = img.naturalWidth || img.width || 1200;
  const h = img.naturalHeight || img.height || 1600;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  const s = Math.max(0.25, Math.min(3, (scalePct || 100) / 100));
  ctx.scale((mirror ? -1 : 1) * s, s);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();

  const jpegDataUrl = c.toDataURL("image/jpeg", 0.93);
  const base64 = jpegDataUrl.split(",")[1] || "";
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { bytes, width: w, height: h };
}

export async function buildMultiPagePdfBlob(
  pageSources,
  { paperId = "letter", orientation = "portrait", mirror = false, scalePct = 100 } = {}
) {
  const spec = PAPER_SPECS.find((p) => p.id === paperId) || PAPER_SPECS[0];
  const wIn = orientation === "landscape" ? spec.hIn : spec.wIn;
  const hIn = orientation === "landscape" ? spec.wIn : spec.hIn;
  const wPt = Number((wIn * 72).toFixed(2));
  const hPt = Number((hIn * 72).toFixed(2));

  const pages = [];
  for (const src of pageSources) {
    if (!src) continue;
    pages.push(await normalizeImageToJpegBytes(src, { mirror, scalePct }));
  }
  if (!pages.length) return null;

  const enc = new TextEncoder();
  const chunks = [];
  let byteLen = 0;
  const pushStr = (s) => {
    const b = enc.encode(s);
    chunks.push(b);
    byteLen += b.length;
  };
  const pushBytes = (b) => {
    chunks.push(b);
    byteLen += b.length;
  };

  // PDF 1.4 Header with binary marker comment
  pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

  const totalObjs = 2 + pages.length * 3;
  const offsets = new Array(totalObjs + 1).fill(0);

  // 1 0 obj: Catalog
  offsets[1] = byteLen;
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // 2 0 obj: Pages root
  const kidsRefs = pages.map((_, idx) => `${3 + idx * 3} 0 R`).join(" ");
  offsets[2] = byteLen;
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [ ${kidsRefs} ] /Count ${pages.length} >>\nendobj\n`);

  pages.forEach((pg, idx) => {
    const pageObjId = 3 + idx * 3;
    const contentObjId = 4 + idx * 3;
    const imgObjId = 5 + idx * 3;

    offsets[pageObjId] = byteLen;
    pushStr(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wPt} ${hPt}] /Resources << /XObject << /Im0 ${imgObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );

    const streamCmd = `q ${wPt} 0 0 ${hPt} 0 0 cm /Im0 Do Q\n`;
    offsets[contentObjId] = byteLen;
    pushStr(`${contentObjId} 0 obj\n<< /Length ${streamCmd.length} >>\nstream\n${streamCmd}endstream\nendobj\n`);

    offsets[imgObjId] = byteLen;
    pushStr(
      `${imgObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pg.width} /Height ${pg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.bytes.length} >>\nstream\n`
    );
    pushBytes(pg.bytes);
    pushStr("\nendstream\nendobj\n");
  });

  const xrefOffset = byteLen;
  pushStr(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
  for (let i = 1; i <= totalObjs; i++) {
    pushStr(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob(chunks, { type: "application/pdf" });
}

export async function downloadMultiPagePdf(
  pageSources,
  { paperId = "letter", orientation = "portrait", mirror = false, scalePct = 100, filename = "novelty-print.pdf" } = {}
) {
  const blob = await buildMultiPagePdfBlob(pageSources, { paperId, orientation, mirror, scalePct });
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// ============================================================================
// TRUE ZERO-MARGIN HARDWARE PRINT HELPER (`@page` Physical Sizing + Scale %)
// ============================================================================
export function triggerZeroMarginHardwarePrint(
  pageDataUrls,
  { paperId = "letter", orientation = "portrait", mirror = false, scalePct = 100, jobTitle = "Novelty Print Sheet" } = {}
) {
  if (!pageDataUrls?.length) return;
  const spec = PAPER_SPECS.find((p) => p.id === paperId) || PAPER_SPECS[0];
  const wIn = orientation === "landscape" ? spec.hIn : spec.wIn;
  const hIn = orientation === "landscape" ? spec.wIn : spec.hIn;
  const scaleFactor = Math.max(0.25, Math.min(3, (scalePct || 100) / 100));
  const transformCss = `scale(${mirror ? -scaleFactor : scaleFactor}, ${scaleFactor})`;

  const printWin = window.open("", "_blank", "width=980,height=780");
  if (!printWin) {
    // Popup-blocked graceful fallback: download exact-size PDF directly!
    downloadMultiPagePdf(pageDataUrls, {
      paperId,
      orientation,
      mirror,
      scalePct,
      filename: `${jobTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`,
    });
    return;
  }

  const pagesHtml = pageDataUrls
    .map(
      (src) => `
      <div class="sheet-page">
        <img src="${src}" alt="Print Sheet" class="scaled-art" />
      </div>`
    )
    .join("");

  printWin.document.open();
  printWin.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${jobTitle}</title>
  <style>
    @page {
      size: ${wIn}in ${hIn}in;
      margin: 0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      background: #ffffff;
      color: #000000;
      width: 100%;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet-page {
      width: ${wIn}in;
      height: ${hIn}in;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
      background: #ffffff;
    }
    .sheet-page:last-child {
      page-break-after: auto;
      break-after: auto;
    }
    .sheet-page img.scaled-art {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      transform: ${transformCss};
      transform-origin: center center;
    }
  </style>
</head>
<body>
  ${pagesHtml}
  <script>
    window.onload = function() {
      setTimeout(function() {
        window.focus();
        window.print();
      }, 250);
    };
  </script>
</body>
</html>`);
  printWin.document.close();
}

// ============================================================================
// 1. POST-DESIGN PRODUCTION EDITOR (`PostDesignEditorModal` — `/editor/:id`)
// ============================================================================
export const PostDesignEditorModal = ({
  isOpen,
  onClose,
  sourceDataUrl,
  productId,
  productTitle,
  editingJob = null,
  onSaveEditedJobImage,
  onOpenPrintSheet,
  onBeforeQueueJob,
  onJobQueued,
}) => {
  const previewCanvasRef = useRef(null);
  const [sourceImg, setSourceImg] = useState(null);
  const [cropPreset, setCropPreset] = useState("free");
  const [mirrorX, setMirrorX] = useState(false);
  const [mirrorY, setMirrorY] = useState(false);
  const [tilt, setTilt] = useState(0);
  const [quarterTurns, setQuarterTurns] = useState(0);
  const [filterMode, setFilterMode] = useState("clean-white");
  const [zoomScale, setZoomScale] = useState(1);
  const [isSendingQueue, setIsSendingQueue] = useState(false);

  const effectiveSource = editingJob?.localDataUrl || editingJob?.imageUrl || sourceDataUrl;
  const effectiveProductId = editingJob?.productId || productId;
  const effectiveProductTitle = editingJob?.productTitle || productTitle;

  useEffect(() => {
    if (!isOpen || !effectiveSource) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      setSourceImg(img);
      setCropPreset(
        effectiveProductId === "custom-socks"
          ? "legal"
          : effectiveProductId === "license-plate"
          ? "plate-2:1"
          : effectiveProductId === "trucker-hats" || effectiveProductId === "hats-beanies"
          ? "hat-3x4"
          : "free"
      );
      setMirrorX(false);
      setMirrorY(false);
      setTilt(0);
      setQuarterTurns(0);
      setFilterMode("clean-white");
      setZoomScale(1);
    };
    img.src = effectiveSource;
  }, [isOpen, effectiveSource, effectiveProductId]);

  const renderEditedCanvas = useCallback(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas || !sourceImg) return;

    const srcW = sourceImg.naturalWidth || sourceImg.width;
    const srcH = sourceImg.naturalHeight || sourceImg.height;
    const preset = CROP_PRESETS.find((c) => c.id === cropPreset);
    const outBase = Math.min(3840, Math.max(1200, srcW, srcH));
    let outW = srcW;
    let outH = srcH;
    if (preset?.ratio) {
      if (preset.ratio >= 1) {
        outW = outBase;
        outH = Math.round(outBase / preset.ratio);
      } else {
        outH = outBase;
        outW = Math.round(outBase * preset.ratio);
      }
    } else {
      const s = outBase / Math.max(srcW, srcH);
      outW = Math.round(srcW * s);
      outH = Math.round(srcH * s);
    }

    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext("2d");

    const temp = document.createElement("canvas");
    temp.width = srcW;
    temp.height = srcH;
    const tctx = temp.getContext("2d");
    tctx.drawImage(sourceImg, 0, 0);

    if (filterMode === "clean-white" || filterMode === "laser-bw" || filterMode === "negative-burn") {
      try {
        const imgData = tctx.getImageData(0, 0, srcW, srcH);
        const d = imgData.data;
        const visited = new Uint8Array(srcW * srcH);
        const q = new Int32Array(srcW * srcH);
        let qh = 0,
          qt = 0;
        const isStudioDarkBg = (idx) => d[idx] < 26 && d[idx + 1] < 40 && d[idx + 2] < 68;
        const pushBg = (px, py) => {
          const p = py * srcW + px;
          if (visited[p]) return;
          const idx = p * 4;
          if (isStudioDarkBg(idx)) {
            visited[p] = 1;
            d[idx + 3] = 0;
            q[qt++] = p;
          }
        };
        for (let x = 0; x < srcW; x++) {
          pushBg(x, 0);
          pushBg(x, srcH - 1);
        }
        for (let y = 0; y < srcH; y++) {
          pushBg(0, y);
          pushBg(srcW - 1, y);
        }
        while (qh < qt) {
          const curr = q[qh++];
          const px = curr % srcW,
            py = (curr - px) / srcW;
          if (px > 0) pushBg(px - 1, py);
          if (px < srcW - 1) pushBg(px + 1, py);
          if (py > 0) pushBg(px, py - 1);
          if (py < srcH - 1) pushBg(px, py + 1);
        }

        if (filterMode === "laser-bw" || filterMode === "negative-burn") {
          for (let i = 0; i < d.length; i += 4) {
            if (d[i + 3] === 0) continue;
            let lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            lum = Math.max(0, Math.min(255, (lum - 128) * 1.45 + 128));
            if (filterMode === "negative-burn") lum = 255 - lum;
            d[i] = d[i + 1] = d[i + 2] = Math.round(lum);
          }
        }
        tctx.putImageData(imgData, 0, 0);
      } catch {
        // Cross-origin fallback draws unmodified sourceImg
      }
    }

    ctx.save();
    ctx.translate(outW / 2, outH / 2);
    ctx.rotate(((quarterTurns * 90 + tilt) * Math.PI) / 180);
    ctx.scale((mirrorX ? -1 : 1) * zoomScale, (mirrorY ? -1 : 1) * zoomScale);

    const fitScale = Math.min(outW / srcW, outH / srcH) * 0.94;
    const dw = srcW * fitScale;
    const dh = srcH * fitScale;
    ctx.drawImage(temp, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }, [sourceImg, cropPreset, mirrorX, mirrorY, tilt, quarterTurns, filterMode, zoomScale]);

  useEffect(() => {
    renderEditedCanvas();
  }, [renderEditedCanvas]);

  const getExportUrl = (mime = "image/png", quality = 0.95) => {
    if (!previewCanvasRef.current) return "";
    return previewCanvasRef.current.toDataURL(mime, quality);
  };

  const handleDownload = (ext) => {
    if (ext === "pdf") {
      const url = getExportUrl("image/png");
      if (!url) return;
      downloadMultiPagePdf([url], {
        ...getNoveltyPrintSettings(effectiveProductId),
        filename: `${effectiveProductId}-print-ready-${Date.now()}.pdf`,
      });
      return;
    }
    let url = getExportUrl("image/png");
    if (ext === "jpg" && previewCanvasRef.current) {
      const jpgCanvas = document.createElement("canvas");
      jpgCanvas.width = previewCanvasRef.current.width;
      jpgCanvas.height = previewCanvasRef.current.height;
      const jpgContext = jpgCanvas.getContext("2d");
      jpgContext.fillStyle = "#ffffff";
      jpgContext.fillRect(0, 0, jpgCanvas.width, jpgCanvas.height);
      jpgContext.drawImage(previewCanvasRef.current, 0, 0);
      url = jpgCanvas.toDataURL("image/jpeg", 0.95);
    }
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `${effectiveProductId}-print-ready-${Date.now()}.${ext}`;
    a.click();
  };

  const handleSendToPrinterQueue = async () => {
    const url = getExportUrl("image/png");
    if (!url) return;
    if (editingJob && onSaveEditedJobImage) {
      onSaveEditedJobImage(editingJob.id, url);
      onClose();
      return;
    }
    if (onBeforeQueueJob) {
      const allowed = await onBeforeQueueJob();
      if (!allowed) {
        onClose();
        return;
      }
    }
    setIsSendingQueue(true);
    try {
      const job = await enqueueNoveltyPrintJob({
        imageDataUrl: url,
        productId: effectiveProductId,
        productTitle: effectiveProductTitle,
        mirror: false,
      });
      onJobQueued?.(job);
      onClose();
    } finally {
      setIsSendingQueue(false);
    }
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="post-design-editor-title"
      title={editingJob ? `Edit Queued Ticket #${editingJob.ticketNumber}` : "Edit & Print Production Studio"}
      subtitle="Prepare print-ready output: strip dark blueprint background, crop to physical paper ratios, mirror for heat transfer, tilt, download PDF, or send to print queue"
      maxWidth="max-w-5xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col items-center gap-3">
          <div className="w-full rounded-2xl border border-white/15 bg-[#040a14] p-4 flex items-center justify-center min-h-[380px]">
            <canvas
              ref={previewCanvasRef}
              className="max-h-[420px] max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-white/60">
            <span>{mirrorX ? "✓ Horizontally Mirrored (Transfer Ready)" : "Standard Orientation"}</span>
            <span>·</span>
            <span>Tilt: {tilt}°</span>
            <span>·</span>
            <span>Aspect: {CROP_PRESETS.find((c) => c.id === cropPreset)?.label}</span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff] block mb-1.5">
              Artwork Background &amp; Laser Mode
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: "clean-white", label: "Transparent Background" },
                { id: "original", label: "Original Artwork (Transparent)" },
                { id: "laser-bw", label: "Laser Engrave B&W" },
                { id: "negative-burn", label: "Negative Laser Burn" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setFilterMode(m.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold text-left ${
                    filterMode === m.id
                      ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                      : "border-white/10 bg-white/5 text-white/65 hover:text-white"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <label className="grid gap-1 text-xs font-semibold text-white/80">
            Paper / Aspect Ratio Preset
            <select
              value={cropPreset}
              onChange={(e) => setCropPreset(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white"
            >
              {CROP_PRESETS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setMirrorX((v) => !v)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold ${
                mirrorX
                  ? "border-amber-400 bg-amber-500/20 text-amber-200"
                  : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
              }`}
            >
              <FlipHorizontal className="h-3.5 w-3.5" /> Mirror Flip
            </button>
            <button
              type="button"
              onClick={() => setMirrorY((v) => !v)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold ${
                mirrorY
                  ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                  : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
              }`}
            >
              <FlipVertical className="h-3.5 w-3.5" /> Flip Vert
            </button>
            <button
              type="button"
              onClick={() => setQuarterTurns((q) => (q + 1) % 4)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white/80 hover:bg-white/10"
            >
              <RotateCw className="h-3.5 w-3.5" /> Rotate 90°
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#040c18] p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white/75">Fine Tilt ({tilt}°)</span>
              <div className="flex gap-1">
                {[-5, 0, 5].map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setTilt((t) => (step === 0 ? 0 : Math.max(-45, Math.min(45, t + step))))}
                    className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-bold hover:bg-white/15"
                  >
                    {step === 0 ? "0°" : step > 0 ? `+${step}°` : `${step}°`}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="range"
              min="-45"
              max="45"
              step="1"
              value={tilt}
              onChange={(e) => setTilt(Number(e.target.value))}
              aria-label="Fine tilt angle"
              className="w-full accent-[#0099FF]"
            />
          </div>

          <label className="grid gap-1 text-xs font-semibold text-white/75">
            <div className="flex justify-between">
              <span>Print Scale / Bleed Zoom</span>
              <span className="text-[#38adff]">{zoomScale.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.02"
              value={zoomScale}
              onChange={(e) => setZoomScale(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() =>
                triggerZeroMarginHardwarePrint([getExportUrl("image/png")], {
                  ...getNoveltyPrintSettings(effectiveProductId),
                  jobTitle: `${effectiveProductTitle} Direct Print`,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-500"
            >
              <Printer className="h-4 w-4" /> Print Now
            </button>

            <button
              type="button"
              disabled={isSendingQueue}
              onClick={handleSendToPrinterQueue}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:brightness-110 disabled:opacity-40"
            >
              <CheckCircle2 className="h-4 w-4" />{" "}
              {editingJob ? "Save Ticket Edit" : isSendingQueue ? "Sending…" : "Send to Queue"}
            </button>

            <button
              type="button"
              onClick={() => {
                const url = getExportUrl("image/png");
                onClose();
                onOpenPrintSheet?.(url);
              }}
              className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0099FF]/50 bg-[#0099FF]/20 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0099FF]/30"
            >
              <Grid className="h-4 w-4 text-[#63baff]" /> Compose Multi-Up Print Sheet (1 / 2 / 4 / 6 / 9 per page)
            </button>

            <button
              type="button"
              onClick={() => handleDownload("pdf")}
              className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25"
            >
              <Download className="h-3.5 w-3.5" /> Download Exact-Size PDF (.pdf)
            </button>

            <button
              type="button"
              onClick={() => handleDownload("png")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white/85 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" /> Download PNG
            </button>
            <button
              type="button"
              onClick={() => handleDownload("jpg")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white/85 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" /> Save 95% JPEG
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 2. MULTI-UP PRINT SHEET COMPOSER & BATCH PRINTER (`/print` & `/batch-print`)
// ============================================================================
export const PrintSheetComposerModal = ({
  isOpen,
  onClose,
  initialImageUrl,
  productTitle,
  productId,
  batchItems = null,
}) => {
  const sheetCanvasRef = useRef(null);
  const uploadInputRef = useRef(null);
  const [paperId, setPaperId] = useState("letter");
  const [orientation, setOrientation] = useState("portrait");
  const [slotsPerPage, setSlotsPerPage] = useState(4);
  const [layoutMode, setLayoutMode] = useState("grid");
  const [showBorders, setShowBorders] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [mirrorSheet, setMirrorSheet] = useState(false);
  const [stripDarkStudioBg, setStripDarkStudioBg] = useState(true);
  const [items, setItems] = useState([]);
  const [activePage, setActivePage] = useState(0);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const dragItemRef = useRef(null);

  const loadItemFromSrc = useCallback((src, label, index = 0) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () =>
        resolve({
          id: `sheet-item-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          label: label || `Design #${index + 1}`,
          imgObj: img,
          src,
          freeX: 0.2 + (index % 3) * 0.28,
          freeY: 0.2 + Math.floor(index / 3) * 0.28,
          freeScale: 0.35,
        });
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const printSettings = getNoveltyPrintSettings(productId);
    setPaperId(printSettings.paperId);
    setOrientation(printSettings.orientation);
    setActivePage(0);

    if (batchItems?.length) {
      setSlotsPerPage(batchItems.length === 1 ? 1 : batchItems.length <= 2 ? 2 : 4);
      Promise.all(
        batchItems.map((b, idx) =>
          loadItemFromSrc(
            b.localDataUrl || b.imageUrl,
            `#${b.ticketNumber || idx + 1} · ${b.productTitle || productTitle}`,
            idx
          )
        )
      ).then((loaded) => setItems(loaded.filter(Boolean)));
    } else if (initialImageUrl) {
      setSlotsPerPage(["custom-socks", "trucker-hats", "hats-beanies", "license-plate"].includes(productId) ? 1 : 4);
      loadItemFromSrc(initialImageUrl, productTitle, 0).then((loaded) => {
        if (loaded) setItems([loaded]);
      });
    } else {
      setItems([]);
    }
  }, [isOpen, initialImageUrl, batchItems, productId, productTitle, loadItemFromSrc]);

  const totalPages = Math.max(1, layoutMode === "free" ? 1 : Math.ceil(Math.max(1, items.length) / slotsPerPage));

  const cleanDarkBgCanvas = useCallback(
    (img) => {
      if (!stripDarkStudioBg) return img;
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      try {
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        const visited = new Uint8Array(w * h);
        const q = new Int32Array(w * h);
        let qh = 0,
          qt = 0;
        const tryBg = (px, py) => {
          const p = py * w + px;
          if (visited[p]) return;
          const idx = p * 4;
          if (d[idx] < 26 && d[idx + 1] < 40 && d[idx + 2] < 68) {
            visited[p] = 1;
            d[idx + 3] = 0;
            q[qt++] = p;
          }
        };
        for (let x = 0; x < w; x++) {
          tryBg(x, 0);
          tryBg(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          tryBg(0, y);
          tryBg(w - 1, y);
        }
        while (qh < qt) {
          const curr = q[qh++];
          const px = curr % w,
            py = (curr - px) / w;
          if (px > 0) tryBg(px - 1, py);
          if (px < w - 1) tryBg(px + 1, py);
          if (py > 0) tryBg(px, py - 1);
          if (py < h - 1) tryBg(px, py + 1);
        }
        ctx.putImageData(imgData, 0, 0);
      } catch {
        return img;
      }
      return c;
    },
    [stripDarkStudioBg]
  );

  const renderPageToCanvas = useCallback(
    (targetCanvas, pageIndex, dpi = 150) => {
      const spec = PAPER_SPECS.find((p) => p.id === paperId) || PAPER_SPECS[0];
      const wIn = orientation === "landscape" ? spec.hIn : spec.wIn;
      const hIn = orientation === "landscape" ? spec.wIn : spec.hIn;
      const cw = Math.round(wIn * dpi);
      const ch = Math.round(hIn * dpi);
      targetCanvas.width = cw;
      targetCanvas.height = ch;

      const ctx = targetCanvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cw, ch);

      ctx.save();
      if (mirrorSheet) {
        ctx.translate(cw, 0);
        ctx.scale(-1, 1);
      }

      const margin = Math.round(dpi * 0.3);
      const gap = Math.round(dpi * 0.18);

      if (layoutMode === "free") {
        items.forEach((item) => {
          if (!item?.imgObj) return;
          const processed = cleanDarkBgCanvas(item.imgObj);
          const iw = (processed.width || 400) * (item.freeScale || 0.35);
          const drawW = Math.min(cw * 0.9, (iw / 400) * cw * 0.5);
          const drawH = drawW * ((processed.height || 1) / (processed.width || 1));
          const cx = item.freeX * cw;
          const cy = item.freeY * ch;

          if (showBorders) {
            ctx.save();
            ctx.setLineDash([6, 5]);
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = Math.max(1, dpi / 90);
            ctx.strokeRect(cx - drawW / 2 - 4, cy - drawH / 2 - 4, drawW + 8, drawH + 8);
            ctx.restore();
          }
          ctx.drawImage(processed, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
          if (showLabels) {
            ctx.fillStyle = "#334155";
            ctx.font = `bold ${Math.round(dpi * 0.11)}px Arial, sans-serif`;
            ctx.textAlign = "center";
            ctx.fillText(item.label, cx, cy + drawH / 2 + Math.round(dpi * 0.14));
          }
        });
      } else {
        const gridMap = {
          1: [1, 1],
          2: orientation === "landscape" ? [2, 1] : [1, 2],
          4: [2, 2],
          6: orientation === "landscape" ? [3, 2] : [2, 3],
          9: [3, 3],
        };
        const [cols, rows] = gridMap[slotsPerPage] || [2, 2];
        const cellW = (cw - margin * 2 - gap * (cols - 1)) / cols;
        const cellH = (ch - margin * 2 - gap * (rows - 1)) / rows;
        const pageSlice = items.slice(pageIndex * slotsPerPage, (pageIndex + 1) * slotsPerPage);

        for (let slot = 0; slot < slotsPerPage; slot++) {
          const r = Math.floor(slot / cols);
          const c = slot % cols;
          const x = margin + c * (cellW + gap);
          const y = margin + r * (cellH + gap);
          const item = pageSlice[slot];

          if (showBorders) {
            ctx.save();
            ctx.setLineDash([8, 6]);
            ctx.strokeStyle = item ? "#94a3b8" : "#cbd5e1";
            ctx.lineWidth = Math.max(1, dpi / 80);
            ctx.strokeRect(x, y, cellW, cellH);
            ctx.restore();
          }

          if (item?.imgObj) {
            const processed = cleanDarkBgCanvas(item.imgObj);
            const labelSpace = showLabels ? Math.round(dpi * 0.22) : 0;
            const availW = cellW - 16;
            const availH = cellH - labelSpace - 16;
            const srcW = processed.width || item.imgObj.naturalWidth || 1;
            const srcH = processed.height || item.imgObj.naturalHeight || 1;
            const scale = Math.min(availW / srcW, availH / srcH);
            const dw = srcW * scale;
            const dh = srcH * scale;
            ctx.drawImage(processed, x + (cellW - dw) / 2, y + (availH - dh) / 2 + 8, dw, dh);

            if (showLabels) {
              ctx.fillStyle = "#1e293b";
              ctx.font = `bold ${Math.round(dpi * 0.11)}px Arial, sans-serif`;
              ctx.textAlign = "center";
              ctx.fillText(item.label.slice(0, 36), x + cellW / 2, y + cellH - Math.round(dpi * 0.07), cellW - 12);
            }
          }
        }
      }

      ctx.restore();
    },
    [paperId, orientation, mirrorSheet, layoutMode, items, slotsPerPage, showBorders, showLabels, cleanDarkBgCanvas]
  );

  useEffect(() => {
    if (isOpen && sheetCanvasRef.current) {
      renderPageToCanvas(sheetCanvasRef.current, activePage, 110);
    }
  }, [isOpen, activePage, renderPageToCanvas]);

  const handleDuplicateFillSheet = () => {
    if (!items.length) return;
    const base = items[0];
    const needed = Math.max(0, slotsPerPage - items.length);
    const copies = Array.from({ length: needed }, (_, idx) => ({
      ...base,
      id: `copy-${Date.now()}-${idx}`,
      freeX: 0.22 + ((items.length + idx) % 3) * 0.26,
      freeY: 0.22 + Math.floor((items.length + idx) / 3) * 0.26,
    }));
    setItems((curr) => [...curr, ...copies]);
  };

  const handleLoadRecentQueuedJobs = async () => {
    const queue = loadLocalPrintQueue().filter((j) => j.localDataUrl || j.imageUrl).slice(0, 9);
    const loaded = await Promise.all(
      queue.map((j, idx) =>
        loadItemFromSrc(j.localDataUrl || j.imageUrl, `#${j.ticketNumber} · ${j.productTitle}`, items.length + idx)
      )
    );
    setItems((curr) => [...curr, ...loaded.filter(Boolean)]);
  };

  const handleUploadFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      const dataUrl = await new Promise((res) => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.readAsDataURL(file);
      });
      const item = await loadItemFromSrc(dataUrl, file.name.replace(/\.[^.]+$/, ""), items.length);
      if (item) setItems((curr) => [...curr, item]);
    }
    e.target.value = "";
  };

  const buildAllSheetPageUrls = (mime = "image/png", quality = 0.94, dpi = 300) => {
    const pageUrls = [];
    for (let p = 0; p < totalPages; p++) {
      const hiRes = document.createElement("canvas");
      renderPageToCanvas(hiRes, p, dpi);
      pageUrls.push(hiRes.toDataURL(mime, quality));
    }
    return pageUrls;
  };

  const handlePrintAllPages = () => {
    const pageUrls = buildAllSheetPageUrls("image/png", 0.95, 300);
    triggerZeroMarginHardwarePrint(pageUrls, {
      paperId,
      orientation,
      mirror: false,
      jobTitle: `Novelty Print Sheet (${slotsPerPage}-Up · ${paperId.toUpperCase()})`,
    });
  };

  const handleDownloadTruePdf = async () => {
    setIsExportingPdf(true);
    try {
      const pageJpegs = buildAllSheetPageUrls("image/jpeg", 0.93, 300);
      await downloadMultiPagePdf(pageJpegs, {
        paperId,
        orientation,
        mirror: false,
        filename: `novelty-print-sheet-${paperId}-${slotsPerPage}up-${totalPages}p.pdf`,
      });
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleExportCurrentSheetPng = () => {
    const hiRes = document.createElement("canvas");
    renderPageToCanvas(hiRes, activePage, 300);
    const a = document.createElement("a");
    a.href = hiRes.toDataURL("image/png");
    a.download = `novelty-print-sheet-${paperId}-${slotsPerPage}up-p${activePage + 1}.png`;
    a.click();
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="print-sheet-composer-title"
      title="Multi-Up Print Sheet Composer & Batch Printer"
      subtitle="Pack 1, 2, 4, 6, or 9 designs onto Letter, Legal (Socks), Tabloid, A4, or A3 sheets with cut lines, transfer mirror, true PDF download, and Hardware Print"
      maxWidth="max-w-6xl"
    >
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleUploadFiles}
        className="hidden"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col items-center gap-3">
          <div className="w-full rounded-2xl border border-white/15 bg-[#040a14] p-4 flex items-center justify-center min-h-[440px]">
            <canvas
              ref={sheetCanvasRef}
              onPointerDown={(e) => {
                if (layoutMode !== "free" || !sheetCanvasRef.current) return;
                const rect = sheetCanvasRef.current.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width;
                const ny = (e.clientY - rect.top) / rect.height;
                const hit = [...items]
                  .reverse()
                  .find((it) => Math.hypot(it.freeX - nx, it.freeY - ny) < 0.18);
                if (hit) dragItemRef.current = hit.id;
              }}
              onPointerMove={(e) => {
                if (layoutMode !== "free" || !dragItemRef.current || !sheetCanvasRef.current) return;
                const rect = sheetCanvasRef.current.getBoundingClientRect();
                const nx = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
                const ny = Math.max(0.08, Math.min(0.92, (e.clientY - rect.top) / rect.height));
                setItems((curr) =>
                  curr.map((it) => (it.id === dragItemRef.current ? { ...it, freeX: nx, freeY: ny } : it))
                );
              }}
              onPointerUp={() => {
                dragItemRef.current = null;
              }}
              className={`max-h-[470px] max-w-full object-contain shadow-2xl rounded bg-white ${
                layoutMode === "free" ? "cursor-move" : ""
              }`}
            />
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePage(idx)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold ${
                    activePage === idx
                      ? "border-[#0099FF] bg-[#0099FF] text-white"
                      : "border-white/15 bg-white/5 text-white/70"
                  }`}
                >
                  Sheet Page {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff] block mb-1.5">
              Designs Per Page (Multi-Up Layout)
            </span>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 4, 6, 9].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setLayoutMode("grid");
                    setSlotsPerPage(n);
                    setActivePage(0);
                  }}
                  className={`rounded-xl border py-2 text-xs font-bold ${
                    layoutMode === "grid" && slotsPerPage === n
                      ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                      : "border-white/10 bg-white/5 text-white/70 hover:text-white"
                  }`}
                >
                  {n} / pg
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="grid gap-1 text-xs font-semibold text-white/80">
              Paper Size
              <select
                value={paperId}
                onChange={(e) => setPaperId(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#040c18] px-2.5 py-2 text-xs text-white"
              >
                {PAPER_SPECS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-1 text-xs font-semibold text-white/80">
              <span>Orientation</span>
              <div className="grid grid-cols-2 gap-1.5">
                {["portrait", "landscape"].map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setOrientation(o)}
                    className={`rounded-xl border py-2 text-xs font-bold capitalize ${
                      orientation === o
                        ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                        : "border-white/10 bg-white/5 text-white/65"
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLayoutMode("grid")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold ${
                layoutMode === "grid"
                  ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                  : "border-white/10 bg-white/5 text-white/65"
              }`}
            >
              <Grid className="h-3.5 w-3.5" /> Auto Grid Layout
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("free")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold ${
                layoutMode === "free"
                  ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                  : "border-white/10 bg-white/5 text-white/65"
              }`}
            >
              <Move className="h-3.5 w-3.5" /> Free Drag &amp; Drop
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#040c18] p-3 text-xs">
            <label className="flex items-center gap-2 font-semibold text-amber-200 cursor-pointer">
              <input
                type="checkbox"
                checked={mirrorSheet}
                onChange={(e) => setMirrorSheet(e.target.checked)}
                className="accent-amber-500"
              />
              Mirror Sheet (Transfer)
            </label>
            <label className="flex items-center gap-2 font-semibold text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={stripDarkStudioBg}
                onChange={(e) => setStripDarkStudioBg(e.target.checked)}
                className="accent-[#0099FF]"
              />
              Clean White Paper BG
            </label>
            <label className="flex items-center gap-2 font-semibold text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={showBorders}
                onChange={(e) => setShowBorders(e.target.checked)}
                className="accent-[#0099FF]"
              />
              Cut / Trim Borders
            </label>
            <label className="flex items-center gap-2 font-semibold text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="accent-[#0099FF]"
              />
              Ticket &amp; Item Labels
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              disabled={!items.length}
              onClick={handleDuplicateFillSheet}
              className="inline-flex items-center gap-1 rounded-lg border border-[#0099FF]/40 bg-[#0099FF]/15 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#0099FF]/25 disabled:opacity-40"
            >
              <Copy className="h-3.5 w-3.5" /> Fill All {slotsPerPage} Slots
            </button>
            <button
              type="button"
              onClick={handleLoadRecentQueuedJobs}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-white/85 hover:bg-white/10"
            >
              <Layers className="h-3.5 w-3.5 text-[#38adff]" /> + Add Queued Jobs
            </button>
            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-white/85 hover:bg-white/10"
            >
              <Upload className="h-3.5 w-3.5 text-[#38adff]" /> + Add Files
            </button>
          </div>

          <div className="max-h-28 overflow-y-auto space-y-1 rounded-xl border border-white/10 bg-[#040c18] p-2 custom-scrollbar">
            {items.length ? (
              items.map((it, idx) => (
                <div
                  key={it.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1 text-xs"
                >
                  <span className="truncate text-white/80">
                    {idx + 1}. {it.label}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {layoutMode === "free" && (
                      <input
                        type="range"
                        min="0.15"
                        max="0.9"
                        step="0.05"
                        value={it.freeScale || 0.35}
                        onChange={(e) =>
                          setItems((curr) =>
                            curr.map((x) =>
                              x.id === it.id ? { ...x, freeScale: Number(e.target.value) } : x
                            )
                          )
                        }
                        aria-label={`Scale ${it.label}`}
                        className="w-16 accent-[#0099FF]"
                      />
                    )}
                    <button
                      type="button"
                      aria-label={`Remove ${it.label}`}
                      onClick={() => setItems((curr) => curr.filter((x) => x.id !== it.id))}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-2 text-center text-[11px] text-white/40">
                No designs on sheet yet. Upload or load queued designs above.
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              disabled={!items.length}
              onClick={handlePrintAllPages}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-emerald-500 disabled:opacity-40"
            >
              <Printer className="h-4 w-4" /> Print ({totalPages}p)
            </button>
            <button
              type="button"
              disabled={!items.length || isExportingPdf}
              onClick={handleDownloadTruePdf}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:brightness-110 disabled:opacity-40"
            >
              <Download className="h-4 w-4" /> {isExportingPdf ? "PDF…" : "Export PDF"}
            </button>
            <button
              type="button"
              disabled={!items.length}
              onClick={handleExportCurrentSheetPng}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl blue-gradient-bg px-3 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:brightness-110 disabled:opacity-40"
            >
              <Download className="h-4 w-4" /> PNG
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 3. OPERATOR PRINT STATION & QUEUE DASHBOARD (`/print-station`, `/print-queue`, `/reports`, `/feedback`)
// ============================================================================
export const PrintStationModal = ({
  isOpen,
  onClose,
  products,
  onOpenBatchInComposer,
  onEditQueuedJob,
  onQueueCountChange,
}) => {
  const [activeTab, setActiveTab] = useState("queue");
  const [stationFilter, setStationFilter] = useState("all");
  const [jobs, setJobs] = useState(() => loadLocalPrintQueue());
  const [selectedIds, setSelectedIds] = useState([]);
  const [autoPrint, setAutoPrint] = useState(false);
  const [mirrorEvent, setMirrorEvent] = useState(false);
  const [autoFlipLandscape, setAutoFlipLandscape] = useState(false);
  const [headScalePct, setHeadScalePct] = useState(100);
  const [unlockTicketInput, setUnlockTicketInput] = useState("");
  const [operatorPinInput, setOperatorPinInput] = useState(
    () => localStorage.getItem(OPERATOR_PIN_KEY) || "1234"
  );
  const [reportWindow, setReportWindow] = useState("all");
  const [feedbackList, setFeedbackList] = useState([]);
  const [epochToast, setEpochToast] = useState("");
  const autoPrintedIdsRef = useRef(new Set());

  const refreshQueueAndData = useCallback(async () => {
    const local = loadLocalPrintQueue();
    const byId = new Map();
    local.forEach((j) => byId.set(j.id, { ...j }));

    try {
      const [queueStorageRes, remotePrintedIds] = await Promise.all([
        supabase.storage.from(CMS_MEDIA_BUCKET).list("novelty-designs/print-queue", {
          limit: 80,
          sortBy: { column: "created_at", order: "desc" },
        }),
        fetchRemotePrintedIdsSet(),
      ]);

      // Apply remote printed beacons to local jobs too
      byId.forEach((job, id) => {
        if (remotePrintedIds.has(id)) {
          byId.set(id, { ...job, status: "printed" });
        }
      });

      // Reconstruct cross-device jobs uploaded by guest iPads/phones from `novelty-designs/print-queue`
      if (Array.isArray(queueStorageRes?.data)) {
        queueStorageRes.data.forEach((f) => {
          const m = String(f?.name || "").match(
            /^t(\d+)__([a-z0-9-]+)__(m0|m1)__([a-zA-Z0-9-]+)\.(png|jpg|jpeg)$/i
          );
          if (!m) return;
          const ticketNumber = Number(m[1]);
          const prodSlug = m[2];
          const isMirrored = m[3] === "m1";
          const jobId = m[4];
          if (!byId.has(jobId)) {
            const matchedProd = (products || []).find((p) => p.id === prodSlug);
            const fullPath = `novelty-designs/print-queue/${f.name}`;
            const { data: pub } = supabase.storage.from(CMS_MEDIA_BUCKET).getPublicUrl(fullPath);
            byId.set(jobId, {
              id: jobId,
              ticketNumber,
              productId: matchedProd?.id || prodSlug,
              productTitle: matchedProd?.title || prodSlug,
              queue: matchedProd?.id || prodSlug,
              title: `${matchedProd?.title || "Novelty"} #${ticketNumber}`,
              imageUrl: pub?.publicUrl || "",
              mirror: isMirrored,
              status: remotePrintedIds.has(jobId) ? "printed" : "queued",
              createdAt: f.created_at || new Date().toISOString(),
            });
          }
        });
      }

      // Enrich with `novelty_design_submissions` rows when authenticated as CMS admin
      const { data: dbRows } = await supabase
        .from("novelty_design_submissions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(60);
      if (Array.isArray(dbRows)) {
        const remoteFeedbacks = [];
        dbRows.forEach((row) => {
          if (row.product_id === "guest-feedback") {
            try {
              const parsed = JSON.parse(row.description || "{}");
              remoteFeedbacks.push({
                id: row.id,
                ticketNumber: parsed.ticketNumber || 101,
                productTitle: parsed.productTitle || "Novelty",
                rating: parsed.rating || 5,
                comment: parsed.comment || "",
                createdAt: row.created_at,
              });
            } catch {
              // Ignore malformed feedback row
            }
            return;
          }
          const isComplete = row.status === "complete" || remotePrintedIds.has(row.id);
          if (!byId.has(row.id)) {
            const ticketMatch = String(row.description || "").match(/#(\d+)/);
            byId.set(row.id, {
              id: row.id,
              ticketNumber: ticketMatch ? Number(ticketMatch[1]) : 100,
              productId: row.product_id,
              productTitle: row.product_title,
              queue: row.product_id,
              title: row.product_title,
              imageUrl: row.image_url,
              status: isComplete ? "printed" : "queued",
              createdAt: row.created_at,
            });
          } else if (isComplete) {
            byId.set(row.id, { ...byId.get(row.id), status: "printed" });
          }
        });

        const localFb = JSON.parse(localStorage.getItem(LOCAL_FEEDBACK_KEY) || "[]");
        const fbMap = new Map();
        [...localFb, ...remoteFeedbacks].forEach((fb) => fbMap.set(fb.id, fb));
        setFeedbackList(Array.from(fbMap.values()));
      } else {
        setFeedbackList(JSON.parse(localStorage.getItem(LOCAL_FEEDBACK_KEY) || "[]"));
      }
    } catch {
      try {
        setFeedbackList(JSON.parse(localStorage.getItem(LOCAL_FEEDBACK_KEY) || "[]"));
      } catch {
        setFeedbackList([]);
      }
    }

    const mergedList = Array.from(byId.values()).sort(
      (a, b) => (b.ticketNumber || 0) - (a.ticketNumber || 0)
    );
    setJobs(mergedList);
    onQueueCountChange?.(mergedList.filter((j) => j.status !== "printed").length);
  }, [products, onQueueCountChange]);

  // Live 3-second polling loop while Print Station is open (matches nextleveltattoos.org 3000ms loop!)
  useEffect(() => {
    if (!isOpen) return undefined;
    refreshQueueAndData();
    const timer = setInterval(refreshQueueAndData, 3000);
    return () => clearInterval(timer);
  }, [isOpen, refreshQueueAndData]);

  const updateJobStatuses = useCallback(async (ids, nextStatus) => {
    setJobs((curr) => {
      const updated = curr.map((j) => (ids.includes(j.id) ? { ...j, status: nextStatus } : j));
      saveLocalPrintQueue(updated);
      onQueueCountChange?.(updated.filter((j) => j.status !== "printed").length);
      return updated;
    });
    if (nextStatus === "printed") {
      await Promise.all(ids.map((id) => writeRemotePrintedBeacon(id)));
    }
    try {
      const dbStatus = nextStatus === "printed" ? "complete" : "new";
      await supabase.from("novelty_design_submissions").update({ status: dbStatus }).in("id", ids);
    } catch {
      // Local + storage beacon already updated
    }
  }, [onQueueCountChange]);

  const handlePrintSingleJob = useCallback(
    (job) => {
      const src = job.localDataUrl || job.imageUrl;
      if (!src) return;
      triggerZeroMarginHardwarePrint([src], {
        ...getNoveltyPrintSettings(job.productId),
        orientation: autoFlipLandscape ? "landscape" : getNoveltyPrintSettings(job.productId).orientation,
        mirror: mirrorEvent || Boolean(job.mirror),
        scalePct: headScalePct,
        jobTitle: `Ticket #${job.ticketNumber} · ${job.productTitle}`,
      });
      updateJobStatuses([job.id], "printed");
    },
    [autoFlipLandscape, headScalePct, mirrorEvent, updateJobStatuses]
  );

  // Functional Auto-Print Engine: dispatches newly queued unprinted jobs automatically!
  useEffect(() => {
    if (!isOpen || !autoPrint) return;
    const candidates = jobs
      .filter(
        (j) =>
          j.status !== "printed" &&
          (stationFilter === "all" || j.productId === stationFilter) &&
          !autoPrintedIdsRef.current.has(j.id) &&
          (j.localDataUrl || j.imageUrl)
      )
      .sort((a, b) => (a.ticketNumber || 0) - (b.ticketNumber || 0));

    if (candidates.length > 0) {
      const nextJob = candidates[0];
      autoPrintedIdsRef.current.add(nextJob.id);
      handlePrintSingleJob(nextJob);
    }
  }, [isOpen, autoPrint, jobs, stationFilter, handlePrintSingleJob]);

  const filteredJobs = jobs.filter(
    (j) => stationFilter === "all" || j.productId === stationFilter
  );

  const toggleSelect = (id) =>
    setSelectedIds((curr) => (curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id]));

  const getChosenFourJobs = () =>
    selectedIds.length > 0
      ? filteredJobs.filter((j) => selectedIds.includes(j.id)).slice(0, 4)
      : filteredJobs.filter((j) => j.status !== "printed").slice(0, 4);

  const handlePick4OnePage = () => {
    const chosen = getChosenFourJobs();
    if (!chosen.length) return;
    onClose();
    onOpenBatchInComposer?.(chosen);
  };

  // Direct 1-click 4-Up PDF generation without opening composer modal
  const handleQuick4UpDirectPdf = async () => {
    const chosen = getChosenFourJobs();
    if (!chosen.length) return;
    const c = document.createElement("canvas");
    c.width = Math.round(8.5 * 220);
    c.height = Math.round(11 * 220);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    const pad = 64;
    const gap = 36;
    const cellW = (c.width - pad * 2 - gap) / 2;
    const cellH = (c.height - pad * 2 - gap) / 2;

    for (let i = 0; i < chosen.length; i++) {
      const job = chosen[i];
      const src = job.localDataUrl || job.imageUrl;
      if (!src) continue;
      try {
        const im = await new Promise((res, rej) => {
          const image = new Image();
          image.crossOrigin = "anonymous";
          image.onload = () => res(image);
          image.onerror = rej;
          image.src = src;
        });
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = pad + col * (cellW + gap);
        const y = pad + row * (cellH + gap);
        ctx.strokeStyle = "#cbd5e1";
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(x, y, cellW, cellH);
        ctx.setLineDash([]);
        const sw = im.naturalWidth || im.width || 1;
        const sh = im.naturalHeight || im.height || 1;
        const sc = Math.min((cellW - 20) / sw, (cellH - 44) / sh) * (headScalePct / 100);
        const dw = sw * sc;
        const dh = sh * sc;
        ctx.drawImage(im, x + (cellW - dw) / 2, y + (cellH - 36 - dh) / 2 + 8, dw, dh);
        ctx.fillStyle = "#1e293b";
        ctx.font = "bold 22px Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`#${job.ticketNumber} · ${job.productTitle}`, x + cellW / 2, y + cellH - 12);
      } catch {
        // Skip broken image
      }
    }
    await downloadMultiPagePdf([c.toDataURL("image/jpeg", 0.93)], {
      paperId: "letter",
      orientation: "portrait",
      mirror: mirrorEvent,
      filename: `print-station-4up-${Date.now()}.pdf`,
    });
  };

  const handleBatchPrintUnprinted = () => {
    const unprinted = filteredJobs.filter((j) => j.status !== "printed");
    if (!unprinted.length) return;
    onClose();
    onOpenBatchInComposer?.(unprinted);
  };

  const handleDeleteSelected = () => {
    if (!selectedIds.length) return;
    const remaining = jobs.filter((j) => !selectedIds.includes(j.id));
    setJobs(remaining);
    saveLocalPrintQueue(remaining);
    setSelectedIds([]);
  };

  const handleClearPrinted = () => {
    const remaining = jobs.filter((j) => j.status !== "printed");
    setJobs(remaining);
    saveLocalPrintQueue(remaining);
    setSelectedIds([]);
  };

  const publishRemoteSignal = async (signalName) => {
    try {
      const blob = await getStatusBeaconPngBlob();
      if (!blob) return;
      await supabase.storage
        .from(CMS_MEDIA_BUCKET)
        .upload(`novelty-designs/kiosk-signals/${signalName}.png`, blob, {
          contentType: "image/png",
          cacheControl: "60",
          upsert: false,
        });
    } catch {
      // Offline resilient
    }
  };

  const handleResetGuestCreationEpoch = async () => {
    const nextEpoch = Date.now();
    localStorage.setItem(LOCAL_EPOCH_KEY, String(nextEpoch));
    localStorage.removeItem("nxtlvl-guest-created-in-epoch");
    await publishRemoteSignal(`epoch__${nextEpoch}`);
    setEpochToast("✓ All event kiosks & remote iPads unlocked for another guest creation!");
    setTimeout(() => setEpochToast(""), 4000);
  };

  const handleUnlockSingleTicket = async () => {
    const num = unlockTicketInput.replace(/\D/g, "");
    if (!num) return;
    await publishRemoteSignal(`ticketunlock__${num}__${Date.now()}`);
    if (localStorage.getItem(LAST_GUEST_TICKET_KEY) === num) {
      localStorage.removeItem("nxtlvl-guest-created-in-epoch");
    }
    setUnlockTicketInput("");
    setEpochToast(`✓ Ticket #${num} unlocked for another creation!`);
    setTimeout(() => setEpochToast(""), 4000);
  };

  const handleSaveOperatorPin = () => {
    const clean = operatorPinInput.replace(/\D/g, "").slice(0, 6);
    if (clean.length < 4) {
      setEpochToast("Operator PIN must be 4–6 digits.");
      return;
    }
    localStorage.setItem(OPERATOR_PIN_KEY, clean);
    setOperatorPinInput(clean);
    setEpochToast(`✓ Kiosk Operator PIN updated to ${clean}`);
    setTimeout(() => setEpochToast(""), 3500);
  };

  const nowMs = Date.now();
  const reportJobs = jobs.filter((j) => {
    if (reportWindow === "all") return true;
    const ageMs = nowMs - new Date(j.createdAt || nowMs).getTime();
    if (reportWindow === "today") return ageMs <= 86400 * 1000;
    if (reportWindow === "7d") return ageMs <= 7 * 86400 * 1000;
    if (reportWindow === "30d") return ageMs <= 30 * 86400 * 1000;
    return true;
  });

  const avgStars =
    feedbackList.length > 0
      ? (feedbackList.reduce((s, f) => s + (f.rating || 5), 0) / feedbackList.length).toFixed(1)
      : "5.0";

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="operator-print-station-title"
      title="Operator Print Station, Live Auto-Print & Event Reports"
      subtitle="Live 3s cross-device sync across all 11 novelty stations, functional Auto-Print, Head Size 100–250% scaler, Pick 4 → Sheet/PDF, and per-ticket unlock"
      maxWidth="max-w-6xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "queue", label: `Print Queue (${jobs.filter((j) => j.status !== "printed").length} Waiting)`, icon: Printer },
            { id: "reports", label: "Event Reports", icon: BarChart3 },
            { id: "feedback", label: `Guest Feedback (${feedbackList.length})`, icon: MessageSquare },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold ${
                  activeTab === t.id
                    ? "border-[#0099FF] bg-[#0099FF] text-white"
                    : "border-white/15 bg-white/5 text-white/70 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-emerald-300/85 font-semibold hidden sm:inline">
            ● Live 3s Cloud Sync
          </span>
          <button
            type="button"
            onClick={refreshQueueAndData}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-white/80 hover:bg-white/10"
          >
            <RefreshCw className="h-3.5 w-3.5 text-[#38adff]" /> Refresh Now
          </button>
        </div>
      </div>

      {activeTab === "queue" && (
        <div className="space-y-3.5">
          {/* Row 1: Hardware Toggles & Multi-Up Print Controls */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#168fff]/25 bg-[#040c18] p-3">
            <button
              type="button"
              onClick={() => setAutoPrint((v) => !v)}
              aria-pressed={autoPrint}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-bold ${
                autoPrint
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-[0_0_14px_rgba(16,185,129,0.3)]"
                  : "border-white/15 bg-white/5 text-white/65"
              }`}
            >
              Auto-Print (3s Poll): {autoPrint ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setMirrorEvent((v) => !v)}
              aria-pressed={mirrorEvent}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-bold ${
                mirrorEvent
                  ? "border-amber-400 bg-amber-500/20 text-amber-200"
                  : "border-white/15 bg-white/5 text-white/65"
              }`}
            >
              Mirror On (Transfer): {mirrorEvent ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setAutoFlipLandscape((v) => !v)}
              aria-pressed={autoFlipLandscape}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-bold ${
                autoFlipLandscape
                  ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                  : "border-white/15 bg-white/5 text-white/65"
              }`}
            >
              Auto-Flip Landscape: {autoFlipLandscape ? "ON" : "OFF"}
            </button>

            <div className="h-5 w-px bg-white/10 mx-1 hidden sm:block" />

            <button
              type="button"
              onClick={handlePick4OnePage}
              className="rounded-full bg-[#0099FF] px-3.5 py-1.5 text-[11px] font-bold text-white hover:brightness-110"
            >
              Pick 4 → Sheet
            </button>
            <button
              type="button"
              onClick={handleQuick4UpDirectPdf}
              className="rounded-full border border-[#0099FF]/45 bg-[#0099FF]/15 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#0099FF]/25"
            >
              Quick 4-Up PDF
            </button>
            <button
              type="button"
              onClick={handleBatchPrintUnprinted}
              className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-500"
            >
              Batch Print Queue
            </button>
            <button
              type="button"
              onClick={handleClearPrinted}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/70 hover:text-white"
            >
              Clear Printed
            </button>
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="rounded-full border border-red-400/35 bg-red-500/15 px-3 py-1.5 text-[11px] font-bold text-red-200"
              >
                Delete Selected ({selectedIds.length})
              </button>
            )}
          </div>

          {/* Row 2: Head / Print Size Scaler (100% - 250%) + Kiosk Unlock Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#040c18]/80 px-3.5 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="station-head-scale-slider" className="font-bold text-[#63baff]">
                Head / Print Size: {headScalePct}%
              </label>
              <input
                id="station-head-scale-slider"
                type="range"
                min="100"
                max="250"
                step="5"
                value={headScalePct}
                onChange={(e) => setHeadScalePct(Number(e.target.value))}
                className="w-28 accent-[#0099FF]"
              />
              {[100, 125, 150, 200].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setHeadScalePct(pct)}
                  className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                    headScalePct === pct
                      ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                      : "border-white/10 bg-white/5 text-white/60"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetGuestCreationEpoch}
                className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25"
              >
                Allow Another (All Kiosks)
              </button>

              <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 pl-2.5 pr-1 py-0.5">
                <label htmlFor="unlock-ticket-num-input" className="text-[10px] font-semibold text-white/60">
                  Ticket #
                </label>
                <input
                  id="unlock-ticket-num-input"
                  type="text"
                  inputMode="numeric"
                  value={unlockTicketInput}
                  onChange={(e) => setUnlockTicketInput(e.target.value.replace(/\D/g, ""))}
                  placeholder="101"
                  className="w-12 bg-transparent text-[11px] font-mono text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleUnlockSingleTicket}
                  className="rounded-full bg-amber-500/25 px-2.5 py-0.5 text-[10px] font-bold text-amber-200 hover:bg-amber-500/40"
                >
                  Unlock
                </button>
              </div>

              <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 pl-2.5 pr-1 py-0.5">
                <Lock className="h-3 w-3 text-[#63baff]" aria-hidden="true" />
                <label htmlFor="station-kiosk-pin-input" className="text-[10px] font-semibold text-white/60">
                  PIN
                </label>
                <input
                  id="station-kiosk-pin-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={operatorPinInput}
                  onChange={(e) => setOperatorPinInput(e.target.value.replace(/\D/g, ""))}
                  className="w-12 bg-transparent text-[11px] font-mono text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveOperatorPin}
                  className="rounded-full bg-[#0099FF]/25 px-2 py-0.5 text-[10px] font-bold text-[#9ed6ff] hover:bg-[#0099FF]/40"
                >
                  Set
                </button>
              </div>
            </div>
          </div>

          {epochToast && (
            <p role="status" className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-200">
              {epochToast}
            </p>
          )}

          {/* Dedicated Novelty Station Queue Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            <button
              type="button"
              onClick={() => setStationFilter("all")}
              className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold ${
                stationFilter === "all"
                  ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                  : "border-white/10 bg-white/5 text-white/60"
              }`}
            >
              All Stations ({jobs.length})
            </button>
            {(products || []).map((p) => {
              const c = jobs.filter((j) => j.productId === p.id).length;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setStationFilter(p.id)}
                  className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                    stationFilter === p.id
                      ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                      : "border-white/10 bg-white/5 text-white/60 hover:text-white"
                  }`}
                >
                  {p.title} ({c})
                </button>
              );
            })}
          </div>

          {/* Queue Cards Grid */}
          {filteredJobs.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[370px] overflow-y-auto pr-1 custom-scrollbar">
              {filteredJobs.map((job) => {
                const isSelected = selectedIds.includes(job.id);
                const isPrinted = job.status === "printed";
                const src = job.localDataUrl || job.imageUrl;
                return (
                  <article
                    key={job.id}
                    className={`rounded-2xl border p-3 flex flex-col justify-between gap-2 transition-all ${
                      isSelected
                        ? "border-[#0099FF] bg-[#0099FF]/15"
                        : isPrinted
                        ? "border-white/10 bg-white/[0.02] opacity-65"
                        : "border-white/15 bg-[#040c18]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <label className="flex items-center gap-1.5 text-xs font-extrabold text-amber-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelect(job.id)}
                            className="accent-[#0099FF]"
                          />
                          #{job.ticketNumber || "—"}
                        </label>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            isPrinted
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {isPrinted ? "Printed" : "In Queue"}
                        </span>
                      </div>
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/60 border border-white/10 flex items-center justify-center">
                        {src && (
                          <img
                            src={src}
                            alt={job.title || "Queued print job"}
                            className="h-full w-full object-contain"
                          />
                        )}
                      </div>
                      <p className="mt-2 truncate text-xs font-bold text-white">
                        {job.productTitle || job.title}
                      </p>
                      <p className="text-[10px] text-white/45">
                        {job.createdAt ? new Date(job.createdAt).toLocaleTimeString() : ""}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handlePrintSingleJob(job)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-500"
                      >
                        <Printer className="h-3 w-3" /> {isPrinted ? "Reprint" : "Print"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          src &&
                          downloadMultiPagePdf([src], {
                            ...getNoveltyPrintSettings(job.productId),
                            orientation: autoFlipLandscape ? "landscape" : getNoveltyPrintSettings(job.productId).orientation,
                            mirror: mirrorEvent || Boolean(job.mirror),
                            scalePct: headScalePct,
                            filename: `ticket-${job.ticketNumber || job.id}.pdf`,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-amber-400/35 bg-amber-500/15 py-1.5 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25"
                      >
                        <Download className="h-3 w-3" /> PDF
                      </button>
                      {onEditQueuedJob && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onEditQueuedJob(job);
                          }}
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#0099FF]/35 bg-[#0099FF]/15 py-1.5 text-[11px] font-bold text-white hover:bg-[#0099FF]/25"
                        >
                          <SlidersHorizontal className="h-3 w-3" /> Edit
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          updateJobStatuses([job.id], isPrinted ? "queued" : "printed")
                        }
                        className={`${
                          onEditQueuedJob ? "" : "col-span-2"
                        } rounded-lg border border-white/15 bg-white/5 py-1.5 text-[11px] font-semibold text-white/80 hover:bg-white/10`}
                      >
                        {isPrinted ? "Unmark" : "Mark Done"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center">
              <Printer className="mx-auto h-8 w-8 text-white/30" />
              <p className="mt-2 text-sm font-bold text-white/75">No print jobs in this station queue</p>
              <p className="mt-1 text-xs text-white/45">
                Click &ldquo;Send to Printer&rdquo; on any novelty design or phone to route jobs here with live ticket numbers.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === "reports" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {[
              { id: "today", label: "Today" },
              { id: "7d", label: "Last 7 Days" },
              { id: "30d", label: "Last 30 Days" },
              { id: "all", label: "All Time" },
            ].map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setReportWindow(w.id)}
                className={`rounded-full border px-3.5 py-1 text-xs font-bold ${
                  reportWindow === w.id
                    ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                    : "border-white/15 bg-white/5 text-white/65"
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-white/10 bg-[#040c18] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                Total Generated
              </span>
              <strong className="mt-1 block text-3xl font-extrabold text-white">
                {reportJobs.length}
              </strong>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#040c18] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Printed
              </span>
              <strong className="mt-1 block text-3xl font-extrabold text-emerald-300">
                {reportJobs.filter((j) => j.status === "printed").length}
              </strong>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#040c18] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Waiting In Queue
              </span>
              <strong className="mt-1 block text-3xl font-extrabold text-amber-300">
                {reportJobs.filter((j) => j.status !== "printed").length}
              </strong>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#040c18] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#63baff]">
                Avg Guest Rating
              </span>
              <strong className="mt-1 block text-3xl font-extrabold text-[#63baff]">
                {avgStars} ★
              </strong>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#040c18] p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/70 mb-3">
              Production Breakdown By Novelty Station
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {(products || []).map((p) => {
                const count = reportJobs.filter((j) => j.productId === p.id).length;
                return (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 text-xs"
                  >
                    <span className="text-white/80">{p.title}</span>
                    <span className="font-bold text-[#38adff]">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "feedback" && (
        <div className="space-y-3 max-h-[420px] overflow-y-auto custom-scrollbar">
          {feedbackList.length ? (
            feedbackList.map((fb) => (
              <div
                key={fb.id}
                className="rounded-2xl border border-white/10 bg-[#040c18] p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-sm">
                    {"★".repeat(fb.rating || 5)}
                    <span className="text-white/30">{"★".repeat(5 - (fb.rating || 5))}</span>
                    <span className="ml-2 text-xs font-bold text-white/75">
                      Ticket #{fb.ticketNumber} · {fb.productTitle}
                    </span>
                  </div>
                  {fb.comment && <p className="mt-1.5 text-xs text-white/80">{fb.comment}</p>}
                </div>
                <span className="text-[10px] text-white/40 shrink-0">
                  {fb.createdAt ? new Date(fb.createdAt).toLocaleString() : ""}
                </span>
              </div>
            ))
          ) : (
            <p className="py-10 text-center text-xs text-white/45">
              No guest ratings submitted yet. Guests can rate their experience on the post-print ticket screen.
            </p>
          )}
        </div>
      )}
    </StudioModalDialog>
  );
};

// ============================================================================
// 4. POST-PRINT GUEST TICKET, LIVE STATUS TRACKER & 5-STAR FEEDBACK (`/thank-you`)
// ============================================================================
export const GuestTicketModal = ({ isOpen, onClose, job }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [feedbackSaved, setFeedbackSaved] = useState(false);
  const [liveStatus, setLiveStatus] = useState("queued"); // "queued" | "printed"
  const [lookupInput, setLookupInput] = useState("");
  const [lookupResult, setLookupResult] = useState("");

  useEffect(() => {
    if (isOpen) {
      setRating(5);
      setComment("");
      setFeedbackSaved(false);
      setLiveStatus(job?.status === "printed" ? "printed" : "queued");
      setLookupInput("");
      setLookupResult("");
    }
  }, [isOpen, job]);

  // Live 4-second ticket status polling (checks both local queue & cross-device Supabase status beacons!)
  useEffect(() => {
    if (!isOpen || !job?.id) return undefined;
    let active = true;
    const checkStatus = async () => {
      const localMatch = loadLocalPrintQueue().find((j) => j.id === job.id);
      if (localMatch?.status === "printed") {
        if (active) setLiveStatus("printed");
        return;
      }
      const remotePrinted = await fetchRemotePrintedIdsSet();
      if (active && remotePrinted.has(job.id)) {
        setLiveStatus("printed");
      }
    };
    checkStatus();
    const timer = setInterval(checkStatus, 4000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [isOpen, job]);

  const handleLookupAnyTicket = async (e) => {
    e.preventDefault();
    const num = Number(lookupInput.replace(/\D/g, ""));
    if (!num) return;
    setLookupResult("Checking station queue…");
    const localHit = loadLocalPrintQueue().find((j) => Number(j.ticketNumber) === num);
    const remotePrinted = await fetchRemotePrintedIdsSet();
    if (localHit) {
      const done = localHit.status === "printed" || remotePrinted.has(localHit.id);
      setLookupResult(
        done
          ? `✅ Ticket #${num} (${localHit.productTitle}) is PRINTED and ready at the counter!`
          : `⏳ Ticket #${num} (${localHit.productTitle}) is currently in the printer queue.`
      );
      return;
    }
    try {
      const { data } = await supabase.storage
        .from(CMS_MEDIA_BUCKET)
        .list("novelty-designs/print-queue", {
          limit: 80,
          sortBy: { column: "created_at", order: "desc" },
        });
      const hit = (data || []).find((f) => String(f?.name || "").startsWith(`t${num}__`));
      if (hit) {
        const m = hit.name.match(/^t(\d+)__([a-z0-9-]+)__(m0|m1)__([a-zA-Z0-9-]+)\./i);
        const done = m && remotePrinted.has(m[4]);
        setLookupResult(
          done
            ? `✅ Ticket #${num} is PRINTED and ready for pickup!`
            : `⏳ Ticket #${num} is waiting in the printer queue.`
        );
      } else {
        setLookupResult(`No active print job found for Ticket #${num}.`);
      }
    } catch {
      setLookupResult(`Could not verify Ticket #${num} offline.`);
    }
  };

  const handleSaveFeedback = async () => {
    const existing = JSON.parse(localStorage.getItem(LOCAL_FEEDBACK_KEY) || "[]");
    const entry = {
      id: crypto.randomUUID ? crypto.randomUUID() : `fb-${Date.now()}`,
      ticketNumber: job?.ticketNumber || 101,
      productTitle: job?.productTitle || "Novelty",
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify([entry, ...existing].slice(0, 200)));
    setFeedbackSaved(true);

    // Sync guest feedback cross-device to Supabase for CMS operator dashboard
    try {
      const blob = await getStatusBeaconPngBlob();
      const beaconPath = `novelty-designs/feedback-beacons/${entry.id}.png`;
      await supabase.storage.from(CMS_MEDIA_BUCKET).upload(beaconPath, blob, {
        contentType: "image/png",
        upsert: false,
      });
      const { data: pub } = supabase.storage.from(CMS_MEDIA_BUCKET).getPublicUrl(beaconPath);
      await supabase.from("novelty_design_submissions").insert({
        id: entry.id,
        product_id: "guest-feedback",
        product_title: entry.productTitle,
        image_url: pub?.publicUrl || "https://nextlevelgamingevents.com/favicon.ico",
        image_path: beaconPath,
        styles: [`${rating} Stars`, `Ticket #${entry.ticketNumber}`],
        description: JSON.stringify(entry),
        status: "new",
      });
    } catch {
      // Saved locally even if offline
    }
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="guest-ticket-thankyou-title"
      title="Sent to Printer Station!"
      subtitle="Track your live print status below and pick up your novelty at the counter by ticket number."
      maxWidth="max-w-md"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="rounded-3xl border border-amber-400/40 bg-gradient-to-b from-amber-500/20 to-orange-600/10 px-8 py-5 w-full">
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">
            QUEUE TICKET NUMBER
          </span>
          <strong className="mt-1 block text-5xl font-black text-white">
            #{job?.ticketNumber || 101}
          </strong>
          <div
            role="status"
            aria-live="polite"
            className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold ${
              liveStatus === "printed"
                ? "bg-emerald-500/25 text-emerald-200 border border-emerald-400/40"
                : "bg-amber-500/20 text-amber-100 border border-amber-400/30"
            }`}
          >
            {liveStatus === "printed"
              ? "✅ Printed — Ready for Pickup!"
              : `⏳ In Queue · Est. ~${job?.estimateMinutes || 2} min (${job?.productTitle || "Novelty"})`}
          </div>
        </div>

        {/* Check Any Ticket # Status Bar */}
        <form onSubmit={handleLookupAnyTicket} className="w-full flex items-center gap-2">
          <label htmlFor="guest-ticket-lookup-input" className="sr-only">
            Check status of another ticket number
          </label>
          <input
            id="guest-ticket-lookup-input"
            type="text"
            inputMode="numeric"
            value={lookupInput}
            onChange={(e) => setLookupInput(e.target.value.replace(/\D/g, ""))}
            placeholder="Check another Ticket # (e.g. 102)"
            className="flex-1 rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white placeholder-white/40 focus:border-[#0099FF] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15"
          >
            <Search className="h-3.5 w-3.5 text-[#38adff]" aria-hidden="true" /> Check
          </button>
        </form>
        {lookupResult && (
          <p role="status" className="w-full rounded-xl border border-white/10 bg-[#040c18] px-3 py-2 text-xs text-white/85">
            {lookupResult}
          </p>
        )}

        {!feedbackSaved ? (
          <div className="w-full rounded-2xl border border-white/10 bg-[#040c18] p-4 space-y-3">
            <p className="text-xs font-bold text-white/85">How was your experience?</p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5 stars`}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-7 w-7 ${
                      star <= rating ? "fill-amber-400 text-amber-400" : "text-white/25"
                    }`}
                  />
                </button>
              ))}
            </div>
            <label htmlFor="guest-feedback-comment" className="sr-only">
              Optional feedback comment
            </label>
            <textarea
              id="guest-feedback-comment"
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Leave an optional comment..."
              className="w-full rounded-xl border border-white/15 bg-[#061426] p-2.5 text-xs text-white placeholder-white/35 focus:border-[#0099FF] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSaveFeedback}
              className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              Submit Feedback
            </button>
          </div>
        ) : (
          <p className="text-xs font-bold text-emerald-300">✓ Thank you for your feedback!</p>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 text-xs font-bold uppercase tracking-wider text-white/80 hover:bg-white/10"
        >
          Back to Studio
        </button>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 5. PURE-JS ISO/IEC 18004 SCANNABLE QR MATRIX ENCODER (Versions 1..6, Up to 134 Bytes!)
// ============================================================================
const QR_SPECS = [
  { ver: 1, size: 21, data: 16, blocks: 1, blockData: 16, blockEc: 10, align: [], formatBits: 0x5412 },
  { ver: 2, size: 25, data: 28, blocks: 1, blockData: 28, blockEc: 16, align: [6, 18], formatBits: 0x5412 },
  { ver: 3, size: 29, data: 44, blocks: 1, blockData: 44, blockEc: 26, align: [6, 22], formatBits: 0x5412 },
  { ver: 4, size: 33, data: 64, blocks: 2, blockData: 32, blockEc: 18, align: [6, 26], formatBits: 0x5412 },
  { ver: 5, size: 37, data: 86, blocks: 2, blockData: 43, blockEc: 24, align: [6, 30], formatBits: 0x5412 },
  { ver: 6, size: 41, data: 108, blocks: 4, blockData: 27, blockEc: 16, align: [6, 34], formatBits: 0x5412 },
  { ver: 6, size: 41, data: 136, blocks: 2, blockData: 68, blockEc: 18, align: [6, 34], formatBits: 0x77c4 }, // V6-L for long URLs up to 134 chars
];

function gfMul(a, b, exp, log) {
  return a === 0 || b === 0 ? 0 : exp[(log[a] + log[b]) % 255];
}

function computeReedSolomon(dataBytes, ecLen) {
  const exp = new Uint8Array(512);
  const log = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    exp[i] = x;
    log[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];

  let gen = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(gen.length + 1).fill(0);
    const factor = exp[i];
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], factor, exp, log);
    }
    gen = next;
  }

  const msg = new Uint8Array(dataBytes.length + ecLen);
  msg.set(dataBytes, 0);
  for (let i = 0; i < dataBytes.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        msg[i + j] ^= gfMul(gen[j], coef, exp, log);
      }
    }
  }
  return msg.slice(dataBytes.length);
}

export function encodeScannableQrMatrix(text) {
  const utf8 = Array.from(
    new TextEncoder().encode((text || "https://nextlevelgamingevents.com").slice(0, 134))
  );
  const spec =
    QR_SPECS.find((s) => utf8.length + 2 <= s.data) || QR_SPECS[QR_SPECS.length - 1];

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(utf8.length, 8);
  utf8.forEach((b) => pushBits(b, 8));
  const maxBits = spec.data * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i + b];
    dataBytes.push(byte);
  }
  let padToggle = true;
  while (dataBytes.length < spec.data) {
    dataBytes.push(padToggle ? 0xec : 0x11);
    padToggle = !padToggle;
  }

  // Generic ISO/IEC 18004 multi-block Reed-Solomon interleaving
  const dataBlocks = [];
  const ecBlocks = [];
  for (let b = 0; b < spec.blocks; b++) {
    const slice = Uint8Array.from(
      dataBytes.slice(b * spec.blockData, (b + 1) * spec.blockData)
    );
    dataBlocks.push(slice);
    ecBlocks.push(computeReedSolomon(slice, spec.blockEc));
  }
  const finalCodewords = [];
  for (let i = 0; i < spec.blockData; i++) {
    for (let b = 0; b < spec.blocks; b++) finalCodewords.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.blockEc; i++) {
    for (let b = 0; b < spec.blocks; b++) finalCodewords.push(ecBlocks[b][i]);
  }

  const size = spec.size;
  const grid = Array.from({ length: size }, () => new Int8Array(size));
  const reserved = Array.from({ length: size }, () => new Uint8Array(size));

  const setModule = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    grid[r][c] = dark ? 1 : -1;
    reserved[r][c] = 1;
  };

  const placeFinder = (row, col) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setModule(row + dr, col + dc, inOuter && (onBorder || inCore));
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  if (spec.align.length) {
    const [a0, a1] = spec.align;
    [
      [a0, a0],
      [a0, a1],
      [a1, a0],
      [a1, a1],
    ].forEach(([cr, cc]) => {
      if (reserved[cr][cc]) return;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
          setModule(cr + dr, cc + dc, dark);
        }
      }
    });
  }

  for (let i = 8; i < size - 8; i++) {
    if (!reserved[6][i]) setModule(6, i, i % 2 === 0);
    if (!reserved[i][6]) setModule(i, 6, i % 2 === 0);
  }

  setModule(size - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) reserved[8][i] = 1;
    if (!reserved[i][8]) reserved[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = 1;
    reserved[size - 1 - i][8] = 1;
  }

  const allBits = [];
  finalCodewords.forEach((b) => {
    for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
  });

  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = right - dc;
        if (!reserved[r][c]) {
          let bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          if ((r + c) % 2 === 0) bit ^= 1;
          grid[r][c] = bit ? 1 : -1;
        }
      }
    }
    upward = !upward;
  }

  const formatBits = spec.formatBits;
  const fBit = (i) => ((formatBits >> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) setModule(8, i, fBit(14 - i));
  setModule(8, 7, fBit(8));
  setModule(8, 8, fBit(7));
  setModule(7, 8, fBit(6));
  for (let i = 0; i < 6; i++) setModule(5 - i, 8, fBit(5 - i));

  for (let i = 0; i < 8; i++) setModule(8, size - 1 - i, fBit(i));
  for (let i = 0; i < 7; i++) setModule(size - 7 + i, 8, fBit(14 - i));

  return { size, modules: grid.map((row) => Array.from(row, (v) => v === 1)) };
}

export const QRDesignerModal = ({ isOpen, onClose, selectedProduct, onAddQrToCanvas }) => {
  const qrCanvasRef = useRef(null);
  const logoInputRef = useRef(null);
  const [mode, setMode] = useState("decal");
  const [urlText, setUrlText] = useState("https://nextlevelgamingevents.com");
  const [dotStyle, setDotStyle] = useState("rounded");
  const [dotsColor, setDotsColor] = useState("#0066FD");
  const [eyesColor, setEyesColor] = useState("#041224");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [transparentBg, setTransparentBg] = useState(false);
  const [centerLogoImg, setCenterLogoImg] = useState(null);

  useEffect(() => {
    if (isOpen && mode === "kiosk-poster" && selectedProduct) {
      setUrlText(
        `${window.location.origin}/admin/build-novelty?guest=1`
      );
    }
  }, [isOpen, mode, selectedProduct]);

  const drawQrCanvas = useCallback(() => {
    const canvas = qrCanvasRef.current;
    if (!canvas) return;
    const pxSize = 520;
    canvas.width = pxSize;
    canvas.height = pxSize;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, pxSize, pxSize);

    if (!transparentBg) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(0, 0, pxSize, pxSize, 28);
      ctx.fill();
    }

    const { size, modules } = encodeScannableQrMatrix(urlText);
    const quiet = 3;
    const cell = pxSize / (size + quiet * 2);

    const isFinderZone = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!modules[r][c]) continue;
        const x = (c + quiet) * cell;
        const y = (r + quiet) * cell;
        ctx.fillStyle = isFinderZone(r, c) ? eyesColor : dotsColor;
        ctx.beginPath();
        if (dotStyle === "dots") {
          ctx.arc(x + cell / 2, y + cell / 2, cell * 0.44, 0, Math.PI * 2);
        } else if (dotStyle === "rounded") {
          ctx.roundRect(x + cell * 0.04, y + cell * 0.04, cell * 0.92, cell * 0.92, cell * 0.3);
        } else {
          ctx.rect(x, y, cell + 0.4, cell + 0.4);
        }
        ctx.fill();
      }
    }

    if (centerLogoImg) {
      const box = pxSize * 0.18;
      const bx = (pxSize - box) / 2;
      const by = (pxSize - box) / 2;
      ctx.fillStyle = transparentBg ? "#ffffff" : bgColor;
      ctx.beginPath();
      ctx.roundRect(bx - 6, by - 6, box + 12, box + 12, 14);
      ctx.fill();
      ctx.drawImage(centerLogoImg, bx, by, box, box);
    }
  }, [urlText, dotStyle, dotsColor, eyesColor, bgColor, transparentBg, centerLogoImg]);

  useEffect(() => {
    if (isOpen) drawQrCanvas();
  }, [isOpen, drawQrCanvas]);

  const buildKioskPosterDataUrl = () => {
    if (!qrCanvasRef.current) return "";
    const poster = document.createElement("canvas");
    poster.width = 1275;
    poster.height = 1650;
    const pctx = poster.getContext("2d");
    pctx.fillStyle = "#ffffff";
    pctx.fillRect(0, 0, poster.width, poster.height);
    pctx.strokeStyle = "#0066FD";
    pctx.lineWidth = 18;
    pctx.strokeRect(48, 48, poster.width - 96, poster.height - 96);

    pctx.fillStyle = "#041224";
    pctx.font = "900 44px Arial, sans-serif";
    pctx.textAlign = "center";
    pctx.fillText("NEXT LEVEL GAMING & NOVELTIES", poster.width / 2, 180);

    pctx.fillStyle = "#0066FD";
    pctx.font = "900 64px Arial, sans-serif";
    pctx.fillText(
      "CHOOSE YOUR NOVELTY",
      poster.width / 2,
      280,
      poster.width - 160
    );

    pctx.fillStyle = "#334155";
    pctx.font = "bold 32px Arial, sans-serif";
    pctx.fillText("SCAN WITH YOUR PHONE CAMERA TO DESIGN", poster.width / 2, 365);

    pctx.drawImage(qrCanvasRef.current, (poster.width - 760) / 2, 440, 760, 760);

    pctx.fillStyle = "#0f172a";
    pctx.font = "bold 30px Arial, sans-serif";
    pctx.fillText(
      "Design on your phone → Send to Printer → Pick up by Ticket #!",
      poster.width / 2,
      1320
    );
    return poster.toDataURL("image/jpeg", 0.94);
  };

  const handlePrintKioskPoster = () => {
    const url = buildKioskPosterDataUrl();
    if (!url) return;
    triggerZeroMarginHardwarePrint([url], {
      paperId: "letter",
      orientation: "portrait",
      jobTitle: `${selectedProduct?.title || "Station"} QR Poster`,
    });
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="qr-decal-designer-title"
      title='2" × 2" Designer QR Decals & Station Kiosk Poster'
      subtitle="Generate camera-scannable custom QR decals for novelties or print an event table QR poster"
      maxWidth="max-w-3xl"
    >
      <input
        ref={logoInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const r = new FileReader();
          r.onload = () => {
            const img = new Image();
            img.onload = () => setCenterLogoImg(img);
            img.src = r.result;
          };
          r.readAsDataURL(f);
        }}
        className="hidden"
      />

      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMode("decal")}
          className={`rounded-full border px-4 py-1.5 text-xs font-bold ${
            mode === "decal"
              ? "border-[#0099FF] bg-[#0099FF] text-white"
              : "border-white/15 bg-white/5 text-white/70"
          }`}
        >
          2&quot; × 2&quot; Designer QR Decal
        </button>
        <button
          type="button"
          onClick={() => setMode("kiosk-poster")}
          className={`rounded-full border px-4 py-1.5 text-xs font-bold ${
            mode === "kiosk-poster"
              ? "border-[#0099FF] bg-[#0099FF] text-white"
              : "border-white/15 bg-white/5 text-white/70"
          }`}
        >
          All products · Guest QR poster
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-6 flex flex-col items-center gap-2">
          <div className="rounded-2xl border border-white/15 bg-[#081220] p-4">
            <canvas ref={qrCanvasRef} className="w-64 h-64 object-contain rounded-xl" />
          </div>
          <span className="text-[11px] text-white/50">100% Scannable ISO QR · Up to 134 chars</span>
        </div>

        <div className="md:col-span-6 flex flex-col gap-3.5">
          <label className="grid gap-1 text-xs font-semibold text-white/80">
            Destination URL or Text
            <input
              type="text"
              value={urlText}
              onChange={(e) => setUrlText(e.target.value)}
              placeholder="https://your-website.com"
              className="rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white"
            />
          </label>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 block mb-1">
              Dot Module Style
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {["square", "rounded", "dots"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setDotStyle(s)}
                  className={`rounded-xl border py-1.5 text-xs font-bold capitalize ${
                    dotStyle === s
                      ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                      : "border-white/10 bg-white/5 text-white/65"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5">
              <span>Dots</span>
              <input
                type="color"
                value={dotsColor}
                onChange={(e) => setDotsColor(e.target.value)}
                className="h-5 w-6 bg-transparent border-0 cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5">
              <span>Eyes</span>
              <input
                type="color"
                value={eyesColor}
                onChange={(e) => setEyesColor(e.target.value)}
                className="h-5 w-6 bg-transparent border-0 cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5">
              <span>BG</span>
              <input
                type="color"
                disabled={transparentBg}
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-5 w-6 bg-transparent border-0 cursor-pointer disabled:opacity-30"
              />
            </label>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={transparentBg}
                onChange={(e) => setTransparentBg(e.target.checked)}
                className="accent-[#0099FF]"
              />
              Transparent Background
            </label>
            <button
              type="button"
              onClick={() => (centerLogoImg ? setCenterLogoImg(null) : logoInputRef.current?.click())}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white hover:bg-white/10"
            >
              {centerLogoImg ? "Remove Center Logo" : "+ Center Logo"}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            {mode === "kiosk-poster" ? (
              <>
                <button
                  type="button"
                  onClick={handlePrintKioskPoster}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-500"
                >
                  <Printer className="h-4 w-4" /> Print Poster
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const url = buildKioskPosterDataUrl();
                    if (url) {
                      downloadMultiPagePdf([url], {
                        paperId: "letter",
                        filename: `${selectedProduct?.id || "station"}-qr-poster.pdf`,
                      });
                    }
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:brightness-110"
                >
                  <Download className="h-4 w-4" /> Poster PDF
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (qrCanvasRef.current) {
                    onAddQrToCanvas?.(qrCanvasRef.current.toDataURL("image/png"), "Custom QR Decal");
                    onClose();
                  }
                }}
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl blue-gradient-bg py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:brightness-110"
              >
                <QrCode className="h-4 w-4" /> Place QR Decal on Novelty Canvas
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (!qrCanvasRef.current) return;
                const a = document.createElement("a");
                a.href = qrCanvasRef.current.toDataURL("image/png");
                a.download = `nxtlvl-qr-${Date.now()}.png`;
                a.click();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white/85 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" /> Download PNG
            </button>
            <button
              type="button"
              onClick={() => {
                if (!qrCanvasRef.current) return;
                triggerZeroMarginHardwarePrint([qrCanvasRef.current.toDataURL("image/png")], {
                  paperId: "letter",
                  jobTitle: "2x2 QR Decal Print",
                });
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white/85 hover:bg-white/10"
            >
              <Printer className="h-3.5 w-3.5" /> Print QR Now
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};
