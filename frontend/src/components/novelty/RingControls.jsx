import React from "react";
import { RING_OPTIONS, createDefaultRing, ringCharacterLimit } from "./ringCustomizer";

export default function RingControls({ design, setDesign, activeSection }) {
  const showAll = !activeSection;
  const update = (key, value) =>
    setDesign((current) => {
      const next = { ...current, [key]: value };
      next.outerText = (next.outerText || "").slice(0, ringCharacterLimit(next, "outer"));
      next.innerText = (next.innerText || "").slice(0, ringCharacterLimit(next, "inner"));
      return next;
    });

  const choice = (label, key, options) => (
    <label className="flex items-center justify-between gap-2 text-xs text-white/75">
      <span>{label}</span>
      <select
        value={design[key]}
        onChange={(event) => update(key, event.target.value)}
        className="max-w-40 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );

  const slider = (label, key, min, max, unit = "") => (
    <label className="grid gap-1 text-xs text-white/70">
      <span className="flex justify-between">
        <span>{label}</span>
        <span>
          {design[key]}
          {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={design[key]}
        onChange={(event) => update(key, Number(event.target.value))}
        className="accent-[#0099FF]"
      />
    </label>
  );

  const textField = (side) => {
    const key = `${side}Text`,
      limit = ringCharacterLimit(design, side);
    return (
      <div className="grid gap-2">
        <label className="grid gap-1 text-xs text-white/75">
          <span className="flex justify-between">
            <span>{side === "outer" ? "Outer band" : "Inner band"} stamp</span>
            <span>
              {(design[key] || "").length}/{limit}
            </span>
          </span>
          <input
            value={design[key] || ""}
            maxLength={limit}
            onChange={(event) => update(key, event.target.value)}
            placeholder={side === "inner" ? "Secret inner message" : "Name, date, or intention"}
            className="rounded-lg border border-white/15 bg-[#040c18] px-3 py-2 text-white focus:border-[#0099FF] focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap gap-1">
          {RING_OPTIONS.symbols.map((symbol) => (
            <button
              key={symbol}
              type="button"
              onClick={() => update(key, ((design[key] || "") + symbol).slice(0, limit))}
              disabled={(design[key] || "").length >= limit}
              className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-xs hover:border-[#0099FF] disabled:opacity-30"
            >
              {symbol}
            </button>
          ))}
        </div>
        {slider("Placement", `${side}Placement`, -65, 65, " px")}
      </div>
    );
  };

  return (
    <section
      className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white"
      aria-label="Stamped ring customization"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase">Stamped &amp; Single-Line Engraved Ring</h3>
        <button
          type="button"
          onClick={() => setDesign(createDefaultRing())}
          className="text-xs font-semibold text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>

      {/* 2x Magnifier & Oxidized Dark Stamp Toggles */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        <label className="flex items-center gap-2 rounded-xl border border-[#0099FF]/30 bg-[#0099FF]/10 px-3 py-2 text-xs font-semibold text-white cursor-pointer">
          <input
            type="checkbox"
            checked={design.magnifyPreview !== false}
            onChange={(e) => update("magnifyPreview", e.target.checked)}
            className="accent-[#0099FF]"
          />
          2× Magnified Band Preview
        </label>
        <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white cursor-pointer">
          <input
            type="checkbox"
            checked={design.oxidizedDarkStamp !== false}
            onChange={(e) => update("oxidizedDarkStamp", e.target.checked)}
            className="accent-[#0099FF]"
          />
          Dark Oxidized Ink Stamp
        </label>
      </div>

      {(showAll || activeSection === "Metal Finish") && (
        <div className="mt-4 grid gap-3">
          {choice("Metal color", "metal", RING_OPTIONS.metals)}
          {choice("Finish", "finish", RING_OPTIONS.finishes)}
        </div>
      )}
      {(showAll || activeSection === "Ring Size") && (
        <div className="mt-4 grid gap-3">{choice("Ring size", "size", RING_OPTIONS.sizes)}</div>
      )}
      {(showAll || activeSection === "Band Width") && (
        <div className="mt-4 grid gap-3">
          {choice("Band width", "width", RING_OPTIONS.widths)}
          {choice("Band profile", "profile", RING_OPTIONS.profiles)}
        </div>
      )}
      {(showAll || ["Font & Symbols", "Outer Text", "Inner Text"].includes(activeSection)) && (
        <div className="mt-4 grid gap-3 border-t border-white/10 pt-4">
          <h4 className="text-xs font-bold uppercase text-[#63baff]">Single-Line Stamp Lettering</h4>
          {(showAll || activeSection === "Font & Symbols") && (
            <>
              {choice("Single-line font", "font", RING_OPTIONS.fonts)}
              {slider("Text size", "fontSize", 16, 34, " px")}
              {slider("Letter spacing", "spacing", 0, 8, " px")}
              <p className="text-[11px] text-white/55">Message presets</p>
              <div className="flex flex-wrap gap-1">
                {RING_OPTIONS.presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() =>
                      update("outerText", preset.slice(0, ringCharacterLimit(design, "outer")))
                    }
                    className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] hover:border-[#0099FF]"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </>
          )}
          {(showAll || activeSection === "Outer Text") && textField("outer")}
          {(showAll || activeSection === "Inner Text") && textField("inner")}
          <p className="text-[11px] text-white/50">
            Blue guides show safe stamping areas. Character limits auto-adjust with ring size and band width.
          </p>
        </div>
      )}
    </section>
  );
}
