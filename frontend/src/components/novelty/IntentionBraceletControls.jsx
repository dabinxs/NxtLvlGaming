import React from "react";
import { createDefaultIntentionBracelet, INTENTION_BRACELET_OPTIONS } from "./intentionBraceletCustomizer";

export default function IntentionBraceletControls({ design, setDesign, activeSection }) {
  const showAll = !activeSection;
  const update = (key, value) => setDesign((current) => ({ ...current, [key]: value }));
  const colorSelect = (label, key) => <label className="flex items-center justify-between gap-3 text-xs text-white/80">
    <span>{label}</span>
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="h-5 w-5 rounded-full border border-white/30" style={{ backgroundColor: INTENTION_BRACELET_OPTIONS.cordColors.find((option) => option.name === design[key])?.hex }} />
      <select value={design[key]} onChange={(event) => update(key, event.target.value)} className="max-w-32 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none">
        {INTENTION_BRACELET_OPTIONS.cordColors.map((option) => <option key={option.name}>{option.name}</option>)}
      </select>
    </span>
  </label>;
  const select = (label, key, options, onChange) => <label className="flex items-center justify-between gap-3 text-xs text-white/80">
    <span>{label}</span>
    <select value={design[key]} onChange={(event) => onChange ? onChange(event.target.value) : update(key, event.target.value)} className="max-w-36 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none">
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  </label>;
  const slider = (label, key, min, max, unit = "") => <label className="grid gap-1 text-xs text-white/70">
    <span className="flex justify-between gap-2"><span>{label}</span><span className="text-white">{design[key]}{unit}</span></span>
    <input type="range" min={min} max={max} value={design[key]} onChange={(event) => update(key, Number(event.target.value))} className="w-full accent-[#0099FF]" />
  </label>;
  const placements = design.shape === "Ring"
    ? ["Top arc", "Bottom arc", "Left arc", "Right arc"]
    : ["Center", "Upper center", "Lower center", "Top arc", "Bottom arc"];

  return <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white" aria-label="Intention bracelet customization">
    <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-bold uppercase tracking-wide">Intention bracelet</h3><button type="button" onClick={() => setDesign(createDefaultIntentionBracelet())} className="text-xs font-semibold text-[#62baff] hover:text-white">Reset</button></div>
    {(showAll || activeSection === "Cord Color") && <div className="mt-4 grid gap-3">
      {colorSelect("Left cord", "leftCord")}
      {colorSelect("Right cord", "rightCord")}
    </div>}
    {(showAll || activeSection === "Bracelet Size") && <div className="mt-4 grid gap-3 border-t border-white/10 pt-4">{select("Bracelet size", "size", INTENTION_BRACELET_OPTIONS.sizes)}</div>}
    {(showAll || ["Plate Shape", "Metal Finish", "Charms"].includes(activeSection)) && <div className="mt-4 grid gap-3 border-t border-white/10 pt-4">
      <h4 className="text-xs font-bold uppercase tracking-wide">Metal plate & charm</h4>
      {(showAll || activeSection === "Plate Shape") && select("Plate shape", "shape", INTENTION_BRACELET_OPTIONS.shapes, (shape) => setDesign((current) => ({ ...current, shape, textPlacement: shape === "Ring" ? "Top arc" : "Center", textX: 0, textY: 0 })))}
      {(showAll || activeSection === "Metal Finish") && select("Metal finish", "finish", INTENTION_BRACELET_OPTIONS.finishes)}
      {(showAll || activeSection === "Charms") && select("Symbolic charm", "charm", INTENTION_BRACELET_OPTIONS.charms)}
    </div>}
    {(showAll || activeSection === "Stamped Text") && <div className="mt-4 grid gap-3 border-t border-white/10 pt-4">
      <h4 className="text-xs font-bold uppercase tracking-wide">Stamped intention</h4>
      <label className="grid gap-1 text-xs text-white/80">Word or message<input type="text" maxLength={18} value={design.word} onChange={(event) => update("word", event.target.value)} placeholder="Your intention" className="w-full rounded-lg border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white placeholder-white/35 focus:border-[#0099FF] focus:outline-none" /></label>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Intention word presets">{INTENTION_BRACELET_OPTIONS.intentions.map((word) => <button key={word} type="button" onClick={() => update("word", word)} aria-pressed={design.word.toUpperCase() === word} className={`rounded-full border px-2.5 py-1 text-[10px] ${design.word.toUpperCase() === word ? "border-[#0099FF] bg-[#0099FF]/20 text-white" : "border-white/15 text-white/70 hover:bg-white/10"}`}>{word}</button>)}</div>
      {select("Placement", "textPlacement", placements)}
      {slider("Text size", "textSize", 12, 30, " px")}
      {slider("Letter spacing", "letterSpacing", 0, 12, " px")}
      {slider("Rotation", "textRotation", -90, 90, "°")}
      {slider("Horizontal position", "textX", design.shape === "Ring" ? -18 : -70, design.shape === "Ring" ? 18 : 70, " px")}
      {slider("Vertical position", "textY", design.shape === "Ring" ? -18 : -70, design.shape === "Ring" ? 18 : 70, " px")}
      <p className="text-[11px] text-white/50">Text stays clipped to the visible metal surface. Short words read best on the ring plate.</p>
    </div>}
    <p className="mt-4 text-[11px] text-white/45">Illustrative preview options. Supplier colors, shapes, charms, and sizes are not yet confirmed.</p>
  </section>;
}
