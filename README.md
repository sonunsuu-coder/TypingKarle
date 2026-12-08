# TypingKarle — reconstructed source (v1.9.43)

Ye project `D:\ALMS\3\TypingWale-source` ke **build artifacts** (compiled app) se reconstruct kiya gaya hai,
phir **TypingKarle** naam aur naye logo ke saath rebrand kiya gaya hai.
Koi original repo, git history, ya sourcemaps available nahi the — isliye jo machine code ke andar tha,
usi ko wapas source shape me laaya gaya hai.

Live: **https://typingkarle.netlify.app**

## Kya kitna "exact" hai

| Layer | Status | Detail |
|---|---|---|
| `electron/**` (main + preload) | **~95% exact** | Bundle non-minified esbuild output tha — comments, string literals aur statements verbatim hain. Sirf TS type annotations gaye (build ke waqt erase hue). |
| Renderer logic (`src/assets/*.js`) | **exact semantics, minified names** | Vite ne minify kiya tha aur sourcemaps nahi hain — original `.tsx` names/types wapas nahi aa sakte. Variable names mangled hain (`e`, `t`, `n`, `s`...). |
| Data (`passages_*`, `courtPassages`, `hand-model.glb`, fonts) | **100% exact** | As-is copy. |
| CSS (`src/assets/*.css`) | exact (beautified) | Same rules, sirf formatting badli. |
| `package.json` / `vite.config.mjs` / `tsconfig.json` | **inferred** | Build output aur imports dekh kar reconstruct kiye. |

## Structure

```
electron/
  main/               53 files — wahi module tree jo bundle ke andar tha
    efficiency/       scoring engine, Word/Excel checkers, question sets
  preload/index.ts
  shared/constants.ts IPC channels, window config
src/
  index.html          entry (dev unlock + games scripts)
  assets/             108 beautified JS chunks + 4 CSS + images
  public/             fonts, sounds, css/, games/  (static, dist me copy hote hain)
scripts/build-electron.mjs
vite.config.mjs
dist/                 rebuilt renderer (Vite output)
dist-electron/        rebuilt main.js + preload.js (esbuild output)
dist.shipped/         reference ke liye original built renderer
```

## Build & run

```powershell
npm install
npm run build      # electron (esbuild) + renderer (vite)
npm start          # ya: electron .
```

Agar `electron` binary download nahi chahiye (already extracted runtime use karna ho):

```powershell
$env:ELECTRON_SKIP_BINARY_DOWNLOAD="1"; npm install
Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue   # warna Electron Node ban jata hai
& "D:\ALMS\3\.electron-41\electron.exe" "D:\ALMS\3\TypingWale-recovered" "--user-data-dir=D:\ALMS\3\.run-data-recovered"
```

> `ELECTRON_RUN_AS_NODE=1` set hone par Electron app ki jagah Node script ki tarah chalta hai aur
> `Cannot find module 'electron'` deta hai — launch se pehle us env var ko hataayein.

## Typing Games

Dashboard ke "More Features" me **Typing Games** card ab live hai (pehle "Coming Soon" tha).
Click karne par full-screen overlay khulta hai jisme teen games hain:

| Game | Kaise khelta hai |
|---|---|
| **Word Rain** | Words upar se girte hain; type karke todna hai. 3 lives, har 6 words par level (speed) badhta hai. |
| **60s Sprint** | 60 second me jitne words ho sake. Live WPM + accuracy, best score yaad rehta hai. |
| **Key Blaster** | Single letters girti hain; sahi key dabao to blast. 3 lives, speed ramps up. |

English / हिंदी toggle dono ke alag word pools deta hai. Best scores `localStorage`
(`tkg-best-rain` / `tkg-best-sprint` / `tkg-best-keys`) me save hote hain.

**Hindi typing (keyboard layouts).** Hindi mode me teen physical layouts ka choice hai —
**Remington GAIL**, **InScript**, **Kruti Dev** — jo `src/public/games/layouts.js` me define hain
(standard exam layouts se liye gaye mapping tables). Aap English keyboard se type karte hain,
game key ko Devanagari me convert karke word se match karta hai. Backspace se ek akshar delete,
Space/Enter se submit. Legacy layouts me `ि` consonant se pehle type hota hai — matching ke waqt
usko normalise kiya jata hai, aur word pool har layout ke liye filter hota hai (jo akshar us layout
me maujood nahi, wo word us layout me nahi aata).

