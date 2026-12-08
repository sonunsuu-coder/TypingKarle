// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron9 from "electron";
import * as import_node_child_process4 from "node:child_process";
import * as import_node_fs9 from "node:fs";
import * as import_node_path11 from "node:path";
import * as import_electron_log9 from "electron-log";
import { isInside, planLegacyCleanup } from "./legacyUserCopyLogic";
import { check } from "./storeCopy";
var UNINSTALL_KEY = "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\a35594c0-1692-5063-a781-036ea091b94e";
var DELAY_MS2 = 25e3;
function lnkFiles(dir, depth, out = []) {
  let names = [];
  try {
    names = (0, import_node_fs9.readdirSync)(dir);
  } catch {
    return out;
  }
  for (const name of names) {
    const p = (0, import_node_path11.join)(dir, name);
    try {
      const st = (0, import_node_fs9.statSync)(p);
      if (st.isDirectory() && depth > 0) lnkFiles(p, depth - 1, out);
      else if (st.isFile() && /\.lnk$/i.test(name)) out.push(p);
    } catch {
    }
  }
  return out;
}
function target(lnk) {
  try {
    return import_electron9.shell.readShortcutLink(lnk).target || null;
  } catch {
    return null;
  }
}
function run2(cmd, args) {
  return new Promise((resolve3) => {
    (0, import_node_child_process4.execFile)(cmd, args, { windowsHide: true, timeout: 15e3 }, (err, stdout) => resolve3({ code: err ? 1 : 0, out: String(stdout) }));
  });
}
async function check2() {
  var _a;
  const localAppData = process.env.LOCALAPPDATA;
  const roaming = process.env.APPDATA;
  if (!localAppData || !roaming) return;
  const legacyDir = (0, import_node_path11.join)(localAppData, "Programs", "TypingWale");
  if (!(0, import_node_fs9.existsSync)(legacyDir)) return;
  const legacyLooksLikeOurs = (0, import_node_fs9.existsSync)((0, import_node_path11.join)(legacyDir, "TypingWale.exe")) && (0, import_node_fs9.existsSync)((0, import_node_path11.join)(legacyDir, "Uninstall TypingWale.exe"));
  const startMenu = (0, import_node_path11.join)(roaming, "Microsoft", "Windows", "Start Menu", "Programs");
  const candidates = [...lnkFiles(startMenu, 2), ...lnkFiles(import_electron9.app.getPath("desktop"), 0)];
  const plan = planLegacyCleanup({
    exePath: process.execPath,
    legacyDir,
    legacyLooksLikeOurs,
    shortcuts: candidates.map((p) => ({ path: p, target: target(p) }))
  });
  if (!plan.act) {
    import_electron_log9.default.info(`[legacy-copy] nothing to do (${plan.reason})`);
    return;
  }
  const removed = [];
  const failed = [];
  for (const s of plan.shortcuts) {
    try {
      (0, import_node_fs9.unlinkSync)(s);
      removed.push(s);
    } catch (e) {
      failed.push(`${s}: ${e.message}`);
    }
  }
  try {
    (0, import_node_fs9.rmSync)(legacyDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 500 });
  } catch (e) {
    failed.push(`${legacyDir}: ${e.message}`);
  }
  const q = await run2("reg", ["query", UNINSTALL_KEY, "/v", "UninstallString"]);
  if (q.code === 0 && isInside(((_a = q.out.split(/REG_SZ/i)[1]) == null ? void 0 : _a.trim().replace(/^"|"\s.*$|"$/g, "")) ?? "", legacyDir)) {
    const d = await run2("reg", ["delete", UNINSTALL_KEY, "/f"]);
    if (d.code !== 0) failed.push("uninstall entry not removed");
  }
  const gone = !(0, import_node_fs9.existsSync)(legacyDir);
  import_electron_log9.default.info(`[legacy-copy] removed ${removed.length} shortcut(s); folder ${gone ? "removed" : "still there"}${failed.length ? `; failed: ${failed.join(" | ")}` : ""}`);
  recordDiagnostic({
    area: "install",
    faultCode: gone && !failed.length ? "legacy-user-copy-removed" : "legacy-user-copy-remove-failed",
    message: `shortcuts ${removed.length}, folder ${gone ? "removed" : "kept"}${failed.length ? `; ${failed.join(" | ")}` : ""}`.slice(0, 300),
    extra: { version: import_electron9.app.getVersion() }
  });
}
function setupLegacyUserCopyCleanup() {
  if (process.platform !== "win32" || !import_electron9.app.isPackaged) return;
  setTimeout(() => {
    void check2().catch((e) => import_electron_log9.default.info("[legacy-copy] check failed:", e));
  }, DELAY_MS2);
}


export { setupLegacyUserCopyCleanup };
