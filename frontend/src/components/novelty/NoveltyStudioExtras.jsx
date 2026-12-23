import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Smartphone,
  Upload,
  Camera,
  CheckCircle2,
  Printer,
  Download,
  Sparkles,
  Search,
  Star,
  Trash2,
  SlidersHorizontal,
  FolderOpen,
  RefreshCw,
  Lock,
  Unlock,
  Copy,
  Check,
  Image as ImageIcon,
  Type,
  Layers,
  ExternalLink,
} from "lucide-react";
import { StudioModalDialog } from "./NoveltyPhase1Tools";
import {
  encodeScannableQrMatrix,
  enqueueNoveltyPrintJob,
  triggerZeroMarginHardwarePrint,
  downloadMultiPagePdf,
  loadLocalPrintQueue,
} from "./NoveltyPrintEngine";
import { supabase, CMS_MEDIA_BUCKET } from "../../lib/supabase";

// ============================================================================
// SHARED STORAGE KEYS & CROSS-DEVICE SUPABASE BEACON HELPERS
// ============================================================================
export const SAVED_GALLERY_KEY = "nxtlvl-saved-gallery-v1";
export const OPERATOR_PIN_KEY = "nxtlvl-operator-pin-v1";
export const LAST_GUEST_TICKET_KEY = "nxtlvl-last-guest-ticket-v1";

export function getOperatorPin() {
  return localStorage.getItem(OPERATOR_PIN_KEY) || "1234";
}

export function setOperatorPin(nextPin) {
  const clean = String(nextPin || "").replace(/\D/g, "").slice(0, 6);
  if (clean.length >= 4) {
    localStorage.setItem(OPERATOR_PIN_KEY, clean);
    return clean;
  }
  return getOperatorPin();
}

// Create a tiny 1x1 valid PNG blob (< 100 bytes) that satisfies cms-media RLS
// (`bucket_id = 'cms-media' and name like 'novelty-designs/%'`, upsert: false)
let cachedTinyPngBlob = null;
export async function getTinyBeaconPngBlob() {
  if (cachedTinyPngBlob) return cachedTinyPngBlob;
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0099ff";
  ctx.fillRect(0, 0, 1, 1);
  cachedTinyPngBlob = await new Promise((resolve) =>
    c.toBlob((b) => resolve(b), "image/png")
  );
  return cachedTinyPngBlob;
}

export async function publishKioskSignal(signalName) {
  try {
    const blob = await getTinyBeaconPngBlob();
    if (!blob) return false;
    const path = `novelty-designs/kiosk-signals/${signalName}.png`;
    const { error } = await supabase.storage.from(CMS_MEDIA_BUCKET).upload(path, blob, {
      contentType: "image/png",
      cacheControl: "60",
      upsert: false,
    });
    return !error;
  } catch {
    return false;
  }
}

export async function fetchLatestKioskSignals() {
  let latestEpoch = Number(localStorage.getItem("nxtlvl-novelty-creation-epoch-v1") || "0");
  const unlockedTickets = new Set();
  try {
    const { data } = await supabase.storage
      .from(CMS_MEDIA_BUCKET)
      .list("novelty-designs/kiosk-signals", {
        limit: 60,
        sortBy: { column: "created_at", order: "desc" },
      });
    if (Array.isArray(data)) {
      data.forEach((f) => {
        const name = f?.name || "";
        const epochMatch = name.match(/^epoch__(\d+)\.png$/);
        if (epochMatch) {
          const ts = Number(epochMatch[1]);
          if (ts > latestEpoch) latestEpoch = ts;
        }
        const ticketMatch = name.match(/^ticketunlock__(\d+)__(\d+)\.png$/);
        if (ticketMatch) {
          unlockedTickets.add(String(ticketMatch[1]));
        }
      });
    }
  } catch {
    // Offline fallback uses localStorage epoch
  }
  return { latestEpoch, unlockedTickets };
}

// Compress a dataURL to a compact JPEG dataURL so localStorage never overflows
async function createCompactGalleryThumb(dataUrl, maxDim = 680) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const w = img.naturalWidth || img.width || 640;
      const h = img.naturalHeight || img.height || 440;
      const scale = Math.min(1, maxDim / Math.max(w, h));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w * scale));
      c.height = Math.max(1, Math.round(h * scale));
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", 0.84));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function loadLocalSavedGallery() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_GALLERY_KEY) || "[]");
  } catch {
    return [];
  }
}

export function writeLocalSavedGallery(items) {
  try {
    localStorage.setItem(SAVED_GALLERY_KEY, JSON.stringify(items.slice(0, 48)));
  } catch {
    localStorage.setItem(SAVED_GALLERY_KEY, JSON.stringify(items.slice(0, 18)));
  }
}

export async function saveDesignToLocalGallery({
  id,
  imageDataUrl,
  imageUrl,
  productId,
  productTitle,
  title,
  favorite = false,
}) {
  const src = imageDataUrl || imageUrl;
  if (!src) return null;
  const thumbDataUrl = src.startsWith("data:") ? await createCompactGalleryThumb(src) : src;
  const existing = loadLocalSavedGallery();
  const entryId = id || (crypto.randomUUID ? crypto.randomUUID() : `gal-${Date.now()}`);
  const entry = {
    id: entryId,
    productId: productId || "trucker-hats",
    productTitle: productTitle || "Custom Novelty",
    title: title || `${productTitle || "Design"} · ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`,
    imageUrl: imageUrl || thumbDataUrl,
    thumbDataUrl,
    favorite: Boolean(favorite),
    createdAt: new Date().toISOString(),
  };
  const next = [entry, ...existing.filter((x) => x.id !== entryId)];
  writeLocalSavedGallery(next);
  return entry;
}

// ============================================================================
// 1. OPERATOR KIOSK PIN SECURITY GATE MODAL
// ============================================================================
export const KioskPinModal = ({
  isOpen,
  onClose,
  mode = "unlock", // "lock" | "unlock"
  stationTitle = "Current Station",
  onSuccess,
}) => {
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setPinInput(mode === "lock" ? getOperatorPin() : "");
      setPinError("");
    }
  }, [isOpen, mode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = pinInput.replace(/\D/g, "");
    if (mode === "lock") {
      if (clean.length < 4) {
        setPinError("Please enter a 4 to 6 digit operator PIN.");
        return;
      }
      setOperatorPin(clean);
      onSuccess?.(clean);
      onClose();
      return;
    }
    if (clean === getOperatorPin()) {
      onSuccess?.(clean);
      onClose();
    } else {
      setPinError("Incorrect operator PIN. Ask the novelty booth operator to unlock.");
      setPinInput("");
    }
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="kiosk-pin-gate-title"
      title={mode === "lock" ? "Lock Kiosk to This Novelty Station" : "Operator PIN Required"}
      subtitle={
        mode === "lock"
          ? `Set or confirm the 4–6 digit operator PIN before locking this tablet to ${stationTitle}.`
          : "This event kiosk is locked to a single novelty station. Enter the operator PIN to unlock."
      }
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="kiosk-operator-pin-input" className="block text-xs font-bold uppercase tracking-wider text-[#63baff] mb-1.5">
            {mode === "lock" ? "Operator Unlock PIN (4–6 Digits)" : "Enter Operator PIN"}
          </label>
          <input
            id="kiosk-operator-pin-input"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus
            maxLength={6}
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value.replace(/\D/g, ""));
              setPinError("");
            }}
            placeholder="••••"
            className="w-full rounded-xl border border-white/20 bg-[#040c18] px-4 py-3 text-center text-2xl font-mono tracking-[0.4em] text-white focus:border-[#0099FF] focus:outline-none"
          />
          {mode === "lock" && (
            <p className="mt-1.5 text-[11px] text-white/50">
              Remember this PIN ({pinInput || "1234"}) to unlock the kiosk or switch novelty stations later.
            </p>
          )}
        </div>

        {pinError && (
          <p role="alert" className="rounded-xl border border-red-400/35 bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-200">
            {pinError}
          </p>
        )}

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/75 hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:brightness-110"
          >
            {mode === "lock" ? (
              <>
                <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Lock Station
              </>
            ) : (
              <>
                <Unlock className="h-3.5 w-3.5" aria-hidden="true" /> Unlock Kiosk
              </>
            )}
          </button>
        </div>
      </form>
    </StudioModalDialog>
  );
};

// ============================================================================
// 2. PHONE-TO-KIOSK QR PHOTO UPLOAD BRIDGE MODAL (`/phone-upload/:session`)
// ============================================================================
function renderQrToCanvas(canvas, text, fg = "#041224", bg = "#ffffff") {
  if (!canvas) return;
  const pxSize = 320;
  canvas.width = pxSize;
  canvas.height = pxSize;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, pxSize, pxSize);
  const { size, modules } = encodeScannableQrMatrix(text);
  const quiet = 3;
  const cell = pxSize / (size + quiet * 2);
  ctx.fillStyle = fg;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!modules[r][c]) continue;
      ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell + 0.35, cell + 0.35);
    }
  }
}

