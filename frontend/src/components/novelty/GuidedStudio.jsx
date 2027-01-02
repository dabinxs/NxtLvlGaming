import React, { useState } from "react";
import { ArrowUpRight, ArrowLeft, Check, Camera, Upload, Type, Undo2, Sticker, Redo2, Expand, CircleHelp, X, ChevronRight, RotateCcw, Download, SlidersHorizontal, Layers, Minus, Trash2, Copy, FlipHorizontal, Crosshair, Sparkles } from "lucide-react";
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

const guides = {
  "trucker-hats": ["Wearables", "Choose your colors, then tap a patch to place it. Switch views to decorate another side."],
  "hats-beanies": ["Wearables", "Pick a cuff color. Upload a logo or add a sticker and drag it onto the cuff."],
  "custom-socks": ["Wearables", "Choose both socks or just one. Add a photo, then use Multiply in Picture to adjust the repeat."],
  "custom-bracelets": ["Jewelry", "Select a numbered bead or apply a color to all. Use Bead style to spell a name."],
  "intention-bracelets": ["Jewelry", "Pick your cord and metal finish, then stamp a word on the plate."],
  "stamped-rings": ["Jewelry", "Set the size and finish first. Add a separate message inside or outside."],
  "pillow-dolls": ["Photo gifts", "Use Head cutout to trace a face. Choose an outfit and drag the face onto the doll."],
  "sequence-pillows": ["Photo gifts", "Choose your sequins. Add a hidden photo or collage, then try the reveal."],
  "plush-bags": ["Photo gifts", "Choose the bag shape, mix character parts, then add your patch or photo."],
  "laser-keychains": ["Accessories", "Choose your material and shape. Personalize the front and back separately."],
  "license-plate": ["Accessories", "Browse designs or search the state gallery. Tap the plate lettering to change it."],
};

function StudioDialog({ title, close, children }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog className="gs-dialog" ref={ref} aria-label={title}
    onCancel={e => { e.preventDefault(); close(); }}
    onClick={e => { if (e.target === ref.current) close(); }}>
    <section>
      <div className="gs-row"><h2>{title}</h2><button aria-label="Close" onClick={close}><X size={20}/></button></div>
      {children}
    </section>
  </dialog>;
}

