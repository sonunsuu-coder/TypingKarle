// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron3 from "electron";
import * as import_child_process2 from "child_process";
import * as import_fs from "fs";
import * as import_path from "path";
import * as import_electron_log3 from "electron-log";
import { page } from "./oauthLoopback";
var WINDOW_MS = 6e4;
var Beat = class {
  /** When the last tick arrived, by this process's clock. 0 = never. */
  last = 0;
  /** [when the gap ended, its length], for the last minute. */
  gaps = [];
  /** The longest gap since launch. */
  worst = 0;
  /**
   * `at` is the sender's own clock where there is one (the page and the worker stamp their
   * ticks), so a gap is the sender's gap and not a delay in this process reading its messages.
   * Every process on the PC shares one clock; a stamp that is wildly off is ignored.
   */
  tick(at) {
    const arrived = Date.now();
    const now2 = typeof at === "number" && Math.abs(at - arrived) < 5 * 6e4 ? at : arrived;
    if (now2 <= this.last) return;
    if (this.last) {
      const gap = now2 - this.last;
      this.gaps.push([now2, gap]);
      if (gap > this.worst) this.worst = gap;
      while (this.gaps.length && this.gaps[0][0] < now2 - WINDOW_MS) this.gaps.shift();
    }
    this.last = now2;
  }
  /** The longest gap that ended in the last minute, or the time since the last tick if longer. */
  longest(now2 = Date.now()) {
    let max = this.last ? now2 - this.last : 0;
    for (const [at, gap] of this.gaps) if (at >= now2 - WINDOW_MS && gap > max) max = gap;
    return max;
  }
  /** After the PC wakes from sleep every clock shows one huge gap that is not a freeze. */
  forget() {
    this.last = 0;
    this.gaps = [];
  }
};
var beats = { main: new Beat(), page: new Beat(), worker: new Beat() };
var sec = (ms) => (ms / 1e3).toFixed(1);
function pageTick(at) {
  beats.page.tick(at);
}
function heartbeatSummary() {
  const now2 = Date.now();
  const out = {};
  const add = (label, b) => {
    out[`hb${label}AgeSec`] = b.last ? sec(now2 - b.last) : "none";
    out[`hb${label}Gap60s`] = b.last ? sec(b.longest(now2)) : "none";
  };
  add("Main", beats.main);
  add("Page", beats.page);
  add("Worker", beats.worker);
  out.hbMainWorstSec = sec(beats.main.worst);
  return out;
}
var workerPort = null;
var started = false;
function startHeartbeats() {
  var _a, _b;
  if (started) return;
  started = true;
  const t = setInterval(() => {
    beats.main.tick();
    sampleAppCpu();
  }, 1e3);
  (_a = t.unref) == null ? void 0 : _a.call(t);
  import_electron3.ipcMain.on("diagnostics:heartbeat-port", (e) => {
    try {
      const { port1, port2 } = new import_electron3.MessageChannelMain();
      workerPort == null ? void 0 : workerPort.close();
      workerPort = port1;
      beats.worker.forget();
      port1.on("message", (m) => beats.worker.tick(typeof m.data === "number" ? m.data : void 0));
      port1.start();
      e.sender.postMessage("diagnostics:heartbeat-port", null, [port2]);
    } catch (err) {
      import_electron_log3.default.warn("[heartbeats] could not open the worker port:", err);
    }
  });
  try {
    import_electron3.powerMonitor.on("resume", () => {
      for (const b of Object.values(beats)) b.forget();
    });
  } catch {
  }
  import_electron3.app.on("accessibility-support-changed", (_e, enabled) => {
    import_electron_log3.default.info(`[heartbeats] accessibility support ${enabled ? "ON" : "off"}`);
  });
  void countFonts();
  const p = setTimeout(() => refreshProcessCount(), 45e3);
  (_b = p.unref) == null ? void 0 : _b.call(p);
}
var fontCount = "";
async function countFonts() {
  if (process.platform !== "win32") return;
  const dirs = [
    import_path.default.join(process.env.WINDIR ?? "C:\\Windows", "Fonts"),
    // Fonts installed "for me only" (Windows 10 1809 and later).
    import_path.default.join(process.env.LOCALAPPDATA ?? "", "Microsoft", "Windows", "Fonts")
  ];
  let n = 0;
  for (const dir of dirs) {
    try {
      const names = await import_fs.promises.readdir(dir);
      n += names.filter((f) => /\.(ttf|ttc|otf|fon)$/i.test(f)).length;
    } catch {
    }
  }
  fontCount = String(n);
}
var processCount = "";
var processCountAt = 0;
var processCountBusy = false;
function refreshProcessCount() {
  if (process.platform !== "win32" || processCountBusy) return;
  if (processCountAt && Date.now() - processCountAt < 5 * 6e4) return;
  processCountBusy = true;
  try {
    (0, import_child_process2.execFile)("tasklist", ["/fo", "csv", "/nh"], { windowsHide: true, timeout: 2e4, maxBuffer: 2 * 1024 * 1024 }, (err, stdout) => {
      processCountBusy = false;
      if (err) return;
      processCount = String(stdout.split("\n").filter((l) => l.trim().startsWith('"')).length);
      processCountAt = Date.now();
    });
  } catch {
    processCountBusy = false;
  }
}
var appCpu = "";
var appCpuTicks = 0;
function sampleAppCpu() {
  if (++appCpuTicks % 10 !== 0) return;
  try {
    appCpu = import_electron3.app.getAppMetrics().map((m) => `${m.type} ${Math.round(m.cpu.percentCPUUsage)}`).join(", ").slice(0, 120);
  } catch {
  }
}
function suspectSummary() {
  const out = {};
  try {
    out.a11y = import_electron3.app.isAccessibilitySupportEnabled() ? "on" : "off";
  } catch {
  }
  if (fontCount) out.fonts = fontCount;
  if (processCount) {
    out.procs = processCount;
    out.procsAgeSec = String(Math.round((Date.now() - processCountAt) / 1e3));
  }
  if (appCpu) out.appCpu = appCpu;
  return out;
}


export { heartbeatSummary, pageTick, refreshProcessCount, startHeartbeats, started, suspectSummary };
