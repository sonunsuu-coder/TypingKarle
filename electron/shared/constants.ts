// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

var VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL;
var WINDOW_CONFIG = {
  DEFAULT_WIDTH: 1280,
  DEFAULT_HEIGHT: 900,
  MIN_WIDTH: 1024,
  MIN_HEIGHT: 768
};
var IPC_CHANNELS = {
  // Settings
  SETTINGS_GET_LAYOUT: "settings:get-layout",
  SETTINGS_SET_LAYOUT: "settings:set-layout",
  // User data
  USER_DATA_SAVE: "user-data:save",
  USER_DATA_LOAD: "user-data:load",
  USER_DATA_EXPORT: "user-data:export",
  // App
  APP_GET_VERSION: "app:get-version",
  // Updates (updates.ts). ONE state, held in main and broadcast on every change; the renderer
  // keeps none of its own. The per-event channels that used to sit here (update-available,
  // update-progress, update-store-available, ...) fed a second copy of the state in the banner,
  // which is how "Update failed" came to be shown for a dropped connection.
  /** renderer → main: restart into the downloaded update. `{ auto: true }` = at launch, unasked. */
  UPDATE_INSTALL: "update:install",
  /** main → renderer: the whole update state, on every change. */
  UPDATE_STATE: "update:state",
  UPDATE_GET_STATE: "update:get-state",
  UPDATE_CHECK_NOW: "update:check-now",
  /** renderer → main: the window saw the connection come back; check if it has been a while. */
  UPDATE_ONLINE: "update:online",
  // Analytics
  ANALYTICS_LOG: "analytics:log",
  // Window close flow (main ↔ renderer)
  WINDOW_CLOSE_REQUESTED: "window:close-requested",
  WINDOW_CONFIRM_CLOSE: "window:confirm-close",
  // Fullscreen control (renderer → main)
  WINDOW_SET_FULLSCREEN: "window:set-fullscreen",
  // Open URL in default browser (renderer → main)
  OPEN_EXTERNAL: "app:open-external",
  // Auth deep-link callback (main → renderer, after Google OAuth)
  AUTH_DEEP_LINK: "auth:deep-link",
  // Google sign-in over loopback (oauthLoopback.ts): start/cancel (renderer → main), result (main → renderer)
  AUTH_OAUTH_START: "auth:oauth-start",
  AUTH_OAUTH_CANCEL: "auth:oauth-cancel",
  AUTH_OAUTH_RESULT: "auth:oauth-result",
  // License (coaching center Pro activation)
  LICENSE_GET_STATUS: "license:get-status",
  LICENSE_GET_RECEIPT: "license:get-receipt",
  LICENSE_ACTIVATE: "license:activate",
  LICENSE_PHONE_HOME: "license:phone-home",
  LICENSE_CLEAR: "license:clear",
  LICENSE_STATUS_CHANGED: "license:status-changed",
  // main → renderer push
  // Institute device identity (coaching-centre product). Separate from LICENSE_* on
  // purpose: a licence is a paid unlock bound to a PC, a device token says which centre
  // this PC belongs to. They have different lifetimes and must be clearable separately.
  INSTITUTE_GET_DEVICE: "institute:get-device",
  INSTITUTE_SAVE_DEVICE: "institute:save-device",
  INSTITUTE_CLEAR_DEVICE: "institute:clear-device",
  /*
   * Answered with sendSync, deliberately.
   *
   * The renderer needs this before it renders anything at all — see the kiosk teardown in
   * AuthContext. An async answer arrives after React has already painted the previous
   * student's cached profile, which is the bug this exists to prevent. It reads one boolean
   * out of an already-open store, so the block is negligible.
   */
  INSTITUTE_IS_ENROLLED: "institute:is-enrolled",
  /** The centre is PAUSED: keep the enrolment, withdraw access. Read before first paint. */
  INSTITUTE_IS_SUSPENDED: "institute:is-suspended",
  /**
   * The id of the current LAUNCH — a new value each time the app starts, the same value for
   * every asker within it. The renderer compares it with the last one it saw to tell a
   * relaunch from a reload. Read-only: nothing is consumed, so no window can race another.
   */
  INSTITUTE_LAUNCH_ID: "institute:launch-id",
  // Captcha (Cloudflare Turnstile token, obtained via a hosted challenge page —
  // see electron/main/captcha.ts for why)
  CAPTCHA_GET_TOKEN: "captcha:get-token",
  // Efficiency Practice (real Microsoft Word embedded in a dedicated window).
  // Availability is queried because the feature genuinely cannot run without MS
  // Word installed, on Windows 10+, in a build where it is enabled.
  EFFICIENCY_GET_AVAILABILITY: "efficiency:get-availability",
  // Warm start: begin the slow Office application launch while the user is still
  // choosing a test, and abandon it if they leave without starting one.
  EFFICIENCY_PREWARM: "efficiency:prewarm",
  EFFICIENCY_CANCEL_PREWARM: "efficiency:cancel-prewarm",
  EFFICIENCY_OPEN_SESSION: "efficiency:open-session",
  EFFICIENCY_GET_TESTS: "efficiency:get-tests",
  // Session window ↔ main
  EFFICIENCY_PANEL_INTERACTION: "efficiency:panel-interaction",
  EFFICIENCY_PANEL_FOCUS: "efficiency:panel-focus",
  EFFICIENCY_PANEL_PAINTED: "efficiency:panel-painted",
  EFFICIENCY_SUBMIT: "efficiency:submit",
  EFFICIENCY_RETRY: "efficiency:retry",
  EFFICIENCY_CLOSE_SESSION: "efficiency:close-session",
  /** Builds a scrubbed log tail for the "Send diagnostics" button. */
  EFFICIENCY_COLLECT_DIAGNOSTICS: "efficiency:collect-diagnostics",
  /** Exam-realism lock: disables right-click menus and shortcut keys inside Office. */
  // main → session window
  EFFICIENCY_LAUNCH_STAGE: "efficiency:launch-stage",
  EFFICIENCY_SESSION_READY: "efficiency:session-ready",
  EFFICIENCY_SCORE_RESULT: "efficiency:score-result",
  EFFICIENCY_SCORE_ERROR: "efficiency:score-error",
  EFFICIENCY_SESSION_BROKEN: "efficiency:session-broken"
};


export { IPC_CHANNELS, VITE_DEV_SERVER_URL, WINDOW_CONFIG };
