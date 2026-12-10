import React from "react";
import { KEYCHAIN_OPTIONS, createDefaultKeychain } from "./keychainCustomizer";

export default function KeychainControls({ design, setDesign, onPhoto, activeSection }) {
  const showAll = !activeSection;
  const update = (key, value) => setDesign((current) => ({ ...current, [key]: value }));
  const updateSide = (key, value) => setDesign((current) => ({ ...current, [current.activeSide.toLowerCase()]: { ...current[current.activeSide.toLowerCase()], [key]: value } }));
  const side = design[design.activeSide.toLowerCase()];
  const choice = (label, key, options) => <label className="flex items-center justify-between gap-2 text-xs text-white/75"><span>{label}</span><select value={design[key]} onChange={(event) => update(key, event.target.value)} className="max-w-36 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none">{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
  return <section className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white" aria-label="Keychain customization">
    <div className="flex items-center justify-between"><h3 className="text-sm font-bold uppercase">Laser-engraved keychain</h3><button type="button" onClick={() => setDesign(createDefaultKeychain())} className="text-xs font-semibold text-[#62baff]">Reset</button></div>
    {(showAll || activeSection === "Material") && <div className="mt-4 grid gap-3">{choice("Material", "material", KEYCHAIN_OPTIONS.materials)}{choice("Keyring finish", "ringFinish", KEYCHAIN_OPTIONS.ringFinishes)}</div>}
    {(showAll || activeSection === "Shape & Size") && <div className="mt-4 grid gap-3">{choice("Shape", "shape", KEYCHAIN_OPTIONS.shapes)}{choice("Size", "size", KEYCHAIN_OPTIONS.sizes)}</div>}
    {(showAll || ["Front Design", "Back Design", "Engraving"].includes(activeSection)) && <>
    {showAll && <div className="mt-4 border-t border-white/10 pt-4"><p className="mb-2 text-xs font-bold uppercase">Engraved side</p><div className="flex gap-2">{["Front", "Back"].map((sideName) => <button key={sideName} type="button" aria-pressed={design.activeSide === sideName} onClick={() => update("activeSide", sideName)} className={`rounded-lg border px-4 py-2 text-xs ${design.activeSide === sideName ? "border-[#0099FF] bg-[#0099FF]/20" : "border-white/15"}`}>{sideName}</button>)}</div></div>}
    <div className="mt-3 grid gap-3"><label className="grid gap-1 text-xs text-white/75">Engraved text<input maxLength={32} value={side.text} onChange={(event) => updateSide("text", event.target.value)} placeholder="Add a name or message" className="rounded-lg border border-white/15 bg-[#040c18] px-3 py-2 text-white focus:border-[#0099FF] focus:outline-none" /></label>
      <label className="grid gap-1 text-xs text-white/75">Photo to engraving<input type="file" accept="image/*" onChange={(event) => onPhoto(event.target.files?.[0])} className="w-full text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#0099FF]/20 file:px-2 file:py-1.5 file:text-white" /></label>
      {side.photoName && <div className="flex items-center justify-between text-xs text-white/60"><span className="truncate">{side.photoName}</span><button type="button" onClick={() => setDesign((current) => ({ ...current, [current.activeSide.toLowerCase()]: { ...current[current.activeSide.toLowerCase()], photoName: "", photo: null } }))} className="text-[#62baff]">Remove</button></div>}
      <label className="grid gap-1 text-xs text-white/75"><span className="flex justify-between"><span>Engraving contrast</span><span>{side.contrast}%</span></span><input type="range" min="10" max="100" value={side.contrast} onChange={(event) => updateSide("contrast", Number(event.target.value))} className="accent-[#0099FF]" /></label>
      <p className="text-[11px] text-white/50">Artwork is clipped to the inner engraving boundary. Front and back designs are saved separately.</p>
    </div></>}
    <p className="mt-4 text-[11px] text-white/45">Illustrative options. Supplier materials, shapes, sizes and finishes are not yet confirmed.</p>
  </section>;
}
