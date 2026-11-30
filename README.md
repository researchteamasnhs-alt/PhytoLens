# PhytoLens 🌿

A public educational frontend for a research-based preliminary plant screening system developed at Agusan del Sur National High School.

## Features
- Animated introduction and responsive botanical interface
- 100 draft plant reference entries, with scientific names, categories and descriptions
- Search, category filtering and plant information dialogs
- Browser-based camera preview, image capture and upload
- Local capture history (up to 15 images; subject to browser storage limits)

## Run locally
Serve this repository with a static web server, e.g. `python -m http.server 8000`, and visit http://localhost:8000.

## GitHub Pages
In repository Settings → Pages, choose Deploy from a branch, main, and / (root). The expected website URL is https://researchteamasnhs-alt.github.io/PhytoLens/ once published.

## Files
- `index.html` — interface and styles
- `plants.js` — draft botanical catalog
- `app.js` — animation, navigation, search, camera and history

## Research limitations
This is a frontend prototype, not a validated AI classifier. Species prediction and anomaly detection are not integrated; no artificial predictions are displayed. The catalog is educational and needs individual botanical verification. Do not use it to decide whether a plant is safe to consume or for medical treatment. Camera access needs HTTPS or localhost and user permission. Captures are stored locally, not uploaded by this application.

Reference resources: [PITAHC](https://pitahc.gov.ph/herbs-directory/) and [Plants of the World Online](https://powo.science.kew.org/).
