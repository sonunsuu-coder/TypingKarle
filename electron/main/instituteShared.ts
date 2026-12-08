// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_node_crypto2 from "node:crypto";
import * as import_node_fs5 from "node:fs";
import * as import_node_path7 from "node:path";
var MACHINE_FILE = "institute-device.json";
var REVOKED_FILE = "revoked-device-tokens.json";
var BUILD_BACKUP_FILE = "institute-device.backup.json";
var PRODUCT_DIR_NAMES = ["TypingWale", "TypingWale Lab"];
function valid(d) {
  const x = d;
  return x && typeof x.token === "string" && x.token && typeof x.instituteId === "string" && x.instituteId ? x : null;
}
function tokenFingerprint(token) {
  return (0, import_node_crypto2.createHash)("sha256").update(token).digest("hex").slice(0, 32);
}
function readJson(path7) {
  try {
    if (!(0, import_node_fs5.existsSync)(path7)) return null;
    return JSON.parse((0, import_node_fs5.readFileSync)(path7, "utf8"));
  } catch {
    return null;
  }
}
function writeJsonAtomic(path7, value) {
  try {
    const tmp = `${path7}.${process.pid}.tmp`;
    (0, import_node_fs5.writeFileSync)(tmp, JSON.stringify(value), "utf8");
    (0, import_node_fs5.renameSync)(tmp, path7);
    return true;
  } catch {
    try {
      (0, import_node_fs5.writeFileSync)(path7, JSON.stringify(value), "utf8");
      return true;
    } catch {
      return false;
    }
  }
}
function otherBuildBackups(opts) {
  const out = [];
  const own = opts.ownUserData;
  for (const name of PRODUCT_DIR_NAMES) out.push((0, import_node_path7.join)(opts.appData, name, BUILD_BACKUP_FILE));
  try {
    const pkgRoot = (0, import_node_path7.join)(opts.localAppData, "Packages");
    for (const pkg of (0, import_node_fs5.readdirSync)(pkgRoot)) {
      if (!/typingwale/i.test(pkg)) continue;
      for (const name of PRODUCT_DIR_NAMES) out.push((0, import_node_path7.join)(pkgRoot, pkg, "LocalCache", "Roaming", name, BUILD_BACKUP_FILE));
    }
  } catch {
  }
  return out.filter((p) => (0, import_node_path7.resolve)((0, import_node_path7.dirname)(p)).toLowerCase() !== (0, import_node_path7.resolve)(own).toLowerCase());
}
function readRevoked(machineDir2) {
  const list = readJson((0, import_node_path7.join)(machineDir2, REVOKED_FILE));
  return new Set(Array.isArray(list) ? list.filter((x) => typeof x === "string") : []);
}
function addRevoked(machineDir2, token) {
  try {
    (0, import_node_fs5.mkdirSync)(machineDir2, { recursive: true });
  } catch {
  }
  const set = readRevoked(machineDir2);
  set.add(tokenFingerprint(token));
  writeJsonAtomic((0, import_node_path7.join)(machineDir2, REVOKED_FILE), [...set].slice(-200));
}
function readMachine(machineDir2) {
  return valid(readJson((0, import_node_path7.join)(machineDir2, MACHINE_FILE)));
}
function writeMachine(machineDir2, device) {
  try {
    (0, import_node_fs5.mkdirSync)(machineDir2, { recursive: true });
  } catch {
  }
  return writeJsonAtomic((0, import_node_path7.join)(machineDir2, MACHINE_FILE), device);
}
function clearMachineIf(machineDir2, token) {
  const held = readMachine(machineDir2);
  if (held && held.token === token) {
    try {
      (0, import_node_fs5.rmSync)((0, import_node_path7.join)(machineDir2, MACHINE_FILE), { force: true });
    } catch {
    }
  }
}
function pickEnrolment(candidates, revoked) {
  let best = null;
  for (const c of candidates) {
    const d = valid(c);
    if (!d || revoked.has(tokenFingerprint(d.token))) continue;
    if (!best || Date.parse(d.enrolledAt || "") > Date.parse(best.enrolledAt || "")) best = d;
  }
  return best;
}
function readOtherBuilds(paths) {
  return paths.map((p) => valid(readJson(p))).filter((d) => !!d);
}


export { PRODUCT_DIR_NAMES, addRevoked, clearMachineIf, otherBuildBackups, pickEnrolment, readMachine, readOtherBuilds, readRevoked, writeMachine };
