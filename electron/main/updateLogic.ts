// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

function parseVersion(raw) {
  if (typeof raw !== "string") return null;
  const m = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/.exec(raw.trim());
  if (!m) return null;
  return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]), prerelease: m[4] ?? null };
}
function compareVersions(a, b) {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  if (!pa || !pb) return null;
  for (const k of ["major", "minor", "patch"]) {
    if (pa[k] !== pb[k]) return pa[k] > pb[k] ? 1 : -1;
  }
  if (pa.prerelease === pb.prerelease) return 0;
  if (pa.prerelease === null) return 1;
  if (pb.prerelease === null) return -1;
  return pa.prerelease > pb.prerelease ? 1 : pa.prerelease < pb.prerelease ? -1 : 0;
}
function isNewerVersion(latest, current) {
  return compareVersions(latest, current) === 1;
}
var INSTALL_RETRY_AFTER_MS = 24 * 60 * 60 * 1e3;
function recordAfterLaunch(record, currentVersion) {
  if (!record) return null;
  if (compareVersions(record.version, currentVersion) !== 1) return null;
  return record;
}
function autoInstallAllowed(record, pendingVersion, now2) {
  if (!record || record.version !== pendingVersion) return true;
  if (record.attempts <= 0) return true;
  return now2 - record.lastAttemptAt >= INSTALL_RETRY_AFTER_MS;
}
function installLooksBlocked(record, pendingVersion) {
  return !!record && record.version === pendingVersion && record.attempts >= 1;
}
function noteInstallAttempt(record, version, how, now2) {
  const attempts = record && record.version === version ? record.attempts + 1 : 1;
  return { version, attempts, lastAttemptAt: now2, how };
}
function classifyUpdateError(statusAtError) {
  return statusAtError === "available" || statusAtError === "downloading" ? "download" : "check";
}
function isDevOnlyUpdateError(message) {
  return /app-update\.yml/.test(message) || /not packed/.test(message);
}
function shortErrorMessage(err, max = 300) {
  const raw = err instanceof Error ? err.message : String(err ?? "Unknown error");
  return raw.split(/\r?\n/)[0].trim().slice(0, max) || "Unknown error";
}
function storeVersionOnOffer(storeVersion, current) {
  const v = typeof storeVersion === "string" ? storeVersion.trim() : "";
  return v && isNewerVersion(v, current) ? v : null;
}
var CHECK_EVERY_MS = 30 * 6e4;
var CHECK_JITTER_MS = 5 * 6e4;
var MIN_GAP_BETWEEN_CHECKS_MS = 2 * 6e4;
function jitteredDelay(base, jitter, random = Math.random) {
  return base + Math.floor(random() * jitter);
}
function dueForCheck(lastCheckedAt, now2, gap) {
  return !lastCheckedAt || now2 - lastCheckedAt >= gap;
}


export { CHECK_EVERY_MS, CHECK_JITTER_MS, MIN_GAP_BETWEEN_CHECKS_MS, autoInstallAllowed, classifyUpdateError, dueForCheck, installLooksBlocked, isDevOnlyUpdateError, isNewerVersion, jitteredDelay, noteInstallAttempt, recordAfterLaunch, shortErrorMessage, storeVersionOnOffer };
