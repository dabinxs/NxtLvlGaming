import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Camera,
  Scissors,
  Eraser,
  Sparkles,
  Layers,
  ZoomIn,
  ZoomOut,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Check,
  X,
  Upload,
  Undo2,
  UserCheck,
  RefreshCw,
} from "lucide-react";

// All 41 Google Fonts from nextleveltattoos.org (InkForge / Next Level Tattoos)
export const STUDIO_FONTS = [
  { name: "Anton", category: "Bold / Impact", singleLine: false },
  { name: "Bebas Neue", category: "Bold / Impact", singleLine: false },
  { name: "Black Ops One", category: "Stencil / Military", singleLine: false },
  { name: "Bangers", category: "Comic / Pop", singleLine: false },
  { name: "Bowlby One", category: "Heavy Display", singleLine: false },
  { name: "Bungee", category: "Urban / Block", singleLine: false },
  { name: "Bungee Inline", category: "Inline / Engraving", singleLine: true },
  { name: "Bungee Shade", category: "3D Shadow", singleLine: false },
  { name: "Graduate", category: "Varsity / College", singleLine: false },
  { name: "Alfa Slab One", category: "Slab Serif", singleLine: false },
  { name: "Titan One", category: "Rounded Heavy", singleLine: false },
  { name: "Lilita One", category: "Playful Bold", singleLine: false },
  { name: "Luckiest Guy", category: "Retro Fun", singleLine: false },
  { name: "Fredoka", category: "Rounded Clean", singleLine: true },
  { name: "Righteous", category: "Modern Sci-Fi", singleLine: true },
  { name: "Audiowide", category: "Tech / Racing", singleLine: true },
  { name: "Faster One", category: "Speed / Racing", singleLine: false },
  { name: "Press Start 2P", category: "8-Bit Arcade", singleLine: false },
  { name: "Monoton", category: "Neon Lines", singleLine: true },
  { name: "Oswald", category: "Tall Clean", singleLine: true },
  { name: "Cinzel", category: "Classic Roman", singleLine: true },
  { name: "Playfair Display", category: "Luxury Serif", singleLine: true },
  { name: "Abril Fatface", category: "Editorial Serif", singleLine: false },
  { name: "Special Elite", category: "Typewriter / Stamped", singleLine: true },
  { name: "Rye", category: "Western / Vintage", singleLine: false },
  { name: "Sancreek", category: "Saloon / Western", singleLine: false },
  { name: "Frijole", category: "Carved Block", singleLine: false },
  { name: "UnifrakturMaguntia", category: "Old English / Tattoo", singleLine: false },
  { name: "Permanent Marker", category: "Street Marker", singleLine: false },
  { name: "Caveat", category: "Handwritten", singleLine: true },
  { name: "Shadows Into Light", category: "Fine Handwriting", singleLine: true },
  { name: "Pacifico", category: "Brush Script", singleLine: false },
  { name: "Lobster", category: "Bold Script", singleLine: false },
  { name: "Dancing Script", category: "Cursive Script", singleLine: true },
  { name: "Great Vibes", category: "Calligraphy / Ring", singleLine: true },
  { name: "Sacramento", category: "Thin Monoline Script", singleLine: true },
  { name: "Tangerine", category: "Fine Engraving Script", singleLine: true },
  { name: "Creepster", category: "Horror / Halloween", singleLine: false },
  { name: "Nosifer", category: "Drip Horror", singleLine: false },
  { name: "Rubik Moonrocks", category: "Textured Pattern", singleLine: false },
  { name: "Rubik Wet Paint", category: "Graffiti Paint", singleLine: false },
];

export const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=" +
  STUDIO_FONTS.map((f) => f.name.replace(/ /g, "+")).join("&family=") +
  "&display=swap";

// Inject Google Fonts stylesheet, dialog scroll-containment, and blue studio scrollbar rules while BuildNovelty is mounted
export function useStudioGoogleFonts() {
  useEffect(() => {
    const id = "nxtlvl-studio-41-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = GOOGLE_FONTS_HREF;
      document.head.appendChild(link);
    }
    const styleId = "nxtlvl-studio-dialog-rules";
    let style = document.getElementById(styleId);
    if (!style) {
      style = document.createElement("style");
      style.id = styleId;
      document.head.appendChild(style);
    }
    style.textContent = `
      html.nxtlvl-studio-active .cms-access-button {
        display: none;
      }
      dialog.studio-native-dialog:modal {
        overscroll-behavior: contain;
      }
      dialog.studio-native-dialog::backdrop {
        overflow: hidden;
        overscroll-behavior: contain;
      }
      html.nxtlvl-studio-active::-webkit-scrollbar,
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }
      html.nxtlvl-studio-active::-webkit-scrollbar-track,
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar-track {
        background: #061426;
        border-radius: 9999px;
        box-shadow: inset 0 0 0 1px rgba(56, 173, 255, 0.28);
      }
      html.nxtlvl-studio-active::-webkit-scrollbar-thumb,
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #38adff 0%, #0088ff 52%, #0066fd 100%);
        border-radius: 9999px;
        border: 2px solid #061426;
        box-shadow: 0 0 8px rgba(0, 153, 255, 0.5);
      }
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar-thumb:horizontal {
        background: linear-gradient(90deg, #38adff 0%, #0088ff 52%, #0066fd 100%);
      }
      html.nxtlvl-studio-active::-webkit-scrollbar-thumb:hover,
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, #74c9ff 0%, #1ea2ff 52%, #007bff 100%);
        box-shadow: 0 0 12px rgba(56, 173, 255, 0.78);
      }
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar-thumb:horizontal:hover {
        background: linear-gradient(90deg, #74c9ff 0%, #1ea2ff 52%, #007bff 100%);
      }
      html.nxtlvl-studio-active::-webkit-scrollbar-thumb:active,
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar-thumb:active {
        background: #74c9ff;
      }
      html.nxtlvl-studio-active::-webkit-scrollbar-corner,
      html.nxtlvl-studio-active *:not(.hide-scrollbar)::-webkit-scrollbar-corner {
        background: #061426;
      }
      @supports not selector(::-webkit-scrollbar) {
        html.nxtlvl-studio-active,
        html.nxtlvl-studio-active *:not(.hide-scrollbar) {
          scrollbar-width: auto;
          scrollbar-color: #0099ff #061426;
        }
      }
    `;
    document.documentElement.classList.add("nxtlvl-studio-active");
    return () => {
      document.documentElement.classList.remove("nxtlvl-studio-active");
    };
  }, []);
}

