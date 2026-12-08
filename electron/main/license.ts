// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_crypto from "crypto";
import * as import_child_process from "child_process";
import * as import_os from "os";
import * as import_https from "https";
import * as import_electron_log from "electron-log";
import __mod_dotenv from "dotenv";
import ElectronStore from "electron-store";
import { UUID } from "./installPingLogic";
if (process.env.NODE_ENV !== "production") {
  try {
    __mod_dotenv.config();
  } catch {
  }
}
var HMAC_SECRET = "8b58fc0099e3d3bbd05719e85ffdc7e0759fc632cfa5168ecb14aa622f7c32f3";
var EDGE_FUNCTION_URL = `${"https://api.typingwale.com"}/functions/v1/license`;
var PHONE_HOME_INTERVAL_MS = 7 * 24 * 60 * 60 * 1e3;
var GRACE_PERIOD_MS = 7 * 24 * 60 * 60 * 1e3;
var SOFT_LOCK_AFTER_MS = 30 * 24 * 60 * 60 * 1e3;
function now() {
  if (process.env.NODE_ENV === "production") return Date.now();
  const days = parseFloat(process.env.LICENSE_DEV_OFFSET_DAYS ?? "0");
  const offsetMs = isNaN(days) ? 0 : days * 24 * 60 * 60 * 1e3;
  return Date.now() + offsetMs;
}
var _cachedMachineId = null;
var _deviceStore = null;
function getDeviceStore() {
  if (!_deviceStore) _deviceStore = new ElectronStore({ name: "tw-device", clearInvalidConfig: true });
  return _deviceStore;
}
function hash32(raw) {
  return (0, import_crypto.createHash)("sha256").update(`tw_license:${raw}`).digest("hex").slice(0, 32);
}
function computeHardwareId() {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  try {
    const raw = (_c = (_b = (_a = (0, import_child_process.execSync)("wmic csproduct get UUID /value", { timeout: 5e3 }).toString().match(/UUID=(.+)/)) == null ? void 0 : _a[1]) == null ? void 0 : _b.trim()) == null ? void 0 : _c.toLowerCase();
    if (raw && raw !== "ffffffff-ffff-ffff-ffff-ffffffffffff" && raw.length > 10) return hash32(raw);
  } catch {
  }
  try {
    const out = (0, import_child_process.execSync)('reg query "HKLM\\SOFTWARE\\Microsoft\\Cryptography" /v MachineGuid', { timeout: 5e3 }).toString();
    const guid = (_f = (_e = (_d = out.match(/MachineGuid\s+REG_SZ\s+([0-9a-fA-F-]+)/i)) == null ? void 0 : _d[1]) == null ? void 0 : _e.trim()) == null ? void 0 : _f.toLowerCase();
    if (guid && guid.length > 10) return hash32(`mguid:${guid}`);
  } catch {
  }
  try {
    const serial = ((_h = (_g = (0, import_child_process.execSync)(`wmic logicaldisk where "DeviceID='C:'" get VolumeSerialNumber /value`, { timeout: 5e3 }).toString().match(/VolumeSerialNumber=(.+)/)) == null ? void 0 : _g[1]) == null ? void 0 : _h.trim()) ?? "";
    if (serial) return hash32(`${import_os.default.hostname()}|${serial}`);
  } catch {
  }
  return hash32(import_os.default.hostname());
}
function getMachineId() {
  if (_cachedMachineId) return _cachedMachineId;
  try {
    const saved = getDeviceStore().get("machineId");
    if (typeof saved === "string" && saved.length === 32) {
      _cachedMachineId = saved;
      return saved;
    }
  } catch {
  }
  const id = computeHardwareId();
  _cachedMachineId = id;
  try {
    getDeviceStore().set("machineId", id);
  } catch {
  }
  return id;
}
function computeHmac(receipt) {
  const sorted = Object.fromEntries(
    Object.keys(receipt).sort().map((k) => [k, receipt[k]])
  );
  const payload = JSON.stringify(sorted);
  return (0, import_crypto.createHmac)("sha256", HMAC_SECRET).update(payload).digest("hex");
}
function isReceiptValid(receipt, signature) {
  const expected = computeHmac(receipt);
  if (expected.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return diff === 0;
}
function createLicenseStore() {
  const machineId = getMachineId();
  const encKey = (0, import_crypto.createHash)("sha256").update(`tw_store_enc:${machineId}`).digest("hex").slice(0, 32);
  return new ElectronStore({
    name: "license-data",
    encryptionKey: encKey,
    /*
     * A store that cannot be decrypted must not take the app down.
     *
     * The key is derived from the machine id, so anything that changes that id — hardware
     * replaced, or the MSIX package identity shifting under a Store update — makes the
     * existing file decrypt to binary noise. conf then hands that to JSON.parse, which
     * throws SyntaxError, and conf RETHROWS it out of its `store` getter unless this flag
     * is set. That escaped as an unhandled rejection during startup: 15 reports in
     * production, all from Store installs, all reading
     * "SyntaxError: Unexpected token ... is not valid JSON at ElectronStore._deserialize".
     *
     * Clearing is the correct recovery, not a workaround: the receipt is re-fetched from
     * the server on the next phone-home, so the user loses nothing but a cache. Crashing
     * instead of clearing loses them the whole app.
     */
    clearInvalidConfig: true,
    defaults: {
      receipt: null,
      signature: null,
      lastPhoneHome: null,
      phoneHomeFailedAt: null
    }
  });
}
var _licenseStore = null;
function getStore() {
  if (!_licenseStore) {
    const disk = createLicenseStore();
    const kept = { ...disk.store };
    _licenseStore = {
      // A fresh copy each time, as a read from disk gave: a caller cannot alter what is kept.
      get: (key) => {
        const value = kept[key];
        return value !== null && typeof value === "object" ? JSON.parse(JSON.stringify(value)) : value;
      },
      set: (key, value) => {
        disk.set(key, value);
        kept[key] = value !== null && typeof value === "object" ? JSON.parse(JSON.stringify(value)) : value;
      }
    };
  }
  return _licenseStore;
}
function postJson(url, body) {
  return new Promise((resolve3, reject) => {
    const data = JSON.stringify(body);
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      path: urlObj.pathname,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(data)
      },
      timeout: 15e3
    };
    const req = import_https.default.request(options, (res) => {
      let raw = "";
      res.on("data", (chunk) => raw += chunk);
      res.on("end", () => {
        try {
          resolve3({ status: res.statusCode, body: JSON.parse(raw) });
        } catch {
          reject(new Error("Invalid JSON response"));
        }
      });
    });
    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy();
      reject(new Error("Request timed out"));
    });
    req.write(data);
    req.end();
  });
}
var LicenseManager = class {
  /** Get current license status without network call */
  getStatus() {
    const store2 = getStore();
    const receipt = store2.get("receipt");
    const signature = store2.get("signature");
    const lastPhoneHome = store2.get("lastPhoneHome");
    const phoneHomeFailedAt = store2.get("phoneHomeFailedAt");
    if (!receipt || !signature) return "unlicensed";
    if (receipt.machineId !== getMachineId()) {
      import_electron_log.default.warn("License: machine ID mismatch \u2014 receipt does not belong to this PC");
      return "unlicensed";
    }
    if (!isReceiptValid(receipt, signature)) {
      import_electron_log.default.warn("License: HMAC signature invalid \u2014 receipt tampered");
      return "unlicensed";
    }
    if (new Date(receipt.expiresAt).getTime() < now()) {
      return "expired";
    }
    const n = now();
    if (lastPhoneHome && n - lastPhoneHome > PHONE_HOME_INTERVAL_MS) {
      if (phoneHomeFailedAt) {
        if (n - phoneHomeFailedAt > SOFT_LOCK_AFTER_MS) return "soft_locked";
        if (n - phoneHomeFailedAt > GRACE_PERIOD_MS) return "grace";
      }
    }
    return "active";
  }
  getReceipt() {
    return getStore().get("receipt") ?? null;
  }
  /** Activate a license key — contacts server, stores signed receipt */
  async activate(key) {
    var _a;
    const machineId = getMachineId();
    import_electron_log.default.info("License: activating key", key.slice(0, 8) + "...");
    let res;
    try {
      res = await postJson(EDGE_FUNCTION_URL, { action: "activate", key, machineId });
    } catch (err) {
      import_electron_log.default.error("License: activation network error:", err.message);
      return { success: false, error: "Cannot connect to activation server. Check your internet connection." };
    }
    if (res.status !== 200) {
      const msg = ((_a = res.body) == null ? void 0 : _a.error) ?? "Activation failed";
      import_electron_log.default.warn("License: activation rejected:", msg);
      return { success: false, error: msg };
    }
    const { receipt, signature } = res.body;
    if (!receipt || !signature) return { success: false, error: "Invalid server response" };
    if (!isReceiptValid(receipt, signature)) {
      import_electron_log.default.error("License: server returned invalid HMAC \u2014 possible MITM");
      return { success: false, error: "Security verification failed. Contact support." };
    }
    const store2 = getStore();
    store2.set("receipt", receipt);
    store2.set("signature", signature);
    store2.set("lastPhoneHome", now());
    store2.set("phoneHomeFailedAt", null);
    import_electron_log.default.info("License: activated successfully, expires", receipt.expiresAt);
    return { success: true };
  }
  /** Verify with server (called every 7 days) */
  async phoneHome() {
    var _a, _b, _c;
    const store2 = getStore();
    const receipt = store2.get("receipt");
    if (!receipt) return;
    const machineId = getMachineId();
    import_electron_log.default.info("License: phone-home verification...");
    let res;
    try {
      res = await postJson(EDGE_FUNCTION_URL, { action: "verify", key: receipt.key, machineId });
    } catch (err) {
      import_electron_log.default.warn("License: phone-home failed (offline?):", err.message);
      if (!store2.get("phoneHomeFailedAt")) {
        store2.set("phoneHomeFailedAt", now());
      }
      return;
    }
    if (res.status === 403 && ((_b = (_a = res.body) == null ? void 0 : _a.error) == null ? void 0 : _b.includes("revoked"))) {
      import_electron_log.default.warn("License: key revoked by server");
      store2.set("receipt", null);
      store2.set("signature", null);
      return;
    }
    if (res.status === 200 && ((_c = res.body) == null ? void 0 : _c.status) === "active") {
      const { receipt: newReceipt, signature } = res.body;
      if (newReceipt && signature && isReceiptValid(newReceipt, signature)) {
        store2.set("receipt", newReceipt);
        store2.set("signature", signature);
      }
      store2.set("lastPhoneHome", now());
      store2.set("phoneHomeFailedAt", null);
      import_electron_log.default.info("License: phone-home OK");
    }
  }
  /** Run phone-home if overdue */
  async maybePhoneHome() {
    const lastPhoneHome = getStore().get("lastPhoneHome");
    if (!lastPhoneHome || now() - lastPhoneHome > PHONE_HOME_INTERVAL_MS) {
      await this.phoneHome();
    }
  }
  /** Clear stored license (for deactivation/support) */
  clearLicense() {
    const store2 = getStore();
    store2.set("receipt", null);
    store2.set("signature", null);
    store2.set("lastPhoneHome", null);
    store2.set("phoneHomeFailedAt", null);
    import_electron_log.default.info("License: cleared");
  }
};
var licenseManager = new LicenseManager();


export { licenseManager };
