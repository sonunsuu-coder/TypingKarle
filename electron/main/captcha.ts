// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron11 from "electron";
import * as import_electron_log11 from "electron-log";
var CHALLENGE_URL = "https://www.typingwale.com/turnstile-challenge";
var TOKEN_SCHEME_PREFIX = "typingwale-captcha://";
var TIMEOUT_MS = 3e4;
var SHOW_DELAY_MS = 1500;
function getCaptchaToken() {
  return new Promise((resolve3) => {
    let settled = false;
    let win = new import_electron11.BrowserWindow({
      width: 420,
      height: 480,
      show: false,
      resizable: false,
      minimizable: false,
      title: "Verifying\u2026",
      webPreferences: {
        // Isolated, non-persistent session — keeps this window's cookies/CSP
        // headers separate from the main app window entirely.
        partition: "captcha-challenge",
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true
      }
    });
    const settle = (value) => {
      if (settled) return;
      settled = true;
      resolve3(value);
      if (win && !win.isDestroyed()) win.destroy();
      win = null;
    };
    const intercept = (event, url) => {
      if (!url.startsWith(TOKEN_SCHEME_PREFIX)) return;
      event.preventDefault();
      try {
        const parsed = new URL(url);
        settle(parsed.searchParams.get("token"));
      } catch (e) {
        import_electron_log11.default.error("captcha: failed to parse token URL:", e);
        settle(null);
      }
    };
    win.webContents.on("will-navigate", intercept);
    win.webContents.on("will-redirect", intercept);
    win.webContents.on("did-fail-load", (_event, errorCode, errorDescription) => {
      import_electron_log11.default.error("captcha: challenge page failed to load:", errorCode, errorDescription);
      settle(null);
    });
    win.once("ready-to-show", () => {
      setTimeout(() => {
        if (!settled && win && !win.isDestroyed()) {
          win.show();
          win.focus();
          win.moveTop();
        }
      }, SHOW_DELAY_MS);
    });
    win.on("closed", () => settle(null));
    setTimeout(() => settle(null), TIMEOUT_MS);
    win.loadURL(CHALLENGE_URL);
  });
}


export { getCaptchaToken };
