// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

var ADDRESSABLE_TYPES = ["paragraph", "heading", "table"];
function isAddressable(node) {
  return !!node.type && ADDRESSABLE_TYPES.includes(node.type);
}
function walk(doc, visit) {
  var _a;
  visit(doc);
  (_a = doc.content) == null ? void 0 : _a.forEach((child) => walk(child, visit));
}
function findByPid(doc, pid) {
  let found = null;
  walk(doc, (node) => {
    var _a;
    if (!found && isAddressable(node) && ((_a = node.attrs) == null ? void 0 : _a.pid) === pid) found = node;
  });
  return found;
}
function textOf(node) {
  let out = "";
  walk(node, (n) => {
    if (n.type === "text" && typeof n.text === "string") out += n.text;
  });
  return out;
}
function findByText(doc, text2) {
  let found = null;
  walk(doc, (node) => {
    if (!found && isAddressable(node) && textOf(node).includes(text2)) found = node;
  });
  return found;
}
function findAncestorTypes(doc, target2) {
  function recurse(node, path7) {
    if (node === target2) return path7;
    if (!node.content) return null;
    for (const child of node.content) {
      const result = recurse(child, node.type ? [...path7, node.type] : path7);
      if (result) return result;
    }
    return null;
  }
  return recurse(doc, []);
}


export { findAncestorTypes, findByPid, findByText, walk };
