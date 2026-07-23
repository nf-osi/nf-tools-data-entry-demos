# Cars rewrite — glossary & spec for the demo pages

We are rewriting these data-entry demos so they are **natively about cars**, not research tools.
The interaction designs and all JavaScript logic stay exactly as they are — only the **visible
copy / labels / wording** change from research-tool terms to car terms. The data now comes from a
car data model (`data.cars.js`), which the shared runtime already exposes through `window.NF`.

**Golden rule:** change what the user *reads*; do not change how the code *works*. All internal
state keys, `NF.*` helper calls, `NF.vocab.*` keys, and `NF.data.examples.*` keys stay the same —
they already resolve to car data. If you rename an internal key you will break the demo.

## The car data model (what a "record" is)

Entering one **vehicle** is a graph of rows across normalized tables — the same shape the designs
were built for:

- **Vehicle** (the hub, 1 row) — model name, category, VIN, aka/alt names, description, MSRP / how to buy.
- **Specs** (1:1, conditional on category) — category-specific spec fields (a Sedan ≠ an EV ≠ a Pickup).
- **Factory** (shared, reused) — assembly region / market / model year. Vehicles from the same plant reuse it.
- **Trim → Trim details** (1:N) — each trim's package, options, drivetrain, engine code.
- **Design credit → Designer / Review / Brand** (provenance; shared entities to link, not duplicate).
- **Owner review** (1:N) — community ownership notes: comment, aspect, ownership phase, reliability.
- **Dealer listing → Dealership** (1:N) — stock #, listing URL.
- **Use cases** (list) — commuting, towing, off-road, family hauling, …

## Term mapping (research-tool wording → car wording)

Replace the LEFT wording wherever it appears in visible copy with the RIGHT wording:

| Research-tool wording (replace) | Car wording (use) |
|---|---|
| tool / research tool / resource | **vehicle** (a car / model) |
| Resource name | **Model name** (e.g. "2024 Honda Accord Touring 2.0T") |
| Tool type / resourceType / "kind of tool" | **Category** (Sedan, SUV, Sports Car, Pickup Truck, Minivan, Electric Vehicle, Convertible, Hybrid, Off-Roader) |
| RRID | **VIN** |
| Synonyms | **Also known as** / alt names |
| Biology / AnimalModelDetails / Details / "the model's biology" | **Specs** / "the vehicle's specs" |
| Donor (biological source) | **Factory** (assembly source) — fields: region, market, model year |
| Mutation / Mutations / MutationDetails | **Trim** / **Trims** / Trim details |
| affected gene / gene | **package** (trim package name) |
| mutation type | **options** (trim options/features) |
| allele type | **drivetrain** (FWD/RWD/AWD/4WD…) |
| protein variation | **engine code** |
| Provenance / Development | **Design & credits** |
| Investigator | **Designer** (e.g. "Hiroshi Tanaka · Honda R&D Design") |
| Funder | **Brand** (Honda, Toyota, Ford, BMW, Tesla, Chevrolet) |
| Publication / paper / DOI / PMID | **Review** (Car and Driver, MotorTrend…) |
| Observation / Observations / phenotype note | **Owner review** / owner reviews |
| observation type | review **aspect** (Reliability, Fuel economy, Comfort, Performance…) |
| observation phase | **ownership phase** (First week, First month, First year, 1-3 years…) |
| Vendor / VendorItem | **Dealership** / **Dealer listing** |
| catalog number | **stock #** |
| Applications / ResourceApplication | **Use cases** |
| Synapse / NF Research Tools Database / syn26338068 | **the vehicle catalog** (no Synapse references) |
| "add my mouse" / mouse model / cell line / antibody | "add my car" / the three sample vehicles below |

## The three worked-example vehicles (from `NF.data.examples`, keys unchanged)

- `NF.data.examples.animalModel` → **2024 Honda Accord Touring 2.0T** (category: Sedan) — 2 trims, several owner reviews, designed by Hiroshi Tanaka (Honda R&D Design), reviewed in Car and Driver, brand Honda, listed at Paragon Honda.
- `NF.data.examples.cellLine` → an **SUV**.
- `NF.data.examples.antibody` → a **Sports Car**.

Loaders that reference these keys keep working — they now load cars. "Load worked example" should
say something like "Load sample vehicle".

## Vocab (already car values via `NF.vocab.*` — keys unchanged, just relabel the field)

- `resourceType` = vehicle **category** · `animalState` = **condition** (New / Certified pre-owned / Used…)
- `mutationType` = trim **options** · `alleleType` = **drivetrain** · `affectedGeneSymbol` = **engine**
- `observationType` = review **aspect** · `observationPhase` = **ownership phase** · `applications` = **use cases**
- `clonality` = **transmission** (Manual/Automatic/Dual-clutch) · `hostOrganism` = **country of origin**
- `reactiveSpecies` = **colors** · `species` = **region** · `conjugate` = **paint finish** · `softwareType` = **EV powertrain type**
- `cellLineCategory` = **SUV sub-class**

## What to change in each demo file

- `<title>` and all visible headings, section labels, intro paragraphs, button text, placeholders,
  frame titles, toasts, empty-state text, annotations.
- The Track label stays ("Track A/B · …") but "single-tool"/"multi-tool" → "single-vehicle"/"multi-vehicle".
- Donor **sex** control that hardcodes `['Male','Female','Unknown']` → **market** `['Domestic','Export','Both']`.
- Count-column headers like `# Mut / # Obs / # Vend` (b1) → `# Trims / # Reviews / # Listings`.
- Any "1:N" / "shared entity" explanatory copy: keep the concept, use car nouns.

## What to KEEP (do not touch)

- All internal variable/state keys: `resource`, `resourceType`, `details`, `donor`, `mutations`,
  `development`, `observations`, `vendorItems`, `applications`, `.gene`, `.mutationType`, etc.
- Every `NF.*` call: `NF.blankState`, `NF.graph`, `NF.rowsPreview`, `NF.showRows`, `NF.detailTable`,
  `NF.schema`, `NF.CHILD_SCHEMA`, `NF.GRID_DETAILS`, `NF.linker`, `NF.chips`, `NF.detailControl`,
  `NF.field`, `NF.select`, `NF.vocab.*`, `NF.data.examples.*`, `NF.data.investigators|funders|vendors|publications`,
  `NF.top(...)`, `NF.feedback(...)`, `NF.taskBrief(...)`, `NF.submitRankings`.
- `NF.detailTable(type)` already returns the car Specs table name; `NF.schema[type]` already returns
  car spec fields; `NF.graph`/`NF.rowsPreview` already print car table/field names. Use them as-is.
- The concept code letters (A1…B5), the star-rating footer, and the ranking-submission flow.

After editing, the file must still fully initialize (the feedback footer appears) with no console errors.
