// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { findAncestorTypes, findByPid, findByText, walk } from "./pid";
import { colorInFamily, colorsEqual, inchesEqual, indentSpecialEquals, lineSpacingEquals, pointsEqual, resolveParagraphFormat } from "./normalize";
import { DOCUMENT_FONTS } from "./defaults";
import { text } from "./../../examTiming";
var CLASS_RE = {
  latin: /[A-Za-z]/,
  digits: /[0-9\u0966-\u096F]/
};
var DEVANAGARI_LETTER = /[\u0900-\u0963\u0970-\u097F]/;
function textOf2(node) {
  let t = "";
  walk(node, (n) => {
    if (n.type === "text") t += n.text ?? "";
  });
  return t;
}
function cellsWithClass(cells, only) {
  if (!only) return cells;
  const kept = cells.filter((c) => CLASS_RE[only].test(textOf2(c)));
  return kept.length > 0 ? kept : null;
}
function resolveNodes(doc, selector) {
  switch (selector.type) {
    case "paragraph": {
      const node = findByPid(doc, selector.pid);
      return node ? [node] : null;
    }
    case "paragraphs": {
      const nodes = selector.pids.map((pid) => findByPid(doc, pid));
      return nodes.every((n) => n !== null) ? nodes : null;
    }
    case "textMatch": {
      const node = findByText(doc, selector.text);
      return node ? [node] : null;
    }
    case "table": {
      const node = findByPid(doc, selector.pid);
      return node && node.type === "table" ? [node] : null;
    }
    case "anyTable": {
      let found = null;
      walk(doc, (n) => {
        if (!found && n.type === "table") found = n;
      });
      return found ? [found] : null;
    }
    case "textOccurrences": {
      const para = findByPid(doc, selector.pid);
      if (!para) return null;
      const all = collectTextNodes(para);
      const found = all.filter((n) => {
        var _a;
        return ((_a = n.attrs) == null ? void 0 : _a.wordRun) === selector.text;
      });
      if (selector.occurrence != null) {
        const hit = found[selector.occurrence - 1];
        return hit ? [hit] : null;
      }
      const runs = found.length > 0 ? found : all.filter((n) => hasWholeWord(n.text ?? "", selector.text));
      return runs.length > 0 ? runs : null;
    }
    case "tableColumn": {
      const table = nthTable(doc, selector.tableIndex ?? 1);
      if (!table) return null;
      const cells = [];
      for (const row of tableRows(table)) {
        const cell = (row.content ?? [])[selector.column - 1];
        if (cell) cells.push(cell);
      }
      return cells.length > 0 ? cellsWithClass(cells, selector.only) : null;
    }
    case "tableColumns": {
      const table = nthTable(doc, selector.tableIndex ?? 1);
      if (!table) return null;
      const cells = [];
      for (const row of tableRows(table)) {
        const rowCells = row.content ?? [];
        for (const spec of selector.columns) {
          const cell = rowCells[spec === "last" ? rowCells.length - 1 : spec - 1];
          if (cell) cells.push(cell);
        }
      }
      return cells.length > 0 ? cellsWithClass(cells, selector.only) : null;
    }
    case "tableRows": {
      const table = nthTable(doc, selector.tableIndex ?? 1);
      if (!table) return null;
      const rows6 = tableRows(table);
      const cells = [];
      for (const spec of selector.rows) {
        const row = spec === "last" ? rows6[rows6.length - 1] : rows6[spec - 1];
        if (row) cells.push(...row.content ?? []);
      }
      return cells.length > 0 ? cellsWithClass(cells, selector.only) : null;
    }
    case "tableCellsWithText": {
      const table = nthTable(doc, selector.tableIndex ?? 1);
      if (!table) return null;
      const cells = [];
      for (const row of tableRows(table)) {
        const rowCells = row.content ?? [];
        const scoped = selector.column == null ? rowCells : [rowCells[selector.column === "last" ? rowCells.length - 1 : selector.column - 1]];
        for (const cell of scoped) {
          if (!cell) continue;
          let text2 = "";
          walk(cell, (n) => {
            if (n.type === "text") text2 += n.text ?? "";
          });
          if (text2.includes(selector.text)) cells.push(cell);
        }
      }
      return cells.length > 0 ? cells : null;
    }
    case "tableRow": {
      const table = nthTable(doc, selector.tableIndex ?? 1);
      if (!table) return null;
      const rows6 = tableRows(table);
      const row = selector.row === "last" ? rows6[rows6.length - 1] : rows6[selector.row - 1];
      if (!row) return null;
      const cells = row.content ?? [];
      if (cells.length === 0) return [row];
      return cellsWithClass(cells, selector.only);
    }
    case "document":
      return [doc];
  }
}
function nthTable(doc, index) {
  const tables = [];
  walk(doc, (n) => {
    if (n.type === "table") tables.push(n);
  });
  return tables[index - 1] ?? null;
}
function tableRows(table) {
  return (table.content ?? []).filter((n) => n.type !== "text");
}
var WORD_CHAR = /[\p{L}\p{M}\p{N}]/u;
function hasWholeWord(text2, needle) {
  if (!needle) return false;
  for (let i = text2.indexOf(needle); i >= 0; i = text2.indexOf(needle, i + 1)) {
    const before = i > 0 ? text2[i - 1] : "";
    const after = text2[i + needle.length] ?? "";
    if (!(before && WORD_CHAR.test(before)) && !(after && WORD_CHAR.test(after))) return true;
  }
  return false;
}
function collectTextNodes(node) {
  const out = [];
  walk(node, (n) => {
    if (n.type === "text" && n.text) out.push(n);
  });
  return out;
}
function relevantTextNodes(node) {
  return collectTextNodes(node).filter((n) => (n.text ?? "").trim().length > 0);
}
function hasMark(textNode, mark) {
  var _a;
  return !!((_a = textNode.marks) == null ? void 0 : _a.some((m) => m.type === mark));
}
function isUnsure(textNode, prop) {
  var _a, _b;
  const m = (_a = textNode.marks) == null ? void 0 : _a.find((x) => x.type === "unsure");
  const props = (_b = m == null ? void 0 : m.attrs) == null ? void 0 : _b.props;
  return Array.isArray(props) && props.includes(prop);
}
function underlineStyleOf(textNode) {
  var _a, _b;
  const m = (_a = textNode.marks) == null ? void 0 : _a.find((x) => x.type === "underline");
  if (!m) return null;
  return ((_b = m.attrs) == null ? void 0 : _b.style) ?? "single";
}
function textStyleAttr(textNode, attr) {
  var _a, _b;
  const mark = (_a = textNode.marks) == null ? void 0 : _a.find((m) => m.type === "textStyle");
  return (_b = mark == null ? void 0 : mark.attrs) == null ? void 0 : _b[attr];
}
function coverageSatisfied(nodes, predicate, coverage2 = "all") {
  if (nodes.length === 0) return false;
  return coverage2 === "all" ? nodes.every(predicate) : nodes.some(predicate);
}
function evaluateParagraphAssertion(node, assertion) {
  var _a;
  const fmt = resolveParagraphFormat(node.attrs);
  switch (assertion.kind) {
    case "align":
      return fmt.textAlign === assertion.expected;
    case "lineSpacing":
      return lineSpacingEquals(fmt.lineSpacing, assertion.expected);
    case "spaceBefore":
      return pointsEqual(fmt.spaceBefore, assertion.expectedPt);
    case "spaceAfter":
      return pointsEqual(fmt.spaceAfter, assertion.expectedPt);
    case "indentLeft":
      return inchesEqual(fmt.indentLeft, assertion.expectedIn);
    case "indentRight":
      return inchesEqual(fmt.indentRight, assertion.expectedIn);
    case "indentSpecial":
      return indentSpecialEquals(fmt.indentSpecial, assertion.expected);
    case "shadingRemoved": {
      const attrs = node.attrs;
      if (!attrs || attrs.shadingUnknown === true) return false;
      return attrs.shading == null;
    }
    case "paragraphShading": {
      const shading = (_a = node.attrs) == null ? void 0 : _a.shading;
      const colourOk = (hex) => {
        if (assertion.expected) return colorsEqual(hex, assertion.expected);
        if (assertion.family) return colorInFamily(hex, assertion.family, assertion.tone);
        return assertion.changed === true;
      };
      if (shading && colourOk(shading)) return true;
      if (!assertion.acceptHighlight) return false;
      const allRuns = relevantTextNodes(node);
      const matched = allRuns.filter((n) => {
        var _a2;
        return typeof ((_a2 = n.attrs) == null ? void 0 : _a2.wordRun) === "string";
      });
      const runs = matched.length > 0 ? matched : allRuns;
      return runs.length > 0 && runs.every((n) => {
        var _a2, _b;
        const hl = (_a2 = n.marks) == null ? void 0 : _a2.find((m) => m.type === "highlight");
        const hex = (_b = hl == null ? void 0 : hl.attrs) == null ? void 0 : _b.color;
        return !!hex && colourOk(hex);
      });
    }
    case "dropCap": {
      const dc = fmt.dropCap;
      if (!dc) return false;
      if (dc.position !== assertion.position) return false;
      return assertion.lines == null || dc.lines === assertion.lines;
    }
    case "paragraphBorder": {
      const borders = fmt.borders ?? {};
      return assertion.sides.every((side) => {
        const edge = borders[side];
        if (!edge) return false;
        if (assertion.widthPt != null && !pointsEqual(edge.widthPt, assertion.widthPt)) return false;
        if (assertion.color != null && !colorsEqual(edge.color, assertion.color)) return false;
        if (assertion.family != null && !colorInFamily(edge.color, assertion.family, assertion.tone)) return false;
        if (assertion.style != null && edge.style !== assertion.style) return false;
        return true;
      });
    }
    case "tabStops": {
      const stops = fmt.tabStops ?? [];
      return assertion.expected.every((want) => stops.some((got) => inchesEqual(got.positionIn, want.positionIn) && (want.align == null || got.align === want.align) && (want.leader == null || got.leader === want.leader)));
    }
    default:
      return false;
  }
}
function evaluateListAssertion(doc, node, assertion) {
  if (assertion.kind !== "listType") return false;
  const ancestors = findAncestorTypes(doc, node) ?? [];
  const isBullet = ancestors.includes("bulletList");
  const isNumber = ancestors.includes("orderedList");
  switch (assertion.expected) {
    case "bullet":
      return isBullet;
    case "number":
      return isNumber;
    case "none":
      return !isBullet && !isNumber;
  }
}
function evaluateInlineAssertion(node, assertion, only) {
  if (!only) return inlineHolds(relevantTextNodes(node), assertion);
  const runs = relevantTextNodes(node);
  const tagged = runs.some((n) => {
    var _a;
    return ((_a = n.attrs) == null ? void 0 : _a.classRun) === true;
  });
  const isClass = (n) => {
    var _a;
    return tagged ? ((_a = n.attrs) == null ? void 0 : _a.classRun) === true : CLASS_RE[only].test(n.text ?? "");
  };
  const inClass = runs.filter(isClass);
  if (inClass.length === 0 || !inlineHolds(inClass, assertion)) return false;
  if (node.type === "tableCell") return true;
  const others = runs.filter((n) => !isClass(n) && (DEVANAGARI_LETTER.test(n.text ?? "") || /[A-Za-z]/.test(n.text ?? "")));
  return others.every((n) => !inlineHolds([n], assertion));
}
function inlineHolds(nodes, assertion) {
  const coverage2 = "coverage" in assertion ? assertion.coverage : void 0;
  switch (assertion.kind) {
    case "mark":
      return coverageSatisfied(nodes, (n) => hasMark(n, assertion.mark), coverage2);
    // Every run read, and none carries it. Never 'any': one run left as it was is not removed.
    case "markRemoved":
      return coverageSatisfied(nodes, (n) => !hasMark(n, assertion.mark) && !isUnsure(n, assertion.mark), "all");
    case "underlineStyle": {
      const accepted = Array.isArray(assertion.expected) ? assertion.expected : [assertion.expected];
      return coverageSatisfied(nodes, (n) => {
        const style = isUnsure(n, "underline") ? null : underlineStyleOf(n);
        return style !== null && accepted.includes(style);
      }, coverage2);
    }
    case "highlightColor":
      return coverageSatisfied(nodes, (n) => {
        var _a, _b;
        const hl = (_a = n.marks) == null ? void 0 : _a.find((m) => m.type === "highlight");
        const color = (_b = hl == null ? void 0 : hl.attrs) == null ? void 0 : _b.color;
        return !!color && colorInFamily(color, assertion.family, assertion.tone);
      }, coverage2);
    case "markAnyOf":
      return coverageSatisfied(nodes, (n) => assertion.marks.some((m) => hasMark(n, m)), coverage2);
    case "characterSpacing":
      return coverageSatisfied(nodes, (n) => {
        const raw = textStyleAttr(n, "characterSpacing");
        if (raw == null) return false;
        const pt2 = typeof raw === "number" ? raw : parseFloat(String(raw));
        return Number.isFinite(pt2) && pointsEqual(pt2, assertion.expandedByPt);
      }, coverage2);
    case "characterScale":
      return coverageSatisfied(nodes, (n) => {
        const raw = textStyleAttr(n, "characterScale");
        if (raw == null) return false;
        const pct = typeof raw === "number" ? raw : parseFloat(String(raw));
        return Number.isFinite(pct) && Math.abs(pct - assertion.expectedPercent) < 0.5;
      }, coverage2);
    case "kerning":
      return coverageSatisfied(nodes, (n) => {
        const raw = textStyleAttr(n, "kerning");
        if (raw == null) return false;
        const pt2 = typeof raw === "number" ? raw : parseFloat(String(raw));
        return Number.isFinite(pt2) && pointsEqual(pt2, assertion.minSizePt);
      }, coverage2);
    case "fontSize":
      return coverageSatisfied(nodes, (n) => {
        const raw = textStyleAttr(n, "fontSize");
        if (typeof raw !== "string") return false;
        const pt2 = parseFloat(raw);
        return Number.isFinite(pt2) && pointsEqual(pt2, assertion.expectedPt);
      }, coverage2);
    case "fontFamily": {
      const fontEntry = DOCUMENT_FONTS.find((f) => f.label === assertion.expected);
      if (!fontEntry) return false;
      return coverageSatisfied(nodes, (n) => textStyleAttr(n, "fontFamily") === fontEntry.css || textStyleAttr(n, "fontFamilyAscii") === fontEntry.css, coverage2);
    }
    case "fontColor":
      if (!assertion.expected && !assertion.changedFrom && !assertion.family) return false;
      return coverageSatisfied(nodes, (n) => {
        const raw = textStyleAttr(n, "color");
        if (typeof raw !== "string") return false;
        if (assertion.expected) return colorsEqual(raw, assertion.expected);
        if (assertion.family) return colorInFamily(raw, assertion.family, assertion.tone);
        return !colorsEqual(raw, assertion.changedFrom);
      }, coverage2);
    case "fontFamilyAnyOf": {
      const accepted = assertion.expected.map((label) => {
        var _a;
        return (_a = DOCUMENT_FONTS.find((f) => f.label === label)) == null ? void 0 : _a.css;
      }).filter((css) => css !== void 0);
      if (accepted.length === 0) return false;
      return coverageSatisfied(nodes, (n) => {
        const css = textStyleAttr(n, "fontFamily");
        const ascii = textStyleAttr(n, "fontFamilyAscii");
        return accepted.some((a) => a === css || a === ascii);
      }, coverage2);
    }
    case "textCase": {
      const text2 = nodes.map((n) => n.text ?? "").join(" ");
      const latin = text2.replace(/[^A-Za-z\s]/g, " ").trim();
      if (latin.length === 0) return false;
      switch (assertion.expected) {
        case "upper":
          return latin === latin.toUpperCase();
        case "lower":
          return latin === latin.toLowerCase();
        case "titleCase":
          return latin.split(/\s+/).filter(Boolean).every((w) => w[0] === w[0].toUpperCase() && w.slice(1) === w.slice(1).toLowerCase());
        default:
          return false;
      }
    }
    default:
      return false;
  }
}
function evaluateTableAssertion(node, assertion) {
  var _a, _b, _c, _d;
  if (assertion.kind === "cellVerticalAlign") {
    const got = (_a = node.attrs) == null ? void 0 : _a.verticalAlign;
    return got === assertion.expected;
  }
  if (assertion.kind === "rowHeight") {
    const heightIn = (_b = node.attrs) == null ? void 0 : _b.heightIn;
    return typeof heightIn === "number" && inchesEqual(heightIn, assertion.expectedIn);
  }
  if (node.type !== "table") return false;
  const rows6 = node.content ?? [];
  if (assertion.kind === "tableBorder") {
    const b = (_c = node.attrs) == null ? void 0 : _c.borders;
    if (!b) return false;
    const outside = ["top", "right", "bottom", "left"];
    const inside = ["insideH", "insideV"];
    const needed = assertion.scope === "outside" ? outside : assertion.scope === "inside" ? inside : [...outside, ...inside];
    return needed.every((side) => {
      const edge = b[side];
      if (!edge) return false;
      if (assertion.widthPt != null && !pointsEqual(edge.widthPt, assertion.widthPt)) return false;
      if (assertion.color != null && !colorsEqual(edge.color, assertion.color)) return false;
      if (assertion.style != null && edge.style !== assertion.style) return false;
      return true;
    });
  }
  switch (assertion.kind) {
    case "tableRowCount":
      return rows6.length === assertion.expected;
    case "tableColCount": {
      const firstRow = rows6[0];
      const cellCount = ((_d = firstRow == null ? void 0 : firstRow.content) == null ? void 0 : _d.length) ?? 0;
      return cellCount === assertion.expected;
    }
    default:
      return false;
  }
}
function evaluatePageAssertion(settings, assertion) {
  var _a;
  switch (assertion.kind) {
    case "orientation":
      return settings.page.orientation === assertion.expected;
    case "pageSize":
      return settings.page.size === assertion.expected;
    case "margin": {
      const m = settings.page.margins;
      if (assertion.side === "all") {
        return ["top", "right", "bottom", "left"].every((side) => inchesEqual(m[side], assertion.expectedIn));
      }
      return inchesEqual(m[assertion.side], assertion.expectedIn);
    }
    case "columns":
      return settings.page.columns.count === assertion.expectedCount;
    case "gutterMargin":
      return inchesEqual(settings.page.gutter ?? 0, assertion.expectedIn);
    case "absent": {
      switch (assertion.element) {
        case "header":
          return !settings.header.enabled || settings.header.content.trim() === "";
        case "footer":
          return !settings.footer.enabled || settings.footer.content.trim() === "";
        case "pageNumber":
          return !settings.pageNumber.enabled;
        case "watermark":
          return !settings.watermark.enabled;
        default:
          return false;
      }
    }
    case "headerVariant": {
      if (assertion.differentOddEven != null && settings.header.differentOddEven !== assertion.differentOddEven) return false;
      if (assertion.differentFirstPage != null && settings.header.differentFirstPage !== assertion.differentFirstPage) return false;
      if (assertion.firstPageBlank) {
        const first = (_a = settings.header.variants) == null ? void 0 : _a.find((v) => v.type === "first");
        if (!first || first.text.trim() !== "") return false;
      }
      return assertion.differentOddEven != null || assertion.differentFirstPage != null || !!assertion.firstPageBlank;
    }
    case "headerContent": {
      const candidates = settings.header.variants && settings.header.variants.length > 0 ? settings.header.variants.filter((v) => !assertion.variant || v.type === assertion.variant) : settings.header.enabled ? [{
        type: "primary",
        text: settings.header.content,
        align: settings.header.align,
        color: settings.header.color,
        fontSizePt: settings.header.fontSizePt
      }] : [];
      return candidates.some((h) => {
        if (h.text.trim().length === 0) return false;
        if (assertion.align && h.align !== assertion.align) return false;
        if (assertion.color != null && !(h.color && colorsEqual(h.color, assertion.color))) return false;
        if (assertion.fontSizePt != null && !(h.fontSizePt != null && pointsEqual(h.fontSizePt, assertion.fontSizePt))) return false;
        if (assertion.nonEmpty) return true;
        if (assertion.text !== void 0) {
          return h.text.trim() === assertion.text.trim() || assertion.textAlt !== void 0 && h.text.trim() === assertion.textAlt.trim();
        }
        return !!assertion.align;
      });
    }
    case "footerContent": {
      if (!settings.footer.enabled) return false;
      if (assertion.color != null && !(settings.footer.color && colorsEqual(settings.footer.color, assertion.color))) return false;
      if (assertion.fontSizePt != null && !(settings.footer.fontSizePt != null && pointsEqual(settings.footer.fontSizePt, assertion.fontSizePt))) return false;
      if (assertion.align && settings.footer.align !== assertion.align) return false;
      if (assertion.nonEmpty) return settings.footer.content.trim().length > 0;
      if (assertion.text !== void 0) {
        const got = settings.footer.content.trim();
        return got === assertion.text.trim() || assertion.textAlt !== void 0 && got === assertion.textAlt.trim();
      }
      return !!assertion.align;
    }
    case "gutterPosition":
      return settings.page.gutterPosition === assertion.expected;
    case "pageNumberStart":
      return settings.pageNumber.enabled && settings.pageNumber.startAt === assertion.startAt;
    case "footerWordBold": {
      const words = (settings.footer.words ?? []).filter((w) => w.text === assertion.text || assertion.textAlt !== void 0 && w.text === assertion.textAlt);
      return words.length > 0 && words.every((w) => w.bold === true);
    }
    case "pageNumber": {
      if (!settings.pageNumber.enabled) return false;
      if (assertion.position && settings.pageNumber.position !== assertion.position) return false;
      if (assertion.align && settings.pageNumber.align !== assertion.align) return false;
      if (assertion.withTotal && !settings.pageNumber.withTotal) return false;
      return true;
    }
    case "watermark": {
      if (!settings.watermark.enabled || !settings.watermark.text) return false;
      if (assertion.text !== void 0 && settings.watermark.text.trim() !== assertion.text.trim()) return false;
      if (assertion.color !== void 0) {
        if (!settings.watermark.color) return false;
        if (!colorsEqual(settings.watermark.color, assertion.color)) return false;
      }
      if (assertion.family !== void 0 && !(settings.watermark.color && colorInFamily(settings.watermark.color, assertion.family, assertion.tone))) return false;
      if (assertion.font !== void 0 && (settings.watermark.font ?? "").trim().toLowerCase() !== assertion.font.trim().toLowerCase()) return false;
      if (assertion.layout !== void 0) {
        if (settings.watermark.diagonal == null) return false;
        if (settings.watermark.diagonal !== (assertion.layout === "diagonal")) return false;
      }
      return true;
    }
    case "pageColor":
      if (!settings.pageColor) return false;
      return assertion.expected ? colorsEqual(settings.pageColor, assertion.expected) : true;
    case "pageBorder":
      if (!settings.pageBorder) return false;
      if (assertion.style && settings.pageBorder.style !== assertion.style) return false;
      if (assertion.color !== void 0 && !colorsEqual(settings.pageBorder.color, assertion.color)) return false;
      return true;
    default:
      return false;
  }
}
var PARAGRAPH_KINDS = /* @__PURE__ */ new Set([
  "align",
  "lineSpacing",
  "spaceBefore",
  "spaceAfter",
  "indentLeft",
  "indentRight",
  "indentSpecial",
  "paragraphShading",
  "dropCap",
  "tabStops",
  "paragraphBorder",
  "shadingRemoved"
]);
var LIST_KINDS = /* @__PURE__ */ new Set(["listType"]);
var INLINE_KINDS = /* @__PURE__ */ new Set([
  "mark",
  "markAnyOf",
  "fontSize",
  "fontFamily",
  "fontColor",
  "fontFamilyAnyOf",
  "textCase",
  "characterSpacing",
  "characterScale",
  "kerning",
  "markRemoved",
  "underlineStyle",
  "highlightColor"
]);
var TABLE_KINDS = /* @__PURE__ */ new Set([
  "tableRowCount",
  "tableColCount",
  "rowHeight",
  "tableBorder",
  "cellVerticalAlign"
]);
var PAGE_KINDS = /* @__PURE__ */ new Set([
  "orientation",
  "pageSize",
  "margin",
  "columns",
  "headerContent",
  "footerContent",
  "pageNumber",
  "watermark",
  "pageColor",
  "pageBorder",
  "headerVariant",
  "gutterMargin",
  "absent",
  "gutterPosition",
  "pageNumberStart",
  "footerWordBold"
]);
function evaluateAssertion(state, selector, assertion) {
  if (PAGE_KINDS.has(assertion.kind)) {
    return evaluatePageAssertion(state.settings, assertion);
  }
  const nodes = resolveNodes(state.doc, selector);
  if (!nodes) return false;
  if (PARAGRAPH_KINDS.has(assertion.kind)) {
    return nodes.every((n) => evaluateParagraphAssertion(n, assertion));
  }
  if (LIST_KINDS.has(assertion.kind)) {
    return nodes.every((n) => evaluateListAssertion(state.doc, n, assertion));
  }
  if (INLINE_KINDS.has(assertion.kind)) {
    const only = "only" in selector ? selector.only : void 0;
    return nodes.every((n) => evaluateInlineAssertion(n, assertion, only));
  }
  if (TABLE_KINDS.has(assertion.kind)) {
    return nodes.every((n) => evaluateTableAssertion(n, assertion));
  }
  return false;
}


export { evaluateAssertion, resolveNodes, tableRows };