export const PhoneUploadBridgeModal = ({
  isOpen,
  onClose,
  productTitle,
  onReceivePhoto,
}) => {
  const qrCanvasRef = useRef(null);
  const seenFilesRef = useRef(new Set());
  const [sessionId, setSessionId] = useState("");
  const [receivedCount, setReceivedCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState("Waiting for phone camera scan…");

  useEffect(() => {
    if (!isOpen) return;
    const fresh =
      Math.random().toString(36).slice(2, 6) +
      Date.now().toString(36).slice(-4);
    seenFilesRef.current = new Set();
    setSessionId(fresh);
    setReceivedCount(0);
    setCopied(false);
    setStatusMsg("Waiting for phone camera scan…");
  }, [isOpen]);

  const uploadUrl = sessionId
    ? `${window.location.origin}/admin/build-novelty?pu=${sessionId}`
    : "";
  const phonePrintUrl = `${window.location.origin}/admin/build-novelty?phonePrint=1`;

  useEffect(() => {
    if (isOpen && uploadUrl && qrCanvasRef.current) {
      renderQrToCanvas(qrCanvasRef.current, uploadUrl);
    }
  }, [isOpen, uploadUrl]);

  // Poll Supabase storage folder every 2.5s for incoming smartphone photos
  useEffect(() => {
    if (!isOpen || !sessionId) return undefined;
    let active = true;
    const folder = `novelty-designs/phone-bridge-${sessionId}`;

    const pollIncoming = async () => {
      try {
        const { data, error } = await supabase.storage
          .from(CMS_MEDIA_BUCKET)
          .list(folder, { limit: 20, sortBy: { column: "created_at", order: "asc" } });
        if (!active || error || !Array.isArray(data)) return;

        for (const file of data) {
          if (!file?.name || file.name.startsWith(".") || seenFilesRef.current.has(file.name)) {
            continue;
          }
          seenFilesRef.current.add(file.name);
          const fullPath = `${folder}/${file.name}`;
          const { data: pub } = supabase.storage.from(CMS_MEDIA_BUCKET).getPublicUrl(fullPath);
          if (pub?.publicUrl) {
            // Convert to dataURL so canvas tainting never blocks BG removal or print export
            try {
              const resp = await fetch(pub.publicUrl);
              const blob = await resp.blob();
              const dataUrl = await new Promise((res) => {
                const r = new FileReader();
                r.onload = () => res(r.result);
                r.readAsDataURL(blob);
              });
              if (active && typeof dataUrl === "string") {
                onReceivePhoto?.(dataUrl, `Phone Photo ${seenFilesRef.current.size}`);
                setReceivedCount((c) => c + 1);
                setStatusMsg("✓ Photo beamed onto canvas! You can send another or close this window.");
              }
            } catch {
              onReceivePhoto?.(pub.publicUrl, `Phone Photo ${seenFilesRef.current.size}`);
              setReceivedCount((c) => c + 1);
              setStatusMsg("✓ Photo beamed onto canvas!");
            }
          }
        }
      } catch {
        // Ignore transient conference Wi-Fi hiccups
      }
    };

    const timer = setInterval(pollIncoming, 2500);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [isOpen, sessionId, onReceivePhoto]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(uploadUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="phone-qr-bridge-title"
      title="Send Photo From Phone (QR Bridge)"
      subtitle={`Scan with any iPhone or Android camera to beam camera-roll photos or selfies directly onto ${productTitle || "the canvas"}`}
      maxWidth="max-w-2xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-6 flex flex-col items-center gap-3">
          <div className="rounded-2xl border-4 border-[#0099FF]/50 bg-white p-3 shadow-[0_0_30px_rgba(0,153,255,0.25)]">
            <canvas
              ref={qrCanvasRef}
              aria-label="Scannable QR code for smartphone photo upload"
              className="w-60 h-60 object-contain block"
            />
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-[#63baff]">
            Session: {sessionId || "…"}
          </span>
        </div>

        <div className="md:col-span-6 flex flex-col gap-3.5">
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl border p-3.5 text-xs font-bold flex items-center gap-2.5 ${
              receivedCount > 0
                ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200"
                : "border-[#0099FF]/35 bg-[#0099FF]/10 text-[#9ed6ff]"
            }`}
          >
            {receivedCount > 0 ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0" aria-hidden="true" />
            ) : (
              <RefreshCw className="h-4 w-4 animate-spin text-[#38adff] shrink-0" aria-hidden="true" />
            )}
            <span>
              {statusMsg}
              {receivedCount > 0 ? ` (${receivedCount} received)` : ""}
            </span>
          </div>

          <ol className="space-y-2 text-xs text-white/80 list-decimal list-inside rounded-2xl border border-white/10 bg-[#040c18] p-3.5">
            <li>Open your phone&apos;s Camera app and point it at the QR code.</li>
            <li>Tap the link banner to open the instant photo sender (no login or app required).</li>
            <li>Pick a selfie or snap a photo — it appears on this studio canvas automatically!</li>
          </ol>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="min-h-[40px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5 text-[#38adff]" />}
              <span>{copied ? "Copied Link!" : "Copy Mobile Link"}</span>
            </button>
            <a
              href={uploadUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0099FF]/40 bg-[#0099FF]/15 px-3 py-2 text-xs font-bold text-white hover:bg-[#0099FF]/25"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#63baff]" aria-hidden="true" />
              <span>Open Uploader</span>
            </a>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
            <a
              href={phonePrintUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-semibold text-[#63baff] hover:underline inline-flex items-center gap-1"
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" /> Open Mobile 1–4 Photo Quick Print (/phone-print)
            </a>
            {receivedCount > 0 && (
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 3. STANDALONE MOBILE UPLOADER & PHONE QUICK PRINT VIEW (`?pu=` & `?phonePrint=1`)
// ============================================================================
async function compressImageFileToJpegBlob(file, maxDim = 1500, quality = 0.88) {
  const dataUrl = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(new Error("Could not read photo file."));
    r.readAsDataURL(file);
  });
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = () => reject(new Error("Could not decode image."));
    i.src = dataUrl;
  });
  const w = img.naturalWidth || img.width || 1000;
  const h = img.naturalHeight || img.height || 1000;
  const scale = Math.min(1, maxDim / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/jpeg", quality)
  );
  return { blob, previewUrl: canvas.toDataURL("image/jpeg", quality), imgObj: img };
}

export const MobilePhoneBridgeView = ({
  sessionId,
  initialMode = "upload", // "upload" | "print"
  products = [],
  onExitToStudio,
}) => {
  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);
  const printInputRef = useRef(null);
  const sheetCanvasRef = useRef(null);

  const [tab, setTab] = useState(sessionId ? initialMode : "print");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedThumbs, setUploadedThumbs] = useState([]);
  const [uploadError, setUploadError] = useState("");

  // Mobile Quick Print (/phone-print) state: 1, 2, 3, or 4 photos per sheet
  const [printPhotos, setPrintPhotos] = useState([]); // { id, imgObj, src, name }
  const [slotsPerSheet, setSlotsPerSheet] = useState(2); // 1 | 2 | 3 | 4
  const [mirrorPrint, setMirrorPrint] = useState(false);
  const [targetQueueId, setTargetQueueId] = useState(products[0]?.id || "trucker-hats");
  const [isSendingQueue, setIsSendingQueue] = useState(false);
  const [queuedTicket, setQueuedTicket] = useState(null);

  const handleBeamFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length || !sessionId) return;
    setIsUploading(true);
    setUploadError("");
    try {
      for (const file of files) {
        const { blob, previewUrl } = await compressImageFileToJpegBlob(file, 1500, 0.88);
        const path = `novelty-designs/phone-bridge-${sessionId}/photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.jpg`;
        const { error } = await supabase.storage.from(CMS_MEDIA_BUCKET).upload(path, blob, {
          contentType: "image/jpeg",
          cacheControl: "3600",
          upsert: false,
        });
        if (error) throw error;
        setUploadedThumbs((curr) => [previewUrl, ...curr]);
      }
    } catch (err) {
      setUploadError(err?.message || "Could not send photo. Please check Wi-Fi/cellular and try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddPrintPhotos = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    const loaded = [];
    for (const file of files.slice(0, 8)) {
      try {
        const { previewUrl } = await compressImageFileToJpegBlob(file, 1400, 0.9);
        const imgObj = await new Promise((res) => {
          const im = new Image();
          im.onload = () => res(im);
          im.src = previewUrl;
        });
        loaded.push({
          id: `pp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: file.name,
          src: previewUrl,
          imgObj,
        });
      } catch {
        // Skip unreadable file
      }
    }
    setPrintPhotos((curr) => {
      const next = [...curr, ...loaded];
      setSlotsPerSheet(Math.min(4, Math.max(1, next.length)));
      return next;
    });
  };

  const renderQuickPrintCanvas = useCallback(
    (canvas, dpi = 120) => {
      if (!canvas) return;
      const cw = Math.round(8.5 * dpi);
      const ch = Math.round(11 * dpi);
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cw, ch);

      ctx.save();
      if (mirrorPrint) {
        ctx.translate(cw, 0);
        ctx.scale(-1, 1);
      }
      const margin = Math.round(dpi * 0.35);
      const gap = Math.round(dpi * 0.2);
      const cols = slotsPerSheet === 4 ? 2 : 1;
      const rows = slotsPerSheet === 4 ? 2 : slotsPerSheet;
      const cellW = (cw - margin * 2 - gap * (cols - 1)) / cols;
      const cellH = (ch - margin * 2 - gap * (rows - 1)) / rows;

      for (let i = 0; i < slotsPerSheet; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = margin + c * (cellW + gap);
        const y = margin + r * (cellH + gap);
        ctx.strokeStyle = "#cbd5e1";
        ctx.setLineDash([6, 5]);
        ctx.strokeRect(x, y, cellW, cellH);
        ctx.setLineDash([]);
        const item = printPhotos[i] || printPhotos[0];
        if (item?.imgObj) {
          const sw = item.imgObj.naturalWidth || item.imgObj.width || 1;
          const sh = item.imgObj.naturalHeight || item.imgObj.height || 1;
          const sc = Math.min((cellW - 14) / sw, (cellH - 14) / sh);
          const dw = sw * sc;
          const dh = sh * sc;
          ctx.drawImage(item.imgObj, x + (cellW - dw) / 2, y + (cellH - dh) / 2, dw, dh);
        }
      }
      ctx.restore();
    },
    [mirrorPrint, printPhotos, slotsPerSheet]
  );

  useEffect(() => {
    if (tab === "print" && sheetCanvasRef.current) {
      renderQuickPrintCanvas(sheetCanvasRef.current, 90);
    }
  }, [tab, renderQuickPrintCanvas]);

  const exportHiResQuickPrintJpeg = () => {
    const hi = document.createElement("canvas");
    renderQuickPrintCanvas(hi, 220);
    return hi.toDataURL("image/jpeg", 0.93);
  };

  const handleSendQuickPrintToLaptop = async () => {
    if (!printPhotos.length) return;
    setIsSendingQueue(true);
    try {
      const prod = products.find((p) => p.id === targetQueueId) || {
        id: targetQueueId,
        title: "Phone Quick Print",
      };
      const job = await enqueueNoveltyPrintJob({
        imageDataUrl: exportHiResQuickPrintJpeg(),
        productId: prod.id,
        productTitle: prod.title,
        title: `Phone ${slotsPerSheet}-Up Print`,
        mirror: false,
        notes: "Sent from Mobile Quick Print (/phone-print)",
      });
      setQueuedTicket(job);
    } finally {
      setIsSendingQueue(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#040c17] text-white px-4 pt-6 pb-16"
      style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="mx-auto max-w-md space-y-5">
        <header className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#38adff]">
              NEXT LEVEL NOVELTY STUDIO
            </span>
            <h1 className="text-xl font-extrabold text-white">
              {tab === "upload" ? "Send Photo to Kiosk" : "Mobile Quick Print"}
            </h1>
          </div>
          <button
            type="button"
            onClick={onExitToStudio}
            className="min-h-[44px] rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white/80"
          >
            Full Studio
          </button>
        </header>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#061426] p-1.5">
          {sessionId && (
            <button
              type="button"
              onClick={() => setTab("upload")}
              className={`min-h-[44px] rounded-xl text-xs font-bold ${
                tab === "upload" ? "bg-[#0099FF] text-white" : "text-white/70"
              }`}
            >
              Beam to Kiosk ({sessionId})
            </button>
          )}
          <button
            type="button"
            onClick={() => setTab("print")}
            className={`${sessionId ? "" : "col-span-2"} min-h-[44px] rounded-xl text-xs font-bold ${
              tab === "print" ? "bg-[#0099FF] text-white" : "text-white/70"
            }`}
          >
            1–4 Photo Quick Print
          </button>
        </div>

        {tab === "upload" && sessionId && (
          <section className="rounded-3xl border border-white/15 bg-[#061426] p-5 space-y-4 shadow-2xl">
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleBeamFiles}
              className="hidden"
            />
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleBeamFiles}
              className="hidden"
            />

            <p className="text-xs text-white/75 leading-relaxed">
              Choose a photo from your camera roll or take a live selfie. It will appear directly on the novelty studio canvas within 2 seconds.
            </p>

            <div className="grid gap-3">
              <button
                type="button"
                disabled={isUploading}
                onClick={() => galleryInputRef.current?.click()}
                className="min-h-[54px] w-full inline-flex items-center justify-center gap-2.5 rounded-2xl blue-gradient-bg px-5 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg disabled:opacity-40"
              >
                <Upload className="h-5 w-5" aria-hidden="true" />
                <span>{isUploading ? "Beaming Photo…" : "Choose From Camera Roll"}</span>
              </button>

              <button
                type="button"
                disabled={isUploading}
                onClick={() => cameraInputRef.current?.click()}
                className="min-h-[52px] w-full inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white disabled:opacity-40"
              >
                <Camera className="h-5 w-5 text-[#38adff]" aria-hidden="true" />
                <span>Take Camera Photo</span>
              </button>
            </div>

            {uploadError && (
              <p role="alert" className="rounded-xl border border-red-400/35 bg-red-500/15 p-3 text-xs text-red-200">
                {uploadError}
              </p>
            )}

            {uploadedThumbs.length > 0 && (
              <div role="status" className="rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-4 space-y-3">
                <div className="flex items-center gap-2 text-emerald-200 text-xs font-extrabold">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>
                    ✓ {uploadedThumbs.length} {uploadedThumbs.length === 1 ? "photo" : "photos"} beamed to the kiosk canvas!
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {uploadedThumbs.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`Uploaded phone photo ${idx + 1}`}
                      className="h-20 w-full rounded-xl object-cover border border-white/20"
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {tab === "print" && (
          <section className="rounded-3xl border border-white/15 bg-[#061426] p-5 space-y-4 shadow-2xl">
            <input
              ref={printInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleAddPrintPhotos}
              className="hidden"
            />

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => printInputRef.current?.click()}
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 rounded-2xl blue-gradient-bg px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                <Upload className="h-4 w-4" aria-hidden="true" /> + Add Photos ({printPhotos.length})
              </button>
              {printPhotos.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPrintPhotos([])}
                  aria-label="Clear selected print photos"
                  className="min-h-[48px] rounded-2xl border border-red-400/30 bg-red-500/15 px-3.5 text-xs font-bold text-red-200"
                >
                  Clear
                </button>
              )}
            </div>

            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#63baff] mb-1.5">
                Photos Per Letter Sheet (8.5 × 11&quot;)
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSlotsPerSheet(n)}
                    className={`min-h-[44px] rounded-xl border text-xs font-bold ${
                      slotsPerSheet === n
                        ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                        : "border-white/10 bg-white/5 text-white/70"
                    }`}
                  >
                    {n} / pg
                  </button>
                ))}
              </div>
            </div>

            <label className="min-h-[44px] flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#040c18] px-3.5 py-2 text-xs font-bold text-amber-200 cursor-pointer">
              <input
                type="checkbox"
                checked={mirrorPrint}
                onChange={(e) => setMirrorPrint(e.target.checked)}
                className="h-4 w-4 accent-amber-500"
              />
              Mirror Sheet for Heat Transfer Paper
            </label>

            <div className="rounded-2xl border border-white/15 bg-[#040a14] p-3 flex justify-center">
              <canvas
                ref={sheetCanvasRef}
                aria-label="Mobile quick print sheet preview"
                className="max-h-72 w-auto rounded bg-white shadow-xl"
              />
            </div>

            <label htmlFor="mobile-target-station-select" className="block text-xs font-semibold text-white/80">
              Operator Station Queue (for Send to Laptop)
              <select
                id="mobile-target-station-select"
                value={targetQueueId}
                onChange={(e) => setTargetQueueId(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-2.5 pt-1">
              <button
                type="button"
                disabled={!printPhotos.length || isSendingQueue}
                onClick={handleSendQuickPrintToLaptop}
                className="min-h-[50px] w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white disabled:opacity-40"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{isSendingQueue ? "Sending to Laptop…" : "Send to Operator Laptop (Ticket #)"}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={!printPhotos.length}
                  onClick={() =>
                    downloadMultiPagePdf([exportHiResQuickPrintJpeg()], {
                      paperId: "letter",
                      orientation: "portrait",
                      filename: `phone-quick-print-${slotsPerSheet}up.pdf`,
                    })
                  }
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white disabled:opacity-40"
                >
                  <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
                </button>
                <button
                  type="button"
                  disabled={!printPhotos.length}
                  onClick={() =>
                    triggerZeroMarginHardwarePrint([exportHiResQuickPrintJpeg()], {
                      paperId: "letter",
                      jobTitle: "Phone Quick Print",
                    })
                  }
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-bold text-white disabled:opacity-40"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" /> AirPrint / Print
                </button>
              </div>
            </div>

            {queuedTicket && (
              <div role="status" className="rounded-2xl border border-amber-400/40 bg-amber-500/15 p-4 text-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                  SENT TO OPERATOR LAPTOP
                </span>
                <strong className="block text-3xl font-black text-white mt-0.5">
                  Ticket #{queuedTicket.ticketNumber}
                </strong>
                <span className="text-xs text-amber-100/80">
                  Est. wait ~{queuedTicket.estimateMinutes} min · {queuedTicket.productTitle}
                </span>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 4. VECTOR STENCILS, TATTOO MOTIFS & MUSTACHES/PROPS CATALOG (50 VECTORS)
// ============================================================================
export const STUDIO_VECTOR_MOTIFS = [
  // --- 18 HENNA & TRANSFER STENCILS (/henna parity) ---
  { id: "henna-mandala-sun", name: "Mandala Sunburst", category: "Henna Stencils", draw: (ctx) => {
    for (let i = 0; i < 16; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 8); ctx.beginPath(); ctx.moveTo(0, -48); ctx.quadraticCurveTo(22, -105, 0, -155); ctx.quadraticCurveTo(-22, -105, 0, -48); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -172, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    [28, 48, 82].forEach((r) => { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); });
  }},
  { id: "henna-lotus", name: "Lotus Mandala", category: "Henna Stencils", draw: (ctx) => {
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 4); ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(46, -65, 38, -145, 0, -175); ctx.bezierCurveTo(-38, -145, -46, -65, 0, -24); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -98, 7, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "henna-paisley", name: "Paisley Cluster", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, 150); ctx.bezierCurveTo(135, 150, 150, -35, 35, -135); ctx.bezierCurveTo(-35, -185, -80, -110, -25, -75); ctx.bezierCurveTo(25, -45, -115, 20, 0, 150); ctx.stroke();
    for (let r = 22; r <= 68; r += 23) { ctx.beginPath(); ctx.arc(16, 44, r, 0, Math.PI * 2); ctx.stroke(); }
  }},
  { id: "henna-celtic", name: "Celtic Eternity Knot", category: "Henna Stencils", draw: (ctx) => {
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 2); ctx.beginPath(); ctx.ellipse(0, -72, 46, 86, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "henna-aztec", name: "Aztec Sun Stone", category: "Henna Stencils", draw: (ctx) => {
    [36, 78, 125, 165].forEach((r) => { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); });
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 6); ctx.strokeRect(-14, -125, 28, 47); ctx.beginPath(); ctx.moveTo(-16, -165); ctx.lineTo(0, -192); ctx.lineTo(16, -165); ctx.stroke(); ctx.restore(); }
  }},
  { id: "henna-norse", name: "Norse Runic Compass", category: "Henna Stencils", draw: (ctx) => {
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 4); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -165); ctx.moveTo(-26, -135); ctx.lineTo(0, -165); ctx.lineTo(26, -135); ctx.moveTo(-22, -108); ctx.lineTo(22, -108); ctx.stroke(); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "henna-sea-turtle", name: "Polynesian Sea Turtle", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.ellipse(0, 10, 74, 98, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -118, 26, 0, Math.PI * 2); ctx.stroke();
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { ctx.beginPath(); ctx.ellipse(sx * 105, sy * 58, 42, 20, sx * sy * 0.55, 0, Math.PI * 2); ctx.stroke(); });
    ctx.strokeRect(-36, -34, 72, 88);
  }},
  { id: "henna-wave", name: "Sacred Ocean Wave", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.arc(0, 0, 160, 0, Math.PI * 2); ctx.stroke();
    for (let y = -40; y <= 110; y += 36) { ctx.beginPath(); ctx.moveTo(-135, y); ctx.bezierCurveTo(-55, y - 55, 55, y + 55, 135, y); ctx.stroke(); }
  }},
  { id: "henna-tiki", name: "Polynesian Tiki Mask", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.roundRect(-95, -155, 190, 310, 36); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-42, -55, 28, 18, -0.2, 0, Math.PI * 2); ctx.ellipse(42, -55, 28, 18, 0.2, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-62, 48, 124, 58, 18); ctx.stroke();
    for (let x = -40; x <= 40; x += 26) { ctx.beginPath(); ctx.moveTo(x, 48); ctx.lineTo(x, 106); ctx.stroke(); }
  }},
  { id: "henna-shark", name: "Tribal Shark", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-170, 10); ctx.quadraticCurveTo(-40, -85, 145, -10); ctx.quadraticCurveTo(30, 65, -170, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10, -45); ctx.lineTo(25, -135); ctx.lineTo(52, -38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-170, 10); ctx.lineTo(-205, -55); ctx.lineTo(-185, 10); ctx.lineTo(-205, 72); ctx.closePath(); ctx.stroke();
  }},
  { id: "henna-floral-branch", name: "Botanical Floral Vine", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-130, 155); ctx.bezierCurveTo(-40, 60, 40, -50, 125, -155); ctx.stroke();
    [-90, -35, 25, 80].forEach((t, i) => { const dir = i % 2 === 0 ? 1 : -1; ctx.beginPath(); ctx.ellipse(t + dir * 34, -t, 36, 16, dir * 0.6, 0, Math.PI * 2); ctx.stroke(); });
  }},
  { id: "henna-hand-mehndi", name: "Hand Mehndi Rosette", category: "Henna Stencils", draw: (ctx) => {
    for (let ring = 1; ring <= 3; ring++) {
      const r = ring * 46;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; ctx.beginPath(); ctx.arc(Math.cos(a) * (r + 12), Math.sin(a) * (r + 12), 10, 0, Math.PI * 2); ctx.stroke(); }
    }
  }},
  { id: "henna-crescent", name: "ornate Crescent & Star", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.arc(0, 0, 145, 0.4, Math.PI * 1.85); ctx.arc(44, -18, 115, Math.PI * 1.85, 0.4, true); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = (i * 4 * Math.PI) / 5 - Math.PI / 2; ctx[i === 0 ? "moveTo" : "lineTo"](55 + Math.cos(a) * 42, -15 + Math.sin(a) * 42); } ctx.closePath(); ctx.stroke();
  }},
  { id: "henna-tapering-vine", name: "Tapering Finger Vine", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, 175); ctx.bezierCurveTo(45, 85, -45, -45, 0, -175); ctx.stroke();
    for (let y = -135; y <= 135; y += 45) { ctx.beginPath(); ctx.arc(y % 90 === 0 ? 24 : -24, y, 16, 0, Math.PI * 2); ctx.stroke(); }
  }},
  { id: "henna-floral-geo", name: "Sacred Floral Geometry", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; ctx.beginPath(); ctx.arc(Math.cos(a) * 70, Math.sin(a) * 70, 70, 0, Math.PI * 2); ctx.stroke(); }
  }},
  { id: "henna-chinese-medallion", name: "Imperial Lattice Knot", category: "Henna Stencils", draw: (ctx) => {
    ctx.save(); ctx.rotate(Math.PI / 4); ctx.strokeRect(-115, -115, 230, 230); ctx.strokeRect(-75, -75, 150, 150); ctx.restore();
    ctx.strokeRect(-95, -95, 190, 190);
  }},
  { id: "henna-tribal-flame", name: "Tribal Symmetry Flame", category: "Henna Stencils", draw: (ctx) => {
    [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(0, 165); ctx.bezierCurveTo(s * 145, 85, s * 65, -45, s * 115, -155); ctx.bezierCurveTo(s * 25, -95, s * 55, 25, 0, -175); ctx.stroke(); });
  }},
  { id: "henna-nature-leaf", name: "Monstera & Fern Stencil", category: "Henna Stencils", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, 170); ctx.lineTo(0, -165); ctx.stroke();
    for (let y = -130; y <= 110; y += 40) { const w = 115 - Math.abs(y) * 0.45; ctx.beginPath(); ctx.ellipse(-w / 2 - 8, y, w / 2, 13, -0.35, 0, Math.PI * 2); ctx.ellipse(w / 2 + 8, y, w / 2, 13, 0.35, 0, Math.PI * 2); ctx.stroke(); }
  }},

  // --- 20 TATTOO & STREETWEAR MOTIFS (InkForge / Tattoos parity) ---
  { id: "motif-rose", name: "Traditional Tattoo Rose", category: "Tattoo Motifs", draw: (ctx) => {
    for (let r = 24; r <= 110; r += 28) { ctx.beginPath(); for (let a = 0; a <= Math.PI * 2; a += 0.2) { const rad = r + Math.sin(a * 5 + r) * 12; ctx[a === 0 ? "moveTo" : "lineTo"](Math.cos(a) * rad, -25 + Math.sin(a) * rad); } ctx.closePath(); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, 88); ctx.lineTo(0, 185); ctx.moveTo(0, 135); ctx.ellipse(42, 125, 34, 15, -0.4, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "motif-skull", name: "Biker Skull Emblem", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.arc(0, -30, 115, Math.PI * 0.82, Math.PI * 0.18, false); ctx.lineTo(62, 135); ctx.lineTo(-62, 135); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-44, -25, 28, 0, Math.PI * 2); ctx.arc(44, -25, 28, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(-16, 44); ctx.lineTo(16, 44); ctx.closePath(); ctx.fill();
    for (let x = -36; x <= 36; x += 24) { ctx.beginPath(); ctx.moveTo(x, 88); ctx.lineTo(x, 135); ctx.stroke(); }
  }},
  { id: "motif-snake", name: "Coiled Serpent", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.lineWidth *= 2.2;
    ctx.beginPath(); ctx.moveTo(-40, 165); ctx.bezierCurveTo(155, 135, -155, 25, 125, -45); ctx.bezierCurveTo(155, -85, 25, -155, -35, -135); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-45, -132, 28, 18, -0.3, 0, Math.PI * 2); ctx.fill();
  }},
  { id: "motif-dragon", name: "Dragon Crest", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-130, 135); ctx.bezierCurveTo(-160, -40, -20, -165, 115, -115); ctx.lineTo(65, -55); ctx.lineTo(145, -25); ctx.bezierCurveTo(35, 35, 65, 145, -130, 135); ctx.stroke();
    ctx.beginPath(); ctx.arc(35, -85, 10, 0, Math.PI * 2); ctx.fill();
  }},
  { id: "motif-butterfly", name: "Monarch Butterfly", category: "Tattoo Motifs", draw: (ctx) => {
    [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(s * 175, -165, s * 195, 15, 0, 25); ctx.bezierCurveTo(s * 145, 45, s * 115, 165, 0, 75); ctx.stroke(); });
    ctx.fillRect(-7, -75, 14, 165);
  }},
  { id: "motif-compass", name: "Nautical Compass Rose", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.arc(0, 0, 135, 0, Math.PI * 2); ctx.arc(0, 0, 112, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 2); ctx.beginPath(); ctx.moveTo(0, -175); ctx.lineTo(26, -26); ctx.lineTo(0, 0); ctx.lineTo(-26, -26); ctx.closePath(); ctx.stroke(); ctx.restore(); }
  }},
  { id: "motif-eye", name: "All-Seeing Mystic Eye", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, -165); ctx.lineTo(175, 135); ctx.lineTo(-175, 135); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-105, 30); ctx.quadraticCurveTo(0, -48, 105, 30); ctx.quadraticCurveTo(0, 108, -105, 30); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 30, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 30, 12, 0, Math.PI * 2); ctx.fill();
  }},
  { id: "motif-crown", name: "Royal King Crown", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-145, 95); ctx.lineTo(-165, -75); ctx.lineTo(-72, 12); ctx.lineTo(0, -115); ctx.lineTo(72, 12); ctx.lineTo(165, -75); ctx.lineTo(145, 95); ctx.closePath(); ctx.stroke();
    ctx.strokeRect(-145, 108, 290, 28);
  }},
  { id: "motif-dagger-heart", name: "Dagger & Sacred Heart", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, -185); ctx.lineTo(0, 185); ctx.moveTo(-55, -115); ctx.lineTo(55, -115); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 115); ctx.bezierCurveTo(-155, 25, -95, -95, 0, -25); ctx.bezierCurveTo(95, -95, 155, 25, 0, 115); ctx.stroke();
  }},
  { id: "motif-anchor", name: "Sailor Anchor", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.arc(0, -135, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -108); ctx.lineTo(0, 145); ctx.moveTo(-75, -65); ctx.lineTo(75, -65); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 35, 125, 0.2, Math.PI - 0.2); ctx.stroke();
  }},
  { id: "motif-wings", name: "Guardian Angel Wings", category: "Tattoo Motifs", draw: (ctx) => {
    [-1, 1].forEach((s) => {
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(s * (55 + i * 24), -55 + i * 38, 52 - i * 5, 16, s * (-0.4 + i * 0.18), 0, Math.PI * 2); ctx.stroke(); }
    });
  }},
  { id: "motif-lightning", name: "High-Voltage Bolt", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(35, -180); ctx.lineTo(-95, 15); ctx.lineTo(-5, 15); ctx.lineTo(-45, 180); ctx.lineTo(105, -20); ctx.lineTo(10, -20); ctx.closePath(); ctx.stroke();
  }},
  { id: "motif-mountains", name: "Mountain Peaks & Sun", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.arc(0, 0, 160, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-145, 75); ctx.lineTo(-55, -55); ctx.lineTo(5, 25); ctx.lineTo(65, -75); ctx.lineTo(145, 75); ctx.stroke();
    ctx.beginPath(); ctx.arc(-15, -95, 24, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "motif-flames", name: "Hot Rod Racing Flames", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-135, 155); ctx.quadraticCurveTo(-165, -15, -75, -135); ctx.quadraticCurveTo(-55, -25, 0, -175); ctx.quadraticCurveTo(35, -35, 95, -125); ctx.quadraticCurveTo(165, 15, 125, 155); ctx.closePath(); ctx.stroke();
  }},
  { id: "motif-wolf", name: "Geometric Wolf", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, 155); ctx.lineTo(-115, 15); ctx.lineTo(-135, -155); ctx.lineTo(-48, -85); ctx.lineTo(48, -85); ctx.lineTo(135, -155); ctx.lineTo(115, 15); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-115, 15); ctx.lineTo(0, -85); ctx.lineTo(115, 15); ctx.moveTo(-48, 5); ctx.lineTo(0, 155); ctx.lineTo(48, 5); ctx.stroke();
  }},
  { id: "motif-eagle", name: "Soaring Eagle Crest", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(-175, -125); ctx.lineTo(-125, 25); ctx.lineTo(0, 95); ctx.lineTo(125, 25); ctx.lineTo(175, -125); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -85, 28, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "motif-lion", name: "Geometric Lion Mane", category: "Tattoo Motifs", draw: (ctx) => {
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 85, Math.sin(a) * 85); ctx.lineTo(Math.cos(a + 0.26) * 165, Math.sin(a + 0.26) * 165); ctx.lineTo(Math.cos(a + 0.52) * 85, Math.sin(a + 0.52) * 85); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, 85, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "motif-feather-arrow", name: "Boho Feather Arrow", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-165, 165); ctx.lineTo(165, -165); ctx.moveTo(105, -165); ctx.lineTo(165, -165); ctx.lineTo(165, -105); ctx.stroke();
    for (let d = -155; d <= -95; d += 20) { ctx.beginPath(); ctx.moveTo(d, -d - 42); ctx.lineTo(d, -d); ctx.lineTo(d + 42, -d); ctx.stroke(); }
  }},
  { id: "motif-hourglass", name: "Sacred Hourglass", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.strokeRect(-105, -165, 210, 22); ctx.strokeRect(-105, 143, 210, 22);
    ctx.beginPath(); ctx.moveTo(-85, -143); ctx.lineTo(85, 143); ctx.moveTo(85, -143); ctx.lineTo(-85, 143); ctx.stroke();
  }},
  { id: "motif-barbed-heart", name: "Streetwear Heart", category: "Tattoo Motifs", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, 145); ctx.bezierCurveTo(-205, 15, -115, -155, 0, -55); ctx.bezierCurveTo(115, -155, 205, 15, 0, 145); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-175, 0); ctx.lineTo(175, 0); ctx.stroke();
  }},

  // --- 12 PREMADE MUSTACHES, SIDEBURNS & PARTY PROPS (Tattoos / Photo Booth parity) ---
  { id: "prop-handlebar", name: "Handlebar Mustache", category: "Mustaches & Props", draw: (ctx) => {
    [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(0, -15); ctx.bezierCurveTo(s * 65, -65, s * 145, 45, s * 185, -25); ctx.bezierCurveTo(s * 195, -55, s * 155, -65, s * 155, -35); ctx.bezierCurveTo(s * 145, 25, s * 75, 45, 0, 18); ctx.closePath(); ctx.fill(); });
  }},
  { id: "prop-imperial", name: "Imperial Curl Mustache", category: "Mustaches & Props", draw: (ctx) => {
    [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(0, 5); ctx.bezierCurveTo(s * 75, -45, s * 165, 15, s * 175, -65); ctx.arc(s * 155, -65, 20, 0, Math.PI * 1.5); ctx.bezierCurveTo(s * 135, 35, s * 65, 48, 0, 28); ctx.fill(); });
  }},
  { id: "prop-dapper", name: "Dapper Chevron Stache", category: "Mustaches & Props", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(165, 28); ctx.quadraticCurveTo(85, 58, 0, 15); ctx.quadraticCurveTo(-85, 58, -165, 28); ctx.closePath(); ctx.fill();
  }},
  { id: "prop-bandit", name: "Outlaw Horseshoe Stache", category: "Mustaches & Props", draw: (ctx) => {
    ctx.lineWidth *= 3.5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-125, 95); ctx.lineTo(-115, -25); ctx.quadraticCurveTo(0, -65, 115, -25); ctx.lineTo(125, 95); ctx.stroke();
  }},
  { id: "prop-sideburns-mutton", name: "Classic Mutton Sideburns", category: "Mustaches & Props", draw: (ctx) => {
    [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(s * 155, -145); ctx.lineTo(s * 125, -145); ctx.quadraticCurveTo(s * 115, 35, s * 65, 95); ctx.quadraticCurveTo(s * 125, 145, s * 165, 85); ctx.closePath(); ctx.fill(); });
  }},
  { id: "prop-sideburns-rockabilly", name: "Rockabilly Sideburns", category: "Mustaches & Props", draw: (ctx) => {
    [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(s * 155, -150); ctx.lineTo(s * 120, -150); ctx.lineTo(s * 95, 110); ctx.lineTo(s * 145, 125); ctx.closePath(); ctx.fill(); });
  }},
  { id: "prop-aviators", name: "Cool Aviator Shades", category: "Mustaches & Props", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-175, -45); ctx.lineTo(175, -45); ctx.stroke();
    [-88, 88].forEach((cx) => { ctx.beginPath(); ctx.roundRect(cx - 72, -45, 144, 105, [16, 16, 58, 58]); ctx.fill(); });
  }},
  { id: "prop-pixel-shades", name: "8-Bit Deal With It Shades", category: "Mustaches & Props", draw: (ctx) => {
    ctx.fillRect(-180, -35, 360, 22);
    ctx.fillRect(-155, -13, 125, 55);
    ctx.fillRect(30, -13, 125, 55);
  }},
  { id: "prop-halo", name: "Floating Angel Halo", category: "Mustaches & Props", draw: (ctx) => {
    ctx.lineWidth *= 2.4; ctx.beginPath(); ctx.ellipse(0, 0, 165, 48, 0, 0, Math.PI * 2); ctx.stroke();
  }},
  { id: "prop-devil-horns", name: "Party Devil Horns", category: "Mustaches & Props", draw: (ctx) => {
    [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(s * 55, 65); ctx.quadraticCurveTo(s * 155, 15, s * 135, -125); ctx.quadraticCurveTo(s * 85, -25, s * 105, 65); ctx.closePath(); ctx.fill(); });
  }},
  { id: "prop-kiss-lips", name: "Glam Kiss Mark", category: "Mustaches & Props", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-155, 0); ctx.quadraticCurveTo(-75, -85, 0, -32); ctx.quadraticCurveTo(75, -85, 155, 0); ctx.quadraticCurveTo(0, 18, -155, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-155, 8); ctx.quadraticCurveTo(0, 115, 155, 8); ctx.quadraticCurveTo(0, 28, -155, 8); ctx.fill();
  }},
  { id: "prop-party-crown", name: "VIP Party Crown", category: "Mustaches & Props", draw: (ctx) => {
    ctx.beginPath(); ctx.moveTo(-145, 85); ctx.lineTo(-165, -75); ctx.lineTo(-65, 5); ctx.lineTo(0, -115); ctx.lineTo(65, 5); ctx.lineTo(165, -75); ctx.lineTo(145, 85); ctx.closePath(); ctx.fill();
  }},
];

