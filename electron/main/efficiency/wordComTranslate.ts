// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { text } from "./../examTiming";
import { runs } from "./../performanceMode";
import { DEFAULT_SETTINGS, DOCUMENT_FONTS, PAGE_SIZES } from "./scoring/defaults";
import { page } from "./../oauthLoopback";
var WD_UNDEFINED = 9999999;
var HIGHLIGHT_HEX = {
  1: "#000000",
  2: "#0000ff",
  3: "#00ffff",
  4: "#00ff00",
  5: "#ff00ff",
  6: "#ff0000",
  7: "#ffff00",
  8: "#ffffff",
  9: "#000080",
  10: "#008080",
  11: "#008000",
  12: "#800080",
  13: "#800000",
  14: "#808000",
  15: "#808080",
  16: "#c0c0c0"
};
function mapAlign(n) {
  return { 0: "left", 1: "center", 2: "right", 3: "justify" }[n] ?? "left";
}
function mapLineSpacing(rule, at) {
  if (rule === 0) return { rule: "single" };
  if (rule === 1) return { rule: "onePointFive" };
  if (rule === 2) return { rule: "double" };
  if (rule === 3) return { rule: "atLeast", at: at ?? 0 };
  if (rule === 4) return { rule: "exactly", at: at ?? 0 };
  if (rule === 5) return { rule: "multiple", at: at != null ? at / 12 : 1 };
  return { rule: "multiple", at: 1 };
}
function resolvedHex(hex) {
  if (typeof hex !== "string") return null;
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  return m ? `#${m[1].toLowerCase()}` : null;
}
function mapColor(colorRaw) {
  if (colorRaw === WD_UNDEFINED || colorRaw === -16777216 || colorRaw === 0) return "#000000";
  const raw = colorRaw;
  const r = raw & 255;
  const g = raw >> 8 & 255;
  const b = raw >> 16 & 255;
  const hex = (n) => n.toString(16).padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}
