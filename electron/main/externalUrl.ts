// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

var ALLOWED_PROTOCOLS = /* @__PURE__ */ new Set(["https:", "http:", "mailto:"]);
var ALLOWED_STORE_URLS = /* @__PURE__ */ new Set([
  "ms-windows-store://pdp/?productid=9p913rvbtgpn",
  "ms-windows-store://downloadsandupdates"
]);
function isAllowedExternalUrl(raw) {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > 4096) return false;
  if (/[\u0000-\u001f\u007f]/.test(raw)) return false;
  if (ALLOWED_STORE_URLS.has(raw.toLowerCase())) return true;
  let url;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (!ALLOWED_PROTOCOLS.has(url.protocol)) return false;
  if (url.protocol !== "mailto:" && url.hostname.length === 0) return false;
  return true;
}
function isOwnDocumentUrl(raw, devServerUrl) {
  if (raw.startsWith("file:")) return true;
  if (devServerUrl && raw.startsWith(devServerUrl)) return true;
  return false;
}


export { isAllowedExternalUrl, isOwnDocumentUrl };