export function renderVectorMotifToDataUrl(motif, hexColor = "#111827", pxSize = 512) {
  const canvas = document.createElement("canvas");
  canvas.width = pxSize;
  canvas.height = pxSize;
  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.translate(pxSize / 2, pxSize / 2);
  const scale = pxSize / 440;
  ctx.scale(scale, scale);
  ctx.strokeStyle = hexColor;
  ctx.fillStyle = hexColor;
  ctx.lineWidth = 8.5;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  motif.draw(ctx);
  ctx.restore();
  return canvas.toDataURL("image/png");
}

// ============================================================================
// 5. ARCHITECTURAL / NATURE HIDDEN-LETTER ART RENDERER (`/letter-art`)
// ============================================================================
const LETTER_ART_THEMES = [
  { id: "arch-stone", label: "Architectural Stone & Iron", bg1: "#292524", bg2: "#1c1917", stroke: "#f5f5f4", accent: "#d6d3d1", grain: "rgba(255,255,255,0.08)" },
  { id: "forest-branch", label: "Nature & Timber Branches", bg1: "#1e291b", bg2: "#0f1a0e", stroke: "#d9c39e", accent: "#86efac", grain: "rgba(134,239,172,0.08)" },
  { id: "neon-steel", label: "Industrial Steel & Neon", bg1: "#0f172a", bg2: "#020617", stroke: "#38bdf8", accent: "#f59e0b", grain: "rgba(56,189,248,0.1)" },
  { id: "mono-gallery", label: "Silver Gelatin B&W Photo", bg1: "#18181b", bg2: "#09090b", stroke: "#ffffff", accent: "#a1a1aa", grain: "rgba(255,255,255,0.1)" },
];

