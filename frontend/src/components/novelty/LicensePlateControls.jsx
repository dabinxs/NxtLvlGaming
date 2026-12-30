import React, { useEffect, useMemo, useState } from "react";
import {
  PLATE_BACKGROUNDS,
  PLATE_OPTIONS,
  US_STATES_PLATES,
  applyPlateBackground,
  applyPlateTemplate,
  applyUsStatePlate,
  createDefaultPlate,
  getPlateThumbnailDataUrl,
  onStateArtReady,
  plateHoleOverlap,
} from "./licensePlateCustomizer";

const BG_GROUPS = ["All", "Cyber & Neon", "Luxury & Street", "Scenic & Vibe", "Sport & Pop"];

const PlateThumb = ({ mode, id, fallback, alt, rev }) => {
  const src = useMemo(() => (rev >= 0 ? getPlateThumbnailDataUrl(mode, id) : ""), [mode, id, rev]);
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        className="mb-1.5 block aspect-[2/1] w-full rounded-md border border-white/15 bg-[#030912] object-contain shadow-sm"
      />
    );
  }
  return (
    <span
      className="mb-1.5 block aspect-[2/1] w-full rounded-md border border-white/15"
      style={{ background: fallback }}
    />
  );
};

export default function LicensePlateControls({ design, setDesign, bounds, activeSection }) {
  const [templateGalleryTab, setTemplateGalleryTab] = useState(
    design.category === "Modern US (50 States)" ? "us-states" : "backgrounds"
  );
  const [bgGroupFilter, setBgGroupFilter] = useState("All");
  const [stateSearch, setStateSearch] = useState("");
  const [thumbRev, setThumbRev] = useState(0);

  useEffect(() => onStateArtReady(() => setThumbRev((v) => v + 1)), []);

  const showAll = !activeSection;
  const show = (...sections) => showAll || sections.includes(activeSection);
  const set = (key, value) => setDesign((current) => ({ ...current, [key]: value }));

  const isUsStateMode = design.category === "Modern US (50 States)";
  const activeState =
    US_STATES_PLATES.find((s) => s.code === (design.usStateCode || "NH")) || US_STATES_PLATES[0];
  const activeBgPreset =
    PLATE_BACKGROUNDS.find((bg) => bg.id === (design.bgPreset || "none")) || PLATE_BACKGROUNDS[0];
  const hasEditableBackground = isUsStateMode || activeBgPreset.id !== "none";

  const activeEditorLabel = isUsStateMode
    ? `${activeState.name} (${activeState.code})`
    : activeBgPreset.name;
  const activeDefaultColor1 = isUsStateMode ? activeState.bgTop : activeBgPreset.color1;
  const activeDefaultColor2 = isUsStateMode ? activeState.bgBottom : activeBgPreset.color2;
  const activeDefaultAccent = isUsStateMode
    ? activeState.accent || activeState.bar
    : activeBgPreset.accent;
  const activeDefaultText = isUsStateMode ? activeState.text : activeBgPreset.textColor;
  const activeDefaultOpacity = isUsStateMode ? 0.9 : activeBgPreset.opacity;
  const activeDefaultAngle = isUsStateMode ? 180 : activeBgPreset.angle;

  const filteredBackgrounds = PLATE_BACKGROUNDS.filter((bg) =>
    bgGroupFilter === "All" ? true : bg.group === bgGroupFilter
  );

  const filteredStates = US_STATES_PLATES.filter((st) => {
    const q = stateSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      st.name.toLowerCase().includes(q) ||
      st.code.toLowerCase().includes(q) ||
      st.slogan.toLowerCase().includes(q) ||
      (st.landmark || "").toLowerCase().includes(q)
    );
  });

  const select = (label, key, options) => (
    <label className="flex items-center justify-between gap-2 text-xs text-white/75">
      <span>{label}</span>
      <select
        value={design[key]}
        onChange={(event) => set(key, event.target.value)}
        className="max-w-44 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-white"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );

  const field = (key, label, placeholder = label) => (
    <label className="grid gap-1 text-xs text-white/75">
      <span>{label}</span>
      <div className="flex items-center gap-1.5">
        <input
          maxLength={key === "main" ? 14 : 28}
          value={design[key] || ""}
          onChange={(event) => set(key, event.target.value.toUpperCase())}
          placeholder={placeholder}
          className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#040c18] px-3 py-2 text-white focus:border-[#0099FF] focus:outline-none"
        />
        {Boolean(design[key]) && (
          <button
            type="button"
            onClick={() => set(key, "")}
            title={`Clear ${label}`}
            className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] font-bold text-white/60 hover:bg-red-500/20 hover:text-red-200"
          >
            ×
          </button>
        )}
      </div>
    </label>
  );

  const overlap = design.holes && plateHoleOverlap(bounds, design);
  const hasMovedText =
    design.topX || design.topY || design.mainX || design.mainY || design.bottomX || design.bottomY;

  return (
    <section
      className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white"
      aria-label="Novelty plate customization"
    >
      <div className="flex justify-between">
        <h3 className="text-sm font-bold uppercase">Novelty Plate Studio</h3>
        <button
          type="button"
          onClick={() => {
            setTemplateGalleryTab("backgrounds");
            setDesign(createDefaultPlate());
          }}
          className="text-xs text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>
      <p className="my-2 text-[11px] text-white/55">
        Novelty/display plate · choose a Pre-Designed Background or any of the 50 US States, then click any text on the plate to edit or drag.
      </p>

      <div className="grid gap-3">
        {show("Text") && (
          <>
            {isUsStateMode ? (
              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[10px] text-white/60">
                State name &amp; tagline are locked to preserve authentic plate layout. Edit your <strong className="text-white">Plate Number</strong> &amp; <strong className="text-white">Date</strong> below.
              </div>
            ) : (
              field("top", "Top header text", "e.g. COMPANY / STATE NAME")
            )}
            {field("main", isUsStateMode ? "Plate number (up to 14 chars)" : "Main plate text (up to 14 chars)", "e.g. YOUR PLATE")}
            {!isUsStateMode && field("bottom", "Bottom slogan / tagline", "e.g. YOURCITY / SLOGAN")}
            {isUsStateMode && ["CA", "MA", "NH", "NY", "TX", "FL", "CO", "AZ", "HI", "NC", "CT", "AL", "AR", "DE", "AK", "DC", "GA", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "WY"].includes(design.usStateCode) && (
              <div className={`grid ${["CA", "MA", "NH", "CO", "AZ", "HI", "AL", "AR", "AK", "DC", "ID", "IN", "KS", "KY", "LA", "ME"].includes(design.usStateCode) ? "grid-cols-2" : "grid-cols-1"} gap-2 rounded-xl border border-[#0099FF]/30 bg-[#040c18] p-2.5`}>
                {["KS", "KY", "WY"].includes(design.usStateCode) && (
                  <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                    <span>{design.usStateCode === "WY" ? "Left Side Number" : "County Sticker"}</span>
                    <input
                      type="text"
                      maxLength={design.usStateCode === "WY" ? 4 : 14}
                      value={design.regCounty !== undefined ? design.regCounty : activeState.defaultCounty || ""}
                      onChange={(event) => set("regCounty", event.target.value.toUpperCase())}
                      placeholder={design.usStateCode === "WY" ? "15" : "JO"}
                      className="w-full rounded-lg border border-white/15 bg-[#061426] px-2.5 py-1.5 text-xs font-bold uppercase text-white focus:border-[#0099FF] focus:outline-none"
                    />
                  </label>
                )}
                {["CA", "MA", "NH", "CO", "AZ", "HI", "AL", "AR", "AK", "DC", "ID", "IN", "KS", "KY", "LA", "ME"].includes(design.usStateCode) && (
                  <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                    <span>Month Sticker</span>
                    <input
                      type="text"
                      maxLength={6}
                      value={design.regMonth !== undefined ? design.regMonth : activeState.defaultMonth || ""}
                      onChange={(event) => set("regMonth", event.target.value.toUpperCase())}
                      placeholder={activeState.defaultMonth || "FEB"}
                      className="w-full rounded-lg border border-white/15 bg-[#061426] px-2.5 py-1.5 text-xs font-bold uppercase text-white focus:border-[#0099FF] focus:outline-none"
                    />
                  </label>
                )}
                {design.usStateCode !== "WY" && (
                  <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                    <span>Date / Year</span>
                    <input
                      type="text"
                      maxLength={6}
                      value={design.regYear !== undefined ? design.regYear : activeState.defaultYear || ""}
                      onChange={(event) => set("regYear", event.target.value.toUpperCase())}
                      placeholder={activeState.defaultYear || "2026"}
                      className="w-full rounded-lg border border-white/15 bg-[#061426] px-2.5 py-1.5 text-xs font-bold uppercase text-white focus:border-[#0099FF] focus:outline-none"
                    />
                  </label>
                )}
              </div>
            )}
            {select("Font", "font", PLATE_OPTIONS.fonts)}
            {select("Alignment", "alignment", ["left", "center", "right"])}
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#040c18] px-2.5 py-1.5 text-xs text-white/80">
                <span>Text color</span>
                <input
                  type="color"
                  value={design.customTextColor || activeDefaultText || "#172b4d"}
                  onChange={(e) =>
                    setDesign((current) => ({
                      ...current,
                      customTextColor: e.target.value,
                      customBgEnabled:
                        current.category === "Modern US (50 States)" ||
                        (current.bgPreset && current.bgPreset !== "none")
                          ? current.customBgEnabled
                          : true,
                      topColor: "",
                      mainColor: "",
                      bottomColor: "",
                    }))
                  }
                  className="h-5 w-7 cursor-pointer bg-transparent border-0"
                />
              </label>
              <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#040c18] px-2.5 py-1.5 text-xs text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(design.emboss)}
                  onChange={(e) => set("emboss", e.target.checked)}
                  className="accent-[#0099FF]"
                />
                3D Emboss
              </label>
            </div>
            <label className="grid gap-1 text-xs text-white/70">
              <span className="flex justify-between">
                <span>Main text size</span>
                <span className="text-[#63baff]">{Math.round((design.mainSize ?? 1) * 100)}%</span>
              </span>
              <input
                type="range"
                min="0.55"
                max="1.35"
                step="0.05"
                value={design.mainSize ?? 1}
                onChange={(event) => set("mainSize", Number(event.target.value))}
                className="w-full accent-[#0099FF]"
              />
            </label>
            {!isUsStateMode && (
              <div className="grid grid-cols-2 gap-2.5">
                <label className="grid gap-1 text-xs text-white/70">
                  <span className="flex justify-between">
                    <span>Top size</span>
                    <span className="text-[#63baff]">{Math.round((design.topSize ?? 1) * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min="0.6"
                    max="1.5"
                    step="0.05"
                    value={design.topSize ?? 1}
                    onChange={(event) => set("topSize", Number(event.target.value))}
                    className="w-full accent-[#0099FF]"
                  />
                </label>
                <label className="grid gap-1 text-xs text-white/70">
                  <span className="flex justify-between">
                    <span>Bottom size</span>
                    <span className="text-[#63baff]">{Math.round((design.bottomSize ?? 1) * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min="0.6"
                    max="1.5"
                    step="0.05"
                    value={design.bottomSize ?? 1}
                    onChange={(event) => set("bottomSize", Number(event.target.value))}
                    className="w-full accent-[#0099FF]"
                  />
                </label>
              </div>
            )}
            <label className="grid gap-1 text-xs text-white/70">
              <span className="flex justify-between">
                <span>Letter spacing</span>
                <span>{design.spacing}px</span>
              </span>
              <input
                type="range"
                min="0"
                max="8"
                value={design.spacing}
                onChange={(event) => set("spacing", Number(event.target.value))}
                className="w-full accent-[#0099FF]"
              />
            </label>
            {hasMovedText && (
              <button
                type="button"
                onClick={() =>
                  setDesign((current) => ({
                    ...current,
                    topX: 0,
                    topY: 0,
                    mainX: 0,
                    mainY: 0,
                    bottomX: 0,
                    bottomY: 0,
                  }))
                }
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#63baff] hover:bg-white/10"
              >
                Re-center Plate Text Positions
              </button>
            )}
          </>
        )}
        {show("Mounting") && (
          <>
            <div className="flex flex-wrap gap-3 text-xs">
              {[
                ["holes", "Mounting holes"],
                ["overlay", "Show safe zones"],
              ].map(([key, label]) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={design[key]}
                    onChange={(event) => set(key, event.target.checked)}
                  />{" "}
                  {label}
                </label>
              ))}
            </div>
            {select("Hole style", "holeStyle", PLATE_OPTIONS.holeStyles)}
            {select("Quantity", "quantity", [1, 2, 5, 10, 25])}
            <label className="text-xs">
              <input
                type="checkbox"
                checked={design.pair}
                onChange={(event) => set("pair", event.target.checked)}
              />{" "}
              Order as pair
            </label>
            {overlap && (
              <p
                role="alert"
                className="rounded-lg border border-amber-400/30 bg-amber-400/10 p-2 text-xs text-amber-100"
              >
                Text may overlap a mounting safe zone. Move or shorten it before approval.
              </p>
            )}
          </>
        )}
        {show("Border & Frame") && (
          <>
            {select("Border style", "border", PLATE_OPTIONS.borderStyles)}
            <label className="grid gap-1 text-xs text-white/70">
              Border color
              <input
                type="color"
                value={design.borderColor}
                onChange={(event) => set("borderColor", event.target.value)}
              />
            </label>
            <label className="grid gap-1 text-xs text-white/70">
              <span className="flex justify-between">
                <span>Border thickness</span>
                <span>{design.borderThickness}px</span>
              </span>
              <input
                type="range"
                min="0"
                max="14"
                value={design.borderThickness}
                onChange={(event) => set("borderThickness", Number(event.target.value))}
                className="w-full accent-[#0099FF]"
              />
            </label>
            <label className="grid gap-1 text-xs text-white/70">
              <span className="flex justify-between">
                <span>Corner radius</span>
                <span>{design.radius}px</span>
              </span>
              <input
                type="range"
                min="0"
                max="50"
                value={design.radius}
                onChange={(event) => set("radius", Number(event.target.value))}
                className="w-full accent-[#0099FF]"
              />
            </label>
          </>
        )}
        {show("Templates") && (
          <div className="grid gap-3">
            {/* 1. Category Switcher: Pre-Designed Backgrounds vs US 50 States (+ D.C.) */}
            <div className="rounded-xl border border-white/10 bg-[#040c18] p-3 space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-white/[0.04] p-1">
                <button
                  type="button"
                  onClick={() => setTemplateGalleryTab("backgrounds")}
                  className={`rounded-lg px-2.5 py-2 text-[11px] font-bold transition-all ${
                    templateGalleryTab === "backgrounds"
                      ? "bg-[#0099FF] text-white shadow-[0_0_14px_rgba(0,153,255,0.35)]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Pre-Designed ({PLATE_BACKGROUNDS.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTemplateGalleryTab("us-states");
                    if (!isUsStateMode) {
                      setDesign((current) => applyUsStatePlate(current, current.usStateCode || "NH"));
                    }
                  }}
                  className={`rounded-lg px-2.5 py-2 text-[11px] font-bold transition-all ${
                    templateGalleryTab === "us-states"
                      ? "bg-[#0099FF] text-white shadow-[0_0_14px_rgba(0,153,255,0.35)]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  US 50 States (+ DC)
                </button>
              </div>

              {templateGalleryTab === "backgrounds" ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff]">
                      Modern Pre-Designed Plates
                    </span>
                    <span className="text-[10px] text-white/45">
                      {filteredBackgrounds.length} · WYSIWYG &amp; editable
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {BG_GROUPS.map((grp) => (
                      <button
                        key={grp}
                        type="button"
                        onClick={() => setBgGroupFilter(grp)}
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                          bgGroupFilter === grp
                            ? "bg-[#0099FF] text-white shadow"
                            : "bg-white/[0.05] text-white/60 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {grp}
                      </button>
                    ))}
                  </div>
                  <div className="grid max-h-[300px] grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto pr-1 custom-scrollbar">
                    {filteredBackgrounds.map((bg) => {
                      const isActive = !isUsStateMode && (design.bgPreset || "none") === bg.id;
                      return (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => setDesign((current) => applyPlateBackground(current, bg.id))}
                          className={`group flex flex-col overflow-hidden rounded-xl border p-1.5 text-left transition-all ${
                            isActive
                              ? "border-[#0099FF] bg-[#0099FF]/20 shadow-[0_0_14px_rgba(0,153,255,0.28)]"
                              : "border-white/10 bg-white/[0.03] hover:border-[#0099FF]/50 hover:bg-white/[0.06]"
                          }`}
                        >
                          <PlateThumb mode="bg" id={bg.id} fallback={bg.preview} alt={bg.name} rev={thumbRev} />
                          <span className="truncate text-[11px] font-bold text-white leading-tight">
                            {bg.name}
                          </span>
                          <span className="text-[9px] font-semibold uppercase tracking-wider text-white/45">
                            {bg.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff]">
                      US 50 States &amp; D.C.
                    </span>
                    <span className="text-[10px] text-white/45">
                      {filteredStates.length} · WYSIWYG detailed
                    </span>
                  </div>
                  <input
                    type="text"
                    value={stateSearch}
                    onChange={(e) => setStateSearch(e.target.value)}
                    placeholder="Search state or landmark (e.g. MA, Golden Gate, Aurora)…"
                    className="w-full rounded-lg border border-white/15 bg-[#061426] px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#0099FF] focus:outline-none"
                  />
                  <div className="grid max-h-[300px] grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto pr-1 custom-scrollbar">
                    {filteredStates.map((st) => {
                      const isActive = isUsStateMode && (design.usStateCode || "NH") === st.code;
                      const swatch = `linear-gradient(180deg, ${st.bgTop} 0%, ${st.bgBottom} 68%, ${st.accent || st.bar} 100%)`;
                      return (
                        <button
                          key={st.code}
                          type="button"
                          onClick={() => setDesign((current) => applyUsStatePlate(current, st.code))}
                          className={`group flex flex-col overflow-hidden rounded-xl border p-1.5 text-left transition-all ${
                            isActive
                              ? "border-[#0099FF] bg-[#0099FF]/20 shadow-[0_0_14px_rgba(0,153,255,0.28)]"
                              : "border-white/10 bg-white/[0.03] hover:border-[#0099FF]/50 hover:bg-white/[0.06]"
                          }`}
                        >
                          <PlateThumb mode="state" id={st.code} fallback={swatch} alt={`${st.name} License Plate`} rev={thumbRev} />
                          <span className="truncate text-[11px] font-bold text-white leading-tight">
                            {st.name}
                          </span>
                          <span className="truncate text-[9px] font-semibold text-white/50">
                            {st.landmark || st.slogan}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* 2. Live Background / State Plate Editor (colors, intensity, angle, scale, mirror) */}
            {hasEditableBackground ? (
              <div className="rounded-xl border border-[#0099FF]/30 bg-[#040c18] p-3 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff]">
                    Edit {isUsStateMode ? "State Plate" : "Background"} · {activeEditorLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDesign((current) =>
                        isUsStateMode
                          ? applyUsStatePlate(current, activeState.code)
                          : applyPlateBackground(current, activeBgPreset.id)
                      )
                    }
                    className="text-[10px] font-semibold text-[#62baff] hover:text-white"
                  >
                    Reset colors
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                  <label className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/80">
                    <span>Primary</span>
                    <input
                      type="color"
                      value={design.bgColor1 || activeDefaultColor1}
                      onChange={(e) => set("bgColor1", e.target.value)}
                      className="h-5 w-6 cursor-pointer bg-transparent border-0"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/80">
                    <span>Secondary</span>
                    <input
                      type="color"
                      value={design.bgColor2 || activeDefaultColor2}
                      onChange={(e) => set("bgColor2", e.target.value)}
                      className="h-5 w-6 cursor-pointer bg-transparent border-0"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/80">
                    <span>Accent</span>
                    <input
                      type="color"
                      value={design.bgAccentColor || activeDefaultAccent}
                      onChange={(e) => set("bgAccentColor", e.target.value)}
                      className="h-5 w-6 cursor-pointer bg-transparent border-0"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/80">
                    <span>Text</span>
                    <input
                      type="color"
                      value={design.customTextColor || activeDefaultText}
                      onChange={(e) =>
                        setDesign((current) => ({
                          ...current,
                          customTextColor: e.target.value,
                          topColor: "",
                          mainColor: "",
                          bottomColor: "",
                        }))
                      }
                      className="h-5 w-6 cursor-pointer bg-transparent border-0"
                    />
                  </label>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  <label className="grid gap-1 text-[11px] text-white/70">
                    <span className="flex justify-between">
                      <span>Pattern intensity</span>
                      <span className="text-[#63baff]">
                        {Math.round((design.bgOpacity ?? activeDefaultOpacity) * 100)}%
                      </span>
                    </span>
                    <input
                      type="range"
                      min="0.15"
                      max="1"
                      step="0.05"
                      value={design.bgOpacity ?? activeDefaultOpacity}
                      onChange={(e) => set("bgOpacity", Number(e.target.value))}
                      className="w-full accent-[#0099FF]"
                    />
                  </label>
                  <label className="grid gap-1 text-[11px] text-white/70">
                    <span className="flex justify-between">
                      <span>Gradient angle</span>
                      <span className="text-[#63baff]">
                        {Math.round(design.bgAngle ?? activeDefaultAngle)}°
                      </span>
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      step="5"
                      value={design.bgAngle ?? activeDefaultAngle}
                      onChange={(e) => set("bgAngle", Number(e.target.value))}
                      className="w-full accent-[#0099FF]"
                    />
                  </label>
                  <label className="grid gap-1 text-[11px] text-white/70">
                    <span className="flex justify-between">
                      <span>Pattern scale</span>
                      <span className="text-[#63baff]">
                        {(design.bgScale ?? 1).toFixed(2)}×
                      </span>
                    </span>
                    <input
                      type="range"
                      min="0.6"
                      max="1.8"
                      step="0.05"
                      value={design.bgScale ?? 1}
                      onChange={(e) => set("bgScale", Number(e.target.value))}
                      className="w-full accent-[#0099FF]"
                    />
                  </label>
                </div>

                <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(design.bgFlip)}
                    onChange={(e) => set("bgFlip", e.target.checked)}
                    className="accent-[#0099FF]"
                  />
                  Mirror / flip background artwork
                </label>

                {isUsStateMode && ["CA", "MA", "NH", "NY", "TX", "FL", "CO", "AZ", "HI", "NC", "CT", "AL", "AR", "DE", "AK", "DC", "GA", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME"].includes(design.usStateCode) && (
                  <div className={`grid ${["CA", "MA", "NH", "CO", "AZ", "HI", "AL", "AR", "AK", "DC", "ID", "IN", "KS", "KY", "LA", "ME"].includes(design.usStateCode) ? "grid-cols-2" : "grid-cols-1"} gap-2 border-t border-white/10 pt-2.5`}>
                    {["KS", "KY"].includes(design.usStateCode) && (
                      <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                        <span>County Sticker</span>
                        <input
                          type="text"
                          maxLength={14}
                          value={design.regCounty !== undefined ? design.regCounty : activeState.defaultCounty || ""}
                          onChange={(event) => set("regCounty", event.target.value.toUpperCase())}
                          placeholder="JO"
                          className="w-full rounded-lg border border-white/15 bg-[#061426] px-2.5 py-1.5 text-xs font-bold uppercase text-white focus:border-[#0099FF] focus:outline-none"
                        />
                      </label>
                    )}
                    {["CA", "MA", "NH", "CO", "AZ", "HI", "AL", "AR", "AK", "DC", "ID", "IN", "KS", "KY", "LA", "ME"].includes(design.usStateCode) && (
                      <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                        <span>Month Sticker</span>
                        <input
                          type="text"
                          maxLength={6}
                          value={design.regMonth !== undefined ? design.regMonth : activeState.defaultMonth || ""}
                          onChange={(event) => set("regMonth", event.target.value.toUpperCase())}
                          placeholder={activeState.defaultMonth || "FEB"}
                          className="w-full rounded-lg border border-white/15 bg-[#061426] px-2.5 py-1.5 text-xs font-bold uppercase text-white focus:border-[#0099FF] focus:outline-none"
                        />
                      </label>
                    )}
                    <label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                      <span>Date / Year</span>
                      <input
                        type="text"
                        maxLength={6}
                        value={design.regYear !== undefined ? design.regYear : activeState.defaultYear || ""}
                        onChange={(event) => set("regYear", event.target.value.toUpperCase())}
                        placeholder={activeState.defaultYear || "2026"}
                        className="w-full rounded-lg border border-white/15 bg-[#061426] px-2.5 py-1.5 text-xs font-bold uppercase text-white focus:border-[#0099FF] focus:outline-none"
                      />
                    </label>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-white/10 bg-[#040c18] p-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(design.customBgEnabled)}
                      onChange={(e) => set("customBgEnabled", e.target.checked)}
                      className="accent-[#0099FF]"
                    />
                    Custom Solid Plate Face &amp; Text Colors
                  </label>
                  {design.customBgEnabled && (
                    <div className="flex items-center gap-2 text-xs">
                      <label className="flex items-center gap-1">
                        BG
                        <input
                          type="color"
                          value={design.customBgColor || "#f8fafc"}
                          onChange={(e) => set("customBgColor", e.target.value)}
                          className="h-6 w-7 cursor-pointer bg-transparent border-0"
                        />
                      </label>
                      <label className="flex items-center gap-1">
                        Text
                        <input
                          type="color"
                          value={design.customTextColor || "#172b4d"}
                          onChange={(e) => set("customTextColor", e.target.value)}
                          className="h-6 w-7 cursor-pointer bg-transparent border-0"
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. Quick Event Templates */}
            <div className="grid gap-2">
              <p className="text-xs font-bold uppercase">Quick Event Templates</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {PLATE_OPTIONS.templates.map((template) => (
                  <button
                    type="button"
                    key={template}
                    onClick={() => {
                      setTemplateGalleryTab("backgrounds");
                      setDesign((current) => applyPlateTemplate(current, template));
                    }}
                    className={`rounded-lg border px-3 py-2 text-left text-xs ${
                      design.template === template && !isUsStateMode
                        ? "border-[#0099FF] bg-[#0099FF]/15 text-white"
                        : "border-white/10 bg-white/5 text-white/75 hover:border-[#0099FF]/50"
                    }`}
                  >
                    {template}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Instant Editable Plate Text */}
            <div className="rounded-xl border border-[#0099FF]/30 bg-[#040c18] p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff]">
                  Edit Template Text
                </span>
                <span className="text-[10px] text-white/45">Or tap text on plate</span>
              </div>
              {field("top", "Top Text", "e.g. NEW HAMPSHIRE")}
              {field("main", "Main Plate Text", "e.g. NH 2026")}
              {field("bottom", "Bottom Text", "e.g. LIVE FREE OR DIE")}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                {select("Font", "font", PLATE_OPTIONS.fonts)}
                <label className="grid gap-1 text-[11px] text-white/70">
                  <span className="flex justify-between">
                    <span>Main size</span>
                    <span className="text-[#63baff]">{Math.round((design.mainSize ?? 1) * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min="0.55"
                    max="1.35"
                    step="0.05"
                    value={design.mainSize ?? 1}
                    onChange={(event) => set("mainSize", Number(event.target.value))}
                    className="w-full accent-[#0099FF]"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