function mapFontFamilyCss(fontName, documentFonts) {
  if (!fontName) return null;
  const entry = documentFonts.find((f) => f.label === fontName);
  return entry ? entry.css : null;
}
function inferPageSize(widthPt, heightPt, orientation, pageSizes) {
  const [wIn, hIn] = orientation === 1 ? [heightPt / 72, widthPt / 72] : [widthPt / 72, heightPt / 72];
  const TOL = 0.05;
  for (const [name, dims] of Object.entries(pageSizes)) {
    if (Math.abs(dims.width - wIn) <= TOL && Math.abs(dims.height - hIn) <= TOL) return name;
  }
  return "custom";
}
var UNDERLINE_STYLE = { 1: "single", 2: "words", 3: "double", 4: "dotted", 6: "thick" };
function shadingUnknown(raw, hex) {
  if (hex) return false;
  return raw === null || raw === void 0 || raw === WD_UNDEFINED;
}
var WD_COLOR_AUTOMATIC = -16777216;
function mapShading(raw) {
  if (raw === null || raw === void 0) return null;
  if (raw === WD_UNDEFINED || raw === WD_COLOR_AUTOMATIC) return null;
  return mapColor(raw);
}
function shownShading(fill, textureRaw, foreRaw) {
  const t = typeof textureRaw === "number" ? textureRaw : 0;
  if (t <= 0 || t > 1e3) return fill;
  const fore = mapShading(foreRaw) ?? "#000000";
  const back = fill ?? "#FFFFFF";
  const ch = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const k = t / 1e3;
  return "#" + [0, 1, 2].map((i) => Math.round(ch(fore, i) * k + ch(back, i) * (1 - k)).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function marksForRun(facts, documentFonts) {
  const marks = [];
  const on = (v) => v === -1;
  if (on(facts.bold)) marks.push({ type: "bold" });
  if (on(facts.italic)) marks.push({ type: "italic" });
  if (on(facts.strike) || on(facts.doubleStrike)) marks.push({ type: "strike" });
  if (on(facts.doubleStrike)) marks.push({ type: "doubleStrike" });
  if (on(facts.hidden)) marks.push({ type: "hidden" });
  if (on(facts.outline)) marks.push({ type: "outline" });
  if (on(facts.shadow) || on(facts.textShadow)) marks.push({ type: "shadow" });
  if (on(facts.superscript)) marks.push({ type: "superscript" });
  if (on(facts.subscript)) marks.push({ type: "subscript" });
  if (facts.underline !== 0 && facts.underline !== WD_UNDEFINED && facts.underline !== void 0) {
    marks.push({ type: "underline", attrs: { style: UNDERLINE_STYLE[facts.underline] ?? "other" } });
  }
  const unsure = [
    ["bold", facts.bold],
    ["italic", facts.italic],
    ["underline", facts.underline],
    ["strike", facts.strike],
    ["doubleStrike", facts.doubleStrike],
    ["shadow", facts.shadow],
    ["shadow", facts.textShadow],
    ["subscript", facts.subscript],
    ["superscript", facts.superscript],
    ["highlight", facts.highlight]
  ].filter(([, v]) => v === void 0 || v === WD_UNDEFINED).map(([k]) => k);
  if (unsure.length) marks.push({ type: "unsure", attrs: { props: unsure } });
  if (facts.highlight !== void 0 && facts.highlight !== 0 && facts.highlight !== WD_UNDEFINED) {
    marks.push({ type: "highlight", attrs: { color: HIGHLIGHT_HEX[facts.highlight] ?? null } });
  }
  if (on(facts.smallCaps)) marks.push({ type: "smallCaps" });
  if (on(facts.allCaps)) marks.push({ type: "allCaps" });
  const num = (v) => v === void 0 || v === WD_UNDEFINED ? null : v;
  marks.push({
    type: "textStyle",
    attrs: {
      fontFamily: mapFontFamilyCss(facts.fontName, documentFonts),
      // Word keeps Hindi in a Devanagari font after "Arial" is picked in the font box; the
      // Latin slot is what that box shows, so a font question accepts either.
      fontFamilyAscii: mapFontFamilyCss(facts.fontNameAscii, documentFonts),
      fontSize: facts.fontSize === WD_UNDEFINED ? null : `${facts.fontSize}pt`,
      // The resolved hex wins: a theme colour cannot be recovered from the int.
      color: resolvedHex(facts.colorHex) ?? mapColor(facts.colorRaw),
      // Font > Advanced, read as plain numbers so the checkers can compare directly.
      // Word reports Spacing in points (signed: negative is Condensed), Scaling as a
      // percentage, and Kerning as the minimum size at which it applies (0 = off).
      characterSpacing: num(facts.charSpacing),
      characterScale: num(facts.charScale),
      kerning: num(facts.kerning)
    }
  });
  return marks;
}
function nodesFromSpans(fullText, aggregate, spans, documentFonts, classSpans = /* @__PURE__ */ new Set()) {
  const sorted = spans.filter((r) => typeof r.start === "number" && typeof r.text === "string" && r.text.length > 0).sort((a, b) => a.start - b.start);
  const nodes = [];
  let at = 0;
  for (const run3 of sorted) {
    const start = run3.start;
    const end = start + run3.text.length;
    if (start < at || end > fullText.length) continue;
    if (start > at) nodes.push({ type: "text", text: fullText.slice(at, start), marks: marksForRun(aggregate, documentFonts) });
    nodes.push({
      type: "text",
      text: fullText.slice(start, end),
      marks: marksForRun(run3, documentFonts),
      ...classSpans.has(run3) ? { attrs: { classRun: true } } : {},
      // A run Word's own Find matched, named by the word searched for: those are the
      // occurrences a question about that word is graded on (see textOccurrences).
      ...run3.probe ? { attrs: { wordRun: run3.probe } } : {}
    });
    at = end;
  }
  if (at < fullText.length) nodes.push({ type: "text", text: fullText.slice(at), marks: marksForRun(aggregate, documentFonts) });
  return nodes.length > 0 ? nodes : [{ type: "text", text: fullText || " ", marks: marksForRun(aggregate, documentFonts) }];
}
function buildTextNodes(facts, documentFonts) {
  const fullText = facts.text || " ";
  const probed = Object.entries(facts.wordRuns ?? {}).filter(([, runs2]) => runs2 && runs2.length > 0);
  const wordSpans = probed.flatMap(([needle2, runs2]) => runs2.map((r) => ({ ...r, probe: needle2 })));
  const classSpans = facts.classRuns ?? [];
  if (classSpans.length > 0 || wordSpans.length > 0 && wordSpans.every((r) => typeof r.start === "number")) {
    return nodesFromSpans(fullText, facts, [...wordSpans, ...classSpans], documentFonts, new Set(classSpans.filter((r) => !r.other)));
  }
  if (probed.length === 0) {
    return [{ type: "text", text: fullText, marks: marksForRun(facts, documentFonts) }];
  }
  const [needle, runs] = probed[0];
  const segments = fullText.split(needle);
  const nodes = [];
  segments.forEach((segment, i) => {
    if (segment.length > 0) {
      nodes.push({ type: "text", text: segment, marks: marksForRun(facts, documentFonts) });
    }
    if (i < segments.length - 1) {
      const run3 = runs[Math.min(i, runs.length - 1)];
      nodes.push({ type: "text", text: needle, marks: marksForRun(run3, documentFonts) });
    }
  });
  return nodes.length > 0 ? nodes : [{ type: "text", text: fullText, marks: marksForRun(facts, documentFonts) }];
}
function mapDropCap(position, lines) {
  if (position === 1) return { position: "dropped", lines: lines ?? 0 };
  if (position === 2) return { position: "inMargin", lines: lines ?? 0 };
  return null;
}
function mapTabStops(stops) {
  if (!Array.isArray(stops)) return [];
  const ALIGN = {
    0: "left",
    1: "center",
    2: "right",
    3: "decimal"
  };
  const LEADER = {
    0: "none",
    1: "dots",
    2: "dashes",
    3: "lines"
  };
  return stops.filter((s) => Number.isFinite(s == null ? void 0 : s.pos)).map((s) => ({
    positionIn: s.pos / 72,
    align: ALIGN[s.align] ?? "left",
    leader: LEADER[s.leader ?? 0] ?? "none"
  }));
}
function mapBorders(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [side, edge] of Object.entries(raw)) {
    if (!edge) continue;
    out[side] = {
      widthPt: edge.widthPt ?? 0,
      color: mapColor(edge.colorRaw ?? void 0),
      // PowerShell already collapsed wdLineStyle to a name; an unknown value arrives
      // as 'other', which only fails an assertion that demanded a specific style.
      style: edge.style ?? "other"
    };
  }
  return out;
}
function buildParagraphNode(pid, facts, nodeType, documentFonts) {
  if (!(facts == null ? void 0 : facts.found)) {
    return { type: nodeType, attrs: { pid: `${pid}-not-found` }, content: [{ type: "text", text: "" }] };
  }
  const firstLinePt = facts.firstLineIndent ?? 0;
  const indentSpecial = firstLinePt > 0.01 ? { type: "firstLine", by: firstLinePt / 72 } : firstLinePt < -0.01 ? { type: "hanging", by: Math.abs(firstLinePt) / 72 } : { type: "none" };
  const paraNode = {
    type: nodeType,
    attrs: {
      pid,
      textAlign: mapAlign(facts.align),
      lineSpacing: mapLineSpacing(facts.lineSpacingRule, facts.lineSpacingAt),
      spaceBefore: facts.spaceBefore,
      spaceAfter: facts.spaceAfter,
      indentLeft: (facts.indentLeft ?? 0) / 72,
      indentRight: (facts.indentRight ?? 0) / 72,
      indentSpecial,
      shading: shownShading(resolvedHex(facts.shadingHex) ?? mapShading(facts.shadingRaw), facts.shadingTexture, facts.shadingForeRaw),
      shadingUnknown: shadingUnknown(facts.shadingRaw, facts.shadingHex),
      dropCap: mapDropCap(facts.dropCapPosition, facts.dropCapLines),
      tabStops: mapTabStops(facts.tabStops),
      borders: mapBorders(facts.borders)
    },
    content: buildTextNodes(facts, documentFonts)
  };
  if (facts.listType === 2) {
    return { type: "bulletList", content: [{ type: "listItem", content: [paraNode] }] };
  }
  if (facts.listType !== 0 && facts.listType !== WD_UNDEFINED) {
    return { type: "orderedList", content: [{ type: "listItem", content: [paraNode] }] };
  }
  return paraNode;
}
function wordComStateToEfficiencyState(comState, scoring) {
  const { DEFAULT_SETTINGS: DEFAULT_SETTINGS2, DOCUMENT_FONTS: DOCUMENT_FONTS2, PAGE_SIZES: PAGE_SIZES2 } = scoring;
  const p = comState.paragraphs;
  const pids = Object.keys(p).sort((a, b) => {
    const na = Number(a.replace(/\D/g, ""));
    const nb = Number(b.replace(/\D/g, ""));
    return Number.isNaN(na) || Number.isNaN(nb) ? a.localeCompare(b) : na - nb;
  });
  const content = pids.map((pid, i) => buildParagraphNode(pid, p[pid], i === 0 ? "heading" : "paragraph", DOCUMENT_FONTS2));
  if (comState.table.rows > 0) {
    const grid = comState.table.cells;
    const heights = comState.table.rowHeightsPt ?? [];
    content.push({
      type: "table",
      // `pid` matters: a whole-table selector is `{ type: 'table', pid: 't1' }`, which
      // resolves by pid. Without it every whole-table assertion resolved to nothing.
      attrs: { pid: "t1", borders: mapBorders(comState.table.borders) },
      content: Array.from({ length: comState.table.rows }, (_, r) => {
        const heightPt = heights[r];
        const heightIn = typeof heightPt === "number" && heightPt > 0 && heightPt !== WD_UNDEFINED ? heightPt / 72 : null;
        return {
          type: "tableRow",
          attrs: { heightIn },
          content: Array.from({ length: comState.table.cols }, (_2, c) => {
            var _a;
            const cell = (_a = grid == null ? void 0 : grid[r]) == null ? void 0 : _a[c];
            if (!cell || cell.missing) {
              return { type: "tableCell", attrs: {}, content: [] };
            }
            return {
              type: "tableCell",
              attrs: {
                textAlign: mapAlign(cell.align),
                // wdCellAlignVerticalTop 0, Center 1, Bottom 3; -1 means unreadable,
                // which must stay unset so the assertion fails closed.
                verticalAlign: { 0: "top", 1: "center", 3: "bottom" }[cell.verticalAlign],
                shading: shownShading(resolvedHex(cell.shadingHex) ?? mapShading(cell.shadingRaw), cell.shadingTexture, cell.shadingForeRaw),
                shadingUnknown: shadingUnknown(cell.shadingRaw, cell.shadingHex),
                // Row height is MIRRORED onto every cell because the tableRow
                // selector resolves to the row's cells (row questions are about
                // cell formatting), so a rowHeight assertion is evaluated on a
                // cell and would otherwise have nothing to read.
                heightIn
              },
              content: [{
                type: "paragraph",
                attrs: {
                  textAlign: mapAlign(cell.align),
                  shading: shownShading(resolvedHex(cell.shadingHex) ?? mapShading(cell.shadingRaw), cell.shadingTexture, cell.shadingForeRaw)
                },
                content: nodesFromSpans(cell.text || " ", cell, [...cell.classRuns ?? [], ...cell.wordRuns ?? []], DOCUMENT_FONTS2, new Set((cell.classRuns ?? []).filter((r2) => !r2.other)))
              }]
            };
          })
        };
      })
    });
  }
  const truthy = (v) => v === true || v === -1 || v === 1;
  const HF_TYPE = { 1: "primary", 2: "first", 3: "even" };
  const mapVariants = (list) => Array.isArray(list) ? list.filter((v) => HF_TYPE[v.type]).map((v) => ({
    type: HF_TYPE[v.type],
    text: String(v.text ?? "").trim(),
    align: mapAlign(v.align),
    color: mapShading(v.colorRaw) ?? void 0,
    fontSizePt: v.fontSize == null || v.fontSize === WD_UNDEFINED ? void 0 : v.fontSize
  })) : void 0;
  const rotation = comState.watermarkRotation;
  const settings = {
    ...DEFAULT_SETTINGS2,
    page: {
      ...DEFAULT_SETTINGS2.page,
      size: inferPageSize(comState.page.widthPt, comState.page.heightPt, comState.page.orientation, PAGE_SIZES2),
      orientation: comState.page.orientation === 1 ? "landscape" : "portrait",
      margins: {
        top: comState.page.marginTopPt / 72,
        right: comState.page.marginRightPt / 72,
        bottom: comState.page.marginBottomPt / 72,
        left: comState.page.marginLeftPt / 72
      },
      columns: { count: comState.page.columnsCount },
      gutter: (comState.page.gutterPt ?? 0) / 72,
      // Unread stays undefined, so a gutter-position question fails closed.
      gutterPosition: { 0: "left", 2: "top" }[comState.page.gutterPos]
    },
    header: {
      enabled: comState.header.text.length > 0,
      content: comState.header.text,
      align: mapAlign(comState.header.align),
      // mapShading, not mapColor: Word reports wdColorAutomatic for text that has no
      // explicit colour, and mapColor normalises that to black -- which would let a
      // "make the header purple" question pass on an untouched black header.
      color: mapShading(comState.header.colorRaw) ?? void 0,
      fontSizePt: comState.header.fontSize ?? void 0,
      differentFirstPage: comState.differentFirstPage === void 0 ? void 0 : truthy(comState.differentFirstPage),
      differentOddEven: comState.differentOddEven === void 0 ? void 0 : truthy(comState.differentOddEven),
      variants: mapVariants(comState.headers)
    },
    footer: {
      enabled: comState.footer.text.length > 0,
      content: comState.footer.text,
      align: mapAlign(comState.footer.align),
      color: mapShading(comState.footer.colorRaw) ?? void 0,
      fontSizePt: comState.footer.fontSize ?? void 0,
      variants: mapVariants(comState.footers),
      words: (comState.footerWords ?? []).map((w) => ({
        text: String(w.text),
        bold: w.bold === -1 ? true : w.bold === 0 ? false : null
      }))
    },
    pageNumber: {
      enabled: comState.pageNumbersFooterCount > 0 || comState.pageNumbersHeaderCount > 0,
      position: comState.pageNumbersFooterCount > 0 ? "footer" : "header",
      // Unknown (-1, or Word's wdUndefined) stays null. It used to default to 'center', which
      // marked every right-aligned gallery page number wrong (2026-10-04).
      align: { 0: "left", 1: "center", 2: "right" }[comState.pageNumberAlign] ?? null,
      format: "numeric",
      withTotal: (comState.numPagesFieldCount ?? 0) > 0,
      startAt: typeof comState.pageNumberStartAt === "number" ? comState.pageNumberStartAt : null
    },
    watermark: {
      enabled: comState.watermarkText != null,
      text: comState.watermarkText ?? "",
      color: mapShading(comState.watermarkColorRaw) ?? void 0,
      font: comState.watermarkFont ?? void 0,
      // Unread stays undefined so a layout question fails closed.
      diagonal: typeof rotation === "number" ? !(Math.round(rotation) % 360 === 0) : void 0
    },
    // mapShading: no fill (automatic) is no page colour, not black.
    pageColor: mapShading(comState.pageColorRaw),
    pageBorder: comState.pageBorderEnabled ? {
      style: comState.pageBorderLineStyle === 1 ? "solid" : "dashed",
      width: 1,
      // Word reports wdColorAutomatic when the border has no explicit colour;
      // reporting black there would let a "blue border" question pass on a
      // default border, so it stays unset and the assertion fails closed.
      color: mapShading(comState.pageBorderColorRaw) ?? "#000000",
      applyTo: "whole"
    } : null
  };
  return { doc: { type: "doc", content }, settings };
}


export { wordComStateToEfficiencyState };
