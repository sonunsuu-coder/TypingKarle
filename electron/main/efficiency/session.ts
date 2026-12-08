// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron12 from "electron";
import * as import_node_child_process6 from "node:child_process";
import * as import_node_fs12 from "node:fs";
import * as import_node_path14 from "node:path";
import * as import_electron_log12 from "electron-log";
import { officeExeFor, preferDirectLaunch } from "./availability";
import { SW_HIDE, SW_SHOW, clientOrigin, clientSize, clipToContent, currentThreadFocusedHwnd, findEmbeddedOfficeWindow, focusOfficeWindow, foregroundWindow, frameInsets, getClass, getTitle, isRealOfficeWindow, isStillEmbedded, isWindow, isWindowVisible, listTopLevelWindows, officeThreadFocusedHwnd, raiseAbove, removeWindowDecoration, rootWindowOf, setOwner, setParent, setWindowPos, showWindow, toHwnd, toPtr, windowBelongsToProcess, windowRect } from "./win32";
import { ldcWordPapers, ldcWordPapersKruti } from "./scoring/questionSets/ldcWordPapers.generated";
import { modelPapers, modelPapersKruti } from "./scoring/questionSets/modelPapers.generated";
import { excelRssbLdc02 } from "./scoring/questionSets/excel-rssb-ldc-02";
import { excelRssbLdc03, total } from "./scoring/questionSets/excel-rssb-ldc-03";
import { excelRssbLdc04 } from "./scoring/questionSets/excel-rssb-ldc-04";
import { excelRssbLdc05 } from "./scoring/questionSets/excel-rssb-ldc-05";
import { excelRssbLdc06 } from "./scoring/questionSets/excel-rssb-ldc-06";
import { excelSet01 } from "./scoring/questionSets/excel-set-01";
import { excelRssbLdc01 } from "./scoring/questionSets/excel-rssb-ldc-01";
import { OFFICE_IMAGE, classifyFault, findForeignOfficePids, killOfficePid, splitOfficePidsByVisibility } from "./diagnose";
import { WordChannel } from "./wordChannel";
import { recordDiagnostic } from "./../diagnostics";
import { buildEvaluateCommand } from "./evaluateCommand";
import { wordComStateToEfficiencyState } from "./wordComTranslate";
import { scoring_exports } from "./scoring/index";
import { TOPIC_LABELS, topicOf } from "./scoring/topics";
import { text } from "./../examTiming";
import { evaluateExcelQuestionSet } from "./scoring/excelEvaluate";
import { evaluateQuestionSet, integrityReport } from "./scoring/evaluate";
import { VITE_DEV_SERVER_URL } from "./../../shared/constants";
function officeExeArgs(appName) {
  const exe = officeExeFor(appName);
  return exe ? ["-OfficeExe", exe] : [];
}
var QUESTION_PANEL_WIDTH = 320;
var FALLBACK_CAPTION_PX = 56;
var BOTTOM_OVERSHOOT = 4;
var SESSION_TITLE_BAR_PX = 34;
var OFFICE_TOP_PAD = 6;
var GRACEFUL_QUIT_TIMEOUT_MS = 5e3;
var LAUNCH_TIMEOUT_MS = 6e4;
var PANEL_FOCUS_GRACE_MS = 400;
var sessionWindow = null;
var active = null;
var lastPanelInteractionAt = 0;
var panelHasDomFocus = false;
var regionApplyCount = 0;
var captionCache = /* @__PURE__ */ new Map();
var fileTabCache = /* @__PURE__ */ new Map();
var tabRowCache = /* @__PURE__ */ new Map();
var insetCache = /* @__PURE__ */ new Map();
var METRICS_VERSION = 2;
function metricsFilePath() {
  return (0, import_node_path14.join)(import_electron12.app.getPath("userData"), "efficiency-metrics.json");
}
function currentScaleFactor() {
  try {
    const target2 = sessionWindow ?? import_electron12.BrowserWindow.getAllWindows()[0];
    const bounds = target2 == null ? void 0 : target2.getBounds();
    return (bounds ? import_electron12.screen.getDisplayMatching(bounds) : import_electron12.screen.getPrimaryDisplay()).scaleFactor || 1;
  } catch {
    return 1;
  }
}
function loadPersistedMetrics() {
  try {
    const file = metricsFilePath();
    if (!(0, import_node_fs12.existsSync)(file)) return;
    const data = JSON.parse((0, import_node_fs12.readFileSync)(file, "utf8"));
    if (data.version !== METRICS_VERSION) return;
    if (data.scaleFactor !== currentScaleFactor()) return;
    for (const [k, v] of Object.entries(data.caption ?? {})) captionCache.set(k, v);
    for (const [k, v] of Object.entries(data.fileTab ?? {})) fileTabCache.set(k, v);
    for (const [k, v] of Object.entries(data.tabRow ?? {})) tabRowCache.set(k, v);
    for (const [k, v] of Object.entries(data.insets ?? {})) insetCache.set(k, v);
    import_electron_log12.default.info("[efficiency] restored cached window metrics:", JSON.stringify(data.caption));
  } catch (err) {
    import_electron_log12.default.warn("[efficiency] could not read cached metrics (will re-measure):", err.message);
  }
}
function savePersistedMetrics() {
  try {
    const data = {
      version: METRICS_VERSION,
      scaleFactor: currentScaleFactor(),
      caption: Object.fromEntries(captionCache),
      fileTab: Object.fromEntries(fileTabCache),
      tabRow: Object.fromEntries(tabRowCache),
      insets: Object.fromEntries(insetCache)
    };
    (0, import_node_fs12.writeFileSync)(metricsFilePath(), JSON.stringify(data), "utf8");
  } catch {
  }
}
function resourcePaths() {
  const base = import_electron12.app.isPackaged ? (0, import_node_path14.join)(process.resourcesPath, "efficiency") : (0, import_node_path14.join)(import_electron12.app.getAppPath(), "resources", "efficiency");
  return {
    scriptPath: (0, import_node_path14.join)(base, "launch-office.ps1"),
    sessionDir: process.windowsStore ? (0, import_node_path14.join)(import_electron12.app.getPath("temp"), "TypingWale-efficiency-sessions") : (0, import_node_path14.join)(import_electron12.app.getPath("userData"), "efficiency-sessions")
  };
}
function fallbackSessionRoots() {
  const roots = [import_electron12.app.getPath("temp")];
  if (process.env.PUBLIC) roots.push((0, import_node_path14.join)(process.env.PUBLIC, "Documents"));
  if (process.env.USERPROFILE) roots.push((0, import_node_path14.join)(process.env.USERPROFILE, "Documents"));
  return roots;
}
var SESSION_FILE_PATTERN = /^~?\$?session-[0-9a-f]{8}/i;
function sweepExamContent(reason) {
  const { sessionDir } = resourcePaths();
  const appData = process.env.APPDATA || "";
  const localAppData = process.env.LOCALAPPDATA || "";
  const targets = [
    sessionDir,
    (0, import_node_path14.join)(appData, "Microsoft", "Word"),
    (0, import_node_path14.join)(appData, "Microsoft", "Excel"),
    (0, import_node_path14.join)(appData, "Microsoft", "Office", "UnsavedFiles"),
    (0, import_node_path14.join)(localAppData, "Microsoft", "Office", "UnsavedFiles"),
    // RECENT-DOCUMENT lists. Found on a real machine 2026-08-09: Office and Windows
    // each write a .lnk here for every document opened, so the candidate's own Word
    // listed our exam files by name and offered to reopen them. Opening with
    // AddToRecentFiles/AddToMru = false now prevents the entry being created at
    // all; these stay swept as a safety net for anything a force-kill stranded.
    (0, import_node_path14.join)(appData, "Microsoft", "Office", "Recent"),
    (0, import_node_path14.join)(appData, "Microsoft", "Windows", "Recent"),
    // THE FALLBACK FOLDERS. When the session folder cannot be opened, the launcher copies the
    // paper to %TEMP%, Public Documents or Documents and opens it there — and until now nothing
    // ever removed those copies, so exam papers accumulated in the candidate's own Documents.
    // Pattern-matched like every shared folder here: only session-<8 hex> files are touched.
    ...fallbackSessionRoots()
  ];
  let removed = 0;
  for (const dir of targets) {
    if (!dir || !(0, import_node_fs12.existsSync)(dir)) continue;
    let entries;
    try {
      entries = (0, import_node_fs12.readdirSync)(dir);
    } catch {
      continue;
    }
    for (const name of entries) {
      if (dir !== sessionDir && !SESSION_FILE_PATTERN.test(name)) continue;
      try {
        (0, import_node_fs12.unlinkSync)((0, import_node_path14.join)(dir, name));
        removed++;
      } catch {
      }
    }
  }
  if (removed > 0) import_electron_log12.default.info(`[efficiency] cleaned up ${removed} leftover exam file(s) [${reason}]`);
  return removed;
}
function pidFilePath() {
  return (0, import_node_path14.join)(import_electron12.app.getPath("userData"), "efficiency-helper.pid");
}
function recordHelperPid(pid) {
  try {
    (0, import_node_fs12.mkdirSync)(import_electron12.app.getPath("userData"), { recursive: true });
    let pids = [];
    try {
      const raw = (0, import_node_fs12.readFileSync)(pidFilePath(), "utf8").trim();
      if (raw.startsWith("[")) pids = JSON.parse(raw);
      else if (raw) pids = [Number(raw)];
    } catch {
    }
    if (!pids.includes(pid)) pids.push(pid);
    (0, import_node_fs12.writeFileSync)(pidFilePath(), JSON.stringify(pids.slice(-20)), "utf8");
  } catch (err) {
    import_electron_log12.default.warn("[efficiency] could not record helper pid:", err);
  }
}
function clearHelperPid() {
  try {
    if ((0, import_node_fs12.existsSync)(pidFilePath())) (0, import_node_fs12.unlinkSync)(pidFilePath());
  } catch {
  }
}
function reapOrphanedHelper() {
  const file = pidFilePath();
  if (!(0, import_node_fs12.existsSync)(file)) return;
  let pids = [];
  try {
    const raw = (0, import_node_fs12.readFileSync)(file, "utf8").trim();
    pids = raw.startsWith("[") ? JSON.parse(raw) : [Number(raw)];
  } catch {
  }
  clearHelperPid();
  const live = new Set(
    [warmHelper == null ? void 0 : warmHelper.pid, active == null ? void 0 : active.pid].filter((p) => typeof p === "number" && p > 0)
  );
  let reaped = 0;
  for (const pid of pids) {
    if (!pid || !Number.isFinite(pid)) continue;
    if (live.has(pid)) continue;
    try {
      const out = (0, import_node_child_process6.execFileSync)("tasklist", ["/FI", `PID eq ${pid}`, "/NH"], { encoding: "utf8", windowsHide: true });
      if (!/WINWORD\.EXE|EXCEL\.EXE/i.test(out)) continue;
      (0, import_node_child_process6.execFileSync)("taskkill", ["/PID", String(pid), "/F"], { stdio: "ignore", windowsHide: true });
      reaped += 1;
    } catch {
    }
  }
  if (reaped > 0) import_electron_log12.default.info(`[efficiency] reaped ${reaped} orphaned Office process(es) from previous runs`);
}
function computeOfficeRect(insets, captionPx, fileTabPx = 0, tabRowPx = 0) {
  if (!sessionWindow) return null;
  const parentPtr = toPtr(sessionWindow.getNativeWindowHandle().readBigUInt64LE(0));
  const client = clientSize(parentPtr);
  if (!client) return null;
  const scale = import_electron12.screen.getDisplayMatching(sessionWindow.getBounds()).scaleFactor || 1;
  const panelWidth = Math.round(QUESTION_PANEL_WIDTH * scale);
  const officeWidth = Math.max(0, client.width - panelWidth);
  const topClip = captionPx > 0 ? captionPx : insets.top;
  const fileTab = fileTabPx > insets.left && tabRowPx > topClip && tabRowPx - topClip < 200 ? { right: fileTabPx, bottom: tabRowPx } : null;
  const topOffset = Math.round((SESSION_TITLE_BAR_PX + OFFICE_TOP_PAD) * scale);
  return {
    // Shifted so the first VISIBLE pixel -- the ribbon itself, not the invisible
    // resize border -- lands exactly on the panel's edge.
    x: panelWidth - insets.left,
    // Pushed down by our title bar plus a small gap; the height shrinks by the same
    // amount so the bottom edge does not move.
    y: -topClip + topOffset,
    w: officeWidth + insets.left + insets.right,
    h: client.height + insets.bottom + topClip + BOTTOM_OVERSHOOT - topOffset,
    topClip,
    fileTab,
    panelWidth,
    client
  };
}
function syncOfficeBounds(force = false) {
  if (!active || active.officeHidden || !sessionWindow) return;
  const fileTabPx = active.fileTabPx;
  const rect = computeOfficeRect(active.insets, active.captionPx, fileTabPx, active.tabRowPx);
  if (!rect) return;
  const hole = rect.fileTab ? `${rect.fileTab.right}x${rect.fileTab.bottom}` : "none";
  const docked = isDocked(active.appName);
  const pos = docked ? toScreen(rect) : rect;
  if (!pos) return;
  const signature = `${pos.x},${pos.y},${rect.w},${rect.h},${rect.topClip},${hole}`;
  if (!force && signature === active.lastRectSignature) return;
  active.lastRectSignature = signature;
  setWindowPos(active.ptr, pos.x, pos.y, rect.w, rect.h);
  const regionSignature = `${rect.w},${rect.h},${rect.topClip},${hole},${active.insets.left},${active.insets.right},${active.insets.bottom}`;
  if (!force && regionSignature === active.lastRegionSignature) return;
  active.lastRegionSignature = regionSignature;
  regionApplyCount += 1;
  import_electron_log12.default.info(`[efficiency] applying window region (#${regionApplyCount}): ${regionSignature} at ${pos.x},${pos.y}${docked ? " [docked]" : ""}`);
  clipToContent(active.ptr, active.insets, rect.topClip, rect.w, rect.h, rect.fileTab);
}
async function measureCaptionHeight(appName, ptr) {
  const cachedValue = captionCache.get(appName);
  if (cachedValue != null && fileTabCache.has(appName) && tabRowCache.has(appName)) return cachedValue;
  const wr = windowRect(ptr);
  if (!wr) return null;
  let tabTop = null;
  let tabLeft = null;
  let tabBottom = null;
  try {
    const payload = await active.channel.send("MEASURECHROME");
    const parts = String(payload).split(",");
    tabTop = Number(parts[0]);
    if (parts.length > 1) tabLeft = Number(parts[1]);
    if (parts.length > 2) tabBottom = Number(parts[2]);
  } catch (err) {
    import_electron_log12.default.warn("[efficiency] caption measurement failed, using fallback:", err.message);
    return null;
  }
  if (tabLeft != null && Number.isFinite(tabLeft) && tabBottom != null && Number.isFinite(tabBottom)) {
    const leftClip = tabLeft - wr.left;
    const rowBottom = tabBottom - wr.top;
    if (leftClip > 20 && leftClip < 200 && rowBottom > 20 && rowBottom < 200) {
      fileTabCache.set(appName, leftClip);
      tabRowCache.set(appName, rowBottom);
    } else {
      import_electron_log12.default.warn(`[efficiency] ignoring out-of-range ribbon measurement (File tab ${leftClip}px, tab row bottom ${rowBottom}px) -- File tab stays visible`);
    }
  }
  if (cachedValue != null) {
    savePersistedMetrics();
    return cachedValue;
  }
  if (!Number.isFinite(tabTop)) return null;
  const measured = tabTop - wr.top;
  if (measured < 20 || measured > 120) {
    import_electron_log12.default.warn(`[efficiency] ignoring out-of-range caption measurement (${measured}px)`);
    return null;
  }
  captionCache.set(appName, measured);
  savePersistedMetrics();
  return measured;
}
function questionSetsById() {
  return {
    // `template` names a ready-made document shipped in resources/efficiency/templates.
    // When present the launcher opens THAT file directly, so the passage is already
    // on screen -- no PREFILL round trip, and tables (which are slow and fragile to
    // build over COM) simply exist. Sets without one fall back to the blank locked
    // template plus PREFILL.
    // RSSB LDC papers in the real paper's shape (10 minutes, 25 marks), from
    // scripts/data/ldc-word-papers.mjs. Listed first: the exam is in December 2026.
    ...Object.fromEntries(ldcWordPapers.map((set, i) => {
      const file = `rssb-ldc-word-${String(i + 1).padStart(2, "0")}`;
      return [set.id, {
        set,
        appName: "Word",
        template: `${file}.docx`,
        krutiSet: ldcWordPapersKruti[i],
        krutiTemplate: `${file}-kd.docx`,
        devlysTemplate: `${file}-dl.docx`
      }];
    })),
    // The 20 supplied model papers. Each ships its own ready-made document, so the
    // passage and its table are on screen the moment Word opens -- no PREFILL round trip.
    ...Object.fromEntries(modelPapers.map((set, i) => [
      set.id,
      {
        set,
        appName: "Word",
        template: `model-paper-${String(i + 1).padStart(2, "0")}.docx`,
        krutiSet: modelPapersKruti[i],
        krutiTemplate: `model-paper-${String(i + 1).padStart(2, "0")}-kd.docx`,
        devlysTemplate: `model-paper-${String(i + 1).padStart(2, "0")}-dl.docx`
      }
    ])),
    // The RSSB LDC paper in the real English paper's shape first, as with Word.
    [excelRssbLdc02.id]: { set: excelRssbLdc02, appName: "Excel" },
    // Practice papers in the same shape (2026-11-03): easy, exam level, hard.
    [excelRssbLdc03.id]: { set: excelRssbLdc03, appName: "Excel" },
    [excelRssbLdc04.id]: { set: excelRssbLdc04, appName: "Excel" },
    [excelRssbLdc05.id]: { set: excelRssbLdc05, appName: "Excel" },
    [excelRssbLdc06.id]: { set: excelRssbLdc06, appName: "Excel" },
    [excelSet01.id]: { set: excelSet01, appName: "Excel" },
    [excelRssbLdc01.id]: { set: excelRssbLdc01, appName: "Excel" }
  };
}
var legacyFontCache;
function legacyHindiFont() {
  if (legacyFontCache !== void 0) return legacyFontCache;
  const installed = (name) => ["HKCU", "HKLM"].some((hive) => {
    try {
      const out = (0, import_node_child_process6.execFileSync)(
        "reg",
        ["query", `${hive}\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Fonts`, "/f", name],
        { encoding: "utf8", windowsHide: true, timeout: 5e3, stdio: ["ignore", "pipe", "ignore"] }
      );
      return out.toLowerCase().includes(name.toLowerCase());
    } catch {
      return false;
    }
  });
  legacyFontCache = installed("Kruti Dev 010") ? "Kruti Dev 010" : installed("DevLys 010") ? "DevLys 010" : null;
  return legacyFontCache;
}
function resolveTest(testId) {
  const entry = questionSetsById()[testId];
  if (!entry) throw new Error(`Unknown test: ${testId}`);
  return entry;
}
function startParagraphsFor(set) {
  return set.startDoc.content.map((node) => (node.content || []).map((t) => t.text || "").join(""));
}
var warmHelper = null;
var WARM_MAX_AGE_MS = 10 * 60 * 1e3;
var inEfficiencySection = false;
function noteEfficiencySection(active3) {
  inEfficiencySection = active3;
}
var warmDiscardTimer = null;
var warmIdleTimer = null;
function usageFlagPath() {
  return (0, import_node_path14.join)(import_electron12.app.getPath("userData"), "efficiency-used.flag");
}
function hasUsedEfficiency() {
  try {
    return (0, import_node_fs12.existsSync)(usageFlagPath());
  } catch {
    return false;
  }
}
function markEfficiencyUsed() {
  try {
    if (!(0, import_node_fs12.existsSync)(usageFlagPath())) (0, import_node_fs12.writeFileSync)(usageFlagPath(), "1", "utf8");
  } catch {
  }
}
function prewarmOffice(appName) {
  if (warmDiscardTimer) {
    clearTimeout(warmDiscardTimer);
    warmDiscardTimer = null;
    if (warmHelper && warmHelper.appName === appName) {
      import_electron_log12.default.info("[efficiency] reusing the warm instance that was about to be discarded");
      return;
    }
  }
  if (active) return;
  if (warmHelper) {
    if (warmHelper.appName === appName) return;
    import_electron_log12.default.info(`[efficiency] switching the warm instance from ${warmHelper.appName} to ${appName}`);
    discardWarmOffice(`warming ${appName} instead`, 0, true);
  }
  const { scriptPath, sessionDir } = resourcePaths();
  if (!(0, import_node_fs12.existsSync)(scriptPath)) return;
  if (appName === "Word" && process.platform === "win32" && officeLaunchInFlight === null) {
    try {
      reapOrphanedHelper();
      const foreign = findForeignOfficePids("Word", []);
      if (foreign.length > 0) {
        const { headless, windowed } = splitOfficePidsByVisibility(foreign);
        headless.forEach(killOfficePid);
        if (windowed.length > 0) {
          import_electron_log12.default.info("[efficiency] pre-warm skipped: the user has Word open");
          return;
        }
      }
    } catch (err) {
      import_electron_log12.default.warn("[efficiency] pre-warm pre-check failed (continuing):", err.message);
    }
  }
  try {
    const child = (0, import_node_child_process6.spawn)("powershell", [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      scriptPath,
      "-App",
      appName,
      "-SessionDir",
      sessionDir,
      "-Prewarm",
      ...officeExeArgs(appName)
    ], { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    const channel = new WordChannel(child, (...args) => import_electron_log12.default.info(...args));
    let resolveReady;
    const ready = new Promise((res) => {
      resolveReady = res;
    });
    const helper = { appName, channel, pid: null, ready, isReady: false, startedAt: Date.now() };
    channel.onUntaggedLine = (line) => {
      const p = /^PID=(\d+)$/.exec(line);
      if (p) {
        helper.pid = Number(p[1]);
        if (helper.pid > 0) recordHelperPid(helper.pid);
        return;
      }
      if (line === "APPREADY") {
        import_electron_log12.default.info(`[efficiency] ${appName} warm and waiting (${Date.now() - helper.startedAt}ms)`);
        helper.isReady = true;
        resolveReady();
      }
    };
    channel.onClosed = () => {
      if (warmHelper === helper) warmHelper = null;
    };
    warmHelper = helper;
    import_electron_log12.default.info(`[efficiency] pre-warming ${appName}`);
    warmIdleTimer = setTimeout(() => {
      warmIdleTimer = null;
      if (warmHelper !== helper) return;
      discardWarmOffice("unused for too long");
      if (inEfficiencySection) {
        import_electron_log12.default.info("[efficiency] warm instance aged out while still in the section -- replacing it");
        prewarmOffice(appName);
      }
    }, WARM_MAX_AGE_MS);
  } catch (err) {
    import_electron_log12.default.warn("[efficiency] pre-warm failed (will cold start instead):", err.message);
  }
}
function clearWarmTimers() {
  if (warmDiscardTimer) {
    clearTimeout(warmDiscardTimer);
    warmDiscardTimer = null;
  }
  if (warmIdleTimer) {
    clearTimeout(warmIdleTimer);
    warmIdleTimer = null;
  }
}
function discardWarmOffice(reason, graceMs = 0, immediate = false) {
  var _a, _b;
  if (!warmHelper) return;
  if (immediate) {
    clearWarmTimers();
    const helper2 = warmHelper;
    warmHelper = null;
    import_electron_log12.default.info(`[efficiency] force-discarding warm Office (${reason})`);
    try {
      (_a = helper2.channel.child.stdin) == null ? void 0 : _a.end();
    } catch {
    }
    try {
      helper2.channel.child.kill();
    } catch {
    }
    if (helper2.pid) {
      try {
        (0, import_node_child_process6.execFileSync)("taskkill", ["/PID", String(helper2.pid), "/T", "/F"], { stdio: "ignore", windowsHide: true });
      } catch {
      }
    }
    return;
  }
  if (graceMs > 0) {
    if (warmDiscardTimer) return;
    import_electron_log12.default.info(`[efficiency] warm Office will be discarded in ${graceMs}ms (${reason})`);
    warmDiscardTimer = setTimeout(() => {
      warmDiscardTimer = null;
      discardWarmOffice(reason);
    }, graceMs);
    return;
  }
  clearWarmTimers();
  import_electron_log12.default.info(`[efficiency] discarding warm Office (${reason})`);
  const helper = warmHelper;
  warmHelper = null;
  try {
    (_b = helper.channel.child.stdin) == null ? void 0 : _b.end();
  } catch {
  }
  setTimeout(() => {
    try {
      if (!helper.channel.child.killed) helper.channel.child.kill();
    } catch {
    }
    if (helper.pid && killOfficePid(helper.pid)) {
      import_electron_log12.default.info("[efficiency] warm Office survived its QUIT -- terminated pid", helper.pid);
    }
  }, 3e3);
}
function reportStage(stage) {
  sessionWindow == null ? void 0 : sessionWindow.webContents.send("efficiency:launch-stage", stage);
}
var lastFault = null;
function getLastFault() {
  return lastFault;
}
var launchingApp = null;
function sendFault(err, extra = "") {
  const fault = classifyFault(err, extra);
  fault.appName = (active == null ? void 0 : active.appName) ?? launchingApp ?? "Word";
  lastFault = fault;
  if (["word-refused", "excel-refused", "word-did-not-start", "launch-timeout", "word-not-installed", "office-not-microsoft"].includes(fault.code)) {
    void preferDirectLaunch(fault.appName).then((switched) => {
      if (switched) import_electron_log12.default.info(`[efficiency] ${fault.appName}: switching to direct launch for the next attempt`);
    }).catch(() => {
    });
  }
  import_electron_log12.default.error(`[efficiency] fault ${fault.code}:`, fault.detail);
  recordDiagnostic({
    area: "efficiency",
    faultCode: fault.code,
    message: fault.detail,
    extra: { canRetry: String(fault.canRetry), appName: (active == null ? void 0 : active.appName) ?? "none" }
  });
  if (sessionWindow && !sessionWindow.isDestroyed()) {
    sessionWindow.webContents.send("efficiency:session-broken", fault);
  }
}
function launcherReparents(_appName) {
  return false;
}
function isDocked(_appName) {
  return true;
}
var DOCK_WATCH_MS = 250;
var dockWatchTimer = null;
function startDockWatch() {
  stopDockWatch();
  dockWatchTimer = setInterval(() => {
    if (!active || !sessionWindow || active.officeHidden || !isDocked(active.appName)) return;
    if (!isWindow(active.ptr)) {
      void recoverDockedWindow();
      return;
    }
    const want = computeOfficeRect(active.insets, active.captionPx, active.fileTabPx, active.tabRowPx);
    if (!want) return;
    const pos = toScreen(want);
    const now2 = windowRect(active.ptr);
    if (!pos || !now2) return;
    if (now2.left === pos.x && now2.top === pos.y && now2.right - now2.left === want.w && now2.bottom - now2.top === want.h) return;
    setWindowPos(active.ptr, pos.x, pos.y, want.w, want.h);
  }, DOCK_WATCH_MS);
}
function stopDockWatch() {
  if (dockWatchTimer) {
    clearInterval(dockWatchTimer);
    dockWatchTimer = null;
  }
}
var dockRecovering = false;
async function recoverDockedWindow() {
  if (!active || !sessionWindow || dockRecovering) return;
  dockRecovering = true;
  const appName = active.appName;
  try {
    import_electron_log12.default.warn(`[efficiency] docked ${appName} window is gone -- looking for a replacement`);
    const payload = await active.channel.send("FINDWINDOWS").catch(() => "");
    if (!active || !sessionWindow || sessionWindow.isDestroyed()) return;
    let found = null;
    for (const raw of String(payload).split(",").filter(Boolean)) {
      const cand = toPtr(BigInt(raw));
      if (isRealOfficeWindow(cand, active.appName)) {
        found = cand;
        break;
      }
    }
    if (!found) {
      sendFault(new Error(`Lost connection to Microsoft ${appName} (its window closed)`));
      return;
    }
    active.ptr = found;
    active.hwnd = toHwnd(found);
    active.lastRectSignature = void 0;
    active.lastRegionSignature = void 0;
    active.insets = frameInsets(found) ?? active.insets;
    setOwner(found, toPtr(sessionWindow.getNativeWindowHandle().readBigUInt64LE(0)));
    removeWindowDecoration(found);
    syncOfficeBounds(true);
    showWindow(found, SW_SHOW);
    raiseOfficeAboveSession();
    import_electron_log12.default.info(`[efficiency] adopted ${appName}'s replacement window`);
  } finally {
    dockRecovering = false;
  }
}
function raiseOfficeAboveSession() {
  if (!active || !sessionWindow || !isDocked(active.appName)) return;
  const parentPtr = toPtr(sessionWindow.getNativeWindowHandle().readBigUInt64LE(0));
  raiseAbove(active.ptr, parentPtr);
}
function toScreen(rect) {
  if (!sessionWindow) return null;
  const parentPtr = toPtr(sessionWindow.getNativeWindowHandle().readBigUInt64LE(0));
  const origin = clientOrigin(parentPtr);
  return origin ? { x: origin.x + rect.x, y: origin.y + rect.y } : null;
}
async function launchHelper(appName, template) {
  const warmPid = (warmHelper == null ? void 0 : warmHelper.pid) ?? null;
  const hadWarm = warmHelper !== null;
  officeLaunchInFlight = appName;
  try {
    try {
      return await launchHelperOnce(appName, template);
    } catch (err) {
      if (!hadWarm) throw err;
      import_electron_log12.default.warn("[efficiency] warm launch failed -- retrying with a cold start:", err.message);
      warmHelper = null;
      if (warmPid) killOfficePid(warmPid);
      return await launchHelperOnce(appName, template);
    }
  } finally {
    officeLaunchInFlight = null;
  }
}
async function launchHelperOnce(appName, template) {
  var _a;
  const { scriptPath, sessionDir } = resourcePaths();
  if (!(0, import_node_fs12.existsSync)(scriptPath)) {
    throw new Error(`Efficiency launcher script is missing: ${scriptPath}`);
  }
  const parentHwnd = sessionWindow.getNativeWindowHandle().readBigUInt64LE(0);
  const insets = insetCache.get(appName) ?? { left: 8, top: 8, right: 8, bottom: 8 };
  const caption = captionCache.get(appName) ?? FALLBACK_CAPTION_PX;
  const seedFileTab = appName === "Excel" ? 0 : fileTabCache.get(appName) ?? 0;
  const rect = computeOfficeRect(insets, caption, seedFileTab, tabRowCache.get(appName) ?? 0) ?? { x: 0, y: -caption, w: 800, h: 600 };
  let channel;
  const warm = warmHelper;
  const warmUsable = warm && warm.appName === appName && !warm.channel.isDead && Date.now() - warm.startedAt < WARM_MAX_AGE_MS;
  if (warm && warmUsable) {
    warmHelper = null;
    clearWarmTimers();
    channel = warm.channel;
    if (!warm.isReady) reportStage("engine");
    await Promise.race([
      warm.ready,
      new Promise((_, rej) => setTimeout(() => rej(new Error("warm instance never became ready")), LAUNCH_TIMEOUT_MS))
    ]).catch((err) => {
      throw err;
    });
    import_electron_log12.default.info(`[efficiency] using warm ${appName} instance`);
    reportStage("document");
    const openParent = launcherReparents(appName) ? parentHwnd : 0n;
    (_a = channel.child.stdin) == null ? void 0 : _a.write(`OPEN ${openParent} ${rect.x} ${rect.y} ${rect.w} ${rect.h} ${template ?? "-"}
`);
  } else {
    if (warm) discardWarmOffice("wrong app or stale", 0, true);
    reportStage("engine");
    const child = (0, import_node_child_process6.spawn)("powershell", [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      scriptPath,
      "-App",
      appName,
      "-SessionDir",
      sessionDir,
      ...officeExeArgs(appName),
      // EXCEL IS REPARENTED FROM NODE, NOT FROM POWERSHELL. See nodeReparents().
      // Omitting -ParentHwnd leaves the launcher's `elseif ($ParentHwnd -ne 0)`
      // branch unentered, so the window stays top-level and hidden until we
      // SetParent it ourselves, from the thread that owns the parent window.
      ...launcherReparents(appName) ? ["-ParentHwnd", parentHwnd.toString()] : [],
      "-OffX",
      String(rect.x),
      "-OffY",
      String(rect.y),
      "-EmbedW",
      String(rect.w),
      "-EmbedH",
      String(rect.h),
      ...template ? ["-Template", template] : []
    ], { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    channel = new WordChannel(child, (...args) => import_electron_log12.default.info(...args));
  }
  return new Promise((resolve3, reject) => {
    let settled = false;
    const finish = (fn, arg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(arg);
    };
    const timer = setTimeout(() => {
      channel.destroy(new Error("launch timed out"));
      finish(reject, new Error(`Microsoft ${appName} did not finish opening within ${LAUNCH_TIMEOUT_MS / 1e3}s`));
    }, LAUNCH_TIMEOUT_MS);
    let hwnd = null;
    let pid = null;
    channel.onUntaggedLine = (line) => {
      const h = /^HWND=(\d+)$/.exec(line);
      const p = /^PID=(\d+)$/.exec(line);
      if (h) hwnd = h[1];
      if (p) pid = p[1];
      if (hwnd && pid) {
        channel.onUntaggedLine = null;
        finish(resolve3, { hwnd: BigInt(hwnd), pid: Number(pid), channel });
      }
    };
    channel.onClosed = (err) => finish(reject, err);
  });
}
async function killActiveSession() {
  stopFocusWatchdog();
  stopDockWatch();
  if (!active) return;
  const dying = active;
  active = null;
  const exited = await new Promise((resolve3) => {
    let done = false;
    const finish = (v) => {
      if (!done) {
        done = true;
        resolve3(v);
      }
    };
    dying.channel.child.once("exit", () => finish(true));
    dying.channel.requestQuit();
    setTimeout(() => finish(false), GRACEFUL_QUIT_TIMEOUT_MS);
  });
  dying.channel.destroy(new Error("Session was closed"));
  if (!exited) {
    import_electron_log12.default.warn("[efficiency] graceful QUIT timed out -- force-killing helper", dying.pid);
    try {
      dying.channel.child.kill();
    } catch {
    }
    try {
      (0, import_node_child_process6.execFileSync)("taskkill", ["/PID", String(dying.pid), "/F"], { stdio: "ignore", windowsHide: true });
    } catch {
    }
    sweepExamContent("after force-kill");
  }
  if (dying.pid > 0 && killOfficePid(dying.pid)) {
    import_electron_log12.default.info("[efficiency] Office survived its QUIT -- terminated pid", dying.pid);
    sweepExamContent("after office force-kill");
  }
  clearHelperPid();
}
var lastScreenRefreshAt = 0;
var SCREEN_REFRESH_THROTTLE_MS = 500;
function requestScreenRefresh() {
  if (!active || active.officeHidden) return;
  const now2 = Date.now();
  if (now2 - lastScreenRefreshAt < SCREEN_REFRESH_THROTTLE_MS) return;
  lastScreenRefreshAt = now2;
  if (active.appName !== "Word") return;
  if (active.appName !== "Word") return;
  active.channel.send("REFRESH").catch(() => {
  });
}
function revealOffice(ptr) {
  showWindow(ptr, SW_SHOW);
}
async function reassertEmbed(force = false) {
  if (!active || !sessionWindow || active.officeHidden) return;
  const parentHwnd = sessionWindow.getNativeWindowHandle().readBigUInt64LE(0);
  if (isDocked(active.appName)) {
    syncOfficeBounds();
    raiseOfficeAboveSession();
    if (force) {
      const sincePanel = lastPanelInteractionAt ? Date.now() - lastPanelInteractionAt : null;
      const panelBusy = panelHasDomFocus || sincePanel !== null && sincePanel <= PANEL_FOCUS_GRACE_MS;
      if (!panelBusy) focusOfficeWindow(active.ptr, active.appName);
    }
    return;
  }
  if (isStillEmbedded(active.ptr, parentHwnd)) {
    syncOfficeBounds();
    if (force) panelHasDomFocus = false;
    const sincePanel = lastPanelInteractionAt ? Date.now() - lastPanelInteractionAt : null;
    const panelBusy = panelHasDomFocus || sincePanel !== null && sincePanel <= PANEL_FOCUS_GRACE_MS;
    if (!panelBusy) focusOfficeWindow(active.ptr, active.appName);
    if (force) requestScreenRefresh();
    return;
  }
  import_electron_log12.default.warn(`[efficiency] ${active.appName} is no longer correctly embedded -- attempting repair`);
  const parentPtr = toPtr(parentHwnd);
  let found = findEmbeddedOfficeWindow(parentPtr, active.appName);
  if (!found) {
    const payload = await active.channel.send("FINDWINDOWS").catch(() => "");
    for (const raw of String(payload).split(",").filter(Boolean)) {
      const cand = toPtr(BigInt(raw));
      if (isRealOfficeWindow(cand, active.appName)) {
        found = cand;
        break;
      }
    }
    if (found) setParent(found, parentPtr);
  }
  if (!active || !sessionWindow || sessionWindow.isDestroyed()) {
    import_electron_log12.default.info("[efficiency] session went away during repair -- nothing to reattach");
    return;
  }
  if (!found) {
    sendFault(new Error(`Lost connection to Microsoft ${active.appName} (window could not be reattached)`));
    return;
  }
  active.ptr = found;
  active.hwnd = toHwnd(found);
  syncOfficeBounds();
  revealOffice(active.ptr);
  focusOfficeWindow(active.ptr, active.appName);
  import_electron_log12.default.info(`[efficiency] ${active.appName} re-embedded successfully`);
}
function stopFocusWatchdog() {
}
function startFocusWatchdog() {
}
function sessionIsForeground(ourHwnd) {
  const fg = foregroundWindow();
  if (fg === 0n) return false;
  if (fg === ourHwnd) return true;
  if (rootWindowOf(fg) === ourHwnd) return true;
  return active ? windowBelongsToProcess(fg, active.pid) : false;
}
function dumpDiagnostics() {
  try {
    if (!sessionWindow || sessionWindow.isDestroyed()) return;
    const ourHwnd = sessionWindow.getNativeWindowHandle().readBigUInt64LE(0);
    const fg = foregroundWindow();
    const officeFocus = active ? officeThreadFocusedHwnd(active.ptr) : 0n;
    const ourFocus = currentThreadFocusedHwnd();
    import_electron_log12.default.info("[efficiency][diag] ---------------- window state ----------------");
    const mine = sessionIsForeground(ourHwnd);
    if (fg !== 0n) {
      const fgPtr = toPtr(fg);
      import_electron_log12.default.info(`[efficiency][diag] foreground window: class=${getClass(fgPtr)} title="${getTitle(fgPtr)}" root=0x${rootWindowOf(fg).toString(16)}`);
    }
    import_electron_log12.default.info(`[efficiency][diag] ours=0x${ourHwnd.toString(16)} foreground=0x${fg.toString(16)} ${mine ? "(the session IS foreground)" : "(another app is foreground)"}${fg !== ourHwnd && mine ? " [via the embedded Office window]" : ""}`);
    import_electron_log12.default.info(`[efficiency][diag] officeThreadFocus=0x${officeFocus.toString(16)} ourThreadFocus=0x${ourFocus.toString(16)} panelHasDomFocus=${panelHasDomFocus}`);
    import_electron_log12.default.info(`[efficiency][diag] watchdog would ${officeFocus !== 0n && ourFocus === 0n ? "stay QUIET" : "FIRE"}`);
    if (active) {
      import_electron_log12.default.info(`[efficiency][diag] office hwnd=0x${active.hwnd.toString(16)} embedded=alive=${isWindow(active.ptr)} visible=${isWindowVisible(active.ptr)} hidden=${active.officeHidden} caption=${active.captionPx} insets=${JSON.stringify(active.insets)} rect=${active.lastRectSignature}`);
      const officeRect = windowRect(active.ptr);
      import_electron_log12.default.info(`[efficiency][diag] office window rect=${JSON.stringify(officeRect)}`);
    }
    const ours = sessionWindow.getBounds();
    const all = listTopLevelWindows();
    const ourIdx = all.findIndex((w) => w.hwnd === ourHwnd);
    const overlapping = all.slice(0, ourIdx === -1 ? 0 : ourIdx).filter((w) => {
      const r = w.rect;
      return r.right > ours.x && r.left < ours.x + ours.width && r.bottom > ours.y && r.top < ours.y + ours.height;
    });
    import_electron_log12.default.info(`[efficiency][diag] ${overlapping.length} visible window(s) ABOVE us overlapping our bounds:`);
    for (const w of overlapping.slice(0, 12)) {
      import_electron_log12.default.info(`[efficiency][diag]   pid=${w.pid} class=${w.cls} title="${w.title}" rect=(${w.rect.left},${w.rect.top},${w.rect.right},${w.rect.bottom})`);
    }
    import_electron_log12.default.info("[efficiency][diag] ----------------------------------------------");
    const msg = `Diagnostics written to the log (${overlapping.length} window(s) above us)`;
    sessionWindow.webContents.executeJavaScript(`(() => {
      const el = document.createElement('div');
      el.textContent = ${JSON.stringify(msg)};
      el.style.cssText = 'position:fixed;left:8px;bottom:8px;width:304px;z-index:99999;' +
        'background:#111827;color:#fff;font:11px system-ui;padding:8px 10px;border-radius:6px;opacity:.95';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    })()`).catch(() => {
    });
  } catch (err) {
    import_electron_log12.default.warn("[efficiency][diag] failed:", err.message);
  }
}
function waitForPanelPainted(timeoutMs = 1500) {
  return new Promise((resolve3) => {
    let settled = false;
    const done = () => {
      if (!settled) {
        settled = true;
        import_electron12.ipcMain.off("efficiency:panel-painted", done);
        resolve3();
      }
    };
    import_electron12.ipcMain.once("efficiency:panel-painted", done);
    setTimeout(() => {
      if (!settled) import_electron_log12.default.warn("[efficiency] question panel never acked paint; revealing Office anyway");
      done();
    }, timeoutMs);
  });
}
function preflightOffice(appName) {
  if (process.platform !== "win32") return;
  if (appName !== "Word") return;
  if ((warmHelper == null ? void 0 : warmHelper.appName) === appName) return;
  if ((active == null ? void 0 : active.appName) === appName) return;
  if (officeLaunchInFlight === appName) return;
  reapOrphanedHelper();
  const image = OFFICE_IMAGE[appName];
  const foreign = findForeignOfficePids(appName, []);
  if (foreign.length === 0) return;
  import_electron_log12.default.warn(`[efficiency] pre-flight: ${foreign.length} foreign ${image} running (${foreign.join(", ")})`);
  const { headless, windowed } = splitOfficePidsByVisibility(foreign);
  if (headless.length > 0) {
    const killed = headless.filter(killOfficePid);
    import_electron_log12.default.info(`[efficiency] pre-flight: terminated ${killed.length} headless ${appName} orphan(s) (${killed.join(", ")})`);
  }
  if (windowed.length === 0) return;
  import_electron_log12.default.info(
    `[efficiency] pre-flight: ${windowed.length} ${appName} window(s) open (${windowed.join(", ")}) -- continuing; the launcher binds only to a process that did not exist before it started`
  );
}
var SessionAbandoned = class extends Error {
  constructor() {
    super("session window closed during launch");
  }
};
function assertSessionAlive() {
  if (!sessionWindow || sessionWindow.isDestroyed()) throw new SessionAbandoned();
}
async function startSession(testId) {
  var _a;
  if (!sessionWindow) throw new Error("No session window");
  const entry = resolveTest(testId);
  const { set, appName } = entry;
  const legacyFont = entry.krutiSet ? legacyHindiFont() : null;
  const kruti = !!legacyFont;
  const template = !kruti ? entry.template : legacyFont === "DevLys 010" ? entry.devlysTemplate : entry.krutiTemplate;
  const documentFont = kruti ? "kruti" : entry.krutiSet ? "unicode-no-kruti" : "unicode";
  launchingApp = appName;
  import_electron_log12.default.info(`[efficiency] starting ${appName} session for test`, testId);
  markEfficiencyUsed();
  preflightOffice(appName);
  const { hwnd, pid, channel } = await launchHelper(appName, template);
  assertSessionAlive();
  reportStage("finishing");
  recordHelperPid(pid);
  const ptr = toPtr(hwnd);
  active = {
    scoringSet: kruti ? { ...entry.krutiSet, krutiFont: legacyFont } : set,
    appName,
    testId,
    pid,
    ptr,
    hwnd,
    channel,
    insets: frameInsets(ptr),
    captionPx: captionCache.get(appName) ?? FALLBACK_CAPTION_PX,
    fileTabPx: fileTabCache.get(appName) ?? 0,
    tabRowPx: tabRowCache.get(appName) ?? 0,
    officeHidden: false,
    scored: false
  };
  channel.onClosed = (err) => {
    if (active && active.channel === channel && sessionWindow) {
      sendFault(err, channel.stderr);
    }
  };
  const payload = template ? null : appName === "Excel" ? `XL_PREFILL:${Buffer.from(JSON.stringify(set.startCells), "utf8").toString("base64")}` : `PREFILL:${Buffer.from(JSON.stringify(startParagraphsFor(set)), "utf8").toString("base64")}`;
  if (payload) await channel.send(payload);
  assertSessionAlive();
  if (appName === "Excel" && Array.isArray(set.startFormats) && set.startFormats.length) {
    await channel.send(`XL_FORMAT:${Buffer.from(JSON.stringify(set.startFormats), "utf8").toString("base64")}`);
    assertSessionAlive();
  }
  if (appName === "Excel" && set.autoFitColumns) {
    try {
      await channel.send("XL_AUTOFIT");
    } catch (err) {
      import_electron_log12.default.warn("[efficiency] column autofit failed:", err.message);
    }
    assertSessionAlive();
  }
  sessionWindow.setMinimizable(false);
  syncOfficeBounds();
  let lockdown = false;
  try {
    await channel.send("LOCKDOWN on");
    lockdown = true;
    import_electron_log12.default.info("[efficiency] exam mode applied at launch");
  } catch (err) {
    import_electron_log12.default.warn("[efficiency] exam mode could not be applied:", err.message);
  }
  assertSessionAlive();
  if (appName === "Word" && ((_a = active.scoringSet) == null ? void 0 : _a.changedTextZeroes)) {
    try {
      const raw = await channel.send(buildEvaluateCommand(active.scoringSet));
      active.baseline = wordComStateToEfficiencyState(JSON.parse(Buffer.from(raw, "base64").toString("utf8")), scoring_exports);
    } catch (err) {
      import_electron_log12.default.warn("[efficiency] could not read the untouched paper; changed-text rule off for this attempt:", err.message);
    }
    assertSessionAlive();
  }
  sessionWindow.webContents.send("efficiency:session-ready", {
    appName,
    testId,
    label: set.label,
    durationSec: set.durationSec,
    lockdown,
    documentFont,
    ...legacyFont ? { documentFontName: legacyFont } : {},
    questions: set.questions.map((q) => ({
      id: q.id,
      no: q.no,
      ...q.label ? { label: q.label } : {},
      marks: q.marks,
      // Its topic, in the paper's language, for the result's "weak topics" (scoring/topics.ts).
      topic: TOPIC_LABELS[topicOf(q)][set.language === "hindi" ? "hi" : "en"],
      // Show the task in the paper's OWN language. The 20 model papers are Hindi-only,
      // and sending `text.en` unconditionally showed an English string that, for those,
      // does not exist -- the panel would have rendered "undefined".
      text: set.language === "hindi" ? q.text.hi ?? q.text.en : q.text.en ?? q.text.hi,
      hint: q.hint ? set.language === "hindi" ? q.hint.hi ?? q.hint.en : q.hint.en ?? q.hint.hi : void 0
    }))
  });
  await waitForPanelPainted();
  assertSessionAlive();
  active.insets = frameInsets(ptr) ?? active.insets;
  setOwner(ptr, toPtr(sessionWindow.getNativeWindowHandle().readBigUInt64LE(0)));
  import_electron_log12.default.info("[efficiency] docked decoration:", removeWindowDecoration(ptr));
  syncOfficeBounds(true);
  showWindow(ptr, SW_SHOW);
  raiseOfficeAboveSession();
  focusOfficeWindow(ptr, appName);
  active.insets = frameInsets(ptr) ?? active.insets;
  syncOfficeBounds(true);
  startDockWatch();
  import_electron_log12.default.info(`[efficiency] ${appName} docked beside the panel; insets`, JSON.stringify(active.insets));
  startFocusWatchdog();
  const shownInsets = frameInsets(ptr);
  if (JSON.stringify(shownInsets) !== JSON.stringify(active.insets)) {
    active.insets = shownInsets;
    syncOfficeBounds();
  }
  insetCache.set(appName, active.insets);
  savePersistedMetrics();
  const measured = await measureCaptionHeight(appName, ptr);
  const measuredFileTab = fileTabCache.get(appName) ?? 0;
  const measuredTabRow = tabRowCache.get(appName) ?? 0;
  if (measuredFileTab !== active.fileTabPx || measuredTabRow !== active.tabRowPx) {
    active.fileTabPx = measuredFileTab;
    active.tabRowPx = measuredTabRow;
    syncOfficeBounds();
  }
  if (measured != null) {
    if (measured !== active.captionPx) {
      active.captionPx = measured;
      syncOfficeBounds();
    }
  } else {
    import_electron_log12.default.warn("[efficiency] caption not measurable; clipping by the window frame instead");
    active.captionPx = 0;
    syncOfficeBounds();
  }
}
async function submitSession() {
  if (!active || !sessionWindow) return;
  try {
    const { set, appName } = resolveTest(active.testId);
    const scoringSet = active.scoringSet ?? set;
    let result;
    if (appName === "Excel") {
      const payload = await active.channel.send("XL_EVALUATE");
      const sheetState = JSON.parse(Buffer.from(payload, "base64").toString("utf8"));
      result = evaluateExcelQuestionSet(sheetState, scoringSet);
    } else {
      const payload = await active.channel.send(buildEvaluateCommand(scoringSet));
      const comState = JSON.parse(Buffer.from(payload, "base64").toString("utf8"));
      const nowState = wordComStateToEfficiencyState(comState, scoring_exports);
      const integrity = active.baseline ? integrityReport(active.baseline, nowState, scoringSet) : void 0;
      if (integrity == null ? void 0 : integrity.changed.length) import_electron_log12.default.info("[efficiency] given text changed in", integrity.changed.join(", "));
      result = evaluateQuestionSet(nowState, scoringSet, integrity);
    }
    active.scored = true;
    showWindow(active.ptr, SW_HIDE);
    active.officeHidden = true;
    stopFocusWatchdog();
    sessionWindow.webContents.send("efficiency:score-result", {
      total: result.total,
      maxTotal: result.maxTotal,
      perQuestion: result.perQuestion.map((r) => {
        const q = set.questions.find((qq) => qq.id === r.questionId);
        const text2 = q ? set.language === "hindi" ? q.text.hi ?? q.text.en : q.text.en ?? q.text.hi : void 0;
        return { ...r, text: text2 ?? r.questionId };
      })
    });
  } catch (err) {
    import_electron_log12.default.error("[efficiency] scoring failed:", err);
    sessionWindow.webContents.send("efficiency:score-error", err.message);
  }
}
var lifecycleChain = Promise.resolve();
function runExclusive(name, fn) {
  lifecycleChain = lifecycleChain.then(async () => {
    try {
      await fn();
    } catch (err) {
      import_electron_log12.default.error(`[efficiency] ${name} failed:`, err);
    }
  });
  return lifecycleChain;
}
var hiddenMainWindow = null;
function restoreMainWindow() {
  if (hiddenMainWindow && !hiddenMainWindow.isDestroyed()) {
    hiddenMainWindow.show();
    hiddenMainWindow.focus();
  }
  hiddenMainWindow = null;
}
var requestedTestId = null;
var officeLaunchInFlight = null;
function openEfficiencySession(parent, testId) {
  if (sessionWindow && !sessionWindow.isDestroyed()) {
    sessionWindow.focus();
    return;
  }
  requestedTestId = testId;
  lastFault = null;
  sessionWindow = new import_electron12.BrowserWindow({
    show: false,
    // Frameless: the OS frame is itself what leaves a visible gap around the
    // embedded window, and the embed needs to reach the very edge.
    frame: false,
    /*
     * The DARK shell colour, not the panel's near-white.
     *
     * This is what Windows paints from the moment the window exists until the
     * renderer's first frame — a few hundred milliseconds. #FAFBFF made that gap
     * read as "a blank white screen appeared", which is exactly what it looked
     * like. The session screen is a dark shell with a navy panel, so painting the
     * shell colour makes the window arrive already looking like itself.
     */
    backgroundColor: "#0f1115",
    // Deliberately NOT `parent`: a modal/child relationship adds owner-window
    // activation coupling, and this window manages its own lifecycle.
    webPreferences: {
      preload: (0, import_node_path14.join)(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      /*
       * DevTools stay available in the packaged build for THIS window only.
       *
       * The embed is a native-window problem that only reproduces in a real
       * installed build on a real machine -- "it works here" is worthless. Without
       * devtools there is no way to inspect the session while it misbehaves, which
       * is exactly the state we keep needing to diagnose. The main window keeps its
       * production setting; this is one screen, behind Pro, driving Office.
       */
      devTools: true,
      spellcheck: false
    }
  });
  sessionWindow.setMenuBarVisibility(false);
  const display = import_electron12.screen.getDisplayMatching((parent == null ? void 0 : parent.getBounds()) ?? sessionWindow.getBounds());
  sessionWindow.setBounds(display.workArea);
  const hash = `#/efficiency/session?test=${encodeURIComponent(testId)}`;
  if (VITE_DEV_SERVER_URL) {
    sessionWindow.loadURL(`${VITE_DEV_SERVER_URL}${hash}`);
  } else {
    sessionWindow.loadFile((0, import_node_path14.join)(__dirname, "..", "dist", "index.html"), { hash: hash.slice(1) });
  }
  sessionWindow.once("ready-to-show", () => {
    sessionWindow == null ? void 0 : sessionWindow.show();
    if (parent && !parent.isDestroyed() && parent.isVisible()) {
      hiddenMainWindow = parent;
      parent.hide();
    }
    void runExclusive("start", async () => {
      try {
        await startSession(testId);
      } catch (err) {
        if (err instanceof SessionAbandoned) {
          import_electron_log12.default.info("[efficiency] launch abandoned -- session window closed first");
          return;
        }
        import_electron_log12.default.error("[efficiency] failed to start session:", err);
        sendFault(err);
      }
    });
  });
  sessionWindow.webContents.once("did-fail-load", () => {
    import_electron_log12.default.error("[efficiency] session window failed to load");
    restoreMainWindow();
  });
  sessionWindow.webContents.on("before-input-event", (_e, input) => {
    if (input.type !== "keyDown") return;
    if (input.key === "F12") {
      sessionWindow == null ? void 0 : sessionWindow.webContents.openDevTools({ mode: "detach" });
    } else if (input.control && input.shift && input.key.toLowerCase() === "d") {
      dumpDiagnostics();
    }
  });
  let reassertTimer = null;
  const onFocus = () => {
    if (reassertTimer) clearTimeout(reassertTimer);
    reassertTimer = setTimeout(() => {
      reassertTimer = null;
      void runExclusive("reassert", () => reassertEmbed(true));
    }, 120);
  };
  sessionWindow.on("focus", onFocus);
  sessionWindow.on("restore", onFocus);
  sessionWindow.webContents.on("blur", () => {
    panelHasDomFocus = false;
  });
  sessionWindow.on("resize", () => syncOfficeBounds());
  sessionWindow.on("move", () => syncOfficeBounds());
  sessionWindow.on("minimize", () => {
    if (active) sessionWindow == null ? void 0 : sessionWindow.restore();
  });
  sessionWindow.on("closed", () => {
    sessionWindow = null;
    stopDockWatch();
    restoreMainWindow();
    void runExclusive("close", async () => {
      const appName = active == null ? void 0 : active.appName;
      await killActiveSession();
      sweepExamContent("session window closed");
      if (appName && hasUsedEfficiency() && inEfficiencySection) prewarmOffice(appName);
    });
  });
}
function registerEfficiencySessionIpc() {
  loadPersistedMetrics();
  import_electron12.ipcMain.on("efficiency:panel-interaction", () => {
    lastPanelInteractionAt = Date.now();
  });
  import_electron12.ipcMain.on("efficiency:panel-focus", (_e, hasFocus) => {
    panelHasDomFocus = hasFocus === true;
  });
  import_electron12.ipcMain.on("efficiency:submit", () => {
    void runExclusive("submit", () => submitSession());
  });
  import_electron12.ipcMain.on("efficiency:retry", () => runExclusive("retry", async () => {
    const testId = (active == null ? void 0 : active.testId) ?? requestedTestId;
    if (!testId) return;
    await killActiveSession();
    try {
      await startSession(testId);
    } catch (err) {
      import_electron_log12.default.error("[efficiency] retry failed:", err);
      sendFault(err);
    }
  }));
  import_electron12.ipcMain.on("efficiency:close-session", () => {
    const win = sessionWindow;
    if (win && !win.isDestroyed()) win.close();
  });
}
async function shutdownEfficiency() {
  discardWarmOffice("app quit", 0, true);
  await killActiveSession();
  sweepExamContent("app quit");
}


export { discardWarmOffice, getLastFault, hasUsedEfficiency, noteEfficiencySection, openEfficiencySession, prewarmOffice, questionSetsById, reapOrphanedHelper, registerEfficiencySessionIpc, shutdownEfficiency, sweepExamContent };
