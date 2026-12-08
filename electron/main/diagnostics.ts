// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron5 from "electron";
import * as import_electron_log5 from "electron-log";
import * as import_node_os3 from "node:os";
import * as import_node_fs4 from "node:fs";
import * as import_https2 from "https";
import { scrub } from "./efficiency/diagnose";
import { hardwareSummary } from "./performanceMode";
import { heartbeatSummary, pageTick, refreshProcessCount, suspectSummary } from "./heartbeats";
import { text } from "./examTiming";
var SUPABASE_URL = "https://api.typingwale.com";
var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtueGl3cnlxaHBlem1ub2Zkbm5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwODYzNDcsImV4cCI6MjA4NDY2MjM0N30.mVcJ1Y-tQoX1FVajci9r6MYi_asNC5o9eit1rmFLs-A";
var MAX_REPORTS_PER_RUN = 25;
var DEDUPE_WINDOW_MS = 10 * 60 * 1e3;
var NETWORK_DEDUPE_WINDOW_MS = 6 * 60 * 60 * 1e3;
var NETWORK_ERROR = /net::ERR_|ENOTFOUND|ECONNRESET|ECONNREFUSED|ETIMEDOUT|EAI_AGAIN/;
var MAX_EXCERPT_CHARS = 4e3;
var MAX_MESSAGE_CHARS = 500;
var MAX_CODE_CHARS = 64;
var reportsThisRun = 0;
var identity = {
  userId: null,
  accessToken: null
};
var recentlySeen = /* @__PURE__ */ new Map();
var suppressedRepeats = /* @__PURE__ */ new Map();
function setDiagnosticsIdentity(userId, accessToken) {
  identity = { userId: userId ?? null, accessToken: accessToken ?? null };
}
function diagnosticsUserId() {
  return identity.accessToken ? identity.userId : null;
}
function shouldRecord(key, message = "") {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return false;
  if (reportsThisRun >= MAX_REPORTS_PER_RUN) return false;
  const now2 = Date.now();
  const last = recentlySeen.get(key);
  const window2 = NETWORK_ERROR.test(message) ? NETWORK_DEDUPE_WINDOW_MS : DEDUPE_WINDOW_MS;
  if (last !== void 0 && now2 - last < window2) {
    suppressedRepeats.set(key, (suppressedRepeats.get(key) ?? 0) + 1);
    return false;
  }
  recentlySeen.set(key, now2);
  if (recentlySeen.size > 200) {
    for (const [k, t] of recentlySeen) {
      if (now2 - t >= NETWORK_DEDUPE_WINDOW_MS) {
        recentlySeen.delete(k);
        suppressedRepeats.delete(k);
      }
    }
  }
  return true;
}
function recordDiagnostic(input) {
  try {
    const message = scrub(String(input.message ?? "")).slice(0, MAX_MESSAGE_CHARS);
    const faultCode = (input.faultCode ?? "unknown").slice(0, MAX_CODE_CHARS);
    const area = (input.area || "unknown").slice(0, 64);
    const dedupeKey = `${area}|${faultCode}|${message}`;
    if (!shouldRecord(dedupeKey, message)) return;
    reportsThisRun += 1;
    const swallowed = suppressedRepeats.get(dedupeKey) ?? 0;
    suppressedRepeats.delete(dedupeKey);
    const excerpt = scrub(String(input.stack ?? "")).slice(0, MAX_EXCERPT_CHARS);
    const extra = {};
    for (const [k, v] of Object.entries(input.extra ?? {})) {
      let s;
      try {
        s = typeof v === "string" ? v : JSON.stringify(v) ?? String(v);
      } catch {
        s = "<unserialisable>";
      }
      extra[k.slice(0, 40)] = scrub(s).slice(0, 500);
    }
    const body = {
      user_id: identity.accessToken ? identity.userId : null,
      app: "desktop",
      area,
      fault_code: faultCode,
      app_version: safe2(() => import_electron5.app.getVersion()).slice(0, 32),
      meta: {
        message,
        stack: excerpt,
        electron: process.versions.electron ?? "",
        platform: process.platform,
        osRelease: safe2(() => import_node_os3.default.release()),
        arch: process.arch,
        packaged: String(import_electron5.app.isPackaged),
        appMode: "consumer",
        // How this copy was installed, so an update audit can tell the groups apart: a Store copy
        // updates only through the Store, a per-user copy predates the all-users installer.
        install: safe2(() => installKind()),
        // CPU, cores, memory, graphics status and Low-end mode, so a freeze can be matched to the
        // kind of PC it happens on.
        ...safeObj(() => hardwareSummary()),
        // Things outside our code that make a weak PC stall: accessibility mode, how many fonts
        // and processes it has, which of our processes had the CPU. See heartbeats.ts.
        ...safeObj(() => suspectSummary()),
        auto: "true",
        capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
        ...swallowed > 0 ? { repeatsSuppressed: String(swallowed) } : {},
        ...extra
      },
      /*
       * A SHORT scrubbed tail, automatically. The full 200KB stays behind the button.
       *
       * This was null, and the result was that 119 of 123 reports arrived with no log at
       * all — the mechanism protected privacy by being useless. Expecting a candidate
       * mid-test to find and press "Send diagnostics" was never realistic.
       *
       * The distinction the privacy note draws still holds: an 8KB excerpt around the
       * crash is "recording that something went wrong" with enough context to fix it,
       * which is not the same promise as uploading someone's whole log.
       */
      log_tail: readAutoLogTail()
    };
    void postDiagnostic(body);
    import_electron_log5.default.info(`[diagnostics] recorded ${area}/${faultCode}: ${message.slice(0, 120)}`);
  } catch (err) {
    try {
      import_electron_log5.default.warn("[diagnostics] failed to record:", err);
    } catch {
    }
  }
}
var AUTO_LOG_TAIL_BYTES = 8 * 1024;
function readAutoLogTail() {
  var _a, _b;
  try {
    const file = (_b = (_a = import_electron_log5.default.transports.file).getFile) == null ? void 0 : _b.call(_a).path;
    if (!file || !(0, import_node_fs4.existsSync)(file)) return "(no log file)";
    const size = (0, import_node_fs4.statSync)(file).size;
    const start = Math.max(0, size - AUTO_LOG_TAIL_BYTES);
    const length = size - start;
    if (length <= 0) return "(log file is empty)";
    const fd = (0, import_node_fs4.openSync)(file, "r");
    try {
      const buf = Buffer.alloc(length);
      (0, import_node_fs4.readSync)(fd, buf, 0, length, start);
      const text2 = buf.toString("utf8").replace(/^[^\n]*\n/, "");
      return scrub(text2).slice(0, AUTO_LOG_TAIL_BYTES);
    } finally {
      (0, import_node_fs4.closeSync)(fd);
    }
  } catch {
    return "(log tail unavailable)";
  }
}
function postViaHttps(url, headers, payload) {
  return new Promise((resolve3) => {
    try {
      const req = import_https2.default.request(url, { method: "POST", headers }, (res) => {
        let text2 = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          if (text2.length < 300) text2 += chunk;
        });
        res.on("end", () => resolve3({
          ok: (res.statusCode ?? 0) >= 200 && (res.statusCode ?? 0) < 300,
          status: res.statusCode ?? 0,
          text: text2.slice(0, 300)
        }));
      });
      req.setTimeout(8e3, () => req.destroy(new Error("timed out")));
      req.on("error", (err) => resolve3({ ok: false, status: 0, text: err.message }));
      req.end(payload);
    } catch (err) {
      resolve3({ ok: false, status: 0, text: err.message });
    }
  });
}
async function postDiagnostic(body) {
  try {
    const headers = {
      apikey: SUPABASE_ANON_KEY,
      // With no user token this is the anon role, and RLS then permits only a null
      // user_id -- which is what the body already carries in that case.
      Authorization: `Bearer ${identity.accessToken ?? SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    };
    const url = `${SUPABASE_URL}/rest/v1/app_diagnostics`;
    const payload = JSON.stringify(body);
    const res = typeof fetch === "function" ? await fetch(url, {
      method: "POST",
      headers,
      body: payload,
      signal: AbortSignal.timeout(8e3)
    }).then(async (r) => ({ ok: r.ok, status: r.status, text: await safeText(r) })) : await postViaHttps(url, { ...headers, "Content-Length": String(Buffer.byteLength(payload)) }, payload);
    if (!res.ok) import_electron_log5.default.warn(`[diagnostics] upload rejected: ${res.status} ${res.text}`);
  } catch (err) {
    import_electron_log5.default.warn("[diagnostics] upload failed:", err.message);
    await postViaSite(body);
  }
}
async function postViaSite(body) {
  try {
    const base = (process.env.VITE_INSTITUTE_API_BASE ?? "https://www.typingwale.com").replace(/\/$/, "");
    const payload = JSON.stringify(body);
    const headers = { "Content-Type": "application/json" };
    const url = `${base}/api/diagnostics`;
    if (typeof fetch === "function") {
      await fetch(url, { method: "POST", headers, body: payload, signal: AbortSignal.timeout(8e3) });
    } else {
      await postViaHttps(url, { ...headers, "Content-Length": String(Buffer.byteLength(payload)) }, payload);
    }
  } catch (err) {
    import_electron_log5.default.warn("[diagnostics] site fallback failed:", err.message);
  }
}
async function safeText(res) {
  try {
    return (await res.text()).slice(0, 300);
  } catch {
    return "";
  }
}
function safe2(fn) {
  try {
    return fn() || "";
  } catch {
    return "";
  }
}
function registerDiagnostics(getMainWindow) {
  var _a;
  process.on("uncaughtException", (err) => {
    import_electron_log5.default.error("[main] uncaught exception:", err);
    recordDiagnostic({
      area: "main",
      faultCode: "uncaught-exception",
      message: (err == null ? void 0 : err.message) ?? String(err),
      stack: err == null ? void 0 : err.stack
    });
  });
  process.on("unhandledRejection", (reason) => {
    import_electron_log5.default.error("[main] unhandled rejection:", reason);
    const err = reason instanceof Error ? reason : null;
    recordDiagnostic({
      area: "main",
      faultCode: "unhandled-rejection",
      message: (err == null ? void 0 : err.message) ?? String(reason),
      stack: err == null ? void 0 : err.stack
    });
  });
  import_electron5.app.on("child-process-gone", (_e, details) => {
    if (details.type !== "GPU") return;
    import_electron_log5.default.error("[gpu] process gone:", details);
    recordDiagnostic({
      area: "main",
      faultCode: `gpu-process-${details.reason}`,
      message: `graphics process exited: ${details.reason} (exit ${details.exitCode})`
    });
  });
  const watchRenderer = (win) => {
    if (!win || win.isDestroyed()) return;
    win.webContents.on("render-process-gone", (_e, details) => {
      import_electron_log5.default.error("[renderer] process gone:", details);
      recordDiagnostic({
        area: "renderer",
        faultCode: `render-process-${details.reason}`,
        message: `renderer exited: ${details.reason} (exit ${details.exitCode})`
      });
    });
    const screenOf = () => {
      try {
        const hash = new URL(win.webContents.getURL()).hash.replace(/^#/, "").split("?")[0];
        return hash.replace(/[0-9a-f]{8}-[0-9a-f-]{27,}/gi, ":id").slice(0, 120) || "/";
      } catch {
        return "unknown";
      }
    };
    let frozenAt = 0;
    let frozenScreen = "";
    win.webContents.on("unresponsive", () => {
      const beats2 = safeObj(() => heartbeatSummary());
      frozenAt = Date.now();
      frozenScreen = screenOf();
      refreshProcessCount();
      import_electron_log5.default.warn(`[diagnostics] freeze clocks ${JSON.stringify(beats2)}`);
      recordDiagnostic({
        area: "renderer",
        faultCode: "unresponsive",
        message: "window stopped responding",
        extra: {
          screen: frozenScreen,
          uptimeSec: Math.round(process.uptime()),
          freeMemMb: Math.round(import_node_os3.default.freemem() / 1024 ** 2),
          // What the page was doing just before: it cannot answer while frozen, so it reports
          // every few seconds and the last report is attached here.
          ...lastActivity(),
          // Which clock stopped: this process, the page, or the page's worker (heartbeats.ts).
          ...beats2
        }
      });
    });
    win.webContents.on("responsive", () => {
      if (!frozenAt) return;
      const ms = Date.now() - frozenAt;
      frozenAt = 0;
      const beats2 = safeObj(() => heartbeatSummary());
      import_electron_log5.default.warn(`[diagnostics] recovered clocks ${JSON.stringify(beats2)}`);
      recordDiagnostic({
        area: "renderer",
        faultCode: "unresponsive-recovered",
        message: "window responding again",
        // The gaps now cover the whole freeze: a clock whose longest gap is about frozenMs was
        // stopped with the window, one that kept its 1 s rhythm was not.
        extra: { screen: frozenScreen, frozenMs: ms, ...beats2 }
      });
    });
  };
  const t = setTimeout(() => watchRenderer(getMainWindow()), 3e3);
  (_a = t.unref) == null ? void 0 : _a.call(t);
  import_electron5.ipcMain.on("diagnostics:activity", (_e, snap) => {
    if (!snap || typeof snap !== "object") return;
    const o = snap;
    pageTick(typeof o.at === "number" ? o.at : void 0);
    activity = {
      at: Date.now(),
      keys: Number(o.keys) || 0,
      heapMb: Number(o.heapMb) || 0,
      slowMs60s: Number(o.slowMs60s) || 0,
      slowest60s: Number(o.slowest60s) || 0,
      route: typeof o.route === "string" ? o.route.slice(0, 80) : ""
    };
  });
  import_electron5.ipcMain.on("diagnostics:record", (_e, input) => {
    if (!input || typeof input !== "object") return;
    recordDiagnostic({
      area: typeof input.area === "string" ? input.area : "renderer",
      faultCode: typeof input.faultCode === "string" ? input.faultCode : void 0,
      message: typeof input.message === "string" ? input.message : void 0,
      stack: typeof input.stack === "string" ? input.stack : void 0,
      extra: input.extra && typeof input.extra === "object" ? input.extra : void 0
    });
  });
  import_electron5.ipcMain.on("diagnostics:identity", (_e, userId, accessToken) => {
    setDiagnosticsIdentity(
      typeof userId === "string" ? userId : null,
      typeof accessToken === "string" ? accessToken : null
    );
  });
  import_electron_log5.default.info("[diagnostics] automatic reporting registered");
}
function installKind() {
  const exe = import_electron5.app.getPath("exe").toLowerCase().split("\\").join("/");
  if (exe.includes("/windowsapps/")) return "store";
  if (exe.includes("/program files")) return "machine";
  if (exe.includes("/appdata/local/programs/")) return "user";
  return "other";
}
var activity = null;
function lastActivity() {
  if (!activity) return {};
  return {
    activityAgeSec: String(Math.round((Date.now() - activity.at) / 1e3)),
    keysTyped: String(activity.keys),
    jsHeapMb: String(activity.heapMb),
    slowMsLastMin: String(activity.slowMs60s),
    slowestMsLastMin: String(activity.slowest60s),
    activityRoute: activity.route
  };
}
function safeObj(f) {
  try {
    return f();
  } catch {
    return {};
  }
}


export { diagnosticsUserId, installKind, postDiagnostic, recordDiagnostic, registerDiagnostics };
