// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { resolveNodes } from "./checkers";
import { resolveParagraphFormat } from "./normalize";
var inch = (n) => typeof n === "number" ? `${Math.round(n * 100) / 100}"` : "nothing";
var pt = (n) => typeof n === "number" ? `${Math.round(n * 100) / 100} pt` : "nothing";
var MARK_NAME = {
  bold: "Bold",
  italic: "Italic",
  underline: "Underline",
  strike: "Strikethrough",
  subscript: "Subscript",
  superscript: "Superscript",
  highlight: "Highlight",
  smallCaps: "Small Caps",
  allCaps: "All Caps",
  doubleStrike: "Double Strikethrough",
  hidden: "Hidden",
  outline: "Outline",
  shadow: "Shadow"
};
function spacingText(l) {
  switch (l.rule) {
    case "single":
      return "Single";
    case "onePointFive":
      return "1.5 lines";
    case "double":
      return "Double";
    case "multiple":
      return `Multiple ${Math.round(l.at * 100) / 100}`;
    case "atLeast":
      return `At least ${pt(l.at)}`;
    case "exactly":
      return `Exactly ${pt(l.at)}`;
  }
}
function textRuns(node) {
  const out = [];
  const walk2 = (n) => {
    if (n.type === "text" && (n.text ?? "").trim()) out.push(n);
    (n.content ?? []).forEach(walk2);
  };
  walk2(node);
  return out;
}
var UNDERLINE_NAME = { single: "Single", double: "Double", thick: "Thick", dotted: "Dotted", words: "Words only" };
var hasMark2 = (n, m) => {
  var _a;
  return !!((_a = n.marks) == null ? void 0 : _a.some((x) => x.type === m));
};
var styleAttr = (n, a) => {
  var _a, _b, _c;
  return (_c = (_b = (_a = n.marks) == null ? void 0 : _a.find((m) => m.type === "textStyle")) == null ? void 0 : _b.attrs) == null ? void 0 : _c[a];
};
function coverage(nodes, ok, what) {
  const runs = nodes.flatMap(textRuns);
  const done = runs.filter(ok).length;
  if (runs.length === 0) return `could not find ${what}`;
  if (done === 0) return `not applied to ${what}`;
  return `applied to only part of ${what}`;
}
function describeWordFailure(state, selector, a) {
  var _a;
  const s = state.settings;
  const nodes = selector.type === "document" ? [] : resolveNodes(state.doc, selector) ?? [];
  const first = nodes[0];
  const fmt = first ? resolveParagraphFormat(first.attrs) : null;
  const only = "only" in selector ? selector.only : void 0;
  const what = only === "latin" ? "the English words" : only === "digits" ? "the numbers" : "the text";
  const missing = "Word could not find this part of the document \u2014 was it deleted or retyped?";
  const needs = (need, found) => `${need} \u2014 Word shows ${found}`;
  switch (a.kind) {
    case "indentLeft":
      return fmt ? needs(`Left indent must be ${inch(a.expectedIn)}`, inch(fmt.indentLeft)) : missing;
    case "indentRight":
      return fmt ? needs(`Right indent must be ${inch(a.expectedIn)}`, inch(fmt.indentRight)) : missing;
    case "indentSpecial": {
      if (!fmt) return missing;
      const want = a.expected.type === "none" ? "no special indent" : `${a.expected.type === "firstLine" ? "First line" : "Hanging"} ${inch(a.expected.by)}`;
      const got = fmt.indentSpecial.type === "none" ? "none" : `${fmt.indentSpecial.type === "firstLine" ? "First line" : "Hanging"} ${inch(fmt.indentSpecial.by)}`;
      return needs(`Special indent must be ${want}`, got);
    }
    case "spaceBefore":
      return fmt ? needs(`Spacing Before must be ${pt(a.expectedPt)}`, pt(fmt.spaceBefore)) : missing;
    case "spaceAfter":
      return fmt ? needs(`Spacing After must be ${pt(a.expectedPt)}`, pt(fmt.spaceAfter)) : missing;
    case "lineSpacing":
      return fmt ? needs(`Line spacing must be ${spacingText(a.expected)}`, spacingText(fmt.lineSpacing)) : missing;
    case "align": {
      if (!first) return missing;
      const aligns = [...new Set(nodes.map((n) => resolveParagraphFormat(n.attrs).textAlign))];
      return needs(`Alignment must be ${a.expected}`, aligns.join(" / "));
    }
    case "cellVerticalAlign": {
      if (!first) return missing;
      const v = [...new Set(nodes.map((n) => {
        var _a2;
        return ((_a2 = n.attrs) == null ? void 0 : _a2.verticalAlign) ?? "top";
      }))];
      return needs(`Vertical alignment in the cell must be ${a.expected}`, v.join(" / "));
    }
    case "paragraphShading": {
      if (!first) return missing;
      const want = a.expected ?? (a.family ? `a ${a.tone ? `${a.tone} ` : ""}${a.family}` : "a colour");
      const got = [...new Set(nodes.map((n) => {
        var _a2;
        return ((_a2 = n.attrs) == null ? void 0 : _a2.shading) ?? "no shading";
      }))];
      return needs(`Background must be ${want}${a.acceptHighlight ? " (shading or highlight)" : ""}`, got.join(" / "));
    }
    case "paragraphBorder": {
      if (!fmt) return missing;
      const sides = Object.keys(fmt.borders ?? {});
      return needs(
        `Paragraph border needed on ${a.sides.join(", ")}${a.widthPt ? `, ${pt(a.widthPt)}` : ""}${a.style ? `, ${a.style}` : ""}`,
        sides.length ? `a border on ${sides.join(", ")}` : "no paragraph border"
      );
    }
    case "dropCap":
      return fmt ? needs(
        `Drop Cap must be ${a.position === "inMargin" ? "In margin" : "Dropped"}${a.lines ? `, ${a.lines} lines` : ""}`,
        fmt.dropCap ? `${fmt.dropCap.position === "inMargin" ? "In margin" : "Dropped"}, ${fmt.dropCap.lines} lines` : "none"
      ) : missing;
    case "tabStops":
      return fmt ? needs("Tab stop needed as asked", fmt.tabStops.length ? fmt.tabStops.map((t) => `${inch(t.positionIn)} ${t.align}`).join(", ") : "no tab stops") : missing;
    case "mark":
      return `${MARK_NAME[a.mark]} \u2014 ${coverage(nodes, (n) => hasMark2(n, a.mark), what)}`;
    case "markAnyOf":
      return `${a.marks.map((m) => MARK_NAME[m]).join(" or ")} \u2014 ${coverage(nodes, (n) => a.marks.some((m) => hasMark2(n, m)), what)}`;
    case "fontSize": {
      const sizes = [...new Set(nodes.flatMap(textRuns).map((n) => styleAttr(n, "fontSize") ?? "mixed"))];
      return needs(`Font size must be ${pt(a.expectedPt)}`, sizes.join(" / ") || "nothing");
    }
    case "fontColor": {
      const cs = [...new Set(nodes.flatMap(textRuns).map((n) => styleAttr(n, "color") ?? "none"))];
      return needs(`Font colour must be ${a.expected ?? (a.family ? `a ${a.family}` : "a colour other than the original")}`, cs.join(" / ") || "nothing");
    }
    case "fontFamily":
    case "fontFamilyAnyOf": {
      const fonts = [...new Set(nodes.flatMap(textRuns).map((n) => String(styleAttr(n, "fontFamily") ?? "mixed or unknown").split(",")[0].replace(/['"]/g, "")))];
      return needs(`Font must be ${Array.isArray(a.expected) ? a.expected.join(" or ") : a.expected}`, fonts.join(" / ") || "nothing");
    }
    case "characterSpacing": {
      const v = [...new Set(nodes.flatMap(textRuns).map((n) => styleAttr(n, "characterSpacing")))];
      const word = a.expandedByPt < 0 ? `Condensed by ${pt(-a.expandedByPt)}` : `Expanded by ${pt(a.expandedByPt)}`;
      return needs(`Character spacing must be ${word}`, v.map((x) => typeof x === "number" ? x < 0 ? `Condensed ${pt(-x)}` : x > 0 ? `Expanded ${pt(x)}` : "Normal" : "mixed").join(" / "));
    }
    case "characterScale":
      return `Character Scale must be ${a.expectedPercent}%`;
    case "kerning":
      return `Kerning must start at ${pt(a.minSizePt)}`;
    case "textCase":
      return `The English words must be in ${a.expected === "upper" ? "UPPERCASE" : a.expected === "lower" ? "lowercase" : "Title Case"}`;
    case "rowHeight": {
      const h = (_a = first == null ? void 0 : first.attrs) == null ? void 0 : _a.heightIn;
      return first ? needs(`Row height must be ${inch(a.expectedIn)}`, h == null ? "automatic height" : inch(h)) : missing;
    }
    case "tableBorder":
      return `Table borders (${a.scope}) must be ${[a.style, a.widthPt ? pt(a.widthPt) : "", a.color].filter(Boolean).join(", ") || "applied"}`;
    case "tableRowCount":
    case "tableColCount":
      return "The table must have the rows and columns asked for";
    case "listType":
      return `Must be a ${a.expected === "bullet" ? "bulleted" : a.expected === "number" ? "numbered" : "plain"} list`;
    case "margin": {
      const m = s.page.margins;
      if (a.side === "all") return needs(`All margins must be ${inch(a.expectedIn)}`, `top ${inch(m.top)}, bottom ${inch(m.bottom)}, left ${inch(m.left)}, right ${inch(m.right)}`);
      return needs(`${a.side[0].toUpperCase()}${a.side.slice(1)} margin must be ${inch(a.expectedIn)}`, inch(m[a.side]));
    }
    case "gutterMargin":
      return needs(`Gutter must be ${inch(a.expectedIn)}`, inch(s.page.gutter ?? 0));
    case "orientation":
      return needs(`Orientation must be ${a.expected}`, s.page.orientation);
    case "pageSize":
      return needs(`Page size must be ${a.expected.toUpperCase()}`, s.page.size === "custom" ? "a custom size" : s.page.size.toUpperCase());
    case "columns":
      return needs(`Must have ${a.expectedCount} columns`, `${s.page.columns.count}`);
    case "headerContent": {
      const heads = (s.header.variants ?? []).filter((h) => h.text);
      const shown = heads.length ? heads.map((h) => `"${h.text}" (${h.align}${h.type !== "primary" ? `, ${h.type} page` : ""})`).join("; ") : s.header.content ? `"${s.header.content}" (${s.header.align})` : "an empty header";
      return needs(`Header${a.variant && a.variant !== "primary" ? ` (${a.variant} page)` : ""} must be ${a.text ? `"${a.text}"` : "filled in"}${a.align ? `, ${a.align}` : ""}${a.color ? `, colour ${a.color}` : ""}${a.fontSizePt ? `, ${pt(a.fontSizePt)}` : ""}`, shown);
    }
    case "footerContent":
      return needs(
        `Footer must be ${a.text ? `"${a.text}"` : "filled in"}${a.align ? `, ${a.align}` : ""}${a.fontSizePt ? `, ${pt(a.fontSizePt)}` : ""}`,
        s.footer.content ? `"${s.footer.content}" (${s.footer.align}${s.footer.fontSizePt ? `, ${pt(s.footer.fontSizePt)}` : ""})` : "an empty footer"
      );
    case "headerVariant": {
      const want = [a.differentFirstPage ? "Different First Page" : "", a.differentOddEven ? "Different Odd & Even" : "", a.firstPageBlank ? "first-page header left blank" : ""].filter(Boolean).join(", ");
      const got = [s.header.differentFirstPage ? "Different First Page on" : "Different First Page off", s.header.differentOddEven ? "Different Odd & Even on" : "Different Odd & Even off"].join(", ");
      return needs(`Needs ${want}`, got);
    }
    case "pageNumber":
      return needs(
        `Page number needed in the ${a.position ?? "header or footer"}${a.align ? `, ${a.align}` : ""}${a.withTotal ? ", as Page X of Y" : ""}`,
        s.pageNumber.enabled ? `a page number in the ${s.pageNumber.position}${s.pageNumber.align ? `, ${s.pageNumber.align}` : ""}${s.pageNumber.withTotal ? ", with the total" : ""}` : "no page number"
      );
    case "watermark":
      return needs(
        `Watermark must be${a.text ? ` "${a.text}"` : ""}${a.color ? `, colour ${a.color}` : ""}${a.family ? `, a ${a.family} colour` : ""}${a.font ? `, font ${a.font}` : ""}${a.layout ? `, ${a.layout}` : ""}`,
        s.watermark.enabled ? `"${s.watermark.text}"${s.watermark.color ? `, ${s.watermark.color}` : ""}${s.watermark.font ? `, ${s.watermark.font}` : ""}${s.watermark.diagonal == null ? "" : s.watermark.diagonal ? ", diagonal" : ", horizontal"}` : "no watermark"
      );
    case "pageBorder":
      return needs("A page border is needed", s.pageBorder ? `a ${s.pageBorder.style} border` : "no page border");
    case "pageColor":
      return needs(`Page colour must be ${a.expected ?? "set"}`, s.pageColor ?? "none");
    case "absent":
      return `The ${a.element === "pageNumber" ? "page number" : a.element} must be removed`;
    case "markRemoved":
      return `${MARK_NAME[a.mark]} must be removed \u2014 ${coverage(nodes, (n) => hasMark2(n, a.mark), what).replace(/^not applied to/, "already gone from").replace(/^applied to only part of/, "still on part of")}`;
    case "shadingRemoved": {
      if (!first) return missing;
      const got = [...new Set(nodes.map((n) => {
        var _a2;
        return ((_a2 = n.attrs) == null ? void 0 : _a2.shading) ?? "no shading";
      }))];
      return needs("The shading must be removed", got.join(" / "));
    }
    case "underlineStyle":
      return `Underline must be the ${(Array.isArray(a.expected) ? a.expected : [a.expected]).map((s2) => UNDERLINE_NAME[s2]).join(" or ")} style`;
    case "highlightColor":
      return `Text highlight must be ${a.tone ? `${a.tone} ` : ""}${a.family}`;
    case "gutterPosition":
      return needs(`Gutter position must be ${a.expected === "top" ? "Top" : "Left"}`, s.page.gutterPosition ?? "unknown");
    case "pageNumberStart":
      return needs(`Page numbers must start at ${a.startAt}`, s.pageNumber.enabled ? s.pageNumber.startAt == null ? "they continue from 1" : `they start at ${s.pageNumber.startAt}` : "no page number");
    case "footerWordBold":
      return `The word "${a.text}" in the footer must be bold`;
  }
}


export { describeWordFailure };
