import React, { useState } from "react";
import { ArrowUpRight, ArrowLeft, Check, Camera, Upload, Type, Undo2, Sticker } from "lucide-react";
import "./guidedStudio.css";

// Step labels are independent from the existing editor's section names.
export const catalog = {
  "trucker-hats": ["Trucker Hats", "trucker-hats", "Hat:Hat Color|Text:Text|Patches:Front Patch|Accessories:Accessories", "Varsity red", "Midnight"],
  "hats-beanies": ["Beanies", "patch-city", "Hat:Beanie Color|Patches:Cuff Patch", "Red cuff", "Black cuff"],
  "custom-socks": ["Socks", "custom-socks", "Socks:Sock Color|Picture:Pattern", "Red tips", "Black trim"],
  "custom-bracelets": ["Bead Bracelets", "bead-tastics", "Bead color:Bead Color,Cord Color|Bead style:Bead Style,Pattern,Charm|Nameplate:Nameplate", "Cherry", "Monochrome"],
  "pillow-dolls": ["Pillow Dolls", "pillow-dolls", "Doll:Body Size,Skin & Voodoo|Outfit:Wardrobe & Outfits|Picture:Artwork,Text", "Wardrobe", "Mascot"],
  "sequence-pillows": ["Sequin Pillows", "sequin-pillows", "Pillow:Sequin Color,Pillow Shape & Size,Back Fabric|Picture:Hidden Artwork,Text|Reveal:Reveal Options", "Gold", "Black"],
  "intention-bracelets": ["Intention Bracelets", "intention-bracelet", "Cord:Cord Color,Bracelet Size|Plate:Plate Shape,Metal Finish|Message:Stamped Text,Charms", "Red cord", "Black cord"],
  "laser-keychains": ["Keychains", "wood-metal-keychains", "Shape:Shape & Size,Material|Front:Front Design|Back:Back Design|Finish:Engraving", "Heart", "Circle"],
  "stamped-rings": ["Stamped Rings", "stamped-rings", "Ring:Metal Finish,Ring Size,Band Width|Outside:Outer Text,Font & Symbols|Inside:Inner Text", "Gold", "Black"],
  "plush-bags": ["Plush Bags", "silly-sacks", "Bag:Bag Style,Dimensions,Plush Color|Character:Character Parts|Decorate:Patch & Embroidery,Straps & Hardware,Accessories", "Cherry", "Midnight"],
  "license-plate": ["License Plates", "license-plates", "Templates:Templates|Text:Text|Frame:Border & Frame,Mounting", "US states", "Custom background"],
};

