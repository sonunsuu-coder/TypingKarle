// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { page } from "./../../oauthLoopback";
var TOPIC_LABELS = {
  page: { en: "Page setup (orientation, margins, watermark)", hi: "\u092A\u0947\u091C \u0938\u0947\u091F\u0905\u092A (\u0913\u0930\u093F\u090F\u0902\u091F\u0947\u0936\u0928, \u092E\u093E\u0930\u094D\u091C\u093F\u0928, \u0935\u0949\u091F\u0930\u092E\u093E\u0930\u094D\u0915)" },
  headerFooter: { en: "Header, footer and page numbers", hi: "\u0939\u0947\u0921\u0930, \u092B\u0941\u091F\u0930 \u0914\u0930 \u092A\u0947\u091C \u0928\u0902\u092C\u0930" },
  paragraph: { en: "Paragraph (alignment, spacing, indent, shading)", hi: "\u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B\u093C (\u0905\u0932\u093E\u0907\u0928\u092E\u0947\u0902\u091F, \u0938\u094D\u092A\u0947\u0938\u093F\u0902\u0917, \u0907\u0902\u0921\u0947\u0902\u091F, \u0936\u0947\u0921\u093F\u0902\u0917)" },
  font: { en: "Font and text effects", hi: "\u092B\u093C\u0949\u0928\u094D\u091F \u0914\u0930 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0907\u092B\u093C\u0947\u0915\u094D\u091F" },
  table: { en: "Table", hi: "\u091F\u0947\u092C\u0932" },
  cells: { en: "Cell formatting (fill, border, alignment, number)", hi: "\u0938\u0947\u0932 \u092B\u093C\u0949\u0930\u094D\u092E\u0947\u091F\u093F\u0902\u0917 (\u092B\u093C\u093F\u0932, \u092C\u0949\u0930\u094D\u0921\u0930, \u0905\u0932\u093E\u0907\u0928\u092E\u0947\u0902\u091F, \u0928\u0902\u092C\u0930)" },
  formulas: { en: "Formulas and functions", hi: "\u092B\u093C\u0949\u0930\u094D\u092E\u0942\u0932\u093E \u0914\u0930 \u092B\u093C\u0902\u0915\u094D\u0936\u0928" },
  rowsColumns: { en: "Rows and columns", hi: "\u0930\u094B \u0914\u0930 \u0915\u0949\u0932\u092E" },
  dataTools: { en: "Data tools (filter, chart, freeze)", hi: "\u0921\u0947\u091F\u093E \u091F\u0942\u0932 (\u092B\u093C\u093F\u0932\u094D\u091F\u0930, \u091A\u093E\u0930\u094D\u091F, \u092B\u093C\u094D\u0930\u0940\u091C\u093C)" },
  other: { en: "Editing and other tasks", hi: "\u090F\u0921\u093F\u091F\u093F\u0902\u0917 \u0914\u0930 \u0905\u0928\u094D\u092F \u0915\u093E\u0930\u094D\u092F" }
};
var KIND_TOPIC = [
  // Excel first: its kinds are prefixed and unambiguous.
  [/^(isFormula|usesFormula|formulaReferences|cellValue|cellValuesMatch)$/, "formulas"],
  [/^(column|columnAutoFitted|columnHidden|columnInserted|columnVisible|rowHidden|rowInserted|rowVisible|sheetColumnWidth|sheetRowHeight)$/, "rowsColumns"],
  [/^(hasAutoFilter|hasChart|hasConditionalFormatting|sheetFrozen)$/, "dataTools"],
  [/^(cellBold|cellNotBold|cellItalic|cellUnderline|cellUnderlineStyle|cellSubscript|cellSuperscript|cellFontName|cellFontSize|cellFontColorChanged|cellFontColorFamily)$/, "font"],
  [/^(sheetMargin|sheetOrientation|sheetZoom|sheetGridlines|sheetPaperSize|sheetPrintArea|sheetFitToPage|sheetPrintGridlines)$/, "page"],
  [/^rangeOutline$/, "cells"],
  [/^headerPageNumber$/, "headerFooter"],
  [/^cell/, "cells"],
  [/^numberFormat$/, "cells"],
  // Word.
  [/^(headerContent|footerContent|headerVariant|footerWordBold|pageNumber|pageNumberStart)$/, "headerFooter"],
  [/^(orientation|margin|gutterMargin|gutterPosition|pageSize|pageBorder|pageColor|columns|watermark)$/, "page"],
  [/^(tableColCount|tableRowCount|rowHeight|tableBorder)$/, "table"],
  [/^(align|lineSpacing|spaceBefore|spaceAfter|indentLeft|indentRight|indentSpecial|tabStops|listType|dropCap|paragraphShading|shadingRemoved|paragraphBorder)$/, "paragraph"],
  [/^(fontColor|fontFamily|fontFamilyAnyOf|fontSize|mark|markAnyOf|markRemoved|characterScale|characterSpacing|kerning|textCase|underlineStyle|highlightColor)$/, "font"]
];
function topicOf(task) {
  var _a;
  const sel = ((_a = task.selector) == null ? void 0 : _a.type) ?? "";
  const kinds = (task.assertions ?? []).map((a) => (a == null ? void 0 : a.kind) ?? "").filter(Boolean);
  if (/table/i.test(sel)) return "table";
  for (const k of kinds) {
    for (const [re, topic] of KIND_TOPIC) if (re.test(k)) return topic;
  }
  return "other";
}
function weakTopics(rows6) {
  const by = /* @__PURE__ */ new Map();
  for (const r of rows6) {
    const topic = r.topic ?? "other";
    const w = by.get(topic) ?? { topic, lost: 0, of: 0, missed: 0, tasks: 0 };
    w.of += r.marks;
    w.tasks += 1;
    const lost = Math.max(0, r.marks - r.awarded);
    w.lost += lost;
    if (lost > 0) w.missed += 1;
    by.set(topic, w);
  }
  return [...by.values()].filter((w) => w.lost > 0).sort((a, b) => b.lost - a.lost || b.lost / b.of - a.lost / a.of);
}


export { TOPIC_LABELS, topicOf, weakTopics };
