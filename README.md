# Bibliothecae — READINGS.II

Consolidated release — 26 December 2026.

**Site:** https://e-designxoxo.github.io/READINGS.II/

## Deployment

This is a static website. In repository Settings → Pages, publish from the branch
`main`, folder `/(root)` (or keep the already working Pages configuration if it
publishes the same static root). No Bun, npm, Vite, external framework or build
step is required for this version.

Extract the release ZIP, open its contents and upload the individual files and
the `assets` folder into the repository root. Do not upload the ZIP itself or
nest the whole release in a new directory. Replace the existing files with
matching paths. Keep unrelated legacy files and existing deployment settings.

## Active files

- `index.html`: entrance, homepage, navigation, library, fiches, cover editor, notebook and debates.
- `hero.css`, `hero.js`: cinematic entrance, click-driven transition, reduced-motion support and replay.
- `dashboard.css`, `dashboard.js`: appearance and application logic.
- `data.js`: reading collection (47 works, including Political Theory & Ideologies, 12 debate questions, associated sources).
- `assets/`: illustrations, engraving textures, paper texture, local fonts and their licenses.
- `.nojekyll`: serves static files unchanged.
- `sw.js`: retires a previous service worker for this application; no new offline worker is registered.

## Personal data

Reading progress, names, notes, saved items and focus sessions are stored in the
browser. Personal cover images use IndexedDB where supported and a local storage
fallback. Use Notebook → Export research backup before switching devices or
clearing browser storage. Backup import merges records and retains existing
notes and covers. Personal images are not published to GitHub automatically.

If you have already added books manually to data.js or changed domainDefs in
dashboard.js, preserve those changes when updating the catalogue.

## Custom covers and new entries

Open a book in Library, choose Customise cover, edit and save. No repository
edit is needed for individual covers. To add a new book at this release, add an
object with a unique ID to the books array in data.js and add the ID to the
appropriate domainDefs entry in dashboard.js. An in-app new-book form is not
yet implemented.

## Adjusting the entrance

Change DURATION in hero.js to calibrate the transition speed (milliseconds).
Swap the hero image in index.html between assets/histoire2.webp (current) and
assets/histoire.webp (previous). The two original files are included. Version
query strings on the CSS/JS links can be changed when publishing a later update.

Fonts: Cormorant and Manrope, supplied under the included SIL OFL licenses.
