# LifeWorks acceptance email — previews

Visual previews of the **LifeWorks acceptance email** that goes to an applicant when a
PSA moves them to **Accepted** in the intake admin dashboard. One unified layout, driven
by a per-location data table, rendered for all five class locations.

**View the previews:** open `index.html`, or the published GitHub Pages site for this repo.

## What's here

| File | What it is |
|------|------------|
| `index.html` | Review gallery — all five emails, each in an email-client frame (From / Reply-To / To / Subject), with an assumptions banner. |
| `first-baptist-orlando.html`, `reeves-center-winter-park.html`, `holy-cross-episcopal.html`, `mosaic-church.html`, `washington-shores-church-of-christ.html` | The individual rendered emails (the gallery embeds these). |
| `jpf-brandmark-white.svg` | Jobs Partnership brandmark, recolored white for the blue header + dark footer. |
| `generate.mjs` | Generator that defines the layout + per-location data table and writes the HTML. Run `node generate.mjs` to re-render. |

## For reviewers — open questions on the gallery banner

- **Semester** is set to **Fall 2026** (confirmed).
- **First Baptist address** shows the letter's *3125 Bruton Blvd ("First Embrace")* — pending team confirmation vs. *3000 S. John Young Pkwy*.
- Copy unifies the two original letter styles into one consistent voice.
- Logo is shown as SVG here; the production email will use a hosted PNG.

These are mockups for sign-off — not the production email code.