// Helper: native modal dialog wrapper adhering to modern-web-guidance (`dialog`)
export const StudioModalDialog = ({ isOpen, onClose, titleId, title, subtitle, maxWidth = "max-w-3xl", children }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      className={`studio-native-dialog m-auto w-[calc(100vw-1rem)] sm:w-full ${maxWidth} max-h-[92dvh] open:flex open:flex-col overflow-hidden rounded-[22px] sm:rounded-[24px] border border-white/20 bg-[#061426] p-0 text-white shadow-[0_25px_70px_rgba(0,0,0,0.85)] backdrop:bg-black/80 backdrop:backdrop-blur-md`}
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6 sm:py-4">
        <div className="min-w-0">
          <h1 id={titleId} className="truncate text-base sm:text-lg font-bold text-white font-serif">
            {title}
          </h1>
          {subtitle && <p className="mt-0.5 line-clamp-2 text-[11px] sm:text-xs text-white/55">{subtitle}</p>}
        </div>
        <form method="dialog" className="shrink-0">
          <button
            type="submit"
            value="cancel"
            aria-label="Close modal"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-white/60 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </form>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-3.5 sm:p-6 custom-scrollbar">{children}</div>
    </dialog>
  );
};

// ============================================================================
// 1. LIVE WEBCAM CAPTURE MODAL (`CameraModal`)
// ============================================================================
export const CameraCaptureModal = ({ isOpen, onClose, onCapturePhoto }) => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [facingMode, setFacingMode] = useState("user");
  const [mirrorVideo, setMirrorVideo] = useState(true);
  const [cameraError, setCameraError] = useState("");
  const [isReady, setIsReady] = useState(false);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsReady(false);
  }, []);

  const startCamera = useCallback(async () => {
    stopStream();
    setCameraError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setIsReady(true);
      }
    } catch (err) {
      setCameraError(
        err?.message || "Could not access camera. Please allow camera permissions or upload a photo file."
      );
    }
  }, [facingMode, stopStream]);

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopStream();
    }
    return () => stopStream();
  }, [isOpen, startCamera, stopStream]);

  const handleSnap = () => {
    const video = videoRef.current;
    if (!video || !isReady) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (mirrorVideo) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/png");
    onCapturePhoto(dataUrl, "Webcam Photo");
    onClose();
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="studio-camera-modal-title"
      title="Take Live Photo"
      subtitle="Snap a guest selfie or mascot photo directly onto the novelty canvas"
      maxWidth="max-w-2xl"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-black flex items-center justify-center">
          {cameraError ? (
            <div className="p-6 text-center max-w-md">
              <p className="text-sm text-red-300 font-semibold">{cameraError}</p>
              <button
                type="button"
                onClick={startCamera}
                className="mt-4 rounded-full border border-[#0099FF] bg-[#0099FF]/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
              >
                Retry Camera
              </button>
            </div>
          ) : (
            <video
              ref={videoRef}
              playsInline
              muted
              style={{ transform: mirrorVideo ? "scaleX(-1)" : "none" }}
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between w-full gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFacingMode((prev) => (prev === "user" ? "environment" : "user"))}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/80 hover:bg-white/10"
            >
              <RefreshCw className="h-3.5 w-3.5 text-[#0099FF]" /> Flip Camera
            </button>
            <button
              type="button"
              onClick={() => setMirrorVideo((prev) => !prev)}
              className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider ${
                mirrorVideo
                  ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                  : "border-white/15 bg-white/5 text-white/70"
              }`}
            >
              Mirror: {mirrorVideo ? "ON" : "OFF"}
            </button>
          </div>

          <button
            type="button"
            disabled={!isReady}
            onClick={handleSnap}
            className="inline-flex items-center gap-2 rounded-full blue-gradient-bg px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.5)] disabled:opacity-40"
          >
            <Camera className="h-4 w-4" /> Capture Photo
          </button>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 2. 1-CLICK BACKGROUND REMOVER & EDGE SMOOTHER (`EdgeSmootherModal`)
// ============================================================================
export const EdgeSmootherModal = ({ isOpen, onClose, targetImageObj, onApplyProcessedImage }) => {
  const previewCanvasRef = useRef(null);
  const [tolerance, setTolerance] = useState(34);
  const [erosion, setErosion] = useState(1);
  const [feather, setFeather] = useState(1.5);
  const [removeMode, setRemoveMode] = useState("corners"); // "corners" | "global-color"

  const processPreview = useCallback(() => {
    const canvas = previewCanvasRef.current;
    const img = targetImageObj?.imgObj;
    if (!canvas || !img) return;

    const maxDim = 560;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
    const w = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    const h = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);

    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // Sample corner pixels to detect background color
    const sampleCoords = [
      [0, 0],
      [w - 1, 0],
      [0, h - 1],
      [w - 1, h - 1],
      [Math.floor(w / 2), 0],
    ];
    let sr = 0,
      sg = 0,
      sb = 0,
      count = 0;
    sampleCoords.forEach(([sx, sy]) => {
      const idx = (sy * w + sx) * 4;
      if (data[idx + 3] > 20) {
        sr += data[idx];
        sg += data[idx + 1];
        sb += data[idx + 2];
        count++;
      }
    });
    if (count > 0) {
      sr = Math.round(sr / count);
      sg = Math.round(sg / count);
      sb = Math.round(sb / count);
    } else {
      sr = 255;
      sg = 255;
      sb = 255;
    }

    const tolSq = tolerance * tolerance * 3;
    const alphaMask = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      alphaMask[i] = data[i * 4 + 3];
    }

    const colorMatches = (pixelIndex) => {
      const idx = pixelIndex * 4;
      const dr = data[idx] - sr;
      const dg = data[idx + 1] - sg;
      const db = data[idx + 2] - sb;
      return dr * dr + dg * dg + db * db <= tolSq;
    };

    if (removeMode === "corners") {
      // Flood-fill from all 4 edges
      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const pushIfMatch = (x, y) => {
        const p = y * w + x;
        if (!visited[p] && colorMatches(p)) {
          visited[p] = 1;
          alphaMask[p] = 0;
          queue[tail++] = p;
        }
      };

      for (let x = 0; x < w; x++) {
        pushIfMatch(x, 0);
        pushIfMatch(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        pushIfMatch(0, y);
        pushIfMatch(w - 1, y);
      }

      while (head < tail) {
        const curr = queue[head++];
        const cx = curr % w;
        const cy = (curr - cx) / w;
        if (cx > 0) pushIfMatch(cx - 1, cy);
        if (cx < w - 1) pushIfMatch(cx + 1, cy);
        if (cy > 0) pushIfMatch(cx, cy - 1);
        if (cy < h - 1) pushIfMatch(cx, cy + 1);
      }
    } else {
      // Global background color match
      for (let p = 0; p < w * h; p++) {
        if (colorMatches(p)) alphaMask[p] = 0;
      }
    }

    // Edge Erosion passes to remove halo fringe
    let currentAlpha = alphaMask;
    for (let e = 0; e < erosion; e++) {
      const nextAlpha = new Uint8Array(currentAlpha);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const p = y * w + x;
          if (
            currentAlpha[p] > 0 &&
            (currentAlpha[p - 1] === 0 ||
              currentAlpha[p + 1] === 0 ||
              currentAlpha[p - w] === 0 ||
              currentAlpha[p + w] === 0)
          ) {
            nextAlpha[p] = 0;
          }
        }
      }
      currentAlpha = nextAlpha;
    }

    // Box-blur alpha feathering
    const radius = Math.round(feather);
    if (radius > 0) {
      const feathered = new Uint8Array(currentAlpha);
      for (let y = radius; y < h - radius; y++) {
        for (let x = radius; x < w - radius; x++) {
          const p = y * w + x;
          let sum = 0;
          let c = 0;
          for (let dy = -radius; dy <= radius; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
              sum += currentAlpha[(y + dy) * w + (x + dx)];
              c++;
            }
          }
          feathered[p] = Math.round(sum / c);
        }
      }
      currentAlpha = feathered;
    }

    for (let p = 0; p < w * h; p++) {
      data[p * 4 + 3] = currentAlpha[p];
    }
    ctx.putImageData(imgData, 0, 0);
  }, [targetImageObj, tolerance, erosion, feather, removeMode]);

  useEffect(() => {
    if (isOpen && targetImageObj?.imgObj) {
      processPreview();
    }
  }, [isOpen, targetImageObj, processPreview]);

  const handleApply = () => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    onApplyProcessedImage(canvas.toDataURL("image/png"));
    onClose();
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="studio-edge-smoother-title"
      title="1-Click Background Remover & Edge Smoother"
      subtitle="Strip solid or studio backgrounds from photos and feather edges to remove white halos"
      maxWidth="max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 flex items-center justify-center rounded-2xl border border-white/15 p-3 bg-[linear-gradient(45deg,#111827_25%,transparent_25%),linear-gradient(-45deg,#111827_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#111827_75%),linear-gradient(-45deg,transparent_75%,#111827_75%)] bg-[size:20px_20px] bg-[#0b1320] min-h-[320px]">
          <canvas ref={previewCanvasRef} className="max-h-[340px] max-w-full object-contain rounded-lg" />
        </div>

        <div className="md:col-span-5 flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#38adff] block mb-2">
              Removal Mode
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRemoveMode("corners")}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                  removeMode === "corners"
                    ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                    : "border-white/10 bg-white/5 text-white/65"
                }`}
              >
                Outer Flood-Fill
              </button>
              <button
                type="button"
                onClick={() => setRemoveMode("global-color")}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                  removeMode === "global-color"
                    ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                    : "border-white/10 bg-white/5 text-white/65"
                }`}
              >
                All Matching BG
              </button>
            </div>
          </div>

          <label className="grid gap-1.5 text-xs font-semibold text-white/80">
            <div className="flex justify-between">
              <span>Color Tolerance</span>
              <span className="text-[#38adff]">{tolerance}</span>
            </div>
            <input
              type="range"
              min="5"
              max="95"
              step="1"
              value={tolerance}
              onChange={(e) => setTolerance(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>

          <label className="grid gap-1.5 text-xs font-semibold text-white/80">
            <div className="flex justify-between">
              <span>Edge Halo Trim (Erosion)</span>
              <span className="text-[#38adff]">{erosion} px</span>
            </div>
            <input
              type="range"
              min="0"
              max="4"
              step="1"
              value={erosion}
              onChange={(e) => setErosion(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>

          <label className="grid gap-1.5 text-xs font-semibold text-white/80">
            <div className="flex justify-between">
              <span>Smooth Alpha Feather</span>
              <span className="text-[#38adff]">{feather} px</span>
            </div>
            <input
              type="range"
              min="0"
              max="3"
              step="1"
              value={feather}
              onChange={(e) => setFeather(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="inline-flex items-center gap-1.5 rounded-full blue-gradient-bg px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.45)]"
            >
              <Check className="h-4 w-4" /> Apply Cutout
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 3. PRECISION 4X ZOOM & PAN PHOTO ERASER (`EraserModal`)
// ============================================================================
export const PrecisionEraserModal = ({ isOpen, onClose, targetImageObj, onApplyErasedImage }) => {
  const workCanvasRef = useRef(null);
  const [brushSize, setBrushSize] = useState(22);
  const [eraseMode, setEraseMode] = useState("transparent"); // "transparent" | "white"
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isErasing, setIsErasing] = useState(false);
  const [undoStack, setUndoStack] = useState([]);

  useEffect(() => {
    if (!isOpen || !targetImageObj?.imgObj) return;
    const canvas = workCanvasRef.current;
    const img = targetImageObj.imgObj;
    if (!canvas) return;
    const maxDim = 600;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
    canvas.width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    canvas.height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    setUndoStack([canvas.toDataURL("image/png")]);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [isOpen, targetImageObj]);

  const getLocalPoint = (e) => {
    const canvas = workCanvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startErase = (e) => {
    const canvas = workCanvasRef.current;
    if (!canvas) return;
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    setIsErasing(true);
    const pt = getLocalPoint(e);
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.globalCompositeOperation = eraseMode === "transparent" ? "destination-out" : "source-over";
    ctx.strokeStyle = "#ffffff";
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, brushSize / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const moveErase = (e) => {
    if (!isErasing) return;
    const canvas = workCanvasRef.current;
    if (!canvas) return;
    const pt = getLocalPoint(e);
    const ctx = canvas.getContext("2d");
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endErase = () => {
    if (!isErasing) return;
    setIsErasing(false);
    const canvas = workCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.restore();
    setUndoStack((prev) => [...prev.slice(-12), canvas.toDataURL("image/png")]);
  };

  const handleUndo = () => {
    if (undoStack.length <= 1) return;
    const nextStack = undoStack.slice(0, -1);
    const prevUrl = nextStack[nextStack.length - 1];
    const img = new Image();
    img.onload = () => {
      const canvas = workCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setUndoStack(nextStack);
    };
    img.src = prevUrl;
  };

  const handleReset = () => {
    if (!undoStack.length) return;
    const firstUrl = undoStack[0];
    const img = new Image();
    img.onload = () => {
      const canvas = workCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setUndoStack([firstUrl]);
    };
    img.src = firstUrl;
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="studio-precision-eraser-title"
      title="Precision 4× Zoom Photo Eraser"
      subtitle="Zoom up to 4× and pan to cleanly erase unwanted background details or body edges"
      maxWidth="max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-8 overflow-hidden rounded-2xl border border-white/15 bg-[linear-gradient(45deg,#111827_25%,transparent_25%),linear-gradient(-45deg,#111827_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#111827_75%),linear-gradient(-45deg,transparent_75%,#111827_75%)] bg-[size:20px_20px] bg-[#0b1320] flex items-center justify-center h-[380px] relative">
          <div
            style={{
              transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
              transformOrigin: "center center",
            }}
            className="transition-transform duration-75"
          >
            <canvas
              ref={workCanvasRef}
              onPointerDown={startErase}
              onPointerMove={moveErase}
              onPointerUp={endErase}
              onPointerCancel={endErase}
              className="max-h-[350px] max-w-full cursor-crosshair touch-none"
            />
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-4">
          <label className="grid gap-1.5 text-xs font-semibold text-white/80">
            <div className="flex justify-between">
              <span>Eraser Size</span>
              <span className="text-[#38adff]">{brushSize} px</span>
            </div>
            <input
              type="range"
              min="4"
              max="64"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setEraseMode("transparent")}
              className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                eraseMode === "transparent"
                  ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                  : "border-white/10 bg-white/5 text-white/60"
              }`}
            >
              Transparent
            </button>
            <button
              type="button"
              onClick={() => setEraseMode("white")}
              className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                eraseMode === "white"
                  ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                  : "border-white/10 bg-white/5 text-white/60"
              }`}
            >
              White Fill
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/25 p-3">
            <div className="flex items-center justify-between text-xs font-bold text-white/70 mb-2">
              <span>Zoom ({zoom.toFixed(1)}×)</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  className="rounded bg-white/10 p-1.5 hover:bg-white/20"
                  title="Zoom Out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(4, Number((z + 0.5).toFixed(1))))}
                  className="rounded bg-white/10 p-1.5 hover:bg-white/20"
                  title="Zoom In"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div />
              <button
                type="button"
                onClick={() => setPan((p) => ({ ...p, y: p.y + 30 }))}
                className="rounded bg-white/10 p-1.5 hover:bg-white/20 flex justify-center"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <div />
              <button
                type="button"
                onClick={() => setPan((p) => ({ ...p, x: p.x + 30 }))}
                className="rounded bg-white/10 p-1.5 hover:bg-white/20 flex justify-center"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                className="rounded bg-white/10 p-1.5 text-[10px] font-bold hover:bg-white/20"
              >
                1×
              </button>
              <button
                type="button"
                onClick={() => setPan((p) => ({ ...p, x: p.x - 30 }))}
                className="rounded bg-white/10 p-1.5 hover:bg-white/20 flex justify-center"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <div />
              <button
                type="button"
                onClick={() => setPan((p) => ({ ...p, y: p.y - 30 }))}
                className="rounded bg-white/10 p-1.5 hover:bg-white/20 flex justify-center"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <div />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={undoStack.length <= 1}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white/80 hover:bg-white/10 disabled:opacity-30"
            >
              <Undo2 className="h-3.5 w-3.5" /> Undo
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white/80 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (workCanvasRef.current) {
                  onApplyErasedImage(workCanvasRef.current.toDataURL("image/png"));
                }
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-full blue-gradient-bg px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.45)]"
            >
              <Check className="h-4 w-4" /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 4. HEAD & SHAPE CUTOUT STUDIO (`HeadCutoutStudio` — Small 3x2.75" & Large 6.6x7.6")
// ============================================================================
const CUTOUT_PRESETS = [
  { id: "small-doll", label: "Small Doll Head (3 × 2¾″)", rx: 118, ry: 132 },
  { id: "large-doll", label: "Large Doll Head (6.6 × 7.6″)", rx: 140, ry: 162 },
  { id: "circle-patch", label: "Circle Patch / Medallion", rx: 145, ry: 145 },
  { id: "oval-portrait", label: "Oval Portrait / Keychain Fob", rx: 120, ry: 158 },
];

export const HeadCutoutStudioModal = ({ isOpen, onClose, initialImageObj, defaultPresetId = "large-doll", onAddCutoutToCanvas }) => {
  const canvasRef = useRef(null);
  const uploadInputRef = useRef(null);
  const [sourceImg, setSourceImg] = useState(null);
  const [presetId, setPresetId] = useState(defaultPresetId);
  const [zoom, setZoom] = useState(1.2);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [addOutline, setAddOutline] = useState(false);
  const [outlineColor, setOutlineColor] = useState("#ffffff");
  const [autoStripBg, setAutoStripBg] = useState(false);
  const dragStateRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setSourceImg(initialImageObj?.imgObj || null);
      setPresetId(defaultPresetId || "large-doll");
      setZoom(1.2);
      setOffset({ x: 0, y: 0 });
      setAutoStripBg(false);
    }
  }, [isOpen, initialImageObj, defaultPresetId]);

  const activePreset = CUTOUT_PRESETS.find((p) => p.id === presetId) || CUTOUT_PRESETS[0];

  const drawPreview = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Checkerboard background
    ctx.fillStyle = "#081220";
    ctx.fillRect(0, 0, w, h);

    if (sourceImg) {
      const imgW = sourceImg.naturalWidth || sourceImg.width;
      const imgH = sourceImg.naturalHeight || sourceImg.height;
      const baseScale = Math.min(w / imgW, h / imgH) * zoom;
      const drawW = imgW * baseScale;
      const drawH = imgH * baseScale;
      const drawX = (w - drawW) / 2 + offset.x;
      const drawY = (h - drawH) / 2 + offset.y;

      // Dimmed outer image
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.drawImage(sourceImg, drawX, drawY, drawW, drawH);
      ctx.restore();

      // Clipped bright inner head cutout
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, activePreset.rx, activePreset.ry, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(sourceImg, drawX, drawY, drawW, drawH);
      ctx.restore();
    }

    // Guide ring
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(w / 2, h / 2, activePreset.rx, activePreset.ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = addOutline ? outlineColor : "#38adff";
    ctx.lineWidth = addOutline ? 5 : 2.5;
    if (!addOutline) ctx.setLineDash([8, 5]);
    ctx.stroke();
    ctx.restore();
  }, [sourceImg, zoom, offset, activePreset, addOutline, outlineColor]);

  useEffect(() => {
    drawPreview();
  }, [drawPreview]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        setSourceImg(img);
        setOffset({ x: 0, y: 0 });
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleExportCutout = () => {
    if (!sourceImg) return;
    const outCanvas = document.createElement("canvas");
    const pad = addOutline ? 12 : 4;
    outCanvas.width = activePreset.rx * 2 + pad * 2;
    outCanvas.height = activePreset.ry * 2 + pad * 2;
    const ctx = outCanvas.getContext("2d");

    const w = 360;
    const h = 360;
    const imgW = sourceImg.naturalWidth || sourceImg.width;
    const imgH = sourceImg.naturalHeight || sourceImg.height;
    const baseScale = Math.min(w / imgW, h / imgH) * zoom;
    const drawW = imgW * baseScale;
    const drawH = imgH * baseScale;
    const shiftX = outCanvas.width / 2 - w / 2;
    const shiftY = outCanvas.height / 2 - h / 2;
    const drawX = (w - drawW) / 2 + offset.x + shiftX;
    const drawY = (h - drawH) / 2 + offset.y + shiftY;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(
      outCanvas.width / 2,
      outCanvas.height / 2,
      activePreset.rx,
      activePreset.ry,
      0,
      0,
      Math.PI * 2
    );
    ctx.clip();
    ctx.drawImage(sourceImg, drawX, drawY, drawW, drawH);
    ctx.restore();

    if (autoStripBg) {
      const cw = outCanvas.width;
      const ch = outCanvas.height;
      const imgData = ctx.getImageData(0, 0, cw, ch);
      const d = imgData.data;
      // Sample inner rim pixels just inside the ellipse top/left/right to find background color
      const cx = Math.floor(cw / 2);
      const cy = Math.floor(ch / 2);
      const rimPts = [
        [cx, Math.max(0, cy - activePreset.ry + 6)],
        [Math.max(0, cx - activePreset.rx + 6), cy],
        [Math.min(cw - 1, cx + activePreset.rx - 6), cy],
      ];
      let sr = 0, sg = 0, sb = 0, sc = 0;
      rimPts.forEach(([rx, ry]) => {
        const idx = (ry * cw + rx) * 4;
        if (d[idx + 3] > 30) { sr += d[idx]; sg += d[idx + 1]; sb += d[idx + 2]; sc++; }
      });
      if (sc > 0) {
        sr /= sc; sg /= sc; sb /= sc;
        const tolSq = 36 * 36 * 3;
        const visited = new Uint8Array(cw * ch);
        const q = new Int32Array(cw * ch);
        let qh = 0, qt = 0;
        const tryPush = (px, py) => {
          const p = py * cw + px;
          if (visited[p]) return;
          const idx = p * 4;
          if (d[idx + 3] === 0) { visited[p] = 1; q[qt++] = p; return; }
          const dr = d[idx] - sr, dg = d[idx + 1] - sg, db = d[idx + 2] - sb;
          if (dr * dr + dg * dg + db * db <= tolSq) {
            visited[p] = 1;
            d[idx + 3] = 0;
            q[qt++] = p;
          }
        };
        for (let x = 0; x < cw; x++) { tryPush(x, 0); tryPush(x, ch - 1); }
        for (let y = 0; y < ch; y++) { tryPush(0, y); tryPush(cw - 1, y); }
        while (qh < qt) {
          const curr = q[qh++];
          const px = curr % cw, py = (curr - px) / cw;
          if (px > 0) tryPush(px - 1, py);
          if (px < cw - 1) tryPush(px + 1, py);
          if (py > 0) tryPush(px, py - 1);
          if (py < ch - 1) tryPush(px, py + 1);
        }
        ctx.putImageData(imgData, 0, 0);
      }
    }

    if (addOutline) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(
        outCanvas.width / 2,
        outCanvas.height / 2,
        activePreset.rx,
        activePreset.ry,
        0,
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.restore();
    }

    onAddCutoutToCanvas(outCanvas.toDataURL("image/png"), activePreset.label);
    onClose();
  };

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="studio-head-cutout-title"
      title="Head & Patch Cutout Studio"
      subtitle="Calibrated face & patch cropper for Pillow Dolls (Small 3×2¾″ & Large 6.6×7.6″), Hats, and Socks"
      maxWidth="max-w-3xl"
    >
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 flex flex-col items-center gap-2">
          <canvas
            ref={canvasRef}
            width={360}
            height={360}
            onPointerDown={(e) => {
              dragStateRef.current = {
                startX: e.clientX,
                startY: e.clientY,
                origX: offset.x,
                origY: offset.y,
              };
            }}
            onPointerMove={(e) => {
              if (!dragStateRef.current) return;
              setOffset({
                x: dragStateRef.current.origX + (e.clientX - dragStateRef.current.startX),
                y: dragStateRef.current.origY + (e.clientY - dragStateRef.current.startY),
              });
            }}
            onPointerUp={() => {
              dragStateRef.current = null;
            }}
            onPointerLeave={() => {
              dragStateRef.current = null;
            }}
            className="rounded-2xl border border-white/15 bg-[#081220] cursor-grab active:cursor-grabbing touch-none max-w-full"
          />
          <span className="text-[11px] text-white/50">
            Drag photo inside the guide ring to position the face/logo
          </span>
        </div>

        <div className="md:col-span-5 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => uploadInputRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#0099FF]/50 bg-[#0099FF]/15 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0099FF]/25"
          >
            <Upload className="h-4 w-4 text-[#38adff]" /> Choose / Replace Photo
          </button>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 block mb-1.5">
              Cutout Spec / Size
            </span>
            <div className="grid grid-cols-1 gap-1.5">
              {CUTOUT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPresetId(p.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                    presetId === p.id
                      ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                      : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <label className="grid gap-1 text-xs font-semibold text-white/80">
            <div className="flex justify-between">
              <span>Zoom Scale</span>
              <span className="text-[#38adff]">{zoom.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="8"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>

          <label className="flex items-center gap-2 rounded-xl border border-[#0099FF]/30 bg-[#0099FF]/10 px-3 py-2 text-xs font-semibold text-white cursor-pointer">
            <input
              type="checkbox"
              checked={autoStripBg}
              onChange={(e) => setAutoStripBg(e.target.checked)}
              className="accent-[#0099FF]"
            />
            Auto-Strip Background Around Head
          </label>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer">
              <input
                type="checkbox"
                checked={addOutline}
                onChange={(e) => setAddOutline(e.target.checked)}
                className="accent-[#0099FF]"
              />
              Add Patch Border Ring
            </label>
            {addOutline && (
              <input
                type="color"
                value={outlineColor}
                onChange={(e) => setOutlineColor(e.target.value)}
                className="h-6 w-8 rounded border border-white/20 bg-transparent cursor-pointer"
              />
            )}
          </div>

          <div className="pt-2 border-t border-white/10 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!sourceImg}
              onClick={handleExportCutout}
              className="inline-flex items-center gap-1.5 rounded-full blue-gradient-bg px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.45)] disabled:opacity-40"
            >
              <UserCheck className="h-4 w-4" /> Place Cutout
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 5. FUSE 2 IMAGES STUDIO (`ImageFusionModal`)
// ============================================================================
export const ImageFusionModal = ({ isOpen, onClose, onAddFusedImage }) => {
  const canvasRef = useRef(null);
  const inputARef = useRef(null);
  const inputBRef = useRef(null);
  const [imgA, setImgA] = useState(null);
  const [imgB, setImgB] = useState(null);
  const [fuseMode, setFuseMode] = useState("side-by-side"); // "side-by-side" | "overlay-blend" | "multiply" | "screen"
  const [blendRatio, setBlendRatio] = useState(0.5);

  const loadFile = (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => setter(img);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const renderFusion = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#081220";
    ctx.fillRect(0, 0, w, h);

    if (!imgA && !imgB) return;

    const drawFit = (img, x, y, targetW, targetH) => {
      const scale = Math.max(targetW / img.width, targetH / img.height);
      const sw = targetW / scale;
      const sh = targetH / scale;
      const sx = (img.width - sw) / 2;
      const sy = (img.height - sh) / 2;
      ctx.drawImage(img, sx, sy, sw, sh, x, y, targetW, targetH);
    };

    if (fuseMode === "side-by-side") {
      const splitX = Math.round(w * blendRatio);
      if (imgA) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, splitX, h);
        ctx.clip();
        drawFit(imgA, 0, 0, splitX, h);
        ctx.restore();
      }
      if (imgB) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(splitX, 0, w - splitX, h);
        ctx.clip();
        drawFit(imgB, splitX, 0, w - splitX, h);
        ctx.restore();
      }
    } else {
      if (imgA) {
        drawFit(imgA, 0, 0, w, h);
      }
      if (imgB) {
        ctx.save();
        if (fuseMode === "multiply") ctx.globalCompositeOperation = "multiply";
        if (fuseMode === "screen") ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = blendRatio;
        drawFit(imgB, 0, 0, w, h);
        ctx.restore();
      }
    }
  }, [imgA, imgB, fuseMode, blendRatio]);

  useEffect(() => {
    renderFusion();
  }, [renderFusion]);

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="studio-fuse-images-title"
      title="Fuse 2 Images Studio"
      subtitle="Combine two photos side-by-side or blend textures together into one composite graphic"
      maxWidth="max-w-3xl"
    >
      <input ref={inputARef} type="file" accept="image/*" onChange={(e) => loadFile(e, setImgA)} className="hidden" />
      <input ref={inputBRef} type="file" accept="image/*" onChange={(e) => loadFile(e, setImgB)} className="hidden" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={440}
            height={340}
            className="rounded-2xl border border-white/15 bg-[#081220] max-w-full"
          />
        </div>

        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => inputARef.current?.click()}
              className="rounded-xl border border-white/15 bg-white/5 p-3 text-xs font-bold text-white hover:border-[#0099FF]"
            >
              {imgA ? "✓ Photo 1 Loaded" : "+ Select Photo 1"}
            </button>
            <button
              type="button"
              onClick={() => inputBRef.current?.click()}
              className="rounded-xl border border-white/15 bg-white/5 p-3 text-xs font-bold text-white hover:border-[#0099FF]"
            >
              {imgB ? "✓ Photo 2 Loaded" : "+ Select Photo 2"}
            </button>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 block mb-1.5">
              Fusion Style
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: "side-by-side", label: "Side-by-Side Split" },
                { id: "overlay-blend", label: "Double Exposure" },
                { id: "multiply", label: "Multiply Ink Blend" },
                { id: "screen", label: "Screen Light Blend" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setFuseMode(m.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                    fuseMode === m.id
                      ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                      : "border-white/10 bg-white/5 text-white/70"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <label className="grid gap-1 text-xs font-semibold text-white/80">
            <div className="flex justify-between">
              <span>{fuseMode === "side-by-side" ? "Split Balance" : "Blend Strength"}</span>
              <span className="text-[#38adff]">{Math.round(blendRatio * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.15"
              max="0.85"
              step="0.01"
              value={blendRatio}
              onChange={(e) => setBlendRatio(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>

          <div className="pt-2 border-t border-white/10 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!imgA && !imgB}
              onClick={() => {
                if (canvasRef.current) {
                  onAddFusedImage(canvasRef.current.toDataURL("image/png"), "Fused Composite");
                }
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-full blue-gradient-bg px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.45)] disabled:opacity-40"
            >
              <Layers className="h-4 w-4" /> Add Fused Layer
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// ============================================================================
// 6. RICH 41-FONT TEXT STUDIO DRAWER / MODAL
// ============================================================================
export const RichTextStudioModal = ({
  isOpen,
  onClose,
  defaultColor = "#0099FF",
  selectedProductId,
  initialTextLayer = null,
  onSaveTextLayer,
}) => {
  const isEngravingProduct = ["stamped-rings", "intention-bracelets", "laser-keychains"].includes(
    selectedProductId
  );

  const [text, setText] = useState("NEXT LEVEL");
  const [fontFamily, setFontFamily] = useState("Anton");
  const [fontSize, setFontSize] = useState(34);
  const [fillMode, setFillMode] = useState("solid"); // "solid" | "two-tone" | "rainbow"
  const [color, setColor] = useState(defaultColor);
  const [secondaryColor, setSecondaryColor] = useState("#ff8a00");
  const [outline, setOutline] = useState(false);
  const [outlineColor, setOutlineColor] = useState("#000000");
  const [shadow, setShadow] = useState(false);
  const [curveAngle, setCurveAngle] = useState(0); // -180 to 180 degrees
  const [onlySingleLine, setOnlySingleLine] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialTextLayer) {
        setText(initialTextLayer.text || "NEXT LEVEL");
        setFontFamily(initialTextLayer.fontFamily || "Anton");
        setFontSize(initialTextLayer.fontSize || 34);
        setFillMode(initialTextLayer.fillMode || "solid");
        setColor(initialTextLayer.color || defaultColor);
        setSecondaryColor(initialTextLayer.secondaryColor || "#ff8a00");
        setOutline(Boolean(initialTextLayer.outline));
        setOutlineColor(initialTextLayer.outlineColor || "#000000");
        setShadow(Boolean(initialTextLayer.shadow));
        setCurveAngle(initialTextLayer.curveAngle || 0);
      } else {
        setText("NEXT LEVEL");
        setFontFamily(isEngravingProduct ? "Cinzel" : "Anton");
        setFontSize(34);
        setFillMode("solid");
        setColor(defaultColor);
        setOutline(false);
        setShadow(false);
        setCurveAngle(0);
      }
      setOnlySingleLine(selectedProductId === "stamped-rings");
    }
  }, [isOpen, initialTextLayer, defaultColor, isEngravingProduct, selectedProductId]);

  const visibleFonts = onlySingleLine
    ? STUDIO_FONTS.filter((f) => f.singleLine)
    : STUDIO_FONTS;

  return (
    <StudioModalDialog
      isOpen={isOpen}
      onClose={onClose}
      titleId="studio-rich-text-title"
      title={initialTextLayer ? "Edit Typography Layer" : "41-Font Typography & Engraving Studio"}
      subtitle="Choose from 41 display, tattoo, script, varsity, and single-line engraving fonts with Solid, 2-Tone, Rainbow, Outline, Shadow & Arc Curve"
      maxWidth="max-w-4xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Live Preview & Text Controls */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <label className="grid gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38adff]">
            Text Content
            <input
              type="text"
              autofocus
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter custom text..."
              className="w-full rounded-xl border border-white/20 bg-[#040c17] px-4 py-3 text-base font-semibold text-white focus:border-[#0099FF] focus:outline-none"
            />
          </label>

          {/* Live Styled Preview Box */}
          <div className="flex min-h-[120px] items-center justify-center rounded-2xl border border-white/15 bg-[#040b15] p-4 text-center overflow-hidden">
            <span
              style={{
                fontFamily: `"${fontFamily}", sans-serif`,
                fontSize: `${fontSize}px`,
                backgroundImage:
                  fillMode === "rainbow"
                    ? "linear-gradient(90deg,#ef4444,#f59e0b,#eab308,#22c55e,#0099ff,#a855f7)"
                    : fillMode === "two-tone"
                    ? `linear-gradient(180deg, ${color}, ${secondaryColor})`
                    : undefined,
                WebkitBackgroundClip: fillMode !== "solid" ? "text" : undefined,
                color: fillMode === "solid" ? color : "transparent",
                WebkitTextStroke: outline ? `1.5px ${outlineColor}` : undefined,
                filter: shadow ? "drop-shadow(0 4px 6px rgba(0,0,0,0.85))" : undefined,
              }}
              className="select-none break-words leading-tight"
            >
              {text || "PREVIEW"}
            </span>
          </div>

          <label className="grid gap-1 text-xs font-semibold text-white/80">
            <div className="flex justify-between"><span>Text Size</span><span className="text-[#38adff]">{fontSize}px</span></div>
            <input type="range" min="12" max="180" step="1" value={fontSize} onChange={(event) => setFontSize(Number(event.target.value))} className="w-full accent-[#0099FF]" />
          </label>

          {/* Fill Mode: Solid / 2-Tone / Rainbow */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 block mb-1.5">
              Fill Mode
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "solid", label: "Solid" },
                { id: "two-tone", label: "2-Tone" },
                { id: "rainbow", label: "Rainbow" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setFillMode(m.id)}
                  className={`rounded-xl border py-2 text-xs font-bold transition-all ${
                    fillMode === m.id
                      ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                      : "border-white/10 bg-white/5 text-white/65"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Color Pickers */}
          {fillMode !== "rainbow" && (
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold">
                <span>Primary Color</span>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-6 w-8 cursor-pointer bg-transparent border-0"
                />
              </label>
              {fillMode === "two-tone" && (
                <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold">
                  <span>2nd Color</span>
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => setSecondaryColor(e.target.value)}
                    className="h-6 w-8 cursor-pointer bg-transparent border-0"
                  />
                </label>
              )}
            </div>
          )}

          {/* Effects: Outline, Shadow, Curve */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={outline}
                  onChange={(e) => setOutline(e.target.checked)}
                  className="accent-[#0099FF]"
                />
                Outline
              </label>
              {outline && (
                <input
                  type="color"
                  value={outlineColor}
                  onChange={(e) => setOutlineColor(e.target.value)}
                  className="h-5 w-6 cursor-pointer bg-transparent border-0"
                />
              )}
            </div>

            <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={shadow}
                onChange={(e) => setShadow(e.target.checked)}
                className="accent-[#0099FF]"
              />
              3D Drop Shadow
            </label>
          </div>

          <label className="grid gap-1 text-xs font-semibold text-white/80">
            <div className="flex justify-between">
              <span>Arc / Curve Text</span>
              <span className="text-[#38adff]">{curveAngle}°</span>
            </div>
            <input
              type="range"
              min="-180"
              max="180"
              step="5"
              value={curveAngle}
              onChange={(e) => setCurveAngle(Number(e.target.value))}
              className="w-full accent-[#0099FF]"
            />
          </label>
        </div>

        {/* Right: 41 Font Grid Selector */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">
              Select Font ({visibleFonts.length} Available)
            </span>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#38adff] cursor-pointer">
              <input
                type="checkbox"
                checked={onlySingleLine}
                onChange={(e) => setOnlySingleLine(e.target.checked)}
                className="accent-[#0099FF]"
              />
              Single-Line / Ring Engraving Fonts Only
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[340px] overflow-y-auto pr-1 custom-scrollbar">
            {visibleFonts.map((f) => {
              const active = fontFamily === f.name;
              return (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => setFontFamily(f.name)}
                  className={`flex flex-col items-start justify-between rounded-xl border p-2.5 text-left transition-all ${
                    active
                      ? "border-[#0099FF] bg-[#0099FF]/20 text-white shadow-[0_0_15px_rgba(0,153,255,0.3)]"
                      : "border-white/10 bg-white/[0.03] text-white/80 hover:border-white/25 hover:bg-white/10"
                  }`}
                >
                  <span
                    style={{ fontFamily: `"${f.name}", sans-serif` }}
                    className="text-base truncate w-full leading-snug"
                  >
                    {text.trim() ? text.slice(0, 14) : f.name}
                  </span>
                  <span className="mt-1 text-[9px] uppercase tracking-wider text-white/45">
                    {f.name} · {f.category}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sticky bottom-0 z-10 -mx-3.5 sm:mx-0 mt-1 flex items-center justify-end gap-2 border-t border-white/10 bg-[#061426]/95 px-3.5 py-3 sm:px-0 sm:py-0 sm:pt-3 backdrop-blur-sm">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!text.trim()}
              onClick={() => {
                onSaveTextLayer({
                  text: text.trim(),
                  fontFamily,
                  fontSize,
                  fillMode,
                  color,
                  secondaryColor,
                  outline,
                  outlineColor,
                  shadow,
                  curveAngle,
                });
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-full blue-gradient-bg px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.45)] disabled:opacity-40"
            >
              <Check className="h-4 w-4" /> {initialTextLayer ? "Update Text" : "Add Text to Canvas"}
            </button>
          </div>
        </div>
      </div>
    </StudioModalDialog>
  );
};

// Canvas helper to draw rich text (41 fonts, Solid / 2-Tone / Rainbow, Outline, Shadow, Curve Arc)
export function drawStudioRichTextLayer(ctx, item) {
  const text = item.text || "";
  if (!text) return;
  const fontSize = item.fontSize || 28;
  const fontFamily = item.fontFamily || "sans-serif";
  ctx.font = `bold ${fontSize}px "${fontFamily}", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (item.shadow) {
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 3;
  }

  const totalWidth = Math.max(20, ctx.measureText(text).width);
  if (item.fillMode === "rainbow") {
    const grad = ctx.createLinearGradient(-totalWidth / 2, 0, totalWidth / 2, 0);
    grad.addColorStop(0, "#ef4444");
    grad.addColorStop(0.2, "#f59e0b");
    grad.addColorStop(0.4, "#eab308");
    grad.addColorStop(0.6, "#22c55e");
    grad.addColorStop(0.8, "#0099ff");
    grad.addColorStop(1, "#a855f7");
    ctx.fillStyle = grad;
  } else if (item.fillMode === "two-tone") {
    const grad = ctx.createLinearGradient(0, -fontSize / 2, 0, fontSize / 2);
    grad.addColorStop(0, item.color || "#ffffff");
    grad.addColorStop(1, item.secondaryColor || "#ff8a00");
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = item.color || "#ffffff";
  }

  const curveAngle = Number(item.curveAngle || 0);
  if (Math.abs(curveAngle) >= 5 && text.length > 1) {
    const angleRad = (curveAngle * Math.PI) / 180;
    const radius = Math.max(fontSize * 1.4, totalWidth / Math.abs(angleRad));
    const dir = curveAngle > 0 ? 1 : -1;
    ctx.save();
    ctx.translate(0, dir * radius);
    let currentAngle = -angleRad / 2;
    const step = angleRad / text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const charAngle = currentAngle + step / 2;
      ctx.save();
      ctx.rotate(charAngle);
      ctx.translate(0, -dir * radius);
      if (item.outline) {
        ctx.strokeStyle = item.outlineColor || "#000000";
        ctx.lineWidth = Math.max(2, fontSize * 0.1);
        ctx.strokeText(ch, 0, 0);
      }
      ctx.fillText(ch, 0, 0);
      ctx.restore();
      currentAngle += step;
    }
    ctx.restore();
  } else {
    if (item.outline) {
      ctx.strokeStyle = item.outlineColor || "#000000";
      ctx.lineWidth = Math.max(2.5, fontSize * 0.11);
      ctx.lineJoin = "round";
      ctx.strokeText(text, 0, 0);
    }
    ctx.fillText(text, 0, 0);
  }
}
