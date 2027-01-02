import "./novelty/mobileStudio.css";
import { ticketAllowance } from "./novelty/ticketAllowance";
import GuidedStudio, { ProductPicker } from "./novelty/GuidedStudio";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  MousePointer,
  Pencil,
  Type,
  Image as ImageIcon,
  Square,
  Circle,
  Smile,
  Eraser,
  Undo2,
  Redo2,
  Maximize2,
  Minimize2,
  Trash2,
  Upload,
  Layers,
  Sparkles,
  Check,
  X,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Copy,
  FlipHorizontal,
  FlipVertical,
  Printer,
  Grid,
  Lock,
  Unlock,
  QrCode,
  SlidersHorizontal,
  Flame,
  Star,
  Heart,
  Zap,
  Crown,
  Sticker,
  RotateCcw,
  Download,
  CheckCircle2,
  Palette,
  Camera,
  Search,
  Scissors,
  UserCheck,
  Smartphone,
} from "lucide-react";
import {
  STUDIO_FONTS,
  useStudioGoogleFonts,
  CameraCaptureModal,
  EdgeSmootherModal,
  PrecisionEraserModal,
  HeadCutoutStudioModal,
  ImageFusionModal,
  RichTextStudioModal,
  drawStudioRichTextLayer,
} from "./novelty/NoveltyPhase1Tools";
import Footer from "./Footer";
import BraceletControls from "./novelty/BraceletControls";
import { BRACELET_VIEW_IMAGES, createDefaultBracelet, drawBraceletCustomization, getBraceletViewPlacementCenter, getBraceletViewPrintArea } from "./novelty/braceletCustomizer";
import SequinPillowControls from "./novelty/SequinPillowControls";
import { SEQUIN_PILLOW_VIEW_IMAGES, createDefaultSequinPillow, drawSequinPillow, getSequinPillowBounds, isInsideSequinPillow, normalizeSequinPillowView } from "./novelty/sequinPillowCustomizer";
import IntentionBraceletControls from "./novelty/IntentionBraceletControls";
import { INTENTION_BRACELET_VIEW_IMAGES, createDefaultIntentionBracelet, drawIntentionBracelet, getIntentionBraceletBounds, getIntentionBraceletPlacementCenter, getIntentionBraceletPrintArea, normalizeIntentionBraceletView } from "./novelty/intentionBraceletCustomizer";
import KeychainControls from "./novelty/KeychainControls";
import { createDefaultKeychain, drawKeychain, drawKeychainSafeGuide, keychainSafeArea } from "./novelty/keychainCustomizer";
import RingControls from "./novelty/RingControls";
import { createDefaultRing, drawRing, drawRingGuides, getRingVisualBounds, ringSafePath } from "./novelty/ringCustomizer";
import PlushBagControls from "./novelty/PlushBagControls";
import { createDefaultPlushBag, drawPlushBag } from "./novelty/plushBagCustomizer";
import LicensePlateControls from "./novelty/LicensePlateControls";
import { LICENSE_PLATE_PRINT_AREA, PLATE_OPTIONS, createDefaultPlate, drawLicensePlate, getPlateRatio, hitTestLicensePlateText, hitTestLicensePlateTextHandle, onStateArtReady } from "./novelty/licensePlateCustomizer";
import PillowDollControls from "./novelty/PillowDollControls";
import { PILLOW_DOLL_OPTIONS, applyPremadeDollOutfit, PILLOW_DOLL_VIEW_IMAGES, createDefaultPillowDoll, drawPillowDollCustomization, getPillowDollPlacementCenter, normalizePillowDollView } from "./novelty/pillowDollCustomizer";
import {
  PostDesignEditorModal,
  PrintSheetComposerModal,
  PrintStationModal,
  GuestTicketModal,
  QRDesignerModal,
  enqueueNoveltyPrintJob,
  loadLocalPrintQueue,
  fetchCrossDeviceWaitingQueueCount,
  updateQueuedJobEditedImage,
} from "./novelty/NoveltyPrintEngine";
import {
  KioskPinModal,
  PhoneUploadBridgeModal,
  MobilePhoneBridgeView,
  StudioGalleryAndTemplatesModal,
  saveDesignToLocalGallery,
  fetchLatestKioskSignals,
  LAST_GUEST_TICKET_KEY,
} from "./novelty/NoveltyStudioExtras";
import { supabase, CMS_MEDIA_BUCKET } from "../lib/supabase";
import { CUSTOM_TRUCKER_HAT_CATALOG, getTruckerHatPrice } from "../data/customTruckerHatCatalog";

