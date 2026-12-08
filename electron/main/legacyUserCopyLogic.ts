// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { installKindOf } from "./installPingLogic";
function norm(p) {
  return p.replace(/\//g, "\\").replace(/\\+$/, "").toLowerCase();
}
function isInside(p, dir) {
  const a = norm(p), d = norm(dir);
  return a === d || a.startsWith(d + "\\");
}
function planLegacyCleanup(f) {
  if (installKindOf(f.exePath) !== "machine") return { act: false, reason: "not-per-machine" };
  if (isInside(f.exePath, f.legacyDir)) return { act: false, reason: "running-from-it" };
  if (!f.legacyLooksLikeOurs) return { act: false, reason: "no-leftover" };
  const shortcuts = f.shortcuts.filter((s) => /\.lnk$/i.test(s.path) && s.target != null && isInside(s.target, f.legacyDir)).map((s) => s.path);
  return { act: true, shortcuts };
}


export { isInside, planLegacyCleanup };