const LETTER_ART_FRAMES = [
  { id: "matte-black", label: "Gallery Matte Black + White Mat", frame: "#111827", mat: "#f8fafc" },
  { id: "warm-oak", label: "Warm Oak Wood + Cream Mat", frame: "#78350f", mat: "#fef3c7" },
  { id: "brushed-silver", label: "Brushed Silver + Charcoal Mat", frame: "#94a3b8", mat: "#1e293b" },
  { id: "frameless", label: "Frameless Panoramic Strip", frame: null, mat: "#0f172a" },
];

function drawArchitecturalLetterTile(ctx, ch, x, y, tileW, tileH, theme) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, tileW, tileH);
  ctx.clip();

  // Photographic vignette tile background
  const grad = ctx.createRadialGradient(
    x + tileW * 0.5,
    y + tileH * 0.42,
    tileW * 0.08,
    x + tileW * 0.5,
    y + tileH * 0.5,
    tileH * 0.72
  );
  grad.addColorStop(0, theme.bg1);
  grad.addColorStop(1, theme.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, tileW, tileH);

  // Architectural / organic background texture lines
  ctx.strokeStyle = theme.grain;
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const off = (i / 8) * tileH;
    ctx.beginPath();
    ctx.moveTo(x, y + off);
    ctx.lineTo(x + tileW, y + off + (i % 2 === 0 ? 12 : -12));
    ctx.stroke();
  }
  // Subtle archway / girder border inside tile
  ctx.strokeStyle = theme.grain;
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 8, y + 8, tileW - 16, tileH - 16);

  if (ch !== " ") {
    // Bold sculpted architectural character silhouette + inner highlight
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fontName =
      theme.id === "forest-branch"
        ? "'Rye', Georgia, serif"
        : theme.id === "neon-steel"
        ? "'Black Ops One', Impact, sans-serif"
        : "'Cinzel', Georgia, serif";
    ctx.font = `900 ${Math.round(tileH * 0.74)}px ${fontName}`;

    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = theme.stroke;
    ctx.fillText(ch, x + tileW / 2, y + tileH * 0.53);

    ctx.shadowColor = "transparent";
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.2;
    ctx.strokeText(ch, x + tileW / 2, y + tileH * 0.53);
  }
  ctx.restore();
}