// Interactive 2D Full RGB Spectrum Color Picker (Matching user reference)
const RGBSpectrumPicker = ({ activeColor, onChangeColor, onClose }) => {
  const canvasRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pickerPos, setPickerPos] = useState({ x: 90, y: 50 });
  const [brightness, setBrightness] = useState(1);
  const [hexInput, setHexInput] = useState(activeColor);

  useEffect(() => {
    setHexInput(activeColor);
  }, [activeColor]);

  // Draw 2D RGB Spectrum canvas
  const drawSpectrum = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    // 1. Horizontal Hue Gradient (Red -> Yellow -> Green -> Cyan -> Blue -> Magenta -> Red)
    const hueGrad = ctx.createLinearGradient(0, 0, w, 0);
    hueGrad.addColorStop(0, "#ff0000");
    hueGrad.addColorStop(0.17, "#ffff00");
    hueGrad.addColorStop(0.33, "#00ff00");
    hueGrad.addColorStop(0.5, "#00ffff");
    hueGrad.addColorStop(0.67, "#0000ff");
    hueGrad.addColorStop(0.83, "#ff00ff");
    hueGrad.addColorStop(1, "#ff0000");

    ctx.fillStyle = hueGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Vertical White Gradient (Top transparent, bottom solid white)
    const whiteGrad = ctx.createLinearGradient(0, 0, 0, h);
    whiteGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
    whiteGrad.addColorStop(1, "rgba(255, 255, 255, 1)");
    ctx.fillStyle = whiteGrad;
    ctx.fillRect(0, 0, w, h);

    // 3. Dark Shade Overlay for Brightness slider
    if (brightness < 1) {
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - brightness})`;
      ctx.fillRect(0, 0, w, h);
    }

    // 4. Target Circle Marker 'O'
    ctx.save();
    ctx.beginPath();
    ctx.arc(pickerPos.x, pickerPos.y, 8, 0, Math.PI * 2);
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pickerPos.x, pickerPos.y, 7, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }, [pickerPos, brightness]);

  useEffect(() => {
    drawSpectrum();
  }, [drawSpectrum]);

  const pickColorAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(canvas.width, clientX - rect.left));
    const y = Math.max(0, Math.min(canvas.height, clientY - rect.top));

    setPickerPos({ x, y });

    const ctx = canvas.getContext("2d");
    const pixel = ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data;
    const hex =
      "#" +
      [pixel[0], pixel[1], pixel[2]]
        .map((c) => c.toString(16).padStart(2, "0"))
        .join("");

    onChangeColor(hex);
  };

  const getRgbFromHex = (hexStr) => {
    const cleanHex = (hexStr || "#0099ff").replace("#", "");
    const r = parseInt(cleanHex.slice(0, 2), 16) || 0;
    const g = parseInt(cleanHex.slice(2, 4), 16) || 0;
    const b = parseInt(cleanHex.slice(4, 6), 16) || 0;
    return { r, g, b };
  };

  const currentRgb = getRgbFromHex(activeColor);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-[#061224] p-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-md w-[260px] animate-in fade-in duration-150 z-40">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#0099FF]">
          EDIT RGB SPECTRUM
        </span>
        {onClose && (
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white text-xs font-bold px-1"
          >
            ✕
          </button>
        )}
      </div>

      {/* 2D Spectrum Box & Brightness Slider (Matching user reference) */}
      <div className="flex items-stretch gap-2.5">
        <div className="relative rounded-lg border border-white/20 overflow-hidden shrink-0 cursor-crosshair">
          <canvas
            ref={canvasRef}
            width={170}
            height={130}
            onMouseDown={(e) => {
              setIsDragging(true);
              pickColorAt(e.clientX, e.clientY);
            }}
            onMouseMove={(e) => {
              if (isDragging) pickColorAt(e.clientX, e.clientY);
            }}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchStart={(e) => {
              setIsDragging(true);
              if (e.touches[0]) pickColorAt(e.touches[0].clientX, e.touches[0].clientY);
            }}
            onTouchMove={(e) => {
              if (isDragging && e.touches[0])
                pickColorAt(e.touches[0].clientX, e.touches[0].clientY);
            }}
            onTouchEnd={() => setIsDragging(false)}
            className="w-[170px] h-[130px] block touch-none"
          />
        </div>

        {/* Color Swatch & Vertical Lightness Slider */}
        <div className="flex flex-col justify-between items-center gap-2 flex-1">
          <div
            style={{ backgroundColor: activeColor }}
            className="w-full h-8 rounded-lg border border-white/30 shadow-inner"
            title="Active Color Preview"
          />
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.02"
            value={brightness}
            onChange={(e) => setBrightness(parseFloat(e.target.value))}
            className="h-[84px] w-2 accent-[#0099FF] cursor-pointer"
            style={{ writingMode: "vertical-lr", direction: "rtl" }}
            title="Brightness / Shade Slider"
          />
        </div>
      </div>

      {/* RGB & HEX Value Inputs */}
      <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-white/80 bg-[#030914] p-2 rounded-lg border border-white/10">
        <div>
          <span className="text-white/40 font-sans font-bold mr-1">RGB:</span>
          <span>
            {currentRgb.r}, {currentRgb.g}, {currentRgb.b}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-white/40 font-sans font-bold">HEX:</span>
          <input
            type="text"
            value={hexInput}
            onChange={(e) => {
              setHexInput(e.target.value);
              if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                onChangeColor(e.target.value);
              }
            }}
            className="w-16 rounded bg-white/10 px-1 py-0.5 text-[10px] text-white font-mono uppercase text-center border border-white/20 focus:outline-none focus:border-[#0099FF]"
          />
        </div>
      </div>
    </div>
  );
};

// Full Catalog of 10 Novelty Products with Plain Templates
export const NOVELTY_PRODUCTS = [
  {
    id: "trucker-hats",
    title: "Custom Trucker Hats",
    tag: "HATS & BEANIES",
    desc: "Design your own trucker hat with custom patches, logos, colors, and details that match your style or event.",
    image: "/novelty-templates/hat-front.png",
    leftImage: "/novelty-templates/hat-left.png",
    sideImage: "/novelty-templates/hat-right.png",
    rightImage: "/novelty-templates/hat-right.png",
    backImage: "/novelty-templates/hat-back.png",
    mockupType: "hat",
    printableLabel: "PRINTABLE PATCH AREA",
    styles: ["Front Patch", "Hat Color", "Patch Shape", "Text", "Graphics", "Position", "Size", "Accessories", "Review"],
  },
  {
    id: "hats-beanies",
    title: "Hats & Beanies",
    tag: "HEADWEAR",
    desc: "Custom knit beanies and cuff caps with embroidered patches, woven labels, or printed logos.",
    image: "/novelty-templates/beanie-front.png",
    leftImage: "/novelty-templates/beanie-left.png",
    sideImage: "/novelty-templates/beanie-right.png",
    rightImage: "/novelty-templates/beanie-right.png",
    backImage: "/novelty-templates/beanie-back.png",
    mockupType: "beanie",
    printableLabel: "EMBROIDERY / PATCH REGION",
    styles: ["Beanie Color", "Cuff Patch", "Text", "Emblem", "Placement"],
  },
  {
    id: "custom-socks",
    title: "Custom Socks",
    tag: "SOCKS",
    desc: "Create your own custom crew or ankle socks with patterns, logos, custom artwork or text.",
    image: "/novelty-templates/sock-front.png",
    leftImage: "/novelty-templates/sock-left.png",
    sideImage: "/novelty-templates/sock-right.png",
    rightImage: "/novelty-templates/sock-right.png",
    backImage: "/novelty-templates/sock-back.png",
    mockupType: "socks",
    printableLabel: "PRINTABLE SOCK REGION",
    styles: ["Sock Color", "Pattern", "8.5×14 Print Sheet", "Text", "Graphics", "Logo", "Placement"],
  },
  {
    id: "custom-bracelets",
    title: "Bead-tastics Custom Bracelets",
    tag: "BRACELETS",
    desc: "Fun, hand-crafted bead bracelets designed by you, featuring custom text, charm accents, and color themes.",
    image: "/novelty-templates/bracelet-front.png",
    leftImage: "/novelty-templates/bracelet-left.png",
    sideImage: "/novelty-templates/bracelet-right.png",
    rightImage: "/novelty-templates/bracelet-right.png",
    backImage: "/novelty-templates/bracelet-back.png",
    mockupType: "bracelet",
    printableLabel: "CHARM & LETTER BEAD AREA",
    styles: ["Bead Color", "Bead Style", "Pattern", "Charm", "Cord Color", "Nameplate", "Placement"],
  },
  {
    id: "pillow-dolls",
    title: "Custom Pillow Dolls",
    tag: "PILLOW DOLLS",
    desc: "Turn your favorite photos, characters or gaming avatars into custom contour plush pillow dolls.",
    image: "/novelty-templates/pillow-doll-front.png",
    backImage: "/novelty-templates/pillow-doll-back.png",
    mockupType: "pillow",
    printableLabel: "FRONT PRINTABLE AREA",
    styles: ["Body Size", "Wardrobe & Outfits", "Skin & Voodoo", "Artwork", "Text", "Placement"],
  },
  {
    id: "sequence-pillows",
    title: "Custom Sequin Pillows",
    tag: "SEQUIN PILLOWS",
    desc: "Create interactive reversible sequin pillows with custom photos or artwork revealed on swipe.",
    image: "/novelty-templates/sequin-pillow-front.png",
    backImage: "/novelty-templates/sequin-pillow-back.png",
    mockupType: "pillow",
    printableLabel: "SEQUIN REVEAL AREA",
    styles: ["Sequin Color", "Hidden Artwork", "Text", "Pillow Shape & Size", "Back Fabric", "Reveal Options"],
  },
  {
    id: "intention-bracelets",
    title: "Intention Bracelet",
    tag: "BRACELETS",
    desc: "Design a meaningful hand-crafted bracelet with personalized stamped word, cord color, and purpose.",
    image: "/novelty-templates/intention-bracelet-front.png",
    backImage: "/novelty-templates/intention-bracelet-back.png",
    mockupType: "bracelet",
    printableLabel: "STAMPED PLATE REGION",
    styles: ["Cord Color", "Plate Shape", "Metal Finish", "Stamped Text", "Charms", "Bracelet Size"],
  },
  {
    id: "laser-keychains",
    title: "Laser-Engraved Keychains",
    tag: "KEYCHAINS",
    desc: "Personalize high-quality wooden, acrylic or metal keychains with custom laser engraving.",
    image: "/novelty-templates/keychain.png",
    mockupType: "keychain",
    printableLabel: "LASER ENGRAVING AREA",
    styles: ["Material", "Shape & Size", "Front Design", "Back Design", "Engraving"],
  },
  {
    id: "stamped-rings",
    title: "Stamped Custom Rings",
    tag: "CUSTOM RINGS",
    desc: "Create custom stamped metallic rings with dates, initials, secret messages, or coordinates.",
    image: "/novelty-templates/ring.png",
    mockupType: "ring",
    printableLabel: "RING STAMPING SURFACE",
    styles: ["Metal Finish", "Ring Size", "Band Width", "Outer Text", "Inner Text", "Font & Symbols"],
  },
  {
    id: "plush-bags",
    title: "Silly Sacks (Plush Bags)",
    tag: "PLUSH BAGS",
    desc: "Bring your imagination to life with custom character plush backpacks, drawstring sacks and pouches.",
    image: "/novelty-templates/plush-bag.png",
    mockupType: "bag",
    printableLabel: "CUSTOM FRONT PANEL",
    styles: ["Bag Style", "Dimensions", "Plush Color", "Character Parts", "Patch & Embroidery", "Straps & Hardware", "Accessories"],
  },
  {
    id: "license-plate",
    title: "License",
    tag: "LICENSE PLATE",
    desc: "Design and personalize your own custom novelty license plate with names, graphics, colors, and custom artwork.",
    image: "/novelty-templates/license-plate.png",
    mockupType: "plate",
    printableLabel: "LICENSE PLATE PRINTABLE AREA",
    styles: ["Templates", "Text", "Border & Frame", "Mounting"],
  },
];

const PRESET_COLORS = [
  "#ffffff", // White
  "#000000", // Black
  "#6b7280", // Gray
  "#ef4444", // Red
  "#f97316", // Orange
  "#eab308", // Yellow
  "#22c55e", // Green
  "#06b6d4", // Cyan
  "#0099FF", // Next Level Blue
  "#6366f1", // Indigo
  "#a855f7", // Purple
  "#ec4899", // Pink
];

// Preset Templates / Assets for Bottom Strip & Full Sketch Studio
const TEMPLATES_ASSETS = [
  { id: "blank", name: "Clear canvas", symbol: null, category: "Tools" },
  { id: "nextlvl", name: "NEXT LEVEL", text: "NEXT LEVEL", category: "Gaming" },
  { id: "controller", name: "Game controller", symbol: "🎮", category: "Gaming" },
  { id: "flame", name: "Flame", symbol: "🔥", category: "Effects" },
  { id: "star", name: "Star", symbol: "⭐", category: "Symbols" },
  { id: "nl-badge", name: "NL badge", text: "NXT LVL", category: "Gaming" },
  { id: "smiley", name: "Smiley", symbol: "😊", category: "Symbols" },
  { id: "heart", name: "Heart", symbol: "❤️", category: "Symbols" },
  { id: "trophy", name: "Trophy", symbol: "🏆", category: "Gaming" },
  { id: "zap", name: "Lightning", symbol: "⚡", category: "Effects" },
  { id: "crown", name: "Crown", symbol: "👑", category: "Symbols" },
  { id: "gg", name: "GG", text: "GG", category: "Gaming" },
  { id: "level-up", name: "Level up", text: "LEVEL UP", category: "Gaming" },
  { id: "rocket", name: "Rocket", symbol: "🚀", category: "Gaming" },
  { id: "bolt", name: "Energy bolt", symbol: "💥", category: "Effects" },
  { id: "diamond", name: "Diamond", symbol: "💎", category: "Symbols" },
  { id: "medal", name: "Medal", symbol: "🥇", category: "Gaming" },
  { id: "sparkle", name: "Sparkles", symbol: "✨", category: "Effects" },
  { id: "controller-2", name: "Arcade", symbol: "🕹️", category: "Gaming" },
  { id: "rainbow", name: "Rainbow", symbol: "🌈", category: "Effects" },
  { id: "mvp-badge", name: "MVP", text: "MVP", category: "Gaming" },
  { id: "vip-badge", name: "VIP", text: "VIP", category: "Gaming" },
  { id: "pro-gamer", name: "PRO GAMER", text: "PRO GAMER", category: "Gaming" },
  { id: "one-up", name: "1UP", text: "1UP", category: "Gaming" },
  { id: "target", name: "Target", symbol: "🎯", category: "Gaming" },
  { id: "headset", name: "Headset", symbol: "🎧", category: "Gaming" },
  { id: "robot", name: "Robot", symbol: "🤖", category: "Gaming" },
  { id: "invader", name: "Pixel Alien", symbol: "👾", category: "Gaming" },
  { id: "dice", name: "Lucky Dice", symbol: "🎲", category: "Gaming" },
  { id: "sport-bball", name: "Basketball", symbol: "🏀", category: "Sports & Racing" },
  { id: "sport-fball", name: "Football", symbol: "🏈", category: "Sports & Racing" },
  { id: "sport-soccer", name: "Soccer", symbol: "⚽", category: "Sports & Racing" },
  { id: "sport-baseball", name: "Baseball", symbol: "⚾", category: "Sports & Racing" },
  { id: "sport-racecar", name: "Race Car", symbol: "🏎️", category: "Sports & Racing" },
  { id: "sport-flag", name: "Checkered Flag", symbol: "🏁", category: "Sports & Racing" },
  { id: "sport-boxing", name: "Boxing Glove", symbol: "🥊", category: "Sports & Racing" },
  { id: "sport-skate", name: "Skateboard", symbol: "🛹", category: "Sports & Racing" },
  { id: "sport-bowling", name: "Bowling", symbol: "🎳", category: "Sports & Racing" },
  { id: "sport-goat", name: "GOAT", text: "GOAT", category: "Sports & Racing" },
  { id: "party-popper", name: "Party Popper", symbol: "🎉", category: "Party & Vibes" },
  { id: "party-cake", name: "Birthday Cake", symbol: "🎂", category: "Party & Vibes" },
  { id: "party-balloon", name: "Balloon", symbol: "🎈", category: "Party & Vibes" },
  { id: "party-disco", name: "Disco Ball", symbol: "🪩", category: "Party & Vibes" },
  { id: "party-music", name: "Music Note", symbol: "🎵", category: "Party & Vibes" },
  { id: "party-mic", name: "Microphone", symbol: "🎤", category: "Party & Vibes" },
  { id: "party-guitar", name: "Electric Guitar", symbol: "🎸", category: "Party & Vibes" },
  { id: "party-shades", name: "Cool Shades", symbol: "🕶️", category: "Party & Vibes" },
  { id: "party-face", name: "Party Face", symbol: "🥳", category: "Party & Vibes" },
  { id: "party-vip-pass", name: "VIP PASS", text: "VIP PASS", category: "Party & Vibes" },
  { id: "street-skull", name: "Skull", symbol: "💀", category: "Street & Cool" },
  { id: "street-alien", name: "Alien", symbol: "👽", category: "Street & Cool" },
  { id: "street-ghost", name: "Ghost", symbol: "👻", category: "Street & Cool" },
  { id: "street-dragon", name: "Dragon", symbol: "🐉", category: "Street & Cool" },
  { id: "street-eagle", name: "Eagle", symbol: "🦅", category: "Street & Cool" },
  { id: "street-lion", name: "Lion", symbol: "🦁", category: "Street & Cool" },
  { id: "street-wolf", name: "Wolf", symbol: "🐺", category: "Street & Cool" },
  { id: "street-shark", name: "Shark", symbol: "🦈", category: "Street & Cool" },
  { id: "street-butterfly", name: "Butterfly", symbol: "🦋", category: "Street & Cool" },
  { id: "street-palm", name: "Palm Tree", symbol: "🌴", category: "Street & Cool" },
  { id: "street-wave", name: "Ocean Wave", symbol: "🌊", category: "Street & Cool" },
  { id: "street-rock", name: "Rock On", symbol: "🤘", category: "Street & Cool" },
  { id: "street-peace", name: "Peace", symbol: "✌️", category: "Street & Cool" },
  { id: "street-100", name: "100 Percent", symbol: "💯", category: "Street & Cool" },
  { id: "fx-dizzy", name: "Shooting Star", symbol: "💫", category: "Effects" },
  { id: "fx-glowstar", name: "Glowing Star", symbol: "🌟", category: "Effects" },
  { id: "fx-snow", name: "Snowflake", symbol: "❄️", category: "Effects" },
  { id: "fx-sun", name: "Sun", symbol: "☀️", category: "Effects" },
  { id: "fx-moon", name: "Crescent Moon", symbol: "🌙", category: "Symbols" },
  { id: "sym-clover", name: "Lucky Clover", symbol: "🍀", category: "Symbols" },
  { id: "sym-infinity", name: "Infinity", symbol: "♾️", category: "Symbols" },
  { id: "sym-crystal", name: "Crystal Ball", symbol: "🔮", category: "Symbols" },
  { id: "premium-the-boys", name: "The Boys", image: "/novelty-premium-patches/the-boys.png", category: "Premium" },
  { id: "premium-rick", name: "Rick Character", image: "/novelty-premium-patches/rick-character.png", category: "Premium" },
  { id: "premium-flaming-skeleton", name: "Flaming Skeleton", image: "/novelty-premium-patches/flaming-skeleton.png", category: "Premium" },
  { id: "premium-lips-eyeball", name: "Lips & Eyeball", image: "/novelty-premium-patches/lips-eyeball.png", category: "Premium" },
  { id: "premium-game-over", name: "Game Over", image: "/novelty-premium-patches/game-over.png", category: "Premium" },
  { id: "premium-melting-eight-ball", name: "Melting 8 Ball", image: "/novelty-premium-patches/melting-eight-ball.png", category: "Premium" },
  { id: "premium-flaming-eight-ball", name: "Flaming 8 Ball", image: "/novelty-premium-patches/flaming-eight-ball.png", category: "Premium" },
  { id: "premium-flaming-dice", name: "Flaming Dice", image: "/novelty-premium-patches/flaming-dice.png", category: "Premium" },
  { id: "premium-smiley", name: "Smiley Face", image: "/novelty-premium-patches/smiley-face.png", category: "Premium" },
  { id: "premium-red-spider", name: "Red Spider", image: "/novelty-premium-patches/red-spider.png", category: "Premium" },
  { id: "premium-spider-mask", name: "Spider Mask", image: "/novelty-premium-patches/spider-mask.png", category: "Premium" },
  { id: "premium-star-shield", name: "Star Shield", image: "/novelty-premium-patches/star-shield.png", category: "Premium" },
  { id: "premium-i-want-to-leave", name: "I Want to Leave", image: "/novelty-premium-patches/i-want-to-leave.png", category: "Premium" },
  { id: "premium-out-of-luck", name: "Out of Luck", image: "/novelty-premium-patches/out-of-luck.png", category: "Premium" },
  { id: "premium-dont-follow-me-im-lost", name: "Don't Follow Me, I'm Lost", image: "/novelty-premium-patches/dont-follow-me-im-lost.png", category: "Premium" },
  { id: "premium-trust-no-one", name: "Trust No One", image: "/novelty-premium-patches/trust-no-one.png", category: "Premium" },
  { id: "premium-custom-patch", name: "Custom Patch", image: "/novelty-premium-patches/custom-patch.png", category: "Premium" },
  { id: "premium-all-in", name: "All In", image: "/novelty-premium-patches/all-in.png", category: "Premium" },
  { id: "premium-no-risk-no-story", name: "No Risk No Story", image: "/novelty-premium-patches/no-risk-no-story.png", category: "Premium" },
  { id: "premium-eight-ball-denim", name: "8 Ball Denim", image: "/novelty-premium-patches/eight-ball-denim.png", category: "Premium" },
  { id: "premium-eight-ball-black", name: "8 Ball Black", image: "/novelty-premium-patches/eight-ball-black.png", category: "Premium" },
  { id: "premium-iconic-by-mistake-blue", name: "Iconic by Mistake (Blue)", image: "/novelty-premium-patches/iconic-by-mistake-blue.png", category: "Premium" },
  { id: "premium-iconic-by-mistake-red", name: "Iconic by Mistake (Red)", image: "/novelty-premium-patches/iconic-by-mistake-red.png", category: "Premium" },
  { id: "premium-all-blues-no-clues", name: "All Blues, No Clues", image: "/novelty-premium-patches/all-blues-no-clues.png", category: "Premium" },
  { id: "premium-zombie", name: "Zombie", image: "/novelty-premium-patches/zombie.png", category: "Premium" },
  { id: "premium-monster", name: "Monster", image: "/novelty-premium-patches/monster.png", category: "Premium" },
  { id: "basketball-clippers", name: "LA Clippers", image: "/novelty-basketball-patches/clippers.png", category: "Basketball" },
  { id: "basketball-rockets", name: "Houston Rockets", image: "/novelty-basketball-patches/rockets.png", category: "Basketball" },
  { id: "basketball-dodgers", name: "Los Angeles Dodgers", image: "/novelty-basketball-patches/dodgers.png", category: "Basketball" },
  { id: "basketball-yankees", name: "New York Yankees", image: "/novelty-basketball-patches/yankees.png", category: "Basketball" },
  { id: "basketball-warriors", name: "Golden State Warriors", image: "/novelty-basketball-patches/warriors.png", category: "Basketball" },
  { id: "basketball-celtics", name: "Boston Celtics", image: "/novelty-basketball-patches/celtics.png", category: "Basketball" },
  { id: "basketball-lakers", name: "LA Lakers", image: "/novelty-basketball-patches/lakers.png", category: "Basketball" },
  { id: "basketball-bulls", name: "Chicago Bulls", image: "/novelty-basketball-patches/bulls.png", category: "Basketball" },
  { id: "basketball-heat", name: "Miami Heat", image: "/novelty-basketball-patches/heat.png", category: "Basketball" },
  { id: "letter-a", name: "Letter A", image: "/novelty-letter-patches/letter-a.png", category: "Letters" },
  { id: "letter-b", name: "Letter B", image: "/novelty-letter-patches/letter-b.png", category: "Letters" },
  { id: "letter-c", name: "Letter C", image: "/novelty-letter-patches/letter-c.png", category: "Letters" },
  { id: "letter-d", name: "Letter D", image: "/novelty-letter-patches/letter-d.png", category: "Letters" },
  { id: "letter-e", name: "Letter E", image: "/novelty-letter-patches/letter-e.png", category: "Letters" },
  { id: "letter-f", name: "Letter F", image: "/novelty-letter-patches/letter-f.png", category: "Letters" },
  { id: "letter-i", name: "Letter I", image: "/novelty-letter-patches/letter-i.png", category: "Letters" },
  { id: "letter-l", name: "Letter L", image: "/novelty-letter-patches/letter-l.png", category: "Letters" },
  { id: "letter-m", name: "Letter M", image: "/novelty-letter-patches/letter-m.png", category: "Letters" },
  { id: "letter-n", name: "Letter N", image: "/novelty-letter-patches/letter-n.png", category: "Letters" },
  { id: "letter-o", name: "Letter O", image: "/novelty-letter-patches/letter-o.png", category: "Letters" },
  { id: "letter-p", name: "Letter P", image: "/novelty-letter-patches/letter-p.png", category: "Letters" },
  { id: "letter-q", name: "Letter Q", image: "/novelty-letter-patches/letter-q.png", category: "Letters" },
  { id: "letter-r", name: "Letter R", image: "/novelty-letter-patches/letter-r.png", category: "Letters" },
  { id: "letter-s", name: "Letter S", image: "/novelty-letter-patches/letter-s.png", category: "Letters" },
  { id: "letter-t", name: "Letter T", image: "/novelty-letter-patches/letter-t.png", category: "Letters" },
  { id: "letter-t-z", name: "Letters T + Z", image: "/novelty-letter-patches/letter-t-z.png", category: "Letters" },
  { id: "letter-u", name: "Letter U", image: "/novelty-letter-patches/letter-u.png", category: "Letters" },
  { id: "letter-v", name: "Letter V", image: "/novelty-letter-patches/letter-v.png", category: "Letters" },
  { id: "letter-x", name: "Letter X", image: "/novelty-letter-patches/letter-x.png", category: "Letters" },
  { id: "letter-y", name: "Letter Y", image: "/novelty-letter-patches/letter-y.png", category: "Letters" },
  { id: "letter-z", name: "Letter Z", image: "/novelty-letter-patches/letter-z.png", category: "Letters" },
];

const isStickerAvailableForProduct = (asset, productId) =>
  !asset.productOnly || (Array.isArray(asset.productOnly) ? asset.productOnly.includes(productId) : asset.productOnly === productId);

const getDesignObjectBounds = (object, ctx) => {
  if (!object) return null;
  if (object.imgObj) {
    return { x: object.x, y: object.y, width: object.width, height: object.height };
  }
  if (object.type === "text") {
    ctx.save();
    ctx.font = `bold ${object.fontSize || 28}px "${object.fontFamily || "sans-serif"}", sans-serif`;
    const width = Math.max(40, ctx.measureText(object.text || "").width + 16);
    ctx.restore();
    const curveExtra = Math.abs(object.curveAngle || 0) >= 5 ? (object.fontSize || 28) * 0.65 : 0;
    return { x: object.x - width / 2, y: object.y - (object.fontSize || 28) / 2 - 6 - curveExtra / 2, width, height: (object.fontSize || 28) + 12 + curveExtra };
  }
  return { x: object.x - 30, y: object.y - 30, width: 60, height: 60 };
};

const pointInsideDesignObject = (point, object, bounds) => {
  const centerX = bounds.x + bounds.width / 2;
  const centerY = bounds.y + bounds.height / 2;
  const radians = -((object.rotation || 0) * Math.PI) / 180;
  const dx = point.x - centerX;
  const dy = point.y - centerY;
  const localX = dx * Math.cos(radians) - dy * Math.sin(radians) + centerX;
  const localY = dx * Math.sin(radians) + dy * Math.cos(radians) + centerY;
  return localX >= bounds.x && localX <= bounds.x + bounds.width && localY >= bounds.y && localY <= bounds.y + bounds.height;
};

const getCanvasPoint = (event, canvas) => {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / canvas.width, rect.height / canvas.height);
  const offsetX = (rect.width - canvas.width * scale) / 2;
  const offsetY = (rect.height - canvas.height * scale) / 2;
  return {
    x: (event.clientX - rect.left - offsetX) / scale,
    y: (event.clientY - rect.top - offsetY) / scale,
  };
};

const getOrderedDesignObjects = (images, layers) => [
  ...images.map((object, index) => ({ object, kind: "image", fallbackOrder: index })),
  ...layers.map((object, index) => ({ object, kind: "layer", fallbackOrder: images.length + index })),
]
  .sort((a, b) => (a.object.zIndex ?? a.fallbackOrder) - (b.object.zIndex ?? b.fallbackOrder))
  .map(({ object, kind }) => ({ ...object, objectKind: kind }));

const drawTexturedTriangle = (ctx, image, sourcePoints, targetPoints) => {
  const [s0, s1, s2] = sourcePoints;
  const [t0, t1, t2] = targetPoints;
  const sx1 = s1.x - s0.x; const sy1 = s1.y - s0.y;
  const sx2 = s2.x - s0.x; const sy2 = s2.y - s0.y;
  const determinant = sx1 * sy2 - sx2 * sy1;
  if (!determinant) return;
  const tx1 = t1.x - t0.x; const ty1 = t1.y - t0.y;
  const tx2 = t2.x - t0.x; const ty2 = t2.y - t0.y;
  const a = (tx1 * sy2 - tx2 * sy1) / determinant;
  const c = (tx2 * sx1 - tx1 * sx2) / determinant;
  const b = (ty1 * sy2 - ty2 * sy1) / determinant;
  const d = (ty2 * sx1 - ty1 * sx2) / determinant;
  const e = t0.x - a * s0.x - c * s0.y;
  const f = t0.y - b * s0.x - d * s0.y;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(t0.x, t0.y); ctx.lineTo(t1.x, t1.y); ctx.lineTo(t2.x, t2.y);
  ctx.closePath(); ctx.clip();
  ctx.transform(a, b, c, d, e, f);
  const sourceX = Math.min(s0.x, s1.x, s2.x);
  const sourceY = Math.min(s0.y, s1.y, s2.y);
  const sourceRight = Math.max(s0.x, s1.x, s2.x);
  const sourceBottom = Math.max(s0.y, s1.y, s2.y);
  ctx.drawImage(image, sourceX, sourceY, sourceRight - sourceX, sourceBottom - sourceY, sourceX, sourceY, sourceRight - sourceX, sourceBottom - sourceY);
  ctx.restore();
};

const drawWrappedArtwork = (ctx, image, x, y, width, height, warp) => {
  const columns = 10; const rows = 7;
  const map = (u, v) => ({
    x: x + u * width + warp * (v - 0.5) * width * 0.22,
    y: y + v * height + warp * Math.sin(Math.PI * u) * (0.5 - v) * height * 1.15,
  });
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const u0 = column / columns; const u1 = (column + 1) / columns;
      const v0 = row / rows; const v1 = (row + 1) / rows;
      const s00 = { x: u0 * image.width, y: v0 * image.height };
      const s10 = { x: u1 * image.width, y: v0 * image.height };
      const s01 = { x: u0 * image.width, y: v1 * image.height };
      const s11 = { x: u1 * image.width, y: v1 * image.height };
      const p00 = map(u0, v0); const p10 = map(u1, v0);
      const p01 = map(u0, v1); const p11 = map(u1, v1);
      drawTexturedTriangle(ctx, image, [s00, s10, s11], [p00, p10, p11]);
      drawTexturedTriangle(ctx, image, [s00, s11, s01], [p00, p11, p01]);
    }
  }
};

const getDefaultSurfaceTransform = (productId) => ({
  x: 0,
  y: 0,
  zoom: 1.8,
  rotation: 0,
  warp: ["trucker-hats", "hats-beanies"].includes(productId) ? 0.2 : ["custom-bracelets", "intention-bracelets", "stamped-rings"].includes(productId) ? 0.28 : 0.1,
});

const DEFAULT_DOLL_BODY_SIZE = { width: 18.9, height: 20.3 };
const HEAD_CUTOUT_EXCLUDED_PRODUCTS = new Set(["custom-bracelets", "intention-bracelets", "stamped-rings"]);

const HAT_COLOR_OPTIONS = CUSTOM_TRUCKER_HAT_CATALOG.colors.map(({ name, hex }) => ({ name, hex }));
const DEFAULT_HAT_COLORS = { panel: "White", mesh: "Black", brim: "Black", stitching: "White", strap: "Black" };
const HAT_PARTS = [
  { id: "panel", label: "Front panel" }, { id: "mesh", label: "Mesh" },
  { id: "brim", label: "Brim" }, { id: "stitching", label: "Stitching" },
  { id: "strap", label: "Snapback strap" },
];
// Supplier rules can replace these null values with color-name arrays per part
// and an array of permitted { panel, mesh, brim, stitching, strap } combinations.
const HAT_COLOR_AVAILABILITY = {
  byPart: Object.fromEntries(HAT_PARTS.map((part) => [part.id, CUSTOM_TRUCKER_HAT_CATALOG.colorAvailability.byPart?.[part.id] || null])),
  combinations: CUSTOM_TRUCKER_HAT_CATALOG.colorAvailability.combinations?.length ? CUSTOM_TRUCKER_HAT_CATALOG.colorAvailability.combinations : null,
};
const getAvailableHatColors = (partId, selected) => HAT_COLOR_OPTIONS.filter((option) => {
  const partColors = HAT_COLOR_AVAILABILITY.byPart[partId];
  if (partColors && !partColors.includes(option.name)) return false;
  const combinations = HAT_COLOR_AVAILABILITY.combinations;
  return !combinations || combinations.some((combination) =>
    HAT_PARTS.every((part) => combination[part.id] === (part.id === partId ? option.name : selected[part.id])));
});
// Exact 1024x682 seam-calibrated part masks for the transparent trucker hat templates.
// Outer edges are trimmed strictly to each PNG alpha silhouette via destination-in compositing.
const HAT_MASKS = {
  front: {
    panel: [
      "M 478 46 Q 370 43 295 82 Q 230 124 202 198 C 187 248 184 345 183 479 Q 512 446 841 479 C 840 345 837 248 822 198 Q 794 124 729 82 Q 654 43 546 46 Q 512 51 478 46 Z",
    ],
    brim: [
      "M 120 489 L 183 479 Q 512 446 841 479 L 904 490 L 904 682 L 120 682 Z",
    ],
    mesh: [
      "M 468 0 L 556 0 L 556 46 L 546 46 Q 512 51 478 46 L 468 46 Z",
      "M 120 0 L 478 0 L 478 46 Q 370 43 295 82 Q 230 124 202 198 C 187 248 184 345 183 479 L 120 489 Z",
      "M 546 0 L 904 0 L 904 490 L 841 479 C 840 345 837 248 822 198 Q 794 124 729 82 Q 654 43 546 46 Z",
    ],
    stitching: [
      "M 190 468 Q 512 436 834 468",
      "M 208 202 C 193 252 190 345 190 468",
      "M 816 202 C 831 252 834 345 834 468",
      "M 274 472 C 276 514 298 534 352 536 Q 512 518 672 536 C 726 534 748 514 750 472",
      "M 258 473 C 260 532 286 552 344 554 Q 512 536 680 554 C 738 552 764 532 766 473",
      "M 242 475 C 244 550 274 570 336 572 Q 512 554 688 572 C 750 570 780 550 782 475",
      "M 226 477 C 228 568 262 588 328 590 Q 512 572 696 590 C 762 588 796 568 798 477",
      "M 208 479 C 210 587 248 608 318 609 Q 512 590 706 609 C 776 608 814 587 816 479",
    ],
  },
  left: {
    panel: [
      "M 265 434 L 265 80 L 612 80 L 612 114 C 576 172 544 252 526 340 C 517 390 512 444 510 498 Q 388 471 265 434 Z",
    ],
    brim: [
      "M 0 434 L 265 434 Q 388 471 510 498 L 538 506 L 538 682 L 0 682 Z",
    ],
    mesh: [
      "M 612 0 L 1024 0 L 1024 440 L 933 440 L 929 485 Q 926 508 916 526 L 916 682 L 538 682 L 538 506 L 510 498 C 512 444 517 390 526 340 C 544 252 576 172 612 114 Z",
    ],
    strap: [
      "M 933 440 L 1024 440 L 1024 682 L 916 682 L 916 526 Q 926 508 929 485 Z",
    ],
    stitching: [
      "M 602 118 C 566 176 534 256 517 342 C 508 392 503 444 502 487",
      "M 281 428 Q 392 463 502 487",
      "M 210 463 C 228 504 268 507 325 495 L 392 475",
      "M 183 471 C 204 522 256 525 322 511 L 418 483",
      "M 156 479 C 180 540 244 544 318 527 L 444 491",
      "M 130 487 C 158 558 232 563 314 544 L 468 498",
      "M 104 496 C 136 577 220 583 312 562 L 494 506",
    ],
  },
  right: {
    panel: [
      "M 414 80 L 758 80 L 758 434 Q 638 471 515 499 C 512 444 508 390 499 340 C 482 252 450 172 414 114 Z",
    ],
    brim: [
      "M 488 510 L 515 499 Q 638 471 758 434 L 1024 434 L 1024 682 L 488 682 Z",
    ],
    mesh: [
      "M 0 0 L 414 0 L 414 114 C 450 172 482 252 499 340 C 508 390 512 444 515 499 L 488 510 L 488 682 L 86 682 L 86 528 Q 84 508 83 485 L 80 440 L 0 440 Z",
    ],
    strap: [
      "M 0 440 L 80 440 L 83 485 Q 84 508 86 528 L 86 682 L 0 682 Z",
    ],
    stitching: [
      "M 424 118 C 460 176 492 256 508 342 C 517 392 521 444 522 488",
      "M 744 428 Q 634 463 522 488",
      "M 818 463 C 800 504 760 507 703 495 L 636 475",
      "M 845 471 C 824 522 772 525 706 511 L 610 483",
      "M 872 479 C 848 540 784 544 710 527 L 584 491",
      "M 898 487 C 870 558 796 563 714 544 L 560 498",
      "M 924 496 C 892 577 808 583 716 562 L 534 506",
    ],
  },
  back: {
    mesh: [
      "M 0 0 L 1024 0 L 1024 682 L 693 682 L 693 515 L 320 515 L 320 682 L 0 682 Z",
    ],
    strap: [
      "M 320 515 L 693 515 L 693 682 L 320 682 Z",
    ],
    stitching: [
      "M 504 86 L 504 355",
      "M 520 86 L 520 355",
      "M 305 628 L 305 500 C 305 398 396 355 512 355 C 626 355 709 398 709 500 L 709 628",
    ],
  },
};
const HAT_PRINT_AREAS = {
  front: [0.18, 0.07, 0.64, 0.63],
  left: [0.26, 0.17, 0.34, 0.56],
  right: [0.40, 0.17, 0.34, 0.56],
  back: [0.19, 0.12, 0.62, 0.41],
};
const HAT_WRAP_CLIP_PATHS = {
  front: HAT_MASKS.front.panel[0],
  left: HAT_MASKS.left.panel[0],
  right: HAT_MASKS.right.panel[0],
  back: "M 0 0 L 1024 0 L 1024 410 L 705 410 C 660 368 590 355 512 355 C 434 355 364 368 319 410 L 0 410 Z",
};
const normalizeHatView = (view) => (view === "side" ? "right" : ["front", "left", "right", "back"].includes(view) ? view : "front");
const getHatViewPlacementCenter = (canvas, view, isChain = false) => {
  const w = canvas?.width || 640;
  const h = canvas?.height || 440;
  const normalized = normalizeHatView(view);
  const hatAspect = 1024 / 682;
  const drawW = hatAspect > w / h ? w * 0.82 : h * 0.82 * hatAspect;
  const drawH = drawW / hatAspect;
  const drawX = (w - drawW) / 2;
  const drawY = (h - drawH) / 2;
  if (isChain) {
    const chainNorm = normalized === "left" ? [0.39, 0.69] : normalized === "right" ? [0.61, 0.69] : [0.5, 0.68];
    return { x: drawX + drawW * chainNorm[0], y: drawY + drawH * chainNorm[1] };
  }
  const centerNorm = { front: [0.5, 0.39], left: [0.42, 0.43], right: [0.58, 0.43], back: [0.5, 0.33] }[normalized] || [0.5, 0.39];
  return { x: drawX + drawW * centerNorm[0], y: drawY + drawH * centerNorm[1] };
};
let hatCompositeBuffer = null;
const getHatCompositeBuffer = (width, height) => {
  if (!hatCompositeBuffer) hatCompositeBuffer = document.createElement("canvas");
  if (hatCompositeBuffer.width !== width || hatCompositeBuffer.height !== height) {
    hatCompositeBuffer.width = width;
    hatCompositeBuffer.height = height;
  }
  return hatCompositeBuffer;
};
const drawHatColors = (ctx, image, bounds, view, colors) => {
  const normalized = normalizeHatView(view);
  const masks = HAT_MASKS[normalized] || HAT_MASKS.front;
  const imgW = image.naturalWidth || image.width || 1024;
  const imgH = image.naturalHeight || image.height || 682;
  const off = getHatCompositeBuffer(imgW, imgH);
  const octx = off.getContext("2d");
  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, imgW, imgH);
  octx.drawImage(image, 0, 0, imgW, imgH);
  octx.scale(imgW / 1024, imgH / 682);
  ["mesh", "panel", "brim", "strap"].forEach((part) => {
    const color = HAT_COLOR_OPTIONS.find((option) => option.name === colors[part])?.hex;
    if (!color || !masks[part]) return;
    octx.globalCompositeOperation = "multiply";
    octx.globalAlpha = 0.92;
    octx.fillStyle = color;
    masks[part].forEach((path) => octx.fill(new Path2D(path)));
  });
  const stitchColor = HAT_COLOR_OPTIONS.find((option) => option.name === colors.stitching)?.hex || "#f5f5f2";
  if (masks.stitching?.length) {
    octx.globalCompositeOperation = "source-over";
    octx.globalAlpha = 0.85;
    octx.strokeStyle = stitchColor;
    octx.lineWidth = 2.2;
    octx.setLineDash([7, 5]);
    masks.stitching.forEach((path) => octx.stroke(new Path2D(path)));
    octx.setLineDash([]);
  }
  octx.setTransform(1, 0, 0, 1, 0, 0);
  octx.globalCompositeOperation = "destination-in";
  octx.globalAlpha = 1;
  octx.drawImage(image, 0, 0, imgW, imgH);
  octx.restore();
  ctx.drawImage(off, bounds.x, bounds.y, bounds.width, bounds.height);
};

const DEFAULT_BEANIE_COLORS = { body: "White", cuff: "White" };
const BEANIE_PARTS = [{ id: "body", label: "Beanie body" }, { id: "cuff", label: "Folded cuff" }];
// The current beanie image has no pom-pom. Add its mask and color option when a
// pom-pom product template is available.
const BEANIE_COLOR_AVAILABILITY = {
  byPart: { body: null, cuff: null },
  combinations: null,
};
const getAvailableBeanieColors = (partId, selected) => HAT_COLOR_OPTIONS.filter((option) => {
  const partColors = BEANIE_COLOR_AVAILABILITY.byPart[partId];
  if (partColors && !partColors.includes(option.name)) return false;
  const combinations = BEANIE_COLOR_AVAILABILITY.combinations;
  return !combinations || combinations.some((combination) =>
    BEANIE_PARTS.every((part) => combination[part.id] === (part.id === partId ? option.name : selected[part.id])));
});
const BEANIE_VIEW_IMAGES = {
  front: "/novelty-templates/beanie-front.png",
  right: "/novelty-templates/beanie-right.png",
  back: "/novelty-templates/beanie-back.png",
  left: "/novelty-templates/beanie-left.png",
};
// Exact 1024x935 body/cuff split along the folded cuff crease (y = 573).
// Outer knit edges are strictly trimmed to each PNG alpha silhouette via destination-in compositing.
const BEANIE_MASKS = {
  body: "M 0 0 L 1024 0 L 1024 573 L 0 573 Z",
  cuff: "M 0 573 L 1024 573 L 1024 935 L 0 935 Z",
};
const getBeanieViewPlacementCenter = (canvas) => {
  const w = canvas?.width || 640;
  const h = canvas?.height || 440;
  const beanieAspect = 1024 / 935;
  const drawW = beanieAspect > w / h ? w * 0.82 : h * 0.82 * beanieAspect;
  const drawH = drawW / beanieAspect;
  const drawX = (w - drawW) / 2;
  const drawY = (h - drawH) / 2;
  return { x: drawX + drawW * 0.5, y: drawY + drawH * 0.774 };
};
const drawBeanieColors = (ctx, image, bounds, colors) => {
  const imgW = image.naturalWidth || image.width || 1024;
  const imgH = image.naturalHeight || image.height || 935;
  const off = getHatCompositeBuffer(imgW, imgH);
  const octx = off.getContext("2d");
  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, imgW, imgH);
  octx.drawImage(image, 0, 0, imgW, imgH);
  octx.scale(imgW / 1024, imgH / 935);
  octx.globalCompositeOperation = "multiply";
  octx.globalAlpha = 0.92;
  BEANIE_PARTS.forEach((part) => {
    const color = HAT_COLOR_OPTIONS.find((option) => option.name === colors[part.id])?.hex || "#f5f5f2";
    if (!BEANIE_MASKS[part.id]) return;
    octx.fillStyle = color;
    octx.fill(new Path2D(BEANIE_MASKS[part.id]));
  });
  octx.setTransform(1, 0, 0, 1, 0, 0);
  octx.globalCompositeOperation = "destination-in";
  octx.globalAlpha = 1;
  octx.drawImage(image, 0, 0, imgW, imgH);
  octx.restore();
  ctx.drawImage(off, bounds.x, bounds.y, bounds.width, bounds.height);
};

const SOCK_PARTS = ["body", "cuff", "heel", "toe"];
const SOCK_STYLES = ["Crew", "Mid-calf", "Ankle"];
const DEFAULT_SOCK_COLORS = { body: "White", cuff: "White", heel: "White", toe: "White" };
const DEFAULT_SOCK_PATTERN = { enabled: false, source: null, size: 72, spacing: 20, rotation: 0, brickOffset: true };

let cachedDefaultSockTileImg = null;
const getDefaultSockStarTileImg = () => {
  if (cachedDefaultSockTileImg) return cachedDefaultSockTileImg;
  const c = document.createElement("canvas");
  c.width = 160;
  c.height = 160;
  const ctx = c.getContext("2d");
  ctx.translate(80, 80);
  ctx.fillStyle = "#0099FF";
  ctx.strokeStyle = "#041224";
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const inner = outer + Math.PI / 5;
    ctx[i === 0 ? "moveTo" : "lineTo"](Math.cos(outer) * 62, Math.sin(outer) * 62);
    ctx.lineTo(Math.cos(inner) * 28, Math.sin(inner) * 28);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  const img = new Image();
  img.src = c.toDataURL("image/png");
  cachedDefaultSockTileImg = img;
  return img;
};

// Carbon-copy 8.5" x 14" Legal Sublimation Pattern Sheet Renderer (matches nextleveltattoos.org /socks)
const drawSockLegalPatternSheet = (ctx, w, h, colors, patterns, sheetConfig) => {
  const sheetAspect = 8.5 / 14;
  const drawH = h * 0.9;
  const drawW = Math.min(w * 0.86, drawH * sheetAspect);
  const sx = (w - drawW) / 2;
  const sy = (h - drawH) / 2;

  ctx.save();
  if (sheetConfig?.mirrorMode) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }

  // Legal 8.5x14 white sublimation sheet
  ctx.fillStyle = HAT_COLOR_OPTIONS.find((o) => o.name === colors.left.body)?.hex || "#ffffff";
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 18;
  ctx.fillRect(sx, sy, drawW, drawH);
  ctx.shadowColor = "transparent";

  // Left & Right Sock Halves on 8.5" x 14" Legal Sheet
  const halfW = drawW / 2;
  ["left", "right"].forEach((side, idx) => {
    const actualSide = sheetConfig?.flipMirrorSide ? (side === "left" ? "right" : "left") : side;
    const zoneX = sx + idx * halfW;
    ctx.save();
    ctx.beginPath();
    ctx.rect(zoneX, sy, halfW, drawH);
    ctx.clip();

    ctx.fillStyle = HAT_COLOR_OPTIONS.find((o) => o.name === colors[actualSide].body)?.hex || "#ffffff";
    ctx.fillRect(zoneX, sy, halfW, drawH);

    // Cuff top band
    const cuffHex = HAT_COLOR_OPTIONS.find((o) => o.name === colors[actualSide].cuff)?.hex;
    if (cuffHex && colors[actualSide].cuff !== colors[actualSide].body) {
      ctx.fillStyle = cuffHex;
      ctx.fillRect(zoneX, sy, halfW, drawH * 0.11);
    }

    const pat = patterns[actualSide];
    if (pat?.enabled && pat.source?.imgObj) {
      const src = pat.source.imgObj;
      const scaleRatio = drawW / 420;
      const tileW = Math.max(16, pat.size * scaleRatio);
      const tileH = tileW * ((src.naturalHeight || src.height || 1) / (src.naturalWidth || src.width || 1));
      const stepX = tileW + pat.spacing * scaleRatio;
      const stepY = tileH + pat.spacing * scaleRatio;
      let rowIdx = 0;
      for (let py = sy - tileH; py < sy + drawH + tileH; py += Math.max(12, stepY)) {
        const stagger = pat.brickOffset !== false && rowIdx % 2 === 1 ? stepX / 2 : 0;
        for (let px = zoneX - tileW; px < zoneX + halfW + tileW; px += Math.max(12, stepX)) {
          ctx.save();
          ctx.translate(px + stagger + tileW / 2, py + tileH / 2);
          if (sheetConfig?.flipMirrorSide && idx === 1) ctx.scale(-1, 1);
          ctx.rotate(((pat.rotation || 0) * Math.PI) / 180);
          ctx.drawImage(src, -tileW / 2, -tileH / 2, tileW, tileH);
          ctx.restore();
        }
        rowIdx++;
      }
    }
    ctx.restore();
  });

  // Centerline & Legal 8.5" x 14" Ruler Guides
  ctx.strokeStyle = "rgba(15,23,42,0.45)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(sx, sy, drawW, drawH);
  ctx.setLineDash([6, 4]);
  ctx.strokeStyle = "rgba(0,153,255,0.75)";
  ctx.beginPath();
  ctx.moveTo(sx + halfW, sy);
  ctx.lineTo(sx + halfW, sy + drawH);
  ctx.stroke();
  ctx.setLineDash([]);

  // Top & Side Inch Ruler Ticks (8.5" W x 14" H)
  ctx.fillStyle = "#63baff";
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "center";
  ctx.fillText('8.5" × 14" LEGAL SUBLIMATION SHEET' + (sheetConfig?.mirrorMode ? " · MIRRORED" : ""), sx + halfW, sy - 7);
  for (let inch = 0; inch <= 14; inch += 2) {
    const ty = sy + (inch / 14) * drawH;
    ctx.fillStyle = "rgba(148,163,184,0.85)";
    ctx.fillRect(sx - 6, ty, 6, 1);
    ctx.textAlign = "right";
    ctx.fillText(inch + '"', sx - 8, ty + 3);
  }
  ctx.restore();
  return { x: sx, y: sy, width: drawW, height: drawH };
};
const SOCK_COLOR_AVAILABILITY = { byPart: { body: null, cuff: null, heel: null, toe: null } };
const SOCK_VIEW_IMAGES = {
  front: "/novelty-templates/sock-front.png",
  right: "/novelty-templates/sock-right.png",
  back: "/novelty-templates/sock-back.png",
  left: "/novelty-templates/sock-left.png",
};
// Exact per-view seam masks for the 4 transparent sock pair templates.
// Outer edges are trimmed strictly to each PNG alpha silhouette via destination-in compositing.
const SOCK_VIEW_MASKS = {
  front: {
    width: 1024, height: 1024, cuffBottomY: 152, midShift: 150, ankleShift: 360,
    sockCenters: [324, 700], midScale: 0.89, ankleScale: 0.76,
    printArea: [0.16, 0.06, 0.68, 0.88],
    left: {
      half: [0, 0, 512, 1024],
      body: "M 0 0 L 512 0 L 512 1024 L 0 1024 Z",
      cuff: "M 0 0 L 512 0 L 512 135 L 443 137 Q 324 162 205 137 L 0 135 Z",
      heel: null,
      toe: "M 170 916 Q 324 830 478 916 L 478 1024 L 170 1024 Z",
    },
    right: {
      half: [512, 0, 512, 1024],
      body: "M 512 0 L 1024 0 L 1024 1024 L 512 1024 Z",
      cuff: "M 512 0 L 1024 0 L 1024 135 L 819 137 Q 700 162 581 137 L 512 135 Z",
      heel: null,
      toe: "M 546 916 Q 700 830 854 916 L 854 1024 L 546 1024 Z",
    },
  },
  left: {
    width: 1024, height: 682, cuffBottomY: 118, midShift: 95, ankleShift: 225,
    sockCenters: [376, 846], midScale: 0.88, ankleScale: 0.74,
    printArea: [0.06, 0.06, 0.88, 0.88],
    left: {
      half: [0, 0, 508, 682],
      body: "M 0 0 L 508 0 L 508 682 L 0 682 Z",
      cuff: "M 0 0 L 508 0 L 508 106 L 476 108 Q 376 128 275 108 L 0 106 Z",
      heel: "M 476 492 C 424 504 394 522 394 544 C 394 574 405 598 416 624 L 508 624 L 508 492 Z",
      toe: "M 0 540 L 100 571 Q 124 602 134 650 L 0 650 Z",
    },
    right: {
      half: [508, 0, 516, 682],
      body: "M 508 0 L 1024 0 L 1024 682 L 508 682 Z",
      cuff: "M 508 0 L 1024 0 L 1024 106 L 946 108 Q 846 128 745 108 L 508 106 Z",
      heel: "M 946 492 C 894 504 864 522 864 544 C 864 574 875 598 886 624 L 1024 624 L 1024 492 Z",
      toe: "M 508 540 L 570 571 Q 594 602 604 650 L 508 650 Z",
    },
  },
  right: {
    width: 1024, height: 682, cuffBottomY: 118, midShift: 95, ankleShift: 225,
    sockCenters: [176, 638], midScale: 0.88, ankleScale: 0.74,
    printArea: [0.06, 0.06, 0.88, 0.88],
    left: {
      half: [0, 0, 505, 682],
      body: "M 0 0 L 505 0 L 505 682 L 0 682 Z",
      cuff: "M 0 0 L 505 0 L 505 106 L 276 108 Q 176 128 76 108 L 0 106 Z",
      heel: "M 0 492 L 72 492 C 124 504 154 522 154 544 C 154 574 143 598 132 624 L 0 624 Z",
      toe: "M 505 540 L 449 571 Q 425 602 415 650 L 505 650 Z",
    },
    right: {
      half: [505, 0, 519, 682],
      body: "M 505 0 L 1024 0 L 1024 682 L 505 682 Z",
      cuff: "M 505 0 L 1024 0 L 1024 106 L 738 108 Q 638 128 538 108 L 505 106 Z",
      heel: "M 505 492 L 534 492 C 586 504 616 522 616 544 C 616 574 605 598 594 624 L 505 624 Z",
      toe: "M 1024 540 L 911 571 Q 887 602 877 650 L 1024 650 Z",
    },
  },
  back: {
    width: 1024, height: 682, cuffBottomY: 118, midShift: 95, ankleShift: 225,
    sockCenters: [352, 668], midScale: 0.89, ankleScale: 0.76,
    printArea: [0.22, 0.06, 0.56, 0.88],
    left: {
      half: [0, 0, 512, 682],
      body: "M 0 0 L 512 0 L 512 682 L 0 682 Z",
      cuff: "M 0 0 L 512 0 L 512 106 L 454 108 Q 352 128 250 108 L 0 106 Z",
      heel: "M 240 580 Q 352 512 464 580 L 464 682 L 240 682 Z",
      toe: null,
    },
    right: {
      half: [512, 0, 512, 682],
      body: "M 512 0 L 1024 0 L 1024 682 L 512 682 Z",
      cuff: "M 512 0 L 1024 0 L 1024 106 L 770 108 Q 668 128 566 108 L 512 106 Z",
      heel: "M 556 580 Q 668 512 780 580 L 780 682 L 556 682 Z",
      toe: null,
    },
  },
};
const getSockCuffShift = (style, view = "front") => {
  const vm = SOCK_VIEW_MASKS[normalizeHatView(view)] || SOCK_VIEW_MASKS.front;
  return style === "Ankle" ? vm.ankleShift : style === "Mid-calf" ? vm.midShift : 0;
};
const getSockViewPlacementCenter = (canvas, view = "front", style = "Crew") => {
  const w = canvas?.width || 640;
  const h = canvas?.height || 440;
  const normalized = normalizeHatView(view);
  const vm = SOCK_VIEW_MASKS[normalized] || SOCK_VIEW_MASKS.front;
  const sockAspect = vm.width / vm.height;
  const drawW = sockAspect > w / h ? w * 0.82 : h * 0.82 * sockAspect;
  const drawH = drawW / sockAspect;
  const drawX = (w - drawW) / 2;
  const drawY = (h - drawH) / 2;
  const yNorm = style === "Ankle" ? 0.68 : style === "Mid-calf" ? 0.56 : 0.45;
  return { x: drawX + drawW * (vm.sockCenters[0] / vm.width), y: drawY + drawH * yNorm };
};
const SOCK_PAIR_CACHE = new WeakMap();
const createSockPairImage = (image, style, view = "front") => {
  if (!image || style === "Crew") return image;
  const normalized = normalizeHatView(view);
  const cacheKey = `${normalized}:${style}`;
  let byStyle = SOCK_PAIR_CACHE.get(image);
  if (byStyle?.has(cacheKey)) return byStyle.get(cacheKey);
  const vm = SOCK_VIEW_MASKS[normalized] || SOCK_VIEW_MASKS.front;
  const shift = getSockCuffShift(style, normalized);
  const scaleX = style === "Ankle" ? vm.ankleScale : vm.midScale;
  const canvas = document.createElement("canvas");
  canvas.width = vm.width;
  canvas.height = vm.height;
  const ctx = canvas.getContext("2d");
  const cutY = vm.cuffBottomY + shift;
  ctx.drawImage(image, 0, cutY, vm.width, vm.height - cutY, 0, cutY, vm.width, vm.height - cutY);
  ["left", "right"].forEach((side, index) => {
    const [hx, , hw] = vm[side].half;
    const cx = vm.sockCenters[index];
    ctx.save();
    ctx.translate(cx, shift);
    ctx.scale(scaleX, 1);
    ctx.translate(-cx, 0);
    ctx.beginPath();
    ctx.rect(hx, 0, hw, vm.cuffBottomY + 4);
    ctx.clip();
    ctx.drawImage(image, 0, 0, vm.width, vm.height);
    ctx.restore();
  });
  if (!byStyle) {
    byStyle = new Map();
    SOCK_PAIR_CACHE.set(image, byStyle);
  }
  byStyle.set(cacheKey, canvas);
  return canvas;
};
const drawSockCustomization = (ctx, image, bounds, view, colors, patterns, style) => {
  const normalized = normalizeHatView(view);
  const vm = SOCK_VIEW_MASKS[normalized] || SOCK_VIEW_MASKS.front;
  const imgW = image.naturalWidth || image.width || vm.width;
  const imgH = image.naturalHeight || image.height || vm.height;
  const shift = getSockCuffShift(style, normalized);
  const off = getHatCompositeBuffer(imgW, imgH);
  const octx = off.getContext("2d");
  octx.save();
  octx.globalCompositeOperation = "source-over";
  octx.globalAlpha = 1;
  octx.clearRect(0, 0, imgW, imgH);
  octx.drawImage(image, 0, 0, imgW, imgH);
  octx.scale(imgW / vm.width, imgH / vm.height);

  ["left", "right"].forEach((side) => {
    const masks = vm[side];
    const basePath = new Path2D(masks.body);
    octx.save();
    octx.globalCompositeOperation = "multiply";
    octx.globalAlpha = 0.92;
    octx.fillStyle = HAT_COLOR_OPTIONS.find((option) => option.name === colors[side].body)?.hex || "#f5f5f2";
    octx.fill(basePath);
    octx.restore();

    const pattern = patterns[side];
    if (pattern.enabled && pattern.source?.imgObj) {
      const [hx, hy, hw, hh] = masks.half;
      octx.save();
      octx.clip(basePath);
      octx.globalCompositeOperation = "multiply";
      octx.globalAlpha = 0.88;
      const source = pattern.source.imgObj;
      const scaleFactor = vm.height / 682;
      const tileWidth = Math.max(12, pattern.size * scaleFactor);
      const tileHeight = tileWidth * ((source.naturalHeight || source.height || 1) / (source.naturalWidth || source.width || 1));
      const stepX = Math.max(12, tileWidth + pattern.spacing * scaleFactor);
      const stepY = Math.max(12, tileHeight + pattern.spacing * scaleFactor);
      const tile = document.createElement("canvas");
      tile.width = Math.max(1, Math.round(tileWidth));
      tile.height = Math.max(1, Math.round(tileHeight));
      tile.getContext("2d").drawImage(source, 0, 0, tile.width, tile.height);
      let rowIdx = 0;
      for (let y = hy - tileHeight; y < hy + hh + tileHeight; y += stepY) {
        const stagger = pattern.brickOffset !== false && rowIdx % 2 === 1 ? stepX / 2 : 0;
        for (let x = hx - tileWidth; x < hx + hw + tileWidth; x += stepX) {
          octx.save();
          octx.translate(x + stagger + tileWidth / 2, y + tileHeight / 2);
          octx.rotate(((pattern.rotation || 0) * Math.PI) / 180);
          octx.drawImage(tile, -tileWidth / 2, -tileHeight / 2, tileWidth, tileHeight);
          octx.restore();
        }
        rowIdx++;
      }
      octx.restore();
    }

    ["cuff", "heel", "toe"].forEach((part) => {
      if (!masks[part]) return;
      const path = new Path2D(masks[part]);
      octx.save();
      if (part === "cuff" && shift) octx.translate(0, shift);
      octx.clip(path);
      octx.globalCompositeOperation = "source-over";
      octx.globalAlpha = 1;
      octx.drawImage(image, 0, part === "cuff" ? -shift : 0, vm.width, vm.height);
      octx.globalCompositeOperation = "multiply";
      octx.globalAlpha = 0.92;
      octx.fillStyle = HAT_COLOR_OPTIONS.find((option) => option.name === colors[side][part])?.hex || "#f5f5f2";
      octx.fill(path);
      octx.restore();
    });
  });

  octx.setTransform(1, 0, 0, 1, 0, 0);
  octx.globalCompositeOperation = "destination-in";
  octx.globalAlpha = 1;
  octx.drawImage(image, 0, 0, imgW, imgH);
  octx.restore();
  ctx.drawImage(off, bounds.x, bounds.y, bounds.width, bounds.height);
};

const BuildNovelty = ({ guided = false, demo = false, product, back, reset }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Selected novelty product state
  const selectedIdFromUrl = product || searchParams.get("product");
  const [selectedProductId, setSelectedProductId] = useState(
    selectedIdFromUrl || "trucker-hats"
  );
  const [advancedProductPreview, setAdvancedProductPreview] = useState(false);
  const [surfaceTransform, setSurfaceTransform] = useState(() => getDefaultSurfaceTransform(selectedIdFromUrl || "trucker-hats"));
  const [dollBodySize, setDollBodySize] = useState(DEFAULT_DOLL_BODY_SIZE);
  const [pillowDollDesign, setPillowDollDesign] = useState(createDefaultPillowDoll);
  const [sockSheetConfig, setSockSheetConfig] = useState({ sheetMode: false, mirrorMode: false, flipMirrorSide: false });
  const [headCutoutPreset, setHeadCutoutPreset] = useState("large-doll");

  // Kiosk & Carbon-Copy Printing System States (matching nextleveltattoos.org)
  const phoneUploadSession = searchParams.get("pu") || searchParams.get("phoneUpload") || "";
  const isPhonePrintMode = searchParams.get("phonePrint") === "1";
  const [guestQrUnlocked, setGuestQrUnlocked] = useState(false);
  const isGuestQrMode = searchParams.get("guest") === "1" && !guestQrUnlocked;
  const [sectionLocked, setSectionLocked] = useState(() => localStorage.getItem("nxtlvl-section-lock") === "1");
  const effectiveSectionLocked = sectionLocked || isGuestQrMode;
  const [kioskLimitMode, setKioskLimitMode] = useState(() => localStorage.getItem("nxtlvl-kiosk-limit-mode") || "unlimited"); // "unlimited" | "limited"
  const [showPostEditorModal, setShowPostEditorModal] = useState(false);
  const [editingQueuedJob, setEditingQueuedJob] = useState(null);
  const [showPrintSheetModal, setShowPrintSheetModal] = useState(false);
  const [printSheetInitUrl, setPrintSheetInitUrl] = useState("");
  const [printSheetBatchItems, setPrintSheetBatchItems] = useState(null);
  const [showPrintStationModal, setShowPrintStationModal] = useState(false);
  const [showStudioLibraryModal, setShowStudioLibraryModal] = useState(false);
  const [studioLibraryTab, setStudioLibraryTab] = useState("gallery");
  const [showPhoneBridgeModal, setShowPhoneBridgeModal] = useState(false);
  const [kioskPinPrompt, setKioskPinPrompt] = useState({ open: false, mode: "unlock", onApproved: null });
  const [showQRModal, setShowQRModal] = useState(false);
  const [queuedTicketJob, setQueuedTicketJob] = useState(() => guided ? lastTicket(demo) : null);
  const [showGuestTicketModal, setShowGuestTicketModal] = useState(false);
  const [isSendingToPrinter, setIsSendingToPrinter] = useState(false);
  const [waitingQueueCount, setWaitingQueueCount] = useState(() => loadLocalPrintQueue().filter((j) => j.status !== "printed").length);
  const [designTitle, setDesignTitle] = useState("");

  const openStudioLibrary = (tab = "gallery") => {
    setStudioLibraryTab(tab);
    setShowStudioLibraryModal(true);
  };

  const requestOperatorPin = (mode, onApproved) => {
    setKioskPinPrompt({ open: true, mode, onApproved });
  };
  const [hatColors, setHatColors] = useState(DEFAULT_HAT_COLORS);
  const [hatBuilderStep, setHatBuilderStep] = useState("hat");
  const [hatModelId, setHatModelId] = useState(CUSTOM_TRUCKER_HAT_CATALOG.models[0]?.id || "");
  const [hatCatalogFilter, setHatCatalogFilter] = useState("all");
  const [hatCatalogSearch, setHatCatalogSearch] = useState("");
  const [beanieColors, setBeanieColors] = useState(DEFAULT_BEANIE_COLORS);
  const [sockColors, setSockColors] = useState({ left: { ...DEFAULT_SOCK_COLORS }, right: { ...DEFAULT_SOCK_COLORS } });
  const [sockPatterns, setSockPatterns] = useState({ left: { ...DEFAULT_SOCK_PATTERN }, right: { ...DEFAULT_SOCK_PATTERN } });
  const [sockTarget, setSockTarget] = useState("both");
  const [sockStyle, setSockStyle] = useState("Crew");
  const [braceletDesign, setBraceletDesign] = useState(createDefaultBracelet);
  const [sequinDesign, setSequinDesign] = useState(createDefaultSequinPillow);
  const [intentionDesign, setIntentionDesign] = useState(createDefaultIntentionBracelet);
  const [keychainDesign, setKeychainDesign] = useState(createDefaultKeychain);
  const [ringDesign, setRingDesign] = useState(createDefaultRing);
  const [plushBagDesign, setPlushBagDesign] = useState(createDefaultPlushBag);
  const [plateDesign, setPlateDesign] = useState(createDefaultPlate);
  const [activePlateTextKey, setActivePlateTextKey] = useState(null);
  const [hoveredPlateTextKey, setHoveredPlateTextKey] = useState(null);
  const plateTextDragRef = useRef(null);
  const plateInlineInputRef = useRef(null);
  const [plushArtImage, setPlushArtImage] = useState(null);
  const uploadPlushArt = (file) => { if(!file||!file.type.startsWith("image/"))return;const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>setPlushArtImage(img);img.src=reader.result;setPlushBagDesign(c=>({...c,customArt:reader.result,customArtName:file.name}));};reader.readAsDataURL(file); };
  const [keychainPhotoImages, setKeychainPhotoImages] = useState({ front: null, back: null });
  const frontKeychainPhoto = keychainDesign.front.photo;
  const backKeychainPhoto = keychainDesign.back.photo;
  useEffect(() => {
    let cancelled = false;
    const sources = { front: frontKeychainPhoto, back: backKeychainPhoto };
    ["front", "back"].forEach((side) => {
      const source = sources[side];
      if (!source) { setKeychainPhotoImages((current) => current[side] ? { ...current, [side]: null } : current); return; }
      const image = new Image();
      image.onload = () => { if (!cancelled) setKeychainPhotoImages((current) => ({ ...current, [side]: image })); };
      image.src = source;
    });
    return () => { cancelled = true; };
  }, [frontKeychainPhoto, backKeychainPhoto]);
  const handleKeychainPhoto = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const side = keychainDesign.activeSide.toLowerCase();
    const reader = new FileReader();
    reader.onload = () => setKeychainDesign((current) => ({ ...current, [side]: { ...current[side], photo: reader.result, photoName: file.name } }));
    reader.readAsDataURL(file);
  };
  const [selectedBeadIndex, setSelectedBeadIndex] = useState(0);
  const [applyAllBeads, setApplyAllBeads] = useState(false);
  const sequinSwipeRef = useRef(null);
  const sequinTextDragRef = useRef(null);
  const [sequinTextPlacementMode, setSequinTextPlacementMode] = useState(false);
  const surfaceDragRef = useRef(null);

  const selectedProduct =
    NOVELTY_PRODUCTS.find((p) => p.id === selectedProductId) ||
    NOVELTY_PRODUCTS[0];
  const showHeadCutout = !HEAD_CUTOUT_EXCLUDED_PRODUCTS.has(selectedProductId);

  // Product view mode shared by the novelty customizers.
  const [activeView, setActiveView] = useState("front");

  // Full Sketch Mode Toggle & Mobile Responsive UI States
  const [isFullSketchMode, setIsFullSketchMode] = useState(false);
  const [showMobileStudioTools, setShowMobileStudioTools] = useState(false);
  const [fullSketchMobileTab, setFullSketchMobileTab] = useState("options");

  // Active style pills
  const [activePills, setActivePills] = useState([]);
  const [activeStyleTab, setActiveStyleTab] = useState(NOVELTY_PRODUCTS[0].styles[0]);
  const [isStickerPanelOpen, setIsStickerPanelOpen] = useState(false);
  const [stickerSearch, setStickerSearch] = useState("");
  const [stickerCategory, setStickerCategory] = useState("All");
  useEffect(() => {
    if (!isStickerPanelOpen) return undefined;
    const closeOnEscape = (event) => event.key === "Escape" && setIsStickerPanelOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isStickerPanelOpen]);

  // Active Tool: "select", "brush", "eraser", "text", "shape", "sticker"
  const [tool, setTool] = useState("select");
  const [brushColor, setBrushColor] = useState("#0099FF");
  const [brushSize, setBrushSize] = useState(6);
  const [isDrawing, setIsDrawing] = useState(false);

  // RGB Spectrum Color Picker Popover States
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showFullColorPicker, setShowFullColorPicker] = useState(false);

  // Active Canvas Layers
  const [layers, setLayers] = useState([]);
  const [selectedLayerId, setSelectedLayerId] = useState(null);
  const dragRef = useRef(null);

  // Helper to apply color to both brush AND currently selected text layer!
  const handleSelectStudioColor = useCallback((hex) => {
    setBrushColor(hex);
    if (selectedLayerId) {
      setLayers((current) =>
        current.map((layer) =>
          layer.id === selectedLayerId && layer.type === "text"
            ? { ...layer, color: hex }
            : layer
        )
      );
    }
  }, [selectedLayerId]);

  // Image Upload Layers
  const [uploadedImages, setUploadedImages] = useState([]);
  const [bgImage, setBgImage] = useState(null);

  // Loaded Product Template Image Object
  const [productTemplateImg, setProductTemplateImg] = useState(null);

  // History stack for Undo/Redo
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const saveCanvasStateRef = useRef(null);
  const skipNextHistoryCaptureRef = useRef(false);
  const historyCaptureTimerRef = useRef(null);

  // Canvas Refs (Compact Canvas & Full Sketch Canvas)
  const compactCanvasRef = useRef(null);
  const fullCanvasRef = useRef(null);
  const drawingLayerCanvasRef = useRef(null);

  // Description and Modal State
  const [description, setDescription] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSavingDesign, setIsSavingDesign] = useState(false);
  const [designError, setDesignError] = useState("");
  const [savedDesign, setSavedDesign] = useState(null);

  // Load all 41 studio display & engraving Google Fonts
  useStudioGoogleFonts();

  // Phase 1 Studio Modal States
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [showEdgeSmootherModal, setShowEdgeSmootherModal] = useState(false);
  const [showPrecisionEraserModal, setShowPrecisionEraserModal] = useState(false);
  const [showHeadCutoutModal, setShowHeadCutoutModal] = useState(false);
  const [showImageFusionModal, setShowImageFusionModal] = useState(false);
  const [showRichTextModal, setShowRichTextModal] = useState(false);
  const [editingTextLayer, setEditingTextLayer] = useState(null);
  const [pendingTextCoords, setPendingTextCoords] = useState(null);

  // File Upload Refs
  const fileInputRef = useRef(null);
  const fuseInputRef = useRef(null);
  const sockPatternInputRef = useRef(null);

  // Sync selected product with URL search param
  const resetCanvasHistory = useCallback(() => {
    clearTimeout(historyCaptureTimerRef.current);
    historyRef.current = [];
    historyIndexRef.current = -1;
    setHistory([]);
    setHistoryIndex(-1);
  }, []);

  const resetProductDesign = useCallback(() => {
    resetCanvasHistory();
    setLayers([]);
    setUploadedImages([]);
    setBgImage(null);
    setSelectedLayerId(null);
    setDescription("");
    setDesignTitle("");
    setDesignError("");
    setPreviewDataUrl("");
    setSavedDesign(null);
    setIsSubmitted(false);
    setAdvancedProductPreview(false);
    if (drawingLayerCanvasRef.current) {
      const ctx = drawingLayerCanvasRef.current.getContext("2d");
      ctx?.clearRect(0, 0, drawingLayerCanvasRef.current.width, drawingLayerCanvasRef.current.height);
    }
  }, [resetCanvasHistory]);

  const handleSelectProduct = (id) => {
    if (id === selectedProductId) return;
    if (effectiveSectionLocked) {
      setDesignError(`This kiosk is locked to ${selectedProduct.title}. Enter the Operator PIN to unlock and switch stations.`);
      requestOperatorPin("unlock", () => {
        setSectionLocked(false);
        setGuestQrUnlocked(true);
        localStorage.setItem("nxtlvl-section-lock", "0");
        setDesignError("");
      });
      return;
    }
    setPillowDollDesign(createDefaultPillowDoll());
    setSockSheetConfig({ sheetMode: false, mirrorMode: false, flipMirrorSide: false });
    resetProductDesign();
    setSurfaceTransform(getDefaultSurfaceTransform(id));
    setDollBodySize(DEFAULT_DOLL_BODY_SIZE);
    setHatColors(DEFAULT_HAT_COLORS);
    setBeanieColors(DEFAULT_BEANIE_COLORS);
    setSockColors({ left: { ...DEFAULT_SOCK_COLORS }, right: { ...DEFAULT_SOCK_COLORS } });
    setSockPatterns({ left: { ...DEFAULT_SOCK_PATTERN }, right: { ...DEFAULT_SOCK_PATTERN } });
    setSockTarget("both");
    setSockStyle("Crew");
    setBraceletDesign(createDefaultBracelet());
    setSequinDesign(createDefaultSequinPillow());
    setSequinTextPlacementMode(false);
    setIntentionDesign(createDefaultIntentionBracelet());
    setKeychainDesign(createDefaultKeychain());
    setRingDesign(createDefaultRing());
    setPlushBagDesign(createDefaultPlushBag());
    setPlateDesign(createDefaultPlate());
    setPlushArtImage(null);
    setSelectedBeadIndex(0);
    setApplyAllBeads(false);
    setSelectedProductId(id);
    setActiveView("front");
    setSearchParams({ product: id });
  };

  const selectedImage = uploadedImages.find((image) => image.id === selectedLayerId) || null;
  const selectedBackgroundImage = bgImage?.imgObj && bgImage.id === selectedLayerId ? bgImage : null;
  const selectedDesignLayer = layers.find((layer) => layer.id === selectedLayerId) || null;
  const selectedDesignObject = selectedImage || selectedBackgroundImage || selectedDesignLayer;
  const selectedDesignName = selectedImage?.name || selectedBackgroundImage?.name || selectedDesignLayer?.name || selectedDesignLayer?.text || selectedDesignLayer?.symbol || "No object selected";

  const updateSelectedObject = (updates) => {
    if (!selectedLayerId) return;
    if (selectedImage) {
      setUploadedImages((current) => current.map((image) => image.id === selectedLayerId ? { ...image, ...updates } : image));
    } else if (selectedBackgroundImage) {
      setBgImage((current) => current?.id === selectedLayerId ? { ...current, ...updates } : current);
    } else {
      setLayers((current) => current.map((layer) => layer.id === selectedLayerId ? { ...layer, ...updates } : layer));
    }
  };
  const getNextDesignZIndex = () => getOrderedDesignObjects(uploadedImages, layers).length;

  const openSequinTextStudio = () => {
    const defaultStyle = createDefaultSequinPillow().hiddenTextStyle;
    setEditingTextLayer({
      ...defaultStyle,
      ...(sequinDesign.hiddenTextStyle || {}),
      text: sequinDesign.hiddenText || "",
      isSequinHiddenText: true,
    });
    setTool("select");
    setShowRichTextModal(true);
  };
  const toggleSequinTextPlacement = () => {
    const nextMode = !sequinTextPlacementMode;
    setSequinTextPlacementMode(nextMode);
    setSequinDesign((current) => ({ ...current, previewHiddenText: nextMode, ...(nextMode ? { revealMode: "revealed" } : {}) }));
  };
  const resetSequinDesign = () => {
    setSequinTextPlacementMode(false);
    setSequinDesign(createDefaultSequinPillow());
  };

  useEffect(() => {
    const productParam = product || searchParams.get("product");
    const nextProductId = NOVELTY_PRODUCTS.some((product) => product.id === productParam)
      ? productParam
      : NOVELTY_PRODUCTS[0].id;
    if (nextProductId !== selectedProductId) {
      resetProductDesign();
      setSurfaceTransform(getDefaultSurfaceTransform(nextProductId));
      setDollBodySize(DEFAULT_DOLL_BODY_SIZE);
      setPillowDollDesign(createDefaultPillowDoll());
      setSockSheetConfig({ sheetMode: false, mirrorMode: false, flipMirrorSide: false });
      setHatColors(DEFAULT_HAT_COLORS);
      setBeanieColors(DEFAULT_BEANIE_COLORS);
      setSockColors({ left: { ...DEFAULT_SOCK_COLORS }, right: { ...DEFAULT_SOCK_COLORS } });
      setSockPatterns({ left: { ...DEFAULT_SOCK_PATTERN }, right: { ...DEFAULT_SOCK_PATTERN } });
      setSockTarget("both");
      setSockStyle("Crew");
      setBraceletDesign(createDefaultBracelet());
      setSequinDesign(createDefaultSequinPillow());
      setIntentionDesign(createDefaultIntentionBracelet());
      setKeychainDesign(createDefaultKeychain());
      setRingDesign(createDefaultRing());
      setPlushBagDesign(createDefaultPlushBag());
      setPlateDesign(createDefaultPlate());
      setPlushArtImage(null);
      setSelectedBeadIndex(0);
      setApplyAllBeads(false);
      setSelectedProductId(nextProductId);
      setActiveView("front");
    }
  }, [resetProductDesign, searchParams, selectedProductId, product]);

  // Set default style selections when product changes
  useEffect(() => {
    if (selectedProduct && selectedProduct.styles) {
      const firstTab = selectedProduct.styles[0];
      setActiveStyleTab(firstTab);
      setActivePills([firstTab]);
      if (selectedProduct.id === "trucker-hats") setHatBuilderStep("patches");
    }
  }, [selectedProduct]);

  // Load Plain Product Template Image
  useEffect(() => {
    let imgUrl = selectedProduct.image;
    if (selectedProduct.id === "trucker-hats") {
      const model = CUSTOM_TRUCKER_HAT_CATALOG.models.find((entry) => entry.id === hatModelId) || CUSTOM_TRUCKER_HAT_CATALOG.models[0];
      // Older Product View controls still emit "side". Treat that alias as the
      // right-facing side render instead of silently falling back to the front
      // render while applying the side overlay masks.
      const imageView = activeView === "side" ? "right" : activeView;
      const viewImage = model?.images?.[imageView] || model?.images?.front;
      if (viewImage) imgUrl = viewImage;
    }
    if (selectedProduct.id === "hats-beanies") {
      imgUrl = BEANIE_VIEW_IMAGES[normalizeHatView(activeView)] || BEANIE_VIEW_IMAGES.front;
    }
    if (selectedProduct.id === "custom-socks") {
      imgUrl = SOCK_VIEW_IMAGES[normalizeHatView(activeView)] || SOCK_VIEW_IMAGES.front;
    }
    if (selectedProduct.id === "custom-bracelets") {
      imgUrl = BRACELET_VIEW_IMAGES[normalizeHatView(activeView)] || BRACELET_VIEW_IMAGES.front;
    }
    if (selectedProduct.id === "pillow-dolls") {
      imgUrl = PILLOW_DOLL_VIEW_IMAGES[normalizePillowDollView(activeView)] || PILLOW_DOLL_VIEW_IMAGES.front;
    }
    if (selectedProduct.id === "sequence-pillows") {
      imgUrl = SEQUIN_PILLOW_VIEW_IMAGES[normalizeSequinPillowView(activeView)] || SEQUIN_PILLOW_VIEW_IMAGES.front;
    }
    if (selectedProduct.id === "intention-bracelets") {
      imgUrl = INTENTION_BRACELET_VIEW_IMAGES[normalizeIntentionBraceletView(activeView)] || INTENTION_BRACELET_VIEW_IMAGES.front;
    }

    let isCurrent = true;
    if (["custom-socks", "trucker-hats", "hats-beanies", "custom-bracelets", "pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProduct.id)) setProductTemplateImg(null);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (isCurrent) setProductTemplateImg(img);
    };
    img.onerror = () => {
      if (isCurrent) setProductTemplateImg(null);
    };
    img.src = imgUrl;
    return () => {
      isCurrent = false;
    };
  }, [selectedProduct, activeView, sockStyle, hatModelId]);

  const togglePill = (pillName) => {
    setActiveStyleTab(pillName);
    if (selectedProductId === "trucker-hats" && pillName !== activeStyleTab) {
      setHatCatalogFilter("all");
      setHatCatalogSearch("");
    }
    setActivePills((prev) => (prev.includes(pillName) ? prev : [...prev, pillName]));
    if (selectedProductId === "custom-socks") {
      if (pillName === "8.5×14 Print Sheet") {
        setSockSheetConfig((curr) => ({ ...curr, sheetMode: true }));
      }
    }
    if (selectedProductId === "trucker-hats") {
      if (["Front Patch", "Patch Shape"].includes(pillName)) setHatBuilderStep("patches");
      else if (pillName === "Accessories") setHatBuilderStep("accessories");
      else if (pillName === "Review") setHatBuilderStep("review");
      else setHatBuilderStep("hat");
    }
    if (selectedProductId === "laser-keychains" && ["Front Design", "Back Design"].includes(pillName)) {
      setKeychainDesign((current) => ({ ...current, activeSide: pillName === "Front Design" ? "Front" : "Back" }));
    }
  };

  const duplicateSelectedLayer = () => {
    const source = selectedDesignObject || layers[layers.length - 1];
    if (!source) return;
    const copy = {
      ...source,
      id: `${source.imgObj ? "image" : "layer"}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: `${source.name || source.text || source.symbol || "Design"} copy`,
      x: source.x + 24,
      y: source.y + 24,
      zIndex: getNextDesignZIndex(),
    };
    if (source.imgObj) setUploadedImages((current) => [...current, copy]);
    else setLayers((current) => [...current, copy]);
    setSelectedLayerId(copy.id);
  };

  const flipSelectedLayer = (axis) => {
    if (!selectedLayerId) return;
    updateSelectedObject({ [axis]: !selectedDesignObject?.[axis] });
  };

  const moveSelectedLayer = (direction) => {
    if (!selectedLayerId) return;
    if (selectedBackgroundImage) return;
    const stack = getOrderedDesignObjects(uploadedImages, layers);
    const index = stack.findIndex((object) => object.id === selectedLayerId);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= stack.length) return;
    [stack[index], stack[nextIndex]] = [stack[nextIndex], stack[index]];
    const ordered = stack.map((object, zIndex) => ({ ...object, zIndex }));
    setUploadedImages(ordered.filter((object) => object.objectKind === "image").map(({ objectKind, ...object }) => object));
    setLayers(ordered.filter((object) => object.objectKind === "layer").map(({ objectKind, ...object }) => object));
  };

  const removeLayer = id => {
    if (!id) return;
    if (bgImage?.id === id) setBgImage(null);
    else if (uploadedImages.some(item => item.id === id)) setUploadedImages(list => list.filter(item => item.id !== id));
    else setLayers(list => list.filter(item => item.id !== id));
    if (selectedLayerId === id) setSelectedLayerId(null);
  };

  const deleteSelectedLayer = () => removeLayer(selectedLayerId);

  // Active Canvas Ref depending on Full Sketch Mode
  const getActiveCanvas = useCallback(() => {
    return isFullSketchMode ? fullCanvasRef.current : compactCanvasRef.current;
  }, [isFullSketchMode]);

  const getDrawingLayerCanvas = useCallback(() => {
    if (!drawingLayerCanvasRef.current) {
      const layerCanvas = document.createElement("canvas");
      layerCanvas.width = 640;
      layerCanvas.height = 440;
      drawingLayerCanvasRef.current = layerCanvas;
    }
    return drawingLayerCanvasRef.current;
  }, []);

  // Save Canvas State for Undo/Redo
  const saveCanvasState = useCallback(() => {
    const canvas = getActiveCanvas();
    if (!canvas) return;
    try {
      const snapshot = {
        image: canvas.toDataURL("image/png"),
        layers,
        uploadedImages,
        bgImage,
        surfaceTransform,
        dollBodySize,
        pillowDollDesign,
        sockSheetConfig,
        hatColors,
        hatModelId,
        beanieColors,
        sockColors,
        sockPatterns,
        sockStyle,
        braceletDesign,
        sequinDesign,
        intentionDesign,
        keychainDesign,
        ringDesign,
        plushBagDesign,
        plateDesign,
        drawing: getDrawingLayerCanvas().toDataURL("image/png"),
      };
      const currentIndex = historyIndexRef.current;
      const nextHistory = historyRef.current.slice(0, currentIndex + 1);
      const previous = nextHistory[nextHistory.length - 1];
      if (
        previous?.image === snapshot.image &&
        previous?.layers === snapshot.layers &&
        previous?.uploadedImages === snapshot.uploadedImages &&
        previous?.bgImage === snapshot.bgImage &&
        JSON.stringify(previous?.surfaceTransform) === JSON.stringify(snapshot.surfaceTransform)
        && JSON.stringify(previous?.dollBodySize) === JSON.stringify(snapshot.dollBodySize)
        && JSON.stringify(previous?.pillowDollDesign) === JSON.stringify(snapshot.pillowDollDesign)
        && JSON.stringify(previous?.sockSheetConfig) === JSON.stringify(snapshot.sockSheetConfig)
        && JSON.stringify(previous?.hatColors) === JSON.stringify(snapshot.hatColors)
        && previous?.hatModelId === snapshot.hatModelId
        && JSON.stringify(previous?.beanieColors) === JSON.stringify(snapshot.beanieColors)
        && JSON.stringify(previous?.sockColors) === JSON.stringify(snapshot.sockColors)
        && previous?.sockPatterns === snapshot.sockPatterns
        && previous?.sockStyle === snapshot.sockStyle
        && previous?.braceletDesign === snapshot.braceletDesign
        && previous?.sequinDesign === snapshot.sequinDesign
        && previous?.intentionDesign === snapshot.intentionDesign
        && previous?.keychainDesign === snapshot.keychainDesign
        && previous?.ringDesign === snapshot.ringDesign
        && previous?.plushBagDesign === snapshot.plushBagDesign
        && previous?.plateDesign === snapshot.plateDesign
      ) return;
      nextHistory.push(snapshot);
      historyRef.current = nextHistory;
      historyIndexRef.current = nextHistory.length - 1;
      setHistory(nextHistory);
      setHistoryIndex(historyIndexRef.current);
    } catch (error) {
      console.error("Unable to save novelty design history", error);
    }
  }, [bgImage, dollBodySize, pillowDollDesign, sockSheetConfig, hatColors, hatModelId, beanieColors, sockColors, sockPatterns, sockStyle, braceletDesign, sequinDesign, intentionDesign, keychainDesign, ringDesign, plushBagDesign, plateDesign, getActiveCanvas, getDrawingLayerCanvas, layers, uploadedImages, surfaceTransform]);

  useEffect(() => {
    saveCanvasStateRef.current = saveCanvasState;
  }, [saveCanvasState]);

  // Redraw Canvas (called whenever layers, tool, or view changes)
  const redrawCanvasOnTarget = useCallback(
    (canvas, includeSelection = true, forPrintProduction = false, designOnly = false, starter = {}) => {
      if (!canvas) return;
      let ctx = canvas.getContext("2d");
      const w = 640;
      const h = 440;
      ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
      ctx.imageSmoothingQuality = "high";

      // Print exports keep the customer's artwork and leave the mockup behind.
      ctx.clearRect(0, 0, w, h);
      if (!designOnly) {
        ctx.fillStyle = "#070d19";
        ctx.fillRect(0, 0, w, h);

        // Studio Blueprint Grid Lines
        ctx.strokeStyle = "#0d1b30";
        ctx.lineWidth = 1;
        const gridSize = 24;
        for (let x = 0; x < w; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
      }

      // 2. Draw Plain Realistic Product Template Photo
      let productBounds = null;
      if (productTemplateImg && designOnly) {
        const designTemplate = selectedProductId === "custom-socks"
          ? createSockPairImage(productTemplateImg, sockStyle, activeView)
          : productTemplateImg;
        const aspect = designTemplate.width / designTemplate.height;
        let designWidth = aspect > w / h ? w * 0.82 : (h * 0.82) * aspect;
        let designHeight = aspect > w / h ? (w * 0.82) / aspect : h * 0.82;
        if (selectedProductId === "pillow-dolls") {
          designWidth *= dollBodySize.width / DEFAULT_DOLL_BODY_SIZE.width;
          designHeight *= dollBodySize.height / DEFAULT_DOLL_BODY_SIZE.height;
        }
        if (selectedProductId === "license-plate") {
          const ratio = getPlateRatio((starter.plateDesign || plateDesign));
          designWidth = Math.min(w * 0.86, h * 0.82 * ratio);
          designHeight = designWidth / ratio;
        }
        if (selectedProductId === "sequence-pillows") {
          const bounds = getSequinPillowBounds(w, h, productTemplateImg, (starter.sequinDesign || sequinDesign));
          designWidth = bounds.width;
          designHeight = bounds.height;
        }
        if (selectedProductId === "intention-bracelets") {
          const bounds = getIntentionBraceletBounds({ x: 0, y: 0, width: designWidth, height: designHeight }, (starter.intentionDesign || intentionDesign).size);
          designWidth = bounds.width;
          designHeight = bounds.height;
        }
        productBounds = {
          x: (w - designWidth) / 2,
          y: (h - designHeight) / 2,
          width: designWidth,
          height: designHeight,
        };
      }
      if (productTemplateImg && !designOnly) {
        ctx.save();
        const displayTemplate = selectedProductId === "custom-socks" ? createSockPairImage(productTemplateImg, sockStyle, activeView) : productTemplateImg;
        // Fit template image neatly in center
        const imgAspect = displayTemplate.width / displayTemplate.height;
        const canvasAspect = w / h;
        let drawW, drawH, drawX, drawY;

        if (imgAspect > canvasAspect) {
          drawW = w * 0.82;
          drawH = drawW / imgAspect;
        } else {
          drawH = h * 0.82;
          drawW = drawH * imgAspect;
        }
        if (selectedProductId === "pillow-dolls") {
          drawW *= dollBodySize.width / DEFAULT_DOLL_BODY_SIZE.width;
          drawH *= dollBodySize.height / DEFAULT_DOLL_BODY_SIZE.height;
        }
        if (selectedProductId === "license-plate") {
          const ratio = getPlateRatio((starter.plateDesign || plateDesign));
          drawW = Math.min(w * .86, h * .82 * ratio);
          drawH = drawW / ratio;
        }
        if (selectedProductId === "sequence-pillows") {
          const sequinBounds = getSequinPillowBounds(w, h, productTemplateImg, (starter.sequinDesign || sequinDesign));
          drawW = sequinBounds.width;
          drawH = sequinBounds.height;
        }
        if (selectedProductId === "intention-bracelets") {
          const intentionBounds = getIntentionBraceletBounds({ x: 0, y: 0, width: drawW, height: drawH }, (starter.intentionDesign || intentionDesign).size);
          drawW = intentionBounds.width;
          drawH = intentionBounds.height;
        }
        drawX = (w - drawW) / 2;
        drawY = (h - drawH) / 2;
        productBounds = { x: drawX, y: drawY, width: drawW, height: drawH };

        if (selectedProductId === "custom-socks" && sockSheetConfig.sheetMode) {
          productBounds = drawSockLegalPatternSheet(ctx, w, h, (starter.sockColors || sockColors), sockPatterns, sockSheetConfig);
        } else {
          if (selectedProductId === "sequence-pillows") drawSequinPillow(ctx, productTemplateImg, productBounds, forPrintProduction ? { ...sequinDesign, revealMode: "revealed" } : (starter.sequinDesign || sequinDesign), activeView);
          else if (selectedProductId === "pillow-dolls") drawPillowDollCustomization(ctx, productTemplateImg, productBounds, forPrintProduction ? { ...pillowDollDesign, showCutStitchGuide: false } : (starter.pillowDollDesign || pillowDollDesign), activeView);
          else if (selectedProductId === "intention-bracelets") drawIntentionBracelet(ctx, productTemplateImg, productBounds, (starter.intentionDesign || intentionDesign), activeView);
          else if (selectedProductId === "laser-keychains") drawKeychain(ctx, productTemplateImg, productBounds, (starter.keychainDesign || keychainDesign), keychainPhotoImages[(starter.keychainDesign || keychainDesign).activeSide.toLowerCase()]);
          else if (selectedProductId === "stamped-rings") drawRing(ctx, productTemplateImg, productBounds, forPrintProduction ? { ...ringDesign, magnifyPreview: false } : (starter.ringDesign || ringDesign));
          else if (selectedProductId === "plush-bags") drawPlushBag(ctx, productTemplateImg, productBounds, (starter.plushBagDesign || plushBagDesign), plushArtImage);
          else if (selectedProductId === "license-plate") drawLicensePlate(ctx, productTemplateImg, productBounds, (starter.plateDesign || plateDesign), { forPrintProduction, activeTextKey: includeSelection && !advancedProductPreview ? activePlateTextKey : null, hoveredTextKey: includeSelection && !advancedProductPreview ? hoveredPlateTextKey : null });
          else if (selectedProductId === "trucker-hats") drawHatColors(ctx, productTemplateImg, productBounds, activeView, (starter.hatColors || hatColors));
          else if (selectedProductId === "hats-beanies") drawBeanieColors(ctx, productTemplateImg, productBounds, (starter.beanieColors || beanieColors));
          else if (selectedProductId === "custom-socks") drawSockCustomization(ctx, displayTemplate, productBounds, activeView, (starter.sockColors || sockColors), sockPatterns, sockStyle);
          else if (selectedProductId === "custom-bracelets") drawBraceletCustomization(ctx, productTemplateImg, productBounds, activeView, (starter.braceletDesign || braceletDesign));
          else ctx.drawImage(displayTemplate, drawX, drawY, drawW, drawH);
        }
        ctx.restore();
      }

      // Plate lettering is part of the printable design even when the user also
      // adds a photo or drawing. Keep the metal mockup and hardware out of exports.
      if (designOnly && selectedProductId === "license-plate" && productBounds) {
        drawLicensePlate(ctx, productTemplateImg, productBounds, plateDesign, { forPrintProduction: true, artworkOnly: true });
      }

      // Advanced mode first composes the artwork separately, then projects that
      // texture over the selected product's printable surface.
      const outputContext = ctx;
      let artworkCanvas = null;
      let surfaceArea = null;
      if (advancedProductPreview && productBounds) {
        const { x, y, width, height } = productBounds;
        const printAreas = {
          "trucker-hats": HAT_PRINT_AREAS[normalizeHatView(activeView)] || HAT_PRINT_AREAS.front,
          "hats-beanies": [0.06, 0.08, 0.88, 0.84],
          "custom-socks": (SOCK_VIEW_MASKS[normalizeHatView(activeView)] || SOCK_VIEW_MASKS.front).printArea,
          "custom-bracelets": getBraceletViewPrintArea(activeView),
          "pillow-dolls": [0.11, 0.03, 0.78, 0.94],
          "sequence-pillows": [0.06, 0.06, 0.88, 0.88],
          "intention-bracelets": getIntentionBraceletPrintArea(activeView),
          "laser-keychains": [0.18, 0.12, 0.64, 0.76],
          "stamped-rings": [0.16, 0.25, 0.68, 0.5],
          "plush-bags": [0.12, 0.12, 0.76, 0.74],
          "license-plate": LICENSE_PLATE_PRINT_AREA,
        };
        const [left, top, areaWidth, areaHeight] = printAreas[selectedProductId] || [0.16, 0.16, 0.68, 0.68];
        surfaceArea = { x: x + width * left, y: y + height * top, width: width * areaWidth, height: height * areaHeight };
        artworkCanvas = document.createElement("canvas");
        artworkCanvas.width = canvas.width;
        artworkCanvas.height = canvas.height;
        ctx = artworkCanvas.getContext("2d");
        ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
        ctx.clearRect(0, 0, w, h);
      }

      // 3. Draw Fused Background Image if present
      if (selectedProductId === "laser-keychains" && productBounds && !advancedProductPreview) {
        const keychainArtwork = document.createElement("canvas");
        keychainArtwork.width = canvas.width;
        keychainArtwork.height = canvas.height;
        ctx = keychainArtwork.getContext("2d");
        ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
        ctx.save(); keychainSafeArea(ctx, productBounds, keychainDesign); ctx.clip();
      }
      if (selectedProductId === "stamped-rings" && productBounds && !advancedProductPreview) {
        ctx.save(); ringSafePath(ctx, getRingVisualBounds(productBounds, ringDesign), "outer"); ctx.clip();
      }
      if (bgImage) {
        if (bgImage.imgObj) {
          const centerX = bgImage.x + bgImage.width / 2;
          const centerY = bgImage.y + bgImage.height / 2;
          const cropZoom = Math.max(1, bgImage.cropZoom || 1);
          const sourceWidth = bgImage.imgObj.naturalWidth / cropZoom;
          const sourceHeight = bgImage.imgObj.naturalHeight / cropZoom;
          const sourceX = (bgImage.imgObj.naturalWidth - sourceWidth) * (bgImage.cropOffsetX ?? 0.5);
          const sourceY = (bgImage.imgObj.naturalHeight - sourceHeight) * (bgImage.cropOffsetY ?? 0.5);
          ctx.save();
          ctx.globalAlpha = bgImage.opacity ?? 1;
          ctx.translate(centerX, centerY);
          ctx.rotate(((bgImage.rotation || 0) * Math.PI) / 180);
          ctx.scale(bgImage.flipX ? -1 : 1, bgImage.flipY ? -1 : 1);
          ctx.translate(-centerX, -centerY);
          if (bgImage.visible !== false) ctx.drawImage(bgImage.imgObj, sourceX, sourceY, sourceWidth, sourceHeight, bgImage.x, bgImage.y, bgImage.width, bgImage.height);
          ctx.restore();
        } else {
          ctx.drawImage(bgImage, 0, 0, w, h);
        }
      }

      // 4. Draw uploaded images, text, and stickers in their layer-stack order.
      getOrderedDesignObjects(uploadedImages, layers).forEach((item) => {
        if ((["trucker-hats", "hats-beanies", "custom-bracelets"].includes(selectedProductId) || (selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode)) && item.hatView && normalizeHatView(item.hatView) !== normalizeHatView(activeView)) return;
        if (["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) && item.hatView && normalizePillowDollView(item.hatView) !== normalizePillowDollView(activeView)) return;
        if (item.objectKind === "image" && item.imgObj && item.visible !== false) {
          const centerX = item.x + item.width / 2;
          const centerY = item.y + item.height / 2;
          ctx.save();
          ctx.globalAlpha = item.opacity ?? 1;
          ctx.translate(centerX, centerY);
          ctx.rotate(((item.rotation || 0) * Math.PI) / 180);
          ctx.scale(item.flipX ? -1 : 1, item.flipY ? -1 : 1);
          ctx.translate(-centerX, -centerY);
          const cropZoom = Math.max(1, item.cropZoom || 1);
          const square = Math.min(item.imgObj.naturalWidth, item.imgObj.naturalHeight);
          const sourceWidth = (item.roundCrop ? square : item.imgObj.naturalWidth) / cropZoom;
          const sourceHeight = (item.roundCrop ? square : item.imgObj.naturalHeight) / cropZoom;
          if (item.roundCrop) {
            ctx.beginPath();
            ctx.ellipse(centerX, centerY, item.width/2, item.height/2, 0, 0, Math.PI*2);
            ctx.clip();
          }
          const sourceX = (item.imgObj.naturalWidth - sourceWidth) * (item.cropOffsetX ?? 0.5);
          const sourceY = (item.imgObj.naturalHeight - sourceHeight) * (item.cropOffsetY ?? 0.5);
          if (item.look) ctx.filter = item.look;
          if (cropZoom === 1 && !item.roundCrop) ctx.drawImage(item.imgObj, item.x, item.y, item.width, item.height);
          else ctx.drawImage(item.imgObj, sourceX, sourceY, sourceWidth, sourceHeight, item.x, item.y, item.width, item.height);
          ctx.restore();
        } else if (item.objectKind === "layer" && item.visible !== false) {
          ctx.save();
          ctx.translate(item.x, item.y);
          ctx.rotate(((item.rotation || 0) * Math.PI) / 180);
          ctx.scale(item.flipX ? -1 : 1, item.flipY ? -1 : 1);
          ctx.globalAlpha = item.opacity ?? 1;
          if (item.type === "text") {
            drawStudioRichTextLayer(ctx, item);
          } else if (item.type === "sticker") {
            ctx.font = "46px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(item.symbol || "⭐", 0, 0);
          }
          ctx.restore();
        }
      });

      const drawingLayer = getDrawingLayerCanvas();
      ctx.drawImage(drawingLayer, 0, 0, w, h);
      if (selectedProductId === "laser-keychains" && productBounds && !advancedProductPreview) {
        ctx.restore();
        const keychainArtwork = ctx.canvas;
        ctx.globalCompositeOperation = "source-in";
        ctx.fillStyle = keychainDesign.material === "Black Anodized Aluminum" || keychainDesign.material === "Clear Acrylic" ? "#e9f7fc" : keychainDesign.material === "Wood" ? "#4f2a18" : "#343e46";
        ctx.fillRect(0, 0, w, h);
        ctx = outputContext;
        ctx.save(); keychainSafeArea(ctx, productBounds, keychainDesign); ctx.clip();
        ctx.globalAlpha = .3 + keychainDesign[keychainDesign.activeSide.toLowerCase()].contrast / 140;
        ctx.drawImage(keychainArtwork, 0, 0, w, h);
        ctx.restore();
      }
      if (selectedProductId === "stamped-rings" && productBounds && !advancedProductPreview) ctx.restore();

      if (advancedProductPreview && productBounds && artworkCanvas && surfaceArea) {
        const artworkTexture = ctx.canvas;
        ctx = outputContext;
        const { x, y, width: surfaceWidth, height: surfaceHeight } = surfaceArea;
        const centerX = x + surfaceWidth / 2 + surfaceTransform.x;
        const centerY = y + surfaceHeight / 2 + surfaceTransform.y;
        const mappedWidth = surfaceWidth * surfaceTransform.zoom;
        const mappedHeight = surfaceHeight * surfaceTransform.zoom;
        if (designOnly) {
          ctx.save();
          ctx.translate(centerX, centerY);
          ctx.rotate((surfaceTransform.rotation * Math.PI) / 180);
          drawWrappedArtwork(ctx, artworkTexture, -mappedWidth / 2, -mappedHeight / 2, mappedWidth, mappedHeight, surfaceTransform.warp);
          ctx.restore();
        } else if ((["trucker-hats", "hats-beanies", "custom-bracelets", "pillow-dolls", "sequence-pillows", "intention-bracelets", "license-plate"].includes(selectedProductId) || (selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode)) && productTemplateImg) {
          const hatWrapCanvas = document.createElement("canvas");
          hatWrapCanvas.width = w;
          hatWrapCanvas.height = h;
          const hctx = hatWrapCanvas.getContext("2d");
          const wrapMaskImg = selectedProductId === "custom-socks"
            ? createSockPairImage(productTemplateImg, sockStyle, activeView)
            : productTemplateImg;
          hctx.save();
          if (selectedProductId === "trucker-hats") {
            const clipPath = HAT_WRAP_CLIP_PATHS[normalizeHatView(activeView)] || HAT_WRAP_CLIP_PATHS.front;
            hctx.translate(productBounds.x, productBounds.y);
            hctx.scale(productBounds.width / 1024, productBounds.height / 682);
            hctx.clip(new Path2D(clipPath));
            hctx.setTransform(1, 0, 0, 1, 0, 0);
          } else if (selectedProductId === "license-plate") {
            hctx.translate(productBounds.x, productBounds.y);
            hctx.scale(productBounds.width / 1024, productBounds.height / 512);
            hctx.beginPath();
            hctx.roundRect(74.5, 89.5, 875, 334, 42);
            hctx.clip();
            hctx.setTransform(1, 0, 0, 1, 0, 0);
          }
          hctx.translate(centerX, centerY);
          hctx.rotate((surfaceTransform.rotation * Math.PI) / 180);
          drawWrappedArtwork(hctx, artworkTexture, -mappedWidth / 2, -mappedHeight / 2, mappedWidth, mappedHeight, surfaceTransform.warp);
          hctx.restore();
          hctx.save();
          hctx.globalCompositeOperation = "destination-in";
          hctx.drawImage(wrapMaskImg, productBounds.x, productBounds.y, productBounds.width, productBounds.height);
          hctx.restore();
          ctx.drawImage(hatWrapCanvas, 0, 0);
        } else {
        ctx.save();
        ctx.beginPath();
        if (selectedProductId === "laser-keychains") {
          keychainSafeArea(ctx, productBounds, keychainDesign);
        } else if (selectedProductId === "stamped-rings") {
          ringSafePath(ctx, getRingVisualBounds(productBounds, ringDesign), "outer");
        } else {
          ctx.roundRect(x, y, surfaceWidth, surfaceHeight, Math.min(surfaceWidth, surfaceHeight) * (selectedProductId.includes("bracelet") || selectedProductId === "stamped-rings" ? 0.3 : 0.1));
        }
        ctx.closePath();
        ctx.clip();
        ctx.translate(centerX, centerY);
        ctx.rotate((surfaceTransform.rotation * Math.PI) / 180);
        drawWrappedArtwork(ctx, artworkTexture, -mappedWidth / 2, -mappedHeight / 2, mappedWidth, mappedHeight, surfaceTransform.warp);
        ctx.restore();
        }
      }

      if (selectedProductId === "laser-keychains" && productBounds && includeSelection) {
        drawKeychainSafeGuide(ctx, productBounds, keychainDesign);
      }
      if (selectedProductId === "stamped-rings" && productBounds && includeSelection) {
        drawRingGuides(ctx, productBounds, ringDesign);
      }

      if (!advancedProductPreview && includeSelection && tool === "select" && selectedDesignObject && selectedDesignObject.visible !== false && (!(["trucker-hats", "hats-beanies", "custom-bracelets"].includes(selectedProductId) || (selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode)) || !selectedDesignObject.hatView || normalizeHatView(selectedDesignObject.hatView) === normalizeHatView(activeView)) && (!["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) || !selectedDesignObject.hatView || normalizePillowDollView(selectedDesignObject.hatView) === normalizePillowDollView(activeView))) {
        const bounds = getDesignObjectBounds(selectedDesignObject, ctx);
        const centerX = bounds.x + bounds.width / 2;
        const centerY = bounds.y + bounds.height / 2;
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(((selectedDesignObject.rotation || 0) * Math.PI) / 180);
        ctx.strokeStyle = "#43b5ff";
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 4]);
        ctx.strokeRect(-bounds.width / 2, -bounds.height / 2, bounds.width, bounds.height);
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(0, -bounds.height / 2);
        ctx.lineTo(0, -bounds.height / 2 - 26);
        ctx.stroke();
        [[-bounds.width / 2, -bounds.height / 2], [bounds.width / 2, -bounds.height / 2], [-bounds.width / 2, bounds.height / 2], [bounds.width / 2, bounds.height / 2]].forEach(([x, y]) => {
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.strokeStyle = "#168fff";
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.arc(0, -bounds.height / 2 - 26, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#168fff";
        ctx.fill();
        ctx.restore();
      }


    },
    [getDrawingLayerCanvas, productTemplateImg, bgImage, uploadedImages, layers, selectedDesignObject, tool, advancedProductPreview, selectedProductId, surfaceTransform, dollBodySize, pillowDollDesign, sockSheetConfig, activeView, hatColors, beanieColors, sockColors, sockPatterns, sockStyle, braceletDesign, sequinDesign, intentionDesign, keychainDesign, keychainPhotoImages, ringDesign, plushBagDesign, plushArtImage, plateDesign, activePlateTextKey, hoveredPlateTextKey]
  );

  const redrawCanvas = useCallback(() => {
    if (compactCanvasRef.current) redrawCanvasOnTarget(compactCanvasRef.current);
    if (fullCanvasRef.current) redrawCanvasOnTarget(fullCanvasRef.current);
  }, [redrawCanvasOnTarget]);
  const redrawCanvasLatestRef = useRef(redrawCanvas);
  redrawCanvasLatestRef.current = redrawCanvas;

  useEffect(() => onStateArtReady(() => {
    redrawCanvasLatestRef.current?.();
  }), []);

  useEffect(() => {
    if (
      plateDesign.category === "Modern US (50 States)" &&
      (activePlateTextKey === "top" || activePlateTextKey === "bottom")
    ) {
      setActivePlateTextKey(null);
    }
  }, [plateDesign.category, activePlateTextKey]);

  useEffect(() => {
    redrawCanvas();
    if (dragRef.current || surfaceDragRef.current || plateTextDragRef.current) return () => clearTimeout(historyCaptureTimerRef.current);
    historyCaptureTimerRef.current = setTimeout(() => {
      if (skipNextHistoryCaptureRef.current) {
        skipNextHistoryCaptureRef.current = false;
        return;
      }
      saveCanvasStateRef.current?.();
    }, 80);
    if (isFullSketchMode) {
      const timer = setTimeout(() => {
        if (fullCanvasRef.current) {
          redrawCanvasOnTarget(fullCanvasRef.current);

        }
      }, 50);
      return () => {
        clearTimeout(timer);
        clearTimeout(historyCaptureTimerRef.current);
      };
    }
    return () => clearTimeout(historyCaptureTimerRef.current);
  }, [redrawCanvas, isFullSketchMode, redrawCanvasOnTarget]);

  // Drawing Event Handlers
  const startDrawing = (e, canvasRefTarget) => {
    const canvas = canvasRefTarget.current;
    if (!canvas) return;
    if (selectedProductId === "sequence-pillows" && normalizeSequinPillowView(activeView) === "front" && sequinTextPlacementMode && !advancedProductPreview) {
      const point = getCanvasPoint(e, canvas);
      const bounds = getSequinPillowBounds(canvas.width, canvas.height, productTemplateImg, sequinDesign);
      if (!productTemplateImg || !isInsideSequinPillow(point, bounds, sequinDesign.shape)) return;
      if (e.cancelable) e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      sequinTextDragRef.current = e.pointerId;
      setSequinDesign((current) => ({ ...current, hiddenTextStyle: { ...createDefaultSequinPillow().hiddenTextStyle, ...current.hiddenTextStyle, x: (point.x - bounds.x) / bounds.width, y: (point.y - bounds.y) / bounds.height } }));
      return;
    }
    if (selectedProductId === "sequence-pillows" && normalizeSequinPillowView(activeView) === "front" && sequinDesign.swipeEnabled && !advancedProductPreview) {
      const point = getCanvasPoint(e, canvas);
      const bounds = getSequinPillowBounds(canvas.width, canvas.height, productTemplateImg, sequinDesign);
      if (!productTemplateImg || !isInsideSequinPillow(point, bounds, sequinDesign.shape)) return;
      if (e.cancelable) e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      sequinSwipeRef.current = e.pointerId;
      const normalized = { x: (point.x - bounds.x) / bounds.width, y: (point.y - bounds.y) / bounds.height };
      setSequinDesign((current) => ({ ...current, revealMode: "custom", strokes: [...(current.revealMode === "custom" ? current.strokes : []), [normalized]] }));
      return;
    }
    if (e.cancelable) e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    const { x, y } = getCanvasPoint(e, canvas);

    if (tool === "select") {
      const ctx = canvas.getContext("2d");
      const point = { x, y };
      let selectedHandleMode = null;
      let selectedResizeHandle = null;
      if (selectedDesignObject && selectedDesignObject.visible !== false) {
        const selectedBounds = getDesignObjectBounds(selectedDesignObject, ctx);
        const selectedCenterX = selectedBounds.x + selectedBounds.width / 2;
        const selectedCenterY = selectedBounds.y + selectedBounds.height / 2;
        const selectedRadians = -((selectedDesignObject.rotation || 0) * Math.PI) / 180;
        const selectedDx = x - selectedCenterX;
        const selectedDy = y - selectedCenterY;
        const selectedLocal = {
          x: selectedDx * Math.cos(selectedRadians) - selectedDy * Math.sin(selectedRadians) + selectedCenterX,
          y: selectedDx * Math.sin(selectedRadians) + selectedDy * Math.cos(selectedRadians) + selectedCenterY,
        };
        if (Math.hypot(selectedLocal.x - selectedCenterX, selectedLocal.y - (selectedBounds.y - 26)) <= 13) {
          selectedHandleMode = "rotate";
        } else {
          selectedResizeHandle = [
            { name: "nw", x: selectedBounds.x, y: selectedBounds.y },
            { name: "ne", x: selectedBounds.x + selectedBounds.width, y: selectedBounds.y },
            { name: "sw", x: selectedBounds.x, y: selectedBounds.y + selectedBounds.height },
            { name: "se", x: selectedBounds.x + selectedBounds.width, y: selectedBounds.y + selectedBounds.height },
          ].find((handle) => Math.hypot(selectedLocal.x - handle.x, selectedLocal.y - handle.y) <= 14)?.name;
          if (selectedResizeHandle) selectedHandleMode = "resize";
        }
      }
      const hitDesignObject = getOrderedDesignObjects(uploadedImages, layers).reverse().find((object) => object.visible !== false && (!(["trucker-hats", "hats-beanies", "custom-bracelets"].includes(selectedProductId) || (selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode)) || !object.hatView || normalizeHatView(object.hatView) === normalizeHatView(activeView)) && (!["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) || !object.hatView || normalizePillowDollView(object.hatView) === normalizePillowDollView(activeView)) && pointInsideDesignObject(point, object, getDesignObjectBounds(object, ctx)));
      const hitBackground = bgImage?.imgObj && bgImage.visible !== false && pointInsideDesignObject(point, bgImage, getDesignObjectBounds(bgImage, ctx)) ? bgImage : null;
      const hit = selectedHandleMode ? selectedDesignObject : hitDesignObject || hitBackground || null;
      setSelectedLayerId(hit?.id || null);
      if (!hit) {
        dragRef.current = null;
        if (selectedProductId === "license-plate" && !advancedProductPreview) {
          const ratio = getPlateRatio(plateDesign);
          const plateW = Math.min(canvas.width * 0.86, canvas.height * 0.82 * ratio);
          const plateH = plateW / ratio;
          const plateBounds = { x: (canvas.width - plateW) / 2, y: (canvas.height - plateH) / 2, width: plateW, height: plateH };
          const cornerHit = hitTestLicensePlateTextHandle(point, plateBounds, plateDesign, activePlateTextKey);
          if (cornerHit) {
            plateTextDragRef.current = {
              pointerId: e.pointerId,
              mode: "resize",
              key: activePlateTextKey,
              startX: x,
              startY: y,
              centerX: cornerHit.box.x + cornerHit.box.w / 2,
              centerY: cornerHit.box.y + cornerHit.box.h / 2,
              startDist: Math.max(12, Math.hypot(x - (cornerHit.box.x + cornerHit.box.w / 2), y - (cornerHit.box.y + cornerHit.box.h / 2))),
              originSize: plateDesign[`${activePlateTextKey}Size`] ?? 1,
              moved: false,
            };
            return;
          }
          const hitKey = hitTestLicensePlateText(point, plateBounds, plateDesign);
          if (hitKey) {
            setActivePlateTextKey(hitKey);
            if (isFullSketchMode) setFullSketchMobileTab("edit");
            if (hitKey === "regCounty" || hitKey === "regMonth" || hitKey === "regYear") {
              // Fixed DMV sticker decal — open & focus Month/Date editor immediately without dragging
              plateTextDragRef.current = null;
              setTimeout(() => { plateInlineInputRef.current?.focus({ preventScroll: true }); }, 35);
            } else {
              plateTextDragRef.current = {
                pointerId: e.pointerId,
                mode: "move",
                key: hitKey,
                startX: x,
                startY: y,
                originX: plateDesign[`${hitKey}X`] || 0,
                originY: plateDesign[`${hitKey}Y`] || 0,
                plateW,
                plateH,
                moved: false,
              };
            }
          } else {
            // Clicked outside the plate — close active editing phase
            setActivePlateTextKey(null);
          }
        }
        return;
      }
      if (activePlateTextKey) setActivePlateTextKey(null);

      const bounds = getDesignObjectBounds(hit, ctx);
      const centerX = bounds.x + bounds.width / 2;
      const centerY = bounds.y + bounds.height / 2;
      const radians = -((hit.rotation || 0) * Math.PI) / 180;
      const dx = x - centerX;
      const dy = y - centerY;
      const localPoint = {
        x: dx * Math.cos(radians) - dy * Math.sin(radians) + centerX,
        y: dx * Math.sin(radians) + dy * Math.cos(radians) + centerY,
      };
      const rotateHandle = Math.hypot(localPoint.x - centerX, localPoint.y - (bounds.y - 26)) <= 13;
      const resizeHandle = [
        { name: "nw", x: bounds.x, y: bounds.y },
        { name: "ne", x: bounds.x + bounds.width, y: bounds.y },
        { name: "sw", x: bounds.x, y: bounds.y + bounds.height },
        { name: "se", x: bounds.x + bounds.width, y: bounds.y + bounds.height },
      ].find((handle) => Math.hypot(localPoint.x - handle.x, localPoint.y - handle.y) <= 14)?.name;
      const mode = hit.id === selectedLayerId ? (selectedHandleMode || (rotateHandle ? "rotate" : resizeHandle ? "resize" : "move")) : "move";
      dragRef.current = {
        id: hit.id,
        mode,
        resizeHandle: selectedResizeHandle || resizeHandle,
        startX: x,
        startY: y,
        origin: { ...hit },
        startAngle: Math.atan2(y - centerY, x - centerX),
      };
      return;
    }

    if (tool === "text") {
      if (selectedProductId === "license-plate" && !advancedProductPreview) {
        const ratio = getPlateRatio(plateDesign);
        const plateW = Math.min(canvas.width * 0.86, canvas.height * 0.82 * ratio);
        const plateH = plateW / ratio;
        const plateBounds = { x: (canvas.width - plateW) / 2, y: (canvas.height - plateH) / 2, width: plateW, height: plateH };
        const hitKey = hitTestLicensePlateText({ x, y }, plateBounds, plateDesign);
        if (hitKey) {
          setTool("select");
          setActivePlateTextKey(hitKey);
          if (isFullSketchMode) setFullSketchMobileTab("edit");
          setTimeout(() => { plateInlineInputRef.current?.focus({ preventScroll: true }); }, 35);
          return;
        }
      }
      setEditingTextLayer(null);
      setPendingTextCoords({ x, y });
      setShowRichTextModal(true);
      return;
    }

    if (tool === "brush" || tool === "eraser") {
      setIsDrawing(true);
      const drawingLayer = getDrawingLayerCanvas();
      const ctx = drawingLayer.getContext("2d");
      const scaleX = drawingLayer.width / canvas.width;
      const scaleY = drawingLayer.height / canvas.height;
      ctx.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
      ctx.lineWidth = brushSize * ((scaleX + scaleY) / 2);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = brushColor;
      ctx.beginPath();
      ctx.moveTo(x * scaleX, y * scaleY);
    }
  };

  const draw = (e, canvasRefTarget) => {
    const canvas = canvasRefTarget.current;
    if (!canvas) return;
    if (plateTextDragRef.current?.pointerId === e.pointerId) {
      const drag = plateTextDragRef.current;
      const point = getCanvasPoint(e, canvas);
      if (drag.mode === "resize") {
        const dist = Math.max(8, Math.hypot(point.x - drag.centerX, point.y - drag.centerY));
        const nextSize = Math.max(0.55, Math.min(1.55, Number((drag.originSize * (dist / drag.startDist)).toFixed(2))));
        drag.moved = true;
        setPlateDesign((current) => ({ ...current, [`${drag.key}Size`]: nextSize }));
      } else {
        if (!drag.moved && Math.hypot(point.x - drag.startX, point.y - drag.startY) < 5) {
          return;
        }
        drag.moved = true;
        const nextX = Math.max(-0.38, Math.min(0.38, drag.originX + (point.x - drag.startX) / drag.plateW));
        const nextY = Math.max(-0.38, Math.min(0.38, drag.originY + (point.y - drag.startY) / drag.plateH));
        setPlateDesign((current) => ({ ...current, [`${drag.key}X`]: nextX, [`${drag.key}Y`]: nextY }));
      }
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (!isDrawing && !dragRef.current && tool === "select" && selectedProductId === "license-plate" && !advancedProductPreview) {
      const point = getCanvasPoint(e, canvas);
      const ratio = getPlateRatio(plateDesign);
      const plateW = Math.min(canvas.width * 0.86, canvas.height * 0.82 * ratio);
      const plateH = plateW / ratio;
      const plateBounds = { x: (canvas.width - plateW) / 2, y: (canvas.height - plateH) / 2, width: plateW, height: plateH };
      const hoverKey = hitTestLicensePlateText(point, plateBounds, plateDesign);
      if (hoverKey !== hoveredPlateTextKey) setHoveredPlateTextKey(hoverKey);
    }
    if (sequinTextDragRef.current === e.pointerId) {
      const point = getCanvasPoint(e, canvas);
      const bounds = getSequinPillowBounds(canvas.width, canvas.height, productTemplateImg, sequinDesign);
      const normalized = { x: Math.max(0.04, Math.min(0.96, (point.x - bounds.x) / bounds.width)), y: Math.max(0.04, Math.min(0.96, (point.y - bounds.y) / bounds.height)) };
      setSequinDesign((current) => ({ ...current, hiddenTextStyle: { ...createDefaultSequinPillow().hiddenTextStyle, ...current.hiddenTextStyle, ...normalized } }));
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (sequinSwipeRef.current === e.pointerId) {
      const point = getCanvasPoint(e, canvas);
      const bounds = getSequinPillowBounds(canvas.width, canvas.height, productTemplateImg, sequinDesign);
      const normalized = { x: Math.max(0, Math.min(1, (point.x - bounds.x) / bounds.width)), y: Math.max(0, Math.min(1, (point.y - bounds.y) / bounds.height)) };
      setSequinDesign((current) => ({ ...current, strokes: current.strokes.map((stroke, index) => index === current.strokes.length - 1 ? [...stroke, normalized] : stroke) }));
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (e.cancelable && (isDrawing || dragRef.current)) e.preventDefault();
    const { x, y } = getCanvasPoint(e, canvas);

    if (dragRef.current) {
      const drag = dragRef.current;
      const original = drag.origin;
      if (drag.mode === "move") {
        const values = { x: original.x + (x - drag.startX), y: original.y + (y - drag.startY) };
        if (original.imgObj) {
          values.x = Math.min(canvas.width - 12, Math.max(12 - original.width, values.x));
          values.y = Math.min(canvas.height - 12, Math.max(12 - original.height, values.y));
          if (selectedProductId === "trucker-hats" && original.hatSafeArea) {
            const area = original.hatSafeArea;
            const left = area.x <= 1 ? area.x * canvas.width : area.x;
            const top = area.y <= 1 ? area.y * canvas.height : area.y;
            const areaWidth = area.width <= 1 ? area.width * canvas.width : area.width;
            const areaHeight = area.height <= 1 ? area.height * canvas.height : area.height;
            values.x = Math.min(left + areaWidth - original.width, Math.max(left, values.x));
            values.y = Math.min(top + areaHeight - original.height, Math.max(top, values.y));
          }
        } else {
          values.x = Math.min(canvas.width - 12, Math.max(12, values.x));
          values.y = Math.min(canvas.height - 12, Math.max(12, values.y));
        }
        if (bgImage?.id === drag.id) setBgImage((current) => current?.id === drag.id ? { ...current, ...values } : current);
        else if (uploadedImages.some((image) => image.id === drag.id)) setUploadedImages((current) => current.map((image) => image.id === drag.id ? { ...image, ...values } : image));
        else setLayers((current) => current.map((layer) => layer.id === drag.id ? { ...layer, ...values } : layer));
      } else if (drag.mode === "rotate") {
        const bounds = getDesignObjectBounds(original, canvas.getContext("2d"));
        const angle = Math.atan2(y - (bounds.y + bounds.height / 2), x - (bounds.x + bounds.width / 2));
        const rawRotation = (original.rotation || 0) + ((angle - drag.startAngle) * 180) / Math.PI;
        const rotation = ((rawRotation + 180) % 360 + 360) % 360 - 180;
        if (bgImage?.id === drag.id) setBgImage((current) => current?.id === drag.id ? { ...current, rotation } : current);
        else if (uploadedImages.some((image) => image.id === drag.id)) setUploadedImages((current) => current.map((image) => image.id === drag.id ? { ...image, rotation } : image));
        else setLayers((current) => current.map((layer) => layer.id === drag.id ? { ...layer, rotation } : layer));
      } else if (drag.mode === "resize") {
        const bounds = getDesignObjectBounds(original, canvas.getContext("2d"));
        const resizeFromLeft = drag.resizeHandle === "nw" || drag.resizeHandle === "sw";
        const resizeFromTop = drag.resizeHandle === "nw" || drag.resizeHandle === "ne";
        const width = Math.max(24, bounds.width + (resizeFromLeft ? drag.startX - x : x - drag.startX));
        const height = Math.max(24, bounds.height + (resizeFromTop ? drag.startY - y : y - drag.startY));
        const widthChange = Math.abs(x - drag.startX) / bounds.width;
        const heightChange = Math.abs(y - drag.startY) / bounds.height;
        const factor = Math.max(0.1, widthChange >= heightChange ? width / bounds.width : height / bounds.height);
        const values = original.imgObj
          ? {
              width: Math.max(24, original.width * factor),
              height: Math.max(24, original.height * factor),
              x: resizeFromLeft ? original.x + original.width - Math.max(24, original.width * factor) : original.x,
              y: resizeFromTop ? original.y + original.height - Math.max(24, original.height * factor) : original.y,
            }
          : { fontSize: Math.max(12, (original.fontSize || 28) * factor) };
        if (bgImage?.id === drag.id) setBgImage((current) => current?.id === drag.id ? { ...current, ...values } : current);
        else if (uploadedImages.some((image) => image.id === drag.id)) setUploadedImages((current) => current.map((image) => image.id === drag.id ? { ...image, ...values } : image));
        else setLayers((current) => current.map((layer) => layer.id === drag.id ? { ...layer, ...values } : layer));
      }
      return;
    }
    if (!isDrawing) return;

    const drawingLayer = getDrawingLayerCanvas();
    const ctx = drawingLayer.getContext("2d");
    const scaleX = drawingLayer.width / canvas.width;
    const scaleY = drawingLayer.height / canvas.height;
    ctx.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
    ctx.lineWidth = brushSize * ((scaleX + scaleY) / 2);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = brushColor;
    ctx.lineTo(x * scaleX, y * scaleY);
    ctx.stroke();
    redrawCanvasOnTarget(canvas);
  };

  const stopDrawing = () => {
    if (plateTextDragRef.current !== null) {
      const finishedDrag = plateTextDragRef.current;
      plateTextDragRef.current = null;
      if (!finishedDrag.moved) {
        setTimeout(() => {
          plateInlineInputRef.current?.focus({ preventScroll: true });
        }, 35);
      } else {
        setTimeout(() => saveCanvasStateRef.current?.(), 60);
      }
      return;
    }
    if (sequinTextDragRef.current !== null) {
      sequinTextDragRef.current = null;
      setSequinTextPlacementMode(false);
      setSequinDesign((current) => ({ ...current, previewHiddenText: false }));
      setTimeout(() => saveCanvasStateRef.current?.(), 60);
      return;
    }
    if (sequinSwipeRef.current !== null) {
      sequinSwipeRef.current = null;
      setTimeout(() => saveCanvasStateRef.current?.(), 60);
      return;
    }
    if (dragRef.current) {
      dragRef.current = null;
      setTimeout(() => saveCanvasStateRef.current?.(), 60);
      return;
    }
    if (isDrawing) {
      setIsDrawing(false);
      const drawingCtx = getDrawingLayerCanvas().getContext("2d");
      drawingCtx.globalCompositeOperation = "source-over";
      redrawCanvasLatestRef.current?.();
      saveCanvasState();
    }
  };

  const startSurfaceDrag = (event) => {
    const canvas = compactCanvasRef.current;
    if (!canvas) return;
    const point = getCanvasPoint(event, canvas);
    surfaceDragRef.current = { startX: point.x, startY: point.y, originX: surfaceTransform.x, originY: surfaceTransform.y };
    canvas.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  };

  const moveSurfaceArtwork = (event) => {
    const drag = surfaceDragRef.current;
    const canvas = compactCanvasRef.current;
    if (!drag || !canvas) return;
    const point = getCanvasPoint(event, canvas);
    setSurfaceTransform((current) => ({
      ...current,
      x: Math.max(-320, Math.min(320, drag.originX + point.x - drag.startX)),
      y: Math.max(-220, Math.min(220, drag.originY + point.y - drag.startY)),
    }));
    event.preventDefault();
  };

  const stopSurfaceDrag = () => {
    if (!surfaceDragRef.current) return;
    surfaceDragRef.current = null;
    setSurfaceTransform((current) => ({ ...current }));
    setTimeout(() => saveCanvasStateRef.current?.(), 100);
  };


  // Add a dataURL image (from Webcam, Phone QR, Head Cutout, Motifs, Letter Art, or Image Fusion) onto the canvas
  const handleAddDataUrlImageToCanvas = (dataUrl, label = "Studio Photo") => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = getActiveCanvas() || compactCanvasRef.current;
      const cw = canvas ? canvas.width : 640;
      const ch = canvas ? canvas.height : 440;
      const aspect = (img.naturalWidth || img.width) / (img.naturalHeight || img.height || 1);
      const isDollHeadCutout = selectedProductId === "pillow-dolls" && String(label).includes("Doll Head");
      const targetW = isDollHeadCutout ? Math.min(138, cw * 0.24) : Math.min(220, cw * 0.45, ch * 0.6 * aspect);
      const targetH = targetW / aspect;
      const viewCenter = selectedProductId === "trucker-hats"
        ? getHatViewPlacementCenter(canvas, activeView)
        : selectedProductId === "hats-beanies"
        ? getBeanieViewPlacementCenter(canvas)
        : selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode
        ? getSockViewPlacementCenter(canvas, activeView, sockStyle)
        : selectedProductId === "custom-bracelets"
        ? getBraceletViewPlacementCenter(canvas, activeView)
        : selectedProductId === "pillow-dolls"
        ? getPillowDollPlacementCenter(canvas, null, isDollHeadCutout)
        : selectedProductId === "intention-bracelets"
        ? getIntentionBraceletPlacementCenter(canvas, activeView)
        : null;
      const placeX = viewCenter ? viewCenter.x - targetW / 2 : cw / 2 - targetW / 2;
      const placeY = viewCenter ? viewCenter.y - targetH / 2 : ch / 2 - targetH / 2;
      const assignedView = ["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId)
        ? normalizePillowDollView(activeView)
        : ["trucker-hats", "hats-beanies", "custom-socks", "custom-bracelets"].includes(selectedProductId)
        ? normalizeHatView(activeView)
        : undefined;
      const id = `image-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      setUploadedImages((prev) => [
        ...prev,
        {
          id,
          name: label,
          imgObj: img,
          sourceData: dataUrl,
          hatView: assignedView,
          hatSafeArea: selectedProductId === "trucker-hats" ? (CUSTOM_TRUCKER_HAT_CATALOG.models.find((model) => model.id === hatModelId)?.designAreas?.[normalizeHatView(activeView)] || null) : undefined,
          x: placeX,
          y: placeY,
          width: targetW,
          height: targetH,
          rotation: 0,
          opacity: 1,
          flipX: false,
          flipY: false,
          cropZoom: 1,
          cropOffsetX: 0.5,
          cropOffsetY: 0.5,
          visible: true,
          zIndex: getNextDesignZIndex(),
        },
      ]);
      setSelectedLayerId(id);
      setTool("select");
    };
    img.src = dataUrl;
  };

  // Replace the currently selected image layer's imgObj after BG removal or Precision Eraser
  const handleReplaceSelectedImageDataUrl = (dataUrl) => {
    if (!selectedLayerId) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      updateSelectedObject({ imgObj: img, sourceData: dataUrl });
    };
    img.src = dataUrl;
  };

  // Add or update a 41-font Rich Text layer
  const handleSaveRichTextLayer = (textConfig) => {
    if (editingTextLayer?.isSequinHiddenText) {
      const defaultStyle = createDefaultSequinPillow().hiddenTextStyle;
      setSequinDesign((current) => ({
        ...current,
        hiddenText: textConfig.text,
        hiddenTextStyle: { ...defaultStyle, ...current.hiddenTextStyle, ...textConfig },
      }));
      setEditingTextLayer(null);
      setTool("select");
      return;
    }
    if (editingTextLayer) {
      updateSelectedObject({
        ...textConfig,
        name: textConfig.text,
      });
      setEditingTextLayer(null);
      return;
    }
    const canvas = getActiveCanvas() || compactCanvasRef.current;
    const hatCenter = selectedProductId === "trucker-hats"
      ? getHatViewPlacementCenter(canvas, activeView)
      : selectedProductId === "hats-beanies"
        ? getBeanieViewPlacementCenter(canvas)
        : selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode
          ? getSockViewPlacementCenter(canvas, activeView, sockStyle)
          : selectedProductId === "custom-bracelets"
            ? getBraceletViewPlacementCenter(canvas, activeView)
            : selectedProductId === "pillow-dolls"
              ? getPillowDollPlacementCenter(canvas, null, false)
              : selectedProductId === "intention-bracelets"
                ? getIntentionBraceletPlacementCenter(canvas, activeView)
                : null;
    const cx = pendingTextCoords?.x ?? (hatCenter ? hatCenter.x : canvas ? canvas.width / 2 : 320);
    const cy = pendingTextCoords?.y ?? (hatCenter ? hatCenter.y : canvas ? canvas.height / 2 : 220);
    const layer = {
      id: `layer-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: textConfig.text,
      type: "text",
      visible: true,
      hatView: ["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) ? normalizePillowDollView(activeView) : ["trucker-hats", "hats-beanies", "custom-socks", "custom-bracelets"].includes(selectedProductId) ? normalizeHatView(activeView) : undefined,
      ...textConfig,
      x: cx,
      y: cy,
      fontSize: textConfig.fontSize || 34,
      rotation: 0,
      opacity: 1,
      flipX: false,
      flipY: false,
      zIndex: getNextDesignZIndex(),
    };
    setLayers((prev) => [...prev, layer]);
    setSelectedLayerId(layer.id);
    setPendingTextCoords(null);
    setTool("select");
  };

  // Image Upload Handlers
  const handlePhotoUpload = (e, isFuse = false) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    e.target.value = "";

    const reader = new FileReader();
    const failed = () => setDesignError("Could not open this photo. Try a JPEG or PNG.");
    reader.onerror = failed;
    setDesignError("");
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = failed;
      img.onload = () => {
        const canvas = getActiveCanvas() || compactCanvasRef.current;
        if (!canvas) return;

        if (isFuse) {
          const aspect = img.width / img.height;
          const targetW = Math.min(canvas.width * 0.82, canvas.height * 0.82 * aspect);
          const targetH = targetW / aspect;
          const id = `background-${Date.now()}-${Math.random().toString(16).slice(2)}`;
          setBgImage({
            id,
            name: `${file.name.replace(/\.[^.]+$/, "") || "Uploaded background"} background`,
            imgObj: img,
            x: canvas.width / 2 - targetW / 2,
            y: canvas.height / 2 - targetH / 2,
            width: targetW,
            height: targetH,
            rotation: 0,
            opacity: 1,
            flipX: false,
            flipY: false,
            cropZoom: 1,
            cropOffsetX: 0.5,
            cropOffsetY: 0.5,
            visible: true,
            zIndex: -1,
          });
          setSelectedLayerId(id);
        } else {
          const aspect = img.width / img.height;
          const targetW = Math.min(160, 240 * aspect);
          const targetH = targetW / aspect;
          const id = `image-${Date.now()}-${Math.random().toString(16).slice(2)}`;
          setUploadedImages((prev) => [
            ...prev,
            {
              id,
              name: file.name.replace(/\.[^.]+$/, "") || "Uploaded image",
              imgObj: img,
              hatView: ["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) ? normalizePillowDollView(activeView) : ["trucker-hats", "hats-beanies", "custom-socks", "custom-bracelets"].includes(selectedProductId) ? normalizeHatView(activeView) : undefined,
              sourceData: event.target.result,
              hatSafeArea: selectedProductId === "trucker-hats" ? (CUSTOM_TRUCKER_HAT_CATALOG.models.find((model) => model.id === hatModelId)?.designAreas?.[normalizeHatView(activeView)] || null) : undefined,
              x: (selectedProductId === "trucker-hats" ? getHatViewPlacementCenter(canvas, activeView).x : selectedProductId === "hats-beanies" ? getBeanieViewPlacementCenter(canvas).x : selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode ? getSockViewPlacementCenter(canvas, activeView, sockStyle).x : selectedProductId === "custom-bracelets" ? getBraceletViewPlacementCenter(canvas, activeView).x : selectedProductId === "pillow-dolls" ? getPillowDollPlacementCenter(canvas, null, false).x : selectedProductId === "intention-bracelets" ? getIntentionBraceletPlacementCenter(canvas, activeView).x : canvas.width / 2) - targetW / 2,
              y: (selectedProductId === "trucker-hats" ? getHatViewPlacementCenter(canvas, activeView).y : selectedProductId === "hats-beanies" ? getBeanieViewPlacementCenter(canvas).y : selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode ? getSockViewPlacementCenter(canvas, activeView, sockStyle).y : selectedProductId === "custom-bracelets" ? getBraceletViewPlacementCenter(canvas, activeView).y : selectedProductId === "pillow-dolls" ? getPillowDollPlacementCenter(canvas, null, false).y : selectedProductId === "intention-bracelets" ? getIntentionBraceletPlacementCenter(canvas, activeView).y : canvas.height / 2) - targetH / 2,
              width: targetW,
              height: targetH,
              rotation: 0,
              opacity: 1,
              flipX: false,
              flipY: false,
              cropZoom: 1,
              cropOffsetX: 0.5,
              cropOffsetY: 0.5,
              zIndex: getNextDesignZIndex(),
            },
          ]);
          setSelectedLayerId(id);
        }
        setTool("select");
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  // Template / Sticker Button
  const handleApplyTemplate = (tmpl) => {
    if (tmpl.id === "blank") {
      if (selectedProductId === "license-plate") {
        setPlateDesign(current => ({ ...current, top: "", main: "", bottom: "" }));
      }
      setBgImage(null);
      setUploadedImages([]);
      setLayers([]);
      setSelectedLayerId(null);
      const drawingLayer = getDrawingLayerCanvas();
      drawingLayer.getContext("2d").clearRect(0, 0, drawingLayer.width, drawingLayer.height);
      return;
    }

    const canvas = getActiveCanvas() || compactCanvasRef.current;
    const hatCenter = selectedProductId === "trucker-hats"
      ? getHatViewPlacementCenter(canvas, activeView)
      : selectedProductId === "hats-beanies"
        ? getBeanieViewPlacementCenter(canvas)
        : selectedProductId === "custom-socks" && !sockSheetConfig.sheetMode
          ? getSockViewPlacementCenter(canvas, activeView, sockStyle)
          : selectedProductId === "custom-bracelets"
            ? getBraceletViewPlacementCenter(canvas, activeView)
            : selectedProductId === "pillow-dolls"
              ? getPillowDollPlacementCenter(canvas, null, false)
              : selectedProductId === "intention-bracelets"
                ? getIntentionBraceletPlacementCenter(canvas, activeView)
                : null;
    const cx = hatCenter ? hatCenter.x : canvas ? canvas.width / 2 : 320;
    const cy = hatCenter ? hatCenter.y : canvas ? canvas.height / 2 : 220;

    if (tmpl.image) {
      if (!isStickerAvailableForProduct(tmpl, selectedProductId)) return;
      const image = new Image();
      image.onload = () => {
        const maxStickerSize = 68;
        const aspect = image.naturalWidth / image.naturalHeight || 1;
        const width = aspect >= 1 ? maxStickerSize : maxStickerSize * aspect;
        const height = aspect >= 1 ? maxStickerSize / aspect : maxStickerSize;
        const model = CUSTOM_TRUCKER_HAT_CATALOG.models.find((entry) => entry.id === hatModelId);
        const entry = {
          id: `premium-patch-${tmpl.id}-${Date.now()}`,
          name: tmpl.name,
          category: "premium-patch",
          source: tmpl.image,
          imgObj: image,
          x: cx - width / 2,
          y: cy - height / 2,
          width,
          height,
          rotation: 0,
          opacity: 1,
          flipX: false,
          flipY: false,
          cropZoom: 1,
          cropOffsetX: 0.5,
          cropOffsetY: 0.5,
          visible: true,
          zIndex: getNextDesignZIndex(),
          hatView: ["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) ? normalizePillowDollView(activeView) : ["trucker-hats", "hats-beanies", "custom-socks", "custom-bracelets"].includes(selectedProductId) ? normalizeHatView(activeView) : undefined,
          hatSafeArea: selectedProductId === "trucker-hats" ? model?.designAreas?.[normalizeHatView(activeView)] || null : undefined,
        };
        setUploadedImages((current) => [...current, entry]);
        setSelectedLayerId(entry.id);
        setTool("select");
        setDesignError("");
      };
      image.onerror = () => setDesignError(`Could not load ${tmpl.name}. Try refreshing the page.`);
      image.src = tmpl.image;
      return;
    }

    if (tmpl.symbol || tmpl.text) {
      const layer = tmpl.symbol ? {
          id: `layer-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          name: tmpl.name,
          type: "sticker",
          visible: true,
          hatView: ["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) ? normalizePillowDollView(activeView) : ["trucker-hats", "hats-beanies", "custom-socks", "custom-bracelets"].includes(selectedProductId) ? normalizeHatView(activeView) : undefined,
          symbol: tmpl.symbol,
          x: cx,
          y: cy,
        } : {
          id: `layer-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          name: tmpl.name,
          type: "text",
          visible: true,
          hatView: ["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId) ? normalizePillowDollView(activeView) : ["trucker-hats", "hats-beanies", "custom-socks", "custom-bracelets"].includes(selectedProductId) ? normalizeHatView(activeView) : undefined,
          text: tmpl.text,
          color: brushColor,
          x: cx,
          y: cy,
          fontSize: 28,
          rotation: 0,
          opacity: 1,
          flipX: false,
          flipY: false,
          visible: true,
          zIndex: getNextDesignZIndex(),
        };
      setLayers((prev) => [...prev, layer]);
      setSelectedLayerId(layer.id);
      setTool("select");
    }
  };

  // Undo / Redo
  const restoreSequence = useRef(0);
  const restoreHistorySnapshot = (index) => {
    const snapshot = historyRef.current[index];
    if (!snapshot) return;
    skipNextHistoryCaptureRef.current = true;
    historyIndexRef.current = index;
    setHistoryIndex(index);
    setLayers(snapshot.layers);
    setUploadedImages(snapshot.uploadedImages);
    setBgImage(snapshot.bgImage);
    if (snapshot.surfaceTransform) setSurfaceTransform(snapshot.surfaceTransform);
    if (snapshot.dollBodySize) setDollBodySize(snapshot.dollBodySize);
    if (snapshot.pillowDollDesign) setPillowDollDesign(snapshot.pillowDollDesign);
    if (snapshot.sockSheetConfig) setSockSheetConfig(snapshot.sockSheetConfig);
    if (snapshot.hatColors) setHatColors(snapshot.hatColors);
    if (snapshot.hatModelId) setHatModelId(snapshot.hatModelId);
    if (snapshot.beanieColors) setBeanieColors(snapshot.beanieColors);
    if (snapshot.sockColors) setSockColors(snapshot.sockColors);
    if (snapshot.sockPatterns) setSockPatterns(snapshot.sockPatterns);
    if (snapshot.sockStyle) setSockStyle(snapshot.sockStyle);
    if (snapshot.braceletDesign) setBraceletDesign(snapshot.braceletDesign);
    if (snapshot.sequinDesign) setSequinDesign(snapshot.sequinDesign);
    if (snapshot.intentionDesign) setIntentionDesign(snapshot.intentionDesign);
    if (snapshot.keychainDesign) setKeychainDesign(snapshot.keychainDesign);
    if (snapshot.ringDesign) setRingDesign(snapshot.ringDesign);
    if (snapshot.plushBagDesign) setPlushBagDesign(snapshot.plushBagDesign);
    if (snapshot.plateDesign) setPlateDesign(snapshot.plateDesign);
    const drawingLayer = getDrawingLayerCanvas();
    const drawingCtx = drawingLayer.getContext("2d");
    drawingCtx.clearRect(0, 0, drawingLayer.width, drawingLayer.height);
    const drawingImage = new Image();
    const request = ++restoreSequence.current;
    drawingImage.onload = () => {
      if (request !== restoreSequence.current) return;
      drawingCtx.clearRect(0, 0, drawingLayer.width, drawingLayer.height);
      drawingCtx.drawImage(drawingImage, 0, 0, drawingLayer.width, drawingLayer.height);
      redrawCanvasLatestRef.current?.();
    };
    drawingImage.src = snapshot.drawing;
    setTimeout(() => {
      if (request === restoreSequence.current) skipNextHistoryCaptureRef.current = false;
    }, 200);
  };

  const handleUndo = () => {
    const nextIndex = historyIndexRef.current - 1;
    if (nextIndex >= 0) restoreHistorySnapshot(nextIndex);
  };

  const handleRedo = () => {
    const nextIndex = historyIndexRef.current + 1;
    if (nextIndex < historyRef.current.length) restoreHistorySnapshot(nextIndex);
  };

  // Export clean canvas image without selection handles or safe-zone guides
  const exportCleanDesignDataUrl = useCallback((forPrintProduction = true, designOnly = false) => {
    const canvas = getActiveCanvas() || compactCanvasRef.current;
    if (!canvas) return "";
    const exportCanvas = document.createElement("canvas");
    const scale = forPrintProduction ? 6 : 1;
    exportCanvas.width = canvas.width * scale;
    exportCanvas.height = canvas.height * scale;
    redrawCanvasOnTarget(exportCanvas, false, forPrintProduction, designOnly);
    if (!designOnly) return exportCanvas.toDataURL("image/png");

    // Trim transparent padding so print sheets contain only the customer's artwork.
    const ctx = exportCanvas.getContext("2d", { willReadFrequently: true });
    const { data } = ctx.getImageData(0, 0, exportCanvas.width, exportCanvas.height);
    let minX = exportCanvas.width;
    let minY = exportCanvas.height;
    let maxX = -1;
    let maxY = -1;
    for (let y = 0; y < exportCanvas.height; y++) {
      for (let x = 0; x < exportCanvas.width; x++) {
        if (data[(y * exportCanvas.width + x) * 4 + 3] < 8) continue;
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
    if (maxX < minX || maxY < minY) return "";

    const padding = Math.round(Math.max(maxX - minX + 1, maxY - minY + 1) * 0.035);
    minX = Math.max(0, minX - padding);
    minY = Math.max(0, minY - padding);
    maxX = Math.min(exportCanvas.width - 1, maxX + padding);
    maxY = Math.min(exportCanvas.height - 1, maxY + padding);
    const trimmedCanvas = document.createElement("canvas");
    trimmedCanvas.width = maxX - minX + 1;
    trimmedCanvas.height = maxY - minY + 1;
    trimmedCanvas.getContext("2d").drawImage(
      exportCanvas,
      minX,
      minY,
      trimmedCanvas.width,
      trimmedCanvas.height,
      0,
      0,
      trimmedCanvas.width,
      trimmedCanvas.height
    );
    return trimmedCanvas.toDataURL("image/png");
  }, [getActiveCanvas, redrawCanvasOnTarget]);

  // Open Post-Design Production Editor (/editor/:id equivalent)
  const handleOpenPostDesignEditor = () => {
    let url = exportCleanDesignDataUrl(true, true);
    if (!url && selectedProductId !== "license-plate") {
      url = exportCleanDesignDataUrl(true, false);
    }
    if (!url) {
      setDesignError("Add text, a photo, drawing, or sticker first before opening Edit & Print.");
      return;
    }
    setDesignError("");
    setEditingQueuedJob(null);
    setPreviewDataUrl(url);
    setShowPostEditorModal(true);
  };

  // Open Multi-Up Print Sheet Composer (/print & /batch-print equivalent)
  const handleOpenPrintSheetComposer = (overrideUrl = null, batchList = null) => {
    const url = overrideUrl || exportCleanDesignDataUrl(true, true);
    setPrintSheetInitUrl(url);
    setPrintSheetBatchItems(batchList);
    setShowPrintSheetModal(true);
  };

  const handleSaveCurrentCanvasToGallery = async () => {
    const imageDataUrl = exportCleanDesignDataUrl();
    if (!imageDataUrl) return null;
    return saveDesignToLocalGallery({
      imageDataUrl,
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
    });
  };

  // Cross-device Limited (1/Guest) & Per-Ticket Unlock Validator
  const reserveTicket = () => ticketAllowance({
    demo, guest: isGuestQrMode, limited: kioskLimitMode === "limited",
    signals: fetchLatestKioskSignals,
    previous: () => (isGuestQrMode && lastTicket(false)?.ticketNumber) || localStorage.getItem(LAST_GUEST_TICKET_KEY),
    deny: setDesignError,
  });

  const checkAndConsumeGuestCreationQuota = async () => {
    const commit = await reserveTicket();
    if (!commit) return false;
    commit();
    return true;
  };

  // 1-Click Send to Printer Queue (/print-station & /thank-you Ticket # workflow)
  const sendingRef = useRef(false);
  const handleSendToPrinterQueue = async () => {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setIsSendingToPrinter(true);
    setDesignError("");
    try {
      const send = async () => {
        const commit = await reserveTicket();
        if (!commit) return;
        const job = await enqueueNoveltyPrintJob({
          imageDataUrl: url,
          productId: selectedProduct.id,
          productTitle: selectedProduct.title,
          title: designTitle.trim() || undefined,
          mirror: selectedProductId === "custom-socks" && sockSheetConfig.mirrorMode,
          notes: description,
          requireRemote: guided,
        });
        setQueuedTicketJob(job);
        setShowGuestTicketModal(true);
        commit();
        if (guided) {
          const { id, ticketNumber, productTitle, status } = job;
          localStorage.setItem(ticketKey(demo), JSON.stringify({ id, ticketNumber, productTitle, status }));
        }
        saveDesignToLocalGallery({ id: job.id, imageDataUrl: url, imageUrl: job.imageUrl,
          productId: selectedProduct.id, productTitle: selectedProduct.title, title: job.title });
        if (!guided) setWaitingQueueCount(await fetchCrossDeviceWaitingQueueCount());
      };
      let url = exportCleanDesignDataUrl(true, true);
      if (!url && selectedProductId !== "license-plate") url = exportCleanDesignDataUrl(true, false);
      if (!url) {
        setDesignError("Add text or artwork before sending your design.");
        return;
      }
      if (isGuestQrMode && navigator.locks) await navigator.locks.request("novelty-ticket", send);
      else await send();
    } catch (error) {
      setDesignError("Could not confirm delivery. Check your connection or ask the print station for help.");
    } finally {
      sendingRef.current = false;
      setIsSendingToPrinter(false);
    }
  };

  // PIN-Gated Kiosk Section Lock
  const handleToggleSectionLock = () => {
    if (!effectiveSectionLocked) {
      requestOperatorPin("lock", () => {
        setSectionLocked(true);
        localStorage.setItem("nxtlvl-section-lock", "1");
        setDesignError("");
      });
    } else {
      requestOperatorPin("unlock", () => {
        setSectionLocked(false);
        setGuestQrUnlocked(true);
        localStorage.setItem("nxtlvl-section-lock", "0");
        setDesignError("");
      });
    }
  };

  // Toggle Limited (1/Guest) vs Unlimited Event Mode (requires PIN to switch back to Unlimited while locked)
  const handleToggleKioskLimitMode = () => {
    if (effectiveSectionLocked && kioskLimitMode === "limited") {
      requestOperatorPin("unlock", () => {
        setKioskLimitMode("unlimited");
        localStorage.setItem("nxtlvl-kiosk-limit-mode", "unlimited");
      });
      return;
    }
    setKioskLimitMode((curr) => {
      const next = curr === "unlimited" ? "limited" : "unlimited";
      localStorage.setItem("nxtlvl-kiosk-limit-mode", next);
      return next;
    });
  };

  const handleOpenPrintStation = () => {
    if (effectiveSectionLocked) {
      requestOperatorPin("unlock", () => {
        setShowPrintStationModal(true);
      });
      return;
    }
    setShowPrintStationModal(true);
  };

  // Live Cross-Device Print Queue Badge Sync (every 8s on operator studio)
  useEffect(() => {
    if (phoneUploadSession || isPhonePrintMode || isGuestQrMode) return undefined;
    let active = true;
    const syncCount = async () => {
      const count = await fetchCrossDeviceWaitingQueueCount();
      if (active) setWaitingQueueCount(count);
    };
    syncCount();
    const timer = setInterval(syncCount, 8000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [phoneUploadSession, isPhonePrintMode, isGuestQrMode]);

  // Global Studio Keyboard Shortcuts: Ctrl/Cmd+Z (Undo), Ctrl+Shift+Z/Ctrl+Y (Redo), Delete/Backspace, Arrow Nudge
  useEffect(() => {
    if (phoneUploadSession || isPhonePrintMode) return undefined;
    const onKeyDown = (e) => {
      const el = e.target;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT" ||
          el.isContentEditable)
      ) {
        return;
      }
      if (
        showModal ||
        isStickerPanelOpen ||
        (typeof document !== "undefined" && document.querySelector("dialog[open]"))
      ) {
        return;
      }
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
        return;
      }
      if ((e.key === "Delete" || e.key === "Backspace") && selectedLayerId) {
        e.preventDefault();
        deleteSelectedLayer();
        return;
      }
      if (
        selectedLayerId &&
        selectedDesignObject &&
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)
      ) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 2;
        const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
        const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
        updateSelectedObject({
          x: (selectedDesignObject.x || 0) + dx,
          y: (selectedDesignObject.y || 0) + dy,
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Generate / Submit
  const handleGenerate = () => {
    const url = exportCleanDesignDataUrl();
    if (!url) return;
    setPreviewDataUrl(url);
    setShowModal(true);
    setIsSubmitted(false);
  };

  const renderDollBodySizeControls = () => selectedProductId === "pillow-dolls" && (
    <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4" aria-label="Doll body size">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">Body Size</h3>
        <button type="button" onClick={() => setDollBodySize(DEFAULT_DOLL_BODY_SIZE)} className="text-xs font-semibold text-[#62baff] hover:text-white">Reset</button>
      </div>
      {[
        { key: "width", label: "Width", min: 12, max: 30 },
        { key: "height", label: "Height", min: 12, max: 28 },
      ].map(({ key, label, min, max }) => (
        <label key={key} className="mb-4 block last:mb-0">
          <span className="mb-2 flex justify-between text-sm text-white/70"><span>{label}</span><span className="text-white">{dollBodySize[key].toFixed(1)}&quot;</span></span>
          <input type="range" min={min} max={max} step="0.1" value={dollBodySize[key]} onChange={(event) => setDollBodySize((current) => ({ ...current, [key]: Number(event.target.value) }))} className="w-full accent-[#0099FF]" />
        </label>
      ))}
      <p className="mt-3 text-xs text-white/50">Adjust the doll template width and height in the preview.</p>
    </section>
  );

  const renderHatColorControls = () => selectedProductId === "trucker-hats" && (
    <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4" aria-label="Trucker hat colors">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold uppercase tracking-wide text-white">Hat colors</h3>
        <button type="button" onClick={() => setHatColors(DEFAULT_HAT_COLORS)} className="text-xs font-semibold text-[#62baff] hover:text-white">Reset</button>
      </div>
      <div className="grid gap-3">
        <label className="grid gap-1 text-xs text-white/70">Hat model
          <select value={hatModelId} onChange={(event) => setHatModelId(event.target.value)} className="rounded-lg border border-white/15 bg-[#040c18] px-2 py-2 text-xs text-white focus:border-[#0099FF] focus:outline-none">
            {CUSTOM_TRUCKER_HAT_CATALOG.models.map((model) => <option key={model.id} value={model.id}>{model.name}{model.sku ? ` · ${model.sku}` : ""}</option>)}
          </select>
        </label>
        {HAT_PARTS.map((part) => (
          <label key={part.id} className="flex items-center justify-between gap-3 text-xs text-white/80">
            <span>{part.label}</span>
            <span className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true" className="h-5 w-5 shrink-0 rounded-full border border-white/30" style={{ backgroundColor: HAT_COLOR_OPTIONS.find((option) => option.name === hatColors[part.id])?.hex }} />
              <select value={hatColors[part.id]} onChange={(event) => { setHatColors((current) => ({ ...current, [part.id]: event.target.value })); setActiveView((currentView) => (part.id === "strap" ? "back" : part.id === "mesh" ? (currentView === "left" || currentView === "right" || currentView === "back" ? currentView : "right") : (currentView === "left" || currentView === "right" ? currentView : "front"))); }} className="min-w-0 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none">
                {getAvailableHatColors(part.id, hatColors).map((option) => <option key={option.name} value={option.name}>{option.name}</option>)}
              </select>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-white/45">Illustrative palette. Supplier color combinations are not yet confirmed.</p>
    </section>
  );

  const addHatCatalogItem = (item) => {
    if (!item?.image) return;
    const compatible = item.compatibleModels;
    if (Array.isArray(compatible) && !compatible.includes(hatModelId)) {
      setDesignError(`${item.name} is not listed as compatible with the selected hat model.`);
      return;
    }
    if (item.maxQuantity && uploadedImages.filter((entry) => entry.catalogId === item.id).length >= item.maxQuantity) {
      setDesignError(`This item has a maximum quantity of ${item.maxQuantity}.`);
      return;
    }
    if (item.maxPerDesign && uploadedImages.filter((entry) => entry.category === item.category).length >= item.maxPerDesign) {
      setDesignError(`${item.category || "This accessory"} can only be added ${item.maxPerDesign || 1} time${(item.maxPerDesign || 1) === 1 ? "" : "s"}.`);
      return;
    }
    setDesignError("");
    const image = new Image();
    image.onload = () => {
      const canvas = compactCanvasRef.current || getActiveCanvas();
      const maxSize = item.maxDisplaySize || 132;
      const ratio = image.naturalWidth / image.naturalHeight || 1;
      const width = ratio >= 1 ? maxSize : maxSize * ratio;
      const height = ratio >= 1 ? maxSize / ratio : maxSize;
      const view = normalizeHatView(activeView);
      const isChain = String(item.category || "").toLowerCase().includes("chain");
      const center = getHatViewPlacementCenter(canvas, view, isChain);
      // Keep small accessories separate from the main front patch.
      const anchors = { Pins: [-58, 24], Charms: [56, 20], Bows: [48, -12] };
      const offset = anchors[item.category];
      if (offset) {
        center.x += offset[0];
        center.y += offset[1];
      }
      const entry = { id: `hat-item-${item.id}-${Date.now()}`, catalogId: item.id, productId: item.productId, name: item.name, category: item.category, price: item.price, imgObj: image, source: item.image, x: center.x - width / 2, y: center.y - height / 2, width, height, rotation: 0, opacity: 1, visible: true, zIndex: getNextDesignZIndex(), hatView: view, hatSafeArea: (CUSTOM_TRUCKER_HAT_CATALOG.models.find((entry) => entry.id === hatModelId)?.designAreas?.[view]) || null };
      setUploadedImages(current => [
        ...current.filter(layer => !isChain || layer.category !== item.category || layer.hatView !== view), entry
      ]);
      setSelectedLayerId(entry.id);
      setTool("select");
    };
    image.onerror = () => setDesignError(`Could not load ${item.name}. Check its catalog image path.`);
    image.src = item.image;
  };

  const saveTruckerHatDraft = () => {
    const draft = {
      modelId: hatModelId,
      colors: hatColors,
      activeView,
      layers,
      images: uploadedImages.filter((item) => item.catalogId || item.hatView).map(({ imgObj, sourceData, source, ...item }) => ({ ...item, source: sourceData || source || null })),
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem("nxtlvl-trucker-hat-design-v1", JSON.stringify(draft));
    setDesignError("Draft saved on this device.");
  };
  const loadTruckerHatDraft = async () => {
    try {
      const draft = JSON.parse(localStorage.getItem("nxtlvl-trucker-hat-design-v1") || "null");
      if (!draft) { setDesignError("No saved hat draft was found on this device."); return; }
      setHatModelId(draft.modelId || hatModelId);
      setHatColors({ ...DEFAULT_HAT_COLORS, ...(draft.colors || {}) });
      setActiveView(["front", "right", "back", "left"].includes(draft.activeView) ? draft.activeView : "front");
      setLayers(Array.isArray(draft.layers) ? draft.layers : []);
      const restoredImages = await Promise.all((draft.images || []).map((item) => new Promise((resolve) => {
        if (!item.source) { resolve(null); return; }
        const imgObj = new Image();
        imgObj.onload = () => resolve({ ...item, imgObj, sourceData: item.source.startsWith("data:") ? item.source : undefined, source: item.source.startsWith("data:") ? undefined : item.source });
        imgObj.onerror = () => resolve(null);
        imgObj.src = item.source;
      })));
      setUploadedImages((current) => [...current.filter((item) => !item.hatView && !item.catalogId), ...restoredImages.filter(Boolean)]);
      setDesignError("Saved hat draft loaded.");
    } catch (error) {
      setDesignError("Could not load the saved hat draft. Its data may be incomplete.");
    }
  };

  const renderPlateCanvasOverlayBanner = () => {
    if (selectedProductId !== "license-plate" || advancedProductPreview) return null;
    const hasRegDecals =
      plateDesign.category === "Modern US (50 States)" &&
      ["CA", "MA", "NH", "NY", "TX", "FL", "CO", "AZ", "HI", "NC", "CT", "AL", "AR", "DE", "AK", "DC", "GA", "ID", "KS", "KY", "LA", "ME"].includes(plateDesign.usStateCode);
    if (!activePlateTextKey) {
      return (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="pointer-events-none absolute left-1/2 top-2 z-20 flex max-w-[94%] -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#0099FF]/35 bg-[#051224]/88 px-3 py-1 text-[10px] font-bold text-[#93c5fd] shadow-lg backdrop-blur-md"
        >
          <Type className="h-3 w-3 shrink-0 text-[#38bdf8]" />
          <span className="truncate">
            {plateDesign.category === "Modern US (50 States)"
              ? hasRegDecals
                ? "Click the Plate Number or Date sticker on the plate to edit"
                : "Click the Plate Number on the plate to edit"
              : "Click any text on the plate (Top, Main, or Bottom) to edit"}
          </span>
        </div>
      );
    }
    const isDecalKey = activePlateTextKey === "regCounty" || activePlateTextKey === "regMonth" || activePlateTextKey === "regYear";
    const zoneLabel =
      activePlateTextKey === "regCounty"
        ? plateDesign.usStateCode === "WY" ? "Left Side Number" : "County Sticker"
        : activePlateTextKey === "regMonth"
        ? "Month Sticker"
        : activePlateTextKey === "regYear"
        ? "Date / Year Sticker"
        : activePlateTextKey === "top"
        ? "Top Text"
        : activePlateTextKey === "bottom"
        ? "Bottom Text"
        : "Main Plate Text";
    return (
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute left-1/2 top-2 z-20 flex max-w-[95%] -translate-x-1/2 items-center gap-2 rounded-full border border-[#38bdf8] bg-[#0099FF]/92 px-3 py-1 text-[10px] font-extrabold text-white shadow-[0_6px_22px_rgba(0,153,255,0.45)] backdrop-blur-md"
      >
        <span className="truncate">
          {isDecalKey ? `✎ Editing ${zoneLabel}` : `✎ Editing ${zoneLabel} · Drag on plate to move`}
        </span>
        <button
          type="button"
          onClick={() => setActivePlateTextKey(null)}
          className="shrink-0 rounded-full bg-[#051224]/85 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white hover:bg-[#051224]"
        >
          Done
        </button>
      </div>
    );
  };

  const renderPlateInlineTextBar = () => {
    if (selectedProductId !== "license-plate" || advancedProductPreview) return null;
    const hasCountyDecal =
      plateDesign.category === "Modern US (50 States)" && ["KS", "KY", "WY"].includes(plateDesign.usStateCode);
    const hasMonthDecal = false;
    const hasYearDecal = false;
    const isSplitDateState = false;
    const defaultMonthVal =
      plateDesign.usStateCode === "MA" || plateDesign.usStateCode === "AL"
        ? "FEB"
        : plateDesign.usStateCode === "CA" || plateDesign.usStateCode === "KS"
        ? "MAR"
        : plateDesign.usStateCode === "CO" || plateDesign.usStateCode === "KY"
        ? "11"
        : plateDesign.usStateCode === "AZ"
        ? "FLT"
        : plateDesign.usStateCode === "HI"
        ? "JAN"
        : plateDesign.usStateCode === "AK" || plateDesign.usStateCode === "ME"
        ? "OCT"
        : plateDesign.usStateCode === "AR"
        ? "6"
        : plateDesign.usStateCode === "ID"
        ? "8"
        : plateDesign.usStateCode === "LA"
        ? "APR"
        : plateDesign.usStateCode === "IN"
        ? "10-28"
        : plateDesign.usStateCode === "DC"
        ? ""
        : "2";
    const defaultYearVal =
      ["MA", "CO", "NC", "AL", "AR", "AK", "ID", "IN", "IA"].includes(plateDesign.usStateCode)
        ? "26"
        : plateDesign.usStateCode === "IL"
        ? "08-26"
        : plateDesign.usStateCode === "KS"
        ? "03"
        : plateDesign.usStateCode === "KY"
        ? "98"
        : plateDesign.usStateCode === "LA"
        ? "12"
        : plateDesign.usStateCode === "ME"
        ? "04"
        : plateDesign.usStateCode === "GA"
        ? "1788"
        : plateDesign.usStateCode === "DC"
        ? ""
        : plateDesign.usStateCode === "DE"
        ? "1787"
        : plateDesign.usStateCode === "CT"
        ? ""
        : plateDesign.usStateCode === "NY"
        ? "1788"
        : plateDesign.usStateCode === "TX" || plateDesign.usStateCode === "FL"
        ? "1845"
        : "2026";
    const defaultYearBgVal =
      plateDesign.usStateCode === "MA"
        ? "#d9ad07"
        : plateDesign.usStateCode === "CA"
        ? "#14b8a6"
        : plateDesign.usStateCode === "CO"
        ? "#eab308"
        : plateDesign.usStateCode === "AZ" || plateDesign.usStateCode === "HI"
        ? "#09090b"
        : plateDesign.usStateCode === "NC"
        ? "#14a8a2"
        : plateDesign.usStateCode === "AL"
        ? "#c92a2a"
        : plateDesign.usStateCode === "CT"
        ? "#182d6b"
        : plateDesign.usStateCode === "AR" || plateDesign.usStateCode === "ME"
        ? "#dc2626"
        : plateDesign.usStateCode === "AK"
        ? "#e6eff5"
        : plateDesign.usStateCode === "ID" || plateDesign.usStateCode === "DC"
        ? "#f1f5f9"
        : plateDesign.usStateCode === "IL" || plateDesign.usStateCode === "KS"
        ? "#facc15"
        : plateDesign.usStateCode === "IA"
        ? "#0b2278"
        : plateDesign.usStateCode === "KY"
        ? "#0a429e"
        : plateDesign.usStateCode === "LA"
        ? "#eef1f5"
        : "#dfc053";

    const isUsStateMode = plateDesign.category === "Modern US (50 States)";

    // Clean 1-tap quick picker before clicking the plate (US 50 States lock State Name & Tagline!)
    if (!activePlateTextKey) {
      const quickRows = [
        ...(!isUsStateMode ? [["top", "Top", plateDesign.top || "Add top text"]] : []),
        ["main", isUsStateMode ? "Plate #" : "Main", plateDesign.main || "Add plate #"],
        ...(hasYearDecal
          ? [["regYear", "Date", (plateDesign.regYear !== undefined ? plateDesign.regYear : defaultYearVal) || "None"]]
          : []),
        ...(hasCountyDecal
          ? [["regCounty", plateDesign.usStateCode === "WY" ? "Left #" : "County", (plateDesign.regCounty !== undefined ? plateDesign.regCounty : (plateDesign.usStateCode === "WY" ? "15" : plateDesign.usStateCode === "KY" ? "MARSHALL" : "JO")) || "None"]]
          : []),
        ...(hasMonthDecal
          ? [["regMonth", "Month", (plateDesign.regMonth !== undefined ? plateDesign.regMonth : defaultMonthVal) || "None"]]
          : []),
        ...(!isUsStateMode ? [["bottom", "Bottom", plateDesign.bottom || "Add bottom text"]] : []),
      ];
      return (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#0099FF]/30 bg-[#051224]/90 px-3 py-2.5"
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#7dd3fc]">
            <Type className="h-3.5 w-3.5 shrink-0" />
            <span>{isUsStateMode ? "Click Plate # on the plate to edit:" : "Click a word on the plate to edit:"}</span>
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {quickRows.map(([k, label, val]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setActivePlateTextKey(k);
                  setTimeout(() => plateInlineInputRef.current?.focus({ preventScroll: true }), 35);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0099FF]/45 bg-[#0099FF]/15 px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#0099FF]/30"
              >
                <span className="text-[9px] uppercase tracking-wider text-[#7dd3fc]">{label}:</span>
                <span className="max-w-[120px] truncate">{val}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    const key = activePlateTextKey;
    const isDecalKey = key === "regCounty" || key === "regMonth" || key === "regYear";
    const tabItems = [
      ...(!isUsStateMode ? [["top", "Top"]] : []),
      ["main", isUsStateMode ? "Plate #" : "Main"],
      ...(hasYearDecal ? [["regYear", "Date"]] : []),
      ...(hasCountyDecal ? [["regCounty", plateDesign.usStateCode === "WY" ? "Left #" : "County"]] : []),
      ...(hasMonthDecal ? [["regMonth", "Month"]] : []),
      ...(!isUsStateMode ? [["bottom", "Bottom"]] : []),
    ];

    if (isDecalKey) {
      const isCounty = key === "regCounty";
      const isMonth = key === "regMonth";
      const val =
        plateDesign[key] !== undefined
          ? plateDesign[key]
          : isCounty
          ? (plateDesign.usStateCode === "WY" ? "15" : plateDesign.usStateCode === "KY" ? "MARSHALL" : "JO")
          : isMonth
          ? defaultMonthVal
          : defaultYearVal;
      const colorKey = isCounty ? "regCountyColor" : isMonth ? "regMonthColor" : "regYearColor";
      const defaultColor = isCounty
        ? plateDesign.usStateCode === "WY"
          ? "#051d63"
          : "#0b0d12"
        : isMonth
        ? plateDesign.usStateCode === "MA"
          ? "#b8141a"
          : plateDesign.usStateCode === "CA"
          ? "#163b8c"
          : "#275d38"
        : plateDesign.usStateCode === "FL"
        ? "#244c2e"
        : plateDesign.usStateCode === "NY" || plateDesign.usStateCode === "TX"
        ? "#284b86"
        : "#111827";
      const quickOptions = isCounty
        ? plateDesign.usStateCode === "WY"
          ? ["15", "1", "2", "3", "7", "11", "22", "23"]
          : plateDesign.usStateCode === "KY"
          ? ["MARSHALL", "JEFFERSON", "FAYETTE", "KENTON", "BOONE", "WARREN"]
          : ["JO", "SG", "WY", "SN", "DG", "LV", "RL"]
        : isMonth
        ? ["NH", "CO", "AR", "ID", "KY"].includes(plateDesign.usStateCode)
          ? ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]
          : plateDesign.usStateCode === "AZ"
          ? ["FLT", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
          : ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
        : ["MA", "CO", "NC", "AL", "CT", "AR", "AK", "ID", "DC", "IN", "IA", "KS", "KY", "LA", "ME"].includes(plateDesign.usStateCode)
        ? ["04", "12", "98", "03", "24", "25", "26", "27", "28"]
        : plateDesign.usStateCode === "DE"
        ? ["1787", "2026", "2025", "2024", "2000", "1999"]
        : plateDesign.usStateCode === "IL"
        ? ["08-26", "08-25", "01-26", "12-26", "08-18"]
        : plateDesign.usStateCode === "AZ"
        ? ["PERM", "2024", "2025", "2026", "2027", "2028"]
        : plateDesign.usStateCode === "NY" || plateDesign.usStateCode === "GA"
        ? ["1788", "2026", "2025", "2024", "2000", "1999"]
        : plateDesign.usStateCode === "TX" || plateDesign.usStateCode === "FL"
        ? ["1845", "2026", "2025", "2024", "2000", "1999"]
        : ["2024", "2025", "2026", "2027", "2028", "2012"];

      return (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="mt-3 flex flex-col gap-2.5 rounded-2xl border-2 border-[#0099FF] bg-[#051224]/95 p-3 shadow-[0_10px_30px_rgba(0,153,255,0.28)]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 rounded-full bg-white/5 p-0.5">
              {tabItems.map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setActivePlateTextKey(k);
                    setTimeout(() => plateInlineInputRef.current?.focus({ preventScroll: true }), 25);
                  }}
                  className={`rounded-full px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    key === k ? "bg-[#0099FF] text-white shadow" : "text-white/65 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <input
              ref={plateInlineInputRef}
              type="text"
              aria-label={isMonth ? "Edit registration month" : "Edit registration date or year"}
              maxLength={isCounty ? (plateDesign.usStateCode === "WY" ? 4 : 14) : 6}
              value={val}
              onChange={(e) =>
                setPlateDesign((current) => ({ ...current, [key]: e.target.value.toUpperCase() }))
              }
              placeholder={isCounty ? (plateDesign.usStateCode === "WY" ? "Left # (e.g. 15, 2, 23)…" : "County (e.g. JO, SG)…") : isMonth ? "Month (e.g. FEB, MAR, 2)…" : "Year (e.g. 03, 26, 2026)…"}
              className="min-w-[130px] flex-1 rounded-xl border border-[#38bdf8]/65 bg-[#030a14] px-3 py-2 text-xs sm:text-sm font-bold text-white focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#0099FF]/40"
            />

            <button
              type="button"
              onClick={() => setActivePlateTextKey(null)}
              className="rounded-full border border-[#38bdf8]/40 bg-[#0099FF]/20 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#0099FF]/35"
            >
              Done
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2">
            {quickOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setPlateDesign((current) => ({ ...current, [key]: opt }))}
                className={`rounded-md border px-2 py-1 text-[10px] font-bold transition-colors ${
                  val === opt
                    ? "border-[#0099FF] bg-[#0099FF] text-white"
                    : "border-white/15 bg-[#030a14] text-white/75 hover:border-[#0099FF]/50 hover:text-white"
                }`}
              >
                {opt}
              </button>
            ))}

            <label className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#030a14] px-2 py-1 text-[10px] font-semibold text-white/80 cursor-pointer">
              <span>Text</span>
              <input
                type="color"
                value={plateDesign[colorKey] || defaultColor}
                onChange={(e) => setPlateDesign((current) => ({ ...current, [colorKey]: e.target.value }))}
                className="h-4 w-5 cursor-pointer bg-transparent border-0"
              />
            </label>

            {!isMonth && !isCounty && !isSplitDateState && (
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#030a14] px-2 py-1 text-[10px] font-semibold text-white/80 cursor-pointer">
                <span>Sticker</span>
                <input
                  type="color"
                  value={plateDesign.regYearBg || defaultYearBgVal}
                  onChange={(e) => setPlateDesign((current) => ({ ...current, regYearBg: e.target.value }))}
                  className="h-4 w-5 cursor-pointer bg-transparent border-0"
                />
              </label>
            )}

            <button
              type="button"
              onClick={() => setPlateDesign((current) => ({ ...current, [key]: "" }))}
              className="ml-auto rounded-lg border border-red-400/30 bg-red-500/15 px-2.5 py-1 text-[10px] font-bold uppercase text-red-200 hover:bg-red-500/25"
            >
              Hide
            </button>
          </div>
        </div>
      );
    }

    const zoneLabel = key === "top" ? "Top Header" : key === "bottom" ? "Bottom Slogan" : "Main Plate Text";
    const sizeKey = `${key}Size`;
    const colorKey = `${key}Color`;
    const xKey = `${key}X`;
    const yKey = `${key}Y`;
    const currentSize = plateDesign[sizeKey] ?? 1;
    const currentColor = plateDesign[colorKey] || plateDesign.customTextColor || "#ffffff";
    const isOffset = Boolean(plateDesign[xKey] || plateDesign[yKey]);

    return (
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="mt-3 flex flex-col gap-2.5 rounded-2xl border-2 border-[#0099FF] bg-[#051224]/95 p-3 shadow-[0_10px_30px_rgba(0,153,255,0.28)]"
      >
        {/* Row 1: Line Switcher + Live Text Input (Stays Below Canvas -> Zero Jump!) */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-full bg-white/5 p-0.5">
            {tabItems.map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setActivePlateTextKey(k);
                  setTimeout(() => plateInlineInputRef.current?.focus({ preventScroll: true }), 25);
                }}
                className={`rounded-full px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  key === k ? "bg-[#0099FF] text-white shadow" : "text-white/65 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <input
            ref={plateInlineInputRef}
            type="text"
            aria-label={`Edit ${zoneLabel}`}
            maxLength={key === "main" ? 14 : 28}
            value={plateDesign[key] || ""}
            onChange={(e) => setPlateDesign((current) => ({ ...current, [key]: key === "main" ? e.target.value.toUpperCase() : e.target.value }))}
            placeholder={key === "main" ? "Type main plate text…" : key === "top" ? "Type top header…" : "Type bottom slogan…"}
            className="min-w-[160px] flex-1 rounded-xl border border-[#38bdf8]/65 bg-[#030a14] px-3 py-2 text-xs sm:text-sm font-bold text-white focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#0099FF]/40"
          />

          <button
            type="button"
            onClick={() => setActivePlateTextKey(null)}
            className="rounded-full border border-[#38bdf8]/40 bg-[#0099FF]/20 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#0099FF]/35"
            title="Finish editing this text"
          >
            Done
          </button>
        </div>

        {/* Row 2: Full Styling Controls (Pre-Designed & US 50 States) */}
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-2">
          <select
            aria-label="Plate font"
            value={plateDesign.font}
            onChange={(e) => setPlateDesign((current) => ({ ...current, font: e.target.value }))}
            className="rounded-lg border border-white/15 bg-[#030a14] px-2.5 py-1.5 text-[11px] font-semibold text-white"
          >
            {PLATE_OPTIONS.fonts.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>

          <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#030a14] px-2.5 py-1 text-[11px] font-semibold text-white/80 cursor-pointer" title="Text color">
            <span>Color</span>
            <input
              type="color"
              value={currentColor}
              onChange={(e) => setPlateDesign((current) => ({ ...current, [colorKey]: e.target.value }))}
              className="h-5 w-5 cursor-pointer bg-transparent border-0"
            />
          </label>

          <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#030a14] px-2 py-1 text-[11px] font-bold text-white/80">
            <button
              type="button"
              onClick={() => setPlateDesign((current) => ({ ...current, [sizeKey]: Math.max(0.55, Number(((current[sizeKey] ?? 1) - 0.1).toFixed(2))) }))}
              className="rounded px-1.5 py-0.5 hover:bg-white/10"
              title="Smaller text"
            >
              A−
            </button>
            <input
              type="range"
              min="0.55"
              max="1.5"
              step="0.05"
              value={currentSize}
              onChange={(e) => setPlateDesign((current) => ({ ...current, [sizeKey]: Number(e.target.value) }))}
              className="w-16 sm:w-20 accent-[#0099FF]"
            />
            <span className="min-w-[34px] text-center text-[10px] text-[#63baff]">{Math.round(currentSize * 100)}%</span>
            <button
              type="button"
              onClick={() => setPlateDesign((current) => ({ ...current, [sizeKey]: Math.min(1.5, Number(((current[sizeKey] ?? 1) + 0.1).toFixed(2))) }))}
              className="rounded px-1.5 py-0.5 hover:bg-white/10"
              title="Larger text"
            >
              A+
            </button>
          </div>

          <div className="inline-flex items-center gap-0.5 rounded-lg border border-white/15 bg-[#030a14] p-0.5 text-[10px] font-bold">
            {["left", "center", "right"].map((al) => (
              <button
                key={al}
                type="button"
                onClick={() => setPlateDesign((current) => ({ ...current, alignment: al }))}
                className={`rounded-md px-2 py-1 uppercase ${plateDesign.alignment === al ? "bg-[#0099FF] text-white" : "text-white/60 hover:text-white"}`}
              >
                {al[0]}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#030a14] px-2.5 py-1.5 text-[11px] font-semibold text-white/80 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(plateDesign.emboss)}
              onChange={(e) => setPlateDesign((current) => ({ ...current, emboss: e.target.checked }))}
              className="accent-[#0099FF]"
            />
            <span>3D</span>
          </label>

          {isOffset && (
            <button
              type="button"
              onClick={() => setPlateDesign((current) => ({ ...current, [xKey]: 0, [yKey]: 0 }))}
              className="rounded-lg border border-[#0099FF]/40 bg-[#0099FF]/15 px-2.5 py-1.5 text-[10px] font-bold uppercase text-[#7dd3fc] hover:bg-[#0099FF]/25"
            >
              Re-center
            </button>
          )}

          <button
            type="button"
            onClick={() => setPlateDesign((current) => ({ ...current, [key]: "" }))}
            className="ml-auto rounded-lg border border-red-400/30 bg-red-500/15 px-2.5 py-1.5 text-[10px] font-bold uppercase text-red-200 hover:bg-red-500/25"
          >
            Clear
          </button>
        </div>
      </div>
    );
  };

  const renderProductViewControls = () => {
    if (selectedProductId === "license-plate") return null;
    const keychain = selectedProductId === "laser-keychains";
    const isTwoViewProduct = keychain || ["pillow-dolls", "sequence-pillows", "intention-bracelets"].includes(selectedProductId);
    const views = isTwoViewProduct
      ? [["front", "Front"], ["back", "Back"]]
      : ["trucker-hats", "hats-beanies", "custom-socks", "custom-bracelets"].includes(selectedProductId)
        ? [["front", "Front"], ["right", "Right"], ["back", "Back"], ["left", "Left"]]
        : [["front", "Front"], ["side", "Side"], ["back", "Back"]];
    const currentViewKey = keychain ? keychainDesign.activeSide.toLowerCase() : isTwoViewProduct ? normalizePillowDollView(activeView) : activeView;
    const selectView = view => {
      if (keychain) setKeychainDesign(current => ({ ...current, activeSide: view === "back" ? "Back" : "Front" }));
      setActiveView(view);
    };
    return <div className="absolute bottom-2.5 sm:bottom-3 left-1/2 z-30 flex max-w-[calc(100%-16px)] -translate-x-1/2 items-center gap-0.5 sm:gap-1 rounded-full border border-[#168fff]/35 bg-[#061426]/95 p-1 sm:p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md" role="group" aria-label={`${selectedProduct.title} view`}>
      {views.map(([view, label]) => <button key={view} type="button" onClick={() => selectView(view)} aria-pressed={currentViewKey === view} className={`whitespace-nowrap rounded-full px-2.5 sm:px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wide transition-colors ${currentViewKey === view ? "bg-[#087fc4] text-white shadow-[0_0_12px_rgba(0,153,255,0.25)]" : "text-white/65 hover:bg-white/10 hover:text-white"}`}>{label}</button>)}
  </div>;
  };

  const renderTruckerHatBuilder = (forcedStep = null) => {
    if (selectedProductId !== "trucker-hats") return null;
    const builderStep = forcedStep || hatBuilderStep;
    const groups = ["patches", "chains", "charms", "pins", "bows", "accents"];
    const items = builderStep === "patches" ? CUSTOM_TRUCKER_HAT_CATALOG.patches : groups.slice(1).flatMap((key) => CUSTOM_TRUCKER_HAT_CATALOG.accessories[key] || []);
    const visibleItems = items.filter((item) => (hatCatalogFilter === "all" || item.category === hatCatalogFilter) && `${item.name} ${item.category || ""}`.toLowerCase().includes(hatCatalogSearch.toLowerCase()));
    const model = CUSTOM_TRUCKER_HAT_CATALOG.models.find((entry) => entry.id === hatModelId) || {};
    const selectedItems = uploadedImages.filter((entry) => entry.catalogId);
    const total = getTruckerHatPrice(model, selectedItems, []);
    return <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4" aria-label="Trucker hat builder">
      {!forcedStep && <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hat builder steps">
        {[ ["hat", "Hat"], ["patches", "Patches"], ["accessories", "Accessories"], ["review", "Review"] ].map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={builderStep === id} onClick={() => setHatBuilderStep(id)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${builderStep === id ? "border-[#0099FF] bg-[#0099FF]/20 text-white" : "border-white/10 bg-white/5 text-white/65 hover:text-white"}`}>{label}</button>)}
      </div>}
      {builderStep === "hat" && <div className="mt-3 space-y-2 text-xs text-white/65"><p>Choose the hat model and part colors above. Switch views to design each side.</p></div>}
      {(builderStep === "patches" || builderStep === "accessories") && <div className="mt-3 space-y-3">
        <div className="flex gap-2"><input value={hatCatalogSearch} onChange={(event) => setHatCatalogSearch(event.target.value)} placeholder={`Search ${builderStep}…`} className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#040c18] px-3 py-2 text-xs text-white placeholder:text-white/35"/><select value={hatCatalogFilter} onChange={(event) => setHatCatalogFilter(event.target.value)} className="max-w-32 rounded-lg border border-white/10 bg-[#040c18] px-2 py-2 text-xs text-white"><option value="all">All categories</option>{[...new Set(items.map((item) => item.category).filter(Boolean))].map((category) => <option key={category} value={category}>{category}</option>)}</select></div>
        {visibleItems.length ? <div className="grid max-h-[290px] sm:max-h-none grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2 overflow-y-auto pr-1 custom-scrollbar">{visibleItems.map((item) => <button key={item.id} type="button" aria-pressed={selectedItems.some(layer => layer.catalogId===item.id && layer.hatView===activeView)} onClick={() => addHatCatalogItem(item)} className="rounded-xl border border-white/10 bg-[#040c18] p-2 text-left hover:border-[#0099FF]/60"><img src={item.image} alt="" className="mb-1.5 h-16 sm:h-20 w-full object-contain"/><span className="block truncate text-[11px] sm:text-xs font-semibold text-white">{item.name}</span><span className="text-[10px] text-white/45">{item.price == null ? "Included" : `${CUSTOM_TRUCKER_HAT_CATALOG.currency} ${Number(item.price).toFixed(2)}`}</span></button>)}</div> : <div className="rounded-xl border border-dashed border-white/15 px-3 py-4 text-center"><p className="text-xs font-semibold text-white/75">{"No matches. Try another search or category."}</p></div>}
        {CUSTOM_TRUCKER_HAT_CATALOG.customLogoUploads && <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#0099FF]/40 bg-[#0099FF]/10 px-3 py-2 text-xs font-semibold text-white hover:bg-[#0099FF]/20"><Upload className="h-4 w-4 text-[#38adff]"/> Upload custom logo<input type="file" accept="image/*" className="hidden" onChange={(event) => { handlePhotoUpload(event); }} /></label>}
      </div>}
      {builderStep === "review" && <div className="mt-3 space-y-2 text-xs text-white/75"><p>Model: {model.name || "Select a hat model"} {model.sku ? `(${model.sku})` : ""}</p><p>Colors: {HAT_PARTS.map((part) => `${part.label}: ${hatColors[part.id]}`).join(" · ")}</p><div><p className="mb-1">Items: {uploadedImages.filter((entry) => entry.catalogId).length}</p>{uploadedImages.filter((entry) => entry.catalogId).map((entry) => <div key={entry.id} className="flex items-center justify-between gap-2 py-1"><span>{entry.name} · {entry.hatView}</span><span>{entry.price == null ? "Included" : `${CUSTOM_TRUCKER_HAT_CATALOG.currency} ${Number(entry.price).toFixed(2)}`}</span></div>)}</div>{total != null && <p className="rounded-lg border border-white/10 bg-[#040c18] p-3 font-bold text-white">{`Total: ${CUSTOM_TRUCKER_HAT_CATALOG.currency} ${total.toFixed(2)}`}</p>}<div className="flex flex-wrap gap-2"><button type="button" onClick={saveTruckerHatDraft} className="rounded-lg border border-[#0099FF]/40 bg-[#0099FF]/10 px-3 py-2 font-semibold text-white">Save design</button><button type="button" onClick={loadTruckerHatDraft} className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-semibold text-white">Load saved design</button><button type="button" onClick={() => { setUploadedImages((current) => current.filter((item) => !item.hatView && !item.catalogId)); setSelectedLayerId(null); }} className="rounded-lg border border-red-400/25 bg-red-400/10 px-3 py-2 font-semibold text-red-100">Remove hat items</button></div></div>}
      {designError && <p role="status" className="mt-2 text-[11px] text-[#7fc6ff]">{designError}</p>}
    </section>;
  };

  const renderBeanieColorControls = () => selectedProductId === "hats-beanies" && (
    <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4" aria-label="Beanie colors">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold uppercase tracking-wide text-white">Beanie colors</h3>
        <button type="button" onClick={() => setBeanieColors(DEFAULT_BEANIE_COLORS)} className="text-xs font-semibold text-[#62baff] hover:text-white">Reset</button>
      </div>
      <div className="grid gap-3">
        {BEANIE_PARTS.map((part) => (
          <label key={part.id} className="flex items-center justify-between gap-3 text-xs text-white/80">
            <span>{part.label}</span>
            <span className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true" className="h-5 w-5 shrink-0 rounded-full border border-white/30" style={{ backgroundColor: HAT_COLOR_OPTIONS.find((option) => option.name === beanieColors[part.id])?.hex }} />
              <select value={beanieColors[part.id]} onChange={(event) => setBeanieColors((current) => ({ ...current, [part.id]: event.target.value }))} className="min-w-0 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none">
                {getAvailableBeanieColors(part.id, beanieColors).map((option) => <option key={option.name} value={option.name}>{option.name}</option>)}
              </select>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-white/45">Preview palette. Final production availability will be confirmed by our team.</p>
    </section>
  );

  const updateSockColor = (part, color) => setSockColors((current) => {
    const next = { ...current };
    (sockTarget === "both" ? ["left", "right"] : [sockTarget]).forEach((side) => { next[side] = { ...next[side], [part]: color }; });
    return next;
  });
  const updateSockPattern = (updates) => setSockPatterns((current) => {
    const next = { ...current };
    (sockTarget === "both" ? ["left", "right"] : [sockTarget]).forEach((side) => { next[side] = { ...next[side], ...updates }; });
    return next;
  });
  const addSockPhoto = (src, name) => {
    const img = new Image();
    img.onload = () => {
      updateSockPattern({ enabled: true, source: { name, imgObj: img } });
      setDesignError("");
    };
    img.onerror = () => setDesignError("This photo could not be opened. Try a JPEG or PNG.");
    img.src = src;
  };
  const handleSockPatternUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => addSockPhoto(reader.result, file.name);
    reader.onerror = () => setDesignError("Unable to read this file. Choose another photo.");
    reader.readAsDataURL(file);
    event.target.value = "";
  };
  const handleSequinArtworkUpload = (file, key) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => setSequinDesign((current) => ({ ...current, [key]: { id: `${Date.now()}-${Math.random()}`, name: file.name, imgObj: img } }));
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };
  const renderSockControls = (activeSection = null) => selectedProductId === "custom-socks" && (() => {
    const showColors = !activeSection || activeSection === "Sock Color";
    const showPattern = !activeSection || activeSection === "Pattern" || activeSection === "8.5×14 Print Sheet";
    const showLegalSheet = !activeSection || activeSection === "8.5×14 Print Sheet" || activeSection === "Pattern";
    const sides = sockTarget === "both" ? ["left", "right"] : [sockTarget];
    const pattern = sockPatterns[sides[0]];
    const mixedPatterns = sides.length === 2 && sockPatterns.left.source?.name !== sockPatterns.right.source?.name;
    return <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white" aria-label="Custom sock options">
      <h3 className="text-sm font-bold uppercase tracking-wide">Sock customization</h3>
      <div className="mt-4 grid gap-3">
        <label className="flex items-center justify-between gap-3 text-xs text-white/80">Sock style
          <select value={sockStyle} onChange={(event) => setSockStyle(event.target.value)} className="rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none">
            {SOCK_STYLES.map((style) => <option key={style}>{style}</option>)}
          </select>
        </label>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Customize which sock">
          {[["both", "Both socks"], ["left", "Left sock"], ["right", "Right sock"]].map(([value, label]) => <button key={value} type="button" onClick={() => setSockTarget(value)} aria-pressed={sockTarget === value} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${sockTarget === value ? "border-[#0099FF] bg-[#0099FF]/20 text-white" : "border-white/15 text-white/65 hover:bg-white/10"}`}>{label}</button>)}
        </div>
        {showColors && SOCK_PARTS.map((part) => {
          const selected = sockColors[sides[0]][part];
          const mixed = sides.length === 2 && selected !== sockColors.right[part];
          const permitted = SOCK_COLOR_AVAILABILITY.byPart[part];
          return <label key={part} className="flex items-center justify-between gap-3 text-xs text-white/80">
            <span className="capitalize">{part}</span>
            <span className="flex items-center gap-2">
              {!mixed && <span aria-hidden="true" className="h-5 w-5 rounded-full border border-white/30" style={{ backgroundColor: HAT_COLOR_OPTIONS.find((option) => option.name === selected)?.hex }} />}
              <select value={mixed ? "" : selected} onChange={(event) => updateSockColor(part, event.target.value)} className="rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none">
                {mixed && <option value="" disabled>Mixed</option>}
                {HAT_COLOR_OPTIONS.filter((option) => !permitted || permitted.includes(option.name)).map((option) => <option key={option.name} value={option.name}>{option.name}</option>)}
              </select>
            </span>
          </label>;
        })}
      </div>
      {showPattern && <div className="mt-4 border-t border-white/10 pt-4">
        <div className="flex items-center justify-between gap-3"><h4 className="text-xs font-bold uppercase tracking-wide">Repeat pattern &amp; Slide to Multiply</h4><button type="button" onClick={() => updateSockPattern({ enabled: false })} className="text-xs text-[#62baff] hover:text-white">Remove</button></div>
        {/* Instant Slide-to-Multiply Control (matches nextleveltattoos.org /socks) */}
        <div className="mt-3 rounded-xl border border-[#0099FF]/30 bg-[#040c18] p-3">
          <label className="grid gap-1.5 text-xs font-bold text-[#9ed6ff]">
            <span className="flex items-center justify-between">
              <span>Slide to Multiply (Face / Photo Density)</span>
              <span className="text-white">
                {pattern.enabled ? `${Math.max(1, Math.round(190 / Math.max(24, pattern.size)))}× Grid` : "Off (1×)"}
              </span>
            </span>
            <input
              type="range"
              min="1"
              max="7"
              step="1"
              value={pattern.enabled ? Math.min(7, Math.max(2, Math.round(190 / Math.max(24, pattern.size)))) : 1}
              onChange={(e) => {
                const mult = Number(e.target.value);
                if (mult <= 1) {
                  updateSockPattern({ enabled: false });
                  return;
                }
                const nextSize = Math.max(24, Math.round(180 / mult));
                const chosenCanvasImg = selectedImage || uploadedImages[uploadedImages.length - 1];
                const nextSource =
                  pattern.source ||
                  (chosenCanvasImg?.imgObj
                    ? { name: chosenCanvasImg.name || "Canvas Photo", imgObj: chosenCanvasImg.imgObj }
                    : { name: "Next Level Star Motif", imgObj: getDefaultSockStarTileImg() });
                updateSockPattern({
                  enabled: true,
                  source: nextSource,
                  size: nextSize,
                  spacing: Math.max(8, Math.round(nextSize * 0.25)),
                });
              }}
              className="w-full accent-[#0099FF]"
            />
          </label>
        </div>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button type="button" onClick={() => sockPatternInputRef.current?.click()} className="rounded-lg border border-[#0099FF]/40 bg-[#0099FF]/15 px-3 py-2 text-xs font-semibold text-white hover:bg-[#0099FF]/25">Upload Tile Photo / Logo</button>
          <button
            type="button"
            disabled={!uploadedImages.length}
            onClick={() => {
              const chosen = selectedImage || uploadedImages[uploadedImages.length - 1];
              if (chosen?.imgObj) {
                updateSockPattern({ enabled: true, source: { name: chosen.name || "Canvas Cutout", imgObj: chosen.imgObj } });
              }
            }}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 disabled:opacity-35"
          >
            Tile Selected Head Cutout
          </button>
        </div>
        <p className="mt-2 truncate text-[11px] text-white/55">{mixedPatterns ? "Different images on each sock" : pattern.source?.name || "Slide above or upload a face/logo to multiply"}</p>
        {pattern.source && <div className="mt-3 grid gap-3">
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-xs text-white/75"><input type="checkbox" checked={sides.every((side) => sockPatterns[side].enabled)} onChange={(event) => updateSockPattern({ enabled: event.target.checked })} className="accent-[#0099FF]" /> Repeat on {sockTarget === "both" ? "both socks" : `${sockTarget} sock`}</label>
            <label className="flex items-center gap-2 text-xs text-white/75"><input type="checkbox" checked={pattern.brickOffset !== false} onChange={(event) => updateSockPattern({ brickOffset: event.target.checked })} className="accent-[#0099FF]" /> Stagger / Brick Tile Grid</label>
          </div>
          {[["size", "Fine Tile Size", 20, 180, "px"], ["spacing", "Tile Spacing", 0, 100, "px"], ["rotation", "Tile Rotation", -180, 180, "°"]].map(([key, label, min, max, unit]) => <label key={key} className="grid gap-1 text-xs text-white/70"><span className="flex justify-between"><span>{label}</span><span>{pattern[key]}{unit}</span></span><input type="range" min={min} max={max} value={pattern[key]} onChange={(event) => updateSockPattern({ [key]: Number(event.target.value) })} className="w-full accent-[#0099FF]" /></label>)}
        </div>}
      </div>}
      {showLegalSheet && <div className="mt-4 border-t border-white/10 pt-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wide text-[#63baff]">8.5&quot; × 14&quot; Legal Sublimation Sheet</h4>
          <button
            type="button"
            onClick={() => setSockSheetConfig((c) => ({ ...c, sheetMode: !c.sheetMode }))}
            className={`rounded-full border px-3 py-1 text-[11px] font-bold ${sockSheetConfig.sheetMode ? "border-emerald-400 bg-emerald-500/20 text-emerald-200" : "border-white/15 bg-white/5 text-white/75"}`}
          >
            {sockSheetConfig.sheetMode ? "✓ 8.5×14 Sheet Active" : "Switch to 8.5×14 Print Sheet"}
          </button>
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          <label className="flex items-center gap-2 text-amber-200 font-semibold cursor-pointer">
            <input type="checkbox" checked={sockSheetConfig.mirrorMode} onChange={(e) => setSockSheetConfig((c) => ({ ...c, mirrorMode: e.target.checked, sheetMode: true }))} className="accent-amber-500" />
            Mirror Mode (Heat Press): {sockSheetConfig.mirrorMode ? "ON" : "OFF"}
          </label>
          <label className="flex items-center gap-2 text-white/80 font-semibold cursor-pointer">
            <input type="checkbox" checked={sockSheetConfig.flipMirrorSide} onChange={(e) => setSockSheetConfig((c) => ({ ...c, flipMirrorSide: e.target.checked, sheetMode: true }))} className="accent-[#0099FF]" />
            Flip Mirror Side: {sockSheetConfig.flipMirrorSide ? "ON" : "OFF"}
          </label>
        </div>
      </div>}
      <p className="mt-3 text-[11px] text-white/45">Calibrated for 8.5&quot; × 14&quot; legal sublimation sock press sheets.</p>
    </section>;
  })();

  const renderObjectControls = (variant = "compact") => {
    if (!selectedDesignObject) return null;
    const selectedPhoto = selectedImage || selectedBackgroundImage;
    const isImage = Boolean(selectedPhoto);
    const imageAspect = selectedPhoto?.roundCrop ? 1 : isImage ? selectedPhoto.imgObj.naturalWidth / selectedPhoto.imgObj.naturalHeight : 1;
    const maxWidth = 640;
    const controlClass = variant === "compact"
      ? "rounded-xl border border-white/10 bg-[#050f1c] p-4"
      : "rounded-xl border border-white/10 bg-[#040c18] p-3.5";
    return (
      <section className={`novelty-adjust ${controlClass}`} aria-label="Selected object controls">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#38adff]">Selected {isImage ? "image" : selectedDesignObject.type}</p>
            <p className="mt-1 max-w-56 truncate text-xs font-semibold text-white" title={selectedDesignName}>{selectedDesignName}</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={duplicateSelectedLayer} className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-white/85 hover:bg-white/10"><Copy className="h-3 w-3 text-[#38adff]" /> Duplicate</button>
            <button type="button" onClick={() => flipSelectedLayer("flipX")} className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-white/85 hover:bg-white/10"><FlipHorizontal className="h-3 w-3 text-[#38adff]" /> Flip H</button>
            <button type="button" onClick={() => flipSelectedLayer("flipY")} className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-white/85 hover:bg-white/10"><FlipVertical className="h-3 w-3 text-[#38adff]" /> Flip V</button>
            <button type="button" onClick={() => moveSelectedLayer(1)} className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-bold text-white/85 hover:bg-white/10">↑ Front</button>
            <button type="button" onClick={() => moveSelectedLayer(-1)} className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-bold text-white/85 hover:bg-white/10">↓ Back</button>
            <button type="button" onClick={deleteSelectedLayer} className="inline-flex items-center gap-1 rounded-lg border border-red-400/30 bg-red-500/15 px-2.5 py-1 text-[10px] font-bold text-red-300 hover:bg-red-500/25"><Trash2 className="h-3 w-3" /> Delete</button>
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
            Rotation <span className="text-[#38adff]">{Math.round(selectedDesignObject.rotation || 0)}°</span>
            <input type="range" min="-180" max="180" step="1" value={Math.max(-180, Math.min(180, selectedDesignObject.rotation || 0))} onChange={(e) => updateSelectedObject({ rotation: Number(e.target.value) })} className="w-full accent-[#0099FF]" />
          </label>
          <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
            Opacity <span className="text-[#38adff]">{Math.round((selectedDesignObject.opacity ?? 1) * 100)}%</span>
            <input type="range" min="0.1" max="1" step="0.01" value={selectedDesignObject.opacity ?? 1} onChange={(e) => updateSelectedObject({ opacity: Number(e.target.value) })} className="w-full accent-[#0099FF]" />
          </label>
          {isImage ? (
            <>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-2 rounded-xl border border-[#0099FF]/30 bg-[#0099FF]/10 p-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#63baff] mr-1">
                  Photo AI / Cutout Tools:
                </span>
                <button
                  type="button"
                  onClick={() => setShowEdgeSmootherModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0099FF] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow hover:brightness-110"
                >
                  <Sparkles className="h-3 w-3" /> 1-Click Remove BG & Smooth Edges
                </button>
                <button
                  type="button"
                  onClick={() => setShowPrecisionEraserModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  <Eraser className="h-3 w-3 text-[#38adff]" /> 4× Zoom Eraser
                </button>
                {showHeadCutout && <button
                  type="button"
                  onClick={() => setShowHeadCutoutModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  <Scissors className="h-3 w-3 text-[#38adff]" /> Crop Head / Patch Cutout
                </button>}
              </div>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55 sm:col-span-2">
                Image size <span className="text-[#38adff]">{Math.round(selectedPhoto.width)} px</span>
                <input type="range" min="24" max={maxWidth} step="1" value={Math.max(24, Math.min(maxWidth, selectedPhoto.width))} onChange={(e) => { const width = Number(e.target.value); updateSelectedObject({ width, height: width / imageAspect, x: selectedPhoto.x + (selectedPhoto.width-width)/2, y: selectedPhoto.y + (selectedPhoto.height-width/imageAspect)/2 }); }} className="w-full accent-[#0099FF]" />
              </label>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55 sm:col-span-2">
                Crop zoom <span className="text-[#38adff]">{(selectedPhoto.cropZoom || 1).toFixed(1)}×</span>
                <input type="range" min="1" max="3" step="0.05" value={selectedPhoto.cropZoom || 1} onChange={(e) => updateSelectedObject({ cropZoom: Number(e.target.value) })} className="w-full accent-[#0099FF]" />
              </label>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
                Crop left / right
                <input type="range" min="0" max="1" step="0.01" disabled={(selectedPhoto.cropZoom || 1) <= 1} value={selectedPhoto.cropOffsetX ?? 0.5} onChange={(e) => updateSelectedObject({ cropOffsetX: Number(e.target.value) })} className="w-full accent-[#0099FF] disabled:opacity-30" />
              </label>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
                Crop up / down
                <input type="range" min="0" max="1" step="0.01" disabled={(selectedPhoto.cropZoom || 1) <= 1} value={selectedPhoto.cropOffsetY ?? 0.5} onChange={(e) => updateSelectedObject({ cropOffsetY: Number(e.target.value) })} className="w-full accent-[#0099FF] disabled:opacity-30" />
              </label>
            </>
          ) : selectedDesignObject.type === "text" ? (
            <>
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0099FF]/30 bg-[#0099FF]/10 p-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#63baff]">
                    Font: {selectedDesignObject.fontFamily || "Sans-Serif"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingTextLayer(selectedDesignObject);
                    setShowRichTextModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0099FF] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow hover:brightness-110"
                >
                  <Type className="h-3 w-3" /> Open 41-Font & Effects Studio
                </button>
              </div>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
                Font Family (41 Fonts)
                <select
                  value={selectedDesignObject.fontFamily || "Anton"}
                  onChange={(e) => updateSelectedObject({ fontFamily: e.target.value })}
                  className="rounded-md border border-white/15 bg-[#040c17] px-2.5 py-1.5 text-xs text-white"
                >
                  {STUDIO_FONTS.map((f) => (
                    <option key={f.name} value={f.name}>
                      {f.name} ({f.category})
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
                Fill Style
                <select
                  value={selectedDesignObject.fillMode || "solid"}
                  onChange={(e) => updateSelectedObject({ fillMode: e.target.value })}
                  className="rounded-md border border-white/15 bg-[#040c17] px-2.5 py-1.5 text-xs text-white"
                >
                  <option value="solid">Solid Color</option>
                  <option value="two-tone">2-Tone Vertical Gradient</option>
                  <option value="rainbow">Rainbow Spectrum</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
                Text size <span className="text-[#38adff]">{Math.round(selectedDesignObject.fontSize || 28)} px</span>
                <input type="range" min="12" max="128" step="1" value={Math.max(12, Math.min(128, selectedDesignObject.fontSize || 28))} onChange={(e) => updateSelectedObject({ fontSize: Number(e.target.value) })} className="w-full accent-[#0099FF]" />
              </label>
              <label className="grid gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55">
                Arc / Curve <span className="text-[#38adff]">{Math.round(selectedDesignObject.curveAngle || 0)}°</span>
                <input type="range" min="-180" max="180" step="5" value={selectedDesignObject.curveAngle || 0} onChange={(e) => updateSelectedObject({ curveAngle: Number(e.target.value) })} className="w-full accent-[#0099FF]" />
              </label>
            </>
          ) : null}
          <label className="grid grid-cols-[auto_1fr] items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-white/55">
            Position X
            <input type="number" value={Math.round(selectedDesignObject.x)} onChange={(e) => updateSelectedObject({ x: Number(e.target.value) || 0 })} className="min-w-0 rounded-md border border-white/10 bg-black/20 px-2 py-1.5 text-white" />
          </label>
          <label className="grid grid-cols-[auto_1fr] items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-white/55">
            Position Y
            <input type="number" value={Math.round(selectedDesignObject.y)} onChange={(e) => updateSelectedObject({ y: Number(e.target.value) || 0 })} className="min-w-0 rounded-md border border-white/10 bg-black/20 px-2 py-1.5 text-white" />
          </label>
        </div>
      </section>
    );
  };

  const openStyleTextStudio = () => {
    setEditingTextLayer(null);
    setPendingTextCoords(null);
    setTool("text");
    setShowRichTextModal(true);
  };

  const renderStyleAction = (title, description, actionLabel, onClick) => (
    <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white">
      <h3 className="text-sm font-bold uppercase tracking-wide">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-white/60">{description}</p>
      <button type="button" onClick={onClick} className="mt-4 w-full rounded-lg border border-[#0099FF]/45 bg-[#0099FF]/15 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0099FF]/25">{actionLabel}</button>
    </section>
  );

  const renderStickerStrip = (label) => (
    <section className="mt-4 overflow-hidden rounded-2xl border border-[#168fff]/20 bg-[linear-gradient(110deg,rgba(8,24,44,.98),rgba(5,13,27,.98))] p-3 shadow-[0_12px_32px_rgba(0,0,0,.22)] sm:p-4" aria-label="Sticker assets">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0099FF]/25 bg-[#0099FF]/10 text-[#43b5ff]"><Sticker className="h-4 w-4" /></span>
          <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53baff]">{label}</p><p className="mt-0.5 text-[11px] text-white/45">Quick-add a graphic to your design</p></div>
        </div>
        <button type="button" onClick={() => { setStickerCategory("All"); setIsStickerPanelOpen(true); }} className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#2a9fff]/35 bg-[#0785ef]/10 px-3.5 py-2 text-xs font-bold text-white transition-all hover:border-[#51b7ff]/70 hover:bg-[#0785ef]/20 hover:shadow-[0_0_18px_rgba(0,153,255,.18)]">
          See all <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {TEMPLATES_ASSETS.filter((asset) => asset.id !== "blank").slice(0, 7).map((asset) => (
          <button key={asset.id} type="button" onClick={() => handleApplyTemplate(asset)} className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs font-semibold text-white/75 transition-all hover:border-[#168fff]/45 hover:bg-[#087fc4]/15 hover:text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[linear-gradient(145deg,rgba(0,153,255,.2),rgba(85,65,255,.16))] text-base shadow-inner group-hover:scale-105">{asset.symbol || <span className="text-[9px] font-black tracking-tight text-[#8bd2ff]">{asset.text}</span>}</span>
            <span>{asset.name}</span>
          </button>
        ))}
        <button type="button" onClick={() => { setStickerCategory("All"); setIsStickerPanelOpen(true); }} className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-dashed border-[#168fff]/35 px-3 py-2 text-xs font-bold text-[#80cbff] transition-colors hover:bg-[#0099FF]/10"><Sparkles className="h-3.5 w-3.5" /> Explore stickers</button>
      </div>
    </section>
  );

  const renderStickerPanel = () => {
    if (!isStickerPanelOpen) return null;
    const availableAssets = TEMPLATES_ASSETS.filter((asset) => isStickerAvailableForProduct(asset, selectedProductId));
    const categories = ["All", ...new Set(availableAssets.map((asset) => asset.category).filter((category) => category !== "Tools"))];
    const visibleAssets = availableAssets.filter((asset) => asset.category !== "Tools")
      .filter((asset) => stickerCategory === "All" || asset.category === stickerCategory)
      .filter((asset) => `${asset.name} ${asset.category} ${asset.text || ""}`.toLowerCase().includes(stickerSearch.trim().toLowerCase()));
    return <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#020712]/80 p-3 backdrop-blur-md sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsStickerPanelOpen(false); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="sticker-vault-title" className="flex max-h-[min(88vh,820px)] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-[#168fff]/30 bg-[radial-gradient(ellipse_at_top_right,rgba(0,153,255,.14),transparent_40%),linear-gradient(145deg,#0a192b,#050c18_70%)] shadow-[0_32px_100px_rgba(0,0,0,.65)]">
        <header className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-5 sm:px-7">
          <div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#168fff]/35 bg-[#0099FF]/10 text-[#6bc4ff] shadow-[0_0_24px_rgba(0,153,255,.12)]"><Sticker className="h-5 w-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#53baff]">Design assets</p><h2 id="sticker-vault-title" className="mt-1 text-xl font-bold text-white sm:text-2xl">Sticker Vault</h2><p className="mt-1 text-xs text-white/50">Pick a graphic and it will be added to your canvas as an editable layer.</p><p className="mt-1 text-[10px] font-semibold text-[#73c7ff]/75">Includes Premium, Basketball, and Letter patch stickers for all novelties.</p></div></div>
          <button type="button" onClick={() => setIsStickerPanelOpen(false)} aria-label="Close sticker library" className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white/60 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"><X className="h-4 w-4" /></button>
        </header>
        <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-5 py-4 sm:px-7">
          <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#030a14]/75 px-3 py-2.5 text-white/45 focus-within:border-[#168fff]/50"><Search className="h-4 w-4 shrink-0" /><input autoFocus value={stickerSearch} onChange={(event) => setStickerSearch(event.target.value)} placeholder="Search stickers…" className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/35" /></label>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/35">{visibleAssets.length} designs</span>
        </div>
        <nav className="flex min-h-[58px] shrink-0 items-center gap-2 overflow-x-auto overflow-y-hidden border-b border-white/[0.06] px-5 py-3 sm:px-7" aria-label="Sticker categories">
          {categories.map((category) => <button key={category} type="button" onClick={() => setStickerCategory(category)} aria-pressed={stickerCategory === category} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${stickerCategory === category ? "border-[#168fff]/50 bg-[#0785ef]/20 text-white" : "border-white/10 bg-white/[0.03] text-white/55 hover:text-white"}`}>{category}</button>)}
        </nav>
        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-7 sm:py-5">
          {visibleAssets.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{visibleAssets.map((asset) => <button key={asset.id} type="button" onClick={() => { handleApplyTemplate(asset); setIsStickerPanelOpen(false); }} className="group relative flex min-h-36 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(145deg,rgba(12,31,53,.94),rgba(5,12,24,.96))] p-4 text-center transition-all hover:-translate-y-0.5 hover:border-[#168fff]/55 hover:shadow-[0_14px_35px_rgba(0,110,220,.18)]">
            <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#64c5ff]/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-[20px] border border-[#168fff]/15 bg-[radial-gradient(circle_at_30%_20%,rgba(0,153,255,.24),rgba(82,53,180,.15)_55%,rgba(8,16,32,.7))] text-4xl shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_8px_22px_rgba(0,0,0,.2)] transition-transform group-hover:scale-105">{asset.image ? <img src={asset.image} alt="" className="h-full w-full object-contain p-1" /> : asset.symbol || <span className="text-base font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#53baff] to-[#9b8cff]">{asset.text}</span>}</span>
            <span className="text-xs font-bold text-white">{asset.name}</span><span className="mt-1 text-[10px] text-white/40">{asset.category}</span>
          </button>)}</div> : <div className="grid min-h-48 place-items-center text-center"><div><Sparkles className="mx-auto h-7 w-7 text-[#53baff]/70" /><p className="mt-3 text-sm font-semibold text-white/75">No stickers found</p><p className="mt-1 text-xs text-white/40">Try another search or category.</p></div></div>}
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-4 sm:px-7"><p className="text-[11px] text-white/40">Added stickers stay editable and can be moved, resized, or deleted.</p><button type="button" onClick={() => { handleApplyTemplate({ id: "blank" }); setIsStickerPanelOpen(false); }} className="rounded-lg border border-white/10 px-3 py-2 text-[11px] font-semibold text-white/55 transition-colors hover:border-red-400/30 hover:bg-red-400/5 hover:text-red-200">Clear canvas</button></footer>
      </section>
    </div>;
  };

  // The gallery and the editable canvas use the same product renderers.
  const starterFor = choice => {
    const first = choice === 1;
    const color = ["Red", "Black", "Royal Blue", "Pink"][choice-1];
    if (selectedProductId === "pillow-dolls" && choice > 2) {
      const outfit = PILLOW_DOLL_OPTIONS.premadeOutfits[choice-3];
      if (outfit) return { pillowDollDesign: applyPremadeDollOutfit(pillowDollDesign, outfit.id) };
      const voodooStyle = PILLOW_DOLL_OPTIONS.voodooStyles[choice-3-PILLOW_DOLL_OPTIONS.premadeOutfits.length];
      return { pillowDollDesign: { ...pillowDollDesign, mode: "voodoo", voodooStyle } };
    }
    const metal = ["Gold", "Black", "Rose Gold", "Silver"][choice-1];
    const pair = { ...DEFAULT_SOCK_COLORS, cuff: color, toe: color, heel: color };
    switch (selectedProductId) {
      case "trucker-hats": return { hatColors: { ...DEFAULT_HAT_COLORS, mesh: color, brim: color, strap: color, panel: choice===2 ? "Black" : "White" } };
      case "hats-beanies": return { beanieColors: { ...DEFAULT_BEANIE_COLORS, cuff: color } };
      case "custom-socks": return { sockColors: { left: pair, right: { ...pair } } };
      case "custom-bracelets": return { braceletDesign: { ...braceletDesign, beads: braceletDesign.beads.map((b,i) => i%2 ? b : { ...b, color }) } };
      case "pillow-dolls": return { pillowDollDesign: { ...pillowDollDesign, mode: first ? "wardrobe" : "mascot" } };
      case "sequence-pillows": return { sequinDesign: { ...sequinDesign, sequinColor: choice===4 ? "Purple" : metal } };
      case "intention-bracelets": return { intentionDesign: { ...intentionDesign, leftCord: color, rightCord: color } };
      case "laser-keychains": return { keychainDesign: { ...keychainDesign, shape: ["Heart","Circle","Rectangle","Dog Tag"][choice-1] } };
      case "stamped-rings": return { ringDesign: { ...ringDesign, metal, ...(choice===4 ? { finish: "Brushed" } : {}) } };
      case "plush-bags": return { plushBagDesign: { ...plushBagDesign, color } };
      case "license-plate": return { plateDesign: { ...plateDesign, category: first ? "Modern US (50 States)" : "Custom / Blank" } };
      default: return {};
    }
  };
  const applyStarter = choice => {
    if (!choice) return;
    const setters = {
      hatColors: setHatColors,
      beanieColors: setBeanieColors,
      sockColors: setSockColors,
      braceletDesign: setBraceletDesign,
      pillowDollDesign: setPillowDollDesign,
      sequinDesign: setSequinDesign,
      intentionDesign: setIntentionDesign,
      keychainDesign: setKeychainDesign,
      ringDesign: setRingDesign,
      plushBagDesign: setPlushBagDesign,
      plateDesign: setPlateDesign,
    };
    Object.entries(starterFor(choice)).forEach(([name,value]) => setters[name](value));
  };

  const renderStyleTabPanel = (tab = activeStyleTab) => {
    let content = null;
    if (selectedProductId === "trucker-hats") {
      if (tab === "Hat Color") content = renderHatColorControls();
      else if (tab === "Front Patch" || tab === "Patch Shape") content = renderTruckerHatBuilder("patches");
      else if (tab === "Accessories") content = renderTruckerHatBuilder("accessories");
      else if (tab === "Review") content = renderTruckerHatBuilder("review");
      else if (tab === "Text") content = renderStyleAction("Hat text", "Add a text layer, then drag, resize, rotate, or open the text studio to adjust its font and effects.", "Open Text Studio", openStyleTextStudio);
      else if (tab === "Graphics") content = renderStyleAction("Hat graphics", "Upload a logo or graphic to place on the selected hat view.", "Upload graphic", () => fileInputRef.current?.click());
      else if (["Position", "Size"].includes(tab)) content = renderObjectControls("compact") || renderStyleAction(tab, "Select a patch, text layer, or uploaded graphic on the canvas to adjust it.", "Select canvas object", () => setTool("select"));
    } else if (selectedProductId === "hats-beanies") {
      if (tab === "Beanie Color") content = renderBeanieColorControls();
      else if (tab === "Text") content = renderStyleAction("Beanie text", "Add an embroidered name or message and customize it in the text studio.", "Open Text Studio", openStyleTextStudio);
      else if (tab === "Placement") content = renderObjectControls("compact") || renderStyleAction("Emblem placement", "Select an emblem or uploaded graphic on the canvas to change its position and size.", "Select canvas object", () => setTool("select"));
      else content = renderStyleAction(tab, "Upload an emblem or patch graphic, then position it on the beanie preview.", "Upload emblem", () => fileInputRef.current?.click());
    } else if (selectedProductId === "custom-socks") {
      if (["Sock Color", "Pattern", "8.5×14 Print Sheet"].includes(tab)) content = renderSockControls(tab);
      else if (tab === "Text") content = renderStyleAction("Sock text", "Add a name or message to the sock design and style it in the text studio.", "Open Text Studio", openStyleTextStudio);
      else if (tab === "Placement") content = renderObjectControls("compact") || renderStyleAction("Artwork placement", "Select a graphic or text layer on the canvas to adjust its placement.", "Select canvas object", () => setTool("select"));
      else content = renderStyleAction(tab, "Upload a photo, logo, or graphic for the sock design.", "Upload artwork", () => fileInputRef.current?.click());
    } else if (selectedProductId === "custom-bracelets") {
      content = <BraceletControls design={braceletDesign} setDesign={setBraceletDesign} selectedIndex={selectedBeadIndex} setSelectedIndex={setSelectedBeadIndex} applyAll={applyAllBeads} setApplyAll={setApplyAllBeads} activeSection={tab} />;
    } else if (selectedProductId === "pillow-dolls") {
      if (["Body Size", "Wardrobe & Outfits", "Skin & Voodoo", "Artwork"].includes(tab)) {
        content = (
          <PillowDollControls
            dollDesign={pillowDollDesign}
            setDollDesign={setPillowDollDesign}
            dollBodySize={dollBodySize}
            setDollBodySize={setDollBodySize}
            defaultBodySize={DEFAULT_DOLL_BODY_SIZE}
            onOpenHeadCutout={(preset) => {
              setHeadCutoutPreset(preset || "large-doll");
              setShowHeadCutoutModal(true);
            }}
            onUploadArtwork={() => fileInputRef.current?.click()}
            activeSection={tab}
          />
        );
      } else if (tab === "Text") content = renderStyleAction("Doll text", "Add personalized text to the design. Drag it into position on the doll preview.", "Open Text Studio", openStyleTextStudio);
      else if (tab === "Placement") content = renderObjectControls("compact") || renderStyleAction("Artwork placement", "Select an artwork layer on the canvas to change its position and size.", "Select canvas object", () => setTool("select"));
    } else if (selectedProductId === "sequence-pillows") {
      content = <SequinPillowControls design={sequinDesign} setDesign={setSequinDesign} onUpload={handleSequinArtworkUpload} onEditHiddenText={openSequinTextStudio} placingHiddenText={sequinTextPlacementMode} onToggleTextPlacement={toggleSequinTextPlacement} onResetDesign={resetSequinDesign} activeSection={tab} />;
    } else if (selectedProductId === "intention-bracelets") {
      content = <IntentionBraceletControls design={intentionDesign} setDesign={setIntentionDesign} activeSection={tab} />;
    } else if (selectedProductId === "laser-keychains") {
      content = <KeychainControls design={keychainDesign} setDesign={setKeychainDesign} onPhoto={handleKeychainPhoto} activeSection={tab} />;
    } else if (selectedProductId === "stamped-rings") {
      content = <RingControls design={ringDesign} setDesign={setRingDesign} activeSection={tab} />;
    } else if (selectedProductId === "plush-bags") {
      content = <PlushBagControls design={plushBagDesign} setDesign={setPlushBagDesign} onUpload={uploadPlushArt} activeSection={tab} />;
    } else if (selectedProductId === "license-plate") {
      content = <LicensePlateControls design={plateDesign} setDesign={setPlateDesign} bounds={productTemplateImg ? { x: 0, y: 0, width: 1000, height: 500 } : null} activeSection={tab} />;
    }
    if (!content) return null;
    return <div className="min-w-0" key={`${selectedProductId}-${tab}`} aria-live="polite">{content}</div>;
  };

  const renderLayersPanel = () => {
    const allObjects = [...(bgImage?.imgObj ? [bgImage] : []), ...getOrderedDesignObjects(uploadedImages, layers).reverse()];
    return (
      <section className="rounded-2xl border border-white/10 bg-[#040c18] p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Layers</span>
          <span className="text-[10px] text-white/35">{allObjects.length}</span>
        </div>
        <div className="max-h-48 space-y-1 overflow-y-auto custom-scrollbar">
          {allObjects.length ? allObjects.map((object) => (
            <div key={object.id} className={`flex items-center gap-1 rounded-lg border px-1.5 ${object.id === selectedLayerId ? "border-[#168fff]/50 bg-[#168fff]/10" : "border-white/5 bg-white/[0.02]"}`}>
              <button onClick={() => { setSelectedLayerId(object.id); setTool("select"); }} className="min-w-0 flex-1 truncate px-1.5 py-2 text-left text-[10px] text-white/80">{object.name || object.text || object.symbol || "Uploaded image"}</button>
              <button aria-label={`${object.visible === false ? "Show" : "Hide"} ${object.name || object.text || "layer"}`} onClick={() => {
                if (bgImage?.id === object.id) setBgImage((current) => current?.id === object.id ? { ...current, visible: current.visible === false } : current);
                else if (uploadedImages.some((image) => image.id === object.id)) setUploadedImages((current) => current.map((image) => image.id === object.id ? { ...image, visible: image.visible === false } : image));
                else setLayers((current) => current.map((layer) => layer.id === object.id ? { ...layer, visible: layer.visible === false } : layer));
              }} className="rounded p-1 text-white/45 hover:bg-white/10 hover:text-white">{object.visible === false ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}</button>
            </div>
          )) : <p className="py-3 text-center text-[10px] text-white/35">Add text, stickers, or graphics to build layers.</p>}
        </div>
      </section>
    );
  };

  const handleConfirmSubmit = async () => {
    setIsSavingDesign(true);
    setDesignError("");
    try {
      const submissionId = crypto.randomUUID();
      const sourceImage = new Image();
      sourceImage.src = previewDataUrl;
      await sourceImage.decode();
      const scale = Math.min(1, 1600 / Math.max(sourceImage.naturalWidth, sourceImage.naturalHeight));
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = Math.max(1, Math.round(sourceImage.naturalWidth * scale));
      exportCanvas.height = Math.max(1, Math.round(sourceImage.naturalHeight * scale));
      exportCanvas.getContext("2d").drawImage(sourceImage, 0, 0, exportCanvas.width, exportCanvas.height);
      const imageBlob = await new Promise((resolve, reject) => exportCanvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Could not export the design image.")), "image/jpeg", 0.88));
      const storagePath = `novelty-designs/${submissionId}.jpg`;
      const { error: uploadError } = await supabase.storage.from(CMS_MEDIA_BUCKET).upload(storagePath, imageBlob, {
        contentType: "image/jpeg", cacheControl: "3600", upsert: false,
      });
      if (uploadError) throw uploadError;
      const { data: imageData } = supabase.storage.from(CMS_MEDIA_BUCKET).getPublicUrl(storagePath);
      const { data: authData } = await supabase.auth.getUser();
      const quickUsername = sessionStorage.getItem("nxtlvl-novelty-quick-username");
      const submitterIdentity = authData.user?.email || (quickUsername ? `Quick access: ${quickUsername}` : null);
      const submissionDescription = selectedProductId === "pillow-dolls"
        ? `${description.trim()}${description.trim() ? "\n" : ""}Doll body size: ${dollBodySize.width.toFixed(1)}\" W × ${dollBodySize.height.toFixed(1)}\" H · Mode: ${pillowDollDesign.mode}${pillowDollDesign.mode === "wardrobe" ? ` (Skin: ${pillowDollDesign.skinTone}, Top: ${pillowDollDesign.top}, Bottom: ${pillowDollDesign.bottom}, Shoes: ${pillowDollDesign.shoe})` : pillowDollDesign.mode === "voodoo" ? ` (${pillowDollDesign.voodooStyle})` : ""}`
        : selectedProductId === "trucker-hats"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Hat colors: ${HAT_PARTS.map((part) => `${part.label} ${hatColors[part.id]}`).join(", ")}`
        : selectedProductId === "hats-beanies"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Beanie colors: ${BEANIE_PARTS.map((part) => `${part.label} ${beanieColors[part.id]}`).join(", ")}`
        : selectedProductId === "custom-socks"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Sock style: ${sockStyle}\nLeft colors: ${SOCK_PARTS.map((part) => `${part} ${sockColors.left[part]}`).join(", ")}\nRight colors: ${SOCK_PARTS.map((part) => `${part} ${sockColors.right[part]}`).join(", ")}\nRepeat pattern: ${["left", "right"].map((side) => `${side} ${sockPatterns[side].enabled ? `${sockPatterns[side].source?.name || "image"} (${sockPatterns[side].size}px, ${sockPatterns[side].spacing}px spacing, ${sockPatterns[side].rotation}°)` : "none"}`).join("; ")}`
        : selectedProductId === "custom-bracelets"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Bead-tastics options (illustrative, supplier unconfirmed):\nBeads in order: ${braceletDesign.beads.map((bead, index) => `${index + 1}. ${bead.color} ${bead.material} ${bead.shape}${bead.shape === "Letter" ? ` ${bead.letter}` : ""} ${bead.size}`).join("; ")}\nCord: ${braceletDesign.cord}; charm: ${braceletDesign.charm}${braceletDesign.charm === "Initials" ? ` ${braceletDesign.charmInitials}` : ""}; nameplate: ${braceletDesign.nameplate.finish}, engraved "${braceletDesign.nameplate.text || "none"}"`
        : selectedProductId === "sequence-pillows"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Sequin pillow options (illustrative, supplier unconfirmed): ${sequinDesign.shape}, ${sequinDesign.size}; ${sequinDesign.sequinColor} sequins; ${sequinDesign.backFabricColor} back fabric. Hidden photo: ${sequinDesign.hiddenPhoto?.name || "none"}; graphic file: ${sequinDesign.hiddenGraphic?.name || "none"}; graphic: ${sequinDesign.graphic}; text: "${sequinDesign.hiddenText}"; reveal: ${sequinDesign.revealMode}.`
        : selectedProductId === "intention-bracelets"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Intention bracelet options (illustrative, supplier unconfirmed): left cord ${intentionDesign.leftCord}, right cord ${intentionDesign.rightCord}; size ${intentionDesign.size}; ${intentionDesign.shape} plate in ${intentionDesign.finish}; ${intentionDesign.charm} charm; stamped text "${intentionDesign.word}" at ${intentionDesign.textPlacement}, ${intentionDesign.textSize}px, ${intentionDesign.letterSpacing}px spacing, ${intentionDesign.textRotation}° rotation, offset (${intentionDesign.textX}, ${intentionDesign.textY}).`
        : selectedProductId === "laser-keychains"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Keychain options (illustrative, supplier unconfirmed): ${keychainDesign.size} ${keychainDesign.shape} ${keychainDesign.material}; ${keychainDesign.ringFinish} keyring. Front: "${keychainDesign.front.text}", photo ${keychainDesign.front.photoName || "none"}, contrast ${keychainDesign.front.contrast}%. Back: "${keychainDesign.back.text}", photo ${keychainDesign.back.photoName || "none"}, contrast ${keychainDesign.back.contrast}%.`
        : selectedProductId === "stamped-rings"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Ring options (illustrative, supplier unconfirmed): size ${ringDesign.size}, ${ringDesign.width} ${ringDesign.profile} band, ${ringDesign.metal} ${ringDesign.finish}. Outer: "${ringDesign.outerText}". Inner: "${ringDesign.innerText}". ${ringDesign.font} ${ringDesign.fontSize}px, spacing ${ringDesign.spacing}px.`
        : selectedProductId === "plush-bags"
          ? `${description.trim()}${description.trim() ? "\n" : ""}Silly Sacks options (illustrative, supplier unconfirmed): ${plushBagDesign.style}, ${plushBagDesign.width}×${plushBagDesign.height}×${plushBagDesign.depth} in, ${plushBagDesign.material} ${plushBagDesign.color} ${plushBagDesign.pattern}; ${plushBagDesign.strapStyle} straps ${plushBagDesign.strapLength} in, ${plushBagDesign.closure}; pocket ${plushBagDesign.pocket}, zipper ${plushBagDesign.zipper}; ${plushBagDesign.patchShape} ${plushBagDesign.patchMaterial} patch ${plushBagDesign.patchBorder}, “${plushBagDesign.patchText}”; character ${JSON.stringify(plushBagDesign.partSelections)}; accessories ${plushBagDesign.accessories.join(", ")}; art ${plushBagDesign.customArtName||"none"}.`
        : selectedProductId === "license-plate"
          ? `${description.trim()}${description.trim() ? "\n" : ""}NOVELTY/DISPLAY PLATE (not a vehicle registration plate). ${plateDesign.quantity}${plateDesign.pair?" pair(s)":" plate(s)"}; ${plateDesign.format} (${plateDesign.width}×${plateDesign.height} in), ${plateDesign.material}, ${plateDesign.finish}; top “${plateDesign.top}”, main “${plateDesign.main}”, bottom “${plateDesign.bottom}”; ${plateDesign.font}, ${plateDesign.border} border; ${plateDesign.holes?`four ${plateDesign.holeStyle.toLowerCase()} mounting holes`:"no mounting holes"}.`
        : description;
      const design = {
        id: submissionId,
        productId: selectedProduct.id,
        productTitle: selectedProduct.title,
        imageUrl: imageData.publicUrl,
        imagePath: storagePath,
        styles: activePills,
        description: submissionDescription,
        bodySize: selectedProductId === "pillow-dolls" ? dollBodySize : undefined,
        hatColors: selectedProductId === "trucker-hats" ? hatColors : undefined,
        hatCustomization: selectedProductId === "trucker-hats" ? {
          modelId: hatModelId,
          model: CUSTOM_TRUCKER_HAT_CATALOG.models.find((item) => item.id === hatModelId) || null,
          colors: hatColors,
          activeView,
          catalogItems: uploadedImages.filter((item) => item.catalogId).map(({ id, catalogId, productId, name, category, price, x, y, width, height, rotation, zIndex, hatView, source }) => ({ id, catalogId, productId, name, category, price, x, y, width, height, rotation, zIndex, view: hatView, image: source })),
          artworkState: {
            layers,
            images: uploadedImages.map(({ imgObj, sourceData, source, ...item }) => ({ ...item, source: sourceData || source || null })),
          },
          price: getTruckerHatPrice(CUSTOM_TRUCKER_HAT_CATALOG.models.find((item) => item.id === hatModelId) || {}, uploadedImages.filter((item) => item.catalogId), []),
          priceCurrency: CUSTOM_TRUCKER_HAT_CATALOG.currency,
          priceStatus: "pending_supplier_configuration",
          catalogVersion: "temporary-configurable",
        } : undefined,
        beanieColors: selectedProductId === "hats-beanies" ? beanieColors : undefined,
        sockCustomization: selectedProductId === "custom-socks" ? {
          style: sockStyle, colors: sockColors,
          patterns: Object.fromEntries(["left", "right"].map((side) => [side, {
            enabled: sockPatterns[side].enabled, imageName: sockPatterns[side].source?.name || null,
            size: sockPatterns[side].size, spacing: sockPatterns[side].spacing, rotation: sockPatterns[side].rotation,
          }])),
        } : undefined,
        braceletCustomization: selectedProductId === "custom-bracelets" ? braceletDesign : undefined,
        sequinCustomization: selectedProductId === "sequence-pillows" ? {
          sequinColor: sequinDesign.sequinColor,
          backFabricColor: sequinDesign.backFabricColor,
          shape: sequinDesign.shape,
          size: sequinDesign.size,
          hiddenPhotoName: sequinDesign.hiddenPhoto?.name || null,
          hiddenGraphicName: sequinDesign.hiddenGraphic?.name || null,
          hiddenText: sequinDesign.hiddenText,
          hiddenTextStyle: sequinDesign.hiddenTextStyle,
          graphic: sequinDesign.graphic,
          revealMode: sequinDesign.revealMode,
          strokes: sequinDesign.strokes,
        } : undefined,
        intentionCustomization: selectedProductId === "intention-bracelets" ? intentionDesign : undefined,
        keychainCustomization: selectedProductId === "laser-keychains" ? { ...keychainDesign, front: { ...keychainDesign.front, photo: undefined }, back: { ...keychainDesign.back, photo: undefined } } : undefined,
        ringCustomization: selectedProductId === "stamped-rings" ? ringDesign : undefined,
        plushBagCustomization: selectedProductId === "plush-bags" ? { ...plushBagDesign, customArt: undefined } : undefined,
        licensePlateCustomization: selectedProductId === "license-plate" ? plateDesign : undefined,
        submittedByEmail: submitterIdentity || "",
        createdAt: new Date().toISOString(),
      };
      const { error: insertError } = await supabase.from("novelty_design_submissions").insert({
        id: submissionId,
        product_id: selectedProduct.id,
        product_title: selectedProduct.title,
        image_url: imageData.publicUrl,
        image_path: storagePath,
        styles: activePills,
        description: submissionDescription,
        submitted_by_email: submitterIdentity,
        status: "new",
      });
      if (insertError) throw insertError;
      sessionStorage.setItem("nxtlvl-selected-novelty-design", JSON.stringify(design));
      const savedDesigns = JSON.parse(sessionStorage.getItem("nxtlvl-novelty-designs") || "[]");
      sessionStorage.setItem("nxtlvl-novelty-designs", JSON.stringify([...savedDesigns.filter((item) => item.id !== design.id), design]));
      saveDesignToLocalGallery({
        id: design.id,
        imageDataUrl: previewDataUrl,
        imageUrl: design.imageUrl,
        productId: design.productId,
        productTitle: design.productTitle,
      });
      setSavedDesign(design);
      setIsSubmitted(true);
    } catch (error) {
      setDesignError(error.message || "Could not save your design. Please try again.");
    } finally {
      setIsSavingDesign(false);
    }
  };

  // Standalone Mobile Smartphone QR Photo Sender & 1-4 Quick Print App (?pu=<session> or ?phonePrint=1)
  if (phoneUploadSession || isPhonePrintMode) {
    return (
      <MobilePhoneBridgeView
        sessionId={phoneUploadSession}
        initialMode={isPhonePrintMode && !phoneUploadSession ? "print" : "upload"}
        products={NOVELTY_PRODUCTS}
        onExitToStudio={() => setSearchParams({ product: selectedProductId })}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#040c17] text-white font-sans selection:bg-[#0099FF] selection:text-white flex flex-col justify-between">
      {/* Dedicated compact studio app bar (no marketing header or overlapping bottom mobile dock) */}
      {!guided && <header className="sticky top-0 z-50 border-b border-white/10 bg-[#061426]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1520px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-10">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <a
              href="/novelties"
              aria-label="Back to Novelties"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:border-[#0099FF] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </a>
            <div className="min-w-0 flex-1 md:flex-none">
              <label htmlFor="studio-product-switcher" className="sr-only">
                Choose novelty product
              </label>
              <select
                id="studio-product-switcher"
                value={selectedProductId}
                disabled={effectiveSectionLocked}
                onChange={(e) => handleSelectProduct(e.target.value)}
                className="h-9 w-full max-w-[175px] sm:max-w-[260px] truncate rounded-full border border-[#0099FF]/35 bg-[#040c18] px-2 sm:px-3 text-xs font-bold text-white focus:border-[#0099FF] focus:outline-none disabled:opacity-75"
              >
                {NOVELTY_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Mobile primary jump into pinned full-screen editor */}
            <button
              type="button"
              onClick={() => { if (advancedProductPreview) setAdvancedProductPreview(false); setIsFullSketchMode(true); }}
              className="md:hidden inline-flex h-9 items-center gap-1.5 rounded-full blue-gradient-bg px-3 text-[11px] font-bold uppercase tracking-wide text-white shadow-[0_0_16px_rgba(0,153,255,0.4)]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMobileStudioTools((curr) => !curr)}
              aria-expanded={showMobileStudioTools}
              className="md:hidden inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-[11px] font-bold text-white"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#38adff]" />
              <span>Tools</span>
              {!isGuestQrMode && waitingQueueCount > 0 && (
                <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                  {waitingQueueCount}
                </span>
              )}
            </button>

            {/* Desktop compact top controls */}
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSectionLock}
                title="Lock or unlock kiosk station with Operator PIN"
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-all ${
                  effectiveSectionLocked
                    ? "border-amber-400 bg-amber-500/20 text-amber-200"
                    : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10"
                }`}
              >
                {effectiveSectionLocked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                <span>{isGuestQrMode ? "Guest Mode" : effectiveSectionLocked ? "Locked" : "Lock"}</span>
              </button>

              {!isGuestQrMode && (
                <button
                  type="button"
                  onClick={handleToggleKioskLimitMode}
                  title="Switch between Unlimited Creations and 1 Creation Per Guest Event Mode"
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-all ${
                    kioskLimitMode === "unlimited"
                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                      : "border-amber-400/40 bg-amber-500/15 text-amber-200"
                  }`}
                >
                  <span>{kioskLimitMode === "unlimited" ? "Unlimited" : "1/Guest"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowPhoneBridgeModal(true)}
                aria-label="Phone QR upload"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-xs font-bold text-white/85 hover:border-[#0099FF] hover:bg-[#0099FF]/15"
              >
                <Smartphone className="h-3.5 w-3.5 text-[#38adff]" />
                <span className="hidden xl:inline">Phone QR</span>
              </button>

              <button
                type="button"
                onClick={() => openStudioLibrary("gallery")}
                aria-label="Studio library"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-xs font-bold text-white/85 hover:border-[#0099FF] hover:bg-[#0099FF]/15"
              >
                <ImageIcon className="h-3.5 w-3.5 text-[#38adff]" />
                <span className="hidden xl:inline">Library</span>
              </button>

              <button
                type="button"
                onClick={() => setShowQRModal(true)}
                aria-label="QR poster and decal"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-xs font-bold text-white/85 hover:border-[#0099FF] hover:bg-[#0099FF]/15"
              >
                <QrCode className="h-3.5 w-3.5 text-[#38adff]" />
                <span className="hidden xl:inline">QR Poster</span>
              </button>

              {!isGuestQrMode && (
                <>
                  <button
                    type="button"
                    onClick={() => handleOpenPrintSheetComposer()}
                    aria-label="Print sheet"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#0099FF]/45 bg-[#0099FF]/15 px-3 text-xs font-bold text-white hover:bg-[#0099FF]/25"
                  >
                    <Grid className="h-3.5 w-3.5 text-[#63baff]" />
                    <span className="hidden lg:inline">Sheet</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenPrintStation}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:brightness-110"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print Station ({waitingQueueCount})</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile expandable studio tools drawer */}
        {showMobileStudioTools && (
          <div className="md:hidden border-t border-white/10 bg-[#040c18] px-3 py-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleToggleSectionLock}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold ${
                effectiveSectionLocked
                  ? "border-amber-400 bg-amber-500/20 text-amber-200"
                  : "border-white/15 bg-white/5 text-white/80"
              }`}
            >
              {effectiveSectionLocked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
              <span>{isGuestQrMode ? "Guest Table Mode" : effectiveSectionLocked ? "Locked" : "Lock Station"}</span>
            </button>
            {!isGuestQrMode && (
              <button
                type="button"
                onClick={handleToggleKioskLimitMode}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold ${
                  kioskLimitMode === "unlimited"
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                    : "border-amber-400/40 bg-amber-500/15 text-amber-200"
                }`}
              >
                <span>{kioskLimitMode === "unlimited" ? "Unlimited Mode" : "Limited (1/Guest)"}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => { setShowMobileStudioTools(false); setShowPhoneBridgeModal(true); }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/85"
            >
              <Smartphone className="h-3.5 w-3.5 text-[#38adff]" />
              <span>Phone QR Upload</span>
            </button>
            <button
              type="button"
              onClick={() => { setShowMobileStudioTools(false); openStudioLibrary("gallery"); }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/85"
            >
              <ImageIcon className="h-3.5 w-3.5 text-[#38adff]" />
              <span>Studio Library</span>
            </button>
            <button
              type="button"
              onClick={() => { setShowMobileStudioTools(false); setShowQRModal(true); }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/85"
            >
              <QrCode className="h-3.5 w-3.5 text-[#38adff]" />
              <span>QR Decal &amp; Poster</span>
            </button>
            {!isGuestQrMode && (
              <>
                <button
                  type="button"
                  onClick={() => { setShowMobileStudioTools(false); handleOpenPrintSheetComposer(); }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0099FF]/45 bg-[#0099FF]/15 px-3 py-2 text-xs font-bold text-white"
                >
                  <Grid className="h-3.5 w-3.5 text-[#63baff]" />
                  <span>Print Sheet</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setShowMobileStudioTools(false); handleOpenPrintStation(); }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print Station ({waitingQueueCount})</span>
                </button>
              </>
            )}
          </div>
        )}
      </header>}

      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handlePhotoUpload(e, false)}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={fuseInputRef}
        onChange={(e) => handlePhotoUpload(e, true)}
        accept="image/*"
        className="hidden"
      />
      <input type="file" ref={sockPatternInputRef} onChange={handleSockPatternUpload} accept="image/png,image/jpeg,image/webp" className="hidden" aria-label="Upload sock pattern image" />

      {guided ? <GuidedStudio
        id={selectedProductId} guest={!demo} back={back} reset={reset}
        preview={<>{renderPlateCanvasOverlayBanner()}
                <canvas
                  ref={compactCanvasRef}
                  width={640}
                  height={440}
                  onPointerDown={advancedProductPreview ? startSurfaceDrag : (e) => startDrawing(e, compactCanvasRef)}
                  onPointerMove={advancedProductPreview ? moveSurfaceArtwork : (e) => draw(e, compactCanvasRef)}
                  onPointerUp={advancedProductPreview ? stopSurfaceDrag : stopDrawing}
                  onPointerCancel={advancedProductPreview ? stopSurfaceDrag : stopDrawing}
                  onPointerLeave={() => { if (hoveredPlateTextKey) setHoveredPlateTextKey(null); }}
                  className="cursor-move" />
        </>}
        views={renderProductViewControls()}
        apply={applyStarter}
        renderPanel={renderStyleTabPanel}
        adjustment={selectedDesignObject && renderObjectControls("compact")}
        error={designError}
        busy={isSendingToPrinter}
        ticket={queuedTicketJob}
        showTicket={() => setShowGuestTicketModal(true)}
        review={<>
          {selectedProductId === "trucker-hats" && renderTruckerHatBuilder("review")}
          <label>Special instructions (optional)
            <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} />
          </label>
        </>}
        tools={{
          draw: (canvas, choice) => redrawCanvasOnTarget(canvas, false, false, false, starterFor(choice)),
          upload: () => selectedProductId === "custom-socks" ? sockPatternInputRef.current?.click() : fileInputRef.current?.click(),
          camera: () => setShowCameraModal(true),
          stickers: () => setIsStickerPanelOpen(true),
          text: openStyleTextStudio,
          summary: {
            "trucker-hats": [hatColors.panel + " panel", hatColors.brim + " brim"],
            "hats-beanies": [beanieColors.body + " body", beanieColors.cuff + " cuff"],
            "custom-socks": [sockStyle, ...["left", "right"].map(side => {
                const { body, cuff, heel, toe } = sockColors[side];
                return (side === "left" ? "Left" : "Right") + ": " +
                  (new Set([body, cuff, heel, toe]).size === 1 ? body : body + " body, " + cuff + " cuff, " + heel + " heel, " + toe + " toe");
              }),
              (sockPatterns.left.enabled || sockPatterns.right.enabled) && "Repeat pattern"],
            "custom-bracelets": [braceletDesign.beads.length + " beads", braceletDesign.nameplate?.text],
            "pillow-dolls": [pillowDollDesign.mode, pillowDollDesign.sizePreset],
            "sequence-pillows": [sequinDesign.sequinColor, sequinDesign.shape, sequinDesign.size],
            "intention-bracelets": [intentionDesign.shape, intentionDesign.finish, intentionDesign.word],
            "laser-keychains": [keychainDesign.material, keychainDesign.shape, keychainDesign.size, keychainDesign.activeSide + " view"],
            "stamped-rings": [ringDesign.metal, ringDesign.finish, "Size " + ringDesign.size],
            "plush-bags": [plushBagDesign.style, plushBagDesign.color, plushBagDesign.material],
            "license-plate": [plateDesign.category, plateDesign.category==="Modern US (50 States)" && plateDesign.usStateCode, plateDesign.main],
          }[selectedProductId],
          filtersSupported: typeof CanvasRenderingContext2D !== "undefined" && "filter" in CanvasRenderingContext2D.prototype,
          outfits: [...PILLOW_DOLL_OPTIONS.premadeOutfits.map(o => o.name), ...PILLOW_DOLL_OPTIONS.voodooStyles],
          fitFace: () => {
            const point = getPillowDollPlacementCenter(compactCanvasRef.current, null, true);
            updateSelectedObject({ x:point.x-72, y:point.y-72, width:144, height:144,
              roundCrop:true, rotation:0, cropZoom:1, cropOffsetX:.5, cropOffsetY:.5 });
          },
          items: [
            ...(bgImage?.imgObj ? [bgImage] : []),
            ...getOrderedDesignObjects(uploadedImages, layers)
          ].reverse(),
          selected: selectedDesignObject,
          select: layer => {
            if (layer.hatView) setActiveView(layer.hatView);
            setTool("select");
            setSelectedLayerId(layer.id);
          },
          remove: removeLayer,
          deselect: () => setSelectedLayerId(null),
          flip: () => flipSelectedLayer("flipX"),
          duplicate: duplicateSelectedLayer,
          update: updateSelectedObject,
          center: () => {
            const item = selectedDesignObject;
            if (!item) return;
            const canvas = compactCanvasRef.current;
            const point = selectedProductId === "trucker-hats"
              ? getHatViewPlacementCenter(canvas, activeView, item.category === "Chains")
              : selectedProductId === "hats-beanies" ? getBeanieViewPlacementCenter(canvas)
              : { x:320, y:220 };
            updateSelectedObject(item.imgObj ? { x: point.x-item.width/2, y: point.y-item.height/2 } : point);
          },
          removePattern: selectedProductId==="custom-socks" && (sockPatterns.left.enabled || sockPatterns.right.enabled)
            ? side => setSockPatterns(curr => ({...curr, [side]: {...DEFAULT_SOCK_PATTERN}})) : null,
          patterns: sockPatterns,
          undo: handleUndo,
          redo: handleRedo,
          canUndo: historyIndex > 0,
          canRedo: historyIndex < history.length - 1,
          preview: canvas => redrawCanvasOnTarget(canvas, false),
          cutout: showHeadCutout ? () => setShowHeadCutoutModal(true) : null,
          fuse: () => setShowImageFusionModal(true),
          clearError: () => setDesignError(""),
          activate: togglePill,
          advanced: tab => { setActiveStyleTab(tab); setFullSketchMobileTab("tools"); setIsFullSketchMode(true); },
          save: () => {
            const link = document.createElement("a");
            link.download = selectedProductId + ".png";
            link.href = exportCleanDesignDataUrl(false);
            link.click();
          },
          send: handleSendToPrinterQueue,
        }}
      /> :
      <main className="pt-4 sm:pt-6 pb-20 lg:pb-16 px-3.5 sm:px-6 lg:px-10 max-w-[1520px] mx-auto w-full flex-1 overflow-x-clip">

        {/* Visible Studio Alert / Kiosk Status Banner (never hidden below the fold) */}
        {designError && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/15 px-4 py-3 text-xs font-semibold text-amber-100"
          >
            <span>{designError}</span>
            <div className="flex items-center gap-2">
              {effectiveSectionLocked && (
                <button
                  type="button"
                  onClick={handleToggleSectionLock}
                  className="rounded-full bg-amber-500/30 px-3 py-1 text-[11px] font-bold text-white hover:bg-amber-500/45"
                >
                  Operator PIN Unlock
                </button>
              )}
              <button
                type="button"
                aria-label="Dismiss message"
                onClick={() => setDesignError("")}
                className="rounded-full p-1 text-amber-200/80 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= MAIN 2-COLUMN WORKSPACE (RESPONSIVE MOBILE + DESKTOP) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">

          {/* ================= 1A. MOBILE STEP 1 — COMPACT SINGLE-ROW PRODUCT PILL SWITCHER ================= */}
          <section className="lg:hidden" aria-label="Select novelty product">
            <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                Quick Switch
              </span>
              <span className={`text-[10px] font-semibold ${effectiveSectionLocked ? "text-amber-300/80" : "text-[#5ec1ff]"}`}>
                {effectiveSectionLocked ? "Locked" : "Swipe to switch →"}
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 snap-x snap-mandatory custom-scrollbar">
              {[selectedProduct, ...NOVELTY_PRODUCTS.filter((p) => p.id !== selectedProductId)].map((item) => {
                const isSelected = item.id === selectedProductId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectProduct(item.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex shrink-0 snap-start items-center gap-2 rounded-full border pl-1.5 pr-3 py-1 text-left transition-all ${
                      isSelected
                        ? "border-[#0099FF] bg-[#0099FF]/20 text-white shadow-[0_0_14px_rgba(0,153,255,0.3)]"
                        : "border-white/10 bg-[#061426]/90 text-white/75"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="h-7 w-7 rounded-full bg-[#040c18] object-contain p-0.5"
                    />
                    <span className="whitespace-nowrap text-[11px] font-bold">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ================= 1B. DESKTOP LEFT SIDEBAR — NOVELTY PRODUCTS (STICKY ONLY ON LG+) ================= */}
          <div className="hidden lg:flex lg:col-span-4 xl:col-span-3 flex-col gap-5 lg:sticky lg:top-[72px]">
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                SELECT PRODUCT
              </span>
              {effectiveSectionLocked ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                  <Lock className="h-3 w-3" aria-hidden="true" /> LOCKED
                </span>
              ) : (
                <span className="text-[10px] font-semibold text-[#5ec1ff]">
                  Scroll for more ↓
                </span>
              )}
            </div>

            {/* Selected Product (Large Highlighted Card at Very Top) */}
            <div className="group relative overflow-hidden rounded-[20px] border-2 border-[#0099FF] bg-gradient-to-b from-[#0a1f3a] to-[#041224] p-4 shadow-[0_0_30px_rgba(0,153,255,0.25)] transition-all duration-300">
              <div className="absolute top-6 right-6 z-20 flex items-center gap-1.5 rounded-full bg-[#0099FF] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_0_12px_rgba(0,153,255,0.6)]">
                <Check className="h-3 w-3" /> SELECTED
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-black/40">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041224] via-transparent to-transparent opacity-80" />
              </div>

              <div className="mt-4 px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0099FF]">
                  {selectedProduct.tag}
                </span>
                <h3 className="text-xl font-bold text-white font-serif mt-0.5 leading-tight">
                  {selectedProduct.title}
                </h3>
              </div>
            </div>

            {/* Unselected Products List (Smaller, Darker, Subdued Thumbnails) */}
            <div className="flex flex-col gap-3 max-h-[520px] overflow-y-auto pr-1 custom-scrollbar">
              {NOVELTY_PRODUCTS.filter((p) => p.id !== selectedProductId).map(
                (item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectProduct(item.id)}
                    className="group relative flex items-center gap-4 rounded-[16px] border border-white/5 bg-[#061426]/60 p-3 text-left opacity-60 transition-all duration-300 hover:opacity-100 hover:border-white/20 hover:bg-[#0a1e38]/80 hover:shadow-lg"
                  >
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[10px] bg-black/50">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain p-1 grayscale-[30%] transition-transform duration-300 group-hover:scale-110 group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-black/20" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="block text-[9px] font-bold uppercase tracking-widest text-white/40 group-hover:text-[#0099FF]">
                        {item.tag}
                      </span>
                      <h4 className="text-sm font-semibold text-white/90 truncate font-sans">
                        {item.title}
                      </h4>
                    </div>
                    {effectiveSectionLocked && (
                      <Lock className="h-3.5 w-3.5 shrink-0 text-amber-300/70" aria-hidden="true" />
                    )}
                  </button>
                )
              )}
            </div>
          </div>

          {/* ================= RIGHT MAIN CONTENT AREA ================= */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0 flex flex-col gap-5 sm:gap-8">
            
            {/* 1. Header & Description */}
            <div className="order-1">
              <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white font-serif leading-tight">
                {selectedProduct.title}
              </h2>
              <p className="mt-1.5 sm:mt-2 max-w-3xl text-xs sm:text-base text-white/70 leading-relaxed font-sans">
                {selectedProduct.desc}
              </p>
            </div>

            {/* 2. STYLE SECTION (Single-row scroll strip on mobile, always directly below live canvas on both mobile & desktop) */}
            <div className="order-3 flex flex-col gap-2.5 sm:gap-3">
              <div className="flex items-center gap-2">
                <span className="lg:hidden inline-flex h-5 items-center rounded-full bg-[#0099FF]/20 px-2 text-[10px] font-extrabold uppercase tracking-wider text-[#5ec1ff]">
                  Step 2
                </span>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-white font-sans">
                  Customize Style
                </h3>
              </div>

              <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1.5 sm:pb-0 custom-scrollbar" role="tablist" aria-label={`${selectedProduct.title} style options`}>
                {selectedProduct.styles.map((stylePill) => {
                  const isSelected = activeStyleTab === stylePill;
                  return (
                    <button
                      key={stylePill}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => togglePill(stylePill)}
                      className={`shrink-0 h-9 sm:h-10 px-4 sm:px-6 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 border-none select-none ${
                        isSelected
                          ? "bg-[#0099FF] text-white shadow-[0_0_20px_rgba(0,153,255,0.45)]"
                          : "bg-[#717b88] text-white/90 hover:bg-[#8691a0] hover:text-white"
                      }`}
                    >
                      {stylePill}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="order-4 min-w-0">
              {renderStyleTabPanel()}
            </div>

            {/* 3. SKETCH PAD / DESIGN CANVAS STUDIO BOX (Always visible right below title on BOTH mobile & desktop!) */}
            <div className="order-2 relative rounded-[20px] sm:rounded-[24px] border border-white/15 bg-[#091424] p-3 sm:p-6 shadow-2xl overflow-hidden">
              
              {/* Floating Top Tool Bar inside Canvas Box with VIEW FULL SKETCH Button */}
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4 rounded-2xl sm:rounded-full border border-white/10 bg-[#050f1c]/90 px-3 sm:px-4 py-2 backdrop-blur-md">
                
                {/* Tools Group */}
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <button
                    onClick={() => setTool("select")}
                    title="Select & Move"
                    aria-label="Select and Move"
                    className={`p-2 rounded-full transition-colors ${
                      tool === "select"
                        ? "bg-[#0099FF] text-white"
                        : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <MousePointer className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setTool("brush")}
                    title="Freehand Draw Tool"
                    aria-label="Draw"
                    className={`p-2 rounded-full transition-colors ${
                      tool === "brush"
                        ? "bg-[#0099FF] text-white"
                        : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => {
                      setTool("text");
                      setEditingTextLayer(null);
                      setPendingTextCoords(null);
                      setShowRichTextModal(true);
                    }}
                    title="Add 41-Font Rich Text"
                    aria-label="Add Text"
                    className={`p-2 rounded-full transition-colors ${
                      tool === "text"
                        ? "bg-[#0099FF] text-white"
                        : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Type className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setTool("eraser")}
                    title="Eraser"
                    aria-label="Eraser"
                    className={`p-2 rounded-full transition-colors ${
                      tool === "eraser"
                        ? "bg-[#0099FF] text-white"
                        : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Eraser className="h-4 w-4" />
                  </button>
                </div>

                {/* Canvas Actions & VIEW FULL SKETCH ↗ */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 sm:border-l sm:border-white/10 sm:pl-3">
                  <button
                    onClick={handleUndo}
                    disabled={historyIndex <= 0}
                    title="Undo"
                    aria-label="Undo"
                    className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                  >
                    <Undo2 className="h-4 w-4" />
                  </button>

                  <button
                    onClick={handleRedo}
                    disabled={historyIndex >= history.length - 1}
                    title="Redo"
                    aria-label="Redo"
                    className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                  >
                    <Redo2 className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => handleApplyTemplate({ id: "blank" })}
                    title="Clear Canvas"
                    aria-label="Clear Canvas"
                    className="p-2 rounded-full text-red-400 hover:text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setAdvancedProductPreview((current) => !current)}
                    aria-pressed={advancedProductPreview}
                    title="Edit the complete artwork placement and wrap on the selected novelty"
                    className={`rounded-full border px-2.5 sm:px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide transition-colors ${advancedProductPreview ? "border-[#0099FF] bg-[#0099FF]/20 text-white" : "border-white/10 text-white/65 hover:bg-white/10 hover:text-white"}`}
                  >
                    <span className="sm:hidden">{advancedProductPreview ? "WRAP ON" : "WRAP"}</span>
                    <span className="hidden sm:inline">{advancedProductPreview ? "ADVANCED MODE ON" : "ADVANCED CUSTOMIZATION"}</span>
                  </button>

                  {/* PROMINENT VIEW FULL SKETCH BUTTON */}
                  <button
                    onClick={() => { if (advancedProductPreview) setAdvancedProductPreview(false); setIsFullSketchMode(true); }}
                    className="inline-flex items-center gap-1.5 rounded-full blue-gradient-bg px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_15px_rgba(0,153,255,0.4)] hover:brightness-110 transition-all"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="sm:hidden">FULL STUDIO</span>
                    <span className="hidden sm:inline">VIEW FULL SKETCH ↗</span>
                  </button>
                </div>
              </div>

              {advancedProductPreview && <div className="mb-4 grid gap-3 rounded-2xl border border-[#168cff]/25 bg-[#061426]/90 p-4 sm:grid-cols-2">
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2">
                  <div><p className="m-0 text-[10px] font-bold uppercase tracking-[.18em] text-[#63baff]">ADVANCED SURFACE DESIGN</p><p className="mt-1 text-xs text-white/55">Drag the artwork on the item. These controls adjust the complete design as it wraps across the printable surface.</p></div>
                  <button type="button" onClick={() => setSurfaceTransform(getDefaultSurfaceTransform(selectedProductId))} className="rounded-full border border-white/15 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-white/70 hover:border-[#168cff] hover:text-white">Reset placement</button>
                </div>
                <label className="grid gap-1.5 text-[10px] font-semibold text-white/65">Artwork size <span className="text-[#62baff]">{surfaceTransform.zoom.toFixed(2)}×</span><input type="range" min="0.45" max="3.2" step="0.05" value={surfaceTransform.zoom} onChange={(event) => setSurfaceTransform((current) => ({ ...current, zoom: Number(event.target.value) }))} className="w-full accent-[#0099FF]" /></label>
                <label className="grid gap-1.5 text-[10px] font-semibold text-white/65">Rotate on item <span className="text-[#62baff]">{Math.round(surfaceTransform.rotation)}°</span><input type="range" min="-180" max="180" step="1" value={surfaceTransform.rotation} onChange={(event) => setSurfaceTransform((current) => ({ ...current, rotation: Number(event.target.value) }))} className="w-full accent-[#0099FF]" /></label>
                <label className="grid gap-1.5 text-[10px] font-semibold text-white/65">Wrap / surface curve <span className="text-[#62baff]">{surfaceTransform.warp.toFixed(2)}</span><input type="range" min="-0.32" max="0.32" step="0.01" value={surfaceTransform.warp} onChange={(event) => setSurfaceTransform((current) => ({ ...current, warp: Number(event.target.value) }))} className="w-full accent-[#0099FF]" /></label>
                <label className="grid gap-1.5 text-[10px] font-semibold text-white/65">Horizontal placement <span className="text-[#62baff]">{Math.round(surfaceTransform.x)} px</span><input type="range" min="-220" max="220" step="1" value={surfaceTransform.x} onChange={(event) => setSurfaceTransform((current) => ({ ...current, x: Number(event.target.value) }))} className="w-full accent-[#0099FF]" /></label>
                <label className="grid gap-1.5 text-[10px] font-semibold text-white/65">Vertical placement <span className="text-[#62baff]">{Math.round(surfaceTransform.y)} px</span><input type="range" min="-160" max="160" step="1" value={surfaceTransform.y} onChange={(event) => setSurfaceTransform((current) => ({ ...current, y: Number(event.target.value) }))} className="w-full accent-[#0099FF]" /></label>
              </div>}

              {/* Main HTML5 Interactive Canvas Container */}
              <div className="relative flex items-center justify-center rounded-[16px] sm:rounded-[18px] bg-[#040b15] border border-white/10 overflow-hidden min-h-[300px] sm:min-h-[420px] md:min-h-[440px]">
                {advancedProductPreview && <div className="absolute left-1/2 top-2.5 z-20 max-w-[90%] -translate-x-1/2 truncate rounded-full border border-[#43b5ff]/35 bg-[#061426]/90 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-[#9ed6ff]">Wrapped on {selectedProduct.title} · drag to position</div>}
                
                {/* Vertical Brush & Eraser Size Slider on Left */}
                {(tool === "brush" || tool === "eraser") && <div className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1.5 sm:gap-2 rounded-full bg-[#050f1c]/90 p-1.5 sm:p-2.5 border border-white/10 backdrop-blur-md">
                  <span className="text-[8px] sm:text-[9px] font-bold text-white/50">SIZE</span>
                  <input
                    type="range"
                    min="2"
                    max="32"
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className="h-24 sm:h-32 w-2 accent-[#0099FF] cursor-pointer"
                    style={{ writingMode: "vertical-lr", direction: "rtl" }}
                  />
                  <span className="text-[10px] font-bold text-[#0099FF]">{brushSize}</span>
                </div>}

                {renderPlateCanvasOverlayBanner()}

                {/* Actual Interactive Compact Canvas */}
                <canvas
                  ref={compactCanvasRef}
                  width={640}
                  height={440}
                  onPointerDown={advancedProductPreview ? startSurfaceDrag : (e) => startDrawing(e, compactCanvasRef)}
                  onPointerMove={advancedProductPreview ? moveSurfaceArtwork : (e) => draw(e, compactCanvasRef)}
                  onPointerUp={advancedProductPreview ? stopSurfaceDrag : stopDrawing}
                  onPointerCancel={advancedProductPreview ? stopSurfaceDrag : stopDrawing}
                  onPointerLeave={() => { if (hoveredPlateTextKey) setHoveredPlateTextKey(null); }}
                  className={`w-full max-w-[640px] h-[300px] sm:h-[400px] md:h-[440px] touch-none object-contain ${advancedProductPreview ? "cursor-grab active:cursor-grabbing" : selectedProductId === "sequence-pillows" && sequinDesign.swipeEnabled ? "cursor-crosshair" : hoveredPlateTextKey ? "cursor-pointer" : tool === "select" ? "cursor-move" : "cursor-crosshair"}`}
                />
                {renderProductViewControls()}

                {/* Bottom Color Palette Bar with Edit RGB Spectrum Button (Visible for Brush & Selected Text) */}
                {(tool === "brush" || selectedDesignObject?.type === "text") && <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[94%]">
                  {showColorPicker && (
                    <div className="mb-3">
                      <RGBSpectrumPicker
                        activeColor={selectedDesignObject?.type === "text" ? (selectedDesignObject.color || brushColor) : brushColor}
                        onChangeColor={handleSelectStudioColor}
                        onClose={() => setShowColorPicker(false)}
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2 rounded-full bg-[#050f1c]/95 px-3.5 py-1.5 border border-white/15 backdrop-blur-md shadow-2xl overflow-x-auto max-w-full">
                    <button
                      type="button"
                      onClick={() => setShowColorPicker(!showColorPicker)}
                      className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full transition-all border shrink-0 ${
                        showColorPicker
                          ? "bg-[#0099FF] text-white border-[#0099FF] shadow-[0_0_12px_rgba(0,153,255,0.5)]"
                          : "bg-white/5 text-[#0099FF] border-white/10 hover:bg-[#0099FF]/20 hover:text-white"
                      }`}
                      title="Edit RGB Spectrum Color"
                    >
                      <Palette className="h-3.5 w-3.5" />
                      <span>EDIT RGB</span>
                    </button>

                    <div className="h-4 w-px bg-white/15 mx-0.5 shrink-0" />

                    {PRESET_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => handleSelectStudioColor(hex)}
                        style={{ backgroundColor: hex }}
                        className={`h-5 w-5 shrink-0 rounded-full transition-transform ${
                          (selectedDesignObject?.type === "text" ? selectedDesignObject.color : brushColor) === hex
                            ? "ring-2 ring-white scale-125"
                            : "opacity-80 hover:opacity-100"
                        }`}
                      />
                    ))}
                  </div>
                </div>}
              </div>

              {renderPlateInlineTextBar()}

              {/* RESTORED: Selected Object Controls Panel Directly Below Main Canvas! */}
              {selectedDesignObject && !["Position", "Size", "Placement"].includes(activeStyleTab) && (
                <div className="mt-4">
                  {renderObjectControls("compact")}
                </div>
              )}

              {renderStickerStrip("Assets & stickers")}
            </div>

            {/* ================= 4. RESTORED UPLOAD SECTION ("OR UPLOAD YOUR PHOTO") ================= */}
            <div className="order-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="lg:hidden inline-flex h-5 items-center rounded-full bg-[#0099FF]/20 px-2 text-[10px] font-extrabold uppercase tracking-wider text-[#5ec1ff]">
                  Step 3
                </span>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0099FF]">
                  ADD PHOTOS, TEXT &amp; ART
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {/* 1. Upload Photo Button Card */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <Upload className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      UPLOAD PHOTO
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      PNG, JPG, WEBP • Auto BG removal ready
                    </span>
                  </div>
                </button>

                {/* 2. Take Live Webcam Photo Card */}
                <button
                  type="button"
                  onClick={() => setShowCameraModal(true)}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <Camera className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      TAKE LIVE PHOTO
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      Snap webcam selfie or mascot photo
                    </span>
                  </div>
                </button>

                {/* 2b. Send Photo From Phone QR Bridge Card */}
                <button
                  type="button"
                  onClick={() => setShowPhoneBridgeModal(true)}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <Smartphone className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      SEND PHOTO FROM PHONE
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      Scan QR on iPhone/Android to beam camera-roll selfies
                    </span>
                  </div>
                </button>

                {/* 3. Head & Patch Cutout Studio Card */}
                {showHeadCutout && <button
                  type="button"
                  onClick={() => setShowHeadCutoutModal(true)}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <UserCheck className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      HEAD & PATCH CUTOUT
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      Small (3×2¾″) & Large (6.6×7.6″) Doll / Hat Crop
                    </span>
                  </div>
                </button>}

                {/* 4. Fuse 2 Images Studio Card */}
                <button
                  type="button"
                  onClick={() => setShowImageFusionModal(true)}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <Sparkles className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      FUSE 2 IMAGES
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      Combine 2 photos side-by-side or double exposure
                    </span>
                  </div>
                </button>

                {/* 5. Add Background Photo Card */}
                <button
                  type="button"
                  onClick={() => fuseInputRef.current?.click()}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <Layers className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      ADD BACKGROUND PHOTO
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      Place behind artwork, then move, crop, or resize
                    </span>
                  </div>
                </button>

                {/* 6. 41-Font Typography & Engraving Studio Card */}
                <button
                  type="button"
                  onClick={() => {
                    setEditingTextLayer(null);
                    setPendingTextCoords(null);
                    setShowRichTextModal(true);
                  }}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <Type className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      41-FONT TEXT STUDIO
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      2-Tone, Rainbow, Outline, Shadow, Arc & Ring Fonts
                    </span>
                  </div>
                </button>

                {/* 7. 50 Stencils, Tattoo Motifs & Mustaches Card */}
                <button
                  type="button"
                  onClick={() => openStudioLibrary("stencils")}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <Sparkles className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      50 STENCILS &amp; MOTIFS
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      Henna stencils, tattoo motifs, mustaches &amp; party props
                    </span>
                  </div>
                </button>

                {/* 8. Architectural Letter Art & VR Booth Card */}
                <button
                  type="button"
                  onClick={() => openStudioLibrary("letter-art")}
                  className="group flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-[18px] sm:rounded-[20px] border-2 border-dashed border-white/20 bg-[#061426]/50 p-3.5 sm:p-6 text-center transition-all duration-300 hover:border-[#0099FF] hover:bg-[#091b33]/80 hover:shadow-[0_0_24px_rgba(0,153,255,0.15)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#0099FF] group-hover:bg-[#0099FF]/20">
                    <ImageIcon className="h-5 w-5 text-white/80 group-hover:text-[#0099FF]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#0099FF]">
                      LETTER ART &amp; GALLERY
                    </span>
                    <span className="mt-1 block text-[11px] text-white/50">
                      Spell framed photographic words, browse gallery &amp; VR booth
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* ================= 5. NAME YOUR DESIGN & PRODUCT NOTES ================= */}
            <div className="order-6 flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="studio-design-title" className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0099FF]">
                  NAME YOUR DESIGN (OPTIONAL)
                </label>
                <input
                  id="studio-design-title"
                  type="text"
                  maxLength={40}
                  value={designTitle}
                  onChange={(e) => setDesignTitle(e.target.value)}
                  placeholder={`e.g. Alex's ${selectedProduct.title}`}
                  className="w-full rounded-[14px] border border-white/15 bg-[#061426] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#0099FF] focus:outline-none focus:ring-1 focus:ring-[#0099FF] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="lg:hidden inline-flex h-5 items-center rounded-full bg-[#0099FF]/20 px-2 text-[10px] font-extrabold uppercase tracking-wider text-[#5ec1ff]">
                    Step 4
                  </span>
                  <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0099FF]">
                    DESCRIBE YOUR PRODUCT
                  </label>
                </div>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add details about your design, colors, text, or any special requests..."
                  rows={3}
                  className="w-full rounded-[18px] sm:rounded-[20px] border border-white/15 bg-[#061426] p-4 sm:p-5 text-sm text-white placeholder-white/40 focus:border-[#0099FF] focus:outline-none focus:ring-1 focus:ring-[#0099FF] transition-all resize-none"
                />
              </div>
            </div>

            {/* ================= 6. PRODUCTION PRINT SUITE + GENERATE CTA ================= */}
            <div className="order-7 rounded-[20px] sm:rounded-[22px] border border-white/15 bg-[#061426] p-3.5 sm:p-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
              {/* Primary CTA first on mobile, right-aligned on desktop */}
              <button
                type="button"
                onClick={handleGenerate}
                className="order-1 sm:order-2 group inline-flex h-[52px] w-full sm:w-auto items-center justify-center gap-3 rounded-full blue-gradient-bg px-8 sm:px-9 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-[0_0_30px_rgba(0,153,255,0.4)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_50px_rgba(0,153,255,0.75)] sm:hover:scale-105"
              >
                GENERATE / SAVE →
              </button>

              <div className="order-2 sm:order-1 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
                {/* 1. Send to Event Print Queue (Ticket #) */}
                <button
                  type="button"
                  disabled={isSendingToPrinter}
                  onClick={handleSendToPrinterQueue}
                  className="inline-flex h-[46px] sm:h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 sm:px-6 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(245,158,11,0.45)] transition-all hover:brightness-110 disabled:opacity-40"
                >
                  <Printer className="h-4 w-4 shrink-0" />
                  <span>{isSendingToPrinter ? "SENDING TO QUEUE…" : "SEND TO PRINTER (TICKET #)"}</span>
                </button>

                <div className="grid grid-cols-2 sm:contents gap-2">
                  {/* 2. Edit & Print Production Studio */}
                  <button
                    type="button"
                    onClick={handleOpenPostDesignEditor}
                    className="inline-flex h-[44px] sm:h-[50px] items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-emerald-400/45 bg-emerald-600/20 px-3 sm:px-5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-200 hover:bg-emerald-600/35"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                    <span>EDIT &amp; PRINT</span>
                  </button>

                  {/* 3. Multi-Up Print Sheet Composer (1/2/4/6/9) */}
                  <button
                    type="button"
                    onClick={() => handleOpenPrintSheetComposer()}
                    className="inline-flex h-[44px] sm:h-[50px] items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-[#0099FF]/45 bg-[#0099FF]/15 px-3 sm:px-5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0099FF]/25"
                  >
                    <Grid className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#63baff]" />
                    <span>PRINT SHEET</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>}

      {/* ================= DEDICATED {guided ? "ADVANCED EDITOR" : "FULL SKETCH STUDIO"} MODE OVERLAY ================= */}
      {isFullSketchMode && (
        <div className="novelty-workspace fixed inset-0 z-[80] flex h-dvh min-h-0 flex-col overflow-hidden bg-[#040c17] text-white animate-in fade-in duration-200">
          
          {/* FULL SKETCH TOP TOOLBAR */}
          <div className="min-h-14 sm:h-16 border-b border-white/10 bg-[#061426] px-3 sm:px-6 py-2 sm:py-0 flex items-center justify-between gap-2 shrink-0">
            <div className="flex min-w-0 items-center gap-2 sm:gap-4">
              <button
                onClick={() => setIsFullSketchMode(false)}
                className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-white/5 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">BACK TO CUSTOMIZER</span>
                <span className="sm:hidden">BACK</span>
              </button>

              <div className="h-6 w-px bg-white/10 hidden sm:block" />

              <div className="min-w-0">
                <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-[#0099FF]">
                  FULL SKETCH STUDIO
                </span>
                <h3 className="truncate text-xs sm:text-base font-bold text-white leading-tight">
                  {selectedProduct.title}
                </h3>
              </div>
            </div>

            {/* Right Quick Actions */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                onClick={handleUndo}
                disabled={historyIndex <= 0}
                className="p-2 sm:p-2.5 rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 disabled:opacity-30"
                title="Undo"
              >
                <Undo2 className="h-4 w-4" />
              </button>

              <button
                onClick={handleRedo}
                disabled={historyIndex >= history.length - 1}
                className="p-2 sm:p-2.5 rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 disabled:opacity-30"
                title="Redo"
              >
                <Redo2 className="h-4 w-4" />
              </button>

              <button
                onClick={() => handleApplyTemplate({ id: "blank" })}
                className="hidden sm:inline-flex p-2.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                title="Clear Workspace"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              {!guided && <button
                type="button"
                onClick={ handleOpenPostDesignEditor }
                className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-200 hover:bg-emerald-500/25"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Edit &amp; Print</span>
              </button>}

              {!guided && <button
                type="button"
                onClick={ handleSendToPrinterQueue }
                className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:brightness-110"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Send to Queue</span>
              </button>}

              <button
                onClick={() => setIsFullSketchMode(false)}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full blue-gradient-bg px-3.5 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.4)] hover:brightness-110"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span className="sm:hidden">DONE</span>
                <span className="hidden sm:inline">SAVE SKETCH</span>
              </button>
            </div>
          </div>

          {/* MAIN FULL SKETCH WORKSPACE BODY (Vertical stacked Canvas + Tabbed Drawer on Mobile, 3-Column Studio on Desktop) */}
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row overflow-hidden">
            
            {/* LEFT TOOLBOX SIDEBAR (Desktop: always visible left column; Mobile: shown when 'tools' tab active) */}
            <div className={`${fullSketchMobileTab === "tools" ? "flex" : "hidden lg:flex"} order-3 lg:order-1 custom-scrollbar min-h-0 flex-1 lg:flex-none w-full lg:w-64 shrink-0 flex-col gap-5 sm:gap-6 overflow-y-auto overscroll-contain border-t lg:border-t-0 lg:border-r border-white/10 bg-[#061222] p-4`}>
              {/* Tool Selector */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 block mb-2">
                  TOOLS
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "select", name: "Select", icon: MousePointer },
                    { id: "brush", name: "Draw", icon: Pencil },
                    { id: "text", name: "Text", icon: Type },
                    { id: "eraser", name: "Eraser", icon: Eraser },
                  ].map((t) => {
                    const Icon = t.icon;
                    const isActive = tool === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setTool(t.id)}
                        className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition-all ${
                          isActive
                            ? "border-[#0099FF] bg-[#0099FF]/20 text-white shadow-[0_0_12px_rgba(0,153,255,0.3)]"
                            : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brush & Eraser Size Controls (RESTORED for Eraser too!) */}
              {(tool === "brush" || tool === "eraser") && <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-bold text-white/70">
                  <span>{tool === "eraser" ? "ERASER SIZE" : "BRUSH SIZE"}</span>
                  <span className="text-[#0099FF]">{brushSize}px</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="36"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-full accent-[#0099FF] cursor-pointer"
                />
              </div>}

              {/* RESTORED: Always-Accessible Color Palette & RGB Spectrum in Full Sketch Sidebar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                    COLOR PALETTE
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowFullColorPicker(!showFullColorPicker)}
                    className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border transition-all ${
                      showFullColorPicker
                        ? "bg-[#0099FF] text-white border-[#0099FF]"
                        : "bg-[#0099FF]/10 text-[#0099FF] border-[#0099FF]/30 hover:bg-[#0099FF]/20"
                    }`}
                  >
                    <Palette className="h-3 w-3" />
                    <span>Edit RGB</span>
                  </button>
                </div>

                {showFullColorPicker && (
                  <div className="mb-3">
                    <RGBSpectrumPicker
                      activeColor={selectedDesignObject?.type === "text" ? (selectedDesignObject.color || brushColor) : brushColor}
                      onChangeColor={handleSelectStudioColor}
                      onClose={() => setShowFullColorPicker(false)}
                    />
                  </div>
                )}

                <div className="grid grid-cols-4 gap-2">
                  {PRESET_COLORS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => handleSelectStudioColor(hex)}
                      style={{ backgroundColor: hex }}
                      className={`h-9 w-full rounded-lg border border-white/20 transition-transform ${
                        (selectedDesignObject?.type === "text" ? selectedDesignObject.color : brushColor) === hex
                          ? "ring-2 ring-white scale-110"
                          : "hover:scale-105"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Quick Image & Studio Tools in Sidebar */}
              <div className="border-t border-white/10 pt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <Upload className="h-4 w-4 text-[#0099FF]" />
                  <span>Upload Graphic</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCameraModal(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <Camera className="h-4 w-4 text-[#0099FF]" />
                  <span>Take Live Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPhoneBridgeModal(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <Smartphone className="h-4 w-4 text-[#0099FF]" />
                  <span>Phone QR Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => openStudioLibrary("stencils")}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <ImageIcon className="h-4 w-4 text-[#0099FF]" />
                  <span>Library &amp; Stencils</span>
                </button>
                {!guided && <button
                  type="button"
                  onClick={ () => setShowQRModal(true) }
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <QrCode className="h-4 w-4 text-[#0099FF]" />
                  <span>QR Decal &amp; Poster</span>
                </button>}
                {showHeadCutout && <button
                  type="button"
                  onClick={() => setShowHeadCutoutModal(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <UserCheck className="h-4 w-4 text-[#0099FF]" />
                  <span>Head / Patch Cutout</span>
                </button>}
                <button
                  type="button"
                  onClick={() => setShowImageFusionModal(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <Sparkles className="h-4 w-4 text-[#0099FF]" />
                  <span>Fuse 2 Images</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingTextLayer(null);
                    setPendingTextCoords(null);
                    setShowRichTextModal(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#0099FF]/40 bg-[#0099FF]/15 p-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0099FF]/25"
                >
                  <Type className="h-4 w-4 text-[#38adff]" />
                  <span>41-Font Text Studio</span>
                </button>
              </div>
            </div>

            {/* CENTER FULL CANVAS AREA (Always visible on top on mobile, center column on desktop) */}
            <div className="order-1 lg:order-2 custom-scrollbar relative flex shrink-0 lg:shrink lg:min-h-0 min-w-0 lg:flex-1 flex-col items-center lg:overflow-y-auto overscroll-contain bg-[#030912] p-2.5 sm:p-4 lg:p-6">
              <div className="relative w-full lg:w-auto flex items-center justify-center rounded-2xl border border-white/15 bg-[#070e1b] p-2 sm:p-4 shadow-2xl">
                {renderPlateCanvasOverlayBanner()}
                <canvas
                  ref={fullCanvasRef}
                  width={640}
                  height={440}
                  onPointerDown={advancedProductPreview ? undefined : (e) => startDrawing(e, fullCanvasRef)}
                  onPointerMove={advancedProductPreview ? undefined : (e) => draw(e, fullCanvasRef)}
                  onPointerUp={advancedProductPreview ? undefined : stopDrawing}
                  onPointerCancel={advancedProductPreview ? undefined : stopDrawing}
                  onPointerLeave={() => { if (hoveredPlateTextKey) setHoveredPlateTextKey(null); }}
                  className={`w-full lg:w-[800px] h-[min(31dvh,65vw)] lg:h-[540px] touch-none object-contain max-w-full lg:max-h-[70vh] ${advancedProductPreview ? "cursor-default" : selectedProductId === "sequence-pillows" && sequinDesign.swipeEnabled ? "cursor-crosshair" : hoveredPlateTextKey ? "cursor-pointer" : tool === "select" ? "cursor-move" : "cursor-crosshair"}`}
                />
                {renderProductViewControls()}
              </div>

              <div className="hidden lg:block w-full max-w-[820px]">{renderPlateInlineTextBar()}</div>

              <div className="hidden lg:block w-full">
                {renderStickerStrip("Sticker collection")}
              </div>
            </div>

            {/* MOBILE-ONLY TAB BAR BELOW CANVAS (Easy switching between Options, Tools & Stickers) */}
            <div role="tablist" aria-label="Studio controls" className="order-2 lg:hidden grid grid-cols-4 border-y border-white/10 bg-[#061426] p-1.5 gap-1.5 shrink-0">
              {[
                { id: "options", label: "Product" },
                { id: "tools", label: "Create" },
                { id: "stickers", label: "Layers" },
                { id: "edit", label: "Adjust" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={fullSketchMobileTab === tab.id}
                  onClick={() => setFullSketchMobileTab(tab.id)}
                  className={`rounded-xl min-h-11 py-2 text-xs font-bold transition-colors ${
                    fullSketchMobileTab === tab.id
                      ? "bg-[#0099FF] text-white shadow-[0_0_12px_rgba(0,153,255,0.35)]"
                      : "bg-white/5 text-white/65"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* MOBILE-ONLY STICKERS & LAYERS TAB CONTENT */}
            {fullSketchMobileTab === "stickers" && (
              <div className="order-3 lg:hidden custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#061222] p-3.5 space-y-4">
                {renderStickerStrip("Sticker collection")}
                {renderLayersPanel()}
              </div>
            )}

            {fullSketchMobileTab === "edit" && (
              <div className="order-3 lg:hidden min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#061222] p-3 space-y-3">
                {selectedProductId === "license-plate" && renderPlateInlineTextBar()}
                {renderObjectControls("full") || (selectedProductId !== "license-plate" && (
                  <button className="w-full rounded-xl bg-sky-600 p-3 text-sm font-bold" onClick={() => setFullSketchMobileTab("stickers")}>Choose a layer to adjust</button>
                ))}
              </div>
            )}

            {/* RIGHT SIDEBAR (Desktop: always visible right column; Mobile: shown when 'options' tab active) */}
            <div className={`${fullSketchMobileTab === "options" ? "flex" : "hidden lg:flex"} order-3 lg:order-3 custom-scrollbar min-h-0 flex-1 lg:flex-none w-full lg:w-72 shrink-0 flex-col gap-5 overflow-y-auto overscroll-contain lg:border-l border-white/10 bg-[#061222] p-4`}>
              <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-3" aria-label={`${selectedProduct.title} style options`}>
                <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-[#38adff]">{selectedProduct.title} options</h3>
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={`${selectedProduct.title} style options`}>
                  {selectedProduct.styles.map((stylePill) => <button key={stylePill} type="button" role="tab" aria-selected={activeStyleTab === stylePill} onClick={() => togglePill(stylePill)} className={`rounded-full border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${activeStyleTab === stylePill ? "border-[#0099FF] bg-[#0099FF]/20 text-white" : "border-white/10 bg-white/5 text-white/65 hover:text-white"}`}>{stylePill}</button>)}
                </div>
              </section>
              {renderStyleTabPanel()}
              
              <div className="hidden lg:block space-y-4">{renderLayersPanel()}{renderObjectControls("full")}</div>

              {/* 3. BOTTOM CARD: Quick Actions (Matching user reference photo 5) */}
              <div className="rounded-2xl border border-white/10 bg-[#040c18] p-3.5 shadow-lg flex flex-col gap-2">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Quick Actions</span>
                  <span className="max-w-32 truncate text-[10px] text-white/50" title={selectedDesignName}>
                    {selectedDesignName}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={duplicateSelectedLayer}
                    disabled={!selectedLayerId}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 text-[10px] font-semibold"
                  >
                    <Copy className="h-4 w-4 text-[#0099FF] mb-1" />
                    <span>Duplicate</span>
                  </button>
                  <button
                    onClick={() => flipSelectedLayer("flipX")}
                    disabled={!selectedLayerId}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 text-[10px] font-semibold"
                  >
                    <FlipHorizontal className="h-4 w-4 text-[#0099FF] mb-1" />
                    <span>Flip Horiz</span>
                  </button>
                  <button
                    onClick={() => flipSelectedLayer("flipY")}
                    disabled={!selectedLayerId}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 text-[10px] font-semibold"
                  >
                    <FlipVertical className="h-4 w-4 text-[#0099FF] mb-1" />
                    <span>Flip Vert</span>
                  </button>
                  <button
                    onClick={() => moveSelectedLayer(1)}
                    disabled={!selectedLayerId}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 text-[10px] font-semibold"
                  >
                    <Layers className="h-4 w-4 text-[#0099FF] mb-1" />
                    <span>Forward</span>
                  </button>
                  <button
                    onClick={() => moveSelectedLayer(-1)}
                    disabled={!selectedLayerId}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 text-[10px] font-semibold"
                  >
                    <Layers className="h-4 w-4 text-[#0099FF] mb-1" />
                    <span>Backward</span>
                  </button>
                  <button
                    onClick={deleteSelectedLayer}
                    disabled={!selectedLayerId}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-30 text-[10px] font-semibold"
                  >
                    <Trash2 className="h-4 w-4 text-red-400 mb-1" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* MOBILE STICKY ACTION BAR INSIDE FULL STUDIO (send to printer / edit without leaving editor) */}
          {designError && <p role="alert" className="lg:hidden shrink-0 bg-[#061426] px-3 pt-2 text-xs text-amber-200">{designError}</p>}
          <div className="lg:hidden shrink-0 border-t border-white/10 bg-[#061426] px-3 py-2.5 flex items-center gap-2">
            {!guided && <button
              type="button"
              disabled={isSendingToPrinter}
              onClick={ handleSendToPrinterQueue }
              className="flex-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_0_16px_rgba(245,158,11,0.35)] disabled:opacity-40"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" />
              <span>{isSendingToPrinter ? "Sending…" : "Send to Printer"}</span>
            </button>}
            {!guided && <button
              type="button"
              onClick={ handleOpenPostDesignEditor }
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-3.5 text-[11px] font-bold uppercase tracking-wider text-emerald-200"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Edit/Print</span>
            </button>}
          </div>
        </div>
      )}

      {/* ================= GENERATE / SUBMISSION MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-md">
          <div className="relative max-h-[90dvh] overflow-y-auto custom-scrollbar max-w-lg w-full rounded-[24px] border border-white/20 bg-[#061426] p-5 sm:p-8 shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {!isSubmitted ? (
              <>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0099FF]">
                  <Sparkles className="h-4 w-4" /> DESIGN SUMMARY
                </div>
                <h3 className="mt-2 text-2xl font-bold font-serif text-white">
                  {selectedProduct.title}
                </h3>

                <div className="mt-4 relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-white/10 bg-black">
                  <img
                    src={previewDataUrl}
                    alt="Custom design preview"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="mt-4 space-y-2 text-xs text-white/70 border-t border-b border-white/10 py-3">
                  <div className="flex justify-between">
                    <span>Product:</span>
                    <span className="font-semibold text-white">{selectedProduct.title}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-white/60">Selected Styles:</span>
                    {activePills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full bg-[#0099FF]/20 px-3 py-0.5 text-xs text-[#0099FF] font-semibold border border-[#0099FF]/30"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                  {description && (
                    <div className="pt-2 text-white/60 italic border-t border-white/5">
                      "{description}"
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white"
                  >
                    Edit Design
                  </button>
                  <button
                    onClick={handleConfirmSubmit}
                    disabled={isSavingDesign}
                    className="inline-flex items-center gap-2 rounded-full blue-gradient-bg px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,153,255,0.5)] hover:brightness-110"
                  >
                    {isSavingDesign ? "SAVING DESIGN…" : "GET DESIGN"} <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {designError && <p role="alert" className="mt-3 text-right text-xs text-red-300">{designError}</p>}
              </>
            ) : (
              <div className="py-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0099FF]/20 text-[#0099FF]"><Check className="h-6 w-6" /></div>
                <h3 className="mt-4 text-2xl font-bold font-serif text-white">Your design is ready</h3>
                <p className="mt-2 text-sm text-white/65">Choose how you’d like to get your {savedDesign?.productTitle || "novelty"}.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button onClick={() => navigate(`/quote?novelty=${encodeURIComponent(savedDesign?.id || "")}`)} className="rounded-2xl border border-[#168fff]/50 bg-[#0785ef]/15 p-4 text-left hover:bg-[#0785ef]/25">
                    <strong className="block text-sm text-white">ONSITE</strong><span className="mt-1 block text-xs text-white/60">Add quantities, then build your event quote.</span>
                  </button>
                  <button onClick={() => navigate(`/novelty-order?design=${encodeURIComponent(savedDesign?.id || "")}`)} className="rounded-2xl border border-white/15 bg-white/5 p-4 text-left hover:bg-white/10">
                    <strong className="block text-sm text-white">DROPSHIPPING</strong><span className="mt-1 block text-xs text-white/60">Shop designs, quantities, and delivery address.</span>
                  </button>
                </div>
                <button onClick={() => { setShowModal(false); setIsSubmitted(false); navigate("/novelties"); }} className="mt-4 w-full py-2 text-xs font-bold uppercase tracking-wider text-white/50 hover:text-white">Maybe later</button>
              </div>
            )}
          </div>
        </div>
      )}

      {renderStickerPanel()}

      {/* ================= PHASE 1 STUDIO MODALS ================= */}
      <CameraCaptureModal
        isOpen={showCameraModal}
        onClose={() => setShowCameraModal(false)}
        onCapturePhoto={guided && !isFullSketchMode && selectedProductId === "custom-socks" ? addSockPhoto : handleAddDataUrlImageToCanvas}
      />
      <EdgeSmootherModal
        isOpen={showEdgeSmootherModal}
        onClose={() => setShowEdgeSmootherModal(false)}
        targetImageObj={selectedImage || selectedBackgroundImage}
        onApplyProcessedImage={handleReplaceSelectedImageDataUrl}
      />
      <PrecisionEraserModal
        isOpen={showPrecisionEraserModal}
        onClose={() => setShowPrecisionEraserModal(false)}
        targetImageObj={selectedImage || selectedBackgroundImage}
        onApplyErasedImage={handleReplaceSelectedImageDataUrl}
      />
      <HeadCutoutStudioModal
        isOpen={showHeadCutoutModal && showHeadCutout}
        onClose={() => setShowHeadCutoutModal(false)}
        initialImageObj={selectedImage || selectedBackgroundImage}
        defaultPresetId={
          selectedProductId === "laser-keychains"
            ? "oval-portrait"
            : selectedProductId === "pillow-dolls"
            ? headCutoutPreset
            : ["trucker-hats", "hats-beanies"].includes(selectedProductId)
            ? "circle-patch"
            : headCutoutPreset
        }
        onAddCutoutToCanvas={handleAddDataUrlImageToCanvas}
      />
      <ImageFusionModal
        isOpen={showImageFusionModal}
        onClose={() => setShowImageFusionModal(false)}
        onAddFusedImage={handleAddDataUrlImageToCanvas}
      />
      <RichTextStudioModal
        isOpen={showRichTextModal}
        onClose={() => {
          setShowRichTextModal(false);
          setEditingTextLayer(null);
        }}
        defaultColor={brushColor}
        selectedProductId={selectedProductId}
        initialTextLayer={editingTextLayer}
        onSaveTextLayer={handleSaveRichTextLayer}
      />

      {/* ================= PHASE 2 & 3 CARBON-COPY PRINTING, SHEET & QUEUE MODALS ================= */}
      <PostDesignEditorModal
        isOpen={showPostEditorModal}
        onClose={() => {
          setShowPostEditorModal(false);
          setEditingQueuedJob(null);
        }}
        sourceDataUrl={previewDataUrl}
        productId={selectedProduct.id}
        productTitle={selectedProduct.title}
        editingJob={editingQueuedJob}
        onSaveEditedJobImage={async (jobId, editedUrl) => {
          await updateQueuedJobEditedImage(jobId, editedUrl);
          setEditingQueuedJob(null);
          setShowPrintStationModal(true);
        }}
        onOpenPrintSheet={(editedUrl) => handleOpenPrintSheetComposer(editedUrl, null)}
        onBeforeQueueJob={checkAndConsumeGuestCreationQuota}
        onJobQueued={async (job) => {
          const count = await fetchCrossDeviceWaitingQueueCount();
          setWaitingQueueCount(count);
          setQueuedTicketJob(job);
          setShowGuestTicketModal(true);
        }}
      />
      <PrintSheetComposerModal
        isOpen={showPrintSheetModal}
        onClose={() => {
          setShowPrintSheetModal(false);
          setPrintSheetBatchItems(null);
        }}
        initialImageUrl={printSheetInitUrl}
        productId={selectedProduct.id}
        productTitle={selectedProduct.title}
        batchItems={printSheetBatchItems}
      />
      <PrintStationModal
        isOpen={showPrintStationModal}
        onClose={async () => {
          setShowPrintStationModal(false);
          const count = await fetchCrossDeviceWaitingQueueCount();
          setWaitingQueueCount(count);
        }}
        onGuestPoster={() => { setShowPrintStationModal(false); setShowQRModal(true); }}
        onQueueCountChange={setWaitingQueueCount}
        products={NOVELTY_PRODUCTS}
        onOpenBatchInComposer={(batchList) => handleOpenPrintSheetComposer(null, batchList)}
        onEditQueuedJob={(job) => {
          setEditingQueuedJob(job);
          setShowPostEditorModal(true);
        }}
      />
      <GuestTicketModal
        isOpen={showGuestTicketModal}
        onClose={() => setShowGuestTicketModal(false)}
        job={queuedTicketJob}
      />
      <StudioGalleryAndTemplatesModal
        isOpen={showStudioLibraryModal}
        onClose={() => setShowStudioLibraryModal(false)}
        initialTab={studioLibraryTab}
        products={NOVELTY_PRODUCTS}
        selectedProduct={selectedProduct}
        activeBrushColor={brushColor}
        onSaveCurrentCanvasToGallery={handleSaveCurrentCanvasToGallery}
        onPlaceImageOnCanvas={handleAddDataUrlImageToCanvas}
        onOpenInPostEditor={(imageUrl) => {
          setEditingQueuedJob(null);
          setPreviewDataUrl(imageUrl);
          setShowPostEditorModal(true);
        }}
        onSendToPrintSheet={(imageUrl) => handleOpenPrintSheetComposer(imageUrl, null)}
        onBeforeQueueJob={checkAndConsumeGuestCreationQuota}
        onJobQueued={async (job) => {
          const count = await fetchCrossDeviceWaitingQueueCount();
          setWaitingQueueCount(count);
          setQueuedTicketJob(job);
          setShowGuestTicketModal(true);
        }}
      />
      <PhoneUploadBridgeModal
        isOpen={showPhoneBridgeModal}
        onClose={() => setShowPhoneBridgeModal(false)}
        productTitle={selectedProduct.title}
        onReceivePhoto={handleAddDataUrlImageToCanvas}
      />
      <KioskPinModal
        isOpen={kioskPinPrompt.open}
        onClose={() => setKioskPinPrompt((curr) => ({ ...curr, open: false }))}
        mode={kioskPinPrompt.mode}
        stationTitle={selectedProduct.title}
        onSuccess={() => {
          const cb = kioskPinPrompt.onApproved;
          setKioskPinPrompt({ open: false, mode: "unlock", onApproved: null });
          cb?.();
        }}
      />
      <QRDesignerModal
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
        selectedProduct={selectedProduct}
        onAddQrToCanvas={handleAddDataUrlImageToCanvas}
      />

      {!guided && <Footer />}
    </div>
  );
};

const ticketKey = demo => demo ? "nxtlvl-demo-ticket" : "nxtlvl-guided-ticket";
function lastTicket(demo) {
  try { return JSON.parse(localStorage.getItem(ticketKey(demo))); }
  catch { return null; }
}

export default function StudioEntry({ demo = false }) {
  const [params] = useSearchParams();
  const [product, choose] = useState(null);
  const [revision, restart] = useState(0);
  const [tracking, setTracking] = useState(false);
  if (!demo && params.get("guest") !== "1") return <BuildNovelty />;
  if (!product) {
    const previous = lastTicket(demo);
    return <>
      <ProductPicker choose={choose} guest={!demo} ticket={previous} track={() => setTracking(true)} />
      {tracking && <GuestTicketModal isOpen onClose={() => setTracking(false)} job={previous} />}
    </>;
  }
  return <BuildNovelty key={product + revision} product={product} guided demo={demo}
    back={() => choose(null)} reset={() => restart(n => n + 1)} />;
}
