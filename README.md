# NF Research Tools — data-entry design dogfood

Ten working, data-seeded demos of different ways to enter (or edit) a research tool into the
[NF Research Tools Database](https://www.synapse.org/Synapse:syn26338068). The database stores each
tool as a **graph of ~15–20 rows across 8–12 normalized tables**; these demos each try a different
UX for taming that. This repo lets the team test all ten and vote on which they prefer.

**▶ Live site:** https://nf-osi.github.io/nf-tools-data-entry-demos/
**📊 Current results:** [results.md](results.md) (auto-updated as votes come in)

## The ten concepts

**Track A — single tool**
- **A1 Guided Wizard** · one step per screen, type-first, live record-graph
- **A2 Smart Long-Form** · one page, conditional sections, inline repeaters
- **A3 AI Draft & Approve** · paste a source, AI drafts rows, you approve
- **A4 Node-Graph Canvas** · drag & wire the relational graph directly
- **A5 Record Inspector** · expandable cards for correcting an existing tool

**Track B — multi-tool / bulk**
- **B1 Denormalized Grid** · joined spreadsheet with child sub-grids
- **B2 Import & Column Mapping** · upload CSV → map → resolve entities → diff
- **B3 Batch Wizard + Shared Defaults** · set context once, rip through a queue
- **B4 Split-View Master-Detail** · list left, editable record right
- **B5 AI Batch Extraction & Triage** · AI proposes many tools, curator triages

## How to dogfood it

1. Open the [live site](https://nf-osi.github.io/nf-tools-data-entry-demos/).
2. Pick **one** tool from the **“Tool to enter”** button (a mouse model, a cell line, or an antibody).
   It opens a window with free-text source material — a paper excerpt / repository entry / datasheet.
3. Enter that tool **by hand** in each method (don’t use the “peek” shortcut — the point is to feel the effort).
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
                      "tool to enter" window, ranking submission)
data.js               sample data pulled live from Synapse syn26338068 (read-only seed)
scripts/tally.mjs     aggregates ranking issues → results.md
.github/workflows/    tally.yml regenerates results.md on each ranking issue
```

## Notes

- **Front-end only.** Nothing writes back to Synapse; “Save” buttons are simulated. The only
  outbound action is opening a pre-filled GitHub issue when you submit rankings.
- **Data.** `data.js` is a static snapshot of real records and controlled vocabularies pulled from
  the public NF Research Tools Database. Regenerate it if the catalog changes.
- **Tally locally** anytime with `node scripts/tally.mjs` (requires an authenticated `gh` CLI).