export function renderLetterArtStripToCanvas(canvas, rawWord, themeId, frameId) {
  if (!canvas) return;
  const clean = (rawWord || "NEXT LVL")
    .toUpperCase()
    .slice(0, 14);
  const chars = Array.from(clean.length ? clean : "ART");
  const theme = LETTER_ART_THEMES.find((t) => t.id === themeId) || LETTER_ART_THEMES[0];
  const frame = LETTER_ART_FRAMES.find((f) => f.id === frameId) || LETTER_ART_FRAMES[0];

  const tileW = 140;
  const tileH = 210;
  const gap = 12;
  const matPad = frame.frame ? 36 : 16;
  const framePad = frame.frame ? 24 : 0;

  const innerW = chars.length * tileW + (chars.length - 1) * gap;
  const totalW = innerW + (matPad + framePad) * 2;
  const totalH = tileH + (matPad + framePad) * 2;

  canvas.width = totalW;
  canvas.height = totalH;
  const ctx = canvas.getContext("2d");

  if (frame.frame) {
    ctx.fillStyle = frame.frame;
    ctx.fillRect(0, 0, totalW, totalH);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, totalW - 8, totalH - 8);
  }
  ctx.fillStyle = frame.mat;
  ctx.fillRect(framePad, framePad, totalW - framePad * 2, totalH - framePad * 2);

  const startX = framePad + matPad;
  const startY = framePad + matPad;
  chars.forEach((ch, idx) => {
    const tx = startX + idx * (tileW + gap);
    // Inset mat bevel shadow around each photo opening
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 3;
    ctx.strokeRect(tx - 1.5, startY - 1.5, tileW + 3, tileH + 3);
    drawArchitecturalLetterTile(ctx, ch, tx, startY, tileW, tileH, theme);
  });
}

