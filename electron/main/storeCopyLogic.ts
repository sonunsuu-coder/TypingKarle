// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

var STORE_PACKAGE_NAME = "TypingWale.TypingWale";
var STORE_PACKAGE_FAMILY = "TypingWale.TypingWale_qkhx1etfmqwsr";
function decideStoreCopy(f) {
  if (f.storeInstalledAt == null) return { action: "none", reason: "no-store-copy" };
  if (f.exeInstalledAt == null) return { action: "remove-store", reason: "exe-time-unknown" };
  if (f.exeInstalledAt >= f.storeInstalledAt) return { action: "remove-store", reason: "exe-installed-later" };
  return { action: "keep", reason: "store-installed-later" };
}
var STORE_COPY_RETRY_MS = 24 * 60 * 60 * 1e3;
function shouldAttemptRemoval(record, storeInstalledAt, now2) {
  if (!record || record.storeInstalledAt !== storeInstalledAt) return true;
  if (record.result === "failed") return now2 - record.at >= STORE_COPY_RETRY_MS;
  return false;
}
function parseInstalledAtMarker(regOutput) {
  const m = /InstalledAt\s+REG_(?:SZ|DWORD|QWORD)\s+(0x[0-9a-fA-F]+|\d+)/.exec(regOutput);
  if (!m) return null;
  const seconds = m[1].startsWith("0x") ? parseInt(m[1], 16) : Number(m[1]);
  if (!Number.isFinite(seconds) || seconds < 1577836800 || seconds > 4102444800) return null;
  return seconds * 1e3;
}
function parseRemovalOutput(stdout) {
  const removed = /^removed\s+(\S+)/m.exec(stdout);
  if (removed) return { removed: true, absent: false, version: removed[1] };
  return { removed: false, absent: /^absent\b/m.test(stdout) };
}


export { STORE_PACKAGE_FAMILY, STORE_PACKAGE_NAME, decideStoreCopy, parseInstalledAtMarker, parseRemovalOutput, shouldAttemptRemoval };
