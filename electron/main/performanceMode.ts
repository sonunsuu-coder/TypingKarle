// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron2 from "electron";
import * as import_os2 from "os";
import * as import_electron_log2 from "electron-log";
var SLOW_BENCH_MS = 60;
var decision = null;
function readSetting(store2) {
  const v = store2.get("lowEndMode");
  return v === "on" || v === "off" ? v : "auto";
}
function readGraphicsSetting(store2) {
  const v = store2.get("graphicsAcceleration");
  return v === "on" || v === "off" ? v : "auto";
}
function softwareDrawingFor(lowEnd, graphics) {
  return graphics === "off" || graphics === "auto" && lowEnd;
}
function decideLowEndMode(store2) {
  var _a, _b;
  const cpus = import_os2.default.cpus() ?? [];
  const cpuModel = (((_a = cpus[0]) == null ? void 0 : _a.model) ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
  const cpuCores = cpus.length;
  const cpuMHz = ((_b = cpus[0]) == null ? void 0 : _b.speed) ?? 0;
  const totalMemMb = Math.round(import_os2.default.totalmem() / 1024 ** 2);
  const windows7 = process.platform === "win32" && /^6\.1\./.test(import_os2.default.release());
  const storedBench = store2.get("perfBenchMs");
  const benchMs = typeof storedBench === "number" && storedBench > 0 ? storedBench : null;
  const setting = readSetting(store2);
  let lowEnd;
  let reason;
  if (setting === "on") {
    lowEnd = true;
    reason = "forced on";
  } else if (setting === "off") {
    lowEnd = false;
    reason = "forced off";
  } else if (benchMs !== null) {
    lowEnd = benchMs >= SLOW_BENCH_MS;
    reason = `speed test ${Math.round(benchMs)} ms (${lowEnd ? ">=" : "<"} ${SLOW_BENCH_MS})`;
  } else if (cpuCores > 0 && cpuCores <= 2 && cpuMHz > 0 && cpuMHz < 1600) {
    lowEnd = true;
    reason = `${cpuCores} cores at ${cpuMHz} MHz`;
  } else if (windows7 && cpuCores > 0 && cpuCores <= 2) {
    lowEnd = true;
    reason = `Windows 7 with ${cpuCores} cores`;
  } else {
    lowEnd = false;
    reason = "specs ok";
  }
  const graphics = readGraphicsSetting(store2);
  const softwareDrawing = softwareDrawingFor(lowEnd, graphics);
  if (softwareDrawing) {
    try {
      import_electron2.app.disableHardwareAcceleration();
    } catch (e) {
      import_electron_log2.default.warn("[performance] could not disable GPU:", e);
    }
  }
  decision = { lowEnd, setting, reason, graphics, softwareDrawing, cpuModel, cpuCores, cpuMHz, totalMemMb, windows7, benchMs };
  import_electron_log2.default.info(`[performance] low-end mode ${lowEnd ? "ON" : "off"} (${reason}), drawing ${softwareDrawing ? "software" : "hardware"} (graphics ${graphics}); ${cpuModel}, ${cpuCores} cores, ${cpuMHz} MHz, ${totalMemMb} MB`);
  return decision;
}
function getDecision() {
  return decision;
}
var BENCH_SOURCE = `
const { parentPort } = require('worker_threads');
function work() {
  let s = 0; const m = new Map(); const a = [];
  for (let i = 0; i < 200000; i++) {
    const w = 'word' + (i % 997);
    m.set(w, (m.get(w) || 0) + 1);
    a.push(w.length * Math.sqrt(i));
    if (a.length > 512) a.length = 0;
    s += w.charCodeAt(i % w.length);
  }
  return s + m.size;
}
const runs = [];
for (let r = 0; r < 5; r++) { const t = Date.now(); work(); runs.push(Date.now() - t); }
runs.sort((x, y) => x - y);
parentPort.postMessage(runs[2]);
`;
function scheduleSpeedTest(store2, delayMs = 2e4) {
  var _a;
  const version = import_electron2.app.getVersion();
  if (store2.get("perfBenchVersion") === version && typeof store2.get("perfBenchMs") === "number") return;
  const t = setTimeout(() => {
    try {
      const { Worker } = require("worker_threads");
      const worker = new Worker(BENCH_SOURCE, { eval: true });
      const kill = setTimeout(() => {
        void worker.terminate();
      }, 3e4);
      worker.once("message", (ms) => {
        clearTimeout(kill);
        store2.set("perfBenchMs", ms);
        store2.set("perfBenchVersion", version);
        import_electron_log2.default.info(`[performance] speed test ${ms} ms (low-end at >= ${SLOW_BENCH_MS})`);
        void worker.terminate();
      });
      worker.once("error", (e) => {
        clearTimeout(kill);
        import_electron_log2.default.warn("[performance] speed test failed:", e);
      });
    } catch (e) {
      import_electron_log2.default.warn("[performance] speed test could not start:", e);
    }
  }, delayMs);
  (_a = t.unref) == null ? void 0 : _a.call(t);
}
function hardwareSummary() {
  const d = decision;
  const out = {};
  if (d) {
    out.cpu = d.cpuModel;
    out.cpuCores = String(d.cpuCores);
    out.cpuMHz = String(d.cpuMHz);
    out.totalMemMb = String(d.totalMemMb);
    out.lowEnd = d.lowEnd ? `on (${d.reason})` : `off (${d.reason})`;
    out.drawing = `${d.softwareDrawing ? "software" : "hardware"} (graphics ${d.graphics})`;
    if (d.benchMs !== null) out.benchMs = String(d.benchMs);
  }
  try {
    const g = import_electron2.app.getGPUFeatureStatus();
    out.gpuCompositing = g.gpu_compositing ?? "";
    out.gpuRaster = g.rasterization ?? "";
  } catch {
  }
  if (gpuBasic) out.gpu = gpuBasic;
  return out;
}
var gpuBasic = "";
async function readGpuBasic() {
  var _a, _b;
  try {
    const info = await import_electron2.app.getGPUInfo("basic");
    const dev = ((_a = info.gpuDevice) == null ? void 0 : _a.find((d) => d.active)) ?? ((_b = info.gpuDevice) == null ? void 0 : _b[0]);
    if (dev) gpuBasic = `${(dev.vendorId ?? 0).toString(16)}:${(dev.deviceId ?? 0).toString(16)} driver ${dev.driverVersion ?? "?"}`.slice(0, 80);
  } catch {
  }
}


export { decideLowEndMode, getDecision, hardwareSummary, readGpuBasic, readGraphicsSetting, readSetting, runs, scheduleSpeedTest, softwareDrawingFor };
