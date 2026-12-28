# Bibliothecae — READINGS.II — Atlas & Study Register — Smith Editions

28 December 2026

Site: https://e-designxoxo.github.io/READINGS.II/

## Install

1. Export a research backup from Notebook on your existing website.
2. Extract this archive. Upload its contents, including the assets directory, into the existing repository root. Replace matching filenames; keep unrelated files, any extra covers or assets you added, and existing deployment settings. Do not upload the ZIP itself or a nested parent folder. Keep the existing `.nojekyll` if the upload interface hides it.
3. GitHub Pages serves the existing branch and root; no npm, build command or server required. Commit the upload, wait for Pages deployment and reload the site (hard refresh if needed).

## New release

- 99 readings (59 books, 37 legal instruments or archival texts, 3 research repositories). 94 source records (original 88 plus six verified references), direct book access map, reading plans and IDs retained. Sources and study connections are distinct; 34 curated concepts support French and English search. Bibliographic notices are not free full-text editions; some resources may require subscription, institutional access or purchase. The Utrecht archive is partial. Verify legal status, amendments and dates when necessary.
- Disciplines in the navigation. Four academic families, 15 subjects, gently animated orb, original discipline tiles on Today. Legal doctrine is organised by its actual subject and document type, not a separate discipline; secondary subject links are supported without duplicating readings. Former doctrine/repository profile preferences still work.
- Covers and List presentations in the same Library. Covers are default; the last chosen view is remembered on the device. List rows are grouped by discipline and material, display the existing priority and targeted reading, support clickable completion checkboxes and open the same fiche by title. Both presentations share material, discipline, completion, priority and concept filters. Search title, author, E-ID and keywords; Reset filters leaves the current material and presentation intact. Incremental rendering limits initial load to 24 readings and supports Show more readings.
- Four optional immersive environments: Scriptorium, Clarity, Nocturne and Solitude. Focus settings, timer, notes, saved readings, notebook, debate questions, customised book covers and the optimised scenery retained. Cover customisation is available for books; instruments and repositories have document/index presentations rather than artificial book jackets. The same completion state and notes are shared across Library views.

## Reviewed books and private PDFs

- E98 Jean-Jacques Rousseau, *Du contrat social* (1762): fundamental political philosophy. The supplied 171-page 2001 mozambook edition contains all four books and 48 chapters; it is not an original facsimile. The source links to the public-domain transcription of the 1762 edition and the BnF catalogue.
- E99 Robert Greene, *The 48 Laws of Power* (1998): supplementary critical reading, not academic doctrine or a legal instrument. The supplied 454-page Calibre-converted PDF contains all 48 numbered laws, bibliography and index. Its eISBN matches Penguin's book record; provenance/authorization and exact textual fidelity cannot be certified. The publisher link is a notice, not free full text.
- The archive contains no user PDFs. In a book's fiche, use **Attach / replace PDF** to select a copy you have permission to use; then **Open attached PDF** opens it in your browser’s PDF reader. It is stored locally in IndexedDB and not transmitted or included in the notebook JSON backup. Keep the original file yourself; clearing site data or changing devices/origins removes access to local attachments. The deployed site is recommended; some preview contexts and browsers may block local storage or blob PDF viewing.

## Wealth of Nations editions (E04)

One work, one progress record, three selectable editions. Cannan I and II retain their original scholarly PDF sources. The default complete edition now opens the user's private attached PDF, not an external reading platform. The supplied ElecBook Classics 1998 PDF has 1,282 pages, linked contents, all five books and the conclusion; its copyright page limits use to individuals. It is not included in the repository or release. Attach it in the Complete edition if it is not already on this device. If the identical supplied PDF is stored under Cannan I, Cannan II or the previous personal copy, the app verifies its SHA-256 digest and copies it into the Complete slot automatically, without deleting the original. Other files are never moved or relabelled. The chosen edition persists on this device; source buttons follow the current edition. Private attachments always remain in IndexedDB.

No third-party PDF files are bundled. Access them with the source buttons; you may attach your own authorized downloaded copy to each edition independently. Choose Personal / previous copy to access the original E04 local attachment without losing it. The PDF blobs remain in device storage and are not in the Notebook backup. Other books retain their original attachment behavior and storage IDs.

## Storage and backup

Stable reading IDs and existing local storage keys are preserved. Keep using the same GitHub Pages origin; cover images, notes, completion and sessions are stored on your device. Export the backup before updating or moving devices. If you have made manual code or catalogue changes, merge those rather than overwriting them. The downloadable preview is standalone and uses a separate storage origin; do your actual studying on the deployed website.

## Verification

JavaScript syntax, catalogue and source integrity, local static asset references, simulated Atlas selection, both library presentations, filters, progress checkboxes and existing Focus state transitions were checked. No full live browser or deployment test has been performed; verify layout and performance on your devices after upload.


## Final cover & reading polish
Rouge impérial is a new red-and-gold original cover palette. Existing saved covers and reading IDs are unchanged. Only the root index.html, dashboard.js, dashboard.css, atlas.css, data.js and README.md need to be replaced; all other existing files stay in place.
