// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron13 from "electron";
import * as import_electron_log13 from "electron-log";
import * as import_os3 from "os";
import { discardWarmOffice, getLastFault, hasUsedEfficiency, noteEfficiencySection, openEfficiencySession, prewarmOffice, questionSetsById, reapOrphanedHelper, registerEfficiencySessionIpc, sweepExamContent } from "./session";
import { IPC_CHANNELS } from "./../../shared/constants";
import { getAvailability } from "./availability";
import { recordDiagnostic } from "./../diagnostics";
import { collectDiagnostics } from "./diagnose";
function listTests() {
  return Object.entries(questionSetsById()).map(([id, { set, appName }]) => ({
    id,
    appName,
    label: set.label,
    language: set.language,
    durationSec: set.durationSec,
    questionCount: set.questions.length,
    totalMarks: set.questions.reduce((sum, q) => sum + q.marks, 0)
  }));
}
function registerEfficiency(getMainWindow) {
  try {
    reapOrphanedHelper();
    sweepExamContent("app startup");
  } catch (err) {
    import_electron_log13.default.warn("[efficiency] startup cleanup failed (non-fatal):", err);
  }
  import_electron13.ipcMain.handle(IPC_CHANNELS.EFFICIENCY_GET_AVAILABILITY, async (_e, refresh) => {
    try {
      const availability = await getAvailability(refresh === true);
      const failing = (availability.checks ?? []).filter((c) => c.ok === false);
      if (failing.length > 0) {
        recordDiagnostic({
          area: "efficiency",
          faultCode: "requirements-not-met",
          message: `not met: ${failing.map((c) => c.id).join(", ")}`,
          extra: Object.fromEntries((availability.checks ?? []).map((c) => [`check_${c.id}`, `${c.ok === true ? "ok" : c.ok === false ? "FAIL" : "unknown"}${c.found ? ` | ${c.found}` : ""}`]))
        });
      }
      return availability;
    } catch (err) {
      import_electron_log13.default.error("[efficiency] availability check failed:", err);
      return { available: false, reason: "native-unavailable" };
    }
  });
  import_electron13.ipcMain.handle(IPC_CHANNELS.EFFICIENCY_GET_TESTS, () => listTests());
  import_electron13.ipcMain.handle(IPC_CHANNELS.EFFICIENCY_COLLECT_DIAGNOSTICS, () => {
    try {
      return collectDiagnostics(getLastFault() ?? void 0);
    } catch (err) {
      import_electron_log13.default.error("[efficiency] could not collect diagnostics:", err);
      return { logTail: `(diagnostics unavailable: ${err.message})`, meta: {} };
    }
  });
  import_electron13.ipcMain.on(IPC_CHANNELS.EFFICIENCY_OPEN_SESSION, async (_e, testId) => {
    const availability = await getAvailability();
    if (!availability.available) {
      import_electron_log13.default.warn("[efficiency] refusing to open a session:", availability.reason);
      return;
    }
    if (!listTests().some((t) => t.id === testId)) {
      import_electron_log13.default.warn("[efficiency] refusing to open an unknown test:", testId);
      return;
    }
    openEfficiencySession(getMainWindow(), testId);
  });
  import_electron13.ipcMain.on(IPC_CHANNELS.EFFICIENCY_PREWARM, async (_e, appName) => {
    noteEfficiencySection(true);
    const availability = await getAvailability();
    if (!availability.available) return;
    if (appName !== "Word" && appName !== "Excel") return;
    prewarmOffice(appName);
  });
  import_electron13.ipcMain.on(IPC_CHANNELS.EFFICIENCY_CANCEL_PREWARM, () => {
    noteEfficiencySection(false);
    discardWarmOffice("left the section", 9e4);
  });
  registerEfficiencySessionIpc();
  const LAUNCH_PREWARM = false;
  const lowEnd = import_os3.default.totalmem() < 6 * 1024 ** 3 || import_os3.default.cpus().length < 4;
  if (!LAUNCH_PREWARM) {
    import_electron_log13.default.info("[efficiency] launch pre-warm disabled (Word starts only inside the Efficiency section)");
  } else if (hasUsedEfficiency() && lowEnd) {
    import_electron_log13.default.info(`[efficiency] launch pre-warm skipped on low-end PC (${Math.round(import_os3.default.totalmem() / 1024 ** 3)} GB, ${import_os3.default.cpus().length} cores)`);
  } else if (hasUsedEfficiency()) {
    const SETTLE_MS = 3e4;
    const GIVE_UP_MS = 5 * 6e4;
    const started2 = Date.now();
    const waitForWindow = () => {
      const win = getMainWindow();
      if (win && !win.isDestroyed() && win.isVisible()) {
        setTimeout(async () => {
          try {
            const availability = await getAvailability();
            if (availability.available) {
              import_electron_log13.default.info("[efficiency] pre-warming at launch (returning user)");
              prewarmOffice("Word");
            }
          } catch {
          }
        }, SETTLE_MS);
        return;
      }
      if (Date.now() - started2 < GIVE_UP_MS) setTimeout(waitForWindow, 2e3);
    };
    setTimeout(waitForWindow, 2e3);
  }
}


export { registerEfficiency };
