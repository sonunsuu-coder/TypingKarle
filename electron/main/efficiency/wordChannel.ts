// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { recordDiagnostic } from "./../diagnostics";
var DEFAULT_TIMEOUT_MS = 15e3;
var TIMEOUT_MS2 = { EVALUATE: 6e4, PREFILL: 3e4, QUIT: 8e3 };
var STDERR_TAIL_LINES = 20;
var TEARDOWN_REQUEST_ID = 0;
var WordChannel = class {
  constructor(child, log17) {
    this.child = child;
    this.log = log17;
    var _a, _b;
    (_a = child.stdout) == null ? void 0 : _a.on("data", (chunk) => {
      this.buf += chunk.toString("utf8");
      let idx;
      while ((idx = this.buf.indexOf("\n")) !== -1) {
        const line = this.buf.slice(0, idx).replace(/\r$/, "");
        this.buf = this.buf.slice(idx + 1);
        this.handleLine(line);
      }
    });
    (_b = child.stderr) == null ? void 0 : _b.on("data", (chunk) => {
      const text2 = chunk.toString("utf8").trim();
      if (!text2) return;
      this.log("[word-helper stderr]", text2);
      this.stderrTail.push(text2);
      if (this.stderrTail.length > STDERR_TAIL_LINES) this.stderrTail.shift();
      if (text2.indexOf("TWINFO:SESSION_PATH_FALLBACK") !== -1) {
        recordDiagnostic({
          area: "efficiency",
          faultCode: "session-path-fallback",
          message: text2
        });
      }
    });
    child.once("exit", (code) => {
      this.log("Word helper exited, code", code);
      const why = this.stderrTail.join("\n").trim();
      this.destroy(new Error(
        why ? `Word helper process exited (code ${code}): ${why}` : `Word helper process exited (code ${code})`
      ));
    });
    child.once("error", (err) => this.destroy(err));
  }
  queue = [];
  inFlight = null;
  nextId = 1;
  buf = "";
  /** Recent helper stderr, so a non-zero exit can report WHY rather than just a code. */
  stderrTail = [];
  /** Set once the channel can never serve again; every later send fails fast. */
  dead = null;
  /** Receives lines that are not protocol replies (the HWND=/PID= launch handshake). */
  onUntaggedLine = null;
  onClosed = null;
  handleLine(line) {
    var _a;
    if (!line) return;
    this.log("[word-helper]", line.length > 200 ? `${line.slice(0, 80)}... (${line.length} chars)` : line);
    const m = /^(\d+) (OK|ERR)(?::([\s\S]*))?$/.exec(line);
    if (!m) {
      (_a = this.onUntaggedLine) == null ? void 0 : _a.call(this, line);
      return;
    }
    const id = Number(m[1]);
    const status = m[2];
    const payload = m[3] === void 0 ? "" : m[3];
    if (id === TEARDOWN_REQUEST_ID) return;
    if (!this.inFlight || this.inFlight.id !== id) {
      this.log(`[channel] dropped reply for unknown/expired request id ${id}`);
      return;
    }
    const req = this.inFlight;
    this.inFlight = null;
    if (req.timer) clearTimeout(req.timer);
    if (status === "OK") req.resolve(payload);
    else req.reject(new Error(payload || "unknown error from Word helper"));
    this.pump();
  }
  send(command) {
    if (this.dead) return Promise.reject(this.dead);
    return new Promise((resolve3, reject) => {
      this.queue.push({ command, resolve: resolve3, reject, id: null, timer: null });
      this.pump();
    });
  }
  pump() {
    var _a;
    if (this.dead || this.inFlight || this.queue.length === 0) return;
    const req = this.queue.shift();
    req.id = this.nextId++;
    this.inFlight = req;
    const verb = req.command.split(":")[0];
    const timeoutMs = TIMEOUT_MS2[verb] ?? DEFAULT_TIMEOUT_MS;
    req.timer = setTimeout(() => {
      if (this.inFlight !== req) return;
      this.inFlight = null;
      req.reject(new Error(`Word did not respond to ${verb} within ${timeoutMs}ms`));
      this.pump();
    }, timeoutMs);
    try {
      (_a = this.child.stdin) == null ? void 0 : _a.write(`${req.id} ${req.command}
`);
    } catch (err) {
      if (req.timer) clearTimeout(req.timer);
      this.inFlight = null;
      req.reject(err);
      this.pump();
    }
  }
  /** Writes QUIT outside the queue -- teardown must not wait behind other work. */
  requestQuit() {
    var _a;
    try {
      (_a = this.child.stdin) == null ? void 0 : _a.write(`${TEARDOWN_REQUEST_ID} QUIT
`);
    } catch {
    }
  }
  /**
   * Fails everything outstanding. A caller awaiting Submit must never be left
   * hanging just because the session went away underneath it.
   */
  destroy(err) {
    var _a;
    if (this.dead) return;
    this.dead = err;
    const pending = this.inFlight ? [this.inFlight, ...this.queue] : [...this.queue];
    this.inFlight = null;
    this.queue = [];
    for (const req of pending) {
      if (req.timer) clearTimeout(req.timer);
      req.reject(err);
    }
    (_a = this.onClosed) == null ? void 0 : _a.call(this, err);
  }
  get isDead() {
    return this.dead !== null;
  }
  /**
   * Recent helper stderr. Exposed for fault classification: a launch that TIMES OUT
   * rejects with our own timeout message and never reaches the exit handler, so the
   * helper's own complaint (which is usually the real explanation) would otherwise be
   * lost on exactly the path where it is most needed.
   */
  get stderr() {
    return this.stderrTail.join("\n").trim();
  }
};


export { WordChannel };
