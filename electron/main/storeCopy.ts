// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron8 from "electron";
import * as import_node_child_process3 from "node:child_process";
import * as import_node_fs8 from "node:fs";
import * as import_node_os4 from "node:os";
import * as import_node_path10 from "node:path";
import * as import_electron_log8 from "electron-log";
import { STORE_PACKAGE_FAMILY, STORE_PACKAGE_NAME, decideStoreCopy, parseInstalledAtMarker, parseRemovalOutput, shouldAttemptRemoval } from "./storeCopyLogic";
import { recordDiagnostic } from "./diagnostics";
var RECORD_FILE = "store-copy.json";
var DELAY_MS = 2e4;
function run(cmd, args, timeout = 6e4) {
  return new Promise((resolve3) => {
    (0, import_node_child_process3.execFile)(cmd, args, { windowsHide: true, timeout }, (err, stdout, stderr) => {
      resolve3({ code: err ? err.code || 1 : 0, stdout: String(stdout), stderr: String(stderr) });
    });
  });
}
function readRecord() {
  try {
    const p = (0, import_node_path10.join)(import_electron8.app.getPath("userData"), RECORD_FILE);
    return (0, import_node_fs8.existsSync)(p) ? JSON.parse((0, import_node_fs8.readFileSync)(p, "utf8")) : null;
  } catch {
    return null;
  }
}
function writeRecord(r) {
  try {
    (0, import_node_fs8.writeFileSync)((0, import_node_path10.join)(import_electron8.app.getPath("userData"), RECORD_FILE), JSON.stringify(r));
  } catch (e) {
    import_electron_log8.default.info("store-copy.json not written:", e);
  }
}
async function exeInstalledAt() {
  const q = await run("reg", ["query", "HKLM\\Software\\TypingWale", "/v", "InstalledAt", "/reg:64"], 1e4);
  const marker = q.code === 0 ? parseInstalledAtMarker(q.stdout) : null;
  if (marker) return marker;
  try {
    return (0, import_node_fs8.statSync)(process.execPath).birthtimeMs || null;
  } catch {
    return null;
  }
}
function reportInstallerLog() {
  try {
    const p = (0, import_node_path10.join)(process.resourcesPath, "updates", "last-run.log");
    if (!(0, import_node_fs8.existsSync)(p)) return;
    const mtime = (0, import_node_fs8.statSync)(p).mtimeMs;
    const flagPath = (0, import_node_path10.join)(import_electron8.app.getPath("userData"), "store-copy-installer-log.json");
    const seen = (0, import_node_fs8.existsSync)(flagPath) ? JSON.parse((0, import_node_fs8.readFileSync)(flagPath, "utf8")).mtime : null;
    if (seen === mtime) return;
    const text2 = (0, import_node_fs8.readFileSync)(p, "utf8");
    import_electron_log8.default.info("[store-copy] installer said:\n" + text2);
    const failed = /could not/.test(text2);
    recordDiagnostic({
      area: "install",
      faultCode: failed ? "installer-store-replace-failed" : "installer-store-replace",
      message: text2.split(/\r?\n/).filter((l) => /found|removed|moved|could not|not installed|no Store/.test(l)).join(" | ").slice(0, 300) || "ran",
      extra: { version: import_electron8.app.getVersion() }
    });
    (0, import_node_fs8.writeFileSync)(flagPath, JSON.stringify({ mtime }));
  } catch (e) {
    import_electron_log8.default.info("[store-copy] installer log not read:", e);
  }
}
async function check() {
  reportInstallerLog();
  const pkgDir = (0, import_node_path10.join)(process.env.LOCALAPPDATA ?? "", "Packages", STORE_PACKAGE_FAMILY);
  let storeInstalledAt = null;
  try {
    if (process.env.LOCALAPPDATA && (0, import_node_fs8.existsSync)(pkgDir)) storeInstalledAt = (0, import_node_fs8.statSync)(pkgDir).birthtimeMs || null;
  } catch {
  }
  if (storeInstalledAt == null) return;
  const decision2 = decideStoreCopy({ storeInstalledAt, exeInstalledAt: await exeInstalledAt() });
  import_electron_log8.default.info(`[store-copy] ${decision2.action} (${decision2.reason})`);
  if (decision2.action !== "remove-store") {
    const r = readRecord();
    if (decision2.action === "keep" && (r == null ? void 0 : r.storeInstalledAt) !== storeInstalledAt) writeRecord({ storeInstalledAt, result: "kept", at: Date.now() });
    return;
  }
  if (!shouldAttemptRemoval(readRecord(), storeInstalledAt, Date.now())) return;
  const ps = `$p = Get-AppxPackage -Name '${STORE_PACKAGE_NAME}'; if ($p) { $p | Remove-AppxPackage -ErrorAction Stop; 'removed ' + $p.Version } else { 'absent' }`;
  const res = await run("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-Command", ps]);
  const out = parseRemovalOutput(res.stdout);
  if (out.removed || out.absent) {
    import_electron_log8.default.info(`[store-copy] ${out.removed ? `removed the Microsoft Store copy ${out.version}` : "Store copy already gone"}`);
    writeRecord({ storeInstalledAt, result: "removed", at: Date.now() });
    if (out.removed) recordDiagnostic({ area: "install", faultCode: "store-copy-removed", message: `removed ${out.version} (${decision2.reason})`, extra: { version: import_electron8.app.getVersion() } });
  } else {
    const message = (res.stderr || res.stdout).split(/\r?\n/).find((l) => l.trim()) ?? `exit ${res.code}`;
    import_electron_log8.default.info(`[store-copy] could not remove the Store copy: ${message}`);
    writeRecord({ storeInstalledAt, result: "failed", at: Date.now(), message: message.slice(0, 200) });
    recordDiagnostic({ area: "install", faultCode: "store-copy-remove-failed", message: message.slice(0, 300), extra: { version: import_electron8.app.getVersion() } });
  }
}
function setupStoreCopyReplacement() {
  if (process.platform !== "win32" || !import_electron8.app.isPackaged) return;
  if (process.execPath.toLowerCase().includes("windowsapps")) return;
  if (Number((0, import_node_os4.release)().split(".")[0]) < 10) return;
  setTimeout(() => {
    void check().catch((e) => import_electron_log8.default.info("[store-copy] check failed:", e));
  }, DELAY_MS);
}


export { check, run, setupStoreCopyReplacement };
