# Data-entry design dogfood — two flavors

The main page has a **flavor toggle** (🚗 Vehicles ⟷ 🧬 NF Tools). Both flavors are the same ten
data-entry designs over a normalized graph; only the domain differs:

- **Vehicles** (default) — a synthetic car catalog. Demos: `a1.html … b5.html`, dataset `data.cars.js`.
- **NF Tools** — the NF Research Tools database. Demos: `nf-a1.html … nf-b5.html`, dataset `data.js`.

One `shared.js` drives both: a page loads exactly one dataset (`data.cars.js` → car labels/schema
from the dataset; `data.js` → NF built-in fallbacks). The hub toggle (persisted in `localStorage`)
swaps all hub copy and routes the concept cards to the matching demo set.

---

Ten working, data-seeded demos of different ways to enter (or edit) a **vehicle** into a catalog.
A catalog stores each car as a **graph of ~15 rows across ~8 normalized tables** (Vehicle, Specs,
Factory, Trim, Design credits, Owner reviews, Dealer listings); these demos each try a different
UX for taming that. The point is to test all ten and vote on which feels best to hand-enter with.

**▶ Live site:** https://nf-osi.github.io/nf-tools-data-entry-demos/
**📊 Current results:** [results.md](results.md) (auto-updated as votes come in)

## The car data model

Entering one vehicle touches a normalized graph — the shape the designs were built for:

- **Vehicle** (hub) — model name, category, VIN, aka, description
- **Specs** (1:1, conditional on category) — a Sedan ≠ an EV ≠ a Pickup
- **Factory** (shared, reused) — assembly region / market / model year
- **Trim → Trim details** (1:N) — package, options, drivetrain, engine code
- **Design credit → Designer / Review / Brand** (shared entities to link, not duplicate)
- **Owner review** (1:N) — comment, aspect, ownership phase, reliability
- **Dealer listing → Dealership** (1:N) — stock #, listing URL
- **Use cases** (list)

Nine categories: Sedan, SUV, Sports Car, Pickup Truck, Minivan, Electric Vehicle, Convertible,
Hybrid, Off-Roader. The worked example used across demos is the **2024 Honda Accord Touring 2.0T**.

## The ten concepts

**Track A — single vehicle**
- **A1 Guided Wizard** · one step per screen, category-first, live record-graph
- **A2 Smart Long-Form** · one page, conditional spec sections, inline repeaters
- **A3 AI Draft & Approve** · paste a window sticker / listing, AI drafts rows, you approve
- **A4 Node-Graph Canvas** · drag & wire the relational graph directly
- **A5 Record Inspector** · expandable cards for correcting an existing vehicle

**Track B — many vehicles / bulk**
- **B1 Denormalized Grid** · joined spreadsheet with child sub-grids
- **B2 Import & Column Mapping** · upload CSV → map → resolve entities → diff
- **B3 Batch Wizard + Shared Defaults** · set brand/plant once, rip through a queue
- **B4 Split-View Master-Detail** · list left, editable record right
- **B5 AI Batch Extraction & Triage** · AI proposes many vehicles, admin triages

## How to dogfood it

1. Open the [live site](https://nf-osi.github.io/nf-tools-data-entry-demos/).
2. Pick **one** vehicle from the **“Vehicle to enter”** button (a Sedan, an SUV, or a Sports Car).
   It opens a window with free-text source material — a listing / spec blurb.
3. Enter that vehicle **by hand** in each method (don't use the "peek" shortcut — the point is to feel the effort).
   Use **“see the rows this writes”** to check yourself against the target row count.
4. Give each method a ★ rating at the bottom, then click **“Submit rankings”** → it opens a pre-filled
   GitHub issue; click **Submit new issue** to record your vote.

Ratings are stored in your browser until you submit. Submissions are plain GitHub issues labeled
`ranking`; a GitHub Action tallies them into [`results.md`](results.md) automatically.

## Repo layout

```
index.html            hub / landing page
a1.html … b5.html     the ten demos
styles.css            shared design system
shared.js             shared runtime (DOM helpers, entity linker, record graph,
                      "vehicle to enter" window, ranking submission) — car-native
data.cars.js          the car data model + sample vehicles, vocab, and pools
CARS_GLOSSARY.md      term glossary used when the demos were written
scripts/tally.mjs     aggregates ranking issues → results.md
.github/workflows/    tally.yml regenerates results.md on each ranking issue
```

## Notes

- **Front-end only.** Nothing is saved to a real catalog; “Save” buttons are simulated. The only
  outbound action is opening a pre-filled GitHub issue when you submit rankings.
- **Data is synthetic.** `data.cars.js` is a hand-built car dataset (categories, specs, trims,
  owner reviews, factories, brands, designers, dealerships) shaped to exercise the same
  entry challenges a real normalized catalog would: conditional specs, 1:N children, shared-entity reuse.
- **Tally locally** anytime with `node scripts/tally.mjs` (requires an authenticated `gh` CLI).
