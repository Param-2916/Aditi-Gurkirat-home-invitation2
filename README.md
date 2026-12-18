# Aditi & Gurkirat: private invitation

## Run it
Open this `ag-invitation` folder in VS Code (File > Open Folder). Then either:
- install the **Live Server** extension, right-click `index.html`, choose *Open with Live Server*; or
- run `python3 -m http.server 8000` (Windows: `py -m http.server 8000`) and visit http://localhost:8000

## Edit
- Names, events, dates: `config.js` (the opening, introduction and page metadata text is in `index.html`)
- Colours and layout: `styles.css`
- Original monogram: `assets/ag-monogram.png`
- Bronze presentation asset: `assets/ag-monogram-bronze.png`
- Background music: add your own `music.mp3` at `public/music.mp3`. It starts when the invitation is opened and can be paused or resumed with the floating music button.

## Deploy to GitHub Pages
1. Push the contents of this folder to a repository.
2. Settings > Pages > Deploy from a branch > `main` / root.

## WhatsApp preview image (not supplied)
Add `assets/og-preview.jpg` (1200x630), then uncomment the `og:url` / `og:image` tags in `index.html` with your real address.

## Privacy
GitHub Pages sites are public to anyone with the link. `noindex` only asks search engines not to list it.
Fonts load from Google Fonts, with system fallbacks.
