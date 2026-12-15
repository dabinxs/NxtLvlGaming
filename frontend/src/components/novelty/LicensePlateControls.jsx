import React from "react";
import {
  PLATE_OPTIONS,
  US_STATES_PLATES,
  VINTAGE_US_PLATES,
  WORLDWIDE_PLATES,
  applyPlateTemplate,
  applyUsStatePlate,
  applyVintagePlate,
  applyWorldwidePlate,
  createDefaultPlate,
  plateHoleOverlap,
} from "./licensePlateCustomizer";

export default function LicensePlateControls({ design, setDesign, bounds, activeSection }) {
  const showAll = !activeSection;
  const show = (...sections) => showAll || sections.includes(activeSection);
  const set = (key, value) => setDesign((current) => ({ ...current, [key]: value }));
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
  const field = (key, label) => (
    <label className="grid gap-1 text-xs text-white/75">
      {label}
      <input
        maxLength={key === "main" ? 12 : 28}
        value={design[key]}
        onChange={(event) => set(key, event.target.value.toUpperCase())}
        placeholder={label}
        className="rounded-lg border border-white/15 bg-[#040c18] px-3 py-2 text-white"
      />
    </label>
  );
  const overlap = design.holes && plateHoleOverlap(bounds, design);

  return (
    <section
      className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white"
      aria-label="Novelty plate customization"
    >
      <div className="flex justify-between">
        <h3 className="text-sm font-bold uppercase">Novelty Plate Studio (US 50 States · Vintage · World)</h3>
        <button
          type="button"
          onClick={() => setDesign(createDefaultPlate())}
          className="text-xs text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>
      <p className="my-2 text-[11px] text-white/55">
        Novelty/display plate · supports Modern US 50 States, Vintage US, Worldwide Euro/JDM &amp; Custom plates.
      </p>

      <div className="grid gap-3">
        {show("Plate Format", "Templates") && (
          <div className="rounded-xl border border-white/10 bg-[#040c18] p-3 space-y-2.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#63baff] block">
              Plate Edition / Region Category
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {PLATE_OPTIONS.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    if (cat === "Modern US (50 States)") {
                      setDesign((curr) => applyUsStatePlate(curr, curr.usStateCode || "NH"));
                    } else if (cat === "Vintage US Classic") {
                      setDesign((curr) => applyVintagePlate(curr, curr.vintageId || "ca-1963"));
                    } else if (cat === "Worldwide International") {
                      setDesign((curr) => applyWorldwidePlate(curr, curr.worldwideId || "eu-de"));
                    } else {
                      set("category", cat);
                    }
                  }}
                  className={`rounded-lg border px-2.5 py-2 text-left text-[11px] font-bold transition-all ${
                    design.category === cat
                      ? "border-[#0099FF] bg-[#0099FF]/20 text-white"
                      : "border-white/10 bg-white/5 text-white/65 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {design.category === "Modern US (50 States)" && (
              <label className="grid gap-1 text-xs text-white/80 pt-1">
                Select US State (All 50 States + D.C.)
                <select
                  value={design.usStateCode || "NH"}
                  onChange={(e) => setDesign((curr) => applyUsStatePlate(curr, e.target.value))}
                  className="rounded-lg border border-[#0099FF]/40 bg-[#061426] px-2.5 py-2 text-xs text-white"
                >
                  {US_STATES_PLATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name} ({st.code}) — {st.slogan}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {design.category === "Vintage US Classic" && (
              <label className="grid gap-1 text-xs text-white/80 pt-1">
                Select Vintage Era Plate
                <select
                  value={design.vintageId || "ca-1963"}
                  onChange={(e) => setDesign((curr) => applyVintagePlate(curr, e.target.value))}
                  className="rounded-lg border border-[#0099FF]/40 bg-[#061426] px-2.5 py-2 text-xs text-white"
                >
                  {VINTAGE_US_PLATES.map((vp) => (
                    <option key={vp.id} value={vp.id}>
                      {vp.name}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {design.category === "Worldwide International" && (
              <label className="grid gap-1 text-xs text-white/80 pt-1">
                Select Country / Euro-Band / JDM Plate
                <select
                  value={design.worldwideId || "eu-de"}
                  onChange={(e) => setDesign((curr) => applyWorldwidePlate(curr, e.target.value))}
                  className="rounded-lg border border-[#0099FF]/40 bg-[#061426] px-2.5 py-2 text-xs text-white"
                >
                  {WORLDWIDE_PLATES.map((wp) => (
                    <option key={wp.id} value={wp.id}>
                      {wp.name}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {design.category === "Custom / Blank" && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(design.customBgEnabled)}
                    onChange={(e) => set("customBgEnabled", e.target.checked)}
                    className="accent-[#0099FF]"
                  />
                  Custom Plate Face &amp; Text Colors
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
            )}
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
            {select("Font", "font", PLATE_OPTIONS.fonts)}
            {select("Alignment", "alignment", ["left", "center", "right"])}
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
            <label className="flex items-center gap-2 text-xs text-white/80">
              <input
                type="checkbox"
                checked={Boolean(design.emboss)}
                onChange={(e) => set("emboss", e.target.checked)}
                className="accent-[#0099FF]"
              />
              3D Embossed Stamped Relief
            </label>
            {field("top", "Top header / State name")}
            {field("main", "Main plate text (up to 12 chars)")}
            {field("bottom", "Bottom slogan / Tagline")}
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
          <div className="grid gap-2">
            <p className="text-xs font-bold uppercase">Quick Event Templates</p>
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
        )}
      </div>
    </section>
  );
}
