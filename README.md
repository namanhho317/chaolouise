# Chào Louise! — v2.0
Your little Vietnamese voice. Made by An, Oliver and Edward ♡

A static mobile-first phrasebook with the approved blue-outline blob, handwritten wordmark, mint accents and subtle paper texture. No framework, Figma, API key, npm or external font dependency.

## 1. Run locally (Mac)
Extract the ZIP. If you already added audio files to v1, copy your MP3s from the old `assets/audio/` folder to the new one. Back up the previous folder first. Open Terminal, type `cd ` (including the space), drag the new `chao-louise` folder into Terminal, then press Return.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://localhost:8080 in Safari or Edge. Stop the server with Ctrl+C. Python 3 is required for this command. If port 8080 is busy, use 8081 instead (and open that port). To preserve existing favourites use the same browser and exact same origin (scheme, hostname and port) as before. If the old design is cached, reload online; the v2 service worker uses a new cache version. If needed, unregister the old service worker in DevTools > Application > Service Workers, then reload. Avoid clearing all browser storage if you want to keep favourites.

For a mobile viewport in Edge on Mac: Cmd+Option+I, then Cmd+Shift+M. To preview on a real phone on the same Wi-Fi, stop the server and run `python3 -m http.server 8080 --bind 0.0.0.0`. Open `http://<Mac-LAN-IP>:8080` on the phone. Use trusted Wi-Fi and allow the connection in the firewall if necessary. This LAN HTTP preview is not a secure context for the service worker; use HTTPS Pages for PWA testing.

## 2. Record the phrases
`design/recording-script.csv` contains all 34 unchanged phrases and filenames. Record each Vietnamese sentence in a quiet room, speak naturally, trim silence and export to MP3 (mono, 64–96 kbps). Place MP3s under `assets/audio/` with exactly the names in the CSV. Do not just rename an M4A file to MP3; convert/export it. Start with the 3 Quick Talk files:
- quick-not-vietnamese.mp3
- quick-english.mp3
- quick-help.mp3

Tap a phrase to play or replay. The translation appears even if audio is missing. Favourites are saved on the current browser and origin, not synced across devices. Recordings are not included, and are not cached offline by this version. Get consent before publishing voices or personal content.

## 3. Publish using GitHub Pages
Create a public GitHub repository called `chao-louise` (or use your existing repo). Upload the **contents** of this folder, not the outer folder itself, to `main` so `index.html` is at the root. Keep `.nojekyll` (hidden on macOS). If updating, preserve the existing `assets/audio/*.mp3` files and replace the code, manifest, worker and art with the new versions. You can omit `design/` from the published repository. Commit changes. In repository Settings > Pages, under Build and deployment choose Deploy from a branch, `main`, `/(root)`, Save. Once the deployment completes, open the published URL shown on that page, normally `https://YOUR-USERNAME.github.io/chao-louise/`. Ensure HTTPS is enabled. If the old look appears, reload online and check that the v2 commit deployed successfully.

Public Pages means source and recordings can be accessed by anyone. Avoid private information. No account is required to use the site. On iPhone, open the published URL in Safari, use Share > Add to Home Screen; on Android Chrome use the menu's Add to Home screen/install option if available.

## 4. Files and editing
- `index.html`: shell, navigation, title, dedication.
- `style.css`: palette, spacing, typography, textures and responsive layouts.
- `app.js`: navigation, phrase rendering, audio and favourites. Storage key unchanged from v1.
- `phrases.js`: English/Vietnamese phrase library; IDs and audio paths unchanged.
- `assets/art/`: PNG originals extracted from approved raster mockup, WebP optimisations, icons. The source art is raster and limited in resolution. Wordmark is artwork; category titles use a system italic serif and labels system mono; body uses system sans. Homepage categories are text-only (earlier requirement), even though the approved moodboard has small category icons.
- `assets/audio/`: add recordings here.
- `manifest.webmanifest`, `sw.js`: install metadata and interface caching. Change the cache version in sw.js when releasing major updates.
- `design/recording-script.csv`: all 34 phrase IDs, translations and recording filenames.
- `design/approved-reference.png`: visual reference (not the functioning site).

## 5. Verification and remaining checks
JavaScript syntax checks passed. Isolated Chromium rendering with inline local resources passed: three Quick Talk rows, three text-only categories, category navigation and counts (11/10/10), images, favourites add/remove in memory, missing recording fallback, and no horizontal overflow at 320, 375, 390, 430 and 768px widths. No page errors observed. Direct localhost and normal URL navigation were blocked by the test environment; persistent storage across reload, real MP3 playback, actual service worker caching/install and iOS/Android testing are still required. Offline interface caching is implemented but not end-to-end verified; offline audio is not implemented. Before gifting: test three recordings, favourite persistence after reload, each category, phone speaker output, home-screen launch and final published URL.
