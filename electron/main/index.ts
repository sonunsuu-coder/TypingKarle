// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron15 from "electron";
import * as import_path2 from "path";
import * as import_crypto2 from "crypto";
import * as import_electron_log16 from "electron-log";
import __mod_dotenv from "dotenv";
import ElectronStore from "electron-store";
import { decideLowEndMode, getDecision, readGpuBasic, readGraphicsSetting, readSetting, scheduleSpeedTest, softwareDrawingFor } from "./performanceMode";
import { IPC_CHANNELS, VITE_DEV_SERVER_URL, WINDOW_CONFIG } from "./../shared/constants";
import { isAllowedExternalUrl, isOwnDocumentUrl } from "./externalUrl";
import { setupUpdates } from "./updates";
import { setupStoreCopyReplacement } from "./storeCopy";
import { setupLegacyUserCopyCleanup } from "./legacyUserCopy";
import { cancelOAuthLoopback, startOAuthLoopback } from "./oauthLoopback";
import { instituteDevice } from "./institute";
import { licenseManager } from "./license";
import { getCaptchaToken } from "./captcha";
import { registerDiagnostics } from "./diagnostics";
import { registerExamTiming } from "./examTiming";
import { startHeartbeats } from "./heartbeats";
import { setupInstallPing } from "./installPing";
import { registerEfficiency } from "./efficiency/index";
import { shutdownEfficiency } from "./efficiency/session";
if (process.env.NODE_ENV !== "production") {
  try {
    __mod_dotenv.config();
  } catch {
  }
}
var LAUNCH_ID = (0, import_crypto2.randomUUID)();
var IS_EXAM_CLIENT = false;
var IS_LAB = false;
if (IS_EXAM_CLIENT) {
  import_electron15.app.setName("TypingWale Exam Client");
  import_electron15.app.setPath("userData", (0, import_path2.join)(import_electron15.app.getPath("appData"), "TypingWale Exam Client"));
}
if (IS_LAB) {
  import_electron15.app.setName("TypingWale Lab");
  import_electron15.app.setPath("userData", (0, import_path2.join)(import_electron15.app.getPath("appData"), "TypingWale Lab"));
}
// Windows taskbar grouping / icon identity for the branded build.
import_electron15.app.setAppUserModelId("com.typingkarle.desktop");
import_electron_log16.default.transports.file.level = "info";
import_electron_log16.default.transports.console.level = import_electron15.app.isPackaged ? "error" : "debug";
var store = new ElectronStore({
  name: "user-data",
  defaults: {
    layoutId: "remington-gail",
    userProgress: {},
    windowBounds: void 0,
    analytics: []
  },
  clearInvalidConfig: true
});
decideLowEndMode(store);
import_electron15.app.commandLine.appendSwitch("disk-cache-size", String(20 * 1024 * 1024));
var mainWindow = null;
var gotLock = import_electron15.app.requestSingleInstanceLock();
if (!gotLock) {
  import_electron15.app.quit();
}
var isPrimaryInstance = gotLock;
function handleDeepLinkUrl(url) {
  if (!url.startsWith("typingwale://")) return;
  const hashAt = url.indexOf("#");
  const path7 = (hashAt === -1 ? url : url.slice(0, hashAt)).replace(/\?.*$/, "");
  import_electron_log16.default.info("Deep link received:", path7, hashAt === -1 ? "(no fragment)" : "(fragment present)");
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.focus();
    mainWindow.webContents.send(IPC_CHANNELS.AUTH_DEEP_LINK, url);
  }
}
import_electron15.app.on("second-instance", (_event, argv) => {
  const url = argv.find((a) => a.startsWith("typingwale://"));
  if (url) handleDeepLinkUrl(url);
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});
import_electron15.app.on("open-url", (_event, url) => {
  handleDeepLinkUrl(url);
});
if (!import_electron15.app.isPackaged && process.argv.length >= 2) {
  import_electron15.app.setAsDefaultProtocolClient("typingwale", process.execPath, [(0, import_path2.resolve)(process.argv[1])]);
} else {
  import_electron15.app.setAsDefaultProtocolClient("typingwale");
}
function createWindow() {
  var _a;
  const savedBounds = store.get("windowBounds");
  const work = import_electron15.screen.getPrimaryDisplay().workAreaSize;
  const FRAME_ALLOWANCE = 48;
  const minWidth = Math.min(WINDOW_CONFIG.MIN_WIDTH, work.width);
  const minHeight = Math.min(WINDOW_CONFIG.MIN_HEIGHT, Math.max(480, work.height - FRAME_ALLOWANCE));
  mainWindow = new import_electron15.BrowserWindow({
    title: IS_EXAM_CLIENT ? `TypingKarle Examination Client v${import_electron15.app.getVersion()}` : IS_LAB ? `TypingKarle Lab v${import_electron15.app.getVersion()}` : `TypingKarle v${import_electron15.app.getVersion()}`,
    // Same reason as the minimum: the 900px default is itself taller than a 768 screen.
    width: Math.min((savedBounds == null ? void 0 : savedBounds.width) || WINDOW_CONFIG.DEFAULT_WIDTH, work.width),
    height: Math.min((savedBounds == null ? void 0 : savedBounds.height) || WINDOW_CONFIG.DEFAULT_HEIGHT, Math.max(minHeight, work.height - FRAME_ALLOWANCE)),
    x: savedBounds == null ? void 0 : savedBounds.x,
    y: savedBounds == null ? void 0 : savedBounds.y,
    minWidth,
    minHeight,
    useContentSize: true,
    backgroundColor: "#F8F9FA",
    icon: (0, import_path2.join)(import_electron15.app.getAppPath(), "build", "icon.ico"),
    show: false,
    // shown straight after creation, maximized -- see below
    webPreferences: {
      preload: (0, import_path2.join)(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      devTools: !import_electron15.app.isPackaged,
      spellcheck: false
      // Disable for Hindi typing
    }
  });
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedExternalUrl(url)) import_electron15.shell.openExternal(url);
    else import_electron_log16.default.warn("Refused to open external URL from window.open:", url.slice(0, 200));
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (isOwnDocumentUrl(url, VITE_DEV_SERVER_URL)) return;
    event.preventDefault();
    if (isAllowedExternalUrl(url)) import_electron15.shell.openExternal(url);
    else import_electron_log16.default.warn("Blocked in-window navigation to:", url.slice(0, 200));
  });
  mainWindow.setMenu(null);
  mainWindow.maximize();
  mainWindow.show();
  import_electron_log16.default.info("Window shown (maximized)");
  const refitToScreen = () => {
    const win = mainWindow;
    if (!win || win.isDestroyed()) return;
    const area = import_electron15.screen.getDisplayMatching(win.getBounds()).workAreaSize;
    win.setMinimumSize(
      Math.min(WINDOW_CONFIG.MIN_WIDTH, area.width),
      Math.min(WINDOW_CONFIG.MIN_HEIGHT, Math.max(480, area.height - FRAME_ALLOWANCE))
    );
    if (win.isFullScreen()) {
      win.setFullScreen(false);
      win.setFullScreen(true);
    } else if (win.isMaximized()) {
      win.unmaximize();
      win.maximize();
    } else {
      const b = win.getBounds();
      if (b.width > area.width || b.height > area.height) {
        win.setBounds({ x: 0, y: 0, width: Math.min(b.width, area.width), height: Math.min(b.height, area.height) });
      }
    }
  };
  import_electron15.screen.on("display-metrics-changed", refitToScreen);
  import_electron15.screen.on("display-added", refitToScreen);
  import_electron15.screen.on("display-removed", refitToScreen);
  mainWindow.on("closed", () => {
    import_electron15.screen.removeListener("display-metrics-changed", refitToScreen);
    import_electron15.screen.removeListener("display-added", refitToScreen);
    import_electron15.screen.removeListener("display-removed", refitToScreen);
  });
  mainWindow.webContents.on("did-finish-load", () => {
    mainWindow == null ? void 0 : mainWindow.setTitle(`TypingKarle v${import_electron15.app.getVersion()}`);
  });
  const tellPage = (name) => {
    mainWindow == null ? void 0 : mainWindow.webContents.executeJavaScript(`document.dispatchEvent(new Event('${name}'))`).catch(() => {
    });
  };
  mainWindow.on("minimize", () => tellPage("pause"));
  mainWindow.on("hide", () => tellPage("pause"));
  const back = () => {
    if (mainWindow && !mainWindow.isMinimized() && mainWindow.isVisible()) tellPage("resume");
  };
  mainWindow.on("restore", back);
  mainWindow.on("show", back);
  mainWindow.on("focus", back);
  let confirmingClose = false;
  mainWindow.on("close", (e) => {
    if (mainWindow) {
      const bounds = mainWindow.getBounds();
      store.set("windowBounds", bounds);
      import_electron_log16.default.info("Window bounds saved:", bounds);
    }
    import_electron_log16.default.info("Window close event, confirmingClose =", confirmingClose);
    if (!confirmingClose) {
      e.preventDefault();
      import_electron_log16.default.info("Sending WINDOW_CLOSE_REQUESTED to renderer");
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send(IPC_CHANNELS.WINDOW_CLOSE_REQUESTED);
      }
    } else {
      import_electron_log16.default.info("confirmingClose = true, allowing window to close");
    }
  });
  import_electron15.ipcMain.on(IPC_CHANNELS.WINDOW_CONFIRM_CLOSE, () => {
    import_electron_log16.default.info("WINDOW_CONFIRM_CLOSE received");
    confirmingClose = true;
    try {
      if (mainWindow && !mainWindow.isDestroyed()) {
        try {
          store.set("windowBounds", mainWindow.getBounds());
        } catch {
        }
        import_electron_log16.default.info("Destroying window");
        mainWindow.destroy();
      } else {
        import_electron_log16.default.info("No mainWindow, calling app.quit() directly");
        import_electron15.app.quit();
      }
    } catch (e) {
      import_electron_log16.default.error("Error during close:", e);
      import_electron15.app.exit(0);
    }
  });
  import_electron15.ipcMain.on(IPC_CHANNELS.WINDOW_SET_FULLSCREEN, (_, value) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.setFullScreen(value);
    }
  });
  if (import_electron15.app.isPackaged) {
    mainWindow.webContents.on("before-input-event", (event, input) => {
      if (input.key === "F12" || input.control && input.shift && input.key === "I" || input.control && input.shift && input.key === "J" || input.control && input.shift && input.key === "C") {
        event.preventDefault();
        import_electron_log16.default.warn("DevTools keyboard shortcut blocked:", input.key);
      }
    });
  }
  if (VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(VITE_DEV_SERVER_URL);
    mainWindow.webContents.openDevTools();
    import_electron_log16.default.info("Loaded from Vite dev server:", VITE_DEV_SERVER_URL);
  } else {
    const flowArg = (_a = process.argv.find((a) => a.startsWith("--flow="))) == null ? void 0 : _a.slice("--flow=".length);
    const query = flowArg === "v2" || flowArg === "off" ? { flow: flowArg } : void 0;
    mainWindow.loadFile((0, import_path2.join)(__dirname, "..", "dist", "index.html"), IS_EXAM_CLIENT ? void 0 : { hash: "/dashboard", query });
    import_electron_log16.default.info("Loaded from dist/index.html");
  }
  if (import_electron15.app.isPackaged) {
    const govOrigin = (() => {
      if (!IS_EXAM_CLIENT) return "";
      try {
        return "https://www.typingwale.com" ? new URL("https://www.typingwale.com").origin : "";
      } catch {
        import_electron_log16.default.warn("TW_GOV_API_BASE is not a valid URL; falling back to https: only");
        return "";
      }
    })();
    const connectSrc = IS_EXAM_CLIENT ? `connect-src 'self' https: ${govOrigin}`.trim() : "connect-src 'self' https: wss://api.typingwale.com wss://*.supabase.co";
    const imgSrc = IS_EXAM_CLIENT ? "img-src 'self' data:" : "img-src 'self' data: blob: https://api.typingwale.com https://knxiwryqhpezmnofdnnd.supabase.co https://lh3.googleusercontent.com";
    import_electron15.session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
      callback({
        responseHeaders: {
          ...details.responseHeaders,
          "Content-Security-Policy": [
            `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; ${imgSrc}; font-src 'self' data:; ${connectSrc};`
          ]
        }
      });
    });
    import_electron_log16.default.info(`CSP enabled for production${govOrigin ? ` (API origin: ${govOrigin})` : ""}`);
  }
}
function setupAutoUpdater() {
  if (IS_EXAM_CLIENT) {
    import_electron_log16.default.info("Auto-updater disabled: examination client is version-pinned by deployment");
    return;
  }
  if (IS_LAB) {
    import_electron_log16.default.info("Auto-updater disabled: lab build is installed by hand");
    return;
  }
  setupUpdates(() => mainWindow);
  setupStoreCopyReplacement();
  setupLegacyUserCopyCleanup();
}
function setupIPC() {
  import_electron15.ipcMain.on("performance:get", (event) => {
    const d = getDecision();
    event.returnValue = {
      lowEnd: (d == null ? void 0 : d.lowEnd) ?? false,
      setting: readSetting(store),
      reason: (d == null ? void 0 : d.reason) ?? "",
      graphics: readGraphicsSetting(store),
      softwareDrawing: (d == null ? void 0 : d.softwareDrawing) ?? false
    };
  });
  const drawingChangesOnRestart = (lowEndNext) => {
    const d = getDecision();
    return d ? softwareDrawingFor(lowEndNext, readGraphicsSetting(store)) !== d.softwareDrawing : false;
  };
  import_electron15.ipcMain.handle("performance:set", (_e, value) => {
    const next = value === "on" || value === "off" ? value : "auto";
    store.set("lowEndMode", next);
    const d = getDecision();
    const lowEndNow = next === "on" ? true : next === "off" ? false : (d == null ? void 0 : d.lowEnd) ?? false;
    return { setting: next, lowEndNow, graphicsChangesOnRestart: drawingChangesOnRestart(lowEndNow) };
  });
  import_electron15.ipcMain.handle("performance:setGraphics", (_e, value) => {
    const next = value === "on" || value === "off" ? value : "auto";
    store.set("graphicsAcceleration", next);
    const s = readSetting(store);
    const d = getDecision();
    const lowEndNext = s === "on" ? true : s === "off" ? false : (d == null ? void 0 : d.lowEnd) ?? false;
    return { graphics: next, graphicsChangesOnRestart: drawingChangesOnRestart(lowEndNext) };
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.SETTINGS_GET_LAYOUT, (event) => {
    if (event.sender.isDestroyed()) return;
    const layoutId = store.get("layoutId");
    import_electron_log16.default.debug("Get layout:", layoutId);
    return layoutId;
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.SETTINGS_SET_LAYOUT, (event, layoutId) => {
    if (event.sender.isDestroyed()) return;
    store.set("layoutId", layoutId);
    import_electron_log16.default.debug("Set layout:", layoutId);
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.USER_DATA_SAVE, (event, data) => {
    if (event.sender.isDestroyed()) return;
    store.set("userProgress", data);
    import_electron_log16.default.info("User progress saved");
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.USER_DATA_LOAD, (event) => {
    if (event.sender.isDestroyed()) return;
    const userProgress = store.get("userProgress", {});
    import_electron_log16.default.info("User progress loaded");
    return userProgress;
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.USER_DATA_EXPORT, (event) => {
    if (event.sender.isDestroyed()) return;
    const allData = store.store;
    const jsonData = JSON.stringify(allData, null, 2);
    import_electron_log16.default.info("User data exported");
    return jsonData;
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.APP_GET_VERSION, (event) => {
    if (event.sender.isDestroyed()) return import_electron15.app.getVersion();
    return import_electron15.app.getVersion();
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.AUTH_OAUTH_START, async (event) => {
    const sender = event.sender;
    const started2 = await startOAuthLoopback((result) => {
      if (!sender.isDestroyed()) sender.send(IPC_CHANNELS.AUTH_OAUTH_RESULT, result);
      if (mainWindow && !mainWindow.isDestroyed()) {
        if (mainWindow.isMinimized()) mainWindow.restore();
        import_electron15.app.focus({ steal: true });
        mainWindow.focus();
      }
    });
    return started2 ?? { error: "ports-busy" };
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.AUTH_OAUTH_CANCEL, () => {
    cancelOAuthLoopback();
  });
  import_electron15.ipcMain.on(IPC_CHANNELS.OPEN_EXTERNAL, (_, url) => {
    if (!isAllowedExternalUrl(url)) {
      import_electron_log16.default.warn("Refused OPEN_EXTERNAL for a non-web URL:", String(url).slice(0, 200));
      return;
    }
    import_electron15.shell.openExternal(url);
    import_electron_log16.default.info("Opening external URL:", url);
  });
  import_electron15.ipcMain.on(IPC_CHANNELS.ANALYTICS_LOG, (_, event) => {
    import_electron_log16.default.info("Analytics event:", event.type, event.data);
    const analytics = store.get("analytics", []);
    analytics.push(event);
    if (analytics.length > 1e3) analytics.shift();
    store.set("analytics", analytics);
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.INSTITUTE_GET_DEVICE, () => instituteDevice.get());
  import_electron15.ipcMain.on(IPC_CHANNELS.INSTITUTE_IS_ENROLLED, (event) => {
    try {
      event.returnValue = instituteDevice.get() !== null;
    } catch {
      event.returnValue = false;
    }
  });
  import_electron15.ipcMain.on(IPC_CHANNELS.INSTITUTE_IS_SUSPENDED, (event) => {
    try {
      const device = instituteDevice.get();
      event.returnValue = (device == null ? void 0 : device.suspended) === true || (device == null ? void 0 : device.planExpired) === true;
    } catch {
      event.returnValue = false;
    }
  });
  import_electron15.ipcMain.on(IPC_CHANNELS.INSTITUTE_LAUNCH_ID, (event) => {
    try {
      event.returnValue = LAUNCH_ID;
    } catch {
      event.returnValue = "";
    }
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.INSTITUTE_SAVE_DEVICE, (_, device) => {
    instituteDevice.save(device);
    return true;
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.INSTITUTE_CLEAR_DEVICE, () => {
    instituteDevice.clear();
    return true;
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.LICENSE_GET_STATUS, () => {
    return licenseManager.getStatus();
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.LICENSE_GET_RECEIPT, () => {
    return licenseManager.getReceipt();
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.LICENSE_ACTIVATE, async (_, key) => {
    const result = await licenseManager.activate(key);
    if (result.success) {
      mainWindow == null ? void 0 : mainWindow.webContents.send(IPC_CHANNELS.LICENSE_STATUS_CHANGED, "active");
    }
    return result;
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.LICENSE_PHONE_HOME, async () => {
    await licenseManager.phoneHome();
    const status = licenseManager.getStatus();
    mainWindow == null ? void 0 : mainWindow.webContents.send(IPC_CHANNELS.LICENSE_STATUS_CHANGED, status);
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.LICENSE_CLEAR, () => {
    licenseManager.clearLicense();
    mainWindow == null ? void 0 : mainWindow.webContents.send(IPC_CHANNELS.LICENSE_STATUS_CHANGED, "unlicensed");
  });
  import_electron15.ipcMain.handle(IPC_CHANNELS.CAPTCHA_GET_TOKEN, async () => {
    try {
      return await getCaptchaToken();
    } catch (e) {
      import_electron_log16.default.error("captcha:get-token failed:", e);
      return null;
    }
  });
  import_electron_log16.default.info("IPC handlers registered");
}
import_electron15.app.whenReady().then(() => {
  if (!isPrimaryInstance) return;
  import_electron_log16.default.info("App ready, version:", import_electron15.app.getVersion());
  registerDiagnostics(() => mainWindow);
  registerExamTiming();
  startHeartbeats();
  void readGpuBasic();
  scheduleSpeedTest(store);
  import_electron15.Menu.setApplicationMenu(null);
  setupIPC();
  createWindow();
  setupAutoUpdater();
  if (!IS_EXAM_CLIENT) setupInstallPing();
  registerEfficiency(() => mainWindow);
  const coldUrl = process.argv.find((a) => a.startsWith("typingwale://"));
  if (coldUrl) {
    setTimeout(() => handleDeepLinkUrl(coldUrl), 2e3);
  }
  setTimeout(async () => {
    try {
      const status = licenseManager.getStatus();
      import_electron_log16.default.info("License status on startup:", status);
      if (status === "active" || status === "grace" || status === "soft_locked") {
        await licenseManager.phoneHome();
        const newStatus = licenseManager.getStatus();
        if (newStatus !== status) {
          mainWindow == null ? void 0 : mainWindow.webContents.send(IPC_CHANNELS.LICENSE_STATUS_CHANGED, newStatus);
          import_electron_log16.default.info("License status updated after phone-home:", newStatus);
        }
      }
    } catch (err) {
      import_electron_log16.default.warn("License startup check failed (non-fatal):", err);
    }
  }, 1e4);
  import_electron15.app.on("activate", () => {
    if (import_electron15.BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});
import_electron15.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    import_electron15.app.quit();
  }
});
import_electron15.app.whenReady().then(() => {
  if (!isPrimaryInstance) return;
  const analytics = store.get("analytics", []);
  analytics.push({
    type: "app_start",
    timestamp: Date.now(),
    data: { version: import_electron15.app.getVersion() }
  });
  store.set("analytics", analytics);
});
import_electron15.app.on("before-quit", () => {
  const analytics = store.get("analytics", []);
  analytics.push({
    type: "app_close",
    timestamp: Date.now(),
    data: { version: import_electron15.app.getVersion() }
  });
  store.set("analytics", analytics);
  void shutdownEfficiency();
});
/*! Bundled license information:

sax/lib/sax.js:
  (*! http://mths.be/fromcodepoint v0.1.0 by @mathias *)
*/

export { store };
