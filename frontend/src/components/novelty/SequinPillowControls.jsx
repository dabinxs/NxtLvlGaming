import React, { useRef } from "react";
import { SEQUIN_PILLOW_OPTIONS } from "./sequinPillowCustomizer";

export default function SequinPillowControls({
  design,
  setDesign,
  onUpload,
  onEditHiddenText,
  placingHiddenText,
  onToggleTextPlacement,
  onResetDesign,
  activeSection,
}) {
  const photoInput = useRef(null);
  const collageInput = useRef(null);
  const graphicInput = useRef(null);
  const update = (key, value) => setDesign((current) => ({ ...current, [key]: value }));

  const select = (label, key, options) => (
    <label className="flex min-w-0 items-center justify-between gap-2 text-xs text-white/80">
      <span className="min-w-0 break-words">{label}</span>
      <select
        value={design[key]}
        onChange={(event) => update(key, event.target.value)}
        className="w-36 max-w-[58%] min-w-0 shrink rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none"
      >
        {options.map((option) => (
          <option
            key={typeof option === "string" ? option : option.name}
            value={typeof option === "string" ? option : option.name}
          >
            {typeof option === "string" ? option : option.name}
          </option>
        ))}
      </select>
    </label>
  );

  const fileButton = (label, key, inputRef) => (
    <div className="grid gap-1.5">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onUpload(file, key);
          event.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full min-w-0 whitespace-normal break-words rounded-lg border border-[#0099FF]/40 bg-[#0099FF]/10 px-3 py-2 text-left text-xs font-semibold text-white hover:bg-[#0099FF]/20"
      >
        {label}
      </button>
      {design[key] && (
        <div className="flex items-center justify-between gap-2 text-[11px] text-white/55">
          <span className="truncate" title={design[key].name}>
            {design[key].name}
          </span>
          <button
            type="button"
            onClick={() => update(key, null)}
            className="shrink-0 text-[#62baff] hover:text-white"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );

  const handleCollageFiles = (event) => {
    const files = Array.from(event.target.files || []).slice(
      0,
      Math.max(0, 10 - (design.collagePhotos?.length || 0))
    );
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          setDesign((curr) => ({
            ...curr,
            layoutMode: "collage",
            revealMode: "revealed",
            collagePhotos: [
              ...(curr.collagePhotos || []),
              { id: `${Date.now()}-${Math.random()}`, name: file.name, imgObj: img },
            ].slice(0, 10),
          }));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
    event.target.value = "";
  };

  const showAll = !activeSection;
  const showColors = showAll || activeSection === "Sequin Color";
  const showShapeSize = showAll || activeSection === "Pillow Shape & Size";
  const showBackFabric = showAll || activeSection === "Back Fabric";
  const showArtwork = showAll || activeSection === "Hidden Artwork";
  const showText = showAll || activeSection === "Text";
  const showReveal = showAll || activeSection === "Reveal Options";

  return (
    <section
      className="w-full min-w-0 max-w-full shrink-0 rounded-2xl border border-[#168fff]/25 bg-[#061426] p-3 text-white sm:p-4"
      aria-label="Sequin pillow customization"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold uppercase tracking-wide">
          Sequin &amp; Collage Pillow Studio
        </h3>
        <button
          type="button"
          onClick={onResetDesign}
          className="text-xs font-semibold text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>

      <div className="mt-4 grid min-w-0 gap-3">
        {showColors && select("Sequin color", "sequinColor", SEQUIN_PILLOW_OPTIONS.sequinColors)}
        {showShapeSize && (
          <>
            {select("Pillow shape", "shape", SEQUIN_PILLOW_OPTIONS.shapes)}
            {design.shape === "Rectangle" &&
              select("Orientation", "orientation", SEQUIN_PILLOW_OPTIONS.orientations)}
            {select("Pillow size", "size", SEQUIN_PILLOW_OPTIONS.sizes)}
          </>
        )}
        {showBackFabric &&
          select("Back fabric", "backFabricColor", SEQUIN_PILLOW_OPTIONS.backFabricColors)}
      </div>

      {showArtwork && (
        <div className="mt-4 grid min-w-0 gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-[#63baff]">
              Hidden Artwork &amp; Collage
            </h4>
            <div className="flex gap-1">
              {[
                { id: "single", label: "Single Photo" },
                { id: "collage", label: "Collage (up to 10)" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => update("layoutMode", m.id)}
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${
                    (design.layoutMode || "single") === m.id
                      ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                      : "border-white/15 bg-white/5 text-white/65"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {(design.layoutMode || "single") === "collage" ? (
            <div className="rounded-xl border border-white/10 bg-[#040c18] p-3 space-y-2">
              <input
                ref={collageInput}
                type="file"
                accept="image/*"
                multiple
                onChange={handleCollageFiles}
                className="hidden"
              />
              <button
                type="button"
                disabled={(design.collagePhotos?.length || 0) >= 10}
                onClick={() => collageInput.current?.click()}
                className="w-full rounded-lg border border-[#0099FF]/45 bg-[#0099FF]/15 px-3 py-2 text-xs font-bold text-white hover:bg-[#0099FF]/25 disabled:opacity-40"
              >
                + Add Collage Photos ({design.collagePhotos?.length || 0} / 10)
              </button>
              {design.collagePhotos?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {design.collagePhotos.map((p, idx) => (
                    <span
                      key={p.id}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] text-white/80"
                    >
                      #{idx + 1} {p.name.slice(0, 12)}
                      <button
                        type="button"
                        onClick={() =>
                          update(
                            "collagePhotos",
                            design.collagePhotos.filter((item) => item.id !== p.id)
                          )
                        }
                        className="text-red-300 hover:text-red-200 ml-0.5 font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => update("collagePhotos", [])}
                    className="text-[10px] text-[#62baff] underline ml-1"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>
          ) : (
            fileButton("Upload hidden photo", "hiddenPhoto", photoInput)
          )}

          {fileButton("Upload logo or overlay graphic", "hiddenGraphic", graphicInput)}
          {select("Preset graphic", "graphic", SEQUIN_PILLOW_OPTIONS.graphics)}

          {/* Holiday & Decorative Borders (from nextleveltattoos.org /pillows) */}
          {select("Holiday & Decorative Border", "borderStyle", SEQUIN_PILLOW_OPTIONS.borders)}
          {["Varsity Stripe", "Solid Color Border"].includes(design.borderStyle) && (
            <label className="flex items-center justify-between text-xs text-white/75">
              <span>Border Accent Color</span>
              <input
                type="color"
                value={design.borderColor || "#f59e0b"}
                onChange={(e) => update("borderColor", e.target.value)}
                className="h-6 w-8 cursor-pointer bg-transparent border-0"
              />
            </label>
          )}
        </div>
      )}

      {showText && (
        <div className="mt-4 grid min-w-0 gap-3 border-t border-white/10 pt-4">
          <h4 className="text-xs font-bold uppercase tracking-wide">Hidden text</h4>
          <button
            type="button"
            onClick={onEditHiddenText}
            className="w-full min-w-0 whitespace-normal break-words rounded-lg border border-[#0099FF]/45 bg-[#0099FF]/15 px-3 py-2.5 text-left text-xs font-semibold leading-relaxed text-white hover:bg-[#0099FF]/25"
          >
            <span className="block min-w-0 break-words text-[10px] font-bold uppercase leading-snug tracking-wide text-[#62baff]">
              {design.hiddenText ? "Edit Hidden Text in Text Studio" : "Create Hidden Text in Text Studio"}
            </span>
            <span className="mt-1 block min-w-0 break-words text-white/75">
              {design.hiddenText || "Choose from 41 fonts, color, size, outline, and shadow"}
            </span>
          </button>
          {design.hiddenText && (
            <button
              type="button"
              onClick={onToggleTextPlacement}
              aria-pressed={placingHiddenText}
              className={`w-full rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                placingHiddenText
                  ? "border-[#0099FF] bg-[#0099FF]/25 text-white"
                  : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              {placingHiddenText
                ? "Drag text on pillow, then select this button to finish"
                : "Position Hidden Text on Pillow"}
            </button>
          )}
        </div>
      )}

      {showReveal && (
        <div className="mt-4 border-t border-white/10 pt-4">
          <label className="flex min-w-0 items-start gap-2 text-xs leading-relaxed text-white/80">
            <input
              type="checkbox"
              checked={design.swipeEnabled}
              onChange={(event) => update("swipeEnabled", event.target.checked)}
              className="mt-0.5 shrink-0 accent-[#0099FF]"
            />
            <span className="min-w-0 break-words">Swipe preview with mouse or touch</span>
          </label>
          <p className="mt-2 break-words text-[11px] leading-relaxed text-white/55">
            Drag across the pillow to reveal the artwork. Turn off swipe preview to use the sketch tools.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDesign((current) => ({ ...current, revealMode: "hidden", strokes: [] }))}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-semibold text-white hover:bg-white/10"
            >
              Hide Artwork
            </button>
            <button
              type="button"
              onClick={() => update("revealMode", "revealed")}
              className="rounded-lg border border-[#0099FF]/40 bg-[#0099FF]/15 px-3 py-2 text-[11px] font-semibold text-white hover:bg-[#0099FF]/25"
            >
              Reveal Artwork (For Printing)
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
