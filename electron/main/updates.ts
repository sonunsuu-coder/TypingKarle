// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron7 from "electron";
import * as import_node_fs7 from "node:fs";
import * as import_node_path9 from "node:path";
import * as import_electron_log7 from "electron-log";
import * as import_electron_updater from "electron-updater";
import { CHECK_EVERY_MS, CHECK_JITTER_MS, MIN_GAP_BETWEEN_CHECKS_MS, autoInstallAllowed, classifyUpdateError, dueForCheck, installLooksBlocked, isDevOnlyUpdateError, isNewerVersion, jitteredDelay, noteInstallAttempt, recordAfterLaunch, shortErrorMessage, storeVersionOnOffer } from "./updateLogic";
import { store } from "./index";
import { IPC_CHANNELS } from "./../shared/constants";
import { recordDiagnostic } from "./diagnostics";
var SUPABASE_URL2 = "https://api.typingwale.com";
var SUPABASE_ANON_KEY2 = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtueGl3cnlxaHBlem1ub2Zkbm5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwODYzNDcsImV4cCI6MjA4NDY2MjM0N30.mVcJ1Y-tQoX1FVajci9r6MYi_asNC5o9eit1rmFLs-A";
var ATTEMPTS_FILE = "update-attempts.json";
async function getJson(url, headers) {
  if (typeof fetch === "function") {
    const res = await fetch(url, { headers });
    return { ok: res.ok, status: res.status, json: () => res.json() };
  }
  const https4 = await import("node:https");
  return new Promise((resolve3, reject) => {
    const req = https4.get(url, { headers, timeout: 15e3 }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const text2 = Buffer.concat(chunks).toString("utf8");
        const status = res.statusCode ?? 0;
        resolve3({ ok: status >= 200 && status < 300, status, json: async () => JSON.parse(text2) });
      });
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}
function attemptsPath() {
  return (0, import_node_path9.join)(import_electron7.app.getPath("userData"), ATTEMPTS_FILE);
}
function readAttempts() {
  try {
    if (!(0, import_node_fs7.existsSync)(attemptsPath())) return null;
    const r = JSON.parse((0, import_node_fs7.readFileSync)(attemptsPath(), "utf8"));
    if (r && typeof r.version === "string" && typeof r.attempts === "number" && typeof r.lastAttemptAt === "number") return r;
  } catch (e) {
    import_electron_log7.default.info("update-attempts.json unreadable, ignoring:", e);
  }
  return null;
}
function writeAttempts(record) {
  try {
    if (record) (0, import_node_fs7.writeFileSync)(attemptsPath(), JSON.stringify(record));
    else if ((0, import_node_fs7.existsSync)(attemptsPath())) (0, import_node_fs7.unlinkSync)(attemptsPath());
  } catch (e) {
    import_electron_log7.default.info("update-attempts.json not written:", e);
  }
}
function setupUpdates(getWindow) {
  const isStore = import_electron7.app.getPath("exe").toLowerCase().includes("windowsapps");
  const current = import_electron7.app.getVersion();
  let attempts = recordAfterLaunch(readAttempts(), current);
  if (attempts) import_electron_log7.default.info(`A previous install of ${attempts.version} (${attempts.how}, ${attempts.attempts}x) did not land; this launch is still ${current}`);
  writeAttempts(attempts);
  let state = { current, status: "idle", store: isStore, autoInstallAllowed: true, installBlocked: false };
  const set = (patch) => {
    state = { ...state, ...patch };
    const w = getWindow();
    if (w && !w.isDestroyed()) w.webContents.send(IPC_CHANNELS.UPDATE_STATE, state);
  };
  const installFlagsFor = (version) => {
    if (!version) return { autoInstallAllowed: true, installBlocked: false };
    return {
      autoInstallAllowed: autoInstallAllowed(attempts, version, Date.now()),
      installBlocked: installLooksBlocked(attempts, version)
    };
  };
  async function checkPolicy() {
    var _a;
    if (!SUPABASE_URL2 || !SUPABASE_ANON_KEY2) return;
    const headers = { apikey: SUPABASE_ANON_KEY2, Authorization: `Bearer ${SUPABASE_ANON_KEY2}` };
    const base = `${SUPABASE_URL2}/rest/v1/app_release_policy?channel=eq.desktop&select=`;
    try {
      let res = await getJson(`${base}min_version,message,store_version`, headers);
      if (!res.ok && res.status === 400) res = await getJson(`${base}min_version,message`, headers);
      if (!res.ok) return;
      const rows6 = await res.json();
      const row = rows6[0];
      const min = (_a = row == null ? void 0 : row.min_version) == null ? void 0 : _a.trim();
      const required = min && isNewerVersion(min, current) ? { minVersion: min, message: (row == null ? void 0 : row.message) ?? null } : void 0;
      if (JSON.stringify(required) !== JSON.stringify(state.required)) {
        if (required) import_electron_log7.default.info(`Update required: ${current} is below the minimum ${min}`);
        set({ required });
      }
      if (isStore) {
        const offered = storeVersionOnOffer(row == null ? void 0 : row.store_version, current);
        if (offered) {
          if (state.version !== offered) import_electron_log7.default.info(`Store has ${offered} (this is ${current})`);
          set({ status: "store", version: offered, lastCheckedAt: Date.now(), lastError: void 0 });
        } else {
          set({ status: "none", version: void 0, lastCheckedAt: Date.now(), lastError: void 0 });
        }
      }
    } catch (e) {
      import_electron_log7.default.info("Release policy check failed (will retry):", e);
      if (isStore) set({ status: state.status === "store" ? "store" : "none", lastCheckedAt: Date.now(), lastError: shortErrorMessage(e) });
    }
  }
  let busy = false;
  async function checkUpdater() {
    var _a;
    if (busy || state.status === "downloading" || state.status === "downloaded") return;
    busy = true;
    if (state.status !== "available") set({ status: "checking" });
    try {
      const result = await import_electron_updater.autoUpdater.checkForUpdates();
      (_a = result == null ? void 0 : result.downloadPromise) == null ? void 0 : _a.catch(() => {
      });
    } catch (e) {
      import_electron_log7.default.info("Update check failed (will retry):", shortErrorMessage(e));
    } finally {
      busy = false;
      if (state.status === "checking") set({ status: "none", lastCheckedAt: Date.now() });
    }
  }
  if (!isStore) {
    import_electron_updater.autoUpdater.logger = import_electron_log7.default;
    import_electron_updater.autoUpdater.autoDownload = true;
    import_electron_updater.autoUpdater.autoInstallOnAppQuit = true;
    const devFeed = process.env.TW_UPDATE_FEED_URL;
    if (devFeed && !import_electron7.app.isPackaged) {
      const cfg = (0, import_node_path9.join)(import_electron7.app.getPath("userData"), "dev-app-update.yml");
      (0, import_node_fs7.writeFileSync)(cfg, `provider: generic
url: ${devFeed}
updaterCacheDirName: typingwale-updater-dev
`);
      import_electron_log7.default.info(`[dev] update feed overridden: ${devFeed}`);
      import_electron_updater.autoUpdater.forceDevUpdateConfig = true;
      import_electron_updater.autoUpdater.updateConfigPath = cfg;
    }
    import_electron_updater.autoUpdater.on("update-available", (info) => {
      import_electron_log7.default.info("Update available:", info.version);
      set({ status: "available", version: info.version, error: void 0, lastError: void 0, lastCheckedAt: Date.now(), ...installFlagsFor(info.version) });
    });
    import_electron_updater.autoUpdater.on("update-not-available", () => {
      set({ status: "none", version: void 0, error: void 0, lastError: void 0, lastCheckedAt: Date.now() });
    });
    import_electron_updater.autoUpdater.on("download-progress", (progress) => {
      set({ status: "downloading", percent: Math.round(progress.percent) });
    });
    import_electron_updater.autoUpdater.on("update-downloaded", (info) => {
      const flags = installFlagsFor(info.version);
      import_electron_log7.default.info(`Update downloaded: ${info.version}${flags.installBlocked ? " (an earlier automatic install did not land; waiting for a person)" : ""}`);
      import_electron_updater.autoUpdater.autoInstallOnAppQuit = !flags.installBlocked;
      set({ status: "downloaded", version: info.version, percent: 100, ...flags });
    });
    import_electron_updater.autoUpdater.on("error", (err) => {
      const message = shortErrorMessage(err);
      const kind = classifyUpdateError(state.status);
      const devOnly = isDevOnlyUpdateError(message);
      import_electron_log7.default[kind === "download" ? "error" : "info"](`Update ${kind} failed: ${message}`);
      if (import_electron7.app.isPackaged && !devOnly) {
        recordDiagnostic({
          area: "update",
          faultCode: kind === "download" ? "update-download-failed" : "update-check-failed",
          message,
          extra: { from: current, version: state.version ?? "" }
        });
      }
      if (kind === "download") {
        set({ status: "error", error: message, lastCheckedAt: Date.now() });
      } else {
        set({ status: state.status === "checking" || state.status === "idle" ? "none" : state.status, lastError: message, lastCheckedAt: Date.now() });
      }
    });
  }
  const runCheck = async () => {
    await Promise.all([isStore ? Promise.resolve() : checkUpdater(), checkPolicy()]);
    if (!state.lastCheckedAt || Date.now() - state.lastCheckedAt > 1e3) set({ lastCheckedAt: Date.now() });
  };
  const checkIfDue = (gap) => {
    if (dueForCheck(state.lastCheckedAt, Date.now(), gap)) void runCheck();
  };
  setTimeout(() => {
    void runCheck();
  }, 3e3);
  const schedule = () => setTimeout(() => {
    void runCheck();
    schedule();
  }, jitteredDelay(CHECK_EVERY_MS, CHECK_JITTER_MS));
  schedule();
  import_electron7.app.on("browser-window-focus", () => checkIfDue(CHECK_EVERY_MS));
  import_electron7.ipcMain.handle(IPC_CHANNELS.UPDATE_GET_STATE, () => state);
  import_electron7.ipcMain.handle(IPC_CHANNELS.UPDATE_CHECK_NOW, async () => {
    await runCheck();
    return state;
  });
  import_electron7.ipcMain.on(IPC_CHANNELS.UPDATE_ONLINE, () => checkIfDue(MIN_GAP_BETWEEN_CHECKS_MS));
  import_electron7.ipcMain.on(IPC_CHANNELS.UPDATE_INSTALL, (_e, opts) => {
    if (isStore || state.status !== "downloaded" || !state.version) return;
    const auto = (opts == null ? void 0 : opts.auto) === true;
    if (auto && !autoInstallAllowed(attempts, state.version, Date.now())) {
      import_electron_log7.default.info(`Automatic install of ${state.version} skipped: already attempted ${attempts == null ? void 0 : attempts.attempts}x, last ${new Date(attempts.lastAttemptAt).toISOString()}`);
      return;
    }
    attempts = noteInstallAttempt(attempts, state.version, auto ? "auto" : "manual", Date.now());
    writeAttempts(attempts);
    import_electron_log7.default.info(`Installing update ${state.version} (${auto ? "automatic, at launch" : "manual"}, attempt ${attempts.attempts})...`);
    import_electron_updater.autoUpdater.quitAndInstall(true, true);
  });
}


export { setupUpdates };
