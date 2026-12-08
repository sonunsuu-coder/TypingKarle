// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_node_child_process from "node:child_process";
import * as import_node_fs3 from "node:fs";
import * as import_node_os2 from "node:os";
import * as import_node_path6 from "node:path";
import * as import_electron_log4 from "electron-log";
import * as import_electron4 from "electron";
import { installKind } from "./../diagnostics";
var PATTERNS = [
  // ── PROVEN causes only ────────────────────────────────────────────────────
  // WORD_ALREADY_RUNNING is emitted ONLY where a running Word was actually
  // observed: preflightOffice() saw a WINWORD.EXE with a visible window, or the
  // launcher saw one in its pre-COM process snapshot. It is never inferred.
  { code: "word-already-running", canRetry: true, re: /TWFAULT:WORD_ALREADY_RUNNING/i },
  // Emitted by the launcher's Excel branch only, and only if a CreateObject actually
  // returned a pid that existed before the call -- never inferred, and not expected
  // to fire at all on the Office builds measured so far.
  { code: "excel-already-running", canRetry: true, re: /TWFAULT:EXCEL_ALREADY_RUNNING/i },
  { code: "install-damaged", canRetry: false, re: /TWFAULT:TEMPLATE_MISSING/i },
  // Office came up and then would not open the document. The marker carries the file's own
  // facts (exists / bytes / magic) and the Office version, so the report says which of
  // "we never wrote it" and "Office will not read what we wrote" happened.
  { code: "document-open-failed", canRetry: true, re: /TWFAULT:DOCUMENT_OPEN_FAILED/i },
  // ── COM told us exactly what went wrong ───────────────────────────────────
  // These MUST come before the generic WORD_COM_FAILED fallback below, because
  // the marker and the HRESULT arrive on the same line. Getting that order wrong
  // told a machine with no Word installed that "Word did not respond".
  /*
   * SOMETHING THAT IS NOT WORD ANSWERED THE Word.Application ProgID.
   *
   * WPS Office registers that ProgID, so COM hands back an object, Documents.Open even works
   * — and the document opens in WPS while our marking has nothing to attach to. What the
   * student sees is their model paper open in front of them, no task list, and a box saying
   * "Could not open Microsoft Word". Reported as "WPS office me hi khulta sb kuch", after days
   * of trying.
   *
   * The proof is the interface, not the name: IID {00020970-0000-0000-C000-000000000046} is
   * Word._Application, and an object that cannot produce it is not Word whatever it claims.
   * This is the backstop — availability.ts now resolves the ProgID to its binary and refuses
   * before anything launches — and it stays because a registry can be stranger than a check.
   */
  {
    code: "office-not-microsoft",
    canRetry: false,
    re: /00020970-0000-0000-C000-000000000046|Unable to cast COM object.*_Application|QueryInterface call on the COM component/i
  },
  { code: "word-not-installed", canRetry: false, re: /80040154|Class not registered|Invalid class string|cannot find.*Word\.Application/i },
  // Excel's marker is tested BEFORE the shared HRESULT list below, because the
  // marker and the HRESULT arrive on the same line and the HRESULTs are identical
  // for both apps -- so whichever rule comes first decides which application the
  // user is told to fix. Same ordering trap that once told a machine with no Word
  // installed that "Word did not respond".
  { code: "excel-refused", canRetry: true, re: /TWFAULT:EXCEL_COM_FAILED/i },
  { code: "word-refused", canRetry: true, re: /8001010A|80080005|800706BA|Server execution failed|call was rejected by callee|RPC server is unavailable/i },
  // COM failed for a reason we do not recognise. "Word did not respond" is a fair
  // description of that much and claims nothing further.
  { code: "word-refused", canRetry: true, re: /TWFAULT:WORD_COM_FAILED/i },
  // ── PowerShell never got as far as our code ───────────────────────────────
  { code: "office-read-only", canRetry: true, re: /TWFAULT:OFFICE_READ_ONLY/i },
  { code: "powershell-blocked", canRetry: false, re: /POWERSHELL_RESTRICTED|ConstrainedLanguage|not allowed by the system|cannot be loaded because running scripts is disabled|UnauthorizedAccess.*ExecutionPolicy|AppLocker|Add-Type.*(denied|blocked|disabled)/i },
  { code: "install-damaged", canRetry: false, re: /launcher script is missing|Starting document is missing/i },
  { code: "launch-timeout", canRetry: true, re: /did not finish opening|launch timed out|never became ready/i },
  { code: "lost-connection", canRetry: true, re: /Lost connection|closed unexpectedly|Session was closed/i },
  // ── Known-shaped, but cause UNPROVEN ──────────────────────────────────────
  // The launcher started Word and then could not find its window. This used to be
  // reported as "Microsoft Word is already open", which was an inference dressed up
  // as a fact -- and a user hit it with no Word anywhere in their taskbar. It is
  // consistent with an already-open Word, but equally with a Word that failed to
  // start, a lookalike owning the Word.Application ProgID, or antivirus interference.
  // Say what we know and list what to try, in likelihood order. LAST in this array so
  // any pattern that can actually prove a cause wins over it.
  { code: "word-did-not-start", canRetry: true, re: /TWFAULT:WORD_NOT_STARTED|Could not locate the new WINWORD\.EXE/i }
];
function classifyFault(err, extra = "") {
  const message = err instanceof Error ? err.message : String(err ?? "");
  const haystack = `${message}
${extra}`;
  for (const { code, canRetry, re } of PATTERNS) {
    if (re.test(haystack)) return { code, canRetry, detail: trimDetail(haystack) };
  }
  return { code: "unknown", canRetry: true, detail: trimDetail(haystack) };
}
function trimDetail(text2) {
  const clean = scrub(text2).trim();
  return clean.length > 600 ? `${clean.slice(0, 600)}\u2026` : clean;
}
var OFFICE_IMAGE = {
  Word: "WINWORD.EXE",
  Excel: "EXCEL.EXE"
};
function findForeignOfficePids(appName, ourPids) {
  if (process.platform !== "win32") return [];
  const image = OFFICE_IMAGE[appName];
  try {
    const out = (0, import_node_child_process.execFileSync)("tasklist", ["/FI", `IMAGENAME eq ${image}`, "/NH", "/FO", "CSV"], {
      encoding: "utf8",
      windowsHide: true,
      timeout: 5e3
    });
    const pids = [];
    const row = new RegExp(`^"${image.replace(".", "\\.")}","(\\d+)"`, "i");
    for (const line of out.split(/\r?\n/)) {
      const m = row.exec(line.trim());
      if (!m) continue;
      const pid = Number(m[1]);
      if (Number.isFinite(pid) && !ourPids.includes(pid)) pids.push(pid);
    }
    return pids;
  } catch {
    return [];
  }
}
function splitOfficePidsByVisibility(pids) {
  const headless = [];
  const windowed = [];
  if (pids.length === 0) return { headless, windowed };
  try {
    const out = (0, import_node_child_process.execFileSync)(
      "powershell",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        // The explicit `exit 0` is load-bearing. `-ErrorAction SilentlyContinue`
        // suppresses the error OUTPUT but the cmdlet failure still leaves a non-zero
        // exit code, which makes execFileSync THROW -- so a single stale pid in the
        // list sent the whole call into the catch below and every process, including
        // real orphans, was reported as a user's open Word. That is precisely the
        // "close a Word you cannot see" dead end this function exists to prevent.
        // Caught by testing a nonexistent pid; a happy-path test would have missed it.
        `foreach ($i in @(${pids.join(",")})) { $p = Get-Process -Id $i -ErrorAction SilentlyContinue; if ($p) { "$i=$($p.MainWindowHandle)" } else { "$i=gone" } }; exit 0`
      ],
      { encoding: "utf8", windowsHide: true, timeout: 8e3 }
    );
    const seen = /* @__PURE__ */ new Set();
    for (const line of out.split(/\r?\n/)) {
      const m = /^(\d+)=(gone|-?\d+)$/.exec(line.trim());
      if (!m) continue;
      const pid = Number(m[1]);
      seen.add(pid);
      if (m[2] === "gone" || Number(m[2]) === 0) headless.push(pid);
      else windowed.push(pid);
    }
    for (const pid of pids) if (!seen.has(pid)) headless.push(pid);
  } catch {
    return { headless: [], windowed: [...pids] };
  }
  return { headless, windowed };
}
function killOfficePid(pid) {
  try {
    const out = (0, import_node_child_process.execFileSync)("tasklist", ["/FI", `PID eq ${pid}`, "/NH"], {
      encoding: "utf8",
      windowsHide: true,
      timeout: 5e3
    });
    if (!/WINWORD\.EXE|EXCEL\.EXE/i.test(out)) return false;
    (0, import_node_child_process.execFileSync)("taskkill", ["/PID", String(pid), "/F"], { stdio: "ignore", windowsHide: true, timeout: 5e3 });
    return true;
  } catch {
    return false;
  }
}
var LOG_TAIL_BYTES = 128 * 1024;
var LOG_TAIL_LINES = 400;
var MAX_REPORT_CHARS = 1e5;
function collectDiagnostics(fault) {
  return {
    logTail: readLogTail(),
    meta: {
      appVersion: safe(() => import_electron4.app.getVersion()),
      electron: process.versions.electron ?? "",
      platform: process.platform,
      osRelease: safe(() => import_node_os2.default.release()),
      arch: process.arch,
      packaged: String(import_electron4.app.isPackaged),
      /*
       * THE TWO FACTS THAT DECIDE A "file could not be found" REPORT.
       *
       * On 2026-09-13 an Office 2010 machine on 1.9.1 reported DOCUMENT_OPEN_FAILED for a
       * session file our own process had just measured: exists true, 11,434 bytes, magic PK.
       * BOTH Word and Excel answered "could not be found". A package the apps cannot parse
       * does not produce that error, and it does not produce it in two different apps — so
       * the question stopped being "is the .docx valid" and became "can Office see the path
       * at all", which nothing in the report could answer.
       *
       * `installKind` because an MSIX package and a plain .exe resolve writes differently, and
       * Word is launched over COM as an OUT-OF-PACKAGE process: if our writes are being
       * redirected, we would see the file at a path Word looks at and finds empty. That is
       * exactly the asymmetry the evidence shows, and until now no report said which kind of
       * install it came from.
       *
       * `sessionDir` because AppData\Roaming is also the folder corporate profiles and
       * folder-redirection policies move. The literal path Word was handed is the thing to
       * compare against, so it should be in the report rather than reconstructed from an
       * error string that truncates it.
       */
      installKind: process.windowsStore ? "msix" : "exe",
      sessionDir: safe(() => (0, import_node_path6.join)(import_electron4.app.getPath("userData"), "efficiency-sessions")),
      appMode: "consumer",
      wordVersion: safe(() => readWordRegistration()),
      faultCode: (fault == null ? void 0 : fault.code) ?? "none",
      faultDetail: (fault == null ? void 0 : fault.detail) ?? "",
      capturedAt: (/* @__PURE__ */ new Date()).toISOString()
    }
  };
}
function safe(fn) {
  try {
    return fn() || "";
  } catch {
    return "";
  }
}
function readWordRegistration() {
  const out = (0, import_node_child_process.execFileSync)("reg", ["query", "HKCR\\Word.Application\\CurVer", "/ve"], {
    encoding: "utf8",
    windowsHide: true,
    timeout: 5e3
  });
  const m = /REG_SZ\s+(\S+)/.exec(out);
  return m ? m[1] : "";
}
function readLogTail() {
  let file = "";
  try {
    file = import_electron_log4.default.transports.file.getFile().path;
  } catch {
    return "(log file path unavailable)";
  }
  if (!file || !(0, import_node_fs3.existsSync)(file)) return "(no log file yet)";
  let raw = "";
  try {
    const size = (0, import_node_fs3.statSync)(file).size;
    const start = Math.max(0, size - LOG_TAIL_BYTES);
    const length = size - start;
    if (length <= 0) return "(log file is empty)";
    const fd = (0, import_node_fs3.openSync)(file, "r");
    try {
      const buf = Buffer.alloc(length);
      (0, import_node_fs3.readSync)(fd, buf, 0, length, start);
      raw = buf.toString("utf8");
    } finally {
      (0, import_node_fs3.closeSync)(fd);
    }
  } catch {
    try {
      raw = (0, import_node_fs3.readFileSync)(file, "utf8");
    } catch {
      return "(log file unreadable)";
    }
  }
  const lines = raw.split(/\r?\n/).slice(1).slice(-LOG_TAIL_LINES);
  const text2 = scrub(lines.join("\n"));
  return text2.length > MAX_REPORT_CHARS ? text2.slice(-MAX_REPORT_CHARS) : text2;
}
function scrub(text2) {
  return text2.replace(/([A-Za-z]:[\\/]Users[\\/])[^\\/\r\n"']+/gi, "$1<user>").replace(/(\\\\[^\\\r\n]+\\Users\\)[^\\\r\n"']+/gi, "$1<user>").replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "<email>").replace(/\b[6-9]\d{9}\b/g, "<mobile>").replace(/\b(XL_)?PREFILL:\S+/g, (_m, xl) => `${xl ?? ""}PREFILL:<payload>`).replace(/[A-Za-z0-9+/=]{120,}/g, "<payload>").replace(/\beyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{10,}/g, "<token>");
}


export { OFFICE_IMAGE, classifyFault, collectDiagnostics, findForeignOfficePids, killOfficePid, scrub, splitOfficePidsByVisibility };
