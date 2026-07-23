# Build spec for NF data-entry demo files

You are building ONE self-contained interactive demo in `/Users/rallaway/Documents/GitHub/scratch/nf_demo/`.
These demos let internal users test different ways to enter/edit a research tool into a normalized database.

## Before you write anything, READ these files (they are the contract):
- `styles.css` — the shared design system. USE its classes; do not invent new visual styles or colors. Add at most a few page-specific CSS rules in a `<style>` block if truly needed.
- `shared.js` — the shared runtime on `window.NF`. USE these helpers instead of rewriting them.
- `data.js` — the real sample data on `window.NF_DATA`. Your demo must be seeded from it.
- `a1.html` — a COMPLETE reference demo. Match its structure, head, quality, and conventions.

## The data model (what a "tool" is)
One tool = a graph of rows across tables: `Resource` (hub, 1) → one type-specific Details table (1, by `resourceType`) → optional `Donor` (shared); plus 1:N children: `Mutation`→`MutationDetails`, `Development`→(Investigator/Publication/Funder, all shared/reused), `Observation`, `VendorItem`→Vendor, `ResourceApplication`. The 3 hard things every demo must respect: (1) conditional Details by type, (2) 1:N child collections, (3) reusing shared entities (link, don't duplicate).

## `window.NF` API you must use (read shared.js for exact signatures)
- `NF.h(tag, attrs, ...kids)` — DOM builder. attrs supports `class`, `style` (cssText string), `html`, `onclick`/`oninput`/etc, `dataset`. kids can be strings/nodes/arrays.
- `NF.field(label, controlNode, hint?)`, `NF.select(options[], value, onchange)`
- `NF.chips({value:[], options:[], placeholder})` → `{el, get()}` — multiselect chips
- `NF.linker({pool, placeholder, prefill, describe, onPick})` → `{el, input}` — entity typeahead with dup-warning + "create new" (pass `NF.data.investigators`/`.publications`/`.vendors`)
- `NF.schema[resourceType]` → array of detail-field specs; `NF.detailControl(fieldSpec, targetObj)` → bound control; `NF.detailTable(type)` → table name
- `NF.blankState(type)` → normalized record; `NF.graph(state)` → live record-graph node; `NF.completeness(state)`; `NF.rowCount(state)`; `NF.tableCount(state)`
- `NF.rowsPreview(state)` → node showing rows that would be written; `NF.showRows(state)` → opens that in a modal
- `NF.modal(title, bodyNode, {sub})`, `NF.toast(msg, icon)`
- `NF.vocab` (controlled vocab lists), `NF.data.examples.{animalModel,cellLine,antibody}` (full worked records), `NF.data.investigators|funders|vendors|publications`

## The normalized record state shape (use this everywhere; NF.rowsPreview/graph expect it)
```
{ resource:{resourceName,resourceType,rrid,synonyms:[],description,usageRequirements:[],howToAcquire},
  details:{...type-specific...}, donor:{species:[],sex,age}|null,
  mutations:[{gene,mutationType:[],alleleType:[],proteinVariation}],
  development:[{investigator:{name,institution,orcid,_new?},publication:{title,doi,pmid},funder}],
  observations:[{text,type:[],phase,reliability,ease,submitter}],
  vendorItems:[{vendor,catalogNumber,url}], applications:[...] }
```
`NF.data.examples.animalModel` etc. already match this shape closely (details is an object; mutations/observations/etc are arrays). To seed, clone the example into a state like a1.html's "Load worked example" does.

## Required structure of your file (mirror a1.html)
1. Same `<head>`: charset, viewport, title `"<CODE> · <Name> — NF Data Entry"`, the DM Sans/DM Mono font links, `<link rel="stylesheet" href="styles.css">`.
2. `<body>` → `<script src="data.js"></script><script src="shared.js"></script>`.
3. A `.wrap` intro block: eyebrow (`Track X · … · Concept <CODE>`), `<h1>` name, a one-paragraph pitch, and a `Load worked example` button. Then a `#app` container.
4. Inline `<script>` implementing the concept — genuinely interactive (real inputs, dropdowns, add/remove, linking), seeded from NF_DATA.
5. A visible way to **see the rows this will write** (call `NF.showRows(state)` or embed `NF.rowsPreview(state)`), and a Save button that calls `NF.toast(...)` (nothing writes to Synapse — front-end only).
6. End the script with `NF.top('<CODE>'); NF.feedback('<CODE>');`

## Quality bar
- Must render with NO console errors and NO uncaught exceptions. Keep DOM building in `NF.h`; avoid fragile innerHTML with unescaped data.
- Interactive, not a static picture. A tester should be able to actually build/edit a record and watch state change.
- Reuse `a1.html` patterns for repeaters, linkers, and the worked-example prefill.
- Self-contained: only external resource is Google Fonts (already in head). No CDNs, no frameworks.
- After writing, re-read your file once and check the inline script is syntactically valid and every `NF.` call matches shared.js.
