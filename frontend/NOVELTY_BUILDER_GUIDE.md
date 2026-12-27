# Novelty builder behavior

## Entry and navigation

- `App.js` mounts `BuildNovelty` at `/admin/build-novelty`. `/build` and `/build-novelty` mount `NoveltyAccess`, which checks Supabase access and redirects to the external tattoo site. The direct admin route currently renders the builder without that wrapper. Database policies determine which remote operations succeed.
- `BuildNovelty.jsx` owns the selected product, view, canvas layers, product settings and modal state. The `product` query parameter selects a catalog entry. The header selector and product cards call `handleSelectProduct`.
- Switching products clears the current canvas, resets product settings and updates the URL. The URL synchronization effect also resets state when the selected product changes through navigation. Save a design before switching if it is needed later.
- Style tabs choose which controls are visible. Product controls update their own state objects. Full Studio shares the same state and drawing functions as the compact canvas. On mobile its tabs show product options, drawing and upload tools, or stickers and layers.

## Product rendering

Each product has a default state, controls and a renderer. The canvas combines the product preview, ordered image and text layers, and the freehand drawing layer. Selection handles and guides are drawn for editing.

| Product | State and rendering |
| --- | --- |
| Trucker hats and beanies | Color and model settings, view masks and product artwork in `BuildNovelty` |
| Socks | Pair colors, patterns, views and optional sheet mode in `BuildNovelty` |
| Bead bracelets | `braceletCustomizer` and `BraceletControls` |
| Pillow dolls | `pillowDollCustomizer` and `PillowDollControls`, including wardrobe and cutout options |
| Sequin pillows | `sequinPillowCustomizer` and `SequinPillowControls`, including hidden artwork and reveal mode |
| Intention bracelets | `intentionBraceletCustomizer` and `IntentionBraceletControls` |
| Keychains | `keychainCustomizer` and `KeychainControls`, with separate front and back designs |
| Rings | `ringCustomizer` and `RingControls` |
| Plush bags | `plushBagCustomizer` and `PlushBagControls` |
| License plates | `licensePlateCustomizer` and `LicensePlateControls`, with blank initial text, format, face, border and mounting options |

The plate renderer draws its own face and lettering. A chosen quick template can populate text. The default and Reset leave top, main and bottom text empty. The border and mounting slots are part of the physical preview.

## Editing and history

Uploads, text, stickers, camera capture, image fusion and image cleanup are handled in the builder and `NoveltyPhase1Tools`. Image and text objects can be selected and transformed. Freehand strokes live on a separate canvas. Undo and redo restore snapshots of layers, drawing and product settings. Clear Canvas clears layers and drawing; product controls have their own reset actions.

Advanced surface mode maps artwork to a printable surface. The ordinary preview can also contain product settings that have no printable artwork equivalent, such as material or cord color.

## Saving and printing

- `exportCleanDesignDataUrl()` renders a preview by default. With `designOnly` it renders transparent artwork, then trims transparent edges. Plate lettering is included in that path. Plate hardware and the metal face are excluded.
- Edit & Print, the print sheet and Send to Printer request artwork exports. The queue stores a local job and attempts a Supabase upload and submission. The print station merges local and remote jobs and polls for status. A failed remote upload can leave a local only job.
- `NoveltyPrintEngine` supplies the editor, sheet layout, PDF and hardware print, queue and guest ticket. Its default plate paper setting is 12×6. Other plate formats currently need corresponding print settings before they can be relied on for physical output.
- `NoveltyStudioExtras` supplies the gallery, motifs, letter art, VR image import, phone upload and operator PIN controls. Gallery snapshots and queue items are distinct from editable canvas state.
- The limited guest mode uses browser storage and kiosk signals to track creation allowances. Operator controls and the print queue use separate paths. Server access depends on the configured Supabase policies.

## Review checklist

When changing a product, follow its default factory through initial load, Reset, product switching, canvas rendering, undo and redo, artwork export and print settings. Check both compact and Full Studio layouts. Verify that user input stays empty until entered or a template is explicitly selected. Check actual paper dimensions and remote queue behavior with the intended printer and Supabase setup.
