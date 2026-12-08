// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron14 from "electron";
import * as import_electron_log15 from "electron-log";
import * as import_node_crypto5 from "node:crypto";
import * as import_node_fs13 from "node:fs";
import * as import_node_path15 from "node:path";
import { getDecision } from "./performanceMode";
import { diagnosticsUserId, postDiagnostic } from "./diagnostics";
var PER_MINUTE = 5;
var MAX_PER_RUN = 40;
var MS_FIELDS = ["openMs", "confirmMs", "scoresMs", "mistakesMs", "comparisonMs", "drillTextMs", "drillKeyboardMs"];
var TYPING_MS_FIELDS = ["keyP50Ms", "keyP95Ms", "keyMaxMs"];
var COUNT_FIELDS = ["keys", "over300"];
var CHOICES = { keyboard: ["shown", "hidden", "mixed"], view: ["line", "paragraph", "mixed"], lang: ["en", "hi", "num", "mixed"] };
var sent = 0;
var recent = [];
var pcTag = "";
function pc() {
  if (pcTag) return pcTag;
  const file = (0, import_node_path15.join)(import_electron14.app.getPath("userData"), "timing-pc-tag");
  try {
    pcTag = (0, import_node_fs13.readFileSync)(file, "utf8").trim().slice(0, 16);
  } catch {
  }
  if (!/^[0-9a-f]{8}$/.test(pcTag)) {
    pcTag = (0, import_node_crypto5.randomBytes)(4).toString("hex");
    try {
      (0, import_node_fs13.writeFileSync)(file, pcTag);
    } catch {
    }
  }
  return pcTag;
}
var text = (v, n) => typeof v === "string" ? v.replace(/[^\w ./()+-]/g, "").slice(0, n) : "";
function buildTimingRow(input, now2 = Date.now()) {
  if (true) return null;
  recent = recent.filter((t) => now2 - t < 6e4);
  if (sent >= MAX_PER_RUN || recent.length >= PER_MINUTE) return null;
  const meta = { appMode: "lab", screen: text(input.screen, 24), exam: text(input.exam, 48) };
  let any = false;
  for (const k of MS_FIELDS) {
    const v = Number(input[k]);
    if (Number.isFinite(v) && v >= 0 && v <= 6e5) {
      meta[k] = Math.round(v);
      any = true;
    }
  }
  for (const k of TYPING_MS_FIELDS) {
    const v = Number(input[k]);
    if (input[k] !== void 0 && Number.isFinite(v) && v >= 0 && v <= 6e5) {
      meta[k] = Math.round(v);
      any = true;
    }
  }
  for (const k of COUNT_FIELDS) {
    const v = Number(input[k]);
    if (input[k] !== void 0 && Number.isInteger(v) && v >= 0 && v <= 1e6) meta[k] = v;
  }
  for (const [k, allowed] of Object.entries(CHOICES)) {
    if (allowed.includes(input[k])) meta[k] = input[k];
  }
  if (!any) return null;
  const d = getDecision();
  meta.drawing = d ? d.softwareDrawing ? "software" : "hardware" : "";
  meta.graphics = (d == null ? void 0 : d.graphics) ?? "";
  meta.lowEnd = d ? String(d.lowEnd) : "";
  meta.pc = pc();
  sent += 1;
  recent.push(now2);
  return {
    user_id: diagnosticsUserId(),
    app: "desktop",
    area: "perf",
    fault_code: "exam-timing",
    app_version: import_electron14.app.getVersion().slice(0, 32),
    meta
  };
}
function registerExamTiming() {
  import_electron14.ipcMain.on("diagnostics:exam-timing", (_e, input) => {
    try {
      if (!input || typeof input !== "object") return;
      const row = buildTimingRow(input);
      if (!row) return;
      void postDiagnostic(row);
      import_electron_log15.default.info("[timing]", JSON.stringify(row.meta));
    } catch (err) {
      import_electron_log15.default.warn("[timing] not sent:", err.message);
    }
  });
}


export { registerExamTiming, text };