Files:
- `src/public/games/games.js` — games engine + overlay (dependency-free)
- `src/public/games/layouts.js` — Hindi layout key→char tables (edit/expand yahan)
- `src/public/games/games.css` — overlay styling
- `src/index.html` — `<link>` + `<script defer>` includes
- `src/assets/index-*.js` — dashboard card ka `onClick` (More Features section)

Naya game add karna ho: `games.js` me `WORDS` pool extend karein ya `startX()` function jaisa naya
engine likh kar `menu()` ke `card()` list me add kar dein — baaki shell wahi rahega.

## Web deployment (Netlify)

```powershell
cd D:\ALMS\3\TypingWale-recovered
npm run build
# dist/ ko web export folder me sync karein, electron-shim.js inject karke
netlify deploy --prod --dir "D:\ALMS\3\TypingKarle-web" --site c703d718-b08c-4258-bdcb-eb6cda0bebe0
```

Web build me `electron-shim.js` `window.electronAPI` ko no-op banata hai (browser me preload nahi hota).
Jo cheezein browser me kaam nahi karti: licence activation, Word/Excel Efficiency (koffi/COM), auto-update,
deep links, native file dialogs.

## Verification jo is build par ki gayi

- `npm run build` clean pass: `dist-electron/main.js` ~2.3 MB, `preload.js` ~17 KB.
- App startup log original ke barabar: `App ready, version: 1.9.43` → `IPC handlers registered` → `Window shown (maximized)` → `Loaded from dist/index.html`.
- Dashboard, `#/exams`, `#/efficiency` routes render, console me koi error nahi.
- Typing Games: teeno games CDP se play-test kiye (score badha, words clear hue, Hindi pool chala), koi JS error nahi.
- Live Netlify deploy par bhi wahi check pass.

## Recovery method (reproducible)

1. `dist-electron/main.js` ko `// <path>` markers par split kiya (esbuild har module se pehle ye comment chhodta hai) — 422 segments, 61 app modules, byte-lossless verify hua.
2. Duplicate segments (esbuild ke hoisted `require()` preambles) ko module order me merge kiya.
3. `require()` aliases ko ESM `import` me badla; `__toESM(...)`/`__export(...)` barrels ko saaf kiya.
4. Cross-module symbols (687 top-level declarations) ka ownership map bana kar `import`/`export` lines generate ki.
5. `preload.js` par bhi wahi process.
6. Renderer chunks ko `js-beautify` se readable banaya, `fonts/` + `sounds/` ko `public/` me rakha, aur Vite se dobara build karke verify kiya.

Recovery scripts `C:\Users\JS\Documents\deepseek-harness\default-workspace\recover\` me hain
(`analyze.mjs`, `emit.mjs`, `renderer.mjs`, `rebrand.mjs`) — dobara chalane par ye project regenerate ho jata hai.

## Stylesheets

Original build per-route CSS ko Vite ke preload map se lazy load karta tha; rebuild ke baad wo
hashes match nahi karte, isliye exam/practice jaise flow pages bina style ke render ho rahe the.
Ab chaaron shipped stylesheet (`index`, `flow-logo`, `ExcelSimulator`, `PaperRunner`)
`src/public/css/` se globally link hain — class overlap na hone ke barabar hai (7/0/1 selectors).

## Local dev unlock (modes / passages / lessons)

Normal build me features licence ke peeche locked hote hain (`xM()` entitlement hook in
`src/assets/index-*.js`). Is local copy me ek explicit dev override laga hai:

```html
<!-- src/index.html -->
<script>window.__TW_DEV_UNLOCK__ = true;</script>
```

Hook usi flag ko padhta hai aur `canAccessPractice` / `canAccessTest` / `canAccessExam` /
`canAccessParagraph` / `canAccessLesson` plus `unlocked` (isPro) ko kholta hai.
Band karna ho to bas ye ek line delete karke `npm run build` chala dein.

> Public deployment par ise hata dein, warna sabko Pro content free milega.

## Known gaps

- Original `.tsx` / TS types / interfaces recover nahi ho sakte (build me erase ho gaye, sourcemaps nahi the).
- Renderer ke comments aur original file names minification me ud gaye.
- `electron-builder` packaging config original me tha ya nahi, pata nahi chala — installer ke liye alag config likhni padegi.
- App `unlicensed` mode me chalta hai (licence server se status aata hai).
