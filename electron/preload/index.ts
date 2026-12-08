// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron from "electron";
import { IPC_CHANNELS } from "./../shared/constants";
import { load } from "./../main/efficiency/win32";
import { getAvailability } from "./../main/efficiency/availability";
import { collectDiagnostics } from "./../main/efficiency/diagnose";
import_electron.ipcRenderer.on("diagnostics:heartbeat-port", (e) => {
  try {
    window.postMessage("tw:heartbeat-port", "*", e.ports);
  } catch {
  }
});
var electronAPI = {
  // Settings
  settings: {
    getLayout: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_GET_LAYOUT),
    setLayout: (layoutId) => import_electron.ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_SET_LAYOUT, layoutId)
  },
  // User data persistence
  userData: {
    save: (data) => import_electron.ipcRenderer.invoke(IPC_CHANNELS.USER_DATA_SAVE, data),
    load: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.USER_DATA_LOAD),
    export: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.USER_DATA_EXPORT)
  },
  // App information
  app: {
    getVersion: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.APP_GET_VERSION),
    // Updates: one state, held in main (updates.ts). Asked for on mount and subscribed to.
    getUpdateState: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.UPDATE_GET_STATE),
    checkForUpdatesNow: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.UPDATE_CHECK_NOW),
    onUpdateState: (callback) => {
      const handler = (_, state) => callback(state);
      import_electron.ipcRenderer.on(IPC_CHANNELS.UPDATE_STATE, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.UPDATE_STATE, handler);
    },
    /** `{ auto: true }` is the launch-time install, which main may refuse (see updateLogic.ts). */
    installUpdate: (opts) => {
      import_electron.ipcRenderer.send(IPC_CHANNELS.UPDATE_INSTALL, opts ?? {});
    },
    reportOnline: () => {
      import_electron.ipcRenderer.send(IPC_CHANNELS.UPDATE_ONLINE);
    },
    onCloseRequested: (callback) => {
      const handler = () => callback();
      import_electron.ipcRenderer.on(IPC_CHANNELS.WINDOW_CLOSE_REQUESTED, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.WINDOW_CLOSE_REQUESTED, handler);
    },
    confirmClose: () => {
      import_electron.ipcRenderer.send(IPC_CHANNELS.WINDOW_CONFIRM_CLOSE);
    },
    setFullscreen: (value) => {
      import_electron.ipcRenderer.send(IPC_CHANNELS.WINDOW_SET_FULLSCREEN, value);
    }
  },
  // Analytics (anonymous, local-only)
  analytics: {
    logEvent: (event) => {
      import_electron.ipcRenderer.send(IPC_CHANNELS.ANALYTICS_LOG, event);
    }
  },
  // Open URL in default browser
  openExternal: (url) => {
    import_electron.ipcRenderer.send(IPC_CHANNELS.OPEN_EXTERNAL, url);
  },
  // Google OAuth deep-link callback (main → renderer)
  onDeepLink: (callback) => {
    import_electron.ipcRenderer.on(IPC_CHANNELS.AUTH_DEEP_LINK, (_event, url) => callback(url));
  },
  offDeepLink: () => {
    import_electron.ipcRenderer.removeAllListeners(IPC_CHANNELS.AUTH_DEEP_LINK);
  },
  // Google sign-in over loopback (main/oauthLoopback.ts).
  oauthLoopback: {
    start: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.AUTH_OAUTH_START),
    cancel: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.AUTH_OAUTH_CANCEL),
    onResult: (callback) => {
      const listener = (_event, result) => callback(result);
      import_electron.ipcRenderer.on(IPC_CHANNELS.AUTH_OAUTH_RESULT, listener);
      return () => {
        import_electron.ipcRenderer.removeListener(IPC_CHANNELS.AUTH_OAUTH_RESULT, listener);
      };
    }
  },
  // Institute device identity (which coaching centre this PC belongs to)
  institute: {
    getDevice: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.INSTITUTE_GET_DEVICE),
    saveDevice: (device) => import_electron.ipcRenderer.invoke(IPC_CHANNELS.INSTITUTE_SAVE_DEVICE, device),
    clearDevice: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.INSTITUTE_CLEAR_DEVICE)
  },
  // License (coaching center Pro activation)
  license: {
    getStatus: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.LICENSE_GET_STATUS),
    getReceipt: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.LICENSE_GET_RECEIPT),
    activate: (key) => import_electron.ipcRenderer.invoke(IPC_CHANNELS.LICENSE_ACTIVATE, key),
    phoneHome: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.LICENSE_PHONE_HOME),
    clear: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.LICENSE_CLEAR),
    onStatusChanged: (callback) => {
      const handler = (_, status) => callback(status);
      import_electron.ipcRenderer.on(IPC_CHANNELS.LICENSE_STATUS_CHANGED, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.LICENSE_STATUS_CHANGED, handler);
    }
  },
  // Captcha (Cloudflare Turnstile token via hosted challenge window)
  captcha: {
    getToken: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.CAPTCHA_GET_TOKEN)
  },
  /**
   * Automatic error reporting. Fire-and-forget by design: a caller is usually a
   * catch block or a crash handler, and a reporting call that can reject would add
   * a second failure on top of the one being reported.
   *
   * `identity` is pushed rather than pulled because at the moment we most want a
   * report the renderer may be mid-crash and unable to answer a request. The access
   * token is required for attribution — the table's RLS is
   * `user_id IS NULL OR user_id = auth.uid()`, so an anonymous POST can only ever
   * write a null user_id.
   */
  diagnostics: {
    record: (input) => import_electron.ipcRenderer.send("diagnostics:record", input),
    setIdentity: (userId, accessToken) => import_electron.ipcRenderer.send("diagnostics:identity", userId, accessToken),
    /** A few numbers every few seconds, so a freeze report can say what the page was doing. */
    reportActivity: (snap) => import_electron.ipcRenderer.send("diagnostics:activity", snap),
    /**
     * Asks the main process for the worker heartbeat's port (electron/main/heartbeats.ts). The
     * port arrives below and is handed to the page as a window message, the only way a
     * MessagePort crosses from this isolated script to the page.
     */
    connectHeartbeat: () => import_electron.ipcRenderer.send("diagnostics:heartbeat-port"),
    /** LAB build: one exam's waits in ms (src/lib/examTiming.ts, electron/main/examTiming.ts). */
    examTiming: (row) => import_electron.ipcRenderer.send("diagnostics:exam-timing", row)
  },
  // Low-end mode (electron/main/performanceMode.ts). `get` is synchronous so the very first frame
  // already has the lighter styles.
  performance: {
    get: () => import_electron.ipcRenderer.sendSync("performance:get"),
    set: (value) => import_electron.ipcRenderer.invoke("performance:set", value),
    setGraphics: (value) => import_electron.ipcRenderer.invoke("performance:setGraphics", value)
  },
  // Efficiency Practice (real Microsoft Word embedded in a dedicated window).
  // Only send/invoke here -- all Win32/COM work stays in the main process, so the
  // renderer never needs Node access and the hardened sandbox is preserved.
  efficiency: {
    getAvailability: (refresh) => import_electron.ipcRenderer.invoke(IPC_CHANNELS.EFFICIENCY_GET_AVAILABILITY, refresh === true),
    getTests: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.EFFICIENCY_GET_TESTS),
    openSession: (testId) => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_OPEN_SESSION, testId),
    // Warm start -- called when the section is on screen, cancelled on leaving.
    prewarm: (appName) => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_PREWARM, appName),
    cancelPrewarm: () => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_CANCEL_PREWARM),
    notePanelInteraction: () => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_PANEL_INTERACTION),
    notePanelFocus: (hasFocus) => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_PANEL_FOCUS, hasFocus),
    notePanelPainted: () => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_PANEL_PAINTED),
    submit: () => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_SUBMIT),
    retry: () => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_RETRY),
    closeSession: () => import_electron.ipcRenderer.send(IPC_CHANNELS.EFFICIENCY_CLOSE_SESSION),
    collectDiagnostics: () => import_electron.ipcRenderer.invoke(IPC_CHANNELS.EFFICIENCY_COLLECT_DIAGNOSTICS),
    // Manual repaint, for when the embedded sheet paints blank.
    onLaunchStage: (cb) => {
      const handler = (_, stage) => cb(stage);
      import_electron.ipcRenderer.on(IPC_CHANNELS.EFFICIENCY_LAUNCH_STAGE, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.EFFICIENCY_LAUNCH_STAGE, handler);
    },
    onSessionReady: (cb) => {
      const handler = (_, info) => cb(info);
      import_electron.ipcRenderer.on(IPC_CHANNELS.EFFICIENCY_SESSION_READY, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.EFFICIENCY_SESSION_READY, handler);
    },
    onScoreResult: (cb) => {
      const handler = (_, result) => cb(result);
      import_electron.ipcRenderer.on(IPC_CHANNELS.EFFICIENCY_SCORE_RESULT, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.EFFICIENCY_SCORE_RESULT, handler);
    },
    onScoreError: (cb) => {
      const handler = (_, message) => cb(message);
      import_electron.ipcRenderer.on(IPC_CHANNELS.EFFICIENCY_SCORE_ERROR, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.EFFICIENCY_SCORE_ERROR, handler);
    },
    onSessionBroken: (cb) => {
      const handler = (_, fault) => cb(fault);
      import_electron.ipcRenderer.on(IPC_CHANNELS.EFFICIENCY_SESSION_BROKEN, handler);
      return () => import_electron.ipcRenderer.off(IPC_CHANNELS.EFFICIENCY_SESSION_BROKEN, handler);
    }
  }
};
import_electron.contextBridge.exposeInMainWorld("electronAPI", electronAPI);
var kioskEnrolled = false;
try {
  kioskEnrolled = import_electron.ipcRenderer.sendSync(IPC_CHANNELS.INSTITUTE_IS_ENROLLED) === true;
} catch {
  kioskEnrolled = false;
}
import_electron.contextBridge.exposeInMainWorld("__TW_KIOSK_ENROLLED__", kioskEnrolled);
var kioskSuspended = false;
if (kioskEnrolled) {
  try {
    kioskSuspended = import_electron.ipcRenderer.sendSync(IPC_CHANNELS.INSTITUTE_IS_SUSPENDED) === true;
  } catch {
    kioskSuspended = false;
  }
}
import_electron.contextBridge.exposeInMainWorld("__TW_INSTITUTE_SUSPENDED__", kioskSuspended);
var launchId = "";
try {
  const v = import_electron.ipcRenderer.sendSync(IPC_CHANNELS.INSTITUTE_LAUNCH_ID);
  launchId = typeof v === "string" ? v : "";
} catch {
  launchId = "";
}
import_electron.contextBridge.exposeInMainWorld("__TW_LAUNCH_ID__", launchId);
console.log("Preload script loaded - ElectronAPI exposed to renderer");
