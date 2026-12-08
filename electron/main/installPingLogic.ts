// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

function localDay(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function pingDue(state, now2) {
  return !(state == null ? void 0 : state.lastSentDay) || state.lastSentDay !== localDay(now2);
}
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
function validState(raw) {
  if (!raw || typeof raw !== "object") return null;
  const s = raw;
  if (typeof s.installId !== "string" || !UUID.test(s.installId)) return null;
  return { installId: s.installId, lastSentDay: typeof s.lastSentDay === "string" ? s.lastSentDay : void 0 };
}
function installKindOf(exePath) {
  const exe = exePath.toLowerCase().split("\\").join("/");
  if (exe.includes("/windowsapps/")) return "store";
  if (exe.includes("/program files")) return "machine";
  if (exe.includes("/appdata/local/programs/")) return "user";
  return "other";
}
function pingBody(state, version, exePath, mode, os8, arch) {
  return {
    p_install_id: state.installId,
    p_version: version,
    p_kind: installKindOf(exePath),
    p_mode: mode === "lab" ? "lab" : "consumer",
    p_os: os8.slice(0, 32),
    p_arch: arch.slice(0, 16)
  };
}


export { UUID, installKindOf, localDay, pingBody, pingDue, validState };
