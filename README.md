# TypingKarle

**Hindi Â· English Â· Marathi typing practice â€” lessons, tests, exam mode and typing games.**

<p>
  <a href="https://sonunsuu-coder.github.io/TypingKarle/"><img alt="Live demo" src="https://img.shields.io/badge/live-demo-2ea44f?style=for-the-badge"></a>
  <a href="https://typingkarle.netlify.app"><img alt="Netlify mirror" src="https://img.shields.io/badge/mirror-netlify-00C7B7?style=for-the-badge"></a>
  <img alt="Electron" src="https://img.shields.io/badge/desktop-Electron-47848F?style=for-the-badge">
  <img alt="React" src="https://img.shields.io/badge/UI-React%20%2B%20Vite-61DAFB?style=for-the-badge">
</p>

> **Live:** https://sonunsuu-coder.github.io/TypingKarle/ Â· **Desktop build** included (`electron/`)

---

## Screenshots

| Dashboard | Typing Games |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Games](docs/screenshots/games-menu.png) |

| Hindi game with Remington GAIL | Exam Mode |
|---|---|
| ![Hindi game](docs/screenshots/games-hindi.png) | ![Exam mode](docs/screenshots/exam-mode.png) |

## Features

- **Lessons** â€” English (QWERTY), Hindi and Marathi with Remington GAIL / Remington CBI / InScript / Kruti Dev layouts.
- **Test Mode** â€” timed passages, live WPM, accuracy, error count, submit and result sheet.
- **Exam Mode** â€” CPCT-style exam flow with passage picker, timer, stats bar and submit.
- **Special Practice** â€” 29 English + 17 Hindi + 16 numeric exercises (row drills â†’ paragraphs).
- **Typing Games** â€” Word Rain, 60s Sprint and Key Blaster, playable in **English or Hindi** with real keyboard layouts:
  - Remington GAIL, InScript and Kruti Dev 010 key maps (`src/public/games/layouts.js`)
  - live Devanagari buffer, backspace, auto-match, pre-base `à¤¿` normalisation
- **Feedback dialog** with support contact + screenshot attachment.
- **Web + Desktop** from one codebase â€” the same renderer runs in the browser (via a small `electronAPI` shim) and inside Electron.

## Quick start

**Web (static)**

```powershell
npm install
npm run build          # dist/ -> upload anywhere (Netlify, GitHub Pages, nginx)
npm run dev:renderer   # local dev server
```

**Desktop (Electron)**

```powershell
npm install
npm run build          # renderer + electron bundle
npm start              # or: electron .
```

Build output:

| Path | What |
|---|---|
| `dist/` | renderer (Vite) |
| `dist-electron/main.js`, `preload.js` | Electron main + preload (esbuild) |
| `docs/` | deployed web build (GitHub Pages source) |

> On Windows, if `ELECTRON_RUN_AS_NODE=1` is set in the environment, Electron runs as plain Node and
> fails with `Cannot find module 'electron'`. Clear it before launching.

## Desktop app (Windows)

Download the installer from the **[latest release](https://github.com/sonunsuu-coder/TypingKarle/releases/latest)**:

**`TypingKarle-Setup-1.9.43.exe`** — per-user install, desktop + start-menu shortcuts, no admin required.

> The build is unsigned, so Windows SmartScreen may warn on first run — choose **More info → Run anyway**.

Build it yourself:

```powershell
npm install
npm run dist            # -> release/TypingKarle-Setup-<version>.exe
npm run dist:portable   # single portable .exe instead (optional)
```

## Project structure

```
electron/
  main/            53 modules â€” window, IPC, licence, updates, exam timing,
                   efficiency engine (Word/Excel scoring), question sets
  preload/         contextBridge API surface
  shared/          IPC channel names + window config
src/
  index.html       renderer entry
  assets/          app modules (React, routes, lessons, passages)
  public/          css/, fonts/, sounds/, games/
scripts/           esbuild bundle script
docs/              built site for GitHub Pages (+ screenshots, recovery notes)
```

## How this codebase was made

The original TypeScript sources were not available â€” only the shipped build. The `electron/` tree was
recovered module-by-module from the esbuild bundle (non-minified, so comments and strings survived),
and the renderer was beautified from the Vite chunks. Details, fidelity matrix and the recovery
scripts: **[docs/RECOVERY.md](docs/RECOVERY.md)**.

## Support

**7033822233** â€” call or WhatsApp (also shown inside the app's Send Feedback dialog).

---

<sub>TypingKarle is an independent practice tool. Exam names are used descriptively; always check the current official notice.</sub>

