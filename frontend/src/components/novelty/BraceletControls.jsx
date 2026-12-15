import React, { useState } from "react";
import { BRACELET_OPTIONS, applyBraceletPreset, createDefaultBracelet } from "./braceletCustomizer";

export default function BraceletControls({
  design,
  setDesign,
  selectedIndex,
  setSelectedIndex,
  applyAll,
  setApplyAll,
  activeSection,
}) {
  const [quickWord, setQuickWord] = useState("");
  const showAll = !activeSection;
  const showBeadColor = showAll || activeSection === "Bead Color";
  const showBeadStyle = showAll || activeSection === "Bead Style";
  const showPattern = showAll || activeSection === "Pattern";
  const showCharm = showAll || activeSection === "Charm";
  const showCord = showAll || activeSection === "Cord Color";
  const showNameplate = showAll || activeSection === "Nameplate";
  const showArrangement = showAll || activeSection === "Placement";
  const bead = design.beads[selectedIndex] || design.beads[0];

  const updateBead = (key, value) =>
    setDesign((current) => ({
      ...current,
      beads: current.beads.map((item, index) =>
        applyAll || index === selectedIndex ? { ...item, [key]: value } : item
      ),
    }));

  const moveBead = (from, to) => {
    if (from === to || from < 0 || to < 0 || to >= design.beads.length) return;
    setDesign((current) => {
      const beads = [...current.beads];
      beads.splice(to, 0, beads.splice(from, 1)[0]);
      return { ...current, beads };
    });
    setSelectedIndex(to);
  };

  // Auto-spell a name/word across centered Letter beads
  const handleSpellWordOnBeads = () => {
    const clean = quickWord.replace(/[^a-zA-Z0-9♥★]/g, "").toUpperCase().slice(0, 14);
    if (!clean) return;
    setDesign((current) => {
      const totalEditable = 14; // first 14 visible arc beads
      const startIdx = Math.max(0, Math.floor((totalEditable - clean.length) / 2));
      return {
        ...current,
        beads: current.beads.map((item, idx) => {
          if (idx >= startIdx && idx < startIdx + clean.length) {
            return {
              ...item,
              shape: "Letter",
              material: "Acrylic",
              color: item.color === "Black" ? "White" : item.color,
              letter: clean[idx - startIdx],
            };
          }
          return item;
        }),
      };
    });
  };

  const optionSelect = (label, value, options, onChange) => (
    <label className="flex items-center justify-between gap-3 text-xs text-white/80">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="max-w-36 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-xs text-white focus:border-[#0099FF] focus:outline-none"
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

  return (
    <section
      className="rounded-2xl border border-[#168fff]/25 bg-[#061426] p-4 text-white"
      aria-label="Bead-tastics bracelet customization"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold uppercase tracking-wide">Bead-tastics Bracelet Studio</h3>
        <button
          type="button"
          onClick={() => {
            setDesign(createDefaultBracelet());
            setSelectedIndex(0);
            setQuickWord("");
          }}
          className="text-xs font-semibold text-[#62baff] hover:text-white"
        >
          Reset
        </button>
      </div>

      {/* Quick Word / Name Letter-Bead Auto-Speller */}
      {(showBeadStyle || showArrangement || showPattern) && (
        <div className="mt-3 rounded-xl border border-[#0099FF]/30 bg-[#0099FF]/10 p-2.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#63baff] block mb-1.5">
            1-Click Spell Word / Name on Letter Beads
          </span>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={14}
              value={quickWord}
              onChange={(e) => setQuickWord(e.target.value.toUpperCase())}
              placeholder="Type name (e.g. NEXTLVL)"
              className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#040c18] px-3 py-1.5 text-xs text-white"
            />
            <button
              type="button"
              onClick={handleSpellWordOnBeads}
              className="rounded-lg bg-[#0099FF] px-3 py-1.5 text-xs font-bold text-white hover:brightness-110"
            >
              Spell Beads
            </button>
          </div>
        </div>
      )}

      {showArrangement && (
        <p className="mt-3 text-[11px] text-white/55">
          Select a bead, or drag it to rearrange the bracelet.
        </p>
      )}
      {showArrangement && (
        <div
          className="mt-2 flex gap-2 overflow-x-auto pb-2 custom-scrollbar"
          role="list"
          aria-label="Bead arrangement"
        >
          {design.beads.map((item, index) => (
            <button
              key={item.id}
              type="button"
              draggable
              onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                moveBead(Number(event.dataTransfer.getData("text/plain")), index);
              }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Bead ${index + 1}, ${item.color}, ${item.material}`}
              aria-pressed={selectedIndex === index}
              className={`flex shrink-0 flex-col items-center gap-1 rounded-lg border px-2 py-1.5 text-[10px] ${
                selectedIndex === index
                  ? "border-[#0099FF] bg-[#0099FF]/20"
                  : "border-white/15 bg-white/5 hover:bg-white/10"
              }`}
            >
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full border border-white/30 text-[9px] font-bold text-black"
                style={{
                  backgroundColor: BRACELET_OPTIONS.colors.find((color) => color.name === item.color)
                    ?.hex,
                }}
              >
                {item.shape === "Letter" ? item.letter : ""}
              </span>
              {index + 1}
            </button>
          ))}
        </div>
      )}
      {(showBeadColor || showBeadStyle) && (
        <>
          {showArrangement && (
            <div className="mt-2 flex items-center justify-between gap-2 text-xs text-white/70">
              <span>
                Bead {selectedIndex + 1} of {design.beads.length}
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  disabled={selectedIndex === 0}
                  onClick={() => moveBead(selectedIndex, selectedIndex - 1)}
                  className="rounded border border-white/15 px-2 py-1 disabled:opacity-30"
                  aria-label="Move selected bead left"
                >
                  ←
                </button>
                <button
                  type="button"
                  disabled={selectedIndex === design.beads.length - 1}
                  onClick={() => moveBead(selectedIndex, selectedIndex + 1)}
                  className="rounded border border-white/15 px-2 py-1 disabled:opacity-30"
                  aria-label="Move selected bead right"
                >
                  →
                </button>
              </span>
            </div>
          )}
          <label className="mt-3 flex items-center gap-2 text-xs text-white/80">
            <input
              type="checkbox"
              checked={applyAll}
              onChange={(event) => setApplyAll(event.target.checked)}
              className="accent-[#0099FF]"
            />
            Apply bead changes to all beads
          </label>
          <div className="mt-3 grid gap-3">
            {showBeadColor &&
              optionSelect("Color", bead.color, BRACELET_OPTIONS.colors, (value) =>
                updateBead("color", value)
              )}
            {showBeadStyle && (
              <>
                {optionSelect("Material", bead.material, BRACELET_OPTIONS.materials, (value) =>
                  updateBead("material", value)
                )}
                {optionSelect("Shape", bead.shape, BRACELET_OPTIONS.shapes, (value) =>
                  updateBead("shape", value)
                )}
                {bead.shape === "Letter" && (
                  <label className="flex items-center justify-between gap-3 text-xs text-white/80">
                    <span>Letter</span>
                    <input
                      type="text"
                      maxLength={1}
                      value={bead.letter || ""}
                      onChange={(event) => updateBead("letter", event.target.value.toUpperCase())}
                      className="w-16 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-center text-xs text-white focus:border-[#0099FF] focus:outline-none"
                    />
                  </label>
                )}
                {optionSelect("Size", bead.size, BRACELET_OPTIONS.sizes, (value) =>
                  updateBead("size", value)
                )}
              </>
            )}
          </div>
        </>
      )}
      {showPattern && (
        <div className="mt-4 border-t border-white/10 pt-4">
          <h4 className="text-xs font-bold uppercase">Pattern presets</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {BRACELET_OPTIONS.presets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setDesign((current) => applyBraceletPreset(current, preset))}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-white/80 hover:border-[#0099FF] hover:bg-[#0099FF]/15"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      )}
      {(showCharm || showCord) && (
        <div className="mt-4 grid gap-3 border-t border-white/10 pt-4">
          {showCharm &&
            optionSelect("Charm", design.charm, BRACELET_OPTIONS.charms, (value) =>
              setDesign((current) => ({ ...current, charm: value }))
            )}
          {design.charm === "Initials" && (
            <label className="flex items-center justify-between gap-3 text-xs text-white/80">
              <span>Charm initials</span>
              <input
                type="text"
                maxLength={2}
                value={design.charmInitials || ""}
                onChange={(event) =>
                  setDesign((current) => ({
                    ...current,
                    charmInitials: event.target.value.toUpperCase(),
                  }))
                }
                className="w-20 rounded-lg border border-white/15 bg-[#040c18] px-2 py-1.5 text-center text-xs text-white focus:border-[#0099FF] focus:outline-none"
              />
            </label>
          )}
          {showCord &&
            optionSelect("Cord color", design.cord, BRACELET_OPTIONS.cordColors, (value) =>
              setDesign((current) => ({ ...current, cord: value }))
            )}
        </div>
      )}
      {showNameplate && (
        <div className="mt-4 grid gap-3 border-t border-white/10 pt-4">
          <h4 className="text-xs font-bold uppercase">Metal nameplate</h4>
          <label className="grid gap-1 text-xs text-white/80">
            Engraved text
            <input
              type="text"
              maxLength={18}
              value={design.nameplate.text}
              onChange={(event) =>
                setDesign((current) => ({
                  ...current,
                  nameplate: { ...current.nameplate, text: event.target.value },
                }))
              }
              placeholder="Name or message"
              className="w-full rounded-lg border border-white/15 bg-[#040c18] px-3 py-2 text-xs text-white placeholder-white/35 focus:border-[#0099FF] focus:outline-none"
            />
          </label>
          {optionSelect("Finish", design.nameplate.finish, BRACELET_OPTIONS.finishes, (value) =>
            setDesign((current) => ({
              ...current,
              nameplate: { ...current.nameplate, finish: value },
            }))
          )}
        </div>
      )}
    </section>
  );
}
