import React from "react";
import { UserCheck, Upload, Sparkles } from "lucide-react";
import {
  PILLOW_DOLL_OPTIONS,
  applyPremadeDollOutfit,
  createDefaultPillowDoll,
} from "./pillowDollCustomizer";

export default function PillowDollControls({
  dollDesign,
  setDollDesign,
  dollBodySize,
  setDollBodySize,
  defaultBodySize,
  onOpenHeadCutout,
  onUploadArtwork,
  activeSection,
}) {
  const showAll = !activeSection;
  const show = (...tabs) => showAll || tabs.includes(activeSection);
  const update = (key, value) => setDollDesign((current) => ({ ...current, [key]: value }));

  const handleSizePreset = (preset) => {
    setDollBodySize({ width: preset.width, height: preset.height });
    update("sizePreset", preset.id);
  };

  return (
    <section
      className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white"
      aria-label="Custom Pillow Doll & Stuff Your Face Studio"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">
            Pillow Doll &amp; Stuff Your Face Studio
          </h3>
          <p className="text-[11px] text-white/50">
            Choose standard plush template, custom mix-and-match wardrobe, voodoo doll, or mascot contour
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDollDesign(createDefaultPillowDoll());
            setDollBodySize(defaultBodySize);
          }}
          className="text-xs font-semibold text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {PILLOW_DOLL_OPTIONS.modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => update("mode", m.id)}
            className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-all ${
              dollDesign.mode === m.id
                ? "border-[#0099FF] bg-[#0099FF]/20 text-white shadow-[0_0_12px_rgba(0,153,255,0.25)]"
                : "border-white/10 bg-white/5 text-white/65 hover:text-white"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Quick Face Cutout & Mascot Photo Upload Bar */}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            onOpenHeadCutout(dollDesign.sizePreset === "small" ? "small-doll" : "large-doll")
          }
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#0099FF]/50 bg-[#0099FF]/20 px-3 py-2 text-xs font-bold text-white hover:bg-[#0099FF]/30"
        >
          <UserCheck className="h-4 w-4 text-[#63baff]" />
          Cut &amp; Snap Guest Head ({dollDesign.sizePreset === "small" ? "3×2¾″" : "6.6×7.6″"})
        </button>
        <button
          type="button"
          onClick={onUploadArtwork}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/85 hover:bg-white/10"
        >
          <Upload className="h-4 w-4 text-[#38adff]" />
          Upload Full Mascot / Photo
        </button>
      </div>

      {/* BODY SIZE (Preserves Teammate Sliders + Small/Large Presets) */}
      {show("Body Size") && (
        <div className="mt-4 border-t border-white/10 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-[#63baff]">
              Doll Body Size &amp; Head Spec
            </h4>
            <div className="flex gap-1.5">
              {PILLOW_DOLL_OPTIONS.sizePresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSizePreset(preset)}
                  className={`rounded-full border px-3 py-1 text-[10px] font-bold ${
                    dollDesign.sizePreset === preset.id
                      ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                      : "border-white/15 bg-white/5 text-white/65 hover:text-white"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {[
            { key: "width", label: "Width", min: 12, max: 30 },
            { key: "height", label: "Height", min: 12, max: 28 },
          ].map(({ key, label, min, max }) => (
            <label key={key} className="mb-3 block last:mb-0">
              <span className="mb-1.5 flex justify-between text-xs text-white/75">
                <span>{label}</span>
                <span className="font-semibold text-white">{dollBodySize[key].toFixed(1)}&quot;</span>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                step="0.1"
                value={dollBodySize[key]}
                onChange={(event) =>
                  setDollBodySize((current) => ({ ...current, [key]: Number(event.target.value) }))
                }
                className="w-full accent-[#0099FF]"
              />
            </label>
          ))}
        </div>
      )}

      {/* SKIN TONES & VOODOO / WARDROBE OUTFITS */}
      {show("Wardrobe & Outfits", "Skin & Voodoo", "Artwork", "Body Size") &&
        dollDesign.mode !== "template" && (
          <div className="mt-4 border-t border-white/10 pt-4 space-y-4">
            {dollDesign.mode !== "mascot" && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 block mb-2">
                  7 Skin Tones ({dollDesign.skinTone})
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {PILLOW_DOLL_OPTIONS.skinTones.map((tone) => (
                    <button
                      key={tone.name}
                      type="button"
                      onClick={() => update("skinTone", tone.name)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                        dollDesign.skinTone === tone.name
                          ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                          : "border-white/15 bg-white/5 text-white/70"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/40"
                        style={{ backgroundColor: tone.hex }}
                      />
                      {tone.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {dollDesign.mode === "voodoo" && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/55 block mb-2">
                  Voodoo Doll Body Style
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PILLOW_DOLL_OPTIONS.voodooStyles.map((vs) => (
                    <button
                      key={vs}
                      type="button"
                      onClick={() => update("voodooStyle", vs)}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                        dollDesign.voodooStyle === vs
                          ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                          : "border-white/10 bg-white/5 text-white/70"
                      }`}
                    >
                      {vs}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {dollDesign.mode === "wardrobe" && (
              <>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff] flex items-center gap-1 mb-2">
                    <Sparkles className="h-3 w-3" /> 14 Premade Outfits (1-Click Apply)
                  </span>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1 custom-scrollbar">
                    {PILLOW_DOLL_OPTIONS.premadeOutfits.map((outfit) => (
                      <button
                        key={outfit.id}
                        type="button"
                        onClick={() => setDollDesign((curr) => applyPremadeDollOutfit(curr, outfit.id))}
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                          dollDesign.outfitId === outfit.id
                            ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                            : "border-white/15 bg-white/5 text-white/75 hover:border-[#0099FF]/50"
                        }`}
                      >
                        {outfit.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mix & Match Tops, Bottoms, Shoes */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="rounded-xl border border-white/10 bg-[#040c18] p-2.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-white/60">Top (8)</span>
                      <input
                        type="color"
                        value={dollDesign.topColor}
                        onChange={(e) => update("topColor", e.target.value)}
                        title="Top Color"
                        className="h-5 w-7 cursor-pointer bg-transparent border-0"
                      />
                    </div>
                    <select
                      value={dollDesign.top}
                      onChange={(e) => update("top", e.target.value)}
                      className="w-full rounded-lg border border-white/15 bg-[#061426] px-2 py-1.5 text-xs text-white"
                    >
                      {PILLOW_DOLL_OPTIONS.tops.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#040c18] p-2.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-white/60">Bottom (6)</span>
                      <input
                        type="color"
                        value={dollDesign.bottomColor}
                        onChange={(e) => update("bottomColor", e.target.value)}
                        title="Bottom Color"
                        className="h-5 w-7 cursor-pointer bg-transparent border-0"
                      />
                    </div>
                    <select
                      value={dollDesign.bottom}
                      onChange={(e) => update("bottom", e.target.value)}
                      className="w-full rounded-lg border border-white/15 bg-[#061426] px-2 py-1.5 text-xs text-white"
                    >
                      {PILLOW_DOLL_OPTIONS.bottoms.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#040c18] p-2.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-white/60">Shoes (6)</span>
                      <input
                        type="color"
                        value={dollDesign.shoeColor}
                        onChange={(e) => update("shoeColor", e.target.value)}
                        title="Shoe Color"
                        className="h-5 w-7 cursor-pointer bg-transparent border-0"
                      />
                    </div>
                    <select
                      value={dollDesign.shoe}
                      onChange={(e) => update("shoe", e.target.value)}
                      className="w-full rounded-lg border border-white/15 bg-[#061426] px-2 py-1.5 text-xs text-white"
                    >
                      {PILLOW_DOLL_OPTIONS.shoes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                  <label className="grid gap-1 text-xs text-white/75">
                    Jersey / Chest Number or Name
                    <input
                      type="text"
                      maxLength={12}
                      value={dollDesign.chestBadgeText || ""}
                      onChange={(e) => update("chestBadgeText", e.target.value)}
                      placeholder="Optional chest text (e.g. #1, VIP)"
                      className="rounded-lg border border-white/15 bg-[#040c18] px-3 py-1.5 text-xs text-white"
                    />
                  </label>
                  <label className="flex items-center gap-2 text-xs text-white/75 cursor-pointer pt-4">
                    <input
                      type="checkbox"
                      checked={dollDesign.showCutStitchGuide}
                      onChange={(e) => update("showCutStitchGuide", e.target.checked)}
                      className="accent-[#0099FF]"
                    />
                    Show Head Alignment Guide Ring
                  </label>
                </div>
              </>
            )}
          </div>
        )}
    </section>
  );
}
