// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

var PREFIX_LENGTH = 40;
function buildEvaluateCommand(set) {
  var _a;
  const paragraphs = {};
  const bodyNodes = (((_a = set == null ? void 0 : set.startDoc) == null ? void 0 : _a.content) ?? []).filter((n) => (n == null ? void 0 : n.type) !== "table");
  bodyNodes.forEach((node, i) => {
    var _a2;
    const text2 = ((node == null ? void 0 : node.content) ?? []).map((t) => (t == null ? void 0 : t.text) ?? "").join("");
    if (text2) paragraphs[((_a2 = node == null ? void 0 : node.attrs) == null ? void 0 : _a2.pid) ?? `p${i + 1}`] = text2.slice(0, PREFIX_LENGTH);
  });
  const words = {};
  const classes = {};
  const tableClasses = /* @__PURE__ */ new Set();
  const cellWords = /* @__PURE__ */ new Set();
  const footerWords = /* @__PURE__ */ new Set();
  for (const q of (set == null ? void 0 : set.questions) ?? []) {
    const sel = q == null ? void 0 : q.selector;
    if ((sel == null ? void 0 : sel.type) === "textOccurrences") (words[sel.pid] ??= []).push(sel.text);
    if ((sel == null ? void 0 : sel.only) && sel.type === "paragraph") classes[sel.pid] = sel.only;
    if ((sel == null ? void 0 : sel.only) && /^table(Column|Columns|Row|Rows)$/.test(sel.type)) tableClasses.add(sel.only);
    if ((sel == null ? void 0 : sel.type) === "tableCellsWithText") cellWords.add(sel.text);
    for (const a of (q == null ? void 0 : q.assertions) ?? []) {
      if ((a == null ? void 0 : a.kind) === "footerWordBold") {
        footerWords.add(a.text);
        if (a.textAlt) footerWords.add(a.textAlt);
      }
    }
  }
  const cfg = JSON.stringify({
    paragraphs,
    words,
    classes,
    tableClasses: [...tableClasses],
    cellWords: [...cellWords],
    ...footerWords.size ? { footerWords: [...footerWords] } : {},
    ...(set == null ? void 0 : set.krutiFont) ? { krutiFont: set.krutiFont } : {}
  });
  return `EVALUATE:${Buffer.from(cfg, "utf8").toString("base64")}`;
}


export { buildEvaluateCommand };
