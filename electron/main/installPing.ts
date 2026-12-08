// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron10 from "electron";
import * as import_node_crypto3 from "node:crypto";
import * as import_node_fs10 from "node:fs";
import * as import_node_https from "node:https";
import * as import_node_os5 from "node:os";
import * as import_node_path12 from "node:path";
import * as import_electron_log10 from "electron-log";
import { localDay, pingBody, pingDue, validState } from "./installPingLogic";
var SUPABASE_URL3 = "https://api.typingwale.com";
var SUPABASE_ANON_KEY3 = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtueGl3cnlxaHBlem1ub2Zkbm5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwODYzNDcsImV4cCI6MjA4NDY2MjM0N30.mVcJ1Y-tQoX1FVajci9r6MYi_asNC5o9eit1rmFLs-A";
var STATE_FILE = "install-ping.json";
var FIRST_CHECK_MS = 15e3;
var CHECK_EVERY_MS2 = 60 * 6e4;
function statePath() {
  return (0, import_node_path12.join)(import_electron10.app.getPath("userData"), STATE_FILE);
}
function loadState() {
  try {
    if ((0, import_node_fs10.existsSync)(statePath())) {
      const s = validState(JSON.parse((0, import_node_fs10.readFileSync)(statePath(), "utf8")));
      if (s) return s;
    }
  } catch {
  }
  const fresh = { installId: (0, import_node_crypto3.randomUUID)() };
  saveState(fresh);
  return fresh;
}
function saveState(s) {
  try {
    (0, import_node_fs10.writeFileSync)(statePath(), JSON.stringify(s));
  } catch (e) {
    import_electron_log10.default.info("[ping] state not saved:", e);
  }
}
function post(url, body) {
  const headers = {
    apikey: SUPABASE_ANON_KEY3,
    Authorization: `Bearer ${SUPABASE_ANON_KEY3}`,
    "Content-Type": "application/json",
    "Content-Length": String(Buffer.byteLength(body))
  };
  if (typeof fetch === "function") {
    return fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(1e4) }).then((r) => r.status, () => 0);
  }
  return new Promise((resolve3) => {
    try {
      const req = import_node_https.default.request(url, { method: "POST", headers }, (res) => {
        res.resume();
        res.on("end", () => resolve3(res.statusCode ?? 0));
      });
      req.setTimeout(1e4, () => req.destroy(new Error("timed out")));
      req.on("error", () => resolve3(0));
      req.end(body);
    } catch {
      resolve3(0);
    }
  });
}
var sending = false;
async function checkAndSend() {
  if (sending || !SUPABASE_URL3 || !SUPABASE_ANON_KEY3) return;
  const state = loadState();
  const now2 = /* @__PURE__ */ new Date();
  if (!pingDue(state, now2)) return;
  sending = true;
  try {
    const body = pingBody(state, import_electron10.app.getVersion(), import_electron10.app.getPath("exe"), "consumer", (0, import_node_os5.release)(), (0, import_node_os5.arch)());
    const status = await post(`${SUPABASE_URL3}/rest/v1/rpc/record_app_ping`, JSON.stringify(body));
    if (status >= 200 && status < 300) {
      saveState({ ...state, lastSentDay: localDay(now2) });
      import_electron_log10.default.info(`[ping] sent for ${localDay(now2)}`);
    } else {
      import_electron_log10.default.info(`[ping] not sent (HTTP ${status}); trying again at the next check`);
    }
  } finally {
    sending = false;
  }
}
function setupInstallPing() {
  if (!import_electron10.app.isPackaged) return;
  setTimeout(() => {
    void checkAndSend();
  }, FIRST_CHECK_MS);
  setInterval(() => {
    void checkAndSend();
  }, CHECK_EVERY_MS2);
}


export { setupInstallPing };
