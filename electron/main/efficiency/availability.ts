// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_node_child_process5 from "node:child_process";
import * as import_node_fs11 from "node:fs";
import * as import_node_path13 from "node:path";
import * as import_node_os6 from "node:os";
import { run } from "./../storeCopy";
import { koffi } from "./win32";
import { started } from "./../heartbeats";
function isEnabledInBuild() {
  const forced = "";
  if (forced === "1") return true;
  if (forced === "0") return false;
  return true;
}
function isWindows7OrLater() {
  if (process.platform !== "win32") return false;
  const [major, minor] = import_node_os6.default.release().split(".").map(Number);
  if (!Number.isFinite(major)) return false;
  return major > 6 || major === 6 && Number(minor) >= 1;
}
function officeMajor(curVer) {
  if (!curVer) return null;
  const m = /\.(\d+)$/.exec(curVer.trim());
  return m ? Number(m[1]) : null;
}
var MIN_OFFICE_MAJOR = 12;
function regRead(key, value, view) {
  return new Promise((resolve3) => {
    const args = value ? ["query", key, "/v", value] : ["query", key, "/ve"];
    if (view) args.push(`/reg:${view}`);
    (0, import_node_child_process5.execFile)("reg", args, { timeout: 5e3, windowsHide: true }, (err, stdout) => {
      if (err) {
        resolve3(null);
        return;
      }
      const m = /REG_(?:SZ|EXPAND_SZ)\s+(.+)/.exec(String(stdout));
      resolve3(m ? m[1].trim() : null);
    });
  });
}
async function progIdServerBinary(progId) {
  for (const view of ["64", "32"]) {
    const clsid = await regRead(`HKCR\\${progId}\\CLSID`, null, view);
    if (!clsid) continue;
    const server = await regRead(`HKCR\\CLSID\\${clsid}\\LocalServer32`, null, view);
    if (server) return server;
  }
  return null;
}
function officeName(major, raw) {
  const names = { 12: "Office 2007", 14: "Office 2010", 15: "Office 2013", 16: "Office 2016 or later" };
  return major !== null && names[major] ? `${names[major]} (${major}.0)` : raw;
}
function describeServer(path7) {
  var _a;
  if (/winword\.exe/i.test(path7)) return "Microsoft Word";
  if (/wps|kingsoft|wpsoffice/i.test(path7)) return "WPS Office";
  if (/soffice|libreoffice|openoffice/i.test(path7)) return "LibreOffice";
  const file = (_a = path7.replace(/"/g, "").split(/[\\/]/).pop()) == null ? void 0 : _a.split(" ")[0];
  return file ? `another program (${file})` : "another program";
}
var OFFICE_EXE = { Word: "WINWORD.EXE", Excel: "EXCEL.EXE" };
var OFFICE_CLSID = {
  Word: "{000209FF-0000-0000-C000-000000000046}",
  Excel: "{00024500-0000-0000-C000-000000000046}"
};
function exeFromCommand(cmd, exeName) {
  if (!cmd) return null;
  const m = new RegExp(`^\\s*"?([^"]*?\\\\${exeName.replace(".", "\\.")})`, "i").exec(cmd);
  return m && (0, import_node_fs11.existsSync)(m[1]) ? m[1] : null;
}
async function findOfficeExe(app15) {
  const exe = OFFICE_EXE[app15];
  for (const view of ["64", "32"]) {
    const appPath = await regRead(`HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\${exe}`, null, view);
    const a = exeFromCommand(appPath, exe) ?? (appPath && (0, import_node_fs11.existsSync)(appPath.replace(/"/g, "")) ? appPath.replace(/"/g, "") : null);
    if (a) return { path: a, via: `app-paths-${view}` };
    const machine = await regRead(`HKLM\\SOFTWARE\\Classes\\CLSID\\${OFFICE_CLSID[app15]}\\LocalServer32`, null, view);
    const b = exeFromCommand(machine, exe);
    if (b) return { path: b, via: `hklm-clsid-${view}` };
  }
  const c2r = await regRead("HKLM\\SOFTWARE\\Microsoft\\Office\\ClickToRun\\Configuration", "InstallationPath", "64") ?? await regRead("HKLM\\SOFTWARE\\Microsoft\\Office\\ClickToRun\\Configuration", "InstallationPath", "32");
  if (c2r) {
    const p = (0, import_node_path13.join)(c2r, "root", "Office16", exe);
    if ((0, import_node_fs11.existsSync)(p)) return { path: p, via: "click-to-run" };
  }
  for (const ver of ["16.0", "15.0", "14.0", "12.0"]) {
    for (const view of ["64", "32"]) {
      const root = await regRead(`HKLM\\SOFTWARE\\Microsoft\\Office\\${ver}\\${app15}\\InstallRoot`, "Path", view);
      if (root && (0, import_node_fs11.existsSync)((0, import_node_path13.join)(root, exe))) return { path: (0, import_node_path13.join)(root, exe), via: `msi-${ver}` };
    }
  }
  return null;
}
function majorFromExePath(p) {
  const m = /\\Office(\d{2})\\/i.exec(p);
  return m ? Number(m[1]) : null;
}
var launchPlan = {};
function officeExeFor(app15) {
  const plan = launchPlan[app15];
  return plan && plan.mode === "direct" ? plan.exe : null;
}
async function preferDirectLaunch(app15) {
  var _a;
  if (((_a = launchPlan[app15]) == null ? void 0 : _a.mode) === "direct") return false;
  const found = await findOfficeExe(app15);
  if (!found) return false;
  launchPlan[app15] = { mode: "direct", exe: found.path };
  return true;
}
function queryOfficeRegistration(progId) {
  return new Promise((resolve3) => {
    (0, import_node_child_process5.execFile)(
      "reg",
      ["query", `HKCR\\${progId}.Application\\CurVer`, "/ve"],
      { timeout: 5e3, windowsHide: true },
      (err, stdout) => {
        if (err) {
          resolve3(null);
          return;
        }
        const m = /REG_SZ\s+(\S+)/.exec(String(stdout));
        resolve3(m ? m[1] : null);
      }
    );
  });
}
function isElevated() {
  return new Promise((resolve3) => {
    if (process.platform !== "win32") {
      resolve3(void 0);
      return;
    }
    (0, import_node_child_process5.execFile)("whoami", ["/groups"], { timeout: 5e3, windowsHide: true }, (err, stdout) => {
      resolve3(err ? void 0 : /S-1-16-12288/.test(String(stdout)));
    });
  });
}
var cached = null;
function shippedRuntimePresent() {
  try {
    const dir = (0, import_node_path13.dirname)(require.resolve("@koromix/koffi-win32-x64/win32_x64/koffi.node")).replace(/app\.asar([\\/])/, "app.asar.unpacked$1");
    return ["msvcp140.dll", "vcruntime140.dll", "vcruntime140_1.dll"].every((n) => (0, import_node_fs11.existsSync)((0, import_node_path13.join)(dir, n)));
  } catch {
    return void 0;
  }
}
async function getAvailability(refresh = false) {
  if (cached && !refresh) return cached;
  const env2 = {
    windowsRelease: import_node_os6.default.release(),
    arch: process.arch,
    storeBuild: !!process.windowsStore,
    elevated: await isElevated()
  };
  const decide = async () => {
    if (process.platform !== "win32") return { available: false, reason: "unsupported-platform" };
    if (!isEnabledInBuild()) return { available: false, reason: "disabled-in-build" };
    const checks = [];
    const winOk = isWindows7OrLater();
    checks.push({ id: "windows", ok: winOk, found: `Windows ${import_node_os6.default.release()}` });
    if (!winOk) return { available: false, reason: "unsupported-windows", checks };
    if (!isAvailable()) {
      const detail = nativeLoadError();
      env2.nativeError = detail ?? void 0;
      env2.runtimeShipped = shippedRuntimePresent();
      const reason = looksLikeMissingRuntime(detail) ? "vcredist-missing" : "native-unavailable";
      return { available: false, reason, checks, nativeError: detail ?? void 0 };
    }
    env2.runtimeShipped = shippedRuntimePresent();
    const version = await queryOfficeRegistration("Word");
    const server = version ? await progIdServerBinary(version) ?? await progIdServerBinary("Word.Application") : null;
    const genuine = !version ? false : server === null ? null : /winword\.exe/i.test(server);
    env2.comServer = server ?? void 0;
    if (server) env2.officeBits = /program files \(x86\)/i.test(server) ? 32 : 64;
    const wordExe = await findOfficeExe("Word");
    env2.wordExe = wordExe == null ? void 0 : wordExe.path;
    env2.wordExeVia = wordExe == null ? void 0 : wordExe.via;
    const forceDirect = process.env.TW_OFFICE_LAUNCH === "direct";
    const direct = (forceDirect || genuine === false || !version) && !!wordExe;
    launchPlan.Word = direct && wordExe ? { mode: "direct", exe: wordExe.path } : { mode: "com" };
    env2.wordLaunch = launchPlan.Word.mode;
    const office = direct && wordExe ? majorFromExePath(wordExe.path) : officeMajor(version);
    const wordLabel = direct && wordExe ? office ? officeName(office, wordExe.path) : "Microsoft Word" : version ? officeName(office, version) : void 0;
    env2.word = version ?? void 0;
    env2.wordName = wordLabel;
    checks.push({
      id: "word",
      ok: (!!version || direct) && (office === null || office >= MIN_OFFICE_MAJOR),
      found: wordLabel
    });
    checks.push({
      id: "genuine-office",
      ok: direct ? true : genuine,
      found: direct ? `Microsoft Word, started directly${server ? ` (${describeServer(server)} holds the Word registration)` : ""}` : server ? describeServer(server) : void 0
    });
    const excelReg = await queryOfficeRegistration("Excel");
    const excelServer = excelReg ? await progIdServerBinary(excelReg) ?? await progIdServerBinary("Excel.Application") : null;
    const excelGenuine = !excelReg ? false : excelServer === null ? null : /excel\.exe/i.test(excelServer);
    const excelExe = excelGenuine === false || forceDirect ? await findOfficeExe("Excel") : null;
    env2.excelComServer = excelServer ?? void 0;
    env2.excelExe = excelExe == null ? void 0 : excelExe.path;
    launchPlan.Excel = (excelGenuine === false || forceDirect) && excelExe ? { mode: "direct", exe: excelExe.path } : { mode: "com" };
    env2.excelLaunch = launchPlan.Excel.mode;
    const excelOk = excelGenuine !== false || !!excelExe;
    const excelVersion = excelOk ? excelReg && excelGenuine !== false ? excelReg : `Excel.Application.${(excelExe && majorFromExePath(excelExe.path)) ?? 16}` : null;
    checks.push({
      id: "excel",
      ok: excelOk,
      found: excelVersion ? officeName(officeMajor(excelVersion), excelVersion) + (launchPlan.Excel.mode === "direct" ? ", started directly" : "") : excelServer ? describeServer(excelServer) : void 0
    });
    if (!version && !direct) return { available: false, reason: "word-not-installed", checks };
    if (genuine === false && !direct) {
      return { available: false, reason: "office-not-microsoft", wordVersion: version ?? void 0, checks };
    }
    if (office !== null && office < MIN_OFFICE_MAJOR) {
      return { available: false, reason: "office-too-old", wordVersion: version ?? void 0, checks };
    }
    return {
      available: true,
      wordVersion: version ?? wordLabel,
      excelVersion: excelVersion ?? void 0,
      checks
    };
  };
  const decided = await decide();
  cached = { ...decided, env: env2 };
  return cached;
}


export { getAvailability, officeExeFor, preferDirectLaunch };
