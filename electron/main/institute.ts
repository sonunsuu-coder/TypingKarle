// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_electron_log6 from "electron-log";
import * as import_electron6 from "electron";
import * as import_node_fs6 from "node:fs";
import * as import_node_path8 from "node:path";
import * as import_node_child_process2 from "node:child_process";
import ElectronStore from "electron-store";
import { recordDiagnostic } from "./diagnostics";
import { PRODUCT_DIR_NAMES, addRevoked, clearMachineIf, otherBuildBackups, pickEnrolment, readMachine, readOtherBuilds, readRevoked, writeMachine } from "./instituteShared";
var STORE_OBFUSCATION_KEY = "tw-institute-device-v1";
var VAULT_FILE = "institute-device.secure.dat";
var LEGACY_VAULT_FILE = "institute-device.vault";
var PLAIN_FILE = "institute-device.backup.json";
function filePath(name) {
  return (0, import_node_path8.join)(import_electron6.app.getPath("userData"), name);
}
function vaultAvailable() {
  try {
    return import_electron6.app.isReady() && import_electron6.safeStorage.isEncryptionAvailable();
  } catch {
    return false;
  }
}
function writeCopies(device) {
  const vault = filePath(VAULT_FILE);
  const plain = filePath(PLAIN_FILE);
  if (!device) {
    try {
      (0, import_node_fs6.rmSync)(vault, { force: true });
    } catch (err) {
      import_electron_log6.default.warn("[institute] could not remove the vault:", err);
    }
    try {
      (0, import_node_fs6.rmSync)(filePath(LEGACY_VAULT_FILE), { force: true });
    } catch {
    }
    try {
      (0, import_node_fs6.rmSync)(plain, { force: true });
    } catch (err) {
      import_electron_log6.default.warn("[institute] could not remove the backup:", err);
    }
    return;
  }
  try {
    (0, import_node_fs6.mkdirSync)((0, import_node_path8.dirname)(vault), { recursive: true });
  } catch {
  }
  const json = JSON.stringify(device);
  let wroteVault = false;
  if (vaultAvailable()) {
    try {
      (0, import_node_fs6.writeFileSync)(vault, import_electron6.safeStorage.encryptString(json).toString("base64"), "utf8");
      wroteVault = true;
      try {
        (0, import_node_fs6.rmSync)(filePath(LEGACY_VAULT_FILE), { force: true });
      } catch {
      }
    } catch (err) {
      import_electron_log6.default.warn("[institute] could not write the vault; the plaintext copy is the fallback:", err);
    }
  }
  let wrotePlain = false;
  try {
    (0, import_node_fs6.writeFileSync)(plain, json, "utf8");
    wrotePlain = true;
  } catch (err) {
    import_electron_log6.default.warn("[institute] could not write the backup copy:", err);
  }
  if (!wroteVault && !wrotePlain) {
    recordDiagnostic({
      area: "institute",
      faultCode: "device-store-unwritable",
      message: "neither copy of the enrolment could be written; this machine may forget its centre",
      extra: { vaultAvailable: vaultAvailable() }
    });
  }
}
function readCopies() {
  const valid2 = (d) => (d == null ? void 0 : d.token) && (d == null ? void 0 : d.instituteId) ? d : null;
  if (vaultAvailable()) {
    for (const name of [VAULT_FILE, LEGACY_VAULT_FILE]) {
      try {
        const p = filePath(name);
        if ((0, import_node_fs6.existsSync)(p)) {
          const buf = Buffer.from((0, import_node_fs6.readFileSync)(p, "utf8"), "base64");
          const d = valid2(JSON.parse(import_electron6.safeStorage.decryptString(buf)));
          if (d) return d;
        }
      } catch (err) {
        import_electron_log6.default.warn(`[institute] the vault (${name}) could not be read; falling back:`, err);
      }
    }
  }
  try {
    const p = filePath(PLAIN_FILE);
    if ((0, import_node_fs6.existsSync)(p)) return valid2(JSON.parse((0, import_node_fs6.readFileSync)(p, "utf8")));
  } catch (err) {
    import_electron_log6.default.warn("[institute] the backup copy could not be read:", err);
  }
  return null;
}
function machineDir() {
  if (process.platform !== "win32") return null;
  const own = (0, import_node_path8.basename)(import_electron6.app.getPath("userData"));
  if (!PRODUCT_DIR_NAMES.includes(own)) return null;
  return (0, import_node_path8.join)(process.env.ProgramData || "C:/ProgramData", "TypingWale");
}
var aclDone = false;
function shareMachineDir(dir) {
  if (aclDone) return;
  aclDone = true;
  try {
    (0, import_node_child_process2.execFile)("icacls", [dir, "/grant", "*S-1-5-32-545:(OI)(CI)M"], { windowsHide: true }, (err) => {
      if (err) import_electron_log6.default.warn("[institute] could not share the machine enrolment folder with all users:", err.message);
    });
  } catch (err) {
    import_electron_log6.default.warn("[institute] icacls unavailable:", err);
  }
}
function saveMachine(device) {
  const dir = machineDir();
  if (!dir) return;
  if (writeMachine(dir, device)) shareMachineDir(dir);
  else recordDiagnostic({ area: "institute", faultCode: "device-machine-store-unwritable", message: "the machine-wide enrolment copy could not be written" });
}
var _store = null;
function getStore2() {
  if (!_store) {
    _store = new ElectronStore({
      name: "institute-device",
      encryptionKey: STORE_OBFUSCATION_KEY,
      /*
       * DO NOT DISCARD THE TOKEN WHEN THE FILE LOOKS WRONG.
       *
       * This was `clearInvalidConfig: true`, on the reasoning that a corrupt file must not
       * take the app down and that recovery only costs one enrolment code. Measured in a real
       * centre, it cost a great deal more: nine lab PCs were enrolled two and three times
       * each — 21 codes for 9 machines — with the same computer appearing three times under
       * three spellings of its own name, because it kept forgetting overnight.
       *
       * A lab PC is switched off at the wall. That is exactly how a store gets truncated
       * mid-write, so the "rare" case is the normal one here, and the wipe was silent: it
       * reported nothing, so the one event costing the centre codes was invisible to us and
       * looked to the teacher like the app had simply lost its mind.
       *
       * false means a bad file throws instead, which the caller below catches — the app still
       * starts, the token is still gone for this launch, but the FILE survives to be looked
       * at, and we hear about it.
       */
      clearInvalidConfig: false,
      defaults: { device: null }
    });
  }
  return _store;
}
var instituteDevice = {
  get() {
    const own = readCopies();
    let legacy = null;
    if (!own) {
      try {
        legacy = getStore2().get("device") ?? null;
      } catch (err) {
        import_electron_log6.default.warn("[institute] could not read the legacy device store:", err);
        recordDiagnostic({
          area: "institute",
          faultCode: "device-store-unreadable",
          message: "the legacy device token could not be read and no vault copy existed",
          extra: { reason: String((err == null ? void 0 : err.message) ?? err).slice(0, 200) }
        });
      }
    }
    const dir = machineDir();
    const machine = dir ? readMachine(dir) : null;
    const others = dir ? readOtherBuilds(otherBuildBackups({
      // %APPDATA% first: the same folder on a real PC, and overridable for the sandboxed harness
      // (Electron's own lookup ignores the variable). scripts/e2e/institute-cross-build.mjs
      appData: process.env.APPDATA || import_electron6.app.getPath("appData"),
      localAppData: process.env.LOCALAPPDATA || (0, import_node_path8.join)(import_electron6.app.getPath("home"), "AppData", "Local"),
      ownUserData: import_electron6.app.getPath("userData")
    })) : [];
    const revoked = dir ? readRevoked(dir) : /* @__PURE__ */ new Set();
    const chosen = pickEnrolment([machine, own ?? legacy, ...others], revoked);
    if (!chosen) {
      if (own) writeCopies(null);
      return null;
    }
    if (!own || own.token !== chosen.token) {
      writeCopies(chosen);
      const from = chosen === legacy ? "the legacy store" : chosen === machine ? "the machine-wide copy" : "another build of the app";
      import_electron_log6.default.info(`[institute] enrolment adopted from ${from}`);
      if (chosen !== legacy) {
        recordDiagnostic({ area: "institute", faultCode: "device-enrolment-adopted", message: `enrolment adopted from ${from}` });
      }
    }
    if (dir && (!machine || machine.token !== chosen.token)) saveMachine(chosen);
    return chosen;
  },
  save(device) {
    writeCopies(device);
    saveMachine(device);
    try {
      getStore2().set("device", device);
      import_electron_log6.default.info("[institute] enrolled with", device.instituteCode, device.label ?? "(unlabelled)");
    } catch (err) {
      import_electron_log6.default.warn("[institute] could not update the legacy store:", err);
    }
  },
  /**
   * Forget this PC's institute.
   *
   * Used when a teacher un-enrols the machine, and when the server reports the token is no
   * longer good (revoked, or the centre suspended). Keeping a token the server has rejected
   * only produces a screen that fails every time it is used.
   */
  clear() {
    var _a, _b;
    let token = ((_a = readCopies()) == null ? void 0 : _a.token) ?? null;
    if (!token) {
      try {
        token = ((_b = getStore2().get("device")) == null ? void 0 : _b.token) ?? null;
      } catch {
      }
    }
    const dir = machineDir();
    if (dir && token) {
      addRevoked(dir, token);
      clearMachineIf(dir, token);
    }
    writeCopies(null);
    try {
      getStore2().set("device", null);
      import_electron_log6.default.info("[institute] device cleared");
    } catch (err) {
      import_electron_log6.default.warn("[institute] could not clear the legacy store:", err);
    }
  }
};


export { instituteDevice };