export function ProductPicker({ choose, guest, ticket, track }) {
  const [category, setCategory] = useState("All");
  return <main className="gs gs-picker">
    <div className="gs-brand"><Layers size={18}/> Next Level <span>Design Studio</span></div>
    <h1>What are we making?</h1>
    <p>Pick a product, choose a template and make it yours.{guest && " One ticket per guest."}</p>
    {ticket && <button className="gs-ticket" onClick={track}>Last ticket #{ticket.ticketNumber} · View live status</button>}
    <div className="gs-tabs gs-filter">{["All", ...new Set(Object.values(guides).map(g => g[0]))].map(label =>
      <button key={label} aria-pressed={category===label} onClick={() => setCategory(label)}>{label}</button>)}</div>
    <div className="gs-grid">{Object.entries(catalog).filter(([id]) => category==="All" || guides[id][0]===category).map(([id, [title, image]]) =>
      <button key={id} onClick={() => { choose(id); window.scrollTo(0,0); }}>
        <img src={id==="hats-beanies" ? "/novelty-templates/beanie-front.png" : `/novelty-cards/${image}.webp`} alt="" />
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

  const extra = {
    "pillow-dolls": tools.outfits,
    "stamped-rings": ["Rose gold", "Brushed silver"],
    "laser-keychains": ["Rectangle", "Dog tag"],
    "sequence-pillows": ["Rose gold", "Purple"],
    "license-plate": [],
  }[id] || ["Royal blue", "Pink"];
  const templates = [first,second,...extra];
  const item = tools.selected;
  const [dialog, open] = useState("");
  const [progress, mark] = useState({});
  const close = () => open("");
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
  const advance = status => {
    mark(previous => ({ ...previous, [index]: status }));
    go(index+1);
  };
  const start = choice => { apply(choice); go(0); };
  const editing = index >= 0;
  const photo = !["stamped-rings","custom-bracelets","intention-bracelets","laser-keychains","sequence-pillows"].includes(id);
  return <main className="gs gs-studio">
    {dialog && <StudioDialog close={close} title={{
      layers: "Your layers", adjust: "Edit selection", leave: "Go back to products?", reset: "Start over?", help: "How to customize", zoom: "Design preview", send: "Send your design?"
    }[dialog]}>
      {dialog==="layers" ? <div className="gs-stack">
        {tools.items.map((layer,i) => <div key={layer.id}>
          <button aria-pressed={item?.id===layer.id} onClick={() => { tools.select(layer); close(); }}>
            {layer.imgObj ? <img src={layer.imgObj.src} alt=""/> : <b>{layer.symbol || "T"}</b>}
            <span>{layer.name || layer.text || "Artwork"}<small>{layer.hatView || "Canvas"} · Layer {tools.items.length-i}</small></span>
          </button>
          <button className="gs-delete" aria-label={"Delete " + (layer.name || "layer")} onClick={() => tools.remove(layer.id)}><Trash2 size={18}/></button>
        </div>)}
        {tools.removePattern && ["left","right"].filter(side => tools.patterns[side].enabled).map(side =>
          <div key={side}><span>{side} sock pattern</span><button className="gs-delete" onClick={() => tools.removePattern(side)}>Remove</button></div>)}
        {!tools.items.length && !tools.removePattern && <p>There are no layers left.</p>}
      </div> : dialog==="send" ? <>
        <p>This will use your one ticket for the event. Check your {title.toLowerCase()} before sending.</p>
        <div className="gs-actions">
          <button onClick={close}>Keep editing</button>
          <button className="gs-send" onClick={() => { close(); tools.send(); }}>Confirm and send</button>
        </div>
      </> : dialog==="zoom" ? <>
        <canvas className="w-full" width={960} height={660} ref={node => { if (node) tools.preview(node); }}/>
        <button className="gs-primary" onClick={tools.save}>Download preview</button>
      </> : dialog==="help" ? <>
        <p>{guides[id][1]}</p>
        <p>Tap any step to jump to it. Skip leaves your current choices in place. You can revisit them before sending.</p>
        <p>Save sketch downloads a picture. Send to queue creates your pickup ticket.</p>
        <button className="gs-primary" onClick={close}>Got it</button>
      </> : <>
        <p>Your edits will be cleared. You can download a picture of this design first.</p>
        <button className="gs-link" onClick={tools.save}><Download size={16}/> Save sketch</button>
        <div className="gs-actions">
          <button autoFocus onClick={close}>Keep editing</button>
          <button className="gs-send" onClick={() => { close(); window.scrollTo(0,0); if (dialog==="leave") back(); else reset(); }}>
            {dialog==="leave" ? "Leave design" : "Reset design"}
          </button>
        </div>
      </>}
    </StudioDialog>}
    <div className="gs-head">
      <button disabled={busy} onClick={() => editing ? open("leave") : back()}><ArrowLeft size={16}/> Products</button>
      <strong>{title}</strong>
      {editing ? <button disabled={busy} onClick={() => open("reset")}><RotateCcw size={14}/> Reset</button> : <span/>}
    </div>
    {ticket && <button className="gs-ticket" onClick={showTicket}>Ticket #{ticket.ticketNumber} · View live status</button>}
    {!editing && <section className="gs-start">
      <h1>Choose a template</h1><p>{guides[id][1]}</p>
      <div className="gs-row gs-starter"><span><Sparkles size={16}/> {templates.length} looks</span>
        <button onClick={() => start(0)}>Create your own <ArrowUpRight size={16}/></button></div>
      <div className="gs-grid">{templates.map((name,i) =>
        <button key={name} onClick={() => start(i+1)}>
          <canvas width={480} height={330} className="w-full" ref={canvas => { if (canvas) tools.draw(canvas, i+1); }}/>
          <span>{name}<ArrowUpRight size={18}/></span>
        </button>)}</div>

    </section>}
    <div className="gs-work" hidden={!editing}>
      <div className="gs-left">
        <div className="gs-preview">{preview}</div>
        <div className="gs-bar">
          <button aria-label="Undo" disabled={!tools.canUndo} onClick={tools.undo}><Undo2 size={17}/></button>
          <button aria-label="Redo" disabled={!tools.canRedo} onClick={tools.redo}><Redo2 size={17}/></button>
          <button onClick={() => open("help")}><CircleHelp size={16}/> How to</button>
          <button aria-label="Expand preview" onClick={() => open("zoom")}><Expand size={16}/></button>
        </div>
        <div className="gs-views">{views}</div>
        {index!==last && (tools.items.length>0 || tools.removePattern) && <div className="gs-object">
          <button aria-label="Your layers" onClick={() => open("layers")}><Layers size={17}/>{tools.items.length || "Pattern"}</button>
          {item ? <>
            <button aria-label="Center selection" onClick={tools.center}><Crosshair size={18}/></button>
            <button aria-label="Flip horizontally" onClick={tools.flip}><FlipHorizontal size={18}/></button>
            {item.category!=="Chains" && <button aria-label="Duplicate selection" onClick={tools.duplicate}><Copy size={17}/></button>}
            <button className="gs-delete" aria-label="Delete selection" onClick={() => tools.remove(item.id)}><Trash2 size={16}/> Delete</button>
            <button aria-label="Deselect" onClick={tools.deselect}><X size={17}/></button>
          </> : <button onClick={() => open("layers")}>Select or remove artwork <ChevronRight size={15}/></button>}
        </div>}
      </div>
      {editing && <section className="gs-right">
        <div className="gs-progress"><span>STEP {index+1} / {steps.length}</span>
          <div><i style={{width: ((index+1)*100/steps.length)+"%"}}/></div>
          <span>{index===last ? "Final check" : "Next · " + steps[index+1].label}</span>
        </div>
        <nav aria-label="Customization steps">{steps.map(({label},i) =>
          <button key={label} aria-current={i===index ? "step" : undefined} onClick={() => go(i)}>
            <b>{i===index || !progress[i] ? i+1 : progress[i]==="skip" ? <Minus size={15}/> : <Check size={15}/>}</b>{label}
          </button>)}</nav>
        {error && <p role="alert">{error}</p>}
        <div className="gs-panel" key={index}>
          {index===last ? <>
            <h2>Review your design</h2>
            <p>Check your design before sending.{guest && " You get one ticket."}</p>
            <div className="gs-summary">
              <strong>{title}</strong>
              <p>{tools.summary.filter(Boolean).join(" · ")}</p>
              <div className="gs-tabs">{steps.slice(0,last).map(({label},i) =>
                <button key={label} disabled={busy} onClick={() => go(i)}>Edit {label.toLowerCase()}</button>)}</div>
            </div>
            {review}
          </> : <>
            <div className="gs-row gs-step"><h2>{current.label}</h2>
              <button onClick={() => tools.advanced(tab)}><SlidersHorizontal size={15}/> Advanced Editor</button>
            </div>
            {photo && <div className="gs-tools">
              {[[Upload,"Upload",tools.upload],[Camera,"Camera",tools.camera],[Type,"Text",tools.text],[Sticker,"Stickers",tools.stickers],...(id==="pillow-dolls" ? [[Layers,"Cutout",tools.cutout]] : [])].map(([Icon,label,fn]) =>
                <button key={label} onClick={fn}><Icon size={17}/>{label}</button>)}
            </div>}
            {current.tabs.length>1 && <div className="gs-tabs">{current.tabs.map((name,i) =>
              <button key={name} aria-pressed={i===section} onClick={() => { setSection(i); tools.activate(name); }}>{name}</button>)}</div>}
            {id==="pillow-dolls" && item?.imgObj && <div className="gs-tabs">
              <button className="gs-primary" onClick={tools.fitFace}>Fit photo to face</button>
              {item.roundCrop && <button onClick={() => {
                const ratio = item.imgObj.naturalWidth/item.imgObj.naturalHeight;
                const width = Math.min(160, 240*ratio);
                tools.update({roundCrop:false, width, height:width/ratio, x:item.x+(item.width-width)/2,
                  y:item.y+(item.height-width/ratio)/2, cropZoom:1});
              }}>Restore full photo</button>}
            </div>}
            {item && adjustment && <details className="gs-adjust" key={item.id}>
              <summary><SlidersHorizontal size={16}/> Adjust {item.name || "selection"}</summary>
              {tools.filtersSupported && item.imgObj && !item.catalogId && <div className="gs-tabs">
                {[["Original","none"], ["Mono","grayscale(1)"], ["Warm","sepia(.65)"], ["Pop","contrast(1.15) saturate(1.6)"]].map(([label,look]) =>
                  <button key={look} aria-pressed={(item.look || "none")===look} onClick={() => tools.update({look})}>{label}</button>)}
              </div>}
              {adjustment}
            </details>}
            {renderPanel(tab)}
            {photo && <details><summary>More photo tools</summary>
              <div className="gs-tabs"><button onClick={tools.fuse}>Fuse two images</button>{tools.cutout && <button onClick={tools.cutout}>Head cutout</button>}</div>
            </details>}

          </>}
        </div>
        <div className="gs-actions">
          {index>0 && <button disabled={busy} onClick={() => go(index-1)}>Back</button>}
          {index<last ? <>
            <button onClick={() => advance("skip")}>Skip step</button>
            <button className="gs-primary" onClick={() => advance("done")}>{index===last-1 ? "Review" : "Continue"} <ChevronRight size={16}/></button>
          </> : <>
            <button disabled={busy} onClick={tools.save}>Save sketch</button>
            <button disabled={busy} key="submit-job" className="gs-send" onClick={() => guest ? open("send") : tools.send()}>{busy ? "Sending…" : "Send to queue"}</button>
          </>}
        </div>
      </section>}
    </div>
  </main>;
}
