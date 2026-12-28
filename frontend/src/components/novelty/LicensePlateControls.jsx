import React from "react";
import {
  PLATE_BACKGROUNDS,
  PLATE_OPTIONS,
  applyPlateBackground,
  applyPlateTemplate,
  createDefaultPlate,
  plateHoleOverlap,
} from "./licensePlateCustomizer";

export default function LicensePlateControls({ design, setDesign, bounds, activeSection }) {
  const showAll = !activeSection;
  const show = (...sections) => showAll || sections.includes(activeSection);
  const set = (key, value) => setDesign((current) => ({ ...current, [key]: value }));
  const activeBgPreset =
    PLATE_BACKGROUNDS.find((bg) => bg.id === (design.bgPreset || "none")) || PLATE_BACKGROUNDS[0];
  const hasCustomPresetBg = activeBgPreset.id !== "none";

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
          onClick={() => setDesign(createDefaultPlate())}
          className="text-xs text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>
      <p className="my-2 text-[11px] text-white/55">
        Novelty/display plate · click any text on the plate to edit or drag it directly, or customize below.
      </p>

      <div className="grid gap-3">
        {show("Plate Format") && (
          <div className="rounded-xl border border-white/10 bg-[#040c18] p-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(design.customBgEnabled)}
                  onChange={(e) =>
                    setDesign((current) => ({
                      ...current,
                      customBgEnabled: e.target.checked,
                      bgPreset: e.target.checked ? "none" : current.bgPreset,
                    }))
                  }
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

        {show("Plate Format") && select("Format", "format", PLATE_OPTIONS.formats)}
        {show("Material & Finish") && (
          <>
            {select("Material", "material", PLATE_OPTIONS.materials)}
            {select("Finish", "finish", PLATE_OPTIONS.finishes)}
          </>
        )}
        {show("Text") && (
          <>
            {field("top", "Top header text", "e.g. COMPANY / GAME ON")}
            {field("main", "Main plate text (up to 14 chars)", "e.g. YOUR BRAND")}
            {field("bottom", "Bottom slogan / tagline", "e.g. YOURCITY / 2026")}
            {select("Font", "font", PLATE_OPTIONS.fonts)}
            {select("Alignment", "alignment", ["left", "center", "right"])}
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#040c18] px-2.5 py-1.5 text-xs text-white/80">
                <span>Text color</span>
                <input
                  type="color"
                  value={design.customTextColor || "#172b4d"}
                  onChange={(e) =>
                    setDesign((current) => ({
                      ...current,
                      customTextColor: e.target.value,
                      customBgEnabled:
                        current.bgPreset && current.bgPreset !== "none"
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
                ["grommets", "Grommets"],
                ["boltCaps", "Bolt caps"],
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
            {/* 1. Pre-Designed Editable Plate Backgrounds */}
            <div className="rounded-xl border border-white/10 bg-[#040c18] p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff]">
                  Pre-Designed Backgrounds
                </span>
                <span className="text-[10px] text-white/45">
                  {PLATE_BACKGROUNDS.length} editable styles
                </span>
              </div>
              <div className="grid max-h-[260px] grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto pr-1 custom-scrollbar">
                {PLATE_BACKGROUNDS.map((bg) => {
                  const isActive = (design.bgPreset || "none") === bg.id;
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
                      <span
                        className="mb-1.5 block h-8 w-full rounded-lg border border-white/15"
                        style={{ background: bg.preview }}
                      />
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
            </div>

            {/* 2. Live Background Editor (colors, intensity, angle, scale, mirror) */}
            {hasCustomPresetBg ? (
              <div className="rounded-xl border border-[#0099FF]/30 bg-[#040c18] p-3 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff]">
                    Edit Background · {activeBgPreset.name}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDesign((current) => applyPlateBackground(current, activeBgPreset.id))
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
                      value={design.bgColor1 || activeBgPreset.color1}
                      onChange={(e) => set("bgColor1", e.target.value)}
                      className="h-5 w-6 cursor-pointer bg-transparent border-0"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/80">
                    <span>Secondary</span>
                    <input
                      type="color"
                      value={design.bgColor2 || activeBgPreset.color2}
                      onChange={(e) => set("bgColor2", e.target.value)}
                      className="h-5 w-6 cursor-pointer bg-transparent border-0"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/80">
                    <span>Accent</span>
                    <input
                      type="color"
                      value={design.bgAccentColor || activeBgPreset.accent}
                      onChange={(e) => set("bgAccentColor", e.target.value)}
                      className="h-5 w-6 cursor-pointer bg-transparent border-0"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/80">
                    <span>Text</span>
                    <input
                      type="color"
                      value={design.customTextColor || activeBgPreset.textColor}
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
                        {Math.round((design.bgOpacity ?? activeBgPreset.opacity) * 100)}%
                      </span>
                    </span>
                    <input
                      type="range"
                      min="0.15"
                      max="1"
                      step="0.05"
                      value={design.bgOpacity ?? activeBgPreset.opacity}
                      onChange={(e) => set("bgOpacity", Number(e.target.value))}
                      className="w-full accent-[#0099FF]"
                    />
                  </label>
                  <label className="grid gap-1 text-[11px] text-white/70">
                    <span className="flex justify-between">
                      <span>Gradient angle</span>
                      <span className="text-[#63baff]">
                        {Math.round(design.bgAngle ?? activeBgPreset.angle)}°
                      </span>
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      step="5"
                      value={design.bgAngle ?? activeBgPreset.angle}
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
                    onClick={() => setDesign((current) => applyPlateTemplate(current, template))}
                    className={`rounded-lg border px-3 py-2 text-left text-xs ${
                      design.template === template
                        ? "border-[#0099FF] bg-[#0099FF]/15 text-white"
                        : "border-white/10 bg-white/5 text-white/75 hover:border-[#0099FF]/50"
                    }`}
                  >
                    {template}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Instant Editable Plate Text (right inside Templates so COMPANY / YOUR BRAND / YOURCITY are immediately editable!) */}
            <div className="rounded-xl border border-[#0099FF]/30 bg-[#040c18] p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff]">
                  Edit Template Text
                </span>
                <span className="text-[10px] text-white/45">Or tap text on plate</span>
              </div>
              {field("top", "Top Text", "e.g. COMPANY")}
              {field("main", "Main Plate Text", "e.g. YOUR BRAND")}
              {field("bottom", "Bottom Text", "e.g. YOURCITY")}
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
