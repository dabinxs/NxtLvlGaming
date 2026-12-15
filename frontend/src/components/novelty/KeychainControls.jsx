import React, { useState } from "react";
import { KEYCHAIN_OPTIONS, createDefaultKeychain } from "./keychainCustomizer";

export default function KeychainControls({ design, setDesign, onPhoto, activeSection }) {
  const showAll = !activeSection;
  const [clipCat, setClipCat] = useState("Clip Art");
  const update = (key, value) => setDesign((current) => ({ ...current, [key]: value }));
  const sideKey = design.activeSide.toLowerCase();
  const side = design[sideKey];
  const updateSide = (key, value) =>
    setDesign((current) => ({
      ...current,
      [sideKey]: { ...current[sideKey], [key]: value },
    }));

  const choice = (label, key, options) => (
    <label className="flex items-center justify-between gap-2 text-xs text-white/75">
      <span>{label}</span>
      <select
        value={design[key]}
        onChange={(event) => update(key, event.target.value)}
        className="max-w-44 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );

  return (
    <section
      className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white"
      aria-label="Keychain customization"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase">Laser-Engraved Keychains &amp; Objects</h3>
        <button
          type="button"
          onClick={() => setDesign(createDefaultKeychain())}
          className="text-xs font-semibold text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>

      {(showAll || activeSection === "Material") && (
        <div className="mt-4 grid gap-3">
          {choice("Material", "material", KEYCHAIN_OPTIONS.materials)}
          {choice("Keyring finish", "ringFinish", KEYCHAIN_OPTIONS.ringFinishes)}
        </div>
      )}

      {(showAll || activeSection === "Shape & Size") && (
        <div className="mt-4 grid gap-3">
          {choice("Shape", "shape", KEYCHAIN_OPTIONS.shapes)}
          {choice("Size", "size", KEYCHAIN_OPTIONS.sizes)}
        </div>
      )}

      {(showAll || ["Front Design", "Back Design", "Engraving"].includes(activeSection)) && (
        <>
          <div className="mt-4 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold uppercase text-[#63baff]">
                Engraved Side ({design.activeSide})
              </span>
              <div className="flex gap-1.5">
                {["Front", "Back"].map((sideName) => (
                  <button
                    key={sideName}
                    type="button"
                    aria-pressed={design.activeSide === sideName}
                    onClick={() => update("activeSide", sideName)}
                    className={`rounded-lg border px-3.5 py-1 text-xs font-bold ${
                      design.activeSide === sideName
                        ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                        : "border-white/15 text-white/65"
                    }`}
                  >
                    {sideName}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3">
              {/* Negative Laser Burn Toggle (Carbon copy of nextleveltattoos.org /engraving/objects) */}
              <label className="flex items-center justify-between rounded-xl border border-[#0099FF]/30 bg-[#0099FF]/10 px-3 py-2 text-xs font-semibold text-white cursor-pointer">
                <div>
                  <span className="block font-bold">Negative Laser Burn Preview</span>
                  <span className="text-[10px] text-white/55">
                    Burns bright background &amp; leaves lettering/art bare
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(side.negativeBurn)}
                  onChange={(e) => updateSide("negativeBurn", e.target.checked)}
                  className="h-4 w-4 accent-[#0099FF]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="grid gap-1 text-xs text-white/75">
                  Engraved text ({design.activeSide})
                  <input
                    maxLength={32}
                    value={side.text}
                    onChange={(event) => updateSide("text", event.target.value)}
                    placeholder="Add a name or message"
                    className="rounded-lg border border-white/15 bg-[#040c18] px-3 py-2 text-white focus:border-[#0099FF] focus:outline-none"
                  />
                </label>

                <label className="grid gap-1 text-xs text-white/75">
                  Engraving Font
                  <select
                    value={side.font || "Cinzel"}
                    onChange={(e) => updateSide("font", e.target.value)}
                    className="rounded-lg border border-white/15 bg-[#040c18] px-2.5 py-2 text-xs text-white"
                  >
                    {KEYCHAIN_OPTIONS.fonts.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Laser Engraving Clip Art Picker */}
              <div className="rounded-xl border border-white/10 bg-[#040c18] p-2.5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                    Laser Clip Art
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {Object.keys(KEYCHAIN_OPTIONS.clipartCategories)
                      .filter((k) => k !== "None")
                      .map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setClipCat(cat)}
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            clipCat === cat
                              ? "bg-[#0099FF] text-white"
                              : "bg-white/5 text-white/60 hover:text-white"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    {side.clipart && (
                      <button
                        type="button"
                        onClick={() => updateSide("clipart", "")}
                        className="rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-300"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(KEYCHAIN_OPTIONS.clipartCategories[clipCat] || []).map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => updateSide("clipart", side.clipart === sym ? "" : sym)}
                      className={`h-8 w-8 rounded-lg border text-base flex items-center justify-center ${
                        side.clipart === sym
                          ? "border-[#0099FF] bg-[#0099FF]/25"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      {sym}
                    </button>
                  ))}
                </div>
              </div>

              <label className="grid gap-1 text-xs text-white/75">
                Photo / Logo to Laser Engraving (Transparent PNG recommended)
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => onPhoto(event.target.files?.[0])}
                  className="w-full text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#0099FF]/20 file:px-2 file:py-1.5 file:text-white"
                />
              </label>
              {side.photoName && (
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span className="truncate">{side.photoName}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDesign((current) => ({
                        ...current,
                        [sideKey]: { ...current[sideKey], photoName: "", photo: null },
                      }))
                    }
                    className="text-[#62baff] hover:text-white"
                  >
                    Remove
                  </button>
                </div>
              )}

              <label className="grid gap-1 text-xs text-white/75">
                <span className="flex justify-between">
                  <span>Laser Burn Depth / Contrast</span>
                  <span>{side.contrast}%</span>
                </span>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={side.contrast}
                  onChange={(event) => updateSide("contrast", Number(event.target.value))}
                  className="accent-[#0099FF]"
                />
              </label>
              <p className="text-[11px] text-white/50">
                Artwork is clipped to the inner engraving boundary. Front and back designs are saved separately.
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