// ============================================================================
// 6. UNIFIED GALLERY, STENCILS/MOTIFS, LETTER ART & VR PHOTOS MODAL
// ============================================================================
export const StudioGalleryAndTemplatesModal = ({
  isOpen,
  onClose,
  initialTab = "gallery", // "gallery" | "stencils" | "letter-art" | "vr-photos"
  products = [],
  selectedProduct,
  activeBrushColor = "#111827",
  onSaveCurrentCanvasToGallery,
  onPlaceImageOnCanvas,
  onOpenInPostEditor,
  onSendToPrintSheet,
  onBeforeQueueJob,
  onJobQueued,
}) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  // --- Tab 1: Saved Gallery state ---
  const [galleryItems, setGalleryItems] = useState([]);
  const [gallerySearch, setGallerySearch] = useState("");
  const [galleryProductFilter, setGalleryProductFilter] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [savedToast, setSavedToast] = useState("");

  // --- Tab 2: Stencils & Motifs state ---
  const [motifCategory, setMotifCategory] = useState("All");
  const [motifSearch, setMotifSearch] = useState("");
  const [motifColor, setMotifColor] = useState("#111827");
  const [motifThumbs, setMotifThumbs] = useState({});

  // --- Tab 3: Letter Art state ---
  const letterCanvasRef = useRef(null);
  const [letterWord, setLetterWord] = useState("NEXT LVL");
  const [letterTheme, setLetterTheme] = useState("arch-stone");
  const [letterFrame, setLetterFrame] = useState("matte-black");
  const [isQueueingLetter, setIsQueueingLetter] = useState(false);

  // --- Tab 4: VR Photos Watcher (/vr-photos) state ---
  const vrFileInputRef = useRef(null);
  const vrDirHandleRef = useRef(null);
  const vrSeenFilesRef = useRef(new Set());
  const [vrFolderName, setVrFolderName] = useState("");
  const [vrPhotos, setVrPhotos] = useState([]); // { id, name, src, createdAt }

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab || "gallery");
    }
  }, [isOpen, initialTab]);

  const refreshGallery = useCallback(async () => {
    const localSaved = loadLocalSavedGallery();
    const byId = new Map();
    localSaved.forEach((item) => byId.set(item.id, { ...item, source: "saved" }));

    // Merge session designs
    try {
      const sess = JSON.parse(sessionStorage.getItem("nxtlvl-novelty-designs") || "[]");
      sess.forEach((s) => {
        if (!byId.has(s.id) && s.imageUrl) {
          byId.set(s.id, {
            id: s.id,
            productId: s.productId,
            productTitle: s.productTitle,
            title: s.productTitle || "Saved Design",
            imageUrl: s.imageUrl,
            thumbDataUrl: s.imageUrl,
            favorite: false,
            createdAt: s.createdAt,
            source: "session",
          });
        }
      });
    } catch {
      // Ignore
    }

    // Merge print queue designs
    loadLocalPrintQueue().forEach((q) => {
      if (!byId.has(q.id) && (q.localDataUrl || q.imageUrl)) {
        byId.set(q.id, {
          id: q.id,
          productId: q.productId,
          productTitle: q.productTitle,
          title: q.title || `Ticket #${q.ticketNumber}`,
          imageUrl: q.localDataUrl || q.imageUrl,
          thumbDataUrl: q.localDataUrl || q.imageUrl,
          favorite: false,
          createdAt: q.createdAt,
          source: "queue",
        });
      }
    });

    // Merge cloud submissions if logged in
    try {
      const { data } = await supabase
        .from("novelty_design_submissions")
        .select("*")
        .neq("product_id", "guest-feedback")
        .order("created_at", { ascending: false })
        .limit(40);
      if (Array.isArray(data)) {
        data.forEach((row) => {
          if (!byId.has(row.id) && row.image_url) {
            byId.set(row.id, {
              id: row.id,
              productId: row.product_id,
              productTitle: row.product_title,
              title: row.product_title,
              imageUrl: row.image_url,
              thumbDataUrl: row.image_url,
              favorite: false,
              createdAt: row.created_at,
              source: "cloud",
            });
          }
        });
      }
    } catch {
      // Offline resilient
    }

    setGalleryItems(Array.from(byId.values()));
  }, []);

  useEffect(() => {
    if (isOpen && activeTab === "gallery") {
      refreshGallery();
    }
  }, [isOpen, activeTab, refreshGallery]);

  // Pre-render crisp motif thumbnails when motifColor changes on Stencils tab
  useEffect(() => {
    if (!isOpen || activeTab !== "stencils") return;
    const map = {};
    STUDIO_VECTOR_MOTIFS.forEach((m) => {
      map[m.id] = renderVectorMotifToDataUrl(m, motifColor, 180);
    });
    setMotifThumbs(map);
  }, [isOpen, activeTab, motifColor]);

  // Render Letter Art preview canvas
  useEffect(() => {
    if (isOpen && activeTab === "letter-art" && letterCanvasRef.current) {
      renderLetterArtStripToCanvas(letterCanvasRef.current, letterWord, letterTheme, letterFrame);
    }
  }, [isOpen, activeTab, letterWord, letterTheme, letterFrame]);

  // VR Folder Watch polling loop (every 2.5s when a directory handle is active)
  const scanWatchedVrDirectory = useCallback(async () => {
    const dirHandle = vrDirHandleRef.current;
    if (!dirHandle) return;
    try {
      const discovered = [];
      for await (const entry of dirHandle.values()) {
        if (entry.kind !== "file") continue;
        if (!/\.(png|jpe?g|webp)$/i.test(entry.name)) continue;
        if (vrSeenFilesRef.current.has(entry.name)) continue;
        const file = await entry.getFile();
        if (file.size > 42 * 1024 * 1024) continue; // up to 40MB Meta Quest screenshots
        vrSeenFilesRef.current.add(entry.name);
        const { previewUrl } = await compressImageFileToJpegBlob(file, 1600, 0.92);
        discovered.push({
          id: `vr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: entry.name,
          src: previewUrl,
          createdAt: file.lastModified || Date.now(),
        });
      }
      if (discovered.length) {
        discovered.sort((a, b) => b.createdAt - a.createdAt);
        setVrPhotos((curr) => [...discovered, ...curr]);
      }
    } catch {
      // Directory access revoked or busy
    }
  }, []);

  useEffect(() => {
    if (!isOpen || activeTab !== "vr-photos" || !vrFolderName) return undefined;
    const t = setInterval(scanWatchedVrDirectory, 2500);
    return () => clearInterval(t);
  }, [isOpen, activeTab, vrFolderName, scanWatchedVrDirectory]);

  const handlePickVrWatchFolder = async () => {
    if (typeof window.showDirectoryPicker === "function") {
      try {
        const handle = await window.showDirectoryPicker();
        vrDirHandleRef.current = handle;
        vrSeenFilesRef.current = new Set();
        setVrFolderName(handle.name || "VR Screenshots");
        await scanWatchedVrDirectory();
      } catch {
        // User cancelled directory picker
      }
    } else {
      vrFileInputRef.current?.click();
    }
  };

  const handleVrManualFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    const loaded = [];
    for (const file of files) {
      if (!file.type.startsWith("image/") || file.size > 42 * 1024 * 1024) continue;
      const { previewUrl } = await compressImageFileToJpegBlob(file, 1600, 0.92);
      loaded.push({
        id: `vr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        src: previewUrl,
        createdAt: file.lastModified || Date.now(),
      });
    }
    if (loaded.length) setVrPhotos((curr) => [...loaded, ...curr]);
  };

  const toggleFavorite = async (id) => {
    const target = galleryItems.find((x) => x.id === id);
    if (!target) return;
    const nextFav = !target.favorite;
    const rawSrc = target.thumbDataUrl || target.imageUrl || "";
    const compactThumb =
      nextFav && rawSrc.startsWith("data:")
        ? await createCompactGalleryThumb(rawSrc)
        : rawSrc;
    setGalleryItems((curr) => {
      const next = curr.map((item) =>
        item.id === id
          ? {
              ...item,
              favorite: nextFav,
              thumbDataUrl: compactThumb || item.thumbDataUrl,
              source: nextFav ? "saved" : item.source,
            }
          : item
      );
      writeLocalSavedGallery(
        next.filter((item) => item.source === "saved" || item.favorite)
      );
      return next;
    });
  };

  const deleteGalleryItem = (id) => {
    setGalleryItems((curr) => {
      const next = curr.filter((item) => item.id !== id);
      writeLocalSavedGallery(
        next.filter((item) => item.source === "saved" || item.favorite)
      );
      return next;
    });
  };

  const filteredGallery = galleryItems.filter((item) => {
    if (favoritesOnly && !item.favorite) return false;
    if (galleryProductFilter !== "all" && item.productId !== galleryProductFilter) return false;
    if (
      gallerySearch.trim() &&
      !`${item.title || ""} ${item.productTitle || ""}`
        .toLowerCase()
        .includes(gallerySearch.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const filteredMotifs = STUDIO_VECTOR_MOTIFS.filter((m) => {
    if (motifCategory !== "All" && m.category !== motifCategory) return false;
    if (
      motifSearch.trim() &&
      !`${m.name} ${m.category}`.toLowerCase().includes(motifSearch.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="studio-gallery-templates-title"
      title="Design Gallery, Henna & Tattoo Motifs, Letter Art & VR Booth"
      subtitle="Browse saved designs, drop 50 crisp stencils/motifs/mustaches onto any product, spell architectural Letter Art strips, or auto-watch Meta Quest VR screenshots"
      maxWidth="max-w-6xl"
    >
      {/* Top Studio Suite Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 mb-4">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "gallery", label: `Saved Gallery (${galleryItems.length})`, icon: ImageIcon },
            { id: "stencils", label: "50 Stencils, Tattoo Motifs & Props", icon: Sparkles },
            { id: "letter-art", label: "Letter Art Word Speller", icon: Type },
            { id: "vr-photos", label: `VR Photos Station (${vrPhotos.length})`, icon: FolderOpen },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  activeTab === t.id
                    ? "border-[#0099FF] bg-[#0099FF] text-white"
                    : "border-white/15 bg-white/5 text-white/70 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "gallery" && onSaveCurrentCanvasToGallery && (
          <button
            type="button"
            onClick={async () => {
              await onSaveCurrentCanvasToGallery();
              await refreshGallery();
              setSavedToast("✓ Current canvas snapshot saved to gallery!");
              setTimeout(() => setSavedToast(""), 3000);
            }}
            className="min-h-[38px] inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" /> + Save Current Canvas
          </button>
        )}
      </div>

      {savedToast && (
        <p role="status" className="mb-3 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-200">
          {savedToast}
        </p>
      )}

      {/* ==================== TAB 1: SAVED DESIGNS GALLERY (/gallery) ==================== */}
      {activeTab === "gallery" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex min-w-[210px] flex-1 items-center gap-2 rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-white/55">
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">Search saved designs</span>
              <input
                type="search"
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                placeholder="Search saved creations by title or product…"
                className="w-full bg-transparent text-xs text-white focus:outline-none"
              />
            </label>

            <label className="sr-only" htmlFor="gallery-product-filter">
              Filter by novelty product
            </label>
            <select
              id="gallery-product-filter"
              value={galleryProductFilter}
              onChange={(e) => setGalleryProductFilter(e.target.value)}
              className="min-h-[38px] rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white"
            >
              <option value="all">All Novelties</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              aria-pressed={favoritesOnly}
              className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                favoritesOnly
                  ? "border-amber-400 bg-amber-500/20 text-amber-200"
                  : "border-white/15 bg-white/5 text-white/70"
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${favoritesOnly ? "fill-amber-400 text-amber-400" : ""}`} aria-hidden="true" />
              <span>Favorites</span>
            </button>
          </div>

          {filteredGallery.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[430px] overflow-y-auto pr-1 custom-scrollbar">
              {filteredGallery.map((item) => {
                const src = item.thumbDataUrl || item.imageUrl;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-white/15 bg-[#040c18] p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="truncate text-[10px] font-bold uppercase tracking-wider text-[#63baff]">
                          {item.productTitle || "Novelty"}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(item.id)}
                            aria-label={item.favorite ? `Remove ${item.title} from favorites` : `Favorite ${item.title}`}
                            className="p-1 text-amber-400 hover:scale-110"
                          >
                            <Star className={`h-4 w-4 ${item.favorite ? "fill-amber-400" : "text-white/30"}`} />
                          </button>
                          {item.source === "saved" && (
                            <button
                              type="button"
                              onClick={() => deleteGalleryItem(item.id)}
                              aria-label={`Delete ${item.title}`}
                              className="p-1 text-white/35 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/60 border border-white/10 flex items-center justify-center">
                        {src && <img src={src} alt={item.title || "Saved design"} className="h-full w-full object-contain" />}
                      </div>
                      <p className="mt-2 truncate text-xs font-bold text-white">{item.title}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          if (src) {
                            onPlaceImageOnCanvas?.(src, item.title || "Saved Design");
                            onClose();
                          }
                        }}
                        className="rounded-lg bg-[#0099FF] py-1.5 text-[10px] font-bold text-white hover:brightness-110"
                      >
                        + Canvas
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (src) {
                            onClose();
                            onOpenInPostEditor?.(src);
                          }
                        }}
                        className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 py-1.5 text-[10px] font-bold text-emerald-200 hover:bg-emerald-500/25"
                      >
                        Edit/Print
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (src) {
                            onClose();
                            onSendToPrintSheet?.(src);
                          }
                        }}
                        className="rounded-lg border border-white/15 bg-white/5 py-1.5 text-[10px] font-bold text-white/85 hover:bg-white/10"
                      >
                        To Sheet
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center">
              <ImageIcon className="mx-auto h-8 w-8 text-white/30" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold text-white/75">No saved designs match yet</p>
              <p className="mt-1 text-xs text-white/45">
                Click &ldquo;+ Save Current Canvas&rdquo; above or send any novelty design to the printer to build your reusable event gallery.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: 50 STENCILS, TATTOO MOTIFS & PROPS ==================== */}
      {activeTab === "stencils" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {["All", "Henna Stencils", "Tattoo Motifs", "Mustaches & Props"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMotifCategory(cat)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                    motifCategory === cat
                      ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                      : "border-white/10 bg-white/5 text-white/65 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">Ink Color:</span>
              {[
                ["#111827", "Black Ink"],
                ["#5c2d16", "Henna Brown"],
                ["#0099FF", "Electric Blue"],
                ["#d97706", "Gold"],
                ["#dc2626", "Crimson"],
                ["#ffffff", "White"],
                [activeBrushColor, "Studio Brush"],
              ].map(([hex, name]) => (
                <button
                  key={`${name}-${hex}`}
                  type="button"
                  aria-label={`Set stencil ink color to ${name}`}
                  onClick={() => setMotifColor(hex)}
                  style={{ backgroundColor: hex }}
                  className={`h-6 w-6 rounded-full border border-white/30 ${
                    motifColor === hex ? "ring-2 ring-[#0099FF] scale-110" : ""
                  }`}
                />
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-white/55">
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">Search stencils and motifs</span>
            <input
              type="search"
              value={motifSearch}
              onChange={(e) => setMotifSearch(e.target.value)}
              placeholder="Search mandala, rose, skull, mustache, turtle, dragon, wings…"
              className="w-full bg-transparent text-xs text-white focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-h-[390px] overflow-y-auto pr-1 custom-scrollbar">
            {filteredMotifs.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-white/10 bg-[#040c18] p-3 flex flex-col items-center justify-between gap-2 hover:border-[#0099FF]/50"
              >
                <div
                  className={`h-24 w-24 rounded-xl flex items-center justify-center p-2 border border-white/10 ${
                    motifColor.toLowerCase() === "#ffffff" ? "bg-[#0a192f]" : "bg-white"
                  }`}
                >
                  {motifThumbs[m.id] && (
                    <img src={motifThumbs[m.id]} alt={m.name} className="h-full w-full object-contain" />
                  )}
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-white leading-tight">{m.name}</p>
                  <span className="text-[10px] text-white/45">{m.category}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 w-full">
                  <button
                    type="button"
                    onClick={() => {
                      const hiRes = renderVectorMotifToDataUrl(m, motifColor, 560);
                      onPlaceImageOnCanvas?.(hiRes, m.name);
                      onClose();
                    }}
                    className="rounded-lg bg-[#0099FF] py-1.5 text-[10px] font-bold text-white hover:brightness-110"
                  >
                    + Canvas
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const hiRes = renderVectorMotifToDataUrl(m, motifColor, 800);
                      onClose();
                      onSendToPrintSheet?.(hiRes);
                    }}
                    className="rounded-lg border border-white/15 bg-white/5 py-1.5 text-[10px] font-bold text-white/80 hover:bg-white/10"
                  >
                    To Sheet
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: LETTER ART WORD SPELLER (/letter-art) ==================== */}
      {activeTab === "letter-art" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col items-center gap-3">
            <div className="w-full rounded-2xl border border-white/15 bg-[#040a14] p-5 flex items-center justify-center min-h-[300px] overflow-x-auto">
              <canvas
                ref={letterCanvasRef}
                aria-label={`Architectural Letter Art preview spelling ${letterWord}`}
                className="max-w-full max-h-[280px] object-contain shadow-2xl rounded"
              />
            </div>
            <p className="text-[11px] text-white/55 text-center">
              High-resolution multi-letter photographic art strip · Ready for framing, pillows, plates, hats, or direct sheet printing
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <div>
              <label htmlFor="letter-art-word-input" className="block text-xs font-bold uppercase tracking-wider text-[#63baff] mb-1">
                Spell Name or Word (Up to 14 Characters)
              </label>
              <input
                id="letter-art-word-input"
                type="text"
                maxLength={14}
                value={letterWord}
                onChange={(e) => setLetterWord(e.target.value.toUpperCase())}
                placeholder="TYPE NAME OR WORD"
                className="w-full rounded-xl border border-white/20 bg-[#040c18] px-3.5 py-2.5 text-sm font-mono font-bold tracking-widest text-white focus:border-[#0099FF] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1">
                {["♥", "★", "&", "!", "?", "#", "@", "+", " "].map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setLetterWord((w) => (w.length < 14 ? w + sym : w))}
                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-bold text-white hover:bg-white/15"
                  >
                    {sym === " " ? "Space" : sym}
                  </button>
                ))}
              </div>
            </div>

            <label htmlFor="letter-art-theme-select" className="grid gap-1 text-xs font-semibold text-white/80">
              Photographic Tile Theme
              <select
                id="letter-art-theme-select"
                value={letterTheme}
                onChange={(e) => setLetterTheme(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white"
              >
                {LETTER_ART_THEMES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>

            <label htmlFor="letter-art-frame-select" className="grid gap-1 text-xs font-semibold text-white/80">
              Gallery Frame &amp; Matting
              <select
                id="letter-art-frame-select"
                value={letterFrame}
                onChange={(e) => setLetterFrame(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white"
              >
                {LETTER_ART_FRAMES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  if (!letterCanvasRef.current) return;
                  onPlaceImageOnCanvas?.(
                    letterCanvasRef.current.toDataURL("image/png"),
                    `Letter Art: ${letterWord || "ART"}`
                  );
                  onClose();
                }}
                className="col-span-2 min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl blue-gradient-bg px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:brightness-110"
              >
                <Layers className="h-4 w-4" aria-hidden="true" /> Place Strip on {selectedProduct?.title || "Canvas"}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!letterCanvasRef.current) return;
                  const url = letterCanvasRef.current.toDataURL("image/png");
                  onClose();
                  onOpenInPostEditor?.(url);
                }}
                className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" /> Edit &amp; Print
              </button>

              <button
                type="button"
                disabled={isQueueingLetter}
                onClick={async () => {
                  if (!letterCanvasRef.current) return;
                  if (onBeforeQueueJob) {
                    const allowed = await onBeforeQueueJob();
                    if (!allowed) {
                      onClose();
                      return;
                    }
                  }
                  setIsQueueingLetter(true);
                  try {
                    const job = await enqueueNoveltyPrintJob({
                      imageDataUrl: letterCanvasRef.current.toDataURL("image/png"),
                      productId: selectedProduct?.id || "license-plate",
                      productTitle: `Letter Art (${letterWord})`,
                      title: `Letter Art: ${letterWord}`,
                    });
                    onClose();
                    onJobQueued?.(job);
                  } finally {
                    setIsQueueingLetter(false);
                  }
                }}
                className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-2 text-xs font-bold text-white hover:brightness-110 disabled:opacity-40"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Send to Queue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: VR PHOTOS BOOTH WATCHER (/vr-photos) ==================== */}
      {activeTab === "vr-photos" && (
        <div className="space-y-4">
          <input
            ref={vrFileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleVrManualFiles}
            className="hidden"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0099FF]/30 bg-[#040c18] p-4">
            <div>
              <h3 className="text-sm font-bold text-white">Meta Quest / VR Action Booth Screenshot Station</h3>
              <p className="mt-0.5 text-xs text-white/60">
                {vrFolderName
                  ? `Watching local folder "${vrFolderName}" every 2.5s — newest VR screenshots appear below automatically.`
                  : "Watch a synced Meta Quest / PCVR screenshots folder or drop high-res VR captures (up to 40MB) to print instantaneously."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handlePickVrWatchFolder}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl blue-gradient-bg px-4 py-2 text-xs font-bold text-white"
              >
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
                <span>{vrFolderName ? `Watching: ${vrFolderName}` : "Watch VR Folder"}</span>
              </button>
              <button
                type="button"
                onClick={() => vrFileInputRef.current?.click()}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
              >
                <Upload className="h-4 w-4 text-[#38adff]" aria-hidden="true" /> + Select VR Screenshots
              </button>
            </div>
          </div>

          {vrPhotos.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {vrPhotos.map((vp) => (
                <article
                  key={vp.id}
                  className="rounded-2xl border border-white/15 bg-[#040c18] p-3 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="aspect-video w-full overflow-hidden rounded-xl bg-black border border-white/10">
                      <img src={vp.src} alt={vp.name} className="h-full w-full object-cover" />
                    </div>
                    <p className="mt-2 truncate text-xs font-bold text-white">{vp.name}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onPlaceImageOnCanvas?.(vp.src, vp.name);
                        onClose();
                      }}
                      className="rounded-lg bg-[#0099FF] py-1.5 text-[10px] font-bold text-white"
                    >
                      + Canvas
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerZeroMarginHardwarePrint([vp.src], {
                          paperId: "letter",
                          orientation: "landscape",
                          jobTitle: `VR Photo · ${vp.name}`,
                        })
                      }
                      className="rounded-lg bg-emerald-600 py-1.5 text-[10px] font-bold text-white"
                    >
                      Print
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSendToPrintSheet?.(vp.src);
                      }}
                      className="rounded-lg border border-white/15 bg-white/5 py-1.5 text-[10px] font-bold text-white/85"
                    >
                      To Sheet
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={async (e) => {
                e.preventDefault();
                const files = Array.from(e.dataTransfer?.files || []);
                if (files.length) {
                  await handleVrManualFiles({ target: { files, value: "" } });
                }
              }}
              className="rounded-2xl border-2 border-dashed border-white/15 py-14 text-center"
            >
              <FolderOpen className="mx-auto h-9 w-9 text-[#38adff]/60" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold text-white/80">
                Drop Meta Quest VR Screenshots Here (Up to 40MB)
              </p>
              <p className="mt-1 text-xs text-white/45">
                Or click &ldquo;Watch VR Folder&rdquo; above to automatically pull new headset screenshots as guests play.
              </p>
            </div>
          )}
        </div>
      )}
    </StudioModalDialog>
  );
};