export function ProductPicker({ choose, guest, ticket, track }) {
  return <main className="gs gs-picker">
    <h1>What are we making?</h1>
    <p>Pick a product to get started.{guest && " One ticket per guest."}</p>
    {ticket && <button className="gs-ticket" onClick={track}>Last ticket #{ticket.ticketNumber} · View live status</button>}
    <div className="gs-grid">{Object.entries(catalog).map(([id, [title, image]]) =>
      <button key={id} onClick={() => choose(id)}>
        <img src={`/novelty-cards/${image}.webp`} alt="" />
        <span>{title}<ArrowUpRight size={19}/></span>
      </button>)}</div>
  </main>;
}

export default function GuidedStudio({ id, back, reset, preview, views, apply, renderPanel, tools, adjustment, review, error, busy, ticket, showTicket, guest }) {
  const [title, , sequence, first, second] = catalog[id];
  const steps = sequence.split("|").map(part => {
    const [label, sections] = part.split(":");
    return { label, tabs: sections.split(",") };
  });
  steps.push({ label: "Review", tabs: [] });
  const [index, setIndex] = useState(-1);
  const [section, setSection] = useState(0);
  const [preset, setPreset] = useState("");
  const last = steps.length - 1;
  const current = steps[index];
  const tab = current?.tabs[section];
  const go = i => {
    if (busy) return;
    setSection(0);
    setIndex(i);
    tools.clearError();
    if (steps[i].tabs.length) tools.activate(steps[i].tabs[0]);
    window.scrollTo(0, 0);
  };
  const start = (choice, label) => { apply(choice); setPreset(label); go(0); };
  const editing = index >= 0;
  const photo = !["stamped-rings","custom-bracelets","intention-bracelets","laser-keychains","sequence-pillows"].includes(id);
  return <main className="gs gs-studio">
    <div className="gs-head">
      <button disabled={busy} onClick={() => { if (!editing || window.confirm("Leave this design and choose another product?")) back(); }}><ArrowLeft size={16}/> Products</button>
      <strong>{title}</strong>
      {editing ? <button disabled={busy} onClick={() => { if (window.confirm("Reset your design and choose a new template?")) reset(); }}>Reset</button> : <span/>}
    </div>
    {ticket && <button className="gs-ticket" onClick={showTicket}>Ticket #{ticket.ticketNumber} · View live status</button>}
    {!editing && <section className="gs-start">
      <h1>Choose a template</h1><p>Start with a look you like. You can change it later.</p>
      <div className="gs-grid">{[first, second].map((name,i) =>
        <button key={name} onClick={() => start(i+1, name)}>
          <canvas width={480} height={330} className="w-full" ref={canvas => { if (canvas) tools.draw(canvas, i+1); }}/>
          <span>{name}<ArrowUpRight size={18}/></span>
        </button>)}</div>
      <button className="gs-primary" onClick={() => start(0,"Custom")}>Create your own</button>
    </section>}
    <div className="gs-work" hidden={!editing}>
      <div className="gs-left">
        <div className="gs-preview">{preview}</div>
        <div className="gs-views">{views}</div>
      </div>
      {editing && <section className="gs-right">
        <nav aria-label="Customization steps">{steps.map(({label},i) =>
          <button key={label} aria-current={i===index ? "step" : undefined} onClick={() => go(i)}>
            <b>{i<index ? <Check size={15}/> : i+1}</b>{label}
          </button>)}</nav>
        {error && <p role="alert">{error}</p>}
        <div className="gs-panel" key={index}>
          {index===last ? <>
            <h2>Review your design</h2>
            <p>{preset} · Check your design before sending.{guest && " You get one ticket."}</p>
            {review}
          </> : <>
            {photo && <div className="gs-tools">
              {[[Upload,"Upload",tools.upload],[Camera,"Camera",tools.camera],[Type,"Text",tools.text],[Sticker,"Stickers",tools.stickers],[Undo2,"Undo",tools.undo]].map(([Icon,label,fn]) =>
                <button key={label} onClick={fn}><Icon size={17}/>{label}</button>)}
            </div>}
            {current.tabs.length>1 && <div className="gs-tabs">{current.tabs.map((name,i) =>
              <button key={name} aria-pressed={i===section} onClick={() => { setSection(i); tools.activate(name); }}>{name}</button>)}</div>}
            {renderPanel(tab)}
            {photo && adjustment}
            {photo && <details><summary>More photo tools</summary>
              <div className="gs-tabs"><button onClick={tools.fuse}>Fuse two images</button>{tools.cutout && <button onClick={tools.cutout}>Head cutout</button>}</div>
            </details>}
            <button className="gs-link" onClick={() => tools.advanced(tab)}>Advanced Editor</button>
          </>}
        </div>
        <div className="gs-actions">
          {index>0 && <button disabled={busy} onClick={() => go(index-1)}>Back</button>}
          {index<last ? <>
            <button onClick={() => go(index+1)}>Skip step</button>
            <button className="gs-primary" onClick={() => go(index+1)}>{index===last-1 ? "Review" : "Continue"}</button>
          </> : <>
            <button disabled={busy} onClick={tools.save}>Save sketch</button>
            <button disabled={busy} className="gs-send" onClick={tools.send}>{busy ? "Sending…" : "Send to queue"}</button>
          </>}
        </div>
      </section>}
    </div>
  </main>;
}
