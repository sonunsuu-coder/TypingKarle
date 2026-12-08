import { g as hr } from "./typing-engine-DEiMlmIA.js";

function yo(e) { return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase() }

function mo(e) { switch (e.kind) {
    case "cellValue":
      return `the result must be ${e.expected}`;
    case "cellNotEmpty":
      return "it must not be left empty";
    case "isFormula":
      return "it must be a formula, not a typed-in number";
    case "usesFormula":
      return `it must use ${e.anyOf.join(" or ")}`;
    case "formulaReferences":
      return `the formula must refer to ${e.from}:${e.to}`;
    case "cellBold":
      return "it must be bold";
    case "cellItalic":
      return "it must be italic";
    case "cellUnderline":
      return "it must be underlined";
    case "cellFontName":
      return `the font must be ${e.expected}`;
    case "cellFontSize":
      return `the font size must be ${e.expectedPt}`;
    case "cellFontColorChanged":
      return "the font colour must be changed";
    case "cellFillChanged":
      return "a background fill colour must be applied";
    case "cellAlign":
      return `it must be ${e.expected}-aligned`;
    case "numberFormat":
      return e.category ? `the number format must be ${e.category}` : `the number format must be ${e.expected}`;
    case "cellMerged":
      return "the cells must be merged";
    case "cellWrapped":
      return "Wrap Text must be on";
    case "cellHasBorder":
      return "borders must be applied";
    case "sheetFrozen":
      return e.rows ? `panes must be frozen at ${e.rows} row${e.rows===1?"":"s"}` : "panes must be frozen";
    case "hasAutoFilter":
      return "AutoFilter must be on";
    case "hasConditionalFormatting":
      return "conditional formatting must be applied";
    case "hasChart":
      return `a ${e.chartKind??""} chart must exist`.replace("  ", " ");
    case "sheetOrientation":
      return `the page orientation must be ${e.expected}`;
    case "rowInserted":
      return `a new row must be inserted ${e.position} the right row`;
    case "columnInserted":
      return `a new column must be inserted ${e.position} the right column`;
    case "rowHidden":
      return "that row must be hidden";
    case "rowVisible":
      return "that row must be visible again";
    case "columnHidden":
      return "that column must be hidden";
    case "columnVisible":
      return "that column must be visible";
    case "columnAutoFitted":
      return "that column must be auto-fitted to its contents";
    case "cellNotBold":
      return "the bold must be removed";
    case "cellUnderlineStyle":
      return `the underline must be ${e.expected==="double"?"Double":"Single"}`;
    case "cellSubscript":
      return "the text must be subscript";
    case "cellFillFamily":
      return `the fill must be ${e.family}`;
    case "cellFontColorFamily":
      return `the font colour must be ${e.family}`;
    case "cellBorderSides":
      return `a border is needed on the ${e.sides.join(" and ")}`;
    case "cellVerticalAlign":
      return `vertical alignment must be ${e.expected}`;
    case "cellIndent":
      return `indent must be ${e.expected}${e.align?`, aligned ${e.align}`:""}`;
    case "sheetMargin":
      return `the ${e.side} margin must be ${e.value}`;
    case "cellValuesMatch":
      return "every row must show the right result";
    case "headerPageNumber":
      return `a page number is needed in the ${e.section} section of the header`;
    case "cellSuperscript":
      return "the text must be superscript";
    case "rangeOutline":
      return `the outside border of the range must be ${e.style==="thick"?"thick (Thick Box Border)":e.style}`;
    case "sheetColumnWidth":
      return `the column width must be ${e.expected}`;
    case "sheetRowHeight":
      return `the row height must be ${e.expected}`;
    case "sheetZoom":
      return `the zoom must be ${e.expected}%`;
    case "sheetGridlines":
      return e.shown ? "gridlines must be shown" : "gridlines must be hidden";
    case "sheetPaperSize":
      return `the paper size must be ${e.expected==="a4"?"A4":e.expected[0].toUpperCase()+e.expected.slice(1)}`;
    case "sheetPrintArea":
      return `the print area must be ${e.from}:${e.to}`;
    case "sheetFitToPage":
      return `the sheet must be fitted to ${e.wide} page wide by ${e.tall} tall`;
    case "sheetPrintGridlines":
      return "gridlines must be set to print";
    default:
      return yo(e.kind) } }
const gn = { inches: .005, points: .25, multiple: .005 },
  Wn = { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "footer", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" }, pageColor: null, pageBorder: null },
  ye = { textAlign: "left", lineSpacing: { rule: "single" }, spaceBefore: 0, spaceAfter: 0, indentLeft: 0, indentRight: 0, indentSpecial: { type: "none" }, dropCap: null, tabStops: [], borders: {} },
  hd = [{ id: "carlito", label: "Calibri", css: "var(--font-doc-calibri), Calibri, sans-serif" }, { id: "caladea", label: "Cambria", css: "var(--font-doc-cambria), Cambria, serif" }, { id: "arimo", label: "Arial", css: "var(--font-doc-arial), Arial, sans-serif" }, { id: "tinos", label: "Times New Roman", css: "var(--font-doc-times), 'Times New Roman', serif" }, { id: "cousine", label: "Courier New", css: "var(--font-doc-courier), 'Courier New', monospace" }, { id: "gelasio", label: "Georgia", css: "var(--font-doc-georgia), Georgia, serif" }, { id: "pt-sans", label: "Verdana", css: "var(--font-doc-verdana), Verdana, sans-serif" }, { id: "noto-sans", label: "Tahoma", css: "var(--font-doc-tahoma), Tahoma, sans-serif" }, { id: "comic-neue", label: "Comic Sans MS", css: "var(--font-doc-comicsans), 'Comic Sans MS', cursive" }, { id: "anton", label: "Impact", css: "var(--font-doc-impact), Impact, sans-serif" }, { id: "eb-garamond", label: "Garamond", css: "var(--font-doc-garamond), Garamond, serif" }, { id: "mangal", label: "Mangal", css: "'Mangal', 'Noto Sans Devanagari', sans-serif" }];

function yn(e, t, r) { return Math.abs(e - t) <= r }
const xo = (e, t) => yn(e, t, gn.inches),
  ko = (e, t) => yn(e, t, gn.points);

function Yn(e) { switch (e.rule) {
    case "single":
      return { rule: "multiple", at: 1 };
    case "onePointFive":
      return { rule: "multiple", at: 1.5 };
    case "double":
      return { rule: "multiple", at: 2 };
    default:
      return e } }

function gd(e, t) { const r = Yn(e),
    n = Yn(t); return r.rule !== n.rule ? !1 : r.rule === "multiple" && n.rule === "multiple" ? yn(r.at, n.at, gn.multiple) : (r.rule === "atLeast" || r.rule === "exactly") && "at" in n ? ko(r.at, n.at) : !0 }

function yd(e, t) { return e.type !== t.type ? !1 : e.type === "none" || t.type === "none" ? !0 : xo(e.by, t.by) }

function rn(e) { const t = e.trim().toLowerCase(),
    r = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(t); if (r) return `#${r[1]}${r[1]}${r[2]}${r[2]}${r[3]}${r[3]}`; if (/^#[0-9a-f]{6}$/.test(t)) return t; const n = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(t); if (n) { const o = l => Math.min(255, parseInt(l, 10)).toString(16).padStart(2, "0"); return `#${o(n[1])}${o(n[2])}${o(n[3])}` } return t }

function md(e, t) { return rn(e) === rn(t) }

function bo(e) { const t = /^#?([0-9a-f]{6})$/i.exec(rn(e).replace(/^#/, "#")); if (!t) return null; const r = t[1],
    [n, o, l] = [0, 2, 4].map(u => parseInt(r.slice(u, u + 2), 16) / 255),
    p = Math.max(n, o, l),
    f = Math.min(n, o, l),
    h = (p + f) / 2,
    s = p - f,
    a = s === 0 ? 0 : s / (1 - Math.abs(2 * h - 1)); if (h > .96) return { family: "white", lightness: h }; if (h < .06) return { family: "black", lightness: h }; if (a < .15) return { family: "gray", lightness: h }; let i; return p === n ? i = ((o - l) / s + (o < l ? 6 : 0)) * 60 : p === o ? i = ((l - n) / s + 2) * 60 : i = ((n - o) / s + 4) * 60, { family: i < 15 || i >= 345 ? "red" : i < 40 ? "orange" : i < 70 ? "yellow" : i < 170 ? "green" : i < 200 ? "cyan" : i < 260 ? "blue" : i < 290 ? "purple" : "pink", lightness: h } }

function Kn(e, t, r) { const n = bo(e); return !(!n || !(n.family === t || t === "blue" && n.family === "cyan") || r === "light" && n.lightness < .35 || r === "dark" && n.lightness > .7) }

function xd(e) { const t = e ?? {}; return { pid: t.pid ?? null, textAlign: t.textAlign ?? ye.textAlign, lineSpacing: t.lineSpacing ?? ye.lineSpacing, spaceBefore: t.spaceBefore ?? ye.spaceBefore, spaceAfter: t.spaceAfter ?? ye.spaceAfter, indentLeft: t.indentLeft ?? ye.indentLeft, indentRight: t.indentRight ?? ye.indentRight, indentSpecial: t.indentSpecial ?? ye.indentSpecial, dropCap: t.dropCap ?? ye.dropCap, tabStops: t.tabStops ?? ye.tabStops, borders: t.borders ?? ye.borders } }
const Co = 1e-9;

function gr(e) { const t = e?.sheets?.find(r => r.name === e.activeSheetName) ?? e?.sheets?.[0] ?? null; return t ? t.cells ? t : { ...t, cells: {} } : null }

function Et(e) { const t = /^([A-Z]+)(\d+)$/.exec(e.trim().toUpperCase().replace(/\$/g, "")); if (!t) return null; let r = 0; for (const n of t[1]) r = r * 26 + (n.charCodeAt(0) - 64); return { col: r, row: Number(t[2]) } }

function wo(e, t) { const r = Et(e),
    n = Et(t); if (!r || !n) return []; const o = [],
    l = p => { let f = "",
        h = p; for (; h > 0;) { const s = (h - 1) % 26;
        f = String.fromCharCode(65 + s) + f, h = Math.floor((h - 1) / 26) } return f }; for (let p = Math.min(r.row, n.row); p <= Math.max(r.row, n.row); p++)
    for (let f = Math.min(r.col, n.col); f <= Math.max(r.col, n.col); f++) o.push(`${l(f)}${p}`); return o }

function Ao(e, t) { const r = gr(e); if (!r) return []; if (t.type === "cell") { const n = r.cells[t.ref.toUpperCase()]; return n ? [n] : [] } if (t.type === "range") return wo(t.from, t.to).map(o => r.cells[o]).filter(o => !!o); if (t.type === "cellAt") { const n = Je(r, t.row),
      o = We(r, t.col); if (n === null || o === null) return []; const l = r.cells[`${Ke(o)}${n}`]; return l ? [l] : [] } if (t.type === "cellsAt") { const n = We(r, t.col); if (n === null) return []; const o = []; for (const l of t.rows) { const p = Je(r, l); if (p === null) return []; const f = r.cells[`${Ke(n)}${p}`]; if (!f) return [];
      o.push(f) } return o } if (t.type === "rowCells") { const n = r.geometry,
      o = Je(r, t.row); if (o === null || !n) return []; const l = []; for (let p = 1; p <= n.colCount; p++) { const f = r.cells[`${Ke(p)}${o}`];
      f && f.value !== null && f.value !== void 0 && String(f.value).trim() !== "" && l.push(f) } return l } return [] }

function vo(e) { return [...e.toUpperCase().matchAll(/([A-Z][A-Z0-9.]*)\s*\(/g)].map(t => t[1]) }

function Eo(e, t, r) { const n = { from: t.toUpperCase(), to: r.toUpperCase() }; return [...e.toUpperCase().matchAll(/\$?([A-Z]+)\$?(\d+)\s*:\s*\$?([A-Z]+)\$?(\d+)/g)].some(l => { const p = `${l[1]}${l[2]}`,
      f = `${l[3]}${l[4]}`; return p === n.from && f === n.to || p === n.to && f === n.from }) }

function Jn(e, t, r) { return Math.abs(e - t) <= (r ?? Co) }

function Ro(e) { return e.includes("%") }

function To(e) { return /[₹$€£¥]/.test(e) || /\[\$/.test(e) }

function So(e) { return /\b(d{1,4}|y{2,4})\b/i.test(e) || /dd?\/mm?/i.test(e) }

function Io(e) { const t = /\.(0+)/.exec(e); return t ? t[1].length : 0 }

function Do(e) { const t = e.trim().toUpperCase(); if (!/^[A-Z]+$/.test(t)) return null; let r = 0; for (const n of t) r = r * 26 + (n.charCodeAt(0) - 64); return r }

function Ke(e) { let t = "",
    r = e; for (; r > 0;) { const n = (r - 1) % 26;
    t = String.fromCharCode(65 + n) + t, r = Math.floor((r - 1) / 26) } return t }

function Lt(e, t, r) { const n = e.cells[`${Ke(r)}${t}`]; return !n || n.value === null || n.value === void 0 ? "" : String(n.value).trim().toLowerCase() }

function mn(e, t, r) { for (let n = 1; n <= r.colCount; n++)
    if (Lt(e, t, n) !== "") return !1; return !0 }

function yr(e, t, r) { for (let n = 1; n <= r.rowCount; n++)
    if (Lt(e, n, t) !== "") return !1; return !0 }

function Zn(e, t, r, n) { const o = Do(r); if (o === null) return null; const l = n.trim().toLowerCase(); for (let p = 1; p <= t.rowCount; p++)
    if (Lt(e, p, o) === l) return p; return null }

function Xn(e, t, r, n) { const o = r.trim().toLowerCase(); let l = n; if (l === void 0) { for (let p = 1; p <= t.rowCount; p++)
      if (!mn(e, p, t)) { l = p; break } } if (l === void 0) return null; for (let p = 1; p <= t.colCount; p++)
    if (Lt(e, l, p) === o) return p; return null }

function Je(e, t) { const r = e.geometry; if (!r) return null; switch (t.by) {
    case "index":
      return t.index >= 1 ? t.index : null;
    case "value":
      return Zn(e, r, t.col, t.value);
    case "blankBelow":
    case "blankAbove": { const n = Zn(e, r, t.col, t.value); if (n === null) return null; const o = t.by === "blankBelow" ? 1 : -1,
        l = t.nth ?? 1; let p = 0; for (let f = n + o; f >= 1 && f <= r.rowCount && mn(e, f, r); f += o)
        if (++p === l) return f; return null }
    default:
      return null } }

function We(e, t) { const r = e.geometry; if (!r) return null; switch (t.by) {
    case "index":
      return t.index >= 1 ? t.index : null;
    case "header":
      return Xn(e, r, t.value, t.headerRow);
    case "blankAfter": { const n = Xn(e, r, t.value, t.headerRow); if (n === null) return null; const o = t.nth ?? 1; let l = 0; for (let p = n + 1; p <= r.colCount && yr(e, p, r); p++)
        if (++l === o) return p; return null }
    default:
      return null } }

function No(e, t, r) { const n = gr(e); if (!n) return !1; switch (r.kind) {
    case "sheetFrozen":
      return (r.rows === void 0 || n.freezeRows === r.rows) && (r.cols === void 0 || n.freezeCols === r.cols) && (n.freezeRows > 0 || n.freezeCols > 0);
    case "hasAutoFilter":
      return n.hasAutoFilter === !0;
    case "hasConditionalFormatting":
      return n.hasConditionalFormatting === !0;
    case "hasChart":
      return (n.charts ?? []).some(l => (r.chartKind === void 0 || l.kind === r.chartKind) && (r.requireTitle !== !0 || l.hasTitle === !0));
    case "sheetMargin": { const l = n.margins?.[r.side]; if (typeof l != "number") return !1; const p = l / 72,
        f = l / (72 / 2.54); return Math.abs(p - r.value) < .011 || Math.abs(f - r.value) < .011 }
    case "cellValuesMatch":
      return Object.entries(r.expected).every(([l, p]) => { const f = n.cells[l.toUpperCase()]?.value; if (typeof p == "number") { const h = typeof f == "number" ? f : Number(f); return Number.isFinite(h) && Math.abs(h - p) <= .01 } return String(f ?? "").trim() === p });
    case "headerPageNumber":
      return typeof n.header?.[r.section] == "string" && /&P/i.test(n.header[r.section]);
    case "sheetOrientation":
      return n.orientation === r.expected;
    case "sheetZoom":
      return typeof n.zoom == "number" && Math.abs(n.zoom - r.expected) < .5;
    case "sheetGridlines":
      return typeof n.gridlines == "boolean" && n.gridlines === r.shown;
    case "sheetPaperSize":
      return n.paperSize === r.expected;
    case "sheetPrintArea": { if (typeof n.printArea != "string") return !1; const l = h => h.replace(/^R(\d+)C(\d+)$/, (s, a, i) => `${Ke(Number(i))}${a}`),
        p = n.printArea.replace(/^.*!/, "").replace(/\$/g, "").toUpperCase().split(":").map(l),
        f = [r.from.toUpperCase(), r.to.toUpperCase()]; return p.length !== 2 ? !1 : p[0] === f[0] && p[1] === f[1] || p[0] === f[1] && p[1] === f[0] }
    case "sheetFitToPage":
      return !!n.fitToPage && n.fitToPage.wide === r.wide && n.fitToPage.tall === r.tall;
    case "sheetPrintGridlines":
      return n.printGridlines === !0;
    case "rangeOutline": { if (t.type !== "range") return !1; const l = Et(t.from),
        p = Et(t.to); if (!l || !p) return !1; const [f, h] = [Math.min(l.row, p.row), Math.max(l.row, p.row)], [s, a] = [Math.min(l.col, p.col), Math.max(l.col, p.col)], i = c => r.style === "thick" ? c === "medium" || c === "thick" : c === r.style; for (let c = f; c <= h; c++)
        for (let u = s; u <= a; u++) { const d = n.cells[`${Ke(u)}${c}`]?.borderStyles; if (c === f && !i(d?.top) || c === h && !i(d?.bottom) || u === s && !i(d?.left) || u === a && !i(d?.right)) return !1 }
      return !0 }
    case "rowInserted": { const l = n.geometry; if (!l) return !1; const p = Je(n, r.anchor); if (p === null) return !1; const f = r.position === "above" ? p - 1 : p + 1; return f < 1 || f > l.rowCount ? !1 : mn(n, f, l) }
    case "columnInserted": { const l = n.geometry; if (!l) return !1; const p = We(n, r.anchor); if (p === null) return !1; const f = r.position === "after" ? p + 1 : p - 1; return f < 1 || f > l.colCount ? !1 : yr(n, f, l) }
    case "rowHidden":
    case "rowVisible": { const l = n.geometry; if (!l) return !1; const p = Je(n, r.anchor); if (p === null) return !1; const f = (l.hiddenRows ?? []).includes(p); return r.kind === "rowHidden" ? f : !f }
    case "columnHidden":
    case "columnVisible": { const l = n.geometry; if (!l) return !1; const p = We(n, r.anchor); if (p === null) return !1; const f = (l.hiddenCols ?? []).includes(p); return r.kind === "columnHidden" ? f : !f }
    case "sheetColumnWidth": { const l = n.geometry; if (!l) return !1; const p = We(n, r.anchor); if (p === null) return !1; const f = (l.colWidths ?? {})[p]; return typeof f == "number" && Math.abs(f - r.expected) <= .15 }
    case "sheetRowHeight": { const l = n.geometry; if (!l?.rowHeights) return !1; const p = Je(n, r.anchor); if (p === null) return !1; const f = l.rowHeights[p]; return typeof f == "number" && Math.abs(f - r.expected) <= .5 }
    case "columnAutoFitted": { const l = n.geometry; if (!l) return !1; const p = We(n, r.anchor); if (p === null) return !1; const f = (l.colWidths ?? {})[p]; return typeof f != "number" ? !1 : r.minWidth !== void 0 ? f >= r.minWidth : f > l.standardWidth + .5 } } const o = Ao(e, t); return o.length === 0 ? !1 : o.every(l => { switch (r.kind) {
      case "cellNotEmpty":
        return l.value !== null && l.value !== "" && l.value !== void 0;
      case "cellValue": { if (typeof r.expected == "number") { const p = typeof l.value == "number" ? l.value : Number(l.value); return Number.isFinite(p) && Jn(p, r.expected, r.tolerance) } return typeof r.expected == "boolean" ? l.value === r.expected : String(l.value ?? "").trim().toLowerCase() === String(r.expected).trim().toLowerCase() }
      case "isFormula":
        return typeof l.formula == "string" && l.formula.trim().startsWith("=");
      case "usesFormula": { if (!l.formula) return !1; const p = vo(l.formula); return r.anyOf.some(f => p.includes(f.toUpperCase())) }
      case "formulaReferences":
        return !!l.formula && Eo(l.formula, r.from, r.to);
      case "cellBold":
        return l.bold === !0;
      case "cellItalic":
        return l.italic === !0;
      case "cellUnderline":
        return l.underline === !0;
      case "cellFontName":
        return typeof l.fontName == "string" && l.fontName.trim().toLowerCase() === r.expected.trim().toLowerCase();
      case "cellFontSize":
        return typeof l.fontSizePt == "number" && Jn(l.fontSizePt, r.expectedPt, .01);
      case "cellFontColorChanged": { if (!l.fontColor) return !1; const p = (r.from ?? "#000000").toLowerCase(); return l.fontColor.toLowerCase() !== p }
      case "cellFillChanged": { if (!l.fillColor) return !1; const p = (r.from ?? "#ffffff").toLowerCase(); return l.fillColor.toLowerCase() !== p }
      case "cellAlign":
        return l.horizontalAlign === r.expected;
      case "numberFormat": { const p = l.numberFormat; return !(!p || r.expected !== void 0 && p !== r.expected || r.category === "percent" && !Ro(p) || r.category === "currency" && !To(p) || r.category === "date" && !So(p) || r.decimals !== void 0 && Io(p) !== r.decimals) }
      case "cellMerged":
        return l.merged === !0;
      case "cellWrapped":
        return l.wrapText === !0;
      case "cellHasBorder":
        return l.hasBorder === !0;
      case "cellNotBold":
        return l.bold === !1;
      case "cellUnderlineStyle":
        return l.underlineStyle === r.expected;
      case "cellSubscript":
        return l.subscript === !0;
      case "cellSuperscript":
        return l.superscript === !0;
      case "cellFillFamily":
        return !!l.fillColor && Kn(l.fillColor, r.family);
      case "cellFontColorFamily":
        return !!l.fontColor && Kn(l.fontColor, r.family);
      case "cellBorderSides":
        return !!l.borders && r.sides.every(p => l.borders[p] === !0);
      case "cellVerticalAlign":
        return l.verticalAlign === r.expected;
      case "cellIndent":
        return l.indentLevel === r.expected && (r.align === void 0 || l.horizontalAlign === r.align);
      default:
        return !1 } }) }

function on(e) { const t = /^([A-Z]+)(\d+)$/.exec(e.toUpperCase()); if (!t) return null; let r = 0; for (const n of t[1]) r = r * 26 + (n.charCodeAt(0) - 64); return { r: Number(t[2]), c: r } }

function qo(e) { const t = e.selector,
    r = t.type === "cell" ? [t.ref, t.ref] : t.type === "range" ? [t.from, t.to] : null; if (!r) return null; const n = on(r[0]),
    o = on(r[1]); if (!n || !o) return null; const l = new Set,
    p = new Set; for (let f = Math.min(n.r, o.r); f <= Math.max(n.r, o.r); f++) l.add(f); for (let f = Math.min(n.c, o.c); f <= Math.max(n.c, o.c); f++) p.add(f); return { rows: l, cols: p } }

function Lo(e, t) { const r = e.sheets.find(o => o.name === e.activeSheetName) ?? e.sheets[0]; if (!r) return []; const n = []; for (const [o, l] of Object.entries(t.startCells)) { const p = r.cells[o.toUpperCase()]?.value;
    (typeof l == "number" ? typeof p == "number" && Math.abs(p - l) < 1e-9 : String(p ?? "").trim() === String(l).trim()) || n.push(o.toUpperCase()) } return n }

function Fo(e, t, r) { const n = r?.length ? qo(t) : null,
    o = n ? r.find(f => { const h = on(f); return !!h && n.rows.has(h.r) && n.cols.has(h.c) }) : void 0; if (o) return { questionId: t.id, no: t.no, marks: t.marks, awarded: 0, passed: !1, ...t.label ? { label: t.label } : {}, textChanged: o, failedAssertion: `given cell ${o} was changed or deleted, so no marks for this task` }; let l; for (const f of t.assertions)
    if (!No(e, t.selector, f)) { l = mo(f); break } const p = l === void 0; return { questionId: t.id, no: t.no, ...t.label ? { label: t.label } : {}, marks: t.marks, awarded: p ? t.marks : 0, passed: p, failedAssertion: l } }

function Po(e, t) { const r = t.changedCellsZero ? Lo(e, t) : void 0,
    n = t.questions.map(o => Fo(e, o, r)); return { total: n.reduce((o, l) => o + l.awarded, 0), maxTotal: t.questions.reduce((o, l) => o + l.marks, 0), perQuestion: n } }
var wt = { exports: {} },
  Bo = wt.exports,
  Qn;

function Mo() { return Qn || (Qn = 1, (function(e, t) {
    (function(r, n) { e.exports = n() })(Bo, function() { var r = (function(n, o) { var l = Array.prototype.concat,
          p = Array.prototype.slice,
          f = Object.prototype.toString;

        function h(b, m) { var C = b > m ? b : m; return n.pow(10, 17 - ~~(n.log(C > 0 ? C : -C) * n.LOG10E)) } var s = Array.isArray || function(m) { return f.call(m) === "[object Array]" };

        function a(b) { return f.call(b) === "[object Function]" }

        function i(b) { return typeof b == "number" ? b - b === 0 : !1 }

        function c(b) { return l.apply([], b) }

        function u() { return new u._init(arguments) } u.fn = u.prototype, u._init = function(m) { if (s(m[0]))
            if (s(m[0][0])) { a(m[1]) && (m[0] = u.map(m[0], m[1])); for (var C = 0; C < m[0].length; C++) this[C] = m[0][C];
              this.length = m[0].length } else this[0] = a(m[1]) ? u.map(m[0], m[1]) : m[0], this.length = 1;
          else if (i(m[0])) this[0] = u.seq.apply(null, m), this.length = 1;
          else { if (m[0] instanceof u) return u(m[0].toArray());
            this[0] = [], this.length = 1 } return this }, u._init.prototype = u.prototype, u._init.constructor = u, u.utils = { calcRdx: h, isArray: s, isFunction: a, isNumber: i, toVector: c }, u._random_fn = n.random, u.setRandom = function(m) { if (typeof m != "function") throw new TypeError("fn is not a function");
          u._random_fn = m }, u.extend = function(m) { var C, w; if (arguments.length === 1) { for (w in m) u[w] = m[w]; return this } for (C = 1; C < arguments.length; C++)
            for (w in arguments[C]) m[w] = arguments[C][w]; return m }, u.rows = function(m) { return m.length || 1 }, u.cols = function(m) { return m[0].length || 1 }, u.dimensions = function(m) { return { rows: u.rows(m), cols: u.cols(m) } }, u.row = function(m, C) { return s(C) ? C.map(function(w) { return u.row(m, w) }) : m[C] }, u.rowa = function(m, C) { return u.row(m, C) }, u.col = function(m, C) { if (s(C)) { var w = u.arange(m.length).map(function() { return new Array(C.length) }); return C.forEach(function(I, D) { u.arange(m.length).forEach(function(F) { w[F][D] = m[F][I] }) }), w } for (var v = new Array(m.length), T = 0; T < m.length; T++) v[T] = [m[T][C]]; return v }, u.cola = function(m, C) { return u.col(m, C).map(function(w) { return w[0] }) }, u.diag = function(m) { for (var C = u.rows(m), w = new Array(C), v = 0; v < C; v++) w[v] = [m[v][v]]; return w }, u.antidiag = function(m) { for (var C = u.rows(m) - 1, w = new Array(C), v = 0; C >= 0; C--, v++) w[v] = [m[v][C]]; return w }, u.transpose = function(m) { var C = [],
            w, v, T, I, D; for (s(m[0]) || (m = [m]), v = m.length, T = m[0].length, D = 0; D < T; D++) { for (w = new Array(v), I = 0; I < v; I++) w[I] = m[I][D];
            C.push(w) } return C.length === 1 ? C[0] : C }, u.map = function(m, C, w) { var v, T, I, D, F; for (s(m[0]) || (m = [m]), T = m.length, I = m[0].length, D = w ? m : new Array(T), v = 0; v < T; v++)
            for (D[v] || (D[v] = new Array(I)), F = 0; F < I; F++) D[v][F] = C(m[v][F], v, F); return D.length === 1 ? D[0] : D }, u.cumreduce = function(m, C, w) { var v, T, I, D, F; for (s(m[0]) || (m = [m]), T = m.length, I = m[0].length, D = w ? m : new Array(T), v = 0; v < T; v++)
            for (D[v] || (D[v] = new Array(I)), I > 0 && (D[v][0] = m[v][0]), F = 1; F < I; F++) D[v][F] = C(D[v][F - 1], m[v][F]); return D.length === 1 ? D[0] : D }, u.alter = function(m, C) { return u.map(m, C, !0) }, u.create = function(m, C, w) { var v = new Array(m),
            T, I; for (a(C) && (w = C, C = m), T = 0; T < m; T++)
            for (v[T] = new Array(C), I = 0; I < C; I++) v[T][I] = w(T, I); return v };

        function d() { return 0 } u.zeros = function(m, C) { return i(C) || (C = m), u.create(m, C, d) };

        function g() { return 1 } u.ones = function(m, C) { return i(C) || (C = m), u.create(m, C, g) }, u.rand = function(m, C) { return i(C) || (C = m), u.create(m, C, u._random_fn) };

        function y(b, m) { return b === m ? 1 : 0 } u.identity = function(m, C) { return i(C) || (C = m), u.create(m, C, y) }, u.symmetric = function(m) { var C = m.length,
            w, v; if (m.length !== m[0].length) return !1; for (w = 0; w < C; w++)
            for (v = 0; v < C; v++)
              if (m[v][w] !== m[w][v]) return !1; return !0 }, u.clear = function(m) { return u.alter(m, d) }, u.seq = function(m, C, w, v) { a(v) || (v = !1); var T = [],
            I = h(m, C),
            D = (C * I - m * I) / ((w - 1) * I),
            F = m,
            M; for (M = 0; F <= C && M < w; M++, F = (m * I + D * I * M) / I) T.push(v ? v(F, M) : F); return T }, u.arange = function(m, C, w) { var v = [],
            T; if (w = w || 1, C === o && (C = m, m = 0), m === C || w === 0) return []; if (m < C && w < 0) return []; if (m > C && w > 0) return []; if (w > 0)
            for (T = m; T < C; T += w) v.push(T);
          else
            for (T = m; T > C; T += w) v.push(T); return v }, u.slice = (function() {
          function b(C, w, v, T) { var I, D = [],
              F = C.length; if (w === o && v === o && T === o) return u.copy(C); if (w = w || 0, v = v || C.length, w = w >= 0 ? w : F + w, v = v >= 0 ? v : F + v, T = T || 1, w === v || T === 0) return []; if (w < v && T < 0) return []; if (w > v && T > 0) return []; if (T > 0)
              for (I = w; I < v; I += T) D.push(C[I]);
            else
              for (I = w; I > v; I += T) D.push(C[I]); return D }

          function m(C, w) { var v, T; if (w = w || {}, i(w.row)) { if (i(w.col)) return C[w.row][w.col]; var I = u.rowa(C, w.row); return v = w.col || {}, b(I, v.start, v.end, v.step) } if (i(w.col)) { var D = u.cola(C, w.col); return T = w.row || {}, b(D, T.start, T.end, T.step) } T = w.row || {}, v = w.col || {}; var F = b(C, T.start, T.end, T.step); return F.map(function(M) { return b(M, v.start, v.end, v.step) }) } return m })(), u.sliceAssign = function(m, C, w) { var v, T; if (i(C.row)) { if (i(C.col)) return m[C.row][C.col] = w;
            C.col = C.col || {}, C.col.start = C.col.start || 0, C.col.end = C.col.end || m[0].length, C.col.step = C.col.step || 1, v = u.arange(C.col.start, n.min(m.length, C.col.end), C.col.step); var I = C.row; return v.forEach(function(F, M) { m[I][F] = w[M] }), m } if (i(C.col)) { C.row = C.row || {}, C.row.start = C.row.start || 0, C.row.end = C.row.end || m.length, C.row.step = C.row.step || 1, T = u.arange(C.row.start, n.min(m[0].length, C.row.end), C.row.step); var D = C.col; return T.forEach(function(F, M) { m[F][D] = w[M] }), m } return w[0].length === o && (w = [w]), C.row.start = C.row.start || 0, C.row.end = C.row.end || m.length, C.row.step = C.row.step || 1, C.col.start = C.col.start || 0, C.col.end = C.col.end || m[0].length, C.col.step = C.col.step || 1, T = u.arange(C.row.start, n.min(m.length, C.row.end), C.row.step), v = u.arange(C.col.start, n.min(m[0].length, C.col.end), C.col.step), T.forEach(function(F, M) { v.forEach(function($, G) { m[F][$] = w[M][G] }) }), m }, u.diagonal = function(m) { var C = u.zeros(m.length, m.length); return m.forEach(function(w, v) { C[v][v] = w }), C }, u.copy = function(m) { return m.map(function(C) { return i(C) ? C : C.map(function(w) { return w }) }) }; var x = u.prototype; return x.length = 0, x.push = Array.prototype.push, x.sort = Array.prototype.sort, x.splice = Array.prototype.splice, x.slice = Array.prototype.slice, x.toArray = function() { return this.length > 1 ? p.call(this) : p.call(this)[0] }, x.map = function(m, C) { return u(u.map(this, m, C)) }, x.cumreduce = function(m, C) { return u(u.cumreduce(this, m, C)) }, x.alter = function(m) { return u.alter(this, m), this }, (function(b) { for (var m = 0; m < b.length; m++)(function(C) { x[C] = function(w) { var v = this,
                T; return w ? (setTimeout(function() { w.call(v, x[C].call(v)) }), this) : (T = u[C](this), s(T) ? u(T) : T) } })(b[m]) })("transpose clear symmetric rows cols dimensions diag antidiag".split(" ")), (function(b) { for (var m = 0; m < b.length; m++)(function(C) { x[C] = function(w, v) { var T = this; return v ? (setTimeout(function() { v.call(T, x[C].call(T, w)) }), this) : u(u[C](this, w)) } })(b[m]) })("row col".split(" ")), (function(b) { for (var m = 0; m < b.length; m++)(function(C) { x[C] = function() { return u(u[C].apply(null, arguments)) } })(b[m]) })("create zeros ones rand identity".split(" ")), u })(Math); return (function(n, o) { var l = n.utils.isFunction;

        function p(s, a) { return s - a }

        function f(s, a, i) { return o.max(a, o.min(s, i)) } n.sum = function(a) { for (var i = 0, c = a.length; --c >= 0;) i += a[c]; return i }, n.sumsqrd = function(a) { for (var i = 0, c = a.length; --c >= 0;) i += a[c] * a[c]; return i }, n.sumsqerr = function(a) { for (var i = n.mean(a), c = 0, u = a.length, d; --u >= 0;) d = a[u] - i, c += d * d; return c }, n.sumrow = function(a) { for (var i = 0, c = a.length; --c >= 0;) i += a[c]; return i }, n.product = function(a) { for (var i = 1, c = a.length; --c >= 0;) i *= a[c]; return i }, n.min = function(a) { for (var i = a[0], c = 0; ++c < a.length;) a[c] < i && (i = a[c]); return i }, n.max = function(a) { for (var i = a[0], c = 0; ++c < a.length;) a[c] > i && (i = a[c]); return i }, n.unique = function(a) { for (var i = {}, c = [], u = 0; u < a.length; u++) i[a[u]] || (i[a[u]] = !0, c.push(a[u])); return c }, n.mean = function(a) { return n.sum(a) / a.length }, n.meansqerr = function(a) { return n.sumsqerr(a) / a.length }, n.geomean = function(a) { var i = a.map(o.log),
            c = n.mean(i); return o.exp(c) }, n.median = function(a) { var i = a.length,
            c = a.slice().sort(p); return i & 1 ? c[i / 2 | 0] : (c[i / 2 - 1] + c[i / 2]) / 2 }, n.cumsum = function(a) { return n.cumreduce(a, function(i, c) { return i + c }) }, n.cumprod = function(a) { return n.cumreduce(a, function(i, c) { return i * c }) }, n.diff = function(a) { var i = [],
            c = a.length,
            u; for (u = 1; u < c; u++) i.push(a[u] - a[u - 1]); return i }, n.rank = function(s) { var a, i = [],
            c = {}; for (a = 0; a < s.length; a++) { var u = s[a];
            c[u] ? c[u]++ : (c[u] = 1, i.push(u)) } var d = i.sort(p),
            g = {},
            y = 1; for (a = 0; a < d.length; a++) { var u = d[a],
              x = c[u],
              b = y,
              m = y + x - 1,
              C = (b + m) / 2;
            g[u] = C, y += x } return s.map(function(w) { return g[w] }) }, n.mode = function(a) { var i = a.length,
            c = a.slice().sort(p),
            u = 1,
            d = 0,
            g = 0,
            y = [],
            x; for (x = 0; x < i; x++) c[x] === c[x + 1] ? u++ : (u > d ? (y = [c[x]], d = u, g = 0) : u === d && (y.push(c[x]), g++), u = 1); return g === 0 ? y[0] : y }, n.range = function(a) { return n.max(a) - n.min(a) }, n.variance = function(a, i) { return n.sumsqerr(a) / (a.length - (i ? 1 : 0)) }, n.pooledvariance = function(a) { var i = a.reduce(function(u, d) { return u + n.sumsqerr(d) }, 0),
            c = a.reduce(function(u, d) { return u + d.length }, 0); return i / (c - a.length) }, n.deviation = function(s) { for (var a = n.mean(s), i = s.length, c = new Array(i), u = 0; u < i; u++) c[u] = s[u] - a; return c }, n.stdev = function(a, i) { return o.sqrt(n.variance(a, i)) }, n.pooledstdev = function(a) { return o.sqrt(n.pooledvariance(a)) }, n.meandev = function(a) { for (var i = n.mean(a), c = [], u = a.length - 1; u >= 0; u--) c.push(o.abs(a[u] - i)); return n.mean(c) }, n.meddev = function(a) { for (var i = n.median(a), c = [], u = a.length - 1; u >= 0; u--) c.push(o.abs(a[u] - i)); return n.median(c) }, n.coeffvar = function(a) { return n.stdev(a) / n.mean(a) }, n.quartiles = function(a) { var i = a.length,
            c = a.slice().sort(p); return [c[o.round(i / 4) - 1], c[o.round(i / 2) - 1], c[o.round(i * 3 / 4) - 1]] }, n.quantiles = function(a, i, c, u) { var d = a.slice().sort(p),
            g = [i.length],
            y = a.length,
            x, b, m, C, w, v; for (typeof c > "u" && (c = 3 / 8), typeof u > "u" && (u = 3 / 8), x = 0; x < i.length; x++) b = i[x], m = c + b * (1 - c - u), C = y * b + m, w = o.floor(f(C, 1, y - 1)), v = f(C - w, 0, 1), g[x] = (1 - v) * d[w - 1] + v * d[w]; return g }, n.percentile = function(a, i, c) { var u = a.slice().sort(p),
            d = i * (u.length + (c ? 1 : -1)) + (c ? 0 : 1),
            g = parseInt(d),
            y = d - g; return g + 1 < u.length ? u[g - 1] + y * (u[g] - u[g - 1]) : u[g - 1] }, n.percentileOfScore = function(a, i, c) { var u = 0,
            d = a.length,
            g = !1,
            y, x; for (c === "strict" && (g = !0), x = 0; x < d; x++) y = a[x], (g && y < i || !g && y <= i) && u++; return u / d }, n.histogram = function(a, i) { i = i || 4; var c = n.min(a),
            u = (n.max(a) - c) / i,
            d = a.length,
            g = [],
            y; for (y = 0; y < i; y++) g[y] = 0; for (y = 0; y < d; y++) g[o.min(o.floor((a[y] - c) / u), i - 1)] += 1; return g }, n.covariance = function(a, i) { var c = n.mean(a),
            u = n.mean(i),
            d = a.length,
            g = new Array(d),
            y; for (y = 0; y < d; y++) g[y] = (a[y] - c) * (i[y] - u); return n.sum(g) / (d - 1) }, n.corrcoeff = function(a, i) { return n.covariance(a, i) / n.stdev(a, 1) / n.stdev(i, 1) }, n.spearmancoeff = function(s, a) { return s = n.rank(s), a = n.rank(a), n.corrcoeff(s, a) }, n.stanMoment = function(a, i) { for (var c = n.mean(a), u = n.stdev(a), d = a.length, g = 0, y = 0; y < d; y++) g += o.pow((a[y] - c) / u, i); return g / a.length }, n.skewness = function(a) { return n.stanMoment(a, 3) }, n.kurtosis = function(a) { return n.stanMoment(a, 4) - 3 }; var h = n.prototype;
        (function(s) { for (var a = 0; a < s.length; a++)(function(i) { h[i] = function(c, u) { var d = [],
                g = 0,
                y = this; if (l(c) && (u = c, c = !1), u) return setTimeout(function() { u.call(y, h[i].call(y, c)) }), this; if (this.length > 1) { for (y = c === !0 ? this : this.transpose(); g < y.length; g++) d[g] = n[i](y[g]); return d } return n[i](this[0], c) } })(s[a]) })("cumsum cumprod".split(" ")), (function(s) { for (var a = 0; a < s.length; a++)(function(i) { h[i] = function(c, u) { var d = [],
                g = 0,
                y = this; if (l(c) && (u = c, c = !1), u) return setTimeout(function() { u.call(y, h[i].call(y, c)) }), this; if (this.length > 1) { for (i !== "sumrow" && (y = c === !0 ? this : this.transpose()); g < y.length; g++) d[g] = n[i](y[g]); return c === !0 ? n[i](n.utils.toVector(d)) : d } return n[i](this[0], c) } })(s[a]) })("sum sumsqrd sumsqerr sumrow product min max unique mean meansqerr geomean median diff rank mode range variance deviation stdev meandev meddev coeffvar quartiles histogram skewness kurtosis".split(" ")), (function(s) { for (var a = 0; a < s.length; a++)(function(i) { h[i] = function() { var c = [],
                u = 0,
                d = this,
                g = Array.prototype.slice.call(arguments),
                y; if (l(g[g.length - 1])) { y = g[g.length - 1]; var x = g.slice(0, g.length - 1); return setTimeout(function() { y.call(d, h[i].apply(d, x)) }), this } else { y = void 0; var b = function(C) { return n[i].apply(d, [C].concat(g)) } } if (this.length > 1) { for (d = d.transpose(); u < d.length; u++) c[u] = b(d[u]); return c } return b(this[0]) } })(s[a]) })("quantiles percentileOfScore".split(" ")) })(r, Math), (function(n, o) { n.gammaln = function(p) { var f = 0,
            h = [76.18009172947146, -86.50532032941678, 24.01409824083091, -1.231739572450155, .001208650973866179, -5395239384953e-18],
            s = 1.000000000190015,
            a, i, c; for (c = (i = a = p) + 5.5, c -= (a + .5) * o.log(c); f < 6; f++) s += h[f] / ++i; return o.log(2.5066282746310007 * s / a) - c }, n.loggam = function(p) { var f, h, s, a, i, c, u, d = [.08333333333333333, -.002777777777777778, .0007936507936507937, -.0005952380952380952, .0008417508417508418, -.001917526917526918, .00641025641025641, -.02955065359477124, .1796443723688307, -1.3924322169059]; if (f = p, u = 0, p == 1 || p == 2) return 0; for (p <= 7 && (u = o.floor(7 - p), f = p + u), h = 1 / (f * f), s = 2 * o.PI, i = d[9], c = 8; c >= 0; c--) i *= h, i += d[c]; if (a = i / f + .5 * o.log(s) + (f - .5) * o.log(f) - f, p <= 7)
            for (c = 1; c <= u; c++) a -= o.log(f - 1), f -= 1; return a }, n.gammafn = function(p) { var f = [-1.716185138865495, 24.76565080557592, -379.80425647094563, 629.3311553128184, 866.9662027904133, -31451.272968848367, -36144.413418691176, 66456.14382024054],
            h = [-30.8402300119739, 315.35062697960416, -1015.1563674902192, -3107.771671572311, 22538.11842098015, 4755.846277527881, -134659.9598649693, -115132.2596755535],
            s = !1,
            a = 0,
            i = 0,
            c = 0,
            u = p,
            d, g, y, x; if (p > 171.6243769536076) return 1 / 0; if (u <= 0)
            if (x = u % 1 + 36e-17, x) s = (u & 1 ? -1 : 1) * o.PI / o.sin(o.PI * x), u = 1 - u;
            else return 1 / 0; for (y = u, u < 1 ? g = u++ : g = (u -= a = (u | 0) - 1) - 1, d = 0; d < 8; ++d) c = (c + f[d]) * g, i = i * g + h[d]; if (x = c / i + 1, y < u) x /= y;
          else if (y > u)
            for (d = 0; d < a; ++d) x *= u, u++; return s && (x = s / x), x }, n.gammap = function(p, f) { return n.lowRegGamma(p, f) * n.gammafn(p) }, n.lowRegGamma = function(p, f) { var h = n.gammaln(p),
            s = p,
            a = 1 / p,
            i = a,
            c = f + 1 - p,
            u = 1 / 1e-30,
            d = 1 / c,
            g = d,
            y = 1,
            x = -~(o.log(p >= 1 ? p : 1 / p) * 8.5 + p * .4 + 17),
            b; if (f < 0 || p <= 0) return NaN; if (f < p + 1) { for (; y <= x; y++) a += i *= f / ++s; return a * o.exp(-f + p * o.log(f) - h) } for (; y <= x; y++) b = -y * (y - p), c += 2, d = b * d + c, u = c + b / u, d = 1 / d, g *= d * u; return 1 - g * o.exp(-f + p * o.log(f) - h) }, n.factorialln = function(p) { return p < 0 ? NaN : n.gammaln(p + 1) }, n.factorial = function(p) { return p < 0 ? NaN : n.gammafn(p + 1) }, n.combination = function(p, f) { return p > 170 || f > 170 ? o.exp(n.combinationln(p, f)) : n.factorial(p) / n.factorial(f) / n.factorial(p - f) }, n.combinationln = function(p, f) { return n.factorialln(p) - n.factorialln(f) - n.factorialln(p - f) }, n.permutation = function(p, f) { return n.factorial(p) / n.factorial(p - f) }, n.betafn = function(p, f) { if (!(p <= 0 || f <= 0)) return p + f > 170 ? o.exp(n.betaln(p, f)) : n.gammafn(p) * n.gammafn(f) / n.gammafn(p + f) }, n.betaln = function(p, f) { return n.gammaln(p) + n.gammaln(f) - n.gammaln(p + f) }, n.betacf = function(p, f, h) { var s = 1e-30,
            a = 1,
            i = f + h,
            c = f + 1,
            u = f - 1,
            d = 1,
            g = 1 - i * p / c,
            y, x, b, m; for (o.abs(g) < s && (g = s), g = 1 / g, m = g; a <= 100 && (y = 2 * a, x = a * (h - a) * p / ((u + y) * (f + y)), g = 1 + x * g, o.abs(g) < s && (g = s), d = 1 + x / d, o.abs(d) < s && (d = s), g = 1 / g, m *= g * d, x = -(f + a) * (i + a) * p / ((f + y) * (c + y)), g = 1 + x * g, o.abs(g) < s && (g = s), d = 1 + x / d, o.abs(d) < s && (d = s), g = 1 / g, b = g * d, m *= b, !(o.abs(b - 1) < 3e-7)); a++); return m }, n.gammapinv = function(p, f) { var h = 0,
            s = f - 1,
            a = 1e-8,
            i = n.gammaln(f),
            c, u, d, g, y, x, b; if (p >= 1) return o.max(100, f + 100 * o.sqrt(f)); if (p <= 0) return 0; for (f > 1 ? (x = o.log(s), b = o.exp(s * (x - 1) - i), y = p < .5 ? p : 1 - p, d = o.sqrt(-2 * o.log(y)), c = (2.30753 + d * .27061) / (1 + d * (.99229 + d * .04481)) - d, p < .5 && (c = -c), c = o.max(.001, f * o.pow(1 - 1 / (9 * f) - c / (3 * o.sqrt(f)), 3))) : (d = 1 - f * (.253 + f * .12), p < d ? c = o.pow(p / d, 1 / f) : c = 1 - o.log(1 - (p - d) / (1 - d))); h < 12; h++) { if (c <= 0) return 0; if (u = n.lowRegGamma(f, c) - p, f > 1 ? d = b * o.exp(-(c - s) + s * (o.log(c) - x)) : d = o.exp(-c + s * o.log(c) - i), g = u / d, c -= d = g / (1 - .5 * o.min(1, g * ((f - 1) / c - 1))), c <= 0 && (c = .5 * (c + d)), o.abs(d) < a * c) break } return c }, n.erf = function(p) { var f = [-1.3026537197817094, .6419697923564902, .019476473204185836, -.00956151478680863, -.000946595344482036, .000366839497852761, 42523324806907e-18, -20278578112534e-18, -1624290004647e-18, 130365583558e-17, 15626441722e-18, -85238095915e-18, 6529054439e-18, 5059343495e-18, -991364156e-18, -227365122e-18, 96467911e-18, 2394038e-18, -6886027e-18, 894487e-18, 313092e-18, -112708e-18, 381e-18, 7106e-18, -1523e-18, -94e-18, 121e-18, -28e-18],
            h = f.length - 1,
            s = !1,
            a = 0,
            i = 0,
            c, u, d, g; for (p < 0 && (p = -p, s = !0), c = 2 / (2 + p), u = 4 * c - 2; h > 0; h--) d = a, a = u * a - i + f[h], i = d; return g = c * o.exp(-p * p + .5 * (f[0] + u * a) - i), s ? g - 1 : 1 - g }, n.erfc = function(p) { return 1 - n.erf(p) }, n.erfcinv = function(p) { var f = 0,
            h, s, a, i; if (p >= 2) return -100; if (p <= 0) return 100; for (i = p < 1 ? p : 2 - p, a = o.sqrt(-2 * o.log(i / 2)), h = -.70711 * ((2.30753 + a * .27061) / (1 + a * (.99229 + a * .04481)) - a); f < 2; f++) s = n.erfc(h) - i, h += s / (1.1283791670955126 * o.exp(-h * h) - h * s); return p < 1 ? h : -h }, n.ibetainv = function(p, f, h) { var s = 1e-8,
            a = f - 1,
            i = h - 1,
            c = 0,
            u, d, g, y, x, b, m, C, w, v, T; if (p <= 0) return 0; if (p >= 1) return 1; for (f >= 1 && h >= 1 ? (g = p < .5 ? p : 1 - p, y = o.sqrt(-2 * o.log(g)), m = (2.30753 + y * .27061) / (1 + y * (.99229 + y * .04481)) - y, p < .5 && (m = -m), C = (m * m - 3) / 6, w = 2 / (1 / (2 * f - 1) + 1 / (2 * h - 1)), v = m * o.sqrt(C + w) / w - (1 / (2 * h - 1) - 1 / (2 * f - 1)) * (C + 5 / 6 - 2 / (3 * w)), m = f / (f + h * o.exp(2 * v))) : (u = o.log(f / (f + h)), d = o.log(h / (f + h)), y = o.exp(f * u) / f, x = o.exp(h * d) / h, v = y + x, p < y / v ? m = o.pow(f * v * p, 1 / f) : m = 1 - o.pow(h * v * (1 - p), 1 / h)), T = -n.gammaln(f) - n.gammaln(h) + n.gammaln(f + h); c < 10; c++) { if (m === 0 || m === 1) return m; if (b = n.ibeta(m, f, h) - p, y = o.exp(a * o.log(m) + i * o.log(1 - m) + T), x = b / y, m -= y = x / (1 - .5 * o.min(1, x * (a / m - i / (1 - m)))), m <= 0 && (m = .5 * (m + y)), m >= 1 && (m = .5 * (m + y + 1)), o.abs(y) < s * m && c > 0) break } return m }, n.ibeta = function(p, f, h) { var s = p === 0 || p === 1 ? 0 : o.exp(n.gammaln(f + h) - n.gammaln(f) - n.gammaln(h) + f * o.log(p) + h * o.log(1 - p)); return p < 0 || p > 1 ? !1 : p < (f + 1) / (f + h + 2) ? s * n.betacf(p, f, h) / f : 1 - s * n.betacf(1 - p, h, f) / h }, n.randn = function(p, f) { var h, s, a, i, c; if (f || (f = p), p) return n.create(p, f, function() { return n.randn() });
          do h = n._random_fn(), s = 1.7156 * (n._random_fn() - .5), a = h - .449871, i = o.abs(s) + .386595, c = a * a + i * (.196 * i - .25472 * a); while (c > .27597 && (c > .27846 || s * s > -4 * o.log(h) * h * h)); return s / h }, n.randg = function(p, f, h) { var s = p,
            a, i, c, u, d, g; if (h || (h = f), p || (p = 1), f) return g = n.zeros(f, h), g.alter(function() { return n.randg(p) }), g;
          p < 1 && (p += 1), a = p - 1 / 3, i = 1 / o.sqrt(9 * a);
          do { do d = n.randn(), u = 1 + i * d; while (u <= 0);
            u = u * u * u, c = n._random_fn() } while (c > 1 - .331 * o.pow(d, 4) && o.log(c) > .5 * d * d + a * (1 - u + o.log(u))); if (p == s) return a * u;
          do c = n._random_fn(); while (c === 0); return o.pow(c, 1 / s) * a * u }, (function(l) { for (var p = 0; p < l.length; p++)(function(f) { n.fn[f] = function() { return n(n.map(this, function(h) { return n[f](h) })) } })(l[p]) })("gammaln gammafn factorial factorialln".split(" ")), (function(l) { for (var p = 0; p < l.length; p++)(function(f) { n.fn[f] = function() { return n(n[f].apply(null, arguments)) } })(l[p]) })("randn".split(" ")) })(r, Math), (function(n, o) {
        (function(s) { for (var a = 0; a < s.length; a++)(function(i) { n[i] = function c(u, d, g) { return this instanceof c ? (this._a = u, this._b = d, this._c = g, this) : new c(u, d, g) }, n.fn[i] = function(c, u, d) { var g = n[i](c, u, d); return g.data = this, g }, n[i].prototype.sample = function(c) { var u = this._a,
                d = this._b,
                g = this._c; return c ? n.alter(c, function() { return n[i].sample(u, d, g) }) : n[i].sample(u, d, g) }, (function(c) { for (var u = 0; u < c.length; u++)(function(d) { n[i].prototype[d] = function(g) { var y = this._a,
                    x = this._b,
                    b = this._c; return !g && g !== 0 && (g = this.data), typeof g != "number" ? n.fn.map.call(g, function(m) { return n[i][d](m, y, x, b) }) : n[i][d](g, y, x, b) } })(c[u]) })("pdf cdf inv".split(" ")), (function(c) { for (var u = 0; u < c.length; u++)(function(d) { n[i].prototype[d] = function() { return n[i][d](this._a, this._b, this._c) } })(c[u]) })("mean median mode variance".split(" ")) })(s[a]) })("beta centralF cauchy chisquare exponential gamma invgamma kumaraswamy laplace lognormal noncentralt normal pareto studentt weibull uniform binomial negbin hypgeom poisson triangular tukey arcsine".split(" ")), n.extend(n.beta, { pdf: function(a, i, c) { return a > 1 || a < 0 ? 0 : i == 1 && c == 1 ? 1 : i < 512 && c < 512 ? o.pow(a, i - 1) * o.pow(1 - a, c - 1) / n.betafn(i, c) : o.exp((i - 1) * o.log(a) + (c - 1) * o.log(1 - a) - n.betaln(i, c)) }, cdf: function(a, i, c) { return a > 1 || a < 0 ? (a > 1) * 1 : n.ibeta(a, i, c) }, inv: function(a, i, c) { return n.ibetainv(a, i, c) }, mean: function(a, i) { return a / (a + i) }, median: function(a, i) { return n.ibetainv(.5, a, i) }, mode: function(a, i) { return (a - 1) / (a + i - 2) }, sample: function(a, i) { var c = n.randg(a); return c / (c + n.randg(i)) }, variance: function(a, i) { return a * i / (o.pow(a + i, 2) * (a + i + 1)) } }), n.extend(n.centralF, { pdf: function(a, i, c) { var u, d, g; return a < 0 ? 0 : i <= 2 ? a === 0 && i < 2 ? 1 / 0 : a === 0 && i === 2 ? 1 : 1 / n.betafn(i / 2, c / 2) * o.pow(i / c, i / 2) * o.pow(a, i / 2 - 1) * o.pow(1 + i / c * a, -(i + c) / 2) : (u = i * a / (c + a * i), d = c / (c + a * i), g = i * d / 2, g * n.binomial.pdf((i - 2) / 2, (i + c - 2) / 2, u)) }, cdf: function(a, i, c) { return a < 0 ? 0 : n.ibeta(i * a / (i * a + c), i / 2, c / 2) }, inv: function(a, i, c) { return c / (i * (1 / n.ibetainv(a, i / 2, c / 2) - 1)) }, mean: function(a, i) { return i > 2 ? i / (i - 2) : void 0 }, mode: function(a, i) { return a > 2 ? i * (a - 2) / (a * (i + 2)) : void 0 }, sample: function(a, i) { var c = n.randg(a / 2) * 2,
              u = n.randg(i / 2) * 2; return c / a / (u / i) }, variance: function(a, i) { if (!(i <= 4)) return 2 * i * i * (a + i - 2) / (a * (i - 2) * (i - 2) * (i - 4)) } }), n.extend(n.cauchy, { pdf: function(a, i, c) { return c < 0 ? 0 : c / (o.pow(a - i, 2) + o.pow(c, 2)) / o.PI }, cdf: function(a, i, c) { return o.atan((a - i) / c) / o.PI + .5 }, inv: function(s, a, i) { return a + i * o.tan(o.PI * (s - .5)) }, median: function(a) { return a }, mode: function(a) { return a }, sample: function(a, i) { return n.randn() * o.sqrt(1 / (2 * n.randg(.5))) * i + a } }), n.extend(n.chisquare, { pdf: function(a, i) { return a < 0 ? 0 : a === 0 && i === 2 ? .5 : o.exp((i / 2 - 1) * o.log(a) - a / 2 - i / 2 * o.log(2) - n.gammaln(i / 2)) }, cdf: function(a, i) { return a < 0 ? 0 : n.lowRegGamma(i / 2, a / 2) }, inv: function(s, a) { return 2 * n.gammapinv(s, .5 * a) }, mean: function(s) { return s }, median: function(a) { return a * o.pow(1 - 2 / (9 * a), 3) }, mode: function(a) { return a - 2 > 0 ? a - 2 : 0 }, sample: function(a) { return n.randg(a / 2) * 2 }, variance: function(a) { return 2 * a } }), n.extend(n.exponential, { pdf: function(a, i) { return a < 0 ? 0 : i * o.exp(-i * a) }, cdf: function(a, i) { return a < 0 ? 0 : 1 - o.exp(-i * a) }, inv: function(s, a) { return -o.log(1 - s) / a }, mean: function(s) { return 1 / s }, median: function(s) { return 1 / s * o.log(2) }, mode: function() { return 0 }, sample: function(a) { return -1 / a * o.log(n._random_fn()) }, variance: function(s) { return o.pow(s, -2) } }), n.extend(n.gamma, { pdf: function(a, i, c) { return a < 0 ? 0 : a === 0 && i === 1 ? 1 / c : o.exp((i - 1) * o.log(a) - a / c - n.gammaln(i) - i * o.log(c)) }, cdf: function(a, i, c) { return a < 0 ? 0 : n.lowRegGamma(i, a / c) }, inv: function(s, a, i) { return n.gammapinv(s, a) * i }, mean: function(s, a) { return s * a }, mode: function(a, i) { if (a > 1) return (a - 1) * i }, sample: function(a, i) { return n.randg(a) * i }, variance: function(a, i) { return a * i * i } }), n.extend(n.invgamma, { pdf: function(a, i, c) { return a <= 0 ? 0 : o.exp(-(i + 1) * o.log(a) - c / a - n.gammaln(i) + i * o.log(c)) }, cdf: function(a, i, c) { return a <= 0 ? 0 : 1 - n.lowRegGamma(i, c / a) }, inv: function(s, a, i) { return i / n.gammapinv(1 - s, a) }, mean: function(s, a) { return s > 1 ? a / (s - 1) : void 0 }, mode: function(a, i) { return i / (a + 1) }, sample: function(a, i) { return i / n.randg(a) }, variance: function(a, i) { if (!(a <= 2)) return i * i / ((a - 1) * (a - 1) * (a - 2)) } }), n.extend(n.kumaraswamy, { pdf: function(a, i, c) { return a === 0 && i === 1 ? c : a === 1 && c === 1 ? i : o.exp(o.log(i) + o.log(c) + (i - 1) * o.log(a) + (c - 1) * o.log(1 - o.pow(a, i))) }, cdf: function(a, i, c) { return a < 0 ? 0 : a > 1 ? 1 : 1 - o.pow(1 - o.pow(a, i), c) }, inv: function(a, i, c) { return o.pow(1 - o.pow(1 - a, 1 / c), 1 / i) }, mean: function(s, a) { return a * n.gammafn(1 + 1 / s) * n.gammafn(a) / n.gammafn(1 + 1 / s + a) }, median: function(a, i) { return o.pow(1 - o.pow(2, -1 / i), 1 / a) }, mode: function(a, i) { if (a >= 1 && i >= 1 && a !== 1 && i !== 1) return o.pow((a - 1) / (a * i - 1), 1 / a) }, variance: function() { throw new Error("variance not yet implemented") } }), n.extend(n.lognormal, { pdf: function(a, i, c) { return a <= 0 ? 0 : o.exp(-o.log(a) - .5 * o.log(2 * o.PI) - o.log(c) - o.pow(o.log(a) - i, 2) / (2 * c * c)) }, cdf: function(a, i, c) { return a < 0 ? 0 : .5 + .5 * n.erf((o.log(a) - i) / o.sqrt(2 * c * c)) }, inv: function(s, a, i) { return o.exp(-1.4142135623730951 * i * n.erfcinv(2 * s) + a) }, mean: function(a, i) { return o.exp(a + i * i / 2) }, median: function(a) { return o.exp(a) }, mode: function(a, i) { return o.exp(a - i * i) }, sample: function(a, i) { return o.exp(n.randn() * i + a) }, variance: function(a, i) { return (o.exp(i * i) - 1) * o.exp(2 * a + i * i) } }), n.extend(n.noncentralt, { pdf: function(a, i, c) { var u = 1e-14; return o.abs(c) < u ? n.studentt.pdf(a, i) : o.abs(a) < u ? o.exp(n.gammaln((i + 1) / 2) - c * c / 2 - .5 * o.log(o.PI * i) - n.gammaln(i / 2)) : i / a * (n.noncentralt.cdf(a * o.sqrt(1 + 2 / i), i + 2, c) - n.noncentralt.cdf(a, i, c)) }, cdf: function(a, i, c) { var u = 1e-14,
              d = 200; if (o.abs(c) < u) return n.studentt.cdf(a, i); var g = !1;
            a < 0 && (g = !0, c = -c); for (var y = n.normal.cdf(-c, 0, 1), x = u + 1, b = x, m = a * a / (a * a + i), C = 0, w = o.exp(-c * c / 2), v = o.exp(-c * c / 2 - .5 * o.log(2) - n.gammaln(3 / 2)) * c; C < d || b > u || x > u;) b = x, C > 0 && (w *= c * c / (2 * C), v *= c * c / (2 * (C + 1 / 2))), x = w * n.beta.cdf(m, C + .5, i / 2) + v * n.beta.cdf(m, C + 1, i / 2), y += .5 * x, C++; return g ? 1 - y : y } }), n.extend(n.normal, { pdf: function(a, i, c) { return o.exp(-.5 * o.log(2 * o.PI) - o.log(c) - o.pow(a - i, 2) / (2 * c * c)) }, cdf: function(a, i, c) { return .5 * (1 + n.erf((a - i) / o.sqrt(2 * c * c))) }, inv: function(s, a, i) { return -1.4142135623730951 * i * n.erfcinv(2 * s) + a }, mean: function(s) { return s }, median: function(a) { return a }, mode: function(s) { return s }, sample: function(a, i) { return n.randn() * i + a }, variance: function(s, a) { return a * a } }), n.extend(n.pareto, { pdf: function(a, i, c) { return a < i ? 0 : c * o.pow(i, c) / o.pow(a, c + 1) }, cdf: function(a, i, c) { return a < i ? 0 : 1 - o.pow(i / a, c) }, inv: function(a, i, c) { return i / o.pow(1 - a, 1 / c) }, mean: function(a, i) { if (!(i <= 1)) return i * o.pow(a, i) / (i - 1) }, median: function(a, i) { return a * (i * o.SQRT2) }, mode: function(a) { return a }, variance: function(s, a) { if (!(a <= 2)) return s * s * a / (o.pow(a - 1, 2) * (a - 2)) } }), n.extend(n.studentt, { pdf: function(a, i) { return i = i > 1e100 ? 1e100 : i, 1 / (o.sqrt(i) * n.betafn(.5, i / 2)) * o.pow(1 + a * a / i, -((i + 1) / 2)) }, cdf: function(a, i) { var c = i / 2; return n.ibeta((a + o.sqrt(a * a + i)) / (2 * o.sqrt(a * a + i)), c, c) }, inv: function(s, a) { var i = n.ibetainv(2 * o.min(s, 1 - s), .5 * a, .5); return i = o.sqrt(a * (1 - i) / i), s > .5 ? i : -i }, mean: function(a) { return a > 1 ? 0 : void 0 }, median: function() { return 0 }, mode: function() { return 0 }, sample: function(a) { return n.randn() * o.sqrt(a / (2 * n.randg(a / 2))) }, variance: function(a) { return a > 2 ? a / (a - 2) : a > 1 ? 1 / 0 : void 0 } }), n.extend(n.weibull, { pdf: function(a, i, c) { return a < 0 || i < 0 || c < 0 ? 0 : c / i * o.pow(a / i, c - 1) * o.exp(-o.pow(a / i, c)) }, cdf: function(a, i, c) { return a < 0 ? 0 : 1 - o.exp(-o.pow(a / i, c)) }, inv: function(s, a, i) { return a * o.pow(-o.log(1 - s), 1 / i) }, mean: function(s, a) { return s * n.gammafn(1 + 1 / a) }, median: function(a, i) { return a * o.pow(o.log(2), 1 / i) }, mode: function(a, i) { return i <= 1 ? 0 : a * o.pow((i - 1) / i, 1 / i) }, sample: function(a, i) { return a * o.pow(-o.log(n._random_fn()), 1 / i) }, variance: function(a, i) { return a * a * n.gammafn(1 + 2 / i) - o.pow(n.weibull.mean(a, i), 2) } }), n.extend(n.uniform, { pdf: function(a, i, c) { return a < i || a > c ? 0 : 1 / (c - i) }, cdf: function(a, i, c) { return a < i ? 0 : a < c ? (a - i) / (c - i) : 1 }, inv: function(s, a, i) { return a + s * (i - a) }, mean: function(a, i) { return .5 * (a + i) }, median: function(a, i) { return n.mean(a, i) }, mode: function() { throw new Error("mode is not yet implemented") }, sample: function(a, i) { return a / 2 + i / 2 + (i / 2 - a / 2) * (2 * n._random_fn() - 1) }, variance: function(a, i) { return o.pow(i - a, 2) / 12 } });

        function l(s, a, i, c) { for (var u = 0, d = 1, g = 1, y = 1, x = 0, b = 0, m; o.abs((g - b) / g) > c;) b = g, m = -(a + x) * (a + i + x) * s / (a + 2 * x) / (a + 2 * x + 1), u = g + m * u, d = y + m * d, x = x + 1, m = x * (i - x) * s / (a + 2 * x - 1) / (a + 2 * x), g = u + m * g, y = d + m * y, u = u / y, d = d / y, g = g / y, y = 1; return g / a } n.extend(n.binomial, { pdf: function(a, i, c) { return c === 0 || c === 1 ? i * c === a ? 1 : 0 : n.combination(i, a) * o.pow(c, a) * o.pow(1 - c, i - a) }, cdf: function(a, i, c) { var u, d = 1e-10; if (a < 0) return 0; if (a >= i) return 1; if (c < 0 || c > 1 || i <= 0) return NaN;
            a = o.floor(a); var g = c,
              y = a + 1,
              x = i - a,
              b = y + x,
              m = o.exp(n.gammaln(b) - n.gammaln(x) - n.gammaln(y) + y * o.log(g) + x * o.log(1 - g)); return g < (y + 1) / (b + 2) ? u = m * l(g, y, x, d) : u = 1 - m * l(1 - g, x, y, d), o.round((1 - u) * (1 / d)) / (1 / d) } }), n.extend(n.negbin, { pdf: function(a, i, c) { return a !== a >>> 0 ? !1 : a < 0 ? 0 : n.combination(a + i - 1, i - 1) * o.pow(1 - c, a) * o.pow(c, i) }, cdf: function(a, i, c) { var u = 0,
              d = 0; if (a < 0) return 0; for (; d <= a; d++) u += n.negbin.pdf(d, i, c); return u } }), n.extend(n.hypgeom, { pdf: function(a, i, c, u) { if (a !== a | 0) return !1; if (a < 0 || a < c - (i - u)) return 0; if (a > u || a > c) return 0; if (c * 2 > i) return u * 2 > i ? n.hypgeom.pdf(i - c - u + a, i, i - c, i - u) : n.hypgeom.pdf(u - a, i, i - c, u); if (u * 2 > i) return n.hypgeom.pdf(c - a, i, c, i - u); if (c < u) return n.hypgeom.pdf(a, i, u, c); for (var d = 1, g = 0, y = 0; y < a; y++) { for (; d > 1 && g < u;) d *= 1 - c / (i - g), g++;
              d *= (u - y) * (c - y) / ((y + 1) * (i - c - u + y + 1)) } for (; g < u; g++) d *= 1 - c / (i - g); return o.min(1, o.max(0, d)) }, cdf: function(a, i, c, u) { if (a < 0 || a < c - (i - u)) return 0; if (a >= u || a >= c) return 1; if (c * 2 > i) return u * 2 > i ? n.hypgeom.cdf(i - c - u + a, i, i - c, i - u) : 1 - n.hypgeom.cdf(u - a - 1, i, i - c, u); if (u * 2 > i) return 1 - n.hypgeom.cdf(c - a - 1, i, c, i - u); if (c < u) return n.hypgeom.cdf(a, i, u, c); for (var d = 1, g = 1, y = 0, x = 0; x < a; x++) { for (; d > 1 && y < u;) { var b = 1 - c / (i - y);
                g *= b, d *= b, y++ } g *= (u - x) * (c - x) / ((x + 1) * (i - c - u + x + 1)), d += g } for (; y < u; y++) d *= 1 - c / (i - y); return o.min(1, o.max(0, d)) } }), n.extend(n.poisson, { pdf: function(a, i) { return i < 0 || a % 1 !== 0 || a < 0 ? 0 : o.pow(i, a) * o.exp(-i) / n.factorial(a) }, cdf: function(a, i) { var c = [],
              u = 0; if (a < 0) return 0; for (; u <= a; u++) c.push(n.poisson.pdf(u, i)); return n.sum(c) }, mean: function(s) { return s }, variance: function(s) { return s }, sampleSmall: function(a) { var i = 1,
              c = 0,
              u = o.exp(-a);
            do c++, i *= n._random_fn(); while (i > u); return c - 1 }, sampleLarge: function(a) { var i = a,
              c, u, d, g, y, x, b, m, C, w; for (g = o.sqrt(i), y = o.log(i), b = .931 + 2.53 * g, x = -.059 + .02483 * b, m = 1.1239 + 1.1328 / (b - 3.4), C = .9277 - 3.6224 / (b - 2);;) { if (u = o.random() - .5, d = o.random(), w = .5 - o.abs(u), c = o.floor((2 * x / w + b) * u + i + .43), w >= .07 && d <= C) return c; if (!(c < 0 || w < .013 && d > w) && o.log(d) + o.log(m) - o.log(x / (w * w) + b) <= -i + c * y - n.loggam(c + 1)) return c } }, sample: function(a) { return a < 10 ? this.sampleSmall(a) : this.sampleLarge(a) } }), n.extend(n.triangular, { pdf: function(a, i, c, u) { return c <= i || u < i || u > c ? NaN : a < i || a > c ? 0 : a < u ? 2 * (a - i) / ((c - i) * (u - i)) : a === u ? 2 / (c - i) : 2 * (c - a) / ((c - i) * (c - u)) }, cdf: function(a, i, c, u) { return c <= i || u < i || u > c ? NaN : a <= i ? 0 : a >= c ? 1 : a <= u ? o.pow(a - i, 2) / ((c - i) * (u - i)) : 1 - o.pow(c - a, 2) / ((c - i) * (c - u)) }, inv: function(a, i, c, u) { return c <= i || u < i || u > c ? NaN : a <= (u - i) / (c - i) ? i + (c - i) * o.sqrt(a * ((u - i) / (c - i))) : i + (c - i) * (1 - o.sqrt((1 - a) * (1 - (u - i) / (c - i)))) }, mean: function(a, i, c) { return (a + i + c) / 3 }, median: function(a, i, c) { if (c <= (a + i) / 2) return i - o.sqrt((i - a) * (i - c)) / o.sqrt(2); if (c > (a + i) / 2) return a + o.sqrt((i - a) * (c - a)) / o.sqrt(2) }, mode: function(a, i, c) { return c }, sample: function(a, i, c) { var u = n._random_fn(); return u < (c - a) / (i - a) ? a + o.sqrt(u * (i - a) * (c - a)) : i - o.sqrt((1 - u) * (i - a) * (i - c)) }, variance: function(a, i, c) { return (a * a + i * i + c * c - a * i - a * c - i * c) / 18 } }), n.extend(n.arcsine, { pdf: function(a, i, c) { return c <= i ? NaN : a <= i || a >= c ? 0 : 2 / o.PI * o.pow(o.pow(c - i, 2) - o.pow(2 * a - i - c, 2), -.5) }, cdf: function(a, i, c) { return a < i ? 0 : a < c ? 2 / o.PI * o.asin(o.sqrt((a - i) / (c - i))) : 1 }, inv: function(s, a, i) { return a + (.5 - .5 * o.cos(o.PI * s)) * (i - a) }, mean: function(a, i) { return i <= a ? NaN : (a + i) / 2 }, median: function(a, i) { return i <= a ? NaN : (a + i) / 2 }, mode: function() { throw new Error("mode is not yet implemented") }, sample: function(a, i) { return (a + i) / 2 + (i - a) / 2 * o.sin(2 * o.PI * n.uniform.sample(0, 1)) }, variance: function(a, i) { return i <= a ? NaN : o.pow(i - a, 2) / 8 } });

        function p(s) { return s / o.abs(s) } n.extend(n.laplace, { pdf: function(a, i, c) { return c <= 0 ? 0 : o.exp(-o.abs(a - i) / c) / (2 * c) }, cdf: function(a, i, c) { return c <= 0 ? 0 : a < i ? .5 * o.exp((a - i) / c) : 1 - .5 * o.exp(-(a - i) / c) }, mean: function(s) { return s }, median: function(s) { return s }, mode: function(s) { return s }, variance: function(s, a) { return 2 * a * a }, sample: function(a, i) { var c = n._random_fn() - .5; return a - i * p(c) * o.log(1 - 2 * o.abs(c)) } });

        function f(s, a, i) { var c = 12,
            u = 6,
            d = -30,
            g = -50,
            y = 60,
            x = 8,
            b = 3,
            m = 2,
            C = 3,
            w = [.9815606342467192, .9041172563704749, .7699026741943047, .5873179542866175, .3678314989981802, .1252334085114689],
            v = [.04717533638651183, .10693932599531843, .16007832854334622, .20316742672306592, .2334925365383548, .24914704581340277],
            T = s * .5; if (T >= x) return 1; var I = 2 * n.normal.cdf(T, 0, 1, 1, 0) - 1;
          I >= o.exp(g / i) ? I = o.pow(I, i) : I = 0; var D;
          s > b ? D = m : D = C; for (var F = T, M = (x - T) / D, $ = F + M, G = 0, ae = i - 1, De = 1; De <= D; De++) { for (var se = 0, X = .5 * ($ + F), Ne = .5 * ($ - F), de = 1; de <= c; de++) { var he, ge;
              u < de ? (he = c - de + 1, ge = w[he - 1]) : (he = de, ge = -w[he - 1]); var Ee = Ne * ge,
                _ = X + Ee,
                qe = _ * _; if (qe > y) break; var at = 2 * n.normal.cdf(_, 0, 1, 1, 0),
                Jt = 2 * n.normal.cdf(_, s, 1, 1, 0),
                Ve = at * .5 - Jt * .5;
              Ve >= o.exp(d / ae) && (Ve = v[he - 1] * o.exp(-(.5 * qe)) * o.pow(Ve, ae), se += Ve) } se *= 2 * Ne * i / o.sqrt(2 * o.PI), G += se, F = $, $ += M } return I += G, I <= o.exp(d / a) ? 0 : (I = o.pow(I, a), I >= 1 ? 1 : I) }

        function h(s, a, i) { var c = .322232421088,
            u = .099348462606,
            d = -1,
            g = .588581570495,
            y = -.342242088547,
            x = .531103462366,
            b = -.204231210125,
            m = .10353775285,
            C = -453642210148e-16,
            w = .0038560700634,
            v = .8832,
            T = .2368,
            I = 1.208,
            D = 1.4142,
            F = 120,
            M = .5 - .5 * s,
            $ = o.sqrt(o.log(1 / (M * M))),
            G = $ + (((($ * C + b) * $ + y) * $ + d) * $ + c) / (((($ * w + m) * $ + x) * $ + g) * $ + u);
          i < F && (G += (G * G * G + G) / i / 4); var ae = v - T * G; return i < F && (ae += -1.214 / i + I * G / i), G * (ae * o.log(a - 1) + D) } n.extend(n.tukey, { cdf: function(a, i, c) { var u = 1,
              d = i,
              g = 16,
              y = 8,
              x = -30,
              b = 1e-14,
              m = 100,
              C = 800,
              w = 5e3,
              v = 25e3,
              T = 1,
              I = .5,
              D = .25,
              F = .125,
              M = [.9894009349916499, .9445750230732326, .8656312023878318, .755404408355003, .6178762444026438, .45801677765722737, .2816035507792589, .09501250983763744],
              $ = [.027152459411754096, .062253523938647894, .09515851168249279, .12462897125553388, .14959598881657674, .16915651939500254, .18260341504492358, .1894506104550685]; if (a <= 0) return 0; if (c < 2 || u < 1 || d < 2) return NaN; if (!Number.isFinite(a)) return 1; if (c > v) return f(a, u, d); var G = c * .5,
              ae = G * o.log(c) - c * o.log(2) - n.gammaln(G),
              De = G - 1,
              se = c * .25,
              X;
            c <= m ? X = T : c <= C ? X = I : c <= w ? X = D : X = F, ae += o.log(X); for (var Ne = 0, de = 1; de <= 50; de++) { for (var he = 0, ge = (2 * de - 1) * X, Ee = 1; Ee <= g; Ee++) { var _, qe;
                y < Ee ? (_ = Ee - y - 1, qe = ae + De * o.log(ge + M[_] * X) - (M[_] * X + ge) * se) : (_ = Ee - 1, qe = ae + De * o.log(ge - M[_] * X) + (M[_] * X - ge) * se); var at; if (qe >= x) { y < Ee ? at = a * o.sqrt((M[_] * X + ge) * .5) : at = a * o.sqrt((-(M[_] * X) + ge) * .5); var Jt = f(at, u, d),
                    Ve = Jt * $[_] * o.exp(qe);
                  he += Ve } } if (de * X >= 1 && he <= b) break;
              Ne += he } if (he > b) throw new Error("tukey.cdf failed to converge"); return Ne > 1 && (Ne = 1), Ne }, inv: function(s, a, i) { var c = 1,
              u = a,
              d = 1e-4,
              g = 50; if (i < 2 || c < 1 || u < 2) return NaN; if (s < 0 || s > 1) return NaN; if (s === 0) return 0; if (s === 1) return 1 / 0; var y = h(s, u, i),
              x = n.tukey.cdf(y, a, i) - s,
              b;
            x > 0 ? b = o.max(0, y - 1) : b = y + 1; for (var m = n.tukey.cdf(b, a, i) - s, C, w = 1; w < g; w++) { C = b - m * (b - y) / (m - x), x = m, y = b, C < 0 && (C = 0, m = -s), m = n.tukey.cdf(C, a, i) - s, b = C; var v = o.abs(b - y); if (v < d) return C } throw new Error("tukey.inv failed to converge") } }) })(r, Math), (function(n, o) { var l = Array.prototype.push,
          p = n.utils.isArray;

        function f(h) { return p(h) || h instanceof n } n.extend({ add: function(s, a) { return f(a) ? (f(a[0]) || (a = [a]), n.map(s, function(i, c, u) { return i + a[c][u] })) : n.map(s, function(i) { return i + a }) }, subtract: function(s, a) { return f(a) ? (f(a[0]) || (a = [a]), n.map(s, function(i, c, u) { return i - a[c][u] || 0 })) : n.map(s, function(i) { return i - a }) }, divide: function(s, a) { return f(a) ? (f(a[0]) || (a = [a]), n.multiply(s, n.inv(a))) : n.map(s, function(i) { return i / a }) }, multiply: function(s, a) { var i, c, u, d, g, y, x, b; if (s.length === void 0 && a.length === void 0) return s * a; if (g = s.length, y = s[0].length, x = n.zeros(g, u = f(a) ? a[0].length : y), b = 0, f(a)) { for (; b < u; b++)
                for (i = 0; i < g; i++) { for (d = 0, c = 0; c < y; c++) d += s[i][c] * a[c][b];
                  x[i][b] = d }
              return g === 1 && b === 1 ? x[0][0] : x } return n.map(s, function(m) { return m * a }) }, outer: function(s, a) { return n.multiply(s.map(function(i) { return [i] }), [a]) }, dot: function(s, a) { f(s[0]) || (s = [s]), f(a[0]) || (a = [a]); for (var i = s[0].length === 1 && s.length !== 1 ? n.transpose(s) : s, c = a[0].length === 1 && a.length !== 1 ? n.transpose(a) : a, u = [], d = 0, g = i.length, y = i[0].length, x, b; d < g; d++) { for (u[d] = [], x = 0, b = 0; b < y; b++) x += i[d][b] * c[d][b];
              u[d] = x } return u.length === 1 ? u[0] : u }, pow: function(s, a) { return n.map(s, function(i) { return o.pow(i, a) }) }, exp: function(s) { return n.map(s, function(a) { return o.exp(a) }) }, log: function(s) { return n.map(s, function(a) { return o.log(a) }) }, abs: function(s) { return n.map(s, function(a) { return o.abs(a) }) }, norm: function(s, a) { var i = 0,
              c = 0; for (isNaN(a) && (a = 2), f(s[0]) && (s = s[0]); c < s.length; c++) i += o.pow(o.abs(s[c]), a); return o.pow(i, 1 / a) }, angle: function(s, a) { return o.acos(n.dot(s, a) / (n.norm(s) * n.norm(a))) }, aug: function(s, a) { var i = [],
              c; for (c = 0; c < s.length; c++) i.push(s[c].slice()); for (c = 0; c < i.length; c++) l.apply(i[c], a[c]); return i }, inv: function(s) { for (var a = s.length, i = s[0].length, c = n.identity(a, i), u = n.gauss_jordan(s, c), d = [], g = 0, y; g < a; g++)
              for (d[g] = [], y = i; y < u[0].length; y++) d[g][y - i] = u[g][y]; return d }, det: function h(s) { if (s.length === 2) return s[0][0] * s[1][1] - s[0][1] * s[1][0]; for (var a = 0, i = 0; i < s.length; i++) { for (var c = [], u = 1; u < s.length; u++) { c[u - 1] = []; for (var d = 0; d < s.length; d++) d < i ? c[u - 1][d] = s[u][d] : d > i && (c[u - 1][d - 1] = s[u][d]) } var g = i % 2 ? -1 : 1;
              a += h(c) * s[0][i] * g } return a }, gauss_elimination: function(s, a) { var i = 0,
              c = 0,
              u = s.length,
              d = s[0].length,
              g = 1,
              y = 0,
              x = [],
              b, m, C, w; for (s = n.aug(s, a), b = s[0].length, i = 0; i < u; i++) { for (m = s[i][i], c = i, w = i + 1; w < d; w++) m < o.abs(s[w][i]) && (m = s[w][i], c = w); if (c != i)
                for (w = 0; w < b; w++) C = s[i][w], s[i][w] = s[c][w], s[c][w] = C; for (c = i + 1; c < u; c++)
                for (g = s[c][i] / s[i][i], w = i; w < b; w++) s[c][w] = s[c][w] - g * s[i][w] } for (i = u - 1; i >= 0; i--) { for (y = 0, c = i + 1; c <= u - 1; c++) y = y + x[c] * s[i][c];
              x[i] = (s[i][b - 1] - y) / s[i][i] } return x }, gauss_jordan: function(s, a) { var i = n.aug(s, a),
              c = i.length,
              u = i[0].length,
              d = 0,
              g, y, x; for (y = 0; y < c; y++) { var b = y; for (x = y + 1; x < c; x++) o.abs(i[x][y]) > o.abs(i[b][y]) && (b = x); var m = i[y]; for (i[y] = i[b], i[b] = m, x = y + 1; x < c; x++)
                for (d = i[x][y] / i[y][y], g = y; g < u; g++) i[x][g] -= i[y][g] * d } for (y = c - 1; y >= 0; y--) { for (d = i[y][y], x = 0; x < y; x++)
                for (g = u - 1; g > y - 1; g--) i[x][g] -= i[y][g] * i[x][y] / d; for (i[y][y] /= d, g = c; g < u; g++) i[y][g] /= d } return i }, triaUpSolve: function(s, a) { var i = s[0].length,
              c = n.zeros(1, i)[0],
              u, d = !1; return a[0].length != null && (a = a.map(function(g) { return g[0] }), d = !0), n.arange(i - 1, -1, -1).forEach(function(g) { u = n.arange(g + 1, i).map(function(y) { return c[y] * s[g][y] }), c[g] = (a[g] - n.sum(u)) / s[g][g] }), d ? c.map(function(g) { return [g] }) : c }, triaLowSolve: function(s, a) { var i = s[0].length,
              c = n.zeros(1, i)[0],
              u, d = !1; return a[0].length != null && (a = a.map(function(g) { return g[0] }), d = !0), n.arange(i).forEach(function(g) { u = n.arange(g).map(function(y) { return s[g][y] * c[y] }), c[g] = (a[g] - n.sum(u)) / s[g][g] }), d ? c.map(function(g) { return [g] }) : c }, lu: function(s) { var a = s.length,
              i = n.identity(a),
              c = n.zeros(s.length, s[0].length),
              u; return n.arange(a).forEach(function(d) { c[0][d] = s[0][d] }), n.arange(1, a).forEach(function(d) { n.arange(d).forEach(function(g) { u = n.arange(g).map(function(y) { return i[d][y] * c[y][g] }), i[d][g] = (s[d][g] - n.sum(u)) / c[g][g] }), n.arange(d, a).forEach(function(g) { u = n.arange(d).map(function(y) { return i[d][y] * c[y][g] }), c[d][g] = s[u.length][g] - n.sum(u) }) }), [i, c] }, cholesky: function(s) { var a = s.length,
              i = n.zeros(s.length, s[0].length),
              c; return n.arange(a).forEach(function(u) { c = n.arange(u).map(function(d) { return o.pow(i[u][d], 2) }), i[u][u] = o.sqrt(s[u][u] - n.sum(c)), n.arange(u + 1, a).forEach(function(d) { c = n.arange(u).map(function(g) { return i[u][g] * i[d][g] }), i[d][u] = (s[u][d] - n.sum(c)) / i[u][u] }) }), i }, gauss_jacobi: function(s, a, i, c) { for (var u = 0, d = 0, g = s.length, y = [], x = [], b = [], m, C, w, v; u < g; u++)
              for (y[u] = [], x[u] = [], b[u] = [], d = 0; d < g; d++) u > d ? (y[u][d] = s[u][d], x[u][d] = b[u][d] = 0) : u < d ? (x[u][d] = s[u][d], y[u][d] = b[u][d] = 0) : (b[u][d] = s[u][d], y[u][d] = x[u][d] = 0); for (w = n.multiply(n.multiply(n.inv(b), n.add(y, x)), -1), C = n.multiply(n.inv(b), a), m = i, v = n.add(n.multiply(w, i), C), u = 2; o.abs(n.norm(n.subtract(v, m))) > c;) m = v, v = n.add(n.multiply(w, m), C), u++; return v }, gauss_seidel: function(s, a, i, c) { for (var u = 0, d = s.length, g = [], y = [], x = [], b, m, C, w, v; u < d; u++)
              for (g[u] = [], y[u] = [], x[u] = [], b = 0; b < d; b++) u > b ? (g[u][b] = s[u][b], y[u][b] = x[u][b] = 0) : u < b ? (y[u][b] = s[u][b], g[u][b] = x[u][b] = 0) : (x[u][b] = s[u][b], g[u][b] = y[u][b] = 0); for (w = n.multiply(n.multiply(n.inv(n.add(x, g)), y), -1), C = n.multiply(n.inv(n.add(x, g)), a), m = i, v = n.add(n.multiply(w, i), C), u = 2; o.abs(n.norm(n.subtract(v, m))) > c;) m = v, v = n.add(n.multiply(w, m), C), u = u + 1; return v }, SOR: function(s, a, i, c, u) { for (var d = 0, g = s.length, y = [], x = [], b = [], m, C, w, v, T; d < g; d++)
              for (y[d] = [], x[d] = [], b[d] = [], m = 0; m < g; m++) d > m ? (y[d][m] = s[d][m], x[d][m] = b[d][m] = 0) : d < m ? (x[d][m] = s[d][m], y[d][m] = b[d][m] = 0) : (b[d][m] = s[d][m], y[d][m] = x[d][m] = 0); for (v = n.multiply(n.inv(n.add(b, n.multiply(y, u))), n.subtract(n.multiply(b, 1 - u), n.multiply(x, u))), w = n.multiply(n.multiply(n.inv(n.add(b, n.multiply(y, u))), a), u), C = i, T = n.add(n.multiply(v, i), w), d = 2; o.abs(n.norm(n.subtract(T, C))) > c;) C = T, T = n.add(n.multiply(v, C), w), d++; return T }, householder: function(s) { for (var a = s.length, i = s[0].length, c = 0, u = [], d = [], g, y, x, b, m; c < a - 1; c++) { for (g = 0, b = c + 1; b < i; b++) g += s[b][c] * s[b][c]; for (m = s[c + 1][c] > 0 ? -1 : 1, g = m * o.sqrt(g), y = o.sqrt((g * g - s[c + 1][c] * g) / 2), u = n.zeros(a, 1), u[c + 1][0] = (s[c + 1][c] - g) / (2 * y), x = c + 2; x < a; x++) u[x][0] = s[x][c] / (2 * y);
              d = n.subtract(n.identity(a, i), n.multiply(n.multiply(u, n.transpose(u)), 2)), s = n.multiply(d, n.multiply(s, d)) } return s }, QR: (function() { var h = n.sum,
              s = n.arange;

            function a(i) { var c = i.length,
                u = i[0].length,
                d = n.zeros(u, u);
              i = n.copy(i); var g, y, x; for (y = 0; y < u; y++) { for (d[y][y] = o.sqrt(h(s(c).map(function(b) { return i[b][y] * i[b][y] }))), g = 0; g < c; g++) i[g][y] = i[g][y] / d[y][y]; for (x = y + 1; x < u; x++)
                  for (d[y][x] = h(s(c).map(function(b) { return i[b][y] * i[b][x] })), g = 0; g < c; g++) i[g][x] = i[g][x] - i[g][y] * d[y][x] } return [i, d] } return a })(), lstsq: (function() {
            function h(a) { a = n.copy(a); var i = a.length,
                c = n.identity(i); return n.arange(i - 1, -1, -1).forEach(function(u) { n.sliceAssign(c, { row: u }, n.divide(n.slice(c, { row: u }), a[u][u])), n.sliceAssign(a, { row: u }, n.divide(n.slice(a, { row: u }), a[u][u])), n.arange(u).forEach(function(d) { var g = n.multiply(a[d][u], -1),
                    y = n.slice(a, { row: d }),
                    x = n.multiply(n.slice(a, { row: u }), g);
                  n.sliceAssign(a, { row: d }, n.add(y, x)); var b = n.slice(c, { row: d }),
                    m = n.multiply(n.slice(c, { row: u }), g);
                  n.sliceAssign(c, { row: d }, n.add(b, m)) }) }), c }

            function s(a, i) { var c = !1;
              i[0].length === void 0 && (i = i.map(function(v) { return [v] }), c = !0); var u = n.QR(a),
                d = u[0],
                g = u[1],
                y = a[0].length,
                x = n.slice(d, { col: { end: y } }),
                b = n.slice(g, { row: { end: y } }),
                m = h(b),
                C = n.transpose(x);
              C[0].length === void 0 && (C = [C]); var w = n.multiply(n.multiply(m, C), i); return w.length === void 0 && (w = [
                [w]
              ]), c ? w.map(function(v) { return v[0] }) : w } return s })(), jacobi: function(s) { for (var a = 1, i = s.length, c = n.identity(i, i), u = [], d, g, y, x, b, m, C, w; a === 1;) { for (m = s[0][1], x = 0, b = 1, g = 0; g < i; g++)
                for (y = 0; y < i; y++) g != y && m < o.abs(s[g][y]) && (m = o.abs(s[g][y]), x = g, b = y); for (s[x][x] === s[b][b] ? C = s[x][b] > 0 ? o.PI / 4 : -o.PI / 4 : C = o.atan(2 * s[x][b] / (s[x][x] - s[b][b])) / 2, w = n.identity(i, i), w[x][x] = o.cos(C), w[x][b] = -o.sin(C), w[b][x] = o.sin(C), w[b][b] = o.cos(C), c = n.multiply(c, w), d = n.multiply(n.multiply(n.inv(w), s), w), s = d, a = 0, g = 1; g < i; g++)
                for (y = 1; y < i; y++) g != y && o.abs(s[g][y]) > .001 && (a = 1) } for (g = 0; g < i; g++) u.push(s[g][g]); return [c, u] }, rungekutta: function(s, a, i, c, u, d) { var g, y, x, b, m; if (d === 2)
              for (; c <= i;) g = a * s(c, u), y = a * s(c + a, u + g), x = u + (g + y) / 2, u = x, c = c + a; if (d === 4)
              for (; c <= i;) g = a * s(c, u), y = a * s(c + a / 2, u + g / 2), b = a * s(c + a / 2, u + y / 2), m = a * s(c + a, u + b), x = u + (g + 2 * y + 2 * b + m) / 6, u = x, c = c + a; return u }, romberg: function(s, a, i, c) { for (var u = 0, d = (i - a) / 2, g = [], y = [], x = [], b, m, C, w, v; u < c / 2;) { for (v = s(a), C = a, w = 0; C <= i; C = C + d, w++) g[w] = C; for (b = g.length, C = 1; C < b - 1; C++) v += (C % 2 !== 0 ? 4 : 2) * s(g[C]);
              v = d / 3 * (v + s(i)), x[u] = v, d /= 2, u++ } for (m = x.length, b = 1; m !== 1;) { for (C = 0; C < m - 1; C++) y[C] = (o.pow(4, b) * x[C + 1] - x[C]) / (o.pow(4, b) - 1);
              m = y.length, x = y, y = [], b++ } return x }, richardson: function(s, a, i, c) {
            function u(T, I) { for (var D = 0, F = T.length, M; D < F; D++) T[D] === I && (M = D); return M } for (var d = o.abs(i - s[u(s, i) + 1]), g = 0, y = [], x = [], b, m, C, w, v; c >= d;) b = u(s, i + c), m = u(s, i), y[g] = (a[b] - 2 * a[m] + a[2 * m - b]) / (c * c), c /= 2, g++; for (w = y.length, C = 1; w != 1;) { for (v = 0; v < w - 1; v++) x[v] = (o.pow(4, C) * y[v + 1] - y[v]) / (o.pow(4, C) - 1);
              w = x.length, y = x, x = [], C++ } return y }, simpson: function(s, a, i, c) { for (var u = (i - a) / c, d = s(a), g = [], y = a, x = 0, b = 1, m; y <= i; y = y + u, x++) g[x] = y; for (m = g.length; b < m - 1; b++) d += (b % 2 !== 0 ? 4 : 2) * s(g[b]); return u / 3 * (d + s(i)) }, hermite: function(s, a, i, c) { for (var u = s.length, d = 0, g = 0, y = [], x = [], b = [], m = [], C; g < u; g++) { for (y[g] = 1, C = 0; C < u; C++) g != C && (y[g] *= (c - s[C]) / (s[g] - s[C])); for (x[g] = 0, C = 0; C < u; C++) g != C && (x[g] += 1 / (s[g] - s[C]));
              b[g] = (1 - 2 * (c - s[g]) * x[g]) * (y[g] * y[g]), m[g] = (c - s[g]) * (y[g] * y[g]), d += b[g] * a[g] + m[g] * i[g] } return d }, lagrange: function(s, a, i) { for (var c = 0, u = 0, d, g, y = s.length; u < y; u++) { for (g = a[u], d = 0; d < y; d++) u != d && (g *= (i - s[d]) / (s[u] - s[d]));
              c += g } return c }, cubic_spline: function(s, a, i) { for (var c = s.length, u = 0, d, g = [], y = [], x = [], b = [], m = [], C = [], w = []; u < c - 1; u++) m[u] = s[u + 1] - s[u]; for (x[0] = 0, u = 1; u < c - 1; u++) x[u] = 3 / m[u] * (a[u + 1] - a[u]) - 3 / m[u - 1] * (a[u] - a[u - 1]); for (u = 1; u < c - 1; u++) g[u] = [], y[u] = [], g[u][u - 1] = m[u - 1], g[u][u] = 2 * (m[u - 1] + m[u]), g[u][u + 1] = m[u], y[u][0] = x[u]; for (b = n.multiply(n.inv(g), y), d = 0; d < c - 1; d++) C[d] = (a[d + 1] - a[d]) / m[d] - m[d] * (b[d + 1][0] + 2 * b[d][0]) / 3, w[d] = (b[d + 1][0] - b[d][0]) / (3 * m[d]); for (d = 0; d < c && !(s[d] > i); d++); return d -= 1, a[d] + (i - s[d]) * C[d] + n.sq(i - s[d]) * b[d] + (i - s[d]) * n.sq(i - s[d]) * w[d] }, gauss_quadrature: function() { throw new Error("gauss_quadrature not yet implemented") }, PCA: function(s) { var a = s.length,
              i = s[0].length,
              c = 0,
              u, d, g = [],
              y = [],
              x = [],
              b = [],
              m = [],
              C = [],
              w = [],
              v = [],
              T = [],
              I = []; for (c = 0; c < a; c++) g[c] = n.sum(s[c]) / i; for (c = 0; c < i; c++)
              for (w[c] = [], u = 0; u < a; u++) w[c][u] = s[u][c] - g[u]; for (w = n.transpose(w), c = 0; c < a; c++)
              for (v[c] = [], u = 0; u < a; u++) v[c][u] = n.dot([w[c]], [w[u]]) / (i - 1); for (x = n.jacobi(v), T = x[0], y = x[1], I = n.transpose(T), c = 0; c < y.length; c++)
              for (u = c; u < y.length; u++) y[c] < y[u] && (d = y[c], y[c] = y[u], y[u] = d, b = I[c], I[c] = I[u], I[u] = b); for (C = n.transpose(w), c = 0; c < a; c++)
              for (m[c] = [], u = 0; u < C.length; u++) m[c][u] = n.dot([I[c]], [C[u]]); return [s, y, I, m] } }), (function(h) { for (var s = 0; s < h.length; s++)(function(a) { n.fn[a] = function(i, c) { var u = this; return c ? (setTimeout(function() { c.call(u, n.fn[a].call(u, i)) }, 15), this) : typeof n[a](this, i) == "number" ? n[a](this, i) : n(n[a](this, i)) } })(h[s]) })("add divide multiply subtract dot pow exp log abs norm angle".split(" ")) })(r, Math), (function(n, o) { var l = [].slice,
          p = n.utils.isNumber,
          f = n.utils.isArray;
        n.extend({ zscore: function() { var a = l.call(arguments); return p(a[1]) ? (a[0] - a[1]) / a[2] : (a[0] - n.mean(a[1])) / n.stdev(a[1], a[2]) }, ztest: function() { var a = l.call(arguments),
              i; return f(a[1]) ? (i = n.zscore(a[0], a[1], a[3]), a[2] === 1 ? n.normal.cdf(-o.abs(i), 0, 1) : n.normal.cdf(-o.abs(i), 0, 1) * 2) : a.length > 2 ? (i = n.zscore(a[0], a[1], a[2]), a[3] === 1 ? n.normal.cdf(-o.abs(i), 0, 1) : n.normal.cdf(-o.abs(i), 0, 1) * 2) : (i = a[0], a[1] === 1 ? n.normal.cdf(-o.abs(i), 0, 1) : n.normal.cdf(-o.abs(i), 0, 1) * 2) } }), n.extend(n.fn, { zscore: function(a, i) { return (a - this.mean()) / this.stdev(i) }, ztest: function(a, i, c) { var u = o.abs(this.zscore(a, c)); return i === 1 ? n.normal.cdf(-u, 0, 1) : n.normal.cdf(-u, 0, 1) * 2 } }), n.extend({ tscore: function() { var a = l.call(arguments); return a.length === 4 ? (a[0] - a[1]) / (a[2] / o.sqrt(a[3])) : (a[0] - n.mean(a[1])) / (n.stdev(a[1], !0) / o.sqrt(a[1].length)) }, ttest: function() { var a = l.call(arguments),
              i; return a.length === 5 ? (i = o.abs(n.tscore(a[0], a[1], a[2], a[3])), a[4] === 1 ? n.studentt.cdf(-i, a[3] - 1) : n.studentt.cdf(-i, a[3] - 1) * 2) : p(a[1]) ? (i = o.abs(a[0]), a[2] == 1 ? n.studentt.cdf(-i, a[1] - 1) : n.studentt.cdf(-i, a[1] - 1) * 2) : (i = o.abs(n.tscore(a[0], a[1])), a[2] == 1 ? n.studentt.cdf(-i, a[1].length - 1) : n.studentt.cdf(-i, a[1].length - 1) * 2) } }), n.extend(n.fn, { tscore: function(a) { return (a - this.mean()) / (this.stdev(!0) / o.sqrt(this.cols())) }, ttest: function(a, i) { return i === 1 ? 1 - n.studentt.cdf(o.abs(this.tscore(a)), this.cols() - 1) : n.studentt.cdf(-o.abs(this.tscore(a)), this.cols() - 1) * 2 } }), n.extend({ anovafscore: function() { var a = l.call(arguments),
              i, c, u, d, g, y, x, b; if (a.length === 1) { for (g = new Array(a[0].length), x = 0; x < a[0].length; x++) g[x] = a[0][x];
              a = g } for (c = new Array, x = 0; x < a.length; x++) c = c.concat(a[x]); for (u = n.mean(c), i = 0, x = 0; x < a.length; x++) i = i + a[x].length * o.pow(n.mean(a[x]) - u, 2); for (i /= a.length - 1, y = 0, x = 0; x < a.length; x++)
              for (d = n.mean(a[x]), b = 0; b < a[x].length; b++) y += o.pow(a[x][b] - d, 2); return y /= c.length - a.length, i / y }, anovaftest: function() { var a = l.call(arguments),
              i, c, u, d; if (p(a[0])) return 1 - n.centralF.cdf(a[0], a[1], a[2]); var g = n.anovafscore(a); for (i = a.length - 1, u = 0, d = 0; d < a.length; d++) u = u + a[d].length; return c = u - i - 1, 1 - n.centralF.cdf(g, i, c) }, ftest: function(a, i, c) { return 1 - n.centralF.cdf(a, i, c) } }), n.extend(n.fn, { anovafscore: function() { return n.anovafscore(this.toArray()) }, anovaftes: function() { var a = 0,
              i; for (i = 0; i < this.length; i++) a = a + this[i].length; return n.ftest(this.anovafscore(), this.length - 1, a - this.length) } }), n.extend({ qscore: function() { var a = l.call(arguments),
              i, c, u, d, g; return p(a[0]) ? (i = a[0], c = a[1], u = a[2], d = a[3], g = a[4]) : (i = n.mean(a[0]), c = n.mean(a[1]), u = a[0].length, d = a[1].length, g = a[2]), o.abs(i - c) / (g * o.sqrt((1 / u + 1 / d) / 2)) }, qtest: function() { var a = l.call(arguments),
              i;
            a.length === 3 ? (i = a[0], a = a.slice(1)) : a.length === 7 ? (i = n.qscore(a[0], a[1], a[2], a[3], a[4]), a = a.slice(5)) : (i = n.qscore(a[0], a[1], a[2]), a = a.slice(3)); var c = a[0],
              u = a[1]; return 1 - n.tukey.cdf(i, u, c - u) }, tukeyhsd: function(a) { for (var i = n.pooledstdev(a), c = a.map(function(b) { return n.mean(b) }), u = a.reduce(function(b, m) { return b + m.length }, 0), d = [], g = 0; g < a.length; ++g)
              for (var y = g + 1; y < a.length; ++y) { var x = n.qtest(c[g], c[y], a[g].length, a[y].length, i, u, a.length);
                d.push([
                  [g, y], x
                ]) }
            return d } }), n.extend({ normalci: function() { var a = l.call(arguments),
              i = new Array(2),
              c; return a.length === 4 ? c = o.abs(n.normal.inv(a[1] / 2, 0, 1) * a[2] / o.sqrt(a[3])) : c = o.abs(n.normal.inv(a[1] / 2, 0, 1) * n.stdev(a[2]) / o.sqrt(a[2].length)), i[0] = a[0] - c, i[1] = a[0] + c, i }, tci: function() { var a = l.call(arguments),
              i = new Array(2),
              c; return a.length === 4 ? c = o.abs(n.studentt.inv(a[1] / 2, a[3] - 1) * a[2] / o.sqrt(a[3])) : c = o.abs(n.studentt.inv(a[1] / 2, a[2].length - 1) * n.stdev(a[2], !0) / o.sqrt(a[2].length)), i[0] = a[0] - c, i[1] = a[0] + c, i }, significant: function(a, i) { return a < i } }), n.extend(n.fn, { normalci: function(a, i) { return n.normalci(a, i, this.toArray()) }, tci: function(a, i) { return n.tci(a, i, this.toArray()) } });

        function h(s, a, i, c) { if (s > 1 || i > 1 || s <= 0 || i <= 0) throw new Error("Proportions should be greater than 0 and less than 1"); var u = (s * a + i * c) / (a + c),
            d = o.sqrt(u * (1 - u) * (1 / a + 1 / c)); return (s - i) / d } n.extend(n.fn, { oneSidedDifferenceOfProportions: function(a, i, c, u) { var d = h(a, i, c, u); return n.ztest(d, 1) }, twoSidedDifferenceOfProportions: function(a, i, c, u) { var d = h(a, i, c, u); return n.ztest(d, 2) } }) })(r, Math), r.models = (function() {
        function n(h) { var s = h[0].length,
            a = r.arange(s).map(function(i) { var c = r.arange(s).filter(function(u) { return u !== i }); return o(r.col(h, i).map(function(u) { return u[0] }), r.col(h, c)) }); return a }

        function o(h, s) { var a = h.length,
            i = s[0].length - 1,
            c = a - i - 1,
            u = r.lstsq(s, h),
            d = r.multiply(s, u.map(function(w) { return [w] })).map(function(w) { return w[0] }),
            g = r.subtract(h, d),
            y = r.mean(h),
            x = r.sum(d.map(function(w) { return Math.pow(w - y, 2) })),
            b = r.sum(h.map(function(w, v) { return Math.pow(w - d[v], 2) })),
            m = x + b,
            C = x / m; return { exog: s, endog: h, nobs: a, df_model: i, df_resid: c, coef: u, predict: d, resid: g, ybar: y, SST: m, SSE: x, SSR: b, R2: C } }

        function l(h) { var s = n(h.exog),
            a = Math.sqrt(h.SSR / h.df_resid),
            i = s.map(function(y) { var x = y.SST,
                b = y.R2; return a / Math.sqrt(x * (1 - b)) }),
            c = h.coef.map(function(y, x) { return (y - 0) / i[x] }),
            u = c.map(function(y) { var x = r.studentt.cdf(y, h.df_resid); return (x > .5 ? 1 - x : x) * 2 }),
            d = r.studentt.inv(.975, h.df_resid),
            g = h.coef.map(function(y, x) { var b = d * i[x]; return [y - b, y + b] }); return { se: i, t: c, p: u, sigmaHat: a, interval95: g } }

        function p(h) { var s = h.R2 / h.df_model / ((1 - h.R2) / h.df_resid),
            a = function(c, u, d) { return r.beta.cdf(c / (d / u + c), u / 2, d / 2) },
            i = 1 - a(s, h.df_model, h.df_resid); return { F_statistic: s, pvalue: i } }

        function f(h, s) { var a = o(h, s),
            i = l(a),
            c = p(a),
            u = 1 - (1 - a.R2) * ((a.nobs - 1) / a.df_resid); return a.t = i, a.f = c, a.adjust_R2 = u, a } return { ols: f } })(), r.extend({ buildxmatrix: function() { for (var o = new Array(arguments.length), l = 0; l < arguments.length; l++) { var p = [1];
            o[l] = p.concat(arguments[l]) } return r(o) }, builddxmatrix: function() { for (var o = new Array(arguments[0].length), l = 0; l < arguments[0].length; l++) { var p = [1];
            o[l] = p.concat(arguments[0][l]) } return r(o) }, buildjxmatrix: function(o) { for (var l = new Array(o.length), p = 0; p < o.length; p++) l[p] = o[p]; return r.builddxmatrix(l) }, buildymatrix: function(o) { return r(o).transpose() }, buildjymatrix: function(o) { return o.transpose() }, matrixmult: function(o, l) { var p, f, h, s, a; if (o.cols() == l.rows()) { if (l.rows() > 1) { for (s = [], p = 0; p < o.rows(); p++)
                for (s[p] = [], f = 0; f < l.cols(); f++) { for (a = 0, h = 0; h < o.cols(); h++) a += o.toArray()[p][h] * l.toArray()[h][f];
                  s[p][f] = a }
              return r(s) } for (s = [], p = 0; p < o.rows(); p++)
              for (s[p] = [], f = 0; f < l.cols(); f++) { for (a = 0, h = 0; h < o.cols(); h++) a += o.toArray()[p][h] * l.toArray()[f];
                s[p][f] = a }
            return r(s) } }, regress: function(o, l) { var p = r.xtranspxinv(o),
            f = o.transpose(),
            h = r.matrixmult(r(p), f); return r.matrixmult(h, l) }, regresst: function(o, l, p) { var f = r.regress(o, l),
            h = {};
          h.anova = {}; var s = r.jMatYBar(o, f);
          h.yBar = s; var a = l.mean();
          h.anova.residuals = r.residuals(l, s), h.anova.ssr = r.ssr(s, a), h.anova.msr = h.anova.ssr / (o[0].length - 1), h.anova.sse = r.sse(l, s), h.anova.mse = h.anova.sse / (l.length - (o[0].length - 1) - 1), h.anova.sst = r.sst(l, a), h.anova.mst = h.anova.sst / (l.length - 1), h.anova.r2 = 1 - h.anova.sse / h.anova.sst, h.anova.r2 < 0 && (h.anova.r2 = 0), h.anova.fratio = h.anova.msr / h.anova.mse, h.anova.pvalue = r.anovaftest(h.anova.fratio, o[0].length - 1, l.length - (o[0].length - 1) - 1), h.anova.rmse = Math.sqrt(h.anova.mse), h.anova.r2adj = 1 - h.anova.mse / h.anova.mst, h.anova.r2adj < 0 && (h.anova.r2adj = 0), h.stats = new Array(o[0].length); for (var i = r.xtranspxinv(o), c, u, d, g = 0; g < f.length; g++) c = Math.sqrt(h.anova.mse * Math.abs(i[g][g])), u = Math.abs(f[g] / c), d = r.ttest(u, l.length - o[0].length - 1, p), h.stats[g] = [f[g], c, u, d]; return h.regress = f, h }, xtranspx: function(o) { return r.matrixmult(o.transpose(), o) }, xtranspxinv: function(o) { var l = r.matrixmult(o.transpose(), o),
            p = r.inv(l); return p }, jMatYBar: function(o, l) { var p = r.matrixmult(o, l); return new r(p) }, residuals: function(o, l) { return r.matrixsubtract(o, l) }, ssr: function(o, l) { for (var p = 0, f = 0; f < o.length; f++) p += Math.pow(o[f] - l, 2); return p }, sse: function(o, l) { for (var p = 0, f = 0; f < o.length; f++) p += Math.pow(o[f] - l[f], 2); return p }, sst: function(o, l) { for (var p = 0, f = 0; f < o.length; f++) p += Math.pow(o[f] - l, 2); return p }, matrixsubtract: function(o, l) { for (var p = new Array(o.length), f = 0; f < o.length; f++) { p[f] = new Array(o[f].length); for (var h = 0; h < o[f].length; h++) p[f][h] = o[f][h] - l[f][h] } return r(p) } }), r.jStat = r, r }) })(wt)), wt.exports }
var Oo = Mo();
const N = hr(Oo);
var Zt = {},
  jn;

function Ho() { return jn || (jn = 1, (function(e) {
    (function(t) { t(typeof DO_NOT_EXPORT_BESSEL > "u" ? e : {}) })(function(t) { t.version = "1.0.2"; var r = Math;

      function n(a, i) { for (var c = 0, u = 0; c < a.length; ++c) u = i * u + a[c]; return u }

      function o(a, i, c, u, d) { if (i === 0) return c; if (i === 1) return u; for (var g = 2 / a, y = u, x = 1; x < i; ++x) y = u * x * g + d * c, c = u, u = y; return y }

      function l(a, i, c, u, d) { return function(y, x) { if (u) { if (y === 0) return u == 1 ? -1 / 0 : 1 / 0; if (y < 0) return NaN } if (x === 0) return a(y); if (x === 1) return i(y); if (x < 0) return NaN;
          x |= 0; var b = a(y),
            m = i(y); return o(y, x, b, m, d) } } var p = (function() { var a = .636619772,
            i = [57568490574, -13362590354, 6516196407e-1, -1121442418e-2, 77392.33017, -184.9052456].reverse(),
            c = [57568490411, 1029532985, 9494680718e-3, 59272.64853, 267.8532712, 1].reverse(),
            u = [1, -.001098628627, 2734510407e-14, -2073370639e-15, 2093887211e-16].reverse(),
            d = [-.01562499995, .0001430488765, -6911147651e-15, 7621095161e-16, -934935152e-16].reverse();

          function g(w) { var v = 0,
              T = 0,
              I = 0,
              D = w * w; if (w < 8) T = n(i, D), I = n(c, D), v = T / I;
            else { var F = w - .785398164;
              D = 64 / D, T = n(u, D), I = n(d, D), v = r.sqrt(a / w) * (r.cos(F) * T - r.sin(F) * I * 8 / w) } return v } var y = [72362614232, -7895059235, 2423968531e-1, -2972611439e-3, 15704.4826, -30.16036606].reverse(),
            x = [144725228442, 2300535178, 1858330474e-2, 99447.43394, 376.9991397, 1].reverse(),
            b = [1, .00183105, -3516396496e-14, 2457520174e-15, -240337019e-15].reverse(),
            m = [.04687499995, -.0002002690873, 8449199096e-15, -88228987e-14, 105787412e-15].reverse();

          function C(w) { var v = 0,
              T = 0,
              I = 0,
              D = w * w,
              F = r.abs(w) - 2.356194491; return Math.abs(w) < 8 ? (T = w * n(y, D), I = n(x, D), v = T / I) : (D = 64 / D, T = n(b, D), I = n(m, D), v = r.sqrt(a / r.abs(w)) * (r.cos(F) * T - r.sin(F) * I * 8 / r.abs(w)), w < 0 && (v = -v)), v } return function w(v, T) { if (T = Math.round(T), !isFinite(v)) return isNaN(v) ? v : 0; if (T < 0) return (T % 2 ? -1 : 1) * w(v, -T); if (v < 0) return (T % 2 ? -1 : 1) * w(-v, T); if (T === 0) return g(v); if (T === 1) return C(v); if (v === 0) return 0; var I = 0; if (v > T) I = o(v, T, g(v), C(v), -1);
            else { for (var D = 2 * r.floor((T + r.floor(r.sqrt(40 * T))) / 2), F = !1, M = 0, $ = 0, G = 1, ae = 0, De = 2 / v, se = D; se > 0; se--) ae = se * De * G - M, M = G, G = ae, r.abs(G) > 1e10 && (G *= 1e-10, M *= 1e-10, I *= 1e-10, $ *= 1e-10), F && ($ += G), F = !F, se == T && (I = M);
              $ = 2 * $ - G, I /= $ } return I } })(),
        f = (function() { var a = .636619772,
            i = [-2957821389, 7062834065, -5123598036e-1, 1087988129e-2, -86327.92757, 228.4622733].reverse(),
            c = [40076544269, 7452499648e-1, 7189466438e-3, 47447.2647, 226.1030244, 1].reverse(),
            u = [1, -.001098628627, 2734510407e-14, -2073370639e-15, 2093887211e-16].reverse(),
            d = [-.01562499995, .0001430488765, -6911147651e-15, 7621095161e-16, -934945152e-16].reverse();

          function g(w) { var v = 0,
              T = 0,
              I = 0,
              D = w * w,
              F = w - .785398164; return w < 8 ? (T = n(i, D), I = n(c, D), v = T / I + a * p(w, 0) * r.log(w)) : (D = 64 / D, T = n(u, D), I = n(d, D), v = r.sqrt(a / w) * (r.sin(F) * T + r.cos(F) * I * 8 / w)), v } var y = [-4900604943e3, 127527439e4, -51534381390, 7349264551e-1, -4237922726e-3, 8511.937935].reverse(),
            x = [249958057e5, 424441966400, 3733650367, 2245904002e-2, 102042.605, 354.9632885, 1].reverse(),
            b = [1, .00183105, -3516396496e-14, 2457520174e-15, -240337019e-15].reverse(),
            m = [.04687499995, -.0002002690873, 8449199096e-15, -88228987e-14, 105787412e-15].reverse();

          function C(w) { var v = 0,
              T = 0,
              I = 0,
              D = w * w,
              F = w - 2.356194491; return w < 8 ? (T = w * n(y, D), I = n(x, D), v = T / I + a * (p(w, 1) * r.log(w) - 1 / w)) : (D = 64 / D, T = n(b, D), I = n(m, D), v = r.sqrt(a / w) * (r.sin(F) * T + r.cos(F) * I * 8 / w)), v } return l(g, C, "BESSELY", 1, -1) })(),
        h = (function() { var a = [1, 3.5156229, 3.0899424, 1.2067492, .2659732, .0360768, .0045813].reverse(),
            i = [.39894228, .01328592, .00225319, -.00157565, .00916281, -.02057706, .02635537, -.01647633, .00392377].reverse();

          function c(y) { return y <= 3.75 ? n(a, y * y / (3.75 * 3.75)) : r.exp(r.abs(y)) / r.sqrt(r.abs(y)) * n(i, 3.75 / r.abs(y)) } var u = [.5, .87890594, .51498869, .15084934, .02658733, .00301532, 32411e-8].reverse(),
            d = [.39894228, -.03988024, -.00362018, .00163801, -.01031555, .02282967, -.02895312, .01787654, -.00420059].reverse();

          function g(y) { return y < 3.75 ? y * n(u, y * y / (3.75 * 3.75)) : (y < 0 ? -1 : 1) * r.exp(r.abs(y)) / r.sqrt(r.abs(y)) * n(d, 3.75 / r.abs(y)) } return function y(x, b) { if (b = Math.round(b), b === 0) return c(x); if (b === 1) return g(x); if (b < 0) return NaN; if (r.abs(x) === 0) return 0; if (x == 1 / 0) return 1 / 0; var m = 0,
              C, w = 2 / r.abs(x),
              v = 0,
              T = 1,
              I = 0,
              D = 2 * r.round((b + r.round(r.sqrt(40 * b))) / 2); for (C = D; C > 0; C--) I = C * w * T + v, v = T, T = I, r.abs(T) > 1e10 && (T *= 1e-10, v *= 1e-10, m *= 1e-10), C == b && (m = v); return m *= y(x, 0) / T, x < 0 && b % 2 ? -m : m } })(),
        s = (function() { var a = [-.57721566, .4227842, .23069756, .0348859, .00262698, 1075e-7, 74e-7].reverse(),
            i = [1.25331414, -.07832358, .02189568, -.01062446, .00587872, -.0025154, 53208e-8].reverse();

          function c(y) { return y <= 2 ? -r.log(y / 2) * h(y, 0) + n(a, y * y / 4) : r.exp(-y) / r.sqrt(y) * n(i, 2 / y) } var u = [1, .15443144, -.67278579, -.18156897, -.01919402, -.00110404, -4686e-8].reverse(),
            d = [1.25331414, .23498619, -.0365562, .01504268, -.00780353, .00325614, -68245e-8].reverse();

          function g(y) { return y <= 2 ? r.log(y / 2) * h(y, 1) + 1 / y * n(u, y * y / 4) : r.exp(-y) / r.sqrt(y) * n(d, 2 / y) } return l(c, g, "BESSELK", 2, 1) })();
      t.besselj = p, t.bessely = f, t.besseli = h, t.besselk = s }) })(Zt)), Zt }
var Uo = Ho();
const Ft = hr(Uo),
  xn = new Error("#NULL!"),
  K = new Error("#DIV/0!"),
  A = new Error("#VALUE!"),
  Qe = new Error("#REF!"),
  Pt = new Error("#NAME?"),
  E = new Error("#NUM!"),
  L = new Error("#N/A"),
  kn = new Error("#ERROR!"),
  mr = new Error("#GETTING_DATA"),
  pt = new Error("#CALC!");
var Go = Object.freeze({ __proto__: null, calc: pt, data: mr, div0: K, error: kn, na: L, name: Pt, nil: xn, num: E, ref: Qe, value: A });
let Ae = !1;

function zo() { Ae = !0 }

function $o() { Ae = !1 }

function xr(e) { e < 60 && (e += 1); const r = Math.floor(e - 25569) * 86400,
    n = new Date(r * 1e3),
    o = e - Math.floor(e) + 1e-7; let l = Math.floor(86400 * o); const p = l % 60;
  l -= p; const f = Math.floor(l / 3600),
    h = Math.floor(l / 60) % 60; let s = n.getUTCDate(),
    a = n.getUTCMonth(); return e >= 60 && e < 61 && (s = 29, a = 1), new Date(n.getUTCFullYear(), a, s, f, h, p) }

function be(e) { const t = new Date(1900, 0, 1),
    r = e > -22038912e5 ? 2 : 1; return Math.ceil((e - t) / 864e5) + r }
var Vo = Object.freeze({ __proto__: null, dateToSerial: be, get returnSerial() { return Ae }, serialToDate: xr, useDate: $o, useSerial: zo });
const Wo = "=",
  Yo = [">", ">=", "<", "<=", "=", "<>"],
  kr = "operator",
  br = "literal",
  Ko = [kr, br],
  At = kr,
  Ie = br;

function xe(e, t) { if (Ko.indexOf(t) === -1) throw new Error("Unsupported token type: " + t); return { value: e, type: t } }

function Jo(e) { return typeof e != "string" || /^\d+(\.\d+)?$/.test(e) && (e = e.indexOf(".") === -1 ? parseInt(e, 10) : parseFloat(e)), e }

function Zo(e) { const t = e.length,
    r = []; let n = 0,
    o = "",
    l = ""; for (; n < t;) { const p = e.charAt(n); switch (p) {
      case ">":
      case "<":
      case "=":
        l = l + p, o.length > 0 && (r.push(o), o = ""); break;
      default:
        l.length > 0 && (r.push(l), l = ""), o = o + p; break } n++ } return o.length > 0 && r.push(o), l.length > 0 && r.push(l), r }

function Xo(e) { let t = ""; const r = []; for (let n = 0; n < e.length; n++) { const o = e[n];
    n === 0 && Yo.indexOf(o) >= 0 ? r.push(xe(o, At)) : t += o } return t.length > 0 && r.push(xe(Jo(t), Ie)), r.length > 0 && r[0].type !== At && r.unshift(xe(Wo, At)), r }

function Qo(e) { const t = []; let r; for (let n = 0; n < e.length; n++) { const o = e[n]; switch (o.type) {
      case At:
        r = o.value; break;
      case Ie:
        t.push(o.value); break } } return jo(t, r) }

function jo(e, t) { let r = !1; switch (t) {
    case ">":
      r = e[0] > e[1]; break;
    case ">=":
      r = e[0] >= e[1]; break;
    case "<":
      r = e[0] < e[1]; break;
    case "<=":
      r = e[0] <= e[1]; break;
    case "=":
      r = e[0] == e[1]; break;
    case "<>":
      r = e[0] != e[1]; break } return r }

function _e(e) { return Xo(Zo(e)) }
const et = Qo;

function ft(e) { const t = []; return J(e, r => { t.push(r) }), t }

function J(e, t) { let r = -1; const n = e.length; for (; ++r < n && t(e[r], r, e) !== !1;); return e }

function Bt(e) { let t = e.length,
    r; for (; t--;)
    if (r = e[t], typeof r != "number") { if (r === !0) { e[t] = 1; continue } if (r === !1) { e[t] = 0; continue } if (typeof r == "string") { const n = k(r);
        e[t] = n instanceof Error ? 0 : n } } return e }

function tt(e) { const t = e.length,
    r = e.reduce((n, o) => Math.max(n, o.length), 0); return [t, r] }

function Cr(e, t) { const r = [e, t]; return r.some(n => !j(n)) ? L : r.some(n => n <= 0) ? A : Array.from({ length: e }, () => Array.from({ length: t }, () => {})) }

function wr(e, t) { if (!e) return A;
  (!e.every(o => Array.isArray(o)) || e.length === 0) && (e = [
    [...e]
  ]), e.map((o, l) => { o.map((p, f) => { p || (e[l][f] = 0) }) }); const r = e.reduce((o, l, p) => l.length > e[o].length ? p : o, 0),
    n = e[r].length; return e.map(o => [...o, ...Array(n - o.length).fill(0)]) }

function S() { let e; if (arguments.length === 1) { const t = arguments[0];
    e = ea(t) ? ft.apply(null, arguments) : [t] } else e = Array.from(arguments); for (; !ta(e);) e = an(e); return e }

function an(e) { return !e || !e.reduce ? [e] : e.reduce((t, r) => { const n = Array.isArray(t),
      o = Array.isArray(r); return n && o ? t.concat(r) : n ? (t.push(r), t) : o ? [t].concat(r) : [t, r] }) }

function _o(e, t) { return t = t || 1, !e || typeof e.slice != "function" ? e : e.slice(0, e.length - t) }

function ea(e) { return e != null && typeof e.length == "number" && typeof e != "string" }

function ta(e) { if (!e) return !1; for (let t = 0; t < e.length; ++t)
    if (Array.isArray(e[t])) return !1; return !0 }

function z(e, t) { return t = t || 1, !e || typeof e.slice != "function" ? e : e.slice(t) }

function Rt(e) { return e ? e[0].map((t, r) => e.map(n => n[r])) : A }

function ie(e, t) { let r = null; return J(e, (n, o) => { if (n[0] === t) return r = o, !1 }), r ?? A }

function P() { for (let e = 0; e < arguments.length; e++)
    if (arguments[e] instanceof Error) return arguments[e] }

function R() { let e = arguments.length; for (; e--;)
    if (arguments[e] instanceof Error) return !0; return !1 }

function Ar(e) { return Math.round(e * 1e14) / 1e14 }

function ve() { return S.apply(null, arguments).filter(t => typeof t == "number") }

function bn(e) { if (typeof e == "boolean" || e instanceof Error) return e; if (typeof e == "number") return e !== 0; if (typeof e == "string") { const t = e.toUpperCase(); if (t === "TRUE") return !0; if (t === "FALSE") return !1 } return e instanceof Date && !isNaN(e) ? !0 : A }

function B(e) { if (!isNaN(e)) { if (e instanceof Date) return new Date(e); const t = parseFloat(e); return t < 0 || t >= 2958466 ? E : xr(t) } return typeof e == "string" && (e = /(\d{4})-(\d\d?)-(\d\d?)$/.test(e) ? new Date(e + "T00:00:00.000") : new Date(e), !isNaN(e)) ? e : A }

function vr(e) { let t = e.length,
    r; for (; t--;) { if (r = B(e[t]), r === A) return r;
    e[t] = r } return e }

function k(e) { return e instanceof Error ? e : e == null ? 0 : (typeof e == "boolean" && (e = +e), !isNaN(e) && e !== "" ? parseFloat(e) : A) }

function q(e) { let t; if (!e || (t = e.length) === 0) return A; let r; for (; t--;) { if (e[t] instanceof Error) return e[t]; if (r = k(e[t]), r instanceof Error) return r;
    e[t] = r } return e }

function V(e) { return e instanceof Error ? e : e == null ? "" : e.toString() }

function Mt() { let e = arguments.length; for (; e--;)
    if (typeof arguments[e] == "string") return !0; return !1 }

function Ot() { const e = ft(arguments),
    t = q(S(e.shift())); if (t instanceof Error) return t; const r = e,
    n = r.length / 2; for (let l = 0; l < n; l++) r[l * 2] = S(r[l * 2]); let o = []; for (let l = 0; l < t.length; l++) { let p = !1; for (let f = 0; f < n; f++) { const h = r[f * 2][l],
        s = r[f * 2 + 1],
        a = s === void 0 || s === "*"; let i = !1; if (a) i = !0;
      else { const c = _e(s + ""),
          u = [xe(h, Ie)].concat(c);
        i = et(u) } if (!i) { p = !1; break } p = !0 } p && o.push(t[l]) } return o }

function j(e) { return e != null }
const Er = {};
Er.TYPE = e => { switch (e) {
    case xn:
      return 1;
    case K:
      return 2;
    case A:
      return 3;
    case Qe:
      return 4;
    case Pt:
      return 5;
    case E:
      return 6;
    case L:
      return 7;
    case mr:
      return 8 } return L };

function na(e) { return e === null }

function Rr(e) { return [A, Qe, K, E, Pt, xn].indexOf(e) >= 0 || typeof e == "number" && (isNaN(e) || !isFinite(e)) }

function Ht(e) { return Rr(e) || e === L }

function ra(e) { return !(Math.floor(Math.abs(e)) & 1) }

function Tr(e) { return e === !0 || e === !1 }

function oa(e) { return e === L }

function aa(e) { return typeof e != "string" }

function Ut(e) { return typeof e == "number" && !isNaN(e) && isFinite(e) }

function ia(e) { return !!(Math.floor(Math.abs(e)) & 1) }

function Sr(e) { return typeof e == "string" }

function la(e) { return Ut(e) ? e : e instanceof Date ? e.getTime() : e === !0 ? 1 : e === !1 ? 0 : Ht(e) ? e : 0 }

function sa() { return L }

function pa(e) { if (Ut(e)) return 1; if (Sr(e)) return 2; if (Tr(e)) return 4; if (Ht(e)) return 16; if (Array.isArray(e)) return 64 }

function ca() { if (arguments.length < 2) return L; const e = arguments[0]; return e < 1 || e > 254 || arguments.length < e + 1 ? A : arguments[e] }

function ua(e, t, ...r) { if (!Array.isArray(e)) return A; const n = S([t, ...r]),
    [o, l] = tt(e); if (n.some(s => { if (!j(s)) return !0; const a = Math.abs(s); return !(0 < a && a <= l) })) return A; const f = n.map(s => s < 0 ? s + l + 1 : s),
    h = new Array(o); for (let s = 0; s < o; s++) { h[s] = new Array(f.length); for (let a = 0; a < f.length; a++) h[s][a] = e[s][f[a] - 1] ?? 0 } return h }

function fa(e, t, ...r) { if (!Array.isArray(e)) return A; const n = S([t, ...r]); return n.some(p => { if (!j(p)) return !0; const f = Math.abs(p); return !(0 < f && f <= e.length) }) ? A : n.map(p => p < 0 ? p + e.length + 1 : p).reduce((p, f) => { const h = [...e[--f]].map(s => j(s) ? s : 0); return p.push(h), p }, []) }

function da(e, t) { if (arguments.length !== 2) return L; if (t < 0) return E; if (!(e instanceof Array) || typeof t != "number") return A; if (e.length !== 0) return N.col(e, t) }

function ha(e) { return arguments.length !== 1 ? L : e instanceof Array ? e.length === 0 ? 0 : N.cols(e) : A }

function ga(e, t, r) { if (R(e, t, r)) return P(e, t, r); if (!(e instanceof Array)) return A; const n = [],
    [o, l] = tt(e); let p = 0,
    f = o; if (typeof t == "number") { if (Math.abs(t) > o) return pt;
    t > 0 ? p = t : t < 0 && (f += t) } let h = 0,
    s = l; if (typeof r == "number") { if (Math.abs(r) > l) return pt;
    r > 0 ? h = r : r < 0 && (s += r) } for (let a = p; a < f; a++) { const i = [...e[a].slice(h, s).map(c => c ?? 0)];
    n.push(i) } return n }

function ya(e, t, r, n) { const [o, l] = tt(e); if (j(t) || (t = o), j(r) || (r = l), t < o || r < l) return A; const p = Cr(t, r); for (let f = 0; f < t; f++)
    for (let h = 0; h < r; h++) { let s = e[f]?.[h];
      j(s) || (s = f < o && h < l ? 0 : n ?? L), p[f][h] = s }
  return p }

function ma(e, t, r, n) { return Ir(e, Rt(t), r, n) }

function xa(e, t, r) { const n = P(e, t, r); if (n) return n; if (!Array.isArray(e)) return A; const o = e.length > 0 && !Array.isArray(e[0]); return o && !r ? (r = t, t = 1) : (r = r || 1, t = t || 1), r < 0 || t < 0 ? A : o && t === 1 && r <= e.length ? e[r - 1] : t <= e.length && r <= e[t - 1].length ? e[t - 1][r - 1] : Qe }

function ka(e, t, r) { t = S(t), r = r ? S(r) : t; const n = typeof e == "number"; let o = L; for (let l = 0; l < t.length; l++) { if (t[l] === e) return r[l]; if (n && t[l] <= e || typeof t[l] == "string" && t[l].localeCompare(e) < 0) o = r[l];
    else if (n && t[l] > e) return o } return o }

function ba(e, t, r) { if (!e && e !== 0 || !t || (arguments.length === 2 && (r = 1), t = S(t), !(t instanceof Array)) || r !== -1 && r !== 0 && r !== 1) return L; let n, o; for (let l = 0; l < t.length; l++)
    if (r === 1) { if (t[l] === e) return l + 1;
      t[l] < e && (o ? t[l] > o && (n = l + 1, o = t[l]) : (n = l + 1, o = t[l])) } else if (r === 0) { if (typeof e == "string" && typeof t[l] == "string") { const p = e.toLowerCase().replace(/\?/g, ".").replace(/\*/g, ".*").replace(/~/g, "\\").replace(/\+/g, "\\+").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/\[/g, "\\[").replace(/\]/g, "\\]"); if (new RegExp("^" + p + "$").test(t[l].toLowerCase())) return l + 1 } else if (t[l] === e) return l + 1 } else if (r === -1) { if (t[l] === e) return l + 1;
    t[l] > e && (o ? t[l] < o && (n = l + 1, o = t[l]) : (n = l + 1, o = t[l])) } return n || L }

function Ca(e) { return arguments.length !== 1 ? L : e instanceof Array ? e.length === 0 ? 0 : N.rows(e) : A }

function wa(e, t = 1, r = 1, n = !1) { if (!e || !Array.isArray(e)) return L; if (e.length === 0) return 0; if (t = k(t), !t || t < 1 || (r = k(r), r !== 1 && r !== -1)) return A; if (n = bn(n), typeof n != "boolean") return Pt; const o = f => f.sort((h, s) => (h = V(h[t - 1]), s = V(s[t - 1]), r === 1 ? h < s ? r * -1 : r : h > s ? r : r * -1)),
    l = wr(e),
    p = n ? Rt(l) : l; return t >= 1 && t <= p[0].length ? n ? Rt(o(p)) : o(p) : A }

function Aa(e, t, r) { if (R(e, t, r)) return P(e, t, r); if (!(e instanceof Array)) return A; const [n, o] = tt(e); let l = 0,
    p = n - 1; if (typeof t == "number") { if (t === 0) return pt;
    Math.abs(t) <= n && (t < 0 ? l = n + t : p = t - 1) } let f = 0,
    h = o - 1; if (typeof r == "number") { if (r === 0) return pt;
    Math.abs(r) <= o && (r < 0 ? f = o + r : h = r - 1) } const s = Cr(p - l + 1, h - f + 1); let a = -1,
    i; for (let c = l; c <= p; c++) { a++, i = -1; for (let u = f; u <= h; u++) s[a][++i] = e[c]?.[u] ?? 0 } return s }

function va(e) { if (!e) return L; const t = wr(e); return Rt(t) }

function Cn() { const e = []; for (let t = 0; t < arguments.length; ++t) { let r = !1; const n = arguments[t]; for (let o = 0; o < e.length && (r = e[o] === n, !r); ++o);
    r || e.push(n) } return e }

function Ir(e, t, r, n) { if (!t || !r) return L;
  n = !(n === 0 || n === !1); let o = L,
    l = !1; const p = typeof e == "number",
    f = typeof e == "string" ? e.toLowerCase() : e; for (let h = 0; h < t.length; h++) { const s = t[h],
      a = typeof s[0] == "string" ? s[0].toLowerCase() : s[0]; if (a === f) { o = r < s.length + 1 ? s[r - 1] : Qe; break } else !l && (p && n && a <= e || n && typeof a == "string" && a.localeCompare(e) < 0) && (o = r < s.length + 1 ? s[r - 1] : Qe);
    p && a > e && (l = !0) } return o }

function Ea(e, ...t) { const r = [e, ...t]; let n = 0,
    o = 0; const l = []; for (const h of r) { const [s, a] = tt(h);
    n = Math.max(n, s), o += a, l.push(a) } const p = Array.from({ length: n }, () => new Array(o)); let f = 0; for (let h = 0; h < r.length; h++) { const s = r[h],
      a = l[h]; for (let i = 0; i < a; i++) { for (let c = 0; c < n; c++) p[c][f] = s[c]?.[i] ?? (c < s.length ? 0 : L);
      f++ } } return p }

function Ra(e, ...t) { const r = [e, ...t]; let n = 0,
    o = 0; for (const h of r) { const [s, a] = tt(h);
    n = Math.max(n, a), o += s } const l = new Array(o); let p, f = -1; for (;
    (p = r.shift()) !== void 0;)
    for (let h = 0; h < p.length; h++) { l[++f] = new Array(n); for (let s = 0; s < n; s++) l[f][s] = p[h][s] ?? (s < p[h].length ? 0 : L) }
  return l }

function Dr(e) { return e = k(e), e === 0 ? A : e instanceof Error ? e : String.fromCharCode(e) }

function Ta(e) { if (R(e)) return e;
  e = e || ""; const t = /[\0-\x1F]/g; return e.replace(t, "") }

function Nr(e) { if (R(e)) return e;
  e = e || ""; let t = e.charCodeAt(0); return isNaN(t) && (t = A), t }

function qr() { const e = S(arguments),
    t = P.apply(void 0, e); if (t) return t; let r = 0; for (;
    (r = e.indexOf(!0)) > -1;) e[r] = "TRUE"; let n = 0; for (;
    (n = e.indexOf(!1)) > -1;) e[n] = "FALSE"; return e.join("") }
const Sa = qr;

function Ia(e, t = 2) { if (e = k(e), isNaN(e)) return A;
  e = Vr(e, t); const r = { style: "currency", currency: "USD", minimumFractionDigits: t >= 0 ? t : 0, maximumFractionDigits: t >= 0 ? t : 0 },
    n = e.toLocaleString("en-US", r); return e < 0 ? "$(" + n.slice(2) + ")" : n }

function Da(e, t) { if (arguments.length !== 2) return L; const r = P(e, t); return r || (e = V(e), t = V(t), e === t) }

function Na(e, t, r) { if (arguments.length < 2) return L;
  e = V(e), t = V(t), r = r === void 0 ? 0 : r; const n = t.indexOf(e, r - 1); return n === -1 ? A : n + 1 }

function Lr(e, t = 2, r = !1) { if (e = k(e), isNaN(e) || (t = k(t), isNaN(t))) return A; if (t < 0) { const n = Math.pow(10, -t);
    e = Math.round(e / n) * n } else e = e.toFixed(t); if (r) e = e.toString().replace(/,/g, "");
  else { const n = e.toString().split(".");
    n[0] = n[0].replace(/\B(?=(\d{3})+$)/g, ","), e = n.join(".") } return e }

function qa(e, t) { const r = P(e, t); return r || (e = V(e), t = t === void 0 ? 1 : t, t = k(t), t instanceof Error || typeof e != "string" ? A : e.substring(0, t)) }

function La(e) { return arguments.length === 0 ? kn : e instanceof Error ? e : Array.isArray(e) ? A : V(e).length }

function Fa(e) { return arguments.length !== 1 ? A : (e = V(e), R(e) ? e : e.toLowerCase()) }

function Pa(e, t, r) { if (R(e, t, r)) return P(e, t, r); const n = [t, r].map(f => k(f)); if (!n.every(f => !(f instanceof Error) && f > 0)) return A;
  j(e) ? typeof e != "string" && (e = String(e)) : e = "", [t, r] = n; const l = t - 1,
    p = l + r; return e.substring(l, p) }

function Ba(e, t, r) { return e = j(e) ? e : "", typeof e == "number" ? e : typeof e != "string" ? L : (t = typeof t > "u" ? "." : t, r = typeof r > "u" ? "," : r, Number(e.replace(t, ".").replace(r, ""))) }

function Ma(e) { return R(e) ? e : isNaN(e) && typeof e == "number" ? A : (e = V(e), e.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase())) }

function Oa(e, t, r, n) { return t = k(t), r = k(r), R(t, r) || typeof e != "string" || typeof n != "string" ? A : e.substr(0, t - 1) + n + e.substr(t - 1 + r) }

function re(e, t) { const r = P(e, t); return r || (e = V(e), t = k(t), t instanceof Error ? t : new Array(t + 1).join(e)) }

function Ha(e, t) { const r = P(e, t); return r || (e = V(e), t = t === void 0 ? 1 : t, t = k(t), t instanceof Error ? t : e.substring(e.length - t)) }

function Ua(e, t, r) { let n; return typeof e != "string" || typeof t != "string" ? A : (r = r === void 0 ? 0 : r, n = t.toLowerCase().indexOf(e.toLowerCase(), r - 1) + 1, n === 0 ? A : n) }

function Ga(e, t, r, n) { if (arguments.length < 3) return L; if (!e || !t) return e; if (n === void 0) return e.split(t).join(r); { if (n = Math.floor(Number(n)), Number.isNaN(n) || n <= 0) return A; let o = 0,
      l = 0; for (; o > -1 && e.indexOf(t, o) > -1;)
      if (o = e.indexOf(t, o + 1), l++, o > -1 && l === n) return e.substring(0, o) + r + e.substring(o + t.length); return e } }

function te(e) { return e instanceof Error || typeof e == "string" ? e : "" }

function za(e, t) { if (e === void 0 || e instanceof Error || t instanceof Error) return L; if (e instanceof Date) return e.toISOString().slice(0, 10); if (t == null) return ""; if (typeof t == "number") return String(t); if (typeof t != "string") return A; const r = t.startsWith("$") ? "$" : "",
    n = t.endsWith("%");
  t = t.replace(/%/g, "").replace(/\$/g, ""); const o = t.includes(".") ? t.split(".")[1].match(/0/g).length : 0,
    l = !t.includes(","); return n && (e = e * 100), e = Lr(e, o, l), e.startsWith("-") ? (e = e.replace("-", ""), e = "-" + r + e) : e = r + e, n && (e = e + "%"), e }

function $a(e, t, ...r) { if (typeof t != "boolean" && (t = bn(t)), arguments.length < 3) return L;
  e = e ?? ""; let n = S(r),
    o = t ? n.filter(l => l) : n; if (Array.isArray(e)) { e = S(e); let l = o.map(f => [f]),
      p = 0; for (let f = 0; f < l.length - 1; f++) l[f].push(e[p]), p++, p === e.length && (p = 0); return o = S(l), o.join("") } return o.join(e) }

function Va(e) { return e = V(e), e instanceof Error ? e : e.replace(/\s+/g, " ").trim() }
const Wa = Dr,
  Ya = Nr;

function Ka(e) { return e = V(e), e instanceof Error ? e : e.toUpperCase() }

function Ja(e) { const t = P(e); if (t) return t; if (typeof e == "number") return e; if (j(e) || (e = ""), typeof e != "string") return A; const r = /(%)$/.test(e) || /^(%)/.test(e); if (e = e.replace(/^[^0-9-]{0,3}/, ""), e = e.replace(/[^0-9]{0,3}$/, ""), e = e.replace(/[ ,]/g, ""), e === "") return 0; let n = Number(e); return isNaN(n) ? A : (n = n || 0, r && (n = n * .01), n) }
const Za = 2.5066282746310002;

function Xa() { const t = S(arguments).filter(j); if (t.length === 0) return E; const r = q(t); return r instanceof Error ? r : N.sum(N(r).subtract(N.mean(r)).abs()[0]) / r.length }

function Pe() { const t = S(arguments).filter(j); if (t.length === 0) return K; const r = P.apply(void 0, t); if (r) return r; const n = ve(t),
    o = n.length; let l = 0,
    p = 0,
    f; for (let h = 0; h < o; h++) l += n[h], p += 1; return f = l / p, isNaN(f) && (f = E), f }

function wn() { const t = S(arguments).filter(j); if (t.length === 0) return K; const r = P.apply(void 0, t); if (r) return r; const n = t,
    o = n.length; let l = 0,
    p = 0,
    f; for (let h = 0; h < o; h++) { const s = n[h];
    typeof s == "number" && (l += s), s === !0 && l++, s !== null && p++ } return f = l / p, isNaN(f) && (f = E), f }

function Qa(e, t, r) { if (arguments.length <= 1) return L;
  r = r || e; const o = S(r).filter(j); if (r = q(o), e = S(e), r instanceof Error) return r; let l = 0,
    p = 0; const f = t === void 0 || t === "*",
    h = f ? null : _e(t + ""); for (let s = 0; s < e.length; s++) { const a = e[s]; if (f) p += r[s], l++;
    else { const i = [xe(a, Ie)].concat(h);
      et(i) && (p += r[s], l++) } } return p / l }

function ja() { const e = Ot(...arguments),
    r = e.reduce((n, o) => n + o, 0) / e.length; return isNaN(r) ? 0 : r }
const dt = {};
dt.DIST = function(e, t, r, n, o, l) { return arguments.length < 4 || (o = o === void 0 ? 0 : o, l = l === void 0 ? 1 : l, e = k(e), t = k(t), r = k(r), o = k(o), l = k(l), R(e, t, r, o, l)) ? A : (e = (e - o) / (l - o), n ? N.beta.cdf(e, t, r) : N.beta.pdf(e, t, r)) };
dt.INV = (e, t, r, n, o) => (n = n === void 0 ? 0 : n, o = o === void 0 ? 1 : o, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), R(e, t, r, n, o) ? A : N.beta.inv(e, t, r) * (o - n) + n);
const nt = {};
nt.DIST = (e, t, r, n) => (e = k(e), t = k(t), r = k(r), n = k(n), R(e, t, r, n) ? A : n ? N.binomial.cdf(e, t, r) : N.binomial.pdf(e, t, r));
nt.DIST.RANGE = (e, t, r, n) => { if (n = n === void 0 ? r : n, e = k(e), t = k(t), r = k(r), n = k(n), R(e, t, r, n)) return A; let o = 0; for (let l = r; l <= n; l++) o += Ze(e, l) * Math.pow(t, l) * Math.pow(1 - t, e - l); return o };
nt.INV = (e, t, r) => { if (e = k(e), t = k(t), r = k(r), R(e, t, r)) return A; let n = 0; for (; n <= e;) { if (N.binomial.cdf(n, e, t) >= r) return n;
    n++ } };
const pe = {};
pe.DIST = (e, t, r) => (e = k(e), t = k(t), R(e, t) ? A : r ? N.chisquare.cdf(e, t) : N.chisquare.pdf(e, t));
pe.DIST.RT = (e, t) => !e | !t ? L : e < 1 || t > Math.pow(10, 10) ? E : typeof e != "number" || typeof t != "number" ? A : 1 - N.chisquare.cdf(e, t);
pe.INV = (e, t) => (e = k(e), t = k(t), R(e, t) ? A : N.chisquare.inv(e, t));
pe.INV.RT = (e, t) => !e | !t ? L : e < 0 || e > 1 || t < 1 || t > Math.pow(10, 10) ? E : typeof e != "number" || typeof t != "number" ? A : N.chisquare.inv(1 - e, t);
pe.TEST = function(e, t) { if (arguments.length !== 2) return L; if (!(e instanceof Array) || !(t instanceof Array) || e.length !== t.length || e[0] && t[0] && e[0].length !== t[0].length) return A; const r = e.length; let n, o, l; for (o = 0; o < r; o++) e[o] instanceof Array || (n = e[o], e[o] = [], e[o].push(n)), t[o] instanceof Array || (n = t[o], t[o] = [], t[o].push(n)); const p = e[0].length,
    f = p === 1 ? r - 1 : (r - 1) * (p - 1); let h = 0; const s = Math.PI; for (o = 0; o < r; o++)
    for (l = 0; l < p; l++) h += Math.pow(e[o][l] - t[o][l], 2) / t[o][l];

  function a(i, c) { let u = Math.exp(-.5 * i);
    c % 2 === 1 && (u = u * Math.sqrt(2 * i / s)); let d = c; for (; d >= 2;) u = u * i / d, d = d - 2; let g = u,
      y = c; for (; g > 1e-10 * u;) y = y + 2, g = g * i / y, u = u + g; return 1 - u } return Math.round(a(h, f) * 1e6) / 1e6 };
const An = {};
An.NORM = (e, t, r) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : N.normalci(1, e, t, r)[1] - 1);
An.T = (e, t, r) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : N.tci(1, e, t, r)[1] - 1);

function _a(e, t) { return e = q(S(e)), t = q(S(t)), R(e, t) ? A : N.corrcoeff(e, t) }

function ct() { const e = S(arguments); return ve(e).length }

function ut() { const e = S(arguments); return e.length - Fr(e) }

function Fr() { const e = S(arguments); let t = 0,
    r; for (let n = 0; n < e.length; n++) r = e[n], (r == null || r === "") && t++; return t }

function ei(e, t) { if (e = S(e), t === void 0 || t === "*") return e.length; let n = 0; const o = _e(t + ""); for (let l = 0; l < e.length; l++) { const p = e[l],
      f = [xe(p, Ie)].concat(o);
    et(f) && n++ } return n }

function ti() { const e = ft(arguments),
    t = new Array(S(e[0]).length); for (let n = 0; n < t.length; n++) t[n] = !0; for (let n = 0; n < e.length; n += 2) { const o = S(e[n]),
      l = e[n + 1]; if (!(l === void 0 || l === "*")) { const f = _e(l + ""); for (let h = 0; h < o.length; h++) { const s = o[h],
          a = [xe(s, Ie)].concat(f);
        t[h] = t[h] && et(a) } } } let r = 0; for (let n = 0; n < t.length; n++) t[n] && r++; return r }
const rt = {};
rt.P = (e, t) => { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; const r = N.mean(e),
    n = N.mean(t); let o = 0; const l = e.length; for (let p = 0; p < l; p++) o += (e[p] - r) * (t[p] - n); return o / l };
rt.S = (e, t) => (e = q(S(e)), t = q(S(t)), R(e, t) ? A : N.covariance(e, t));

function ni() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = N.mean(e); let r = 0; for (let n = 0; n < e.length; n++) r += Math.pow(e[n] - t, 2); return r }
const vn = {};
vn.DIST = (e, t, r) => (e = k(e), t = k(t), R(e, t) ? A : r ? N.exponential.cdf(e, t) : N.exponential.pdf(e, t));
const ce = {};
ce.DIST = (e, t, r, n) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : n ? N.centralF.cdf(e, t, r) : N.centralF.pdf(e, t, r));
ce.DIST.RT = function(e, t, r) { return arguments.length !== 3 ? L : e < 0 || t < 1 || r < 1 ? E : typeof e != "number" || typeof t != "number" || typeof r != "number" ? A : 1 - N.centralF.cdf(e, t, r) };
ce.INV = (e, t, r) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : e <= 0 || e > 1 ? E : N.centralF.inv(e, t, r));
ce.INV.RT = function(e, t, r) { return arguments.length !== 3 ? L : e < 0 || e > 1 || t < 1 || t > Math.pow(10, 10) || r < 1 || r > Math.pow(10, 10) ? E : typeof e != "number" || typeof t != "number" || typeof r != "number" ? A : N.centralF.inv(1 - e, t, r) };
ce.TEST = (e, t) => { if (!e || !t || !(e instanceof Array) || !(t instanceof Array)) return L; if (e.length < 2 || t.length < 2) return K; const r = (f, h) => { let s = 0; for (let a = 0; a < f.length; a++) s += Math.pow(f[a] - h, 2); return s },
    n = Ce(e) / e.length,
    o = Ce(t) / t.length,
    l = r(e, n) / (e.length - 1),
    p = r(t, o) / (t.length - 1); return l / p };

function ri(e) { return e = k(e), e instanceof Error ? e : Math.log((1 + e) / (1 - e)) / 2 }

function oi(e) { if (e = k(e), e instanceof Error) return e; const t = Math.exp(2 * e); return (t - 1) / (t + 1) }

function Pr(e, t, r) { if (e = k(e), t = q(S(t)), r = q(S(r)), R(e, t, r)) return A; const n = N.mean(r),
    o = N.mean(t),
    l = r.length; let p = 0,
    f = 0; for (let a = 0; a < l; a++) p += (r[a] - n) * (t[a] - o), f += Math.pow(r[a] - n, 2); const h = p / f; return o - h * n + h * e }

function ai(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; const r = e.length,
    n = t.length,
    o = []; for (let l = 0; l <= n; l++) { o[l] = 0; for (let p = 0; p < r; p++) l === 0 ? e[p] <= t[0] && (o[0] += 1) : l < n ? e[p] > t[l - 1] && e[p] <= t[l] && (o[l] += 1) : l === n && e[p] > t[n - 1] && (o[n] += 1) } return o }

function ht(e) { return e = k(e), e instanceof Error ? e : e === 0 || parseInt(e, 10) === e && e < 0 ? E : N.gammafn(e) } ht.DIST = function(e, t, r, n) { return arguments.length !== 4 ? L : e < 0 || t <= 0 || r <= 0 || typeof e != "number" || typeof t != "number" || typeof r != "number" ? A : n ? N.gamma.cdf(e, t, r, !0) : N.gamma.pdf(e, t, r, !1) };
ht.INV = function(e, t, r) { return arguments.length !== 3 ? L : e < 0 || e > 1 || t <= 0 || r <= 0 ? E : typeof e != "number" || typeof t != "number" || typeof r != "number" ? A : N.gamma.inv(e, t, r) };

function En(e) { return e = k(e), e instanceof Error ? e : N.gammaln(e) } En.PRECISE = function(e) { return arguments.length !== 1 ? L : e <= 0 ? E : typeof e != "number" ? A : N.gammaln(e) };

function ii(e) { return e = k(e), e instanceof Error ? e : N.normal.cdf(e, 0, 1) - .5 }

function li() { const e = q(S(arguments)); return e instanceof Error ? e : N.geomean(e) }

function si(e, t, r, n) { if (e = q(S(e)), e instanceof Error) return e; let o; if (t === void 0)
    for (t = [], o = 1; o <= e.length; o++) t.push(o); if (r === void 0 && (r = t), t = q(S(t)), r = q(S(r)), R(t, r)) return A;
  n === void 0 && (n = !0); const l = e.length; let p = 0,
    f = 0,
    h = 0,
    s = 0; for (o = 0; o < l; o++) { const u = t[o],
      d = Math.log(e[o]);
    p += u, f += d, h += u * d, s += u * u } p /= l, f /= l, h /= l, s /= l; let a, i;
  n ? (a = (h - p * f) / (s - p * p), i = f - a * p) : (a = h / s, i = 0); const c = []; for (o = 0; o < r.length; o++) c.push(Math.exp(i + a * r[o])); return c }

function pi() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = e.length; let r = 0; for (let n = 0; n < t; n++) r += 1 / e[n]; return t / r }
const Rn = {};
Rn.DIST = (e, t, r, n, o) => { if (e = k(e), t = k(t), r = k(r), n = k(n), R(e, t, r, n)) return A;

  function l(f, h, s, a) { return Ze(s, f) * Ze(a - s, h - f) / Ze(a, h) }

  function p(f, h, s, a) { let i = 0; for (let c = 0; c <= f; c++) i += l(c, h, s, a); return i } return o ? p(e, t, r, n) : l(e, t, r, n) };

function ci(e, t) { return e = q(e), t = q(t), R(e, t) ? A : e.length !== t.length ? L : Pr(0, e, t) }

function ui() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = N.mean(e),
    r = e.length; let n = 0; for (let o = 0; o < r; o++) n += Math.pow(e[o] - t, 4); return n = n / Math.pow(N.stdev(e, !0), 4), r * (r + 1) / ((r - 1) * (r - 2) * (r - 3)) * n - 3 * (r - 1) * (r - 1) / ((r - 2) * (r - 3)) }

function Br(e, t) { const r = P.apply(void 0, e); return r || (R(t) ? t : (e = ve(S(e)), t = k(t), t < 0 || e.length < t ? A : e.sort((n, o) => o - n)[t - 1])) }

function Tn(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; const r = N.mean(e),
    n = N.mean(t),
    o = t.length; let l = 0,
    p = 0; for (let s = 0; s < o; s++) l += (t[s] - n) * (e[s] - r), p += Math.pow(t[s] - n, 2); const f = l / p,
    h = r - f * n; return [f, h] }

function fi(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t) || e.length !== t.length) return A; for (let n = 0; n < e.length; n++) e[n] = Math.log(e[n]); const r = Tn(e, t); return r[0] = Math.round(Math.exp(r[0]) * 1e6) / 1e6, r[1] = Math.round(Math.exp(r[1]) * 1e6) / 1e6, r }
const ot = {};
ot.DIST = (e, t, r, n) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : n ? N.lognormal.cdf(e, t, r) : N.lognormal.pdf(e, t, r));
ot.INV = (e, t, r) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : N.lognormal.inv(e, t, r));

function Tt() { const e = S(arguments),
    t = P.apply(void 0, e); if (t) return t; const r = ve(e); return r.length === 0 ? 0 : Math.max.apply(Math, r) }

function di() { const e = S(arguments),
    t = P.apply(void 0, e); if (t) return t; let r = Bt(e); return r = r.map(n => n ?? 0), r.length === 0 ? 0 : Math.max.apply(Math, r) }

function hi() { const e = Ot(...arguments); return e.length === 0 ? 0 : Math.max.apply(Math, e) }

function Mr() { const e = S(arguments),
    t = P.apply(void 0, e); if (t) return t; const r = Bt(e); let n = N.median(r); return isNaN(n) && (n = E), n }

function St() { const e = S(arguments),
    t = P.apply(void 0, e); if (t) return t; const r = ve(e); return r.length === 0 ? 0 : Math.min.apply(Math, r) }

function gi() { const e = S(arguments),
    t = P.apply(void 0, e); if (t) return t; let r = Bt(e); return r = r.map(n => n ?? 0), r.length === 0 ? 0 : Math.min.apply(Math, r) }

function yi() { const e = Ot(...arguments); return e.length === 0 ? 0 : Math.min.apply(Math, e) }
const Be = {};
Be.MULT = function() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = e.length,
    r = {}; let n = [],
    o = 0,
    l; for (let p = 0; p < t; p++) l = e[p], r[l] = r[l] ? r[l] + 1 : 1, r[l] > o && (o = r[l], n = []), r[l] === o && (n[n.length] = l); return n };
Be.SNGL = function() { const e = q(S(arguments)); return e instanceof Error ? e : Be.MULT(e).sort((t, r) => t - r)[0] };
const Sn = {};
Sn.DIST = (e, t, r, n) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : n ? N.negbin.cdf(e, t, r) : N.negbin.pdf(e, t, r));
const ue = {};
ue.DIST = (e, t, r, n) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : r <= 0 ? E : n ? N.normal.cdf(e, t, r) : N.normal.pdf(e, t, r));
ue.INV = (e, t, r) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : N.normal.inv(e, t, r));
ue.S = {};
ue.S.DIST = (e, t) => (e = k(e), e instanceof Error ? A : t ? N.normal.cdf(e, 0, 1) : N.normal.pdf(e, 0, 1));
ue.S.INV = e => (e = k(e), e instanceof Error ? A : N.normal.inv(e, 0, 1));

function Or(e, t) { if (t = q(S(t)), e = q(S(e)), R(t, e)) return A; const r = N.mean(e),
    n = N.mean(t),
    o = e.length; let l = 0,
    p = 0,
    f = 0; for (let h = 0; h < o; h++) l += (e[h] - r) * (t[h] - n), p += Math.pow(e[h] - r, 2), f += Math.pow(t[h] - n, 2); return l / Math.sqrt(p * f) }
const ne = {};
ne.EXC = (e, t) => { if (e = q(S(e)), t = k(t), R(e, t)) return A;
  e = e.sort((l, p) => l - p); const r = e.length; if (t < 1 / (r + 1) || t > 1 - 1 / (r + 1)) return E; const n = t * (r + 1) - 1,
    o = Math.floor(n); return Ar(n === o ? e[n] : e[o] + (n - o) * (e[o + 1] - e[o])) };
ne.INC = (e, t) => { if (e = q(S(e)), t = k(t), R(e, t)) return A;
  e = e.sort((l, p) => l - p); const r = e.length,
    n = t * (r - 1),
    o = Math.floor(n); return Ar(n === o ? e[n] : e[o] + (n - o) * (e[o + 1] - e[o])) };
const gt = {};
gt.EXC = (e, t, r) => { if (r = r === void 0 ? 3 : r, e = q(S(e)), t = k(t), r = k(r), R(e, t, r)) return A;
  e = e.sort((a, i) => a - i); const n = Cn.apply(null, e),
    o = e.length,
    l = n.length,
    p = Math.pow(10, r); let f = 0,
    h = !1,
    s = 0; for (; !h && s < l;) t === n[s] ? (f = (e.indexOf(n[s]) + 1) / (o + 1), h = !0) : t >= n[s] && (t < n[s + 1] || s === l - 1) && (f = (e.indexOf(n[s]) + 1 + (t - n[s]) / (n[s + 1] - n[s])) / (o + 1), h = !0), s++; return Math.floor(f * p) / p };
gt.INC = (e, t, r) => { if (r = r === void 0 ? 3 : r, e = q(S(e)), t = k(t), r = k(r), R(e, t, r)) return A;
  e = e.sort((a, i) => a - i); const n = Cn.apply(null, e),
    o = e.length,
    l = n.length,
    p = Math.pow(10, r); let f = 0,
    h = !1,
    s = 0; for (; !h && s < l;) t === n[s] ? (f = e.indexOf(n[s]) / (o - 1), h = !0) : t >= n[s] && (t < n[s + 1] || s === l - 1) && (f = (e.indexOf(n[s]) + (t - n[s]) / (n[s + 1] - n[s])) / (o - 1), h = !0), s++; return Math.floor(f * p) / p };

function mi(e, t) { return e = k(e), t = k(t), R(e, t) ? A : ke(e) / ke(e - t) }

function xi(e, t) { return e = k(e), t = k(t), R(e, t) ? A : Math.pow(e, t) }

function ki(e) { return e = k(e), e instanceof Error ? A : Math.exp(-.5 * e * e) / Za }
const In = {};
In.DIST = (e, t, r) => (e = k(e), t = k(t), R(e, t) ? A : r ? N.poisson.cdf(e, t) : N.poisson.pdf(e, t));

function bi(e, t, r, n) { if (r === void 0) return 0; if (n = n === void 0 ? r : n, e = q(S(e)), t = q(S(t)), r = k(r), n = k(n), R(e, t, r, n)) return A; if (r === n) return e.indexOf(r) >= 0 ? t[e.indexOf(r)] : 0; const o = e.sort((f, h) => f - h),
    l = o.length; let p = 0; for (let f = 0; f < l; f++) o[f] >= r && o[f] <= n && (p += t[e.indexOf(o[f])]); return p }
const Me = {};
Me.EXC = (e, t) => { if (e = q(ve(S(e))), t = k(t), R(e, t)) return A; switch (t) {
    case 1:
      return ne.EXC(e, .25);
    case 2:
      return ne.EXC(e, .5);
    case 3:
      return ne.EXC(e, .75);
    default:
      return E } };
Me.INC = (e, t) => { if (e = q(ve(S(e))), t = k(t), R(e, t)) return A; switch (t) {
    case 1:
      return ne.INC(e, .25);
    case 2:
      return ne.INC(e, .5);
    case 3:
      return ne.INC(e, .75);
    default:
      return E } };
const yt = {};
yt.AVG = (e, t, r) => { if (e = k(e), t = q(S(t)), R(e, t)) return A;
  t = S(t), r = r || !1; const n = r ? (p, f) => p - f : (p, f) => f - p;
  t = t.sort(n); const o = t.length; let l = 0; for (let p = 0; p < o; p++) t[p] === e && l++; return l > 1 ? (2 * t.indexOf(e) + l + 1) / 2 : t.indexOf(e) + 1 };
yt.EQ = (e, t, r) => { if (e = k(e), t = q(S(t)), R(e, t)) return A;
  r = r || !1; const n = r ? (o, l) => o - l : (o, l) => l - o; return t = t.sort(n), t.indexOf(e) + 1 };

function Ci(e, t) { if (arguments.length !== 2) return L; if (t < 0) return E; if (!(e instanceof Array) || typeof t != "number") return A; if (e.length !== 0) return N.row(e, t) }

function wi(e, t) { return e = q(S(e)), t = q(S(t)), R(e, t) ? A : Math.pow(Or(e, t), 2) }

function Dn() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = N.mean(e),
    r = e.length; let n = 0; for (let o = 0; o < r; o++) n += Math.pow(e[o] - t, 3); return r * n / ((r - 1) * (r - 2) * Math.pow(N.stdev(e, !0), 3)) } Dn.P = function() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = N.mean(e),
    r = e.length; let n = 0,
    o = 0; for (let l = 0; l < r; l++) o += Math.pow(e[l] - t, 3), n += Math.pow(e[l] - t, 2); return o = o / r, n = n / r, o / Math.pow(n, 3 / 2) };

function Ai(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; const r = N.mean(t),
    n = N.mean(e),
    o = t.length; let l = 0,
    p = 0; for (let f = 0; f < o; f++) l += (t[f] - r) * (e[f] - n), p += Math.pow(t[f] - r, 2); return l / p }

function Hr(e, t) { return e = q(S(e)), t = k(t), R(e, t) ? e : e.sort((r, n) => r - n)[t - 1] }

function vi(e, t, r) { return e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : (e - t) / r }
const ee = {};
ee.P = function() { const e = Q.P.apply(this, arguments); let t = Math.sqrt(e); return isNaN(t) && (t = E), t };
ee.S = function() { const e = Q.S.apply(this, arguments); return Math.sqrt(e) };

function Ei() { const e = Ur.apply(this, arguments); return Math.sqrt(e) }

function Ri() { const e = Gr.apply(this, arguments); let t = Math.sqrt(e); return isNaN(t) && (t = E), t }

function Ti(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; const r = N.mean(t),
    n = N.mean(e),
    o = t.length; let l = 0,
    p = 0,
    f = 0; for (let h = 0; h < o; h++) l += Math.pow(e[h] - n, 2), p += (t[h] - r) * (e[h] - n), f += Math.pow(t[h] - r, 2); return Math.sqrt((l - p * p / f) / (o - 2)) } te.DIST = (e, t, r) => r !== 1 && r !== 2 ? E : r === 1 ? te.DIST.RT(e, t) : te.DIST["2T"](e, t);
te.DIST["2T"] = function(e, t) { return arguments.length !== 2 ? L : e < 0 || t < 1 ? E : typeof e != "number" || typeof t != "number" ? A : (1 - N.studentt.cdf(e, t)) * 2 };
te.DIST.RT = function(e, t) { return arguments.length !== 2 ? L : e < 0 || t < 1 ? E : typeof e != "number" || typeof t != "number" ? A : 1 - N.studentt.cdf(e, t) };
te.INV = (e, t) => (e = k(e), t = k(t), R(e, t) ? A : N.studentt.inv(e, t));
te.INV["2T"] = (e, t) => (e = k(e), t = k(t), e <= 0 || e > 1 || t < 1 ? E : R(e, t) ? A : Math.abs(N.studentt.inv(e / 2, t)));
te.TEST = (e, t) => { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; const r = N.mean(e),
    n = N.mean(t); let o = 0,
    l = 0,
    p; for (p = 0; p < e.length; p++) o += Math.pow(e[p] - r, 2); for (p = 0; p < t.length; p++) l += Math.pow(t[p] - n, 2);
  o = o / (e.length - 1), l = l / (t.length - 1); const f = Math.abs(r - n) / Math.sqrt(o / e.length + l / t.length); return te.DIST["2T"](f, e.length + t.length - 2) };

function Si(e, t, r) { if (e = q(S(e)), t = q(S(t)), r = q(S(r)), R(e, t, r)) return A; const n = Tn(e, t),
    o = n[0],
    l = n[1],
    p = []; return r.forEach(f => { p.push(o * f + l) }), p }

function Ii(e, t) { if (e = q(S(e)), t = k(t), R(e, t)) return A; const r = Oe(e.length * t, 2) / 2; return N.mean(_o(z(e.sort((n, o) => n - o), r), r)) }
const Q = {};
Q.P = function() { const e = ve(S(arguments)),
    t = e.length; let r = 0; const n = Pe(e); let o; for (let l = 0; l < t; l++) r += Math.pow(e[l] - n, 2); return o = r / t, isNaN(o) && (o = E), o };
Q.S = function() { const e = ve(S(arguments)),
    t = e.length; let r = 0; const n = Pe(e); for (let o = 0; o < t; o++) r += Math.pow(e[o] - n, 2); return r / (t - 1) };

function Ur() { const e = S(arguments),
    t = e.length; let r = 0,
    n = 0; const o = wn(e); for (let l = 0; l < t; l++) { const p = e[l];
    typeof p == "number" ? r += Math.pow(p - o, 2) : p === !0 ? r += Math.pow(1 - o, 2) : r += Math.pow(0 - o, 2), p !== null && n++ } return r / (n - 1) }

function Gr() { const e = S(arguments),
    t = e.length; let r = 0,
    n = 0; const o = wn(e); let l; for (let p = 0; p < t; p++) { const f = e[p];
    typeof f == "number" ? r += Math.pow(f - o, 2) : f === !0 ? r += Math.pow(1 - o, 2) : r += Math.pow(0 - o, 2), f !== null && n++ } return l = r / n, isNaN(l) && (l = E), l }
const Nn = {};
Nn.DIST = (e, t, r, n) => (e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : n ? 1 - Math.exp(-Math.pow(e / r, t)) : Math.pow(e, t - 1) * Math.exp(-Math.pow(e / r, t)) * t / Math.pow(r, t));
const qn = {};
qn.TEST = (e, t, r) => { if (e = q(S(e)), t = k(t), R(e, t)) return A;
  r = r || ee.S(e); const n = e.length; return 1 - ue.S.DIST((Pe(e) - t) / (r / Math.sqrt(n)), !0) };

function Di(e) { return e = k(e), e instanceof Error ? e : Math.abs(e) }

function Ni(e) { if (e = k(e), e instanceof Error) return e; let t = Math.acos(e); return isNaN(t) && (t = E), t }

function qi(e) { if (e = k(e), e instanceof Error) return e; let t = Math.log(e + Math.sqrt(e * e - 1)); return isNaN(t) && (t = E), t }

function Li(e) { return e = k(e), e instanceof Error ? e : Math.atan(1 / e) }

function Fi(e) { if (e = k(e), e instanceof Error) return e; let t = .5 * Math.log((e + 1) / (e - 1)); return isNaN(t) && (t = E), t }

function Pi(e, t, r, n) { if (e = k(e), t = k(e), R(e, t)) return A; switch (e) {
    case 1:
      return Pe(r);
    case 2:
      return ct(r);
    case 3:
      return ut(r);
    case 4:
      return Tt(r);
    case 5:
      return St(r);
    case 6:
      return It(r);
    case 7:
      return ee.S(r);
    case 8:
      return ee.P(r);
    case 9:
      return Ce(r);
    case 10:
      return Q.S(r);
    case 11:
      return Q.P(r);
    case 12:
      return Mr(r);
    case 13:
      return Be.SNGL(r);
    case 14:
      return Br(r, n);
    case 15:
      return Hr(r, n);
    case 16:
      return ne.INC(r, n);
    case 17:
      return Me.INC(r, n);
    case 18:
      return ne.EXC(r, n);
    case 19:
      return Me.EXC(r, n) } }

function Bi(e) { if (e == null) return 0; if (e instanceof Error) return e; if (!/^M*(?:D?C{0,3}|C[MD])(?:L?X{0,3}|X[CL])(?:V?I{0,3}|I[XV])$/.test(e)) return A; let t = 0; return e.replace(/[MDLV]|C[MD]?|X[CL]?|I[XV]?/g, r => { t += { M: 1e3, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 } [r] }), t }

function Mi(e) { if (e = k(e), e instanceof Error) return e; let t = Math.asin(e); return isNaN(t) && (t = E), t }

function Oi(e) { return e = k(e), e instanceof Error ? e : Math.log(e + Math.sqrt(e * e + 1)) }

function Hi(e) { return e = k(e), e instanceof Error ? e : Math.atan(e) }

function Ui(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || Math.atan2(e, t) }

function Gi(e) { if (e = k(e), e instanceof Error) return e; let t = Math.log((1 + e) / (1 - e)) / 2; return isNaN(t) && (t = E), t }

function zi(e, t, r) { e = k(e), t = k(t), r = k(r); const n = P(e, t, r); if (n) return n; if (t === 0) return E; const o = e.toString(t); return new Array(Math.max(r + 1 - o.length, 0)).join("0") + o }

function Te(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || (t === 0 ? 0 : e > 0 && t < 0 ? E : Math.ceil(e / t) * t) } Te.MATH = (e, t, r = 0) => { t === void 0 && (t = e > 0 ? 1 : -1), e = k(e), t = k(t), r = k(r); const n = P(e, t, r); return n || (t === 0 ? 0 : (t = Math.abs(t), r === 0 || e > 0 ? Math.ceil(e / t) * t : Math.floor(e / t) * t)) };
Te.PRECISE = (e, t) => Te.MATH(e, t);

function Ze(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || (e < t ? E : ke(e) / (ke(t) * ke(e - t))) }

function $i(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || (e < t ? E : e === 0 && t === 0 ? 1 : Ze(e + t - 1, e - 1)) }

function Vi(e) { return e = k(e), e instanceof Error ? e : Math.cos(e) }

function Wi(e) { return e = k(e), e instanceof Error ? e : (Math.exp(e) + Math.exp(-e)) / 2 }

function Yi(e) { return e = k(e), e instanceof Error ? e : e === 0 ? K : 1 / Math.tan(e) }

function Ki(e) { if (e = k(e), e instanceof Error) return e; if (e === 0) return K; const t = Math.exp(2 * e); return (t + 1) / (t - 1) }

function Ji(e) { return e = k(e), e instanceof Error ? e : e === 0 ? K : 1 / Math.sin(e) }

function Zi(e) { return e = k(e), e instanceof Error ? e : e === 0 ? K : 2 / (Math.exp(e) - Math.exp(-e)) }

function Xi(e, t) { if (arguments.length < 2) return L;
  e = e || "0", t = k(t); const r = P(e, t); if (r) return r; if (t === 0) return E; const n = parseInt(e, t); return isNaN(n) ? E : n }

function Qi(e) { return e = k(e), e instanceof Error ? e : e * 180 / Math.PI }

function ji(e) { return e = k(e), e instanceof Error ? e : Te.MATH(e, -2, -1) }

function _i(e) { return arguments.length < 1 ? L : arguments.length > 1 ? kn : (e = k(e), e instanceof Error || (e = Math.exp(e)), e) }
const kt = [];

function ke(e) { if (e = k(e), e instanceof Error) return e; const t = Math.floor(e); return t === 0 || t === 1 ? 1 : (kt[t] > 0 || (kt[t] = ke(t - 1) * t), kt[t]) }

function zr(e) { if (e = k(e), e instanceof Error) return e; const t = Math.floor(e); return t <= 0 ? 1 : t * zr(t - 2) }

function Oe(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || (t ? e > 0 && t < 0 ? E : Math.floor(e / t) * t : K) } Oe.MATH = (e, t = 1, r = 0) => { e = k(e), t = k(t), r = k(r); const n = P(e, t, r); return n || (t === 0 ? 0 : (t = Math.abs(t), r === 0 || e > 0 ? Math.floor(e / t) * t : Math.ceil(e / t) * t)) };
Oe.PRECISE = (e, t) => Oe.MATH(e, t);

function el() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = e.length,
    r = e[0]; let n = r < 0 ? -r : r; for (let o = 1; o < t; o++) { const l = e[o]; let p = l < 0 ? -l : l; for (; n && p;) n > p ? n %= p : p %= n;
    n += p } return n }

function tl(e) { return e = k(e), e instanceof Error ? e : Math.floor(e) }
const nl = { CEILING: Te };

function rl() { const e = q(S(arguments)); if (e instanceof Error) return e; for (var t, r, n, o, l = 1;
    (n = e.pop()) !== void 0;) { if (n === 0) return 0; for (; n > 1;) { if (n % 2) { for (t = 3, r = Math.floor(Math.sqrt(n)); t <= r && n % t; t += 2);
        o = t <= r ? t : n } else o = 2; for (n /= o, l *= o, t = e.length; t; e[--t] % o === 0 && (e[t] /= o) === 1 && e.splice(t, 1)); } } return l }

function ol(e) { return e = k(e), e instanceof Error ? e : e === 0 ? E : Math.log(e) }

function al(e, t) { e = k(e), t = t ? k(t) : 10; const r = P(e, t); return r || (e === 0 || t === 0 ? E : Math.log(e) / Math.log(t)) }

function il(e) { return e = k(e), e instanceof Error ? e : e === 0 ? E : Math.log(e) / Math.log(10) }

function ll(e, t) { return !Array.isArray(e) || !Array.isArray(t) || e.some(n => !n.length) || t.some(n => !n.length) || an(e).some(n => typeof n != "number") || an(t).some(n => typeof n != "number") || e[0].length !== t.length ? A : Array(e.length).fill(0).map(() => Array(t[0].length).fill(0)).map((n, o) => n.map((l, p) => e[o].reduce((f, h, s) => f + h * t[s][p], 0))) }

function sl(e, t) { e = k(e), t = k(t); const r = P(e, t); if (r) return r; if (t === 0) return K; let n = Math.abs(e % t); return n = e < 0 ? t - n : n, t > 0 ? n : -n }

function pl(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || (e * t === 0 ? 0 : e * t < 0 ? E : Math.round(e / t) * t) }

function cl() { const e = q(S(arguments)); if (e instanceof Error) return e; let t = 0,
    r = 1; for (let n = 0; n < e.length; n++) t += e[n], r *= ke(e[n]); return ke(t) / r }

function ul(e) { return arguments.length > 1 ? L : (e = parseInt(e), !e || e <= 0 ? A : Array(e).fill(0).map(() => Array(e).fill(0)).map((t, r) => (t[r] = 1, t))) }

function fl(e) { if (e = k(e), e instanceof Error) return e; let t = Math.ceil(Math.abs(e)); return t = t & 1 ? t : t + 1, e >= 0 ? t : -t }

function dl() { return Math.PI }

function $r(e, t) { e = k(e), t = k(t); const r = P(e, t); if (r) return r; if (e === 0 && t === 0) return E; const n = Math.pow(e, t); return isNaN(n) ? E : n }

function It() { const t = S(arguments).filter(o => o != null); if (t.length === 0) return 0; const r = q(t); if (r instanceof Error) return r; let n = 1; for (let o = 0; o < r.length; o++) n *= r[o]; return n }

function hl(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || parseInt(e / t, 10) }

function gl(e) { return e = k(e), e instanceof Error ? e : e * Math.PI / 180 }

function yl() { return Math.random() }

function ml(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || e + Math.ceil((t - e + 1) * Math.random()) - 1 }

function xl(e) { if (e = k(e), e instanceof Error) return e; const t = String(e).split(""),
    r = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM", "", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC", "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"]; let n = "",
    o = 3; for (; o--;) n = (r[+t.pop() + o * 10] || "") + n; return new Array(+t.join("") + 1).join("M") + n }

function Ln(e, t, r) { e = k(e), t = k(t); const n = P(e, t); if (n) return n; const o = e >= 0 ? 1 : -1; let p = (Math.abs(e) + "e" + t).split("e"); return p = (r(p[0] + "e" + p[1]) + "e" + -t).split("e"), +(p[0] + "e" + p[1]) * o }

function Vr(e, t) { return Ln(e, t, Math.round) }

function kl(e, t) { return Ln(e, t, Math.floor) }

function bl(e, t) { return Ln(e, t, Math.ceil) }

function Cl(e) { return e = k(e), e instanceof Error ? e : 1 / Math.cos(e) }

function wl(e) { return e = k(e), e instanceof Error ? e : 2 / (Math.exp(e) + Math.exp(-e)) }

function Al(e, t, r, n) { if (e = k(e), t = k(t), r = k(r), n = q(n), R(e, t, r, n)) return A; let o = n[0] * Math.pow(e, t); for (let l = 1; l < n.length; l++) o += n[l] * Math.pow(e, t + l * r); return o }

function vl(e) { return e = k(e), e instanceof Error ? e : e < 0 ? -1 : e === 0 ? 0 : 1 }

function El(e) { return e = k(e), e instanceof Error ? e : Math.sin(e) }

function Rl(e) { return e = k(e), e instanceof Error ? e : (Math.exp(e) - Math.exp(-e)) / 2 }

function Tl(e) { return e = k(e), e instanceof Error ? e : e < 0 ? E : Math.sqrt(e) }

function Sl(e) { return e = k(e), e instanceof Error ? e : Math.sqrt(e * Math.PI) }

function Il(e, t) { if (e = k(e), e instanceof Error) return e; switch (e) {
    case 1:
      return Pe(t);
    case 2:
      return ct(t);
    case 3:
      return ut(t);
    case 4:
      return Tt(t);
    case 5:
      return St(t);
    case 6:
      return It(t);
    case 7:
      return ee.S(t);
    case 8:
      return ee.P(t);
    case 9:
      return Ce(t);
    case 10:
      return Q.S(t);
    case 11:
      return Q.P(t);
    case 101:
      return Pe(t);
    case 102:
      return ct(t);
    case 103:
      return ut(t);
    case 104:
      return Tt(t);
    case 105:
      return St(t);
    case 106:
      return It(t);
    case 107:
      return ee.S(t);
    case 108:
      return ee.P(t);
    case 109:
      return Ce(t);
    case 110:
      return Q.S(t);
    case 111:
      return Q.P(t) } }

function Ce() { let e = 0; return J(ft(arguments), t => { if (e instanceof Error) return !1; if (t instanceof Error) e = t;
    else if (typeof t == "number") e += t;
    else if (typeof t == "string") { const r = parseFloat(t);!isNaN(r) && (e += r) } else if (Array.isArray(t)) { const r = Ce.apply(null, t);
      r instanceof Error ? e = r : e += r } }), e }

function Dl(e, t, r) { if (e = S(e), r = r ? S(r) : e, e instanceof Error) return e; if (t == null || t instanceof Error) return 0; let n = 0; const o = t === "*",
    l = o ? null : _e(t + ""); for (let p = 0; p < e.length; p++) { const f = e[p],
      h = r[p]; if (o) n += f;
    else { const s = [xe(f, Ie)].concat(l);
      n += et(s) ? h : 0 } } return n }

function Nl() { const e = ft(arguments);
  e[0] = Bt(S(e[0])); const t = Ot(...e); return Ce(t) }

function ql() { if (!arguments || arguments.length === 0) return A; const e = arguments.length + 1; let t = 0,
    r, n, o, l; for (let p = 0; p < arguments[0].length; p++)
    if (arguments[0][p] instanceof Array)
      for (let f = 0; f < arguments[0][p].length; f++) { for (r = 1, n = 1; n < e; n++) { const h = arguments[n - 1][p][f]; if (h instanceof Error) return h; if (l = k(h), l instanceof Error) return l;
          r *= l } t += r } else { for (r = 1, n = 1; n < e; n++) { const f = arguments[n - 1][p]; if (f instanceof Error) return f; if (o = k(f), o instanceof Error) return o;
          r *= o } t += r }
  return t }

function Ll() { const e = q(S(arguments)); if (e instanceof Error) return e; let t = 0; const r = e.length; for (let n = 0; n < r; n++) t += Ut(e[n]) ? e[n] * e[n] : 0; return t }

function Fl(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; let r = 0; for (let n = 0; n < e.length; n++) r += e[n] * e[n] - t[n] * t[n]; return r }

function Pl(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; let r = 0;
  e = q(S(e)), t = q(S(t)); for (let n = 0; n < e.length; n++) r += e[n] * e[n] + t[n] * t[n]; return r }

function Bl(e, t) { if (e = q(S(e)), t = q(S(t)), R(e, t)) return A; let r = 0;
  e = S(e), t = S(t); for (let n = 0; n < e.length; n++) r += Math.pow(e[n] - t[n], 2); return r }

function Ml(e) { return e = k(e), e instanceof Error ? e : Math.tan(e) }

function Ol(e) { if (e = k(e), e instanceof Error) return e; const t = Math.exp(2 * e); return (t - 1) / (t + 1) }

function Hl(e, t) { e = k(e), t = k(t); const r = P(e, t); return r || (e > 0 ? 1 : -1) * Math.floor(Math.abs(e) * Math.pow(10, t)) / Math.pow(10, t) }

function Ul(e, t) { if (arguments.length !== 2) return L;
  e = k(e), t = k(t); const r = P(e, t); return r || e + t }

function Gl(e, t) { if (arguments.length !== 2) return L;
  e = k(e), t = k(t); const r = P(e, t); return r || (t === 0 ? K : e / t) }

function zl(e, t) { return arguments.length !== 2 ? L : e instanceof Error ? e : t instanceof Error ? t : (e === null && (e = void 0), t === null && (t = void 0), e === t) }

function $l(e, t) { if (arguments.length !== 2) return L; if (e instanceof Error) return e; if (t instanceof Error) return t;
  Mt(e, t) ? (e = V(e), t = V(t)) : (e = k(e), t = k(t)); const r = P(e, t); return r || e > t }

function Vl(e, t) { if (arguments.length !== 2) return L;
  Mt(e, t) ? (e = V(e), t = V(t)) : (e = k(e), t = k(t)); const r = P(e, t); return r || e >= t }

function Wl(e, t) { if (arguments.length !== 2) return L;
  Mt(e, t) ? (e = V(e), t = V(t)) : (e = k(e), t = k(t)); const r = P(e, t); return r || e < t }

function Yl(e, t) { if (arguments.length !== 2) return L;
  Mt(e, t) ? (e = V(e), t = V(t)) : (e = k(e), t = k(t)); const r = P(e, t); return r || e <= t }

function Kl(e, t) { if (arguments.length !== 2) return L;
  e = k(e), t = k(t); const r = P(e, t); return r || e - t }

function Jl(e, t) { if (arguments.length !== 2) return L;
  e = k(e), t = k(t); const r = P(e, t); return r || e * t }

function Zl(e, t) { return arguments.length !== 2 ? L : e instanceof Error ? e : t instanceof Error ? t : (e === null && (e = void 0), t === null && (t = void 0), e !== t) }

function Xl(e, t) { return arguments.length !== 2 ? L : $r(e, t) }
var Ql = Object.freeze({ __proto__: null, ADD: Ul, DIVIDE: Gl, EQ: zl, GT: $l, GTE: Vl, LT: Wl, LTE: Yl, MINUS: Kl, MULTIPLY: Jl, NE: Zl, POW: Xl });
const jl = [void 0, 0, 1, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, 1, 2, 3, 4, 5, 6, 0],
  _l = [
    [],
    [1, 2, 3, 4, 5, 6, 7],
    [7, 1, 2, 3, 4, 5, 6],
    [6, 0, 1, 2, 3, 4, 5],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [7, 1, 2, 3, 4, 5, 6],
    [6, 7, 1, 2, 3, 4, 5],
    [5, 6, 7, 1, 2, 3, 4],
    [4, 5, 6, 7, 1, 2, 3],
    [3, 4, 5, 6, 7, 1, 2],
    [2, 3, 4, 5, 6, 7, 1],
    [1, 2, 3, 4, 5, 6, 7]
  ],
  Dt = [
    [],
    [6, 0],
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6], void 0, void 0, void 0, [0, 0],
    [1, 1],
    [2, 2],
    [3, 3],
    [4, 4],
    [5, 5],
    [6, 6]
  ];

function es(e, t, r) { let n; return e = k(e), t = k(t), r = k(r), R(e, t, r) ? n = A : (n = new Date(e, t - 1, r), n.getFullYear() < 0 && (n = E)), Ae ? be(n) : n }

function Re(e, t, r) { r = r.toUpperCase(), e = B(e), t = B(t); const n = e.getFullYear(),
    o = e.getMonth(),
    l = e.getDate(),
    p = t.getFullYear(),
    f = t.getMonth(),
    h = t.getDate(); let s; switch (r) {
    case "Y":
      s = Math.floor(Fn(e, t)); break;
    case "D":
      s = Fe(t, e); break;
    case "M":
      s = f - o + 12 * (p - n), h < l && s--; break;
    case "MD":
      l <= h ? s = h - l : (f === 0 ? (e.setFullYear(p - 1), e.setMonth(12)) : (e.setFullYear(p), e.setMonth(f - 1)), s = Fe(t, e)); break;
    case "YM":
      s = f - o + 12 * (p - n), h < l && s--, s = s % 12; break;
    case "YD":
      f > o || f === o && h < l ? e.setFullYear(p) : e.setFullYear(p - 1), s = Fe(t, e); break } return s }

function ts(e) { if (typeof e != "string") return A; const t = Date.parse(e); if (isNaN(t)) return A; const r = new Date(e); return Ae ? be(r) : r }

function ns(e) { const t = B(e); return t instanceof Error ? t : t.getDate() }

function Nt(e) { const t = new Date(e); return t.setHours(0, 0, 0, 0), t }

function Fe(e, t) { return e = B(e), t = B(t), e instanceof Error ? e : t instanceof Error ? t : be(Nt(e)) - be(Nt(t)) }

function Se(e, t, r) { if (r = bn(r || "false"), e = B(e), t = B(t), e instanceof Error) return e; if (t instanceof Error) return t; if (r instanceof Error) return r; const n = e.getMonth(); let o = t.getMonth(),
    l, p; if (r) l = e.getDate() === 31 ? 30 : e.getDate(), p = t.getDate() === 31 ? 30 : t.getDate();
  else { const f = new Date(e.getFullYear(), n + 1, 0).getDate(),
      h = new Date(t.getFullYear(), o + 1, 0).getDate();
    l = e.getDate() === f ? 30 : e.getDate(), t.getDate() === h ? l < 30 ? (o++, p = 1) : p = 30 : p = t.getDate() } return 360 * (t.getFullYear() - e.getFullYear()) + 30 * (o - n) + (p - l) }

function rs(e, t) { if (e = B(e), e instanceof Error) return e; if (isNaN(t)) return A; let r = e.getDate();
  e.setDate(1), t = parseInt(t, 10), e.setMonth(e.getMonth() + t); let n = e.getMonth(); if (r > 28) { let o = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][n],
      l = e.getFullYear();
    n === 1 && (l % 4 === 0 && l % 100 !== 0 || l % 400 === 0) && (o = 29), r = Math.min(r, o) } return e.setDate(r), Ae ? be(e) : e }

function os(e, t) { if (e = B(e), e instanceof Error) return e; if (isNaN(t)) return A;
  t = parseInt(t, 10); const r = new Date(e.getFullYear(), e.getMonth() + t + 1, 0); return Ae ? be(r) : r }

function as(e) { return e = B(e), e instanceof Error ? e : e.getHours() }

function Wr(e) { if (e = B(e), e instanceof Error) return e;
  e = Nt(e), e.setDate(e.getDate() + 4 - (e.getDay() || 7)); const t = new Date(e.getFullYear(), 0, 1); return Math.ceil(((e - t) / 864e5 + 1) / 7) }

function is(e) { return e = B(e), e instanceof Error ? e : e.getMinutes() }

function ls(e) { return e = B(e), e instanceof Error ? e : e.getMonth() + 1 }

function Gt(e, t, r) { return Gt.INTL(e, t, 1, r) } Gt.INTL = (e, t, r, n) => { if (e = B(e), e instanceof Error) return e; if (t = B(t), t instanceof Error) return t; let o = !1; const l = [],
    p = [1, 2, 3, 4, 5, 6, 0],
    f = new RegExp("^[0|1]{7}$"); if (r === void 0) r = Dt[1];
  else if (typeof r == "string" && f.test(r)) { o = !0, r = r.split(""); for (let i = 0; i < r.length; i++) r[i] === "1" && l.push(p[i]) } else r = Dt[r]; if (!(r instanceof Array)) return A;
  n === void 0 ? n = [] : n instanceof Array || (n = [n]); for (let i = 0; i < n.length; i++) { const c = B(n[i]); if (c instanceof Error) return c;
    n[i] = c } const h = Math.round((t - e) / (1e3 * 60 * 60 * 24)) + 1; let s = h; const a = e; for (let i = 0; i < h; i++) { const c = new Date().getTimezoneOffset() > 0 ? a.getUTCDay() : a.getDay(); let u = o ? l.includes(c) : c === r[0] || c === r[1]; for (let d = 0; d < n.length; d++) { const g = n[d]; if (g.getDate() === a.getDate() && g.getMonth() === a.getMonth() && g.getFullYear() === a.getFullYear()) { u = !0; break } } u && s--, a.setDate(a.getDate() + 1) } return s };

function ss() { return Ae ? be(new Date) : new Date }

function ps(e) { return e = B(e), e instanceof Error ? e : e.getSeconds() }

function cs(e, t, r) { return e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : e < 0 || t < 0 || r < 0 ? E : (3600 * e + 60 * t + r) / 86400 }

function us(e) { return e = B(e), e instanceof Error ? e : (3600 * e.getHours() + 60 * e.getMinutes() + e.getSeconds()) / 86400 }

function fs() { const e = Nt(new Date); return Ae ? be(e) : e }

function ds(e, t) { if (e = B(e), e instanceof Error) return e;
  t === void 0 && (t = 1); const r = e.getDay(); return _l[t][r] }

function hs(e, t) { if (e = B(e), e instanceof Error) return e; if (t === void 0 && (t = 1), t === 21) return Wr(e); const r = jl[t]; let n = new Date(e.getFullYear(), 0, 1); const o = n.getDay() < r ? 1 : 0; return n -= Math.abs(n.getDay() - r) * 24 * 60 * 60 * 1e3, Math.floor((e - n) / (1e3 * 60 * 60 * 24) / 7 + 1) + o }

function zt(e, t, r) { return zt.INTL(e, t, 1, r) } zt.INTL = (e, t, r, n) => { if (e = B(e), e instanceof Error) return e; if (t = k(t), t instanceof Error) return t; if (r === void 0 ? r = Dt[1] : r = Dt[r], !(r instanceof Array)) return A;
  n === void 0 ? n = [] : n instanceof Array || (n = [n]); for (let p = 0; p < n.length; p++) { const f = B(n[p]); if (f instanceof Error) return f;
    n[p] = f } let o = 0; const l = Math.sign(t); for (; o < t * l;) { e.setDate(e.getDate() + l); const p = e.getDay(); if (!(p === r[0] || p === r[1])) { for (let f = 0; f < n.length; f++) { const h = n[f]; if (h.getDate() === e.getDate() && h.getMonth() === e.getMonth() && h.getFullYear() === e.getFullYear()) { o--; break } } o++ } } return e.getFullYear() < 1900 ? A : e };

function gs(e) { return e = B(e), e instanceof Error ? e : e.getFullYear() }

function Xt(e) { return new Date(e, 1, 29).getMonth() === 1 }

function bt(e, t) { return Math.ceil((t - e) / 1e3 / 60 / 60 / 24) }

function Fn(e, t, r) { if (e = B(e), e instanceof Error) return e; if (t = B(t), t instanceof Error) return t;
  r = r || 0; let n = e.getDate(); const o = e.getMonth() + 1,
    l = e.getFullYear(); let p = t.getDate(); const f = t.getMonth() + 1,
    h = t.getFullYear(); switch (r) {
    case 0:
      return n === 31 && p === 31 ? (n = 30, p = 30) : n === 31 ? n = 30 : n === 30 && p === 31 && (p = 30), (p + f * 30 + h * 360 - (n + o * 30 + l * 360)) / 360;
    case 1: { const s = (d, g) => { const y = d.getFullYear(),
          x = new Date(y, 2, 1); if (Xt(y) && d < x && g >= x) return !0; const b = g.getFullYear(),
          m = new Date(b, 2, 1); return Xt(b) && g >= m && d < m }; let a = 365; if (l === h || l + 1 === h && (o > f || o === f && n >= p)) return (l === h && Xt(l) || s(e, t) || f === 1 && p === 29) && (a = 366), bt(e, t) / a; const i = h - l + 1,
        u = (new Date(h + 1, 0, 1) - new Date(l, 0, 1)) / 1e3 / 60 / 60 / 24 / i; return bt(e, t) / u }
    case 2:
      return bt(e, t) / 360;
    case 3:
      return bt(e, t) / 365;
    case 4:
      return (p + f * 30 + h * 360 - (n + o * 30 + l * 360)) / 360 } }

function Pn(e) { return /^[01]{1,10}$/.test(e) }

function ys(e, t) { return e = k(e), t = k(t), R(e, t) ? A : Ft.besseli(e, t) }

function ms(e, t) { return e = k(e), t = k(t), R(e, t) ? A : Ft.besselj(e, t) }

function xs(e, t) { return e = k(e), t = k(t), R(e, t) ? A : Ft.besselk(e, t) }

function ks(e, t) { return e = k(e), t = k(t), R(e, t) ? A : Ft.bessely(e, t) }

function bs(e) { if (!Pn(e)) return E; const t = parseInt(e, 2),
    r = e.toString(); return r.length === 10 && r.substring(0, 1) === "1" ? parseInt(r.substring(1), 2) - 512 : t }

function Cs(e, t) { if (!Pn(e)) return E; const r = e.toString(); if (r.length === 10 && r.substring(0, 1) === "1") return (0xfffffffe00 + parseInt(r.substring(1), 2)).toString(16); const n = parseInt(e, 2).toString(16); return t === void 0 ? n : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= n.length ? re("0", t - n.length) + n : E) }

function ws(e, t) { if (!Pn(e)) return E; const r = e.toString(); if (r.length === 10 && r.substring(0, 1) === "1") return (1073741312 + parseInt(r.substring(1), 2)).toString(8); const n = parseInt(e, 2).toString(8); return t === void 0 ? n : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= n.length ? re("0", t - n.length) + n : E) }

function As(e, t) { return e = k(e), t = k(t), R(e, t) ? A : e < 0 || t < 0 || Math.floor(e) !== e || Math.floor(t) !== t || e > 0xffffffffffff || t > 0xffffffffffff ? E : e & t }

function vs(e, t) { return e = k(e), t = k(t), R(e, t) ? A : e < 0 || Math.floor(e) !== e || e > 0xffffffffffff || Math.abs(t) > 53 ? E : t >= 0 ? e << t : e >> -t }

function Es(e, t) { return e = k(e), t = k(t), R(e, t) ? A : e < 0 || t < 0 || Math.floor(e) !== e || Math.floor(t) !== t || e > 0xffffffffffff || t > 0xffffffffffff ? E : e | t }

function Rs(e, t) { return e = k(e), t = k(t), R(e, t) ? A : e < 0 || Math.floor(e) !== e || e > 0xffffffffffff || Math.abs(t) > 53 ? E : t >= 0 ? e >> t : e << -t }

function Ts(e, t) { return e = k(e), t = k(t), R(e, t) ? A : e < 0 || t < 0 || Math.floor(e) !== e || Math.floor(t) !== t || e > 0xffffffffffff || t > 0xffffffffffff ? E : e ^ t }

function Z(e, t, r) { if (e = k(e), t = k(t), R(e, t)) return e; if (r = r === void 0 ? "i" : r, r !== "i" && r !== "j") return A; if (e === 0 && t === 0) return 0; if (e === 0) return t === 1 ? r : t.toString() + r; if (t === 0) return e.toString(); { const n = t > 0 ? "+" : ""; return e.toString() + n + (t === 1 ? r : t.toString() + r) } }

function Ss(e, t, r) { if (e = k(e), e instanceof Error) return e; const n = [
      ["a.u. of action", "?", null, "action", !1, !1, 105457168181818e-48],
      ["a.u. of charge", "e", null, "electric_charge", !1, !1, 160217653141414e-33],
      ["a.u. of energy", "Eh", null, "energy", !1, !1, 435974417757576e-32],
      ["a.u. of length", "a?", null, "length", !1, !1, 529177210818182e-25],
      ["a.u. of mass", "m?", null, "mass", !1, !1, 910938261616162e-45],
      ["a.u. of time", "?/Eh", null, "time", !1, !1, 241888432650516e-31],
      ["admiralty knot", "admkn", null, "speed", !1, !0, .514773333],
      ["ampere", "A", null, "electric_current", !0, !1, 1],
      ["ampere per meter", "A/m", null, "magnetic_field_intensity", !0, !1, 1],
      ["ångström", "Å", ["ang"], "length", !1, !0, 1e-10],
      ["are", "ar", null, "area", !1, !0, 100],
      ["astronomical unit", "ua", null, "length", !1, !1, 149597870691667e-25],
      ["bar", "bar", null, "pressure", !1, !1, 1e5],
      ["barn", "b", null, "area", !1, !1, 1e-28],
      ["becquerel", "Bq", null, "radioactivity", !0, !1, 1],
      ["bit", "bit", ["b"], "information", !1, !0, 1],
      ["btu", "BTU", ["btu"], "energy", !1, !0, 1055.05585262],
      ["byte", "byte", null, "information", !1, !0, 8],
      ["candela", "cd", null, "luminous_intensity", !0, !1, 1],
      ["candela per square metre", "cd/m?", null, "luminance", !0, !1, 1],
      ["coulomb", "C", null, "electric_charge", !0, !1, 1],
      ["cubic ångström", "ang3", ["ang^3"], "volume", !1, !0, 1e-30],
      ["cubic foot", "ft3", ["ft^3"], "volume", !1, !0, .028316846592],
      ["cubic inch", "in3", ["in^3"], "volume", !1, !0, 16387064e-12],
      ["cubic light-year", "ly3", ["ly^3"], "volume", !1, !0, 846786664623715e-61],
      ["cubic metre", "m3", ["m^3"], "volume", !0, !0, 1],
      ["cubic mile", "mi3", ["mi^3"], "volume", !1, !0, 416818182544058e-5],
      ["cubic nautical mile", "Nmi3", ["Nmi^3"], "volume", !1, !0, 6352182208],
      ["cubic Pica", "Pica3", ["Picapt3", "Pica^3", "Picapt^3"], "volume", !1, !0, 758660370370369e-22],
      ["cubic yard", "yd3", ["yd^3"], "volume", !1, !0, .764554857984],
      ["cup", "cup", null, "volume", !1, !0, .0002365882365],
      ["dalton", "Da", ["u"], "mass", !1, !1, 166053886282828e-41],
      ["day", "d", ["day"], "time", !1, !0, 86400],
      ["degree", "°", null, "angle", !1, !1, .0174532925199433],
      ["degrees Rankine", "Rank", null, "temperature", !1, !0, .555555555555556],
      ["dyne", "dyn", ["dy"], "force", !1, !0, 1e-5],
      ["electronvolt", "eV", ["ev"], "energy", !1, !0, 1.60217656514141],
      ["ell", "ell", null, "length", !1, !0, 1.143],
      ["erg", "erg", ["e"], "energy", !1, !0, 1e-7],
      ["farad", "F", null, "electric_capacitance", !0, !1, 1],
      ["fluid ounce", "oz", null, "volume", !1, !0, 295735295625e-16],
      ["foot", "ft", null, "length", !1, !0, .3048],
      ["foot-pound", "flb", null, "energy", !1, !0, 1.3558179483314],
      ["gal", "Gal", null, "acceleration", !1, !1, .01],
      ["gallon", "gal", null, "volume", !1, !0, .003785411784],
      ["gauss", "G", ["ga"], "magnetic_flux_density", !1, !0, 1],
      ["grain", "grain", null, "mass", !1, !0, 647989e-10],
      ["gram", "g", null, "mass", !1, !0, .001],
      ["gray", "Gy", null, "absorbed_dose", !0, !1, 1],
      ["gross registered ton", "GRT", ["regton"], "volume", !1, !0, 2.8316846592],
      ["hectare", "ha", null, "area", !1, !0, 1e4],
      ["henry", "H", null, "inductance", !0, !1, 1],
      ["hertz", "Hz", null, "frequency", !0, !1, 1],
      ["horsepower", "HP", ["h"], "power", !1, !0, 745.69987158227],
      ["horsepower-hour", "HPh", ["hh", "hph"], "energy", !1, !0, 2684519538e-3],
      ["hour", "h", ["hr"], "time", !1, !0, 3600],
      ["imperial gallon (U.K.)", "uk_gal", null, "volume", !1, !0, .00454609],
      ["imperial hundredweight", "lcwt", ["uk_cwt", "hweight"], "mass", !1, !0, 50.802345],
      ["imperial quart (U.K)", "uk_qt", null, "volume", !1, !0, .0011365225],
      ["imperial ton", "brton", ["uk_ton", "LTON"], "mass", !1, !0, 1016.046909],
      ["inch", "in", null, "length", !1, !0, .0254],
      ["international acre", "uk_acre", null, "area", !1, !0, 4046.8564224],
      ["IT calorie", "cal", null, "energy", !1, !0, 4.1868],
      ["joule", "J", null, "energy", !0, !0, 1],
      ["katal", "kat", null, "catalytic_activity", !0, !1, 1],
      ["kelvin", "K", ["kel"], "temperature", !0, !0, 1],
      ["kilogram", "kg", null, "mass", !0, !0, 1],
      ["knot", "kn", null, "speed", !1, !0, .514444444444444],
      ["light-year", "ly", null, "length", !1, !0, 9460730472580800],
      ["litre", "L", ["l", "lt"], "volume", !1, !0, .001],
      ["lumen", "lm", null, "luminous_flux", !0, !1, 1],
      ["lux", "lx", null, "illuminance", !0, !1, 1],
      ["maxwell", "Mx", null, "magnetic_flux", !1, !1, 1e-18],
      ["measurement ton", "MTON", null, "volume", !1, !0, 1.13267386368],
      ["meter per hour", "m/h", ["m/hr"], "speed", !1, !0, .00027777777777778],
      ["meter per second", "m/s", ["m/sec"], "speed", !0, !0, 1],
      ["meter per second squared", "m?s??", null, "acceleration", !0, !1, 1],
      ["parsec", "pc", ["parsec"], "length", !1, !0, 0x6da012f958ee1c],
      ["meter squared per second", "m?/s", null, "kinematic_viscosity", !0, !1, 1],
      ["metre", "m", null, "length", !0, !0, 1],
      ["miles per hour", "mph", null, "speed", !1, !0, .44704],
      ["millimetre of mercury", "mmHg", null, "pressure", !1, !1, 133.322],
      ["minute", "?", null, "angle", !1, !1, .000290888208665722],
      ["minute", "min", ["mn"], "time", !1, !0, 60],
      ["modern teaspoon", "tspm", null, "volume", !1, !0, 5e-6],
      ["mole", "mol", null, "amount_of_substance", !0, !1, 1],
      ["morgen", "Morgen", null, "area", !1, !0, 2500],
      ["n.u. of action", "?", null, "action", !1, !1, 105457168181818e-48],
      ["n.u. of mass", "m?", null, "mass", !1, !1, 910938261616162e-45],
      ["n.u. of speed", "c?", null, "speed", !1, !1, 299792458],
      ["n.u. of time", "?/(me?c??)", null, "time", !1, !1, 128808866778687e-35],
      ["nautical mile", "M", ["Nmi"], "length", !1, !0, 1852],
      ["newton", "N", null, "force", !0, !0, 1],
      ["œrsted", "Oe ", null, "magnetic_field_intensity", !1, !1, 79.5774715459477],
      ["ohm", "Ω", null, "electric_resistance", !0, !1, 1],
      ["ounce mass", "ozm", null, "mass", !1, !0, .028349523125],
      ["pascal", "Pa", null, "pressure", !0, !1, 1],
      ["pascal second", "Pa?s", null, "dynamic_viscosity", !0, !1, 1],
      ["pferdestärke", "PS", null, "power", !1, !0, 735.49875],
      ["phot", "ph", null, "illuminance", !1, !1, 1e-4],
      ["pica (1/6 inch)", "pica", null, "length", !1, !0, .00035277777777778],
      ["pica (1/72 inch)", "Pica", ["Picapt"], "length", !1, !0, .00423333333333333],
      ["poise", "P", null, "dynamic_viscosity", !1, !1, .1],
      ["pond", "pond", null, "force", !1, !0, .00980665],
      ["pound force", "lbf", null, "force", !1, !0, 4.4482216152605],
      ["pound mass", "lbm", null, "mass", !1, !0, .45359237],
      ["quart", "qt", null, "volume", !1, !0, .000946352946],
      ["radian", "rad", null, "angle", !0, !1, 1],
      ["second", "?", null, "angle", !1, !1, 484813681109536e-20],
      ["second", "s", ["sec"], "time", !0, !0, 1],
      ["short hundredweight", "cwt", ["shweight"], "mass", !1, !0, 45.359237],
      ["siemens", "S", null, "electrical_conductance", !0, !1, 1],
      ["sievert", "Sv", null, "equivalent_dose", !0, !1, 1],
      ["slug", "sg", null, "mass", !1, !0, 14.59390294],
      ["square ångström", "ang2", ["ang^2"], "area", !1, !0, 1e-20],
      ["square foot", "ft2", ["ft^2"], "area", !1, !0, .09290304],
      ["square inch", "in2", ["in^2"], "area", !1, !0, 64516e-8],
      ["square light-year", "ly2", ["ly^2"], "area", !1, !0, 895054210748189e17],
      ["square meter", "m?", null, "area", !0, !0, 1],
      ["square mile", "mi2", ["mi^2"], "area", !1, !0, 2589988110336e-6],
      ["square nautical mile", "Nmi2", ["Nmi^2"], "area", !1, !0, 3429904],
      ["square Pica", "Pica2", ["Picapt2", "Pica^2", "Picapt^2"], "area", !1, !0, 1792111111111e-17],
      ["square yard", "yd2", ["yd^2"], "area", !1, !0, .83612736],
      ["statute mile", "mi", null, "length", !1, !0, 1609.344],
      ["steradian", "sr", null, "solid_angle", !0, !1, 1],
      ["stilb", "sb", null, "luminance", !1, !1, 1e-4],
      ["stokes", "St", null, "kinematic_viscosity", !1, !1, 1e-4],
      ["stone", "stone", null, "mass", !1, !0, 6.35029318],
      ["tablespoon", "tbs", null, "volume", !1, !0, 147868e-10],
      ["teaspoon", "tsp", null, "volume", !1, !0, 492892e-11],
      ["tesla", "T", null, "magnetic_flux_density", !0, !0, 1],
      ["thermodynamic calorie", "c", null, "energy", !1, !0, 4.184],
      ["ton", "ton", null, "mass", !1, !0, 907.18474],
      ["tonne", "t", null, "mass", !1, !1, 1e3],
      ["U.K. pint", "uk_pt", null, "volume", !1, !0, .00056826125],
      ["U.S. bushel", "bushel", null, "volume", !1, !0, .03523907],
      ["U.S. oil barrel", "barrel", null, "volume", !1, !0, .158987295],
      ["U.S. pint", "pt", ["us_pt"], "volume", !1, !0, .000473176473],
      ["U.S. survey mile", "survey_mi", null, "length", !1, !0, 1609.347219],
      ["U.S. survey/statute acre", "us_acre", null, "area", !1, !0, 4046.87261],
      ["volt", "V", null, "voltage", !0, !1, 1],
      ["watt", "W", null, "power", !0, !0, 1],
      ["watt-hour", "Wh", ["wh"], "energy", !1, !0, 3600],
      ["weber", "Wb", null, "magnetic_flux", !0, !1, 1],
      ["yard", "yd", null, "length", !1, !0, .9144],
      ["year", "yr", null, "time", !1, !0, 31557600]
    ],
    o = { Yi: ["yobi", 80, 12089258196146292e8, "Yi", "yotta"], Zi: ["zebi", 70, 11805916207174113e5, "Zi", "zetta"], Ei: ["exbi", 60, 1152921504606847e3, "Ei", "exa"], Pi: ["pebi", 50, 0x4000000000000, "Pi", "peta"], Ti: ["tebi", 40, 1099511627776, "Ti", "tera"], Gi: ["gibi", 30, 1073741824, "Gi", "giga"], Mi: ["mebi", 20, 1048576, "Mi", "mega"], ki: ["kibi", 10, 1024, "ki", "kilo"] },
    l = { Y: ["yotta", 1e24, "Y"], Z: ["zetta", 1e21, "Z"], E: ["exa", 1e18, "E"], P: ["peta", 1e15, "P"], T: ["tera", 1e12, "T"], G: ["giga", 1e9, "G"], M: ["mega", 1e6, "M"], k: ["kilo", 1e3, "k"], h: ["hecto", 100, "h"], e: ["dekao", 10, "e"], d: ["deci", .1, "d"], c: ["centi", .01, "c"], m: ["milli", .001, "m"], u: ["micro", 1e-6, "u"], n: ["nano", 1e-9, "n"], p: ["pico", 1e-12, "p"], f: ["femto", 1e-15, "f"], a: ["atto", 1e-18, "a"], z: ["zepto", 1e-21, "z"], y: ["yocto", 1e-24, "y"] }; let p = null,
    f = null,
    h = t,
    s = r,
    a = 1,
    i = 1,
    c; for (let u = 0; u < n.length; u++) c = n[u][2] === null ? [] : n[u][2], (n[u][1] === h || c.indexOf(h) >= 0) && (p = n[u]), (n[u][1] === s || c.indexOf(s) >= 0) && (f = n[u]); if (p === null) { const u = o[t.substring(0, 2)]; let d = l[t.substring(0, 1)];
    t.substring(0, 2) === "da" && (d = ["dekao", 10, "da"]), u ? (a = u[2], h = t.substring(2)) : d && (a = d[1], h = t.substring(d[2].length)); for (let g = 0; g < n.length; g++) c = n[g][2] === null ? [] : n[g][2], (n[g][1] === h || c.indexOf(h) >= 0) && (p = n[g]) } if (f === null) { const u = o[r.substring(0, 2)]; let d = l[r.substring(0, 1)];
    r.substring(0, 2) === "da" && (d = ["dekao", 10, "da"]), u ? (i = u[2], s = r.substring(2)) : d && (i = d[1], s = r.substring(d[2].length)); for (let g = 0; g < n.length; g++) c = n[g][2] === null ? [] : n[g][2], (n[g][1] === s || c.indexOf(s) >= 0) && (f = n[g]) } return p === null || f === null || p[3] !== f[3] ? L : e * p[6] * a / (f[6] * i) }

function Is(e, t) { if (e = k(e), e instanceof Error) return e; if (!/^-?[0-9]{1,3}$/.test(e) || e < -512 || e > 511) return E; if (e < 0) return "1" + re("0", 9 - (512 + e).toString(2).length) + (512 + e).toString(2); const r = parseInt(e, 10).toString(2); return typeof t > "u" ? r : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= r.length ? re("0", t - r.length) + r : E) }

function Ds(e, t) { if (e = k(e), e instanceof Error) return e; if (!/^-?[0-9]{1,12}$/.test(e) || e < -549755813888 || e > 549755813887) return E; if (e < 0) return (1099511627776 + e).toString(16); const r = parseInt(e, 10).toString(16); return typeof t > "u" ? r : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= r.length ? re("0", t - r.length) + r : E) }

function Ns(e, t) { if (e = k(e), e instanceof Error) return e; if (!/^-?[0-9]{1,9}$/.test(e) || e < -536870912 || e > 536870911) return E; if (e < 0) return (1073741824 + e).toString(8); const r = parseInt(e, 10).toString(8); return typeof t > "u" ? r : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= r.length ? re("0", t - r.length) + r : E) }

function qs(e, t) { return t = t === void 0 ? 0 : t, e = k(e), t = k(t), R(e, t) ? A : e === t ? 1 : 0 }

function Yr(e, t) { return t = t === void 0 ? 0 : t, e = k(e), t = k(t), R(e, t) ? A : N.erf(e) }

function Kr(e) { return isNaN(e) ? A : N.erfc(e) }

function Ls(e, t) { return t = t || 0, e = k(e), R(t, e) ? e : e >= t ? 1 : 0 }

function Fs(e, t) { if (!/^[0-9A-Fa-f]{1,10}$/.test(e)) return E; const r = e.length === 10 && e.substring(0, 1).toLowerCase() === "f",
    n = r ? parseInt(e, 16) - 1099511627776 : parseInt(e, 16); if (n < -512 || n > 511) return E; if (r) return "1" + re("0", 9 - (512 + n).toString(2).length) + (512 + n).toString(2); const o = n.toString(2); return t === void 0 ? o : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= o.length ? re("0", t - o.length) + o : E) }

function Ps(e) { if (!/^[0-9A-Fa-f]{1,10}$/.test(e)) return E; const t = parseInt(e, 16); return t >= 549755813888 ? t - 1099511627776 : t }

function Bs(e, t) { if (!/^[0-9A-Fa-f]{1,10}$/.test(e)) return E; const r = parseInt(e, 16); if (r > 536870911 && r < 0xffe0000000) return E; if (r >= 0xffe0000000) return (r - 0xffc0000000).toString(8); const n = r.toString(8); return t === void 0 ? n : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= n.length ? re("0", t - n.length) + n : E) }

function Bn(e) { const t = U(e),
    r = H(e); return R(t, r) ? A : Math.sqrt(Math.pow(t, 2) + Math.pow(r, 2)) }

function H(e) { if (e === void 0 || e === !0 || e === !1) return A; if (e === 0 || e === "0") return 0; if (["i", "j"].indexOf(e) >= 0) return 1;
  e = e + "", e = e.replace("+i", "+1i").replace("-i", "-1i").replace("+j", "+1j").replace("-j", "-1j"); let t = e.indexOf("+"),
    r = e.indexOf("-");
  t === 0 && (t = e.indexOf("+", 1)), r === 0 && (r = e.indexOf("-", 1)); const n = e.substring(e.length - 1, e.length),
    o = n === "i" || n === "j"; return t >= 0 || r >= 0 ? o ? t >= 0 ? isNaN(e.substring(0, t)) || isNaN(e.substring(t + 1, e.length - 1)) ? E : Number(e.substring(t + 1, e.length - 1)) : isNaN(e.substring(0, r)) || isNaN(e.substring(r + 1, e.length - 1)) ? E : -Number(e.substring(r + 1, e.length - 1)) : E : o ? isNaN(e.substring(0, e.length - 1)) ? E : e.substring(0, e.length - 1) : isNaN(e) ? E : 0 }

function Mn(e) { const t = U(e),
    r = H(e); return R(t, r) ? A : t === 0 && r === 0 ? K : t === 0 && r > 0 ? Math.PI / 2 : t === 0 && r < 0 ? -Math.PI / 2 : r === 0 && t > 0 ? 0 : r === 0 && t < 0 ? -Math.PI : t > 0 ? Math.atan(r / t) : t < 0 && r >= 0 ? Math.atan(r / t) + Math.PI : Math.atan(r / t) - Math.PI }

function Ms(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", r !== 0 ? Z(t, -r, n) : e }

function $t(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", Z(Math.cos(t) * (Math.exp(r) + Math.exp(-r)) / 2, -Math.sin(t) * (Math.exp(r) - Math.exp(-r)) / 2, n) }

function Jr(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", Z(Math.cos(r) * (Math.exp(t) + Math.exp(-t)) / 2, Math.sin(r) * (Math.exp(t) - Math.exp(-t)) / 2, n) }

function Os(e) { const t = U(e),
    r = H(e); return R(t, r) ? A : $e($t(e), Vt(e)) }

function $e(e, t) { const r = U(e),
    n = H(e),
    o = U(t),
    l = H(t); if (R(r, n, o, l)) return A; const p = e.substring(e.length - 1),
    f = t.substring(t.length - 1); let h = "i"; if ((p === "j" || f === "j") && (h = "j"), o === 0 && l === 0) return E; const s = o * o + l * l; return Z((r * o + n * l) / s, (n * o - r * l) / s, h) }

function Hs(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1);
  n = n === "i" || n === "j" ? n : "i"; const o = Math.exp(t); return Z(o * Math.cos(r), o * Math.sin(r), n) }

function Us(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", Z(Math.log(Math.sqrt(t * t + r * r)), Math.atan(r / t), n) }

function Gs(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", Z(Math.log(Math.sqrt(t * t + r * r)) / Math.log(10), Math.atan(r / t) / Math.log(10), n) }

function zs(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", Z(Math.log(Math.sqrt(t * t + r * r)) / Math.log(2), Math.atan(r / t) / Math.log(2), n) }

function $s(e, t) { t = k(t); const r = U(e),
    n = H(e); if (R(t, r, n)) return A; let o = e.substring(e.length - 1);
  o = o === "i" || o === "j" ? o : "i"; const l = Math.pow(Bn(e), t),
    p = Mn(e); return Z(l * Math.cos(t * p), l * Math.sin(t * p), o) }

function Vs() { let e = arguments[0]; if (!arguments.length) return A; for (let t = 1; t < arguments.length; t++) { const r = U(e),
      n = H(e),
      o = U(arguments[t]),
      l = H(arguments[t]); if (R(r, n, o, l)) return A;
    e = Z(r * o - n * l, r * l + n * o) } return e }

function U(e) { if (e === void 0 || e === !0 || e === !1) return A; if (e === 0 || e === "0" || ["i", "+i", "1i", "+1i", "-i", "-1i", "j", "+j", "1j", "+1j", "-j", "-1j"].indexOf(e) >= 0) return 0;
  e = e + ""; let t = e.indexOf("+"),
    r = e.indexOf("-");
  t === 0 && (t = e.indexOf("+", 1)), r === 0 && (r = e.indexOf("-", 1)); const n = e.substring(e.length - 1, e.length),
    o = n === "i" || n === "j"; return t >= 0 || r >= 0 ? o ? t >= 0 ? isNaN(e.substring(0, t)) || isNaN(e.substring(t + 1, e.length - 1)) ? E : Number(e.substring(0, t)) : isNaN(e.substring(0, r)) || isNaN(e.substring(r + 1, e.length - 1)) ? E : Number(e.substring(0, r)) : E : o ? isNaN(e.substring(0, e.length - 1)) ? E : 0 : isNaN(e) ? E : e }

function Ws(e) { if (e === !0 || e === !1) return A; const t = U(e),
    r = H(e); return R(t, r) ? A : $e("1", $t(e)) }

function Ys(e) { const t = U(e),
    r = H(e); return R(t, r) ? A : $e("1", Jr(e)) }

function Vt(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", Z(Math.sin(t) * (Math.exp(r) + Math.exp(-r)) / 2, Math.cos(t) * (Math.exp(r) - Math.exp(-r)) / 2, n) }

function Zr(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1); return n = n === "i" || n === "j" ? n : "i", Z(Math.cos(r) * (Math.exp(t) - Math.exp(-t)) / 2, Math.sin(r) * (Math.exp(t) + Math.exp(-t)) / 2, n) }

function Ks(e) { const t = U(e),
    r = H(e); if (R(t, r)) return A; let n = e.substring(e.length - 1);
  n = n === "i" || n === "j" ? n : "i"; const o = Math.sqrt(Bn(e)),
    l = Mn(e); return Z(o * Math.cos(l / 2), o * Math.sin(l / 2), n) }

function Js(e) { if (e === !0 || e === !1) return A; const t = U(e),
    r = H(e); return R(t, r) ? E : $e("1", Vt(e)) }

function Zs(e) { if (e === !0 || e === !1) return A; const t = U(e),
    r = H(e); return R(t, r) ? E : $e("1", Zr(e)) }

function Xs(e, t) { const r = U(e),
    n = H(e),
    o = U(t),
    l = H(t); if (R(r, n, o, l)) return A; const p = e.substring(e.length - 1),
    f = t.substring(t.length - 1); let h = "i"; return (p === "j" || f === "j") && (h = "j"), Z(r - o, n - l, h) }

function Qs() { if (!arguments.length) return A; const e = S(arguments); let t = 0,
    r = 0; for (const n of e) { const o = +U(n),
      l = +H(n); if (R(o, l)) return A;
    t += o, r += l } return Z(t, r, "i") }

function js(e) { if (e === !0 || e === !1) return A; const t = U(e),
    r = H(e); return R(t, r) ? A : $e(Vt(e), $t(e)) }

function _s(e, t) { if (!/^[0-7]{1,10}$/.test(e)) return E; const r = e.length === 10 && e.substring(0, 1) === "7",
    n = r ? parseInt(e, 8) - 1073741824 : parseInt(e, 8); if (n < -512 || n > 511) return E; if (r) return "1" + re("0", 9 - (512 + n).toString(2).length) + (512 + n).toString(2); const o = n.toString(2); return typeof t > "u" ? o : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= o.length ? re("0", t - o.length) + o : E) }

function ep(e) { if (!/^[0-7]{1,10}$/.test(e)) return E; const t = parseInt(e, 8); return t >= 536870912 ? t - 1073741824 : t }

function tp(e, t) { if (!/^[0-7]{1,10}$/.test(e)) return E; const r = parseInt(e, 8); if (r >= 536870912) return "ff" + (r + 3221225472).toString(16); const n = r.toString(16); return t === void 0 ? n : isNaN(t) ? A : t < 0 ? E : (t = Math.floor(t), t >= n.length ? re("0", t - n.length) + n : E) }
const np = dt.DIST,
  rp = dt.INV,
  op = nt.DIST,
  ap = Te.MATH,
  ip = Te.PRECISE,
  lp = pe.DIST,
  sp = pe.DIST.RT,
  pp = pe.INV,
  cp = pe.INV.RT,
  up = pe.TEST,
  fp = rt.P,
  dp = rt.P,
  hp = rt.S,
  gp = nt.INV,
  yp = Kr.PRECISE,
  mp = Yr.PRECISE,
  xp = vn.DIST,
  kp = ce.DIST,
  bp = ce.DIST.RT,
  Cp = ce.INV,
  wp = ce.INV.RT,
  Ap = Oe.MATH,
  vp = Oe.PRECISE,
  Ep = ce.TEST,
  Rp = ht.DIST,
  Tp = ht.INV,
  Sp = En.PRECISE,
  Ip = Rn.DIST,
  Dp = ot.INV,
  Np = ot.DIST,
  qp = ot.INV,
  Lp = Be.MULT,
  Fp = Be.SNGL,
  Pp = Sn.DIST,
  Bp = Gt.INTL,
  Mp = ue.DIST,
  Op = ue.INV,
  Hp = ue.S.DIST,
  Up = ue.S.INV,
  Gp = ne.EXC,
  zp = ne.INC,
  $p = gt.EXC,
  Vp = gt.INC,
  Wp = In.DIST,
  Yp = Me.EXC,
  Kp = Me.INC,
  Jp = yt.AVG,
  Zp = yt.EQ,
  Xp = Dn.P,
  Qp = ee.P,
  jp = ee.S,
  _p = te.DIST,
  ec = te.DIST.RT,
  tc = te.INV,
  nc = te.TEST,
  rc = Q.P,
  oc = Q.S,
  ac = Nn.DIST,
  ic = zt.INTL,
  lc = qn.TEST;

function On(e) { const t = []; return J(e, r => { r && t.push(r) }), t }

function le(e, t) { const r = {}; for (let l = 1; l < e[0].length; ++l) r[l] = !0; let n = t[0].length; for (let l = 1; l < t.length; ++l) t[l].length > n && (n = t[l].length); for (let l = 1; l < e.length; ++l)
    for (let p = 1; p < e[l].length; ++p) { let f = !1,
        h = !1; for (let s = 0; s < t.length; ++s) { const a = t[s]; if (a.length < n) continue; const i = a[0]; if (e[l][0] === i) { h = !0; for (let c = 1; c < a.length; ++c)
            if (!f)
              if (a[c] === void 0 || a[c] === "*") f = !0;
              else { const d = _e(a[c] + ""),
                  g = [xe(e[l][p], Ie)].concat(d);
                f = et(g) } } } h && (r[p] = r[p] && f) }
  const o = []; for (let l = 0; l < e[0].length; ++l) r[l] && o.push(l - 1); return o }

function sc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); let l = 0; return J(n, p => { l += o[p] }), n.length === 0 ? K : l / n.length }

function pc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); const l = []; return J(n, p => { l.push(o[p]) }), ct(l) }

function cc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); const l = []; return J(n, p => { l.push(o[p]) }), ut(l) }

function uc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const l = ie(e, t);
    o = z(e[l]) } else o = z(e[t]); return n.length === 0 ? A : n.length > 1 ? E : o[n[0]] }

function fc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); let l = o[n[0]]; return J(n, p => { l < o[p] && (l = o[p]) }), l }

function dc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); let l = o[n[0]]; return J(n, p => { l > o[p] && (l = o[p]) }), l }

function hc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const f = ie(e, t);
    o = z(e[f]) } else o = z(e[t]); let l = [];
  J(n, f => { l.push(o[f]) }), l = On(l); let p = 1; return J(l, f => { p *= f }), p }

function gc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); let l = []; return J(n, p => { l.push(o[p]) }), l = On(l), ee.S(l) }

function yc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); let l = []; return J(n, p => { l.push(o[p]) }), l = On(l), ee.P(l) }

function mc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); const l = []; return J(n, p => { l.push(o[p]) }), Ce(l) }

function xc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); const l = []; return J(n, p => { l.push(o[p]) }), Q.S(l) }

function kc(e, t, r) { if (isNaN(t) && typeof t != "string") return A; const n = le(e, r); let o = []; if (typeof t == "string") { const p = ie(e, t);
    o = z(e[p]) } else o = z(e[t]); const l = []; return J(n, p => { l.push(o[p]) }), Q.P(l) }

function Qt(e) { return e && e.getTime && !isNaN(e.getTime()) }

function jt(e) { return e instanceof Date ? e : new Date(e) }

function bc(e, t, r) { let n = B(t); for (n.setFullYear(e.getFullYear()), n < e && n.setFullYear(n.getFullYear() + 1); n > e;) n.setMonth(n.getMonth() + -12 / r); return n }

function Xr(e) { return e = k(e), [1, 2, 4].indexOf(e) === -1 ? E : e }

function Qr(e) { return e = k(e), [0, 1, 2, 3, 4].indexOf(e) === -1 ? E : e }

function Cc(e, t, r, n, o, l, p) { return e = jt(e), t = jt(t), r = jt(r), l = Xr(l), p = Qr(p), P(l, p) ? E : !Qt(e) || !Qt(t) || !Qt(r) ? A : n <= 0 || o <= 0 || r <= e ? E : (o = o || 0, p = p || 0, o * n * Fn(e, r, p)) }

function wc(e, t, r, n) { if (n = Qr(n), r = Xr(r), e = B(e), t = B(t), P(e, t)) return A; if (P(r, n) || e >= t) return E; if (n === 1) { let l = bc(e, t, r),
      p = B(l); return p.setMonth(p.getMonth() + 12 / r), Re(l, p, "D") } let o; switch (n) {
    case 0:
    case 2:
    case 4:
      o = 360; break;
    case 3:
      o = 365; break;
    default:
      return E } return o / r }

function Ac(e, t, r, n, o, l) { if (e = k(e), t = k(t), r = k(r), R(e, t, r)) return A; if (e <= 0 || t <= 0 || r <= 0 || n < 1 || o < 1 || n > o || l !== 0 && l !== 1) return E; const p = mt(e, t, r, 0, l); let f = 0;
  n === 1 && (l === 0 && (f = -r), n++); for (let h = n; h <= o; h++) f += l === 1 ? He(e, h - 2, p, r, 1) - p : He(e, h - 1, p, r, 0); return f *= e, f }

function vc(e, t, r, n, o, l) { if (e = k(e), t = k(t), r = k(r), R(e, t, r)) return A; if (e <= 0 || t <= 0 || r <= 0 || n < 1 || o < 1 || n > o || l !== 0 && l !== 1) return E; const p = mt(e, t, r, 0, l); let f = 0;
  n === 1 && (f = l === 0 ? p + r * e : p, n++); for (let h = n; h <= o; h++) f += l > 0 ? p - (He(e, h - 2, p, r, 1) - p) * e : p - He(e, h - 1, p, r, 0) * e; return f }

function Ec(e, t, r, n, o) { if (o = o === void 0 ? 12 : o, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), R(e, t, r, n, o)) return A; if (e < 0 || t < 0 || r < 0 || n < 0 || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].indexOf(o) === -1 || n > r) return E; if (t >= e) return 0; const l = (1 - Math.pow(t / e, 1 / r)).toFixed(3),
    p = e * l * o / 12; let f = p,
    h = 0; const s = n === r ? r - 1 : n; for (let a = 2; a <= s; a++) h = (e - f) * l, f += h; return n === 1 ? p : n === r ? (e - f) * l : h }

function Rc(e, t, r, n, o) { if (o = o === void 0 ? 2 : o, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), R(e, t, r, n, o)) return A; if (e < 0 || t < 0 || r < 0 || n < 0 || o <= 0 || n > r) return E; if (t >= e) return 0; let l = 0,
    p = 0; for (let f = 1; f <= n; f++) p = Math.min((e - l) * (o / r), e - t - l), l += p; return p }

function Tc(e, t, r, n, o) { if (e = B(e), t = B(t), r = k(r), n = k(n), o = k(o), o = o || 0, R(e, t, r, n, o)) return A; if (r <= 0 || n <= 0) return E; if (e >= t) return A; let l, p; switch (o) {
    case 0:
      l = 360, p = Se(e, t, !1); break;
    case 1:
      l = 365, p = Re(e, t, "D"); break;
    case 2:
      l = 360, p = Re(e, t, "D"); break;
    case 3:
      l = 365, p = Re(e, t, "D"); break;
    case 4:
      l = 360, p = Se(e, t, !0); break;
    default:
      return E } return (n - r) / n * l / p }

function Sc(e, t) { if (e = k(e), t = k(t), R(e, t)) return A; if (t < 0) return E; if (t >= 0 && t < 1) return K;
  t = parseInt(t, 10); let r = parseInt(e, 10);
  r += e % 1 * Math.pow(10, Math.ceil(Math.log(t) / Math.LN10)) / t; const n = Math.pow(10, Math.ceil(Math.log(t) / Math.LN2) + 1); return r = Math.round(r * n) / n, r }

function Ic(e, t) { if (e = k(e), t = k(t), R(e, t)) return A; if (t < 0) return E; if (t >= 0 && t < 1) return K;
  t = parseInt(t, 10); let r = parseInt(e, 10); return r += e % 1 * Math.pow(10, -Math.ceil(Math.log(t) / Math.LN10)) * t, r }

function Dc(e, t) { return e = k(e), t = k(t), R(e, t) ? A : e <= 0 || t < 1 ? E : (t = parseInt(t, 10), Math.pow(1 + e / t, t) - 1) }

function He(e, t, r, n, o) { if (n = n || 0, o = o || 0, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), R(e, t, r, n, o)) return A; let l; if (e === 0) l = n + r * t;
  else { const p = Math.pow(1 + e, t);
    l = o === 1 ? n * p + r * (1 + e) * (p - 1) / e : n * p + r * (p - 1) / e } return -l }

function Nc(e, t) { if (e = k(e), t = q(S(t)), R(e, t)) return A; const r = t.length; let n = e; for (let o = 0; o < r; o++) n *= 1 + t[o]; return n }

function jr(e, t, r, n, o, l) { if (o = o || 0, l = l || 0, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), l = k(l), R(e, t, r, n, o, l)) return A; const p = mt(e, r, n, o, l); return (t === 1 ? l === 1 ? 0 : -n : l === 1 ? He(e, t - 2, p, n, 1) - p : He(e, t - 1, p, n, 0)) * e }

function qc(e, t) { if (t = typeof t == "number" ? t : typeof t > "u" ? .1 : k(t), e = S(e).filter(j), e = q(e), R(e, t)) return A; const r = new Float64Array(e.length); let n = !1,
    o = !1; for (let s = 0; s < e.length; s++) r[s] = e[s], r[s] > 0 && (n = !0), r[s] < 0 && (o = !0); if (!n || !o) return E; const l = s => { s <= -1 && (s = -.999999999); let a = r[0]; const i = 1 + s; let c = 1; for (let u = 1; u < r.length; u++) c *= i, a += r[u] / c; return a },
    p = new Map,
    f = function(s) { const a = Math.round(s * 1e10) / 1e10; if (p.has(a)) return p.get(a); const i = l(a); return p.set(a, i), i }; return function() { let i = t,
      c = i,
      u = 0; for (; u < 1e3;) { const b = f(i); if (Math.abs(b) < 1e-10) return i; if (u > 0 && Math.abs(i - c) < 1e-10 * 10) break; const m = Math.max(1e-4, Math.abs(i * 1e-4)),
        C = (f(i + m) - b) / m; if (Math.abs(C) < 1e-10) break;
      c = i; const w = b / C,
        v = Math.max(.1, Math.abs(i) * .5);
      Math.abs(w) > v ? i -= Math.sign(w) * v : i -= w, i <= -1 && (i = -.99999999), i > 1e3 && (i = 1e3), u++ } let d = f(i); if (Math.abs(d) < 1e-10) return i; let g, y; if (d > 0) { for (g = i, y = i + .1; f(y) > 0 && y < 1e3;) y = y * 2 + .1; if (y >= 1e3) return i } else { for (y = i, g = Math.max(-.99999999, i - .1); f(g) < 0 && g > -.99999999;) g = Math.max(-.99999999, g - .1); if (g <= -.99999999) return i } let x; for (let b = 0; b < 1e3; b++) { x = (g + y) / 2; const m = f(x); if (Math.abs(m) < 1e-10 || Math.abs(y - g) < 1e-10) return x;
      m * f(g) < 0 ? y = x : g = x } return x }() }

function Lc(e, t, r, n) { return e = k(e), t = k(t), r = k(r), n = k(n), R(e, t, r, n) ? A : n * e * (t / r - 1) }

function Fc(e, t, r) { if (e = q(S(e)), t = k(t), r = k(r), R(e, t, r)) return A; const n = e.length,
    o = [],
    l = []; for (let h = 0; h < n; h++) e[h] < 0 ? o.push(e[h]) : l.push(e[h]); const p = -ln(r, l) * Math.pow(1 + r, n - 1),
    f = ln(t, o) * (1 + t); return Math.pow(p / f, 1 / (n - 1)) - 1 }

function Pc(e, t) { return e = k(e), t = k(t), R(e, t) ? A : e <= 0 || t < 1 ? E : (t = parseInt(t, 10), (Math.pow(e + 1, 1 / t) - 1) * t) }

function Bc(e, t, r, n, o) { if (o = o === void 0 ? 0 : o, n = n === void 0 ? 0 : n, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), R(e, t, r, n, o)) return A; if (e === 0) return -(r + n) / t; { const l = t * (1 + e * o) - n * e,
      p = r * e + t * (1 + e * o); return Math.log(l / p) / Math.log(1 + e) } }

function ln() { const e = q(S(arguments)); if (e instanceof Error) return e; const t = e[0]; let r = 0; for (let n = 1; n < e.length; n++) r += e[n] / Math.pow(1 + t, n); return r }

function Mc(e, t, r) { return e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : e <= 0 ? E : (Math.log(r) - Math.log(t)) / Math.log(1 + e) }

function mt(e, t, r, n, o) { if (n = n || 0, o = o || 0, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), R(e, t, r, n, o)) return A; let l; if (e === 0) l = (r + n) / t;
  else { const p = Math.pow(1 + e, t);
    l = o === 1 ? (n * e / (p - 1) + r * e / (1 - 1 / p)) / (1 + e) : n * e / (p - 1) + r * e / (1 - 1 / p) } return -l }

function Oc(e, t, r, n, o, l) { return o = o || 0, l = l || 0, e = k(e), r = k(r), n = k(n), o = k(o), l = k(l), R(e, r, n, o, l) ? A : mt(e, r, n, o, l) - jr(e, t, r, n, o, l) }

function Hc(e, t, r, n, o) { if (e = B(e), t = B(t), r = k(r), n = k(n), o = k(o), o = o || 0, R(e, t, r, n, o)) return A; if (r <= 0 || n <= 0) return E; if (e >= t) return A; let l, p; switch (o) {
    case 0:
      l = 360, p = Se(e, t, !1); break;
    case 1:
      l = 365, p = Re(e, t, "D"); break;
    case 2:
      l = 360, p = Re(e, t, "D"); break;
    case 3:
      l = 365, p = Re(e, t, "D"); break;
    case 4:
      l = 360, p = Se(e, t, !0); break;
    default:
      return E } return n - r * n * p / l }

function Uc(e, t, r, n, o) { return n = n || 0, o = o || 0, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), R(e, t, r, n, o) ? A : e === 0 ? -r * t - n : ((1 - Math.pow(1 + e, t)) / e * r * (1 + e * o) - n) / Math.pow(1 + e, t) }

function Gc(e, t, r, n, o, l) { if (l = l === void 0 ? .1 : l, n = n === void 0 ? 0 : n, o = o === void 0 ? 0 : o, e = k(e), t = k(t), r = k(r), n = k(n), o = k(o), l = k(l), R(e, t, r, n, o, l)) return A; const p = 1e-10,
    f = 100; let h = l;
  o = o ? 1 : 0; for (let s = 0; s < f; s++) { if (h <= -1) return E; let a, i; if (Math.abs(h) < p ? a = r * (1 + e * h) + t * (1 + h * o) * e + n : (i = Math.pow(1 + h, e), a = r * i + t * (1 / h + o) * (i - 1) + n), Math.abs(a) < p) return h; let c; if (Math.abs(h) < p) c = r * e + t * o * e;
    else { i = Math.pow(1 + h, e); const u = e * Math.pow(1 + h, e - 1);
      c = r * u + t * (1 / h + o) * u + t * (-1 / (h * h)) * (i - 1) } h -= a / c } return h }

function zc(e, t, r) { return e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : e === 0 || t === 0 ? E : Math.pow(r / t, 1 / e) - 1 }

function $c(e, t, r) { return e = k(e), t = k(t), r = k(r), R(e, t, r) ? A : r === 0 ? E : (e - t) / r }

function Vc(e, t, r, n) { return e = k(e), t = k(t), r = k(r), n = k(n), R(e, t, r, n) ? A : r === 0 || n < 1 || n > r ? E : (n = parseInt(n, 10), (e - t) * (r - n + 1) * 2 / (r * (r + 1))) }

function Wc(e, t, r) { return e = B(e), t = B(t), r = k(r), R(e, t, r) ? A : r <= 0 || e > t || t - e > 365 * 24 * 60 * 60 * 1e3 ? E : 365 * r / (360 - r * Se(e, t, !1)) }

function Yc(e, t, r) { return e = B(e), t = B(t), r = k(r), R(e, t, r) ? A : r <= 0 || e > t || t - e > 365 * 24 * 60 * 60 * 1e3 ? E : 100 * (1 - r * Se(e, t, !1) / 360) }

function Kc(e, t, r) { return e = B(e), t = B(t), r = k(r), R(e, t, r) ? A : r <= 0 || e > t || t - e > 365 * 24 * 60 * 60 * 1e3 ? E : (100 - r) * 360 / (r * Se(e, t, !1)) }

function Jc(e, t, r) { if (e = q(S(e)), t = vr(S(t)), r = k(r), R(e, t, r)) return A; const n = (u, d, g) => { const y = g + 1; let x = u[0]; for (let b = 1; b < u.length; b++) x += u[b] / Math.pow(y, Fe(d[b], d[0]) / 365); return x },
    o = (u, d, g) => { const y = g + 1; let x = 0; for (let b = 1; b < u.length; b++) { const m = Fe(d[b], d[0]) / 365;
        x -= m * u[b] / Math.pow(y, m + 1) } return x }; let l = !1,
    p = !1; for (let u = 0; u < e.length; u++) e[u] > 0 && (l = !0), e[u] < 0 && (p = !0); if (!l || !p) return E;
  r = r || .1; let f = r; const h = 1e-10; let s, a, i, c = !0;
  do i = n(e, t, f), s = f - i / o(e, t, f), a = Math.abs(s - f), f = s, c = a > h && Math.abs(i) > h; while (c); return f }

function Zc(e, t, r) { if (e = k(e), t = q(S(t)), r = vr(S(r)), R(e, t, r)) return A; let n = 0; for (let o = 0; o < t.length; o++) n += t[o] / Math.pow(1 + e, Fe(r[o], r[0]) / 365); return n }

function Xc() { const e = S(arguments); let t = A; for (let r = 0; r < e.length; r++) { if (e[r] instanceof Error) return e[r];
    e[r] === void 0 || e[r] === null || typeof e[r] == "string" || (t === A && (t = !0), e[r] || (t = !1)) } return t }

function Qc() { return !1 }

function jc(e, t, r) { return e instanceof Error ? e : (t = arguments.length >= 2 ? t : !0, t == null && (t = 0), r = arguments.length === 3 ? r : !1, r == null && (r = 0), e ? t : r) }

function _c() { for (let e = 0; e < arguments.length / 2; e++)
    if (arguments[e * 2]) return arguments[e * 2 + 1]; return L }

function eu(e, t) { return Ht(e) ? t : e }

function tu(e, t) { return e === L ? t : e }

function nu(e) { return typeof e == "string" ? A : e instanceof Error ? e : !e }

function ru() { const e = S(arguments); let t = A; for (let r = 0; r < e.length; r++) { if (e[r] instanceof Error) return e[r];
    e[r] === void 0 || e[r] === null || typeof e[r] == "string" || (t === A && (t = !1), e[r] && (t = !0)) } return t }

function ou() { return !0 }

function au() { const e = S(arguments); let t = A; for (let r = 0; r < e.length; r++) { if (e[r] instanceof Error) return e[r];
    e[r] === void 0 || e[r] === null || typeof e[r] == "string" || (t === A && (t = 0), e[r] && t++) } return t === A ? t : !!(Math.floor(Math.abs(t)) & 1) }

function iu() { let e; if (arguments.length > 0) { const t = arguments[0],
      r = arguments.length - 1,
      n = Math.floor(r / 2); let o = !1; const l = r % 2 !== 0,
      p = r % 2 === 0 ? null : arguments[arguments.length - 1]; if (n) { for (let f = 0; f < n; f++)
        if (t === arguments[f * 2 + 1]) { e = arguments[f * 2 + 2], o = !0; break } } o || (e = l ? p : L) } else e = A; return e }
const lu = { errors: Go, symbols: Ql, date: Vo },
  sn = Object.freeze(Object.defineProperty({ __proto__: null, ABS: Di, ACCRINT: Cc, ACOS: Ni, ACOSH: qi, ACOT: Li, ACOTH: Fi, AGGREGATE: Pi, AND: Xc, ARABIC: Bi, ASIN: Mi, ASINH: Oi, ATAN: Hi, ATAN2: Ui, ATANH: Gi, AVEDEV: Xa, AVERAGE: Pe, AVERAGEA: wn, AVERAGEIF: Qa, AVERAGEIFS: ja, BASE: zi, BESSELI: ys, BESSELJ: ms, BESSELK: xs, BESSELY: ks, BETA: dt, BETADIST: np, BETAINV: rp, BIN2DEC: bs, BIN2HEX: Cs, BIN2OCT: ws, BINOM: nt, BINOMDIST: op, BITAND: As, BITLSHIFT: vs, BITOR: Es, BITRSHIFT: Rs, BITXOR: Ts, CEILING: Te, CEILINGMATH: ap, CEILINGPRECISE: ip, CHAR: Dr, CHIDIST: lp, CHIDISTRT: sp, CHIINV: pp, CHIINVRT: cp, CHISQ: pe, CHITEST: up, CHOOSE: ca, CHOOSECOLS: ua, CHOOSEROWS: fa, CLEAN: Ta, CODE: Nr, COLUMN: da, COLUMNS: ha, COMBIN: Ze, COMBINA: $i, COMPLEX: Z, CONCAT: Sa, CONCATENATE: qr, CONFIDENCE: An, CONVERT: Ss, CORREL: _a, COS: Vi, COSH: Wi, COT: Yi, COTH: Ki, COUNT: ct, COUNTA: ut, COUNTBLANK: Fr, COUNTIF: ei, COUNTIFS: ti, COUPDAYS: wc, COVAR: fp, COVARIANCE: rt, COVARIANCEP: dp, COVARIANCES: hp, CRITBINOM: gp, CSC: Ji, CSCH: Zi, CUMIPMT: Ac, CUMPRINC: vc, DATE: es, DATEDIF: Re, DATEVALUE: ts, DAVERAGE: sc, DAY: ns, DAYS: Fe, DAYS360: Se, DB: Ec, DCOUNT: pc, DCOUNTA: cc, DDB: Rc, DEC2BIN: Is, DEC2HEX: Ds, DEC2OCT: Ns, DECIMAL: Xi, DEGREES: Qi, DELTA: qs, DEVSQ: ni, DGET: uc, DISC: Tc, DMAX: fc, DMIN: dc, DOLLAR: Ia, DOLLARDE: Sc, DOLLARFR: Ic, DPRODUCT: hc, DROP: ga, DSTDEV: gc, DSTDEVP: yc, DSUM: mc, DVAR: xc, DVARP: kc, EDATE: rs, EFFECT: Dc, EOMONTH: os, ERF: Yr, ERFC: Kr, ERFCPRECISE: yp, ERFPRECISE: mp, ERROR: Er, EVEN: ji, EXACT: Da, EXP: _i, EXPAND: ya, EXPON: vn, EXPONDIST: xp, F: ce, FACT: ke, FACTDOUBLE: zr, FALSE: Qc, FDIST: kp, FDISTRT: bp, FIND: Na, FINV: Cp, FINVRT: wp, FISHER: ri, FISHERINV: oi, FIXED: Lr, FLOOR: Oe, FLOORMATH: Ap, FLOORPRECISE: vp, FORECAST: Pr, FREQUENCY: ai, FTEST: Ep, FV: He, FVSCHEDULE: Nc, GAMMA: ht, GAMMADIST: Rp, GAMMAINV: Tp, GAMMALN: En, GAMMALNPRECISE: Sp, GAUSS: ii, GCD: el, GEOMEAN: li, GESTEP: Ls, GROWTH: si, HARMEAN: pi, HEX2BIN: Fs, HEX2DEC: Ps, HEX2OCT: Bs, HLOOKUP: ma, HOUR: as, HSTACK: Ea, HYPGEOM: Rn, HYPGEOMDIST: Ip, IF: jc, IFERROR: eu, IFNA: tu, IFS: _c, IMABS: Bn, IMAGINARY: H, IMARGUMENT: Mn, IMCONJUGATE: Ms, IMCOS: $t, IMCOSH: Jr, IMCOT: Os, IMCSC: Js, IMCSCH: Zs, IMDIV: $e, IMEXP: Hs, IMLN: Us, IMLOG10: Gs, IMLOG2: zs, IMPOWER: $s, IMPRODUCT: Vs, IMREAL: U, IMSEC: Ws, IMSECH: Ys, IMSIN: Vt, IMSINH: Zr, IMSQRT: Ks, IMSUB: Xs, IMSUM: Qs, IMTAN: js, INDEX: xa, INT: tl, INTERCEPT: ci, IPMT: jr, IRR: qc, ISBLANK: na, ISERR: Rr, ISERROR: Ht, ISEVEN: ra, ISLOGICAL: Tr, ISNA: oa, ISNONTEXT: aa, ISNUMBER: Ut, ISO: nl, ISODD: ia, ISOWEEKNUM: Wr, ISPMT: Lc, ISTEXT: Sr, KURT: ui, LARGE: Br, LCM: rl, LEFT: qa, LEN: La, LINEST: Tn, LN: ol, LOG: al, LOG10: il, LOGEST: fi, LOGINV: Dp, LOGNORM: ot, LOGNORMDIST: Np, LOGNORMINV: qp, LOOKUP: ka, LOWER: Fa, MATCH: ba, MAX: Tt, MAXA: di, MAXIFS: hi, MEDIAN: Mr, MID: Pa, MIN: St, MINA: gi, MINIFS: yi, MINUTE: is, MIRR: Fc, MMULT: ll, MOD: sl, MODE: Be, MODEMULT: Lp, MODESNGL: Fp, MONTH: ls, MROUND: pl, MULTINOMIAL: cl, MUNIT: ul, N: la, NA: sa, NEGBINOM: Sn, NEGBINOMDIST: Pp, NETWORKDAYS: Gt, NETWORKDAYSINTL: Bp, NOMINAL: Pc, NORM: ue, NORMDIST: Mp, NORMINV: Op, NORMSDIST: Hp, NORMSINV: Up, NOT: nu, NOW: ss, NPER: Bc, NPV: ln, NUMBERVALUE: Ba, OCT2BIN: _s, OCT2DEC: ep, OCT2HEX: tp, ODD: fl, OR: ru, PDURATION: Mc, PEARSON: Or, PERCENTILE: ne, PERCENTILEEXC: Gp, PERCENTILEINC: zp, PERCENTRANK: gt, PERCENTRANKEXC: $p, PERCENTRANKINC: Vp, PERMUT: mi, PERMUTATIONA: xi, PHI: ki, PI: dl, PMT: mt, POISSON: In, POISSONDIST: Wp, POWER: $r, PPMT: Oc, PRICEDISC: Hc, PROB: bi, PRODUCT: It, PROPER: Ma, PV: Uc, QUARTILE: Me, QUARTILEEXC: Yp, QUARTILEINC: Kp, QUOTIENT: hl, RADIANS: gl, RAND: yl, RANDBETWEEN: ml, RANK: yt, RANKAVG: Jp, RANKEQ: Zp, RATE: Gc, REPLACE: Oa, REPT: re, RIGHT: Ha, ROMAN: xl, ROUND: Vr, ROUNDDOWN: kl, ROUNDUP: bl, ROW: Ci, ROWS: Ca, RRI: zc, RSQ: wi, SEARCH: Ua, SEC: Cl, SECH: wl, SECOND: ps, SERIESSUM: Al, SIGN: vl, SIN: El, SINH: Rl, SKEW: Dn, SKEWP: Xp, SLN: $c, SLOPE: Ai, SMALL: Hr, SORT: wa, SQRT: Tl, SQRTPI: Sl, STANDARDIZE: vi, STDEV: ee, STDEVA: Ei, STDEVP: Qp, STDEVPA: Ri, STDEVS: jp, STEYX: Ti, SUBSTITUTE: Ga, SUBTOTAL: Il, SUM: Ce, SUMIF: Dl, SUMIFS: Nl, SUMPRODUCT: ql, SUMSQ: Ll, SUMX2MY2: Fl, SUMX2PY2: Pl, SUMXMY2: Bl, SWITCH: iu, SYD: Vc, T: te, TAKE: Aa, TAN: Ml, TANH: Ol, TBILLEQ: Wc, TBILLPRICE: Yc, TBILLYIELD: Kc, TDIST: _p, TDISTRT: ec, TEXT: za, TEXTJOIN: $a, TIME: cs, TIMEVALUE: us, TINV: tc, TODAY: fs, TRANSPOSE: va, TREND: Si, TRIM: Va, TRIMMEAN: Ii, TRUE: ou, TRUNC: Hl, TTEST: nc, TYPE: pa, UNICHAR: Wa, UNICODE: Ya, UNIQUE: Cn, UPPER: Ka, VALUE: Ja, VAR: Q, VARA: Ur, VARP: rc, VARPA: Gr, VARS: oc, VLOOKUP: Ir, VSTACK: Ra, WEEKDAY: ds, WEEKNUM: hs, WEIBULL: Nn, WEIBULLDIST: ac, WORKDAY: zt, WORKDAYINTL: ic, XIRR: Jc, XNPV: Zc, XOR: au, YEAR: gs, YEARFRAC: Fn, Z: qn, ZTEST: lc, utils: lu }, Symbol.toStringTag, { value: "Module" })),
  Y = e => typeof e == "object" && e !== null && "e" in e,
  W = e => ({ e });
class Ye extends Error {}

function je(e) { let t = 0; for (const r of e.toUpperCase()) t = t * 26 + (r.charCodeAt(0) - 64); return t }

function Hn(e) { let t = ""; for (let r = e; r > 0; r = Math.floor((r - 1) / 26)) t = String.fromCharCode(65 + (r - 1) % 26) + t; return t }

function su(e) { const t = []; let r = 0; const n = () => e.slice(r); for (; r < e.length;) { const o = e[r]; if (o === " " || o === "	" || o === `
`) { r++; continue } let l; if (o === '"') { let p = r + 1,
        f = ""; for (;;) { if (p >= e.length) throw new Ye("Text is missing its closing quote"); if (e[p] === '"') { if (e[p + 1] === '"') { f += '"', p += 2; continue } break } f += e[p++] } t.push({ k: "str", v: f }), r = p + 1 } else if ((l = /^(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/i.exec(n())) && !/^\d+:\d/.test(n())) t.push({ k: "num", v: l[0] }), r += l[0].length;
    else if (l = /^#(DIV\/0!|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)/i.exec(n())) t.push({ k: "err", v: l[0].toUpperCase() }), r += l[0].length;
    else if (l = /^\$?([A-Z]{1,3}):\$?([A-Z]{1,3})(?![A-Z0-9_(])/i.exec(n())) t.push({ k: "cols", v: `${l[1]}:${l[2]}`.toUpperCase() }), r += l[0].length;
    else if (l = /^\$?([A-Z]{1,3})\$?(\d{1,7})(?![A-Z0-9_(.])/i.exec(n())) t.push({ k: "cell", v: `${l[1]}${l[2]}`.toUpperCase() }), r += l[0].length;
    else if (l = /^[A-Z_][A-Z0-9_.]*/i.exec(n())) t.push({ k: "name", v: l[0].toUpperCase() }), r += l[0].length;
    else if (l = /^(<=|>=|<>|[-+*/^&=<>(),:%;])/.exec(n())) t.push({ k: "op", v: l[0] === ";" ? "," : l[0] }), r += l[0].length;
    else throw new Ye(`Unexpected "${o}"`) } return t }

function _n(e) { const t = /^([A-Z]+)(\d+)$/.exec(e); return { r: Number(t[2]), c: je(t[1]) } }

function pu(e) { const t = su(e); let r = 0; const n = () => t[r],
    o = y => n()?.k === "op" && n().v === y,
    l = y => { if (!o(y)) throw new Ye(`Expected "${y}"`);
      r++ },
    p = () => { const y = t[r++]; if (!y) throw new Ye("The formula is incomplete"); if (y.k === "num") return { t: "num", v: Number(y.v) }; if (y.k === "str") return { t: "str", v: y.v }; if (y.k === "err") return { t: "err", v: y.v }; if (y.k === "cols") { const [x, b] = y.v.split(":").map(je); return { t: "range", r1: 1, c1: Math.min(x, b), r2: 1 / 0, c2: Math.max(x, b) } } if (y.k === "cell") { const x = _n(y.v); if (o(":") && t[r + 1]?.k === "cell") { r++; const b = _n(t[r++].v); return { t: "range", r1: Math.min(x.r, b.r), c1: Math.min(x.c, b.c), r2: Math.max(x.r, b.r), c2: Math.max(x.c, b.c) } } return { t: "ref", ...x } } if (y.k === "name") { if (o("(")) { r++; const x = []; if (o(")")) return r++, { t: "fn", name: y.v, args: x }; for (;;) { if (o(",") || o(")") ? x.push({ t: "str", v: "" }) : x.push(d()), o(",")) { r++; continue } l(")"); break } return { t: "fn", name: y.v, args: x } } return y.v === "TRUE" || y.v === "FALSE" ? { t: "bool", v: y.v === "TRUE" } : { t: "err", v: "#NAME?" } } if (y.k === "op" && y.v === "(") { const x = d(); return l(")"), x } throw new Ye(`Unexpected "${y.v}"`) },
    f = () => { let y = p(); for (; o("%");) r++, y = { t: "un", op: "%", a: y }; return y },
    h = () => o("-") || o("+") ? { t: "un", op: t[r++].v, a: h() } : f(),
    s = (y, x) => () => { let b = y(); for (; n()?.k === "op" && x.includes(n().v);) b = { t: "bin", op: t[r++].v, a: b, b: y() }; return b },
    a = s(h, ["^"]),
    i = s(a, ["*", "/"]),
    c = s(i, ["+", "-"]),
    u = s(c, ["&"]),
    d = s(u, ["=", "<>", "<", ">", "<=", ">="]),
    g = d(); if (r < t.length) throw new Ye(`Unexpected "${t[r].v}"`); return g }
const _r = Date.UTC(1899, 11, 30),
  pn = e => (Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - _r) / 864e5 + (e.getHours() * 3600 + e.getMinutes() * 60 + e.getSeconds()) / 86400,
  cu = e => new Date(_r + Math.round(e * 864e5));

function st(e) { if (Y(e)) return e; if (e === null || e === "") return 0; if (typeof e == "number") return e; if (typeof e == "boolean") return e ? 1 : 0; const t = Number(e.replace(/,/g, "")); return e.trim() !== "" && Number.isFinite(t) ? t : W("#VALUE!") }

function er(e) { return e === null ? "" : typeof e == "boolean" ? e ? "TRUE" : "FALSE" : Y(e) ? e.e : String(e) }

function uu(e, t) { e === null && (e = typeof t == "string" ? "" : typeof t == "boolean" ? !1 : 0), t === null && (t = typeof e == "string" ? "" : typeof e == "boolean" ? !1 : 0); const r = n => typeof n == "number" ? 0 : typeof n == "string" ? 1 : 2; return r(e) !== r(t) ? r(e) - r(t) : typeof e == "string" ? e.toLowerCase().localeCompare(t.toLowerCase()) : Number(e) - Number(t) }

function eo(e) { return e instanceof Error ? W(/^#/.test(e.message) ? e.message : "#VALUE!") : e instanceof Date ? Number.isNaN(e.getTime()) ? W("#VALUE!") : pn(e) : Array.isArray(e) ? eo(e[0]) : e === void 0 ? W("#N/A") : e === null ? 0 : typeof e == "number" ? Number.isFinite(e) ? e : W("#NUM!") : typeof e == "string" || typeof e == "boolean" ? e : W("#VALUE!") }
const fu = { RANK: "RANK.EQ", STDEV: "STDEV.S", STDEVP: "STDEV.P", VAR: "VAR.S", VARP: "VAR.P", MODE: "MODE.SNGL", CONCAT: "CONCATENATE", PERCENTILE: "PERCENTILE.INC", QUARTILE: "QUARTILE.INC" };

function du(e) { let t = sn; for (const r of (fu[e] ?? e).split(".")) t = t?.[r]; return typeof t == "function" ? t : null }

function kd() { const e = ["IF", "IFERROR", "IFNA", "ISERROR", "ISBLANK", "ISNUMBER", "ISTEXT", "ROW", "COLUMN", "ROWS", "COLUMNS", "TODAY", "NOW", "RANK"],
    t = Object.keys(sn).filter(r => /^[A-Z][A-Z0-9]*$/.test(r) && typeof sn[r] == "function"); return [...new Set([...e, ...t])].sort() }

function vt(e, t) { const r = Math.min(e.r2, Math.max(t.maxRow, e.r1)),
    n = Math.min(e.c2, Math.max(t.maxCol, e.c1)),
    o = []; for (let l = e.r1; l <= r; l++) { const p = []; for (let f = e.c1; f <= n; f++) p.push(t.cell(l, f));
    o.push(p) } return o }

function Xe(e, t) { switch (e.t) {
    case "num":
    case "str":
    case "bool":
      return e.v;
    case "err":
      return W(e.v);
    case "ref":
      return t.cell(e.r, e.c);
    case "range": { const r = vt(e, t); return r.length === 1 && r[0].length === 1 ? r[0][0] : e.c1 === e.c2 && t.at.r >= e.r1 && t.at.r <= e.r2 ? t.cell(t.at.r, e.c1) : e.r1 === e.r2 && t.at.c >= e.c1 && t.at.c <= e.c2 ? t.cell(e.r1, t.at.c) : W("#VALUE!") }
    case "un": { const r = st(Xe(e.a, t)); return Y(r) ? r : e.op === "-" ? -r : e.op === "%" ? r / 100 : r }
    case "bin": { const r = Xe(e.a, t),
        n = Xe(e.b, t); if (Y(r)) return r; if (Y(n)) return n; if (e.op === "&") return er(r) + er(n); if (["=", "<>", "<", ">", "<=", ">="].includes(e.op)) { const p = uu(r, n); return e.op === "=" ? p === 0 : e.op === "<>" ? p !== 0 : e.op === "<" ? p < 0 : e.op === ">" ? p > 0 : e.op === "<=" ? p <= 0 : p >= 0 } const o = st(r),
        l = st(n); if (Y(o)) return o; if (Y(l)) return l; switch (e.op) {
        case "+":
          return o + l;
        case "-":
          return o - l;
        case "*":
          return o * l;
        case "/":
          return l === 0 ? W("#DIV/0!") : o / l;
        default: { const p = Math.pow(o, l); return Number.isFinite(p) ? p : W("#NUM!") } } }
    case "fn":
      return hu(e, t) } }

function hu(e, t) { const r = p => Xe(e.args[p], t),
    n = p => Y(p) ? p : typeof p == "string" ? /^true$/i.test(p) ? !0 : /^false$/i.test(p) ? !1 : W("#VALUE!") : !!p; switch (e.name) {
    case "IF": { if (e.args.length < 1 || e.args.length > 3) return W("#N/A"); const p = n(r(0)); return Y(p) ? p : p ? e.args.length > 1 ? r(1) ?? 0 : !0 : e.args.length > 2 ? r(2) ?? 0 : !1 }
    case "IFERROR": { const p = r(0); return Y(p) ? r(1) ?? 0 : p ?? 0 }
    case "IFNA": { const p = r(0); return Y(p) && p.e === "#N/A" ? r(1) ?? 0 : p ?? 0 }
    case "ISERROR":
      return Y(r(0));
    case "ISBLANK":
      return r(0) === null;
    case "ISNUMBER":
      return typeof r(0) == "number";
    case "ISTEXT":
      return typeof r(0) == "string";
    case "ROW":
    case "COLUMN": { const p = e.args[0]; return p ? p.t === "ref" ? e.name === "ROW" ? p.r : p.c : p.t === "range" ? e.name === "ROW" ? p.r1 : p.c1 : W("#VALUE!") : e.name === "ROW" ? t.at.r : t.at.c }
    case "ROWS":
    case "COLUMNS": { const p = e.args[0]; if (p?.t === "ref") return 1; if (p?.t !== "range") return W("#VALUE!"); const f = vt(p, t); return e.name === "ROWS" ? f.length : f[0]?.length ?? 0 }
    case "TODAY":
      return Math.floor(pn(new Date));
    case "NOW":
      return pn(new Date);
    case "RANK":
    case "RANK.EQ": { const p = st(r(0)),
        f = e.args[1]; if (Y(p)) return p; if (f?.t !== "range") return W("#N/A"); const h = vt(f, t).flat().filter(a => typeof a == "number"); if (!h.includes(p)) return W("#N/A"); const s = e.args[2] ? st(r(2)) : 0; return 1 + h.filter(a => s ? a < p : a > p).length } } const o = du(e.name); if (!o) return W("#NAME?"); const l = []; for (const p of e.args)
    if (p.t === "range") l.push(vt(p, t).map(f => f.map(h => Y(h) ? new Error(h.e) : h)));
    else { const f = Xe(p, t); if (Y(f)) return f;
      l.push(f) } try { return eo(o(...l)) } catch { return W("#VALUE!") } }

function gu(e) { if (e === "") return null; if (e.startsWith("'")) return e.slice(1); const t = e.trim(); if (/^[+-]?(\d[\d,]*\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) { const r = Number(t.replace(/,/g, "")); if (Number.isFinite(r)) return r } return /^true$/i.test(t) ? !0 : /^false$/i.test(t) ? !1 : e }

function yu(e, t, r) { const n = {},
    o = {},
    l = [],
    p = (f, h) => { const s = `${Hn(h)}${f}`,
        a = e[s]; if (a === void 0 || a === "") return null; if (o[s] === 2) return n[s]; if (o[s] === 1) return l.push(s), 0;
      o[s] = 1; let i; if (a.startsWith("=") && a.length > 1) try { i = Xe(pu(a.slice(1)), { cell: p, maxRow: t, maxCol: r, at: { r: f, c: h } }), i === null && (i = 0) } catch { i = W("#NAME?") } else i = gu(a); return n[s] = i, o[s] = 2, i }; for (const f of Object.keys(e)) { const h = /^([A-Z]+)(\d+)$/.exec(f);
    h && p(Number(h[2]), je(h[1])) } return { values: n, circular: l } }
const mu = { general: "General", number: "0.00", currency: "$#,##0.00", accounting: '_($* #,##0.00_);_($* (#,##0.00);_($* "-"??_);_(@_)', shortDate: "dd-mm-yyyy", longDate: "dd mmmm yyyy", time: "h:mm:ss AM/PM", percent: "0.00%", percentButton: "0%", fraction: "# ?/?", comma: '_(* #,##0.00_);_(* (#,##0.00);_(* "-"??_);_(@_)', scientific: "0.00E+00", text: "@" },
  bd = [{ id: "general", label: "General" }, { id: "number", label: "Number" }, { id: "currency", label: "Currency" }, { id: "accounting", label: "Accounting" }, { id: "shortDate", label: "Short Date" }, { id: "longDate", label: "Long Date" }, { id: "time", label: "Time" }, { id: "percent", label: "Percentage" }, { id: "fraction", label: "Fraction" }, { id: "scientific", label: "Scientific" }, { id: "text", label: "Text" }],
  tr = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  to = e => e.includes("%"),
  xu = e => /[₹$€£¥]/.test(e) || /\[\$/.test(e),
  qt = e => !/[#0]/.test(e) && /[dmyh]/i.test(e) && e !== "General";

function cn(e) { const t = /\.(0+)/.exec(e); return t ? t[1].length : 0 }

function Cd(e) { return !e || e === "General" ? "General" : e === "@" ? "Text" : to(e) ? "Percentage" : e.includes("_") ? "Accounting" : xu(e) ? "Currency" : /E\+/i.test(e) ? "Scientific" : /\?\/\?/.test(e) ? "Fraction" : qt(e) ? /h/i.test(e) && !/[dy]/i.test(e) ? "Time" : /mmmm/.test(e) ? "Long Date" : "Short Date" : "Number" }

function un(e) { if (Number.isInteger(e) && Math.abs(e) < 1e15) return String(e); const t = Math.abs(e); if (t !== 0 && (t >= 1e15 || t < 1e-9)) { const [r, n] = e.toExponential(5).split("e"); return `${Number(r)}E${Number(n)<0?"-":"+"}${String(Math.abs(Number(n))).padStart(2,"0")}` } return String(Number(e.toPrecision(10))) }

function no(e) { return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",") }

function nr(e, t) { const r = cu(e),
    n = h => String(h).padStart(2, "0"),
    o = r.getUTCHours(),
    l = /AM\/PM/i.test(t),
    p = { dddd: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][r.getUTCDay()], dd: n(r.getUTCDate()), d: String(r.getUTCDate()), mmmm: tr[r.getUTCMonth()], mmm: tr[r.getUTCMonth()].slice(0, 3), mm: n(r.getUTCMonth() + 1), m: String(r.getUTCMonth() + 1), yyyy: String(r.getUTCFullYear()), yy: n(r.getUTCFullYear() % 100), hh: n(l ? o % 12 || 12 : o), h: String(l ? o % 12 || 12 : o), ss: n(r.getUTCSeconds()), "AM/PM": o < 12 ? "AM" : "PM" }; let f = !1; return t.replace(/AM\/PM|dddd|dd|d|mmmm|mmm|mm|m|yyyy|yy|hh|h|ss/gi, h => { const s = h === "AM/PM" || h === "am/pm" ? "AM/PM" : h.toLowerCase(); return (s === "h" || s === "hh") && (f = !0), (s === "mm" || s === "m") && f ? s === "mm" ? n(r.getUTCMinutes()) : String(r.getUTCMinutes()) : p[s] ?? h }) }

function ku(e, t) { if (/E\+/i.test(t)) { const [s, a] = e.toExponential(cn(t)).split("e"); return `${s}E${Number(a)<0?"-":"+"}${String(Math.abs(Number(a))).padStart(2,"0")}` } const r = to(t),
    n = r ? e * 100 : e,
    o = Math.abs(n).toFixed(cn(t)),
    [l, p] = o.split("."); let f = (t.includes(",") ? no(l) : l) + (p ? `.${p}` : ""); const h = /[₹$€£¥]/.exec(t)?.[0] ?? (/\[\$([^\]-]*)/.exec(t)?.[1] || ""); return h && (f = t.includes("_") ? `${h} ${f}` : h + f), r && (f += "%"), (n < 0 && Number(o) !== 0 ? "-" : "") + f }

function bu(e, t) { const r = 10 ** t - 1,
    n = e < 0 ? "-" : "",
    o = Math.abs(e); let l = Math.floor(o); const p = o - l; let f = { p: 0, q: 1, err: p }; for (let h = 1; h <= r; h++) { const s = Math.round(p * h),
      a = Math.abs(p - s / h);
    a < f.err - 1e-12 && (f = { p: s, q: h, err: a }) } return f.p === f.q && (l++, f = { p: 0, q: 1, err: 0 }), f.p === 0 ? `${n}${l}` : `${n}${l?`${l} `:""}${f.p}/${f.q}` }

function ro(e) { const t = []; let r = "",
    n = !1,
    o = !1; for (let l = 0; l < e.length; l++) { const p = e[l]; if (p === "\\" && l + 1 < e.length) { r += p + e[++l]; continue } p === '"' ? n = !n : !n && p === "[" ? o = !0 : !n && p === "]" && (o = !1), p === ";" && !n && !o ? (t.push(r), r = "") : r += p } return t.push(r), t }
const Cu = { red: "#ff0000", blue: "#0000ff", green: "#00ff00", black: "#000000", white: "#ffffff", yellow: "#ffff00", magenta: "#ff00ff", cyan: "#00ffff" };

function rr(e, t, r) { let n; const o = t.replace(/\[([A-Za-z]+)\]/g, (u, d) => { const g = Cu[d.toLowerCase()]; return g && (n = g), g ? "" : /^\$/.test(d) ? u : "" }),
    l = [],
    p = u => l.length && "lit" in l[l.length - 1] ? l[l.length - 1].lit += u : l.push({ lit: u }); for (let u = 0; u < o.length; u++) { const d = o[u]; if (d === '"') { const g = o.indexOf('"', u + 1);
      p(o.slice(u + 1, g < 0 ? void 0 : g)), u = g < 0 ? o.length : g } else if (d === "\\") p(o[++u] ?? "");
    else if (d === "_") p(" "), u++;
    else if (d === "*") p(" "), u++;
    else if (d === "[") { const g = o.indexOf("]", u),
        y = o.slice(u + 1, g);
      y.startsWith("$") && p(y.slice(1).split("-")[0]), u = g } else if (/[0#?.,]/.test(d)) { const g = l[l.length - 1];
      g && "num" in g ? g.num += d : l.push({ num: d }) } else p(d) } const f = l.find(u => "num" in u),
    h = l.some(u => "lit" in u && u.lit.includes("%")),
    s = Math.abs(h ? e * 100 : e); let a = ""; if (f) { const u = (/\.([0#?]+)/.exec(f.num)?.[1] ?? "").length,
      d = s.toFixed(u),
      [g, y] = d.split(".");
    a = (f.num.split(".")[0].includes(",") ? no(g) : g === "0" && !/0/.test(f.num.split(".")[0]) ? "" : g) + (y ? `.${y}` : "") } const i = l.map(u => "num" in u ? u === f ? a : "" : u.lit).join(""),
    c = e < 0 && Number(s.toFixed(f ? (/\.([0#?]+)/.exec(f.num)?.[1] ?? "").length : 0)) !== 0; return { text: (r && c ? "-" : "") + i, color: n } }

function wu(e, t) { if (e === null || e === "") return { text: "", kind: "empty" }; if (Y(e)) return { text: e.e, kind: "error" }; if (typeof e == "boolean") return { text: e ? "TRUE" : "FALSE", kind: "bool" }; if (typeof e == "string") return { text: e, kind: "text" }; const r = t && t !== "General" ? t : ""; if (!r) return { text: un(e), kind: "number" }; if (r === "@") return { text: un(e), kind: "text" }; if (/^#\s+\?+\/\?+$/.test(r)) return { text: bu(e, r.split("/")[1].length), kind: "number" }; const n = ro(r); if (n.length > 1) { const o = e < 0 ? n[1] : e === 0 && n.length > 2 ? n[2] : n[0]; return qt(o) ? { text: nr(e, o), kind: "number" } : { ...rr(e, o, e < 0 && o === n[0]), kind: "number" } } return qt(r) ? { text: nr(e, r), kind: "number" } : /\[[A-Za-z]+\]|"|\(|\\/.test(r) ? { ...rr(e, r, !0), kind: "number" } : { text: ku(e, r), kind: "number" } }

function wd(e, t, r) { const n = e && e !== "General" && e !== "@" && !qt(e) ? e : "0"; let o = cn(n);
  (!e || e === "General") && typeof t == "number" && (o = Math.min(10, (un(t).split(".")[1] ?? "").length)); const l = Math.max(0, Math.min(15, o + r)),
    p = l ? `.${"0".repeat(l)}` : ""; return ro(n).map(f => { if (/\.0+/.test(f)) return f.replace(/\.0+/, p); const h = Au(f); return h < 0 ? f : f.slice(0, h + 1) + p + f.slice(h + 1) }).join(";") }

function Au(e) { let t = -1,
    r = !1; for (let n = 0; n < e.length; n++) e[n] === '"' ? r = !r : !r && e[n] === "0" && (t = n); return t }

function vu(e) { const t = e.trim(); let r; if (r = /^([+-]?\d[\d,]*\.?\d*)\s*%$/.exec(t)) { const n = Number(r[1].replace(/,/g, "")) / 100,
      o = (r[1].split(".")[1] ?? "").length; return { raw: String(Number(n.toPrecision(15))), numFmt: o ? `0.${"0".repeat(o)}%` : "0%" } } if (r = /^([₹$])\s*([+-]?\d[\d,]*\.?\d*)$/.exec(t)) { const n = (r[2].split(".")[1] ?? "").length; return { raw: r[2].replace(/,/g, ""), numFmt: `${r[1]}#,##0${n?".00":""}` } } if (r = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4}|\d{2})$/.exec(t)) { const n = r[3].length === 2 ? 2e3 + Number(r[3]) : Number(r[3]),
      o = new Date(Date.UTC(n, Number(r[2]) - 1, Number(r[1]))); if (o.getUTCMonth() === Number(r[2]) - 1 && o.getUTCDate() === Number(r[1])) return { raw: String((o.getTime() - Date.UTC(1899, 11, 30)) / 864e5), numFmt: mu.shortDate } } return { raw: e } }

function Ad(e, t) { if (!Number.isInteger(e))
    for (let r = 9; r >= 0; r--) { const n = String(Number(e.toFixed(r))); if (t(n)) return n }
  for (let r = 5; r >= 0; r--) { const [n, o] = e.toExponential(r).split("e"), l = `${Number(n).toFixed(r)}E${Number(o)<0?"-":"+"}${String(Math.abs(Number(o))).padStart(2,"0")}`; if (t(l)) return l } return null }
const Ue = 60,
  Ge = 26,
  fn = 8.43,
  Eu = 15,
  Ru = "Calibri",
  Tu = 11,
  vd = ["hair", "dotted", "dashDotDot", "dashDot", "dashed", "thin", "mediumDashDotDot", "slantDashDot", "mediumDashDot", "mediumDashed", "medium", "thick", "double"],
  Su = { normal: { top: 54, bottom: 54, left: 50.4, right: 50.4, header: 21.6, footer: 21.6 }, wide: { top: 72, bottom: 72, left: 72, right: 72, header: 36, footer: 36 }, narrow: { top: 54, bottom: 54, left: 18, right: 18, header: 21.6, footer: 21.6 } },
  Iu = { left: "", center: "", right: "" },
  Du = e => e.margins ?? Su.normal;

function Nu() { return { name: "Sheet1", cells: {}, colW: {}, rowH: {}, hiddenRows: [], hiddenCols: [], merges: [], freezeRows: 0, freezeCols: 0, filter: null, cf: [], charts: [], gridlines: !0, headings: !0, orientation: "portrait", zoom: 100 } }
const O = (e, t) => `${Hn(t)}${e}`;

function ze(e) { const t = /^\$?([A-Z]{1,3})\$?(\d+)$/i.exec(e.trim()); return t ? { r: Number(t[2]), c: je(t[1]) } : null }

function qu(e) { const [t, r] = e.split(":"), n = ze(t ?? ""), o = r === void 0 ? n : ze(r); return n && o ? oo({ r1: n.r, c1: n.c, r2: o.r, c2: o.c }) : null }
const oo = e => ({ r1: Math.min(e.r1, e.r2), c1: Math.min(e.c1, e.c2), r2: Math.max(e.r1, e.r2), c2: Math.max(e.c1, e.c2) }),
  Lu = e => e.r1 === e.r2 && e.c1 === e.c2 ? O(e.r1, e.c1) : `${O(e.r1,e.c1)}:${O(e.r2,e.c2)}`,
  Wt = (e, t, r) => t >= e.r1 && t <= e.r2 && r >= e.c1 && r <= e.c2,
  we = (e, t) => e.r1 <= t.r2 && t.r1 <= e.r2 && e.c1 <= t.c2 && t.c1 <= e.c2;

function oe(e, t) { for (let r = e.r1; r <= Math.min(e.r2, Ue); r++)
    for (let n = e.c1; n <= Math.min(e.c2, Ge); n++) t(r, n) }
const Fu = (e, t, r) => e.merges.find(n => Wt(n, t, r)) ?? null;

function Ed(e, t) { let r = { ...t }; for (let n = !0; n;) { n = !1; for (const o of e.merges) we(o, r) && (o.r1 < r.r1 || o.c1 < r.c1 || o.r2 > r.r2 || o.c2 > r.c2) && (r = { r1: Math.min(r.r1, o.r1), c1: Math.min(r.c1, o.c1), r2: Math.max(r.r2, o.r2), c2: Math.max(r.c2, o.c2) }, n = !0) } return r }

function ao(e) { let t = null; for (const r of Object.keys(e.cells)) { const n = ze(r);
    t = t ? { r1: Math.min(t.r1, n.r), c1: Math.min(t.c1, n.c), r2: Math.max(t.r2, n.r), c2: Math.max(t.c2, n.c) } : { r1: n.r, c1: n.c, r2: n.r, c2: n.c } } return t }

function Pu(e) { const t = {}; for (const [n, o] of Object.entries(e.cells)) o.raw !== "" && (t[n] = o.raw); const r = ao(e); return yu(t, r?.r2 ?? 1, r?.c2 ?? 1).values }
const dn = (e, t, r) => e.cells[O(t, r)]?.s ?? {},
  hn = (e, t, r) => e.cells[O(t, r)]?.raw ?? "";

function io(e, t, r, n) { const o = s => s === !0 ? { style: "thin", color: null } : s || null,
    l = o(dn(e, t, r).border?.[n]); if (l) return l; const [p, f, h] = n === "t" ? [t - 1, r, "b"] : n === "b" ? [t + 1, r, "t"] : n === "l" ? [t, r - 1, "r"] : [t, r + 1, "l"]; return p >= 1 && f >= 1 ? o(dn(e, p, f).border?.[h]) : null }
const it = (e, t, r, n) => !!io(e, t, r, n),
  Bu = e => e.style === "thin" && !e.color ? !0 : { ...e };

function Mu(e, t, r) { const n = e.filter; if (!n) return []; const o = []; for (let l = n.range.r1 + 1; l <= n.range.r2; l++)
    for (const [p, f] of Object.entries(n.off)) { const h = Number(p); if (f.includes(r(t[O(l, h)] ?? null, dn(e, l, h).numFmt))) { o.push(l); break } }
  return o }

function fe(e, t, r) { const n = O(t, r); return e.cells[n] ??= { raw: "" } }

function me(e, t, r) { const n = O(t, r),
    o = e.cells[n];
  o && o.raw === "" && (!o.s || Object.keys(o.s).length === 0) && delete e.cells[n] }

function Ou(e) { let t = "",
    r = 0,
    n = !1; for (const o of e) o === '"' && (n = !n), !n && o === "(" && r++, !n && o === ")" && r--, t += n || o === '"' ? o : o.toUpperCase(); return t + (r > 0 ? ")".repeat(r) : "") }

function Rd(e, t, r, n) { const o = fe(e, t, r); if (n.startsWith("=") && n.length > 1) o.raw = Ou(n);
  else if (o.s?.numFmt === "@") o.raw = n === "" ? "" : `'${n.replace(/^'/,"")}`;
  else { const l = vu(n);
    o.raw = l.raw, l.numFmt && (!o.s?.numFmt || o.s.numFmt === "General") && (o.s = { ...o.s, numFmt: l.numFmt }) } me(e, t, r) }

function Hu(e, t, r) { oe(t, (n, o) => { const l = fe(e, n, o),
      p = { ...l.s, ...r }; for (const f of Object.keys(p))(p[f] === void 0 || p[f] === !1 || p[f] === null) && delete p[f];
    l.s = p, me(e, n, o) }) }

function Td(e, t, r, n = { style: r === "thickOutside" ? "medium" : "thin", color: null }) { const o = Bu(n),
    l = !0,
    p = { bottomDouble: { b: { style: "double", color: null } }, thickBottom: { b: { style: "thick", color: null } }, topBottom: { t: l, b: l }, topThickBottom: { t: l, b: { style: "thick", color: null } }, topDoubleBottom: { t: l, b: { style: "double", color: null } } },
    f = (h, s, a) => { const i = fe(e, h, s),
        c = { ...i.s?.border, ...a }; for (const u of Object.keys(c)) c[u] || delete c[u];
      i.s = { ...i.s }, Object.keys(c).length ? i.s.border = c : delete i.s.border, me(e, h, s) };
  oe(t, (h, s) => { const a = h === t.r1,
      i = h === t.r2,
      c = s === t.c1,
      u = s === t.c2; if (r === "none") f(h, s, { t: !1, r: !1, b: !1, l: !1 }), a && h > 1 && f(h - 1, s, { b: !1 }), i && f(h + 1, s, { t: !1 }), c && s > 1 && f(h, s - 1, { r: !1 }), u && f(h, s + 1, { l: !1 });
    else if (r === "all") f(h, s, { t: o, r: o, b: o, l: o });
    else if (r === "outside" || r === "thickOutside") f(h, s, { ...a && { t: o }, ...i && { b: o }, ...c && { l: o }, ...u && { r: o } });
    else if (r === "inside") f(h, s, { ...!a && { t: o }, ...!i && { b: o }, ...!c && { l: o }, ...!u && { r: o } });
    else if (p[r]) { const d = p[r];
      f(h, s, { ...a && d.t && { t: d.t }, ...i && { b: d.b } }) } else r === "top" && a ? f(h, s, { t: o }) : r === "bottom" && i ? f(h, s, { b: o }) : r === "left" && c ? f(h, s, { l: o }) : r === "right" && u && f(h, s, { r: o }) }) }

function Sd(e, t, r) { oe(t, (n, o) => { const l = e.cells[O(n, o)];
    l && (r !== "formats" && (l.raw = ""), r !== "contents" && delete l.s, me(e, n, o)) }), r !== "contents" && (e.merges = e.merges.filter(n => !we(n, t)), e.cf = e.cf.filter(n => !we(n.range, t))) }

function Id(e, t, r) { if (t.r1 === t.r2 && t.c1 === t.c2) return;
  e.merges = e.merges.filter(l => !we(l, t)); let n = null;
  oe(t, (l, p) => { const f = e.cells[O(l, p)];!n && f && f.raw !== "" && (n = { raw: f.raw, s: f.s }), f && (f.raw = "") }); const o = fe(e, t.r1, t.c1);
  n && (o.raw = n.raw, o.s = { ...n.s, ...o.s }), r && (o.s = { ...o.s, hAlign: "center" }), oe(t, (l, p) => me(e, l, p)), e.merges.push({ ...t }) }

function Dd(e, t) { e.merges = e.merges.filter(r => !we(r, t)) }
const Nd = (e, t) => e.merges.some(r => we(r, t)),
  Uu = /(?<![A-Z0-9_.$])(\$?)([A-Z]{1,3})(\$?)(\d{1,7})(?::(\$?)([A-Z]{1,3})(\$?)(\d{1,7}))?(?![A-Z0-9_(.])/g,
  _t = e => `${e.absC?"$":""}${Hn(e.col)}${e.absR?"$":""}${e.row}`;

function Yt(e, t) { return e.startsWith("=") ? e.split(/("(?:[^"]|"")*")/).map((r, n) => n % 2 ? r : r.replace(Uu, (o, l, p, f, h, s, a, i, c) => { const u = { absC: !!l, col: je(p), absR: !!f, row: Number(h) },
      d = a ? { absC: !!s, col: je(a), absR: !!i, row: Number(c) } : null,
      g = t(u, d, !1),
      y = d ? t(d, u, !0) : null; return !g || d && !y ? "#REF!" : d ? `${_t(g)}:${_t(y)}` : _t(g) })).join("") : e }

function Un(e, t, r) { return Yt(e, n => { const o = n.absR ? n.row : n.row + t,
      l = n.absC ? n.col : n.col + r; return o < 1 || l < 1 ? null : { ...n, row: o, col: l } }) }

function qd(e) { const t = []; return e.startsWith("=") && Yt(e.toUpperCase(), (r, n, o) => (o || t.push(oo({ r1: r.row, c1: r.col, r2: n?.row ?? r.row, c2: n?.col ?? r.col })), r)), t }

function Kt(e, t, r, n, o) { const l = t === "row",
    p = r + n - 1,
    f = u => o ? u < r ? u : u > p ? u - n : null : u >= r ? u + n : u,
    h = {}; for (const [u, d] of Object.entries(e.cells)) { const g = ze(u),
      y = f(l ? g.r : g.c);
    y === null || y > (l ? Ue : Ge) || (h[l ? O(y, g.c) : O(g.r, y)] = d) } for (const u of Object.values(h)) u.raw.startsWith("=") && (u.raw = Yt(u.raw, (d, g, y) => { const x = l ? d.row : d.col; let b = f(x); if (b === null) { const m = g ? l ? g.row : g.col : null; if (m === null || m >= r && m <= p || (b = y ? r - 1 : r, b < 1)) return null } return l ? { ...d, row: b } : { ...d, col: b } }));
  e.cells = h; const s = u => { const [d, g] = l ? [u.r1, u.r2] : [u.c1, u.c2]; let y = f(d),
        x = f(g); return y === null && x === null && d >= r && g <= p || (y === null && (y = r), x === null && (x = r - 1), x < y) ? null : l ? { ...u, r1: y, r2: x } : { ...u, c1: y, c2: x } },
    a = u => u.flatMap(d => (g => g ? [{ ...d, range: g }] : [])(s(d.range))); if (e.merges = e.merges.flatMap(u => (d => d && (d.r1 !== d.r2 || d.c1 !== d.c2) ? [d] : [])(s(u))), e.cf = a(e.cf), e.charts = e.charts.map(u => ({ ...u, range: s(u.range) ?? u.range })), e.filter) { const u = s(e.filter.range);
    e.filter = u ? { range: u, off: l ? e.filter.off : Object.fromEntries(Object.entries(e.filter.off).flatMap(([d, g]) => (y => y === null ? [] : [
        [y, g]
      ])(f(Number(d))))) } : null } const i = u => Object.fromEntries(Object.entries(u).flatMap(([d, g]) => (y => y === null ? [] : [
      [y, g]
    ])(f(Number(d))))),
    c = u => u.flatMap(d => (g => g === null ? [] : [g])(f(d)));
  l ? (e.rowH = i(e.rowH), e.hiddenRows = c(e.hiddenRows), e.freezeRows >= r && (e.freezeRows = Math.max(0, e.freezeRows + (o ? -n : n)))) : (e.colW = i(e.colW), e.hiddenCols = c(e.hiddenCols), e.freezeCols >= r && (e.freezeCols = Math.max(0, e.freezeCols + (o ? -n : n)))) }

function Ld(e, t, r) { if (Kt(e, "row", t, r, !1), t > 1)
    for (let n = 1; n <= Ge; n++)(o => o && Object.keys(o).length && oe({ r1: t, c1: n, r2: t + r - 1, c2: n }, l => fe(e, l, n).s = { ...o, border: o.border && { ...o.border } }))(e.cells[O(t - 1, n)]?.s) }

function Fd(e, t, r) { if (Kt(e, "col", t, r, !1), t > 1) { for (let n = 1; n <= Ue; n++)(o => o && Object.keys(o).length && oe({ r1: n, c1: t, r2: n, c2: t + r - 1 }, (l, p) => fe(e, n, p).s = { ...o, border: o.border && { ...o.border } }))(e.cells[O(n, t - 1)]?.s); if (e.colW[t - 1] !== void 0)
      for (let n = t; n < t + r; n++) e.colW[n] = e.colW[t - 1] } }
const Pd = (e, t, r) => Kt(e, "row", t, r, !0),
  Bd = (e, t, r) => Kt(e, "col", t, r, !0);

function Md(e, t, r, n, o) { const l = t === "row" ? "hiddenRows" : "hiddenCols",
    p = new Set(e[l]); for (let f = r; f <= n; f++) o ? p.add(f) : p.delete(f);
  e[l] = [...p].sort((f, h) => f - h) }

function Od(e, t, r, n, o, l) { const p = t.r1 + (o ? 1 : 0),
    f = []; for (let c = p; c <= t.r2; c++) f.push(c); const h = c => c === null || c === "" ? 3 : typeof c == "number" ? 0 : typeof c == "string" ? 1 : 2,
    s = c => l[O(c, r)] ?? null,
    a = [...f].sort((c, u) => { const d = s(c),
        g = s(u); if (h(d) === 3 || h(g) === 3) return h(d) - h(g); const y = h(d) !== h(g) ? h(d) - h(g) : typeof d == "string" ? d.toLowerCase().localeCompare(String(g).toLowerCase()) : Number(d) - Number(g); return n ? y : -y }),
    i = new Map; for (const c of f)
    for (let u = t.c1; u <= t.c2; u++) i.set(O(c, u), e.cells[O(c, u)]);
  a.forEach((c, u) => { const d = f[u]; for (let g = t.c1; g <= t.c2; g++) { const y = i.get(O(c, g));
      y ? e.cells[O(d, g)] = { raw: Un(y.raw, d - c, 0), s: y.s } : delete e.cells[O(d, g)] } }) }

function Gu(e, t, r) { const n = r.r2 > t.r2 || r.r1 < t.r1,
    o = t.r2 - t.r1 + 1,
    l = t.c2 - t.c1 + 1,
    p = f => { if (f.length < 2 || f.some(s => s === "" || s.startsWith("=") || !Number.isFinite(Number(s)))) return null; const h = Number(f[1]) - Number(f[0]); return f.every((s, a) => a === 0 || Math.abs(Number(s) - Number(f[a - 1]) - h) < 1e-9) ? h : null };
  oe(r, (f, h) => { if (Wt(t, f, h)) return; const s = n ? f - t.r1 : h - t.c1,
      a = n ? o : l,
      i = (s % a + a) % a,
      c = n ? { r: t.r1 + i, c: h } : { r: f, c: t.c1 + i },
      u = e.cells[O(c.r, c.c)],
      d = []; for (let b = 0; b < a; b++) d.push(n ? hn(e, t.r1 + b, h) : hn(e, f, t.c1 + b)); const g = p(d); let y = u?.raw ?? ""; if (y.startsWith("=")) y = Un(y, f - c.r, h - c.c);
    else if (g !== null) y = String(Number((Number(d[0]) + g * s).toPrecision(12)));
    else { const b = /^(.*?)(\d+)$/.exec(y);
      b && a === 1 && !Number.isFinite(Number(y)) && (y = b[1] + (Number(b[2]) + s)) } const x = fe(e, f, h);
    x.raw = y, x.s = u?.s ? { ...u.s, border: u.s.border && { ...u.s.border } } : void 0, x.s || delete x.s, me(e, f, h) }) }

function zu(e, t) { if (!we(e, t)) return [e]; const r = [];
  e.r1 < t.r1 && r.push({ ...e, r2: t.r1 - 1 }), e.r2 > t.r2 && r.push({ ...e, r1: t.r2 + 1 }); const n = Math.max(e.r1, t.r1),
    o = Math.min(e.r2, t.r2); return e.c1 < t.c1 && r.push({ r1: n, r2: o, c1: e.c1, c2: t.c1 - 1 }), e.c2 > t.c2 && r.push({ r1: n, r2: o, c1: t.c2 + 1, c2: e.c2 }), r }

function Hd(e, t, r) { const n = t.r2 - t.r1 + 1,
    o = t.c2 - t.c1 + 1,
    p = r.r1 === r.r2 && r.c1 === r.c2 ? { r1: r.r1, c1: r.c1, r2: Math.min(Ue, r.r1 + n - 1), c2: Math.min(Ge, r.c1 + o - 1) } : { ...r },
    f = new Map;
  oe(t, (d, g) => f.set(O(d, g), e.cells[O(d, g)]?.s)); const h = e.merges.filter(d => d.r1 >= t.r1 && d.r2 <= t.r2 && d.c1 >= t.c1 && d.c2 <= t.c2),
    s = e.cf.filter(d => we(d.range, t)),
    a = d => d.r1 >= p.r1 && d.r2 <= p.r2 && d.c1 >= p.c1 && d.c2 <= p.c2;
  e.cf = e.cf.flatMap(d => zu(d.range, p).map(g => ({ ...d, range: g }))), oe(p, (d, g) => { const y = f.get(O(t.r1 + (d - p.r1) % n, t.c1 + (g - p.c1) % o)),
      x = fe(e, d, g);
    y ? x.s = structuredClone(y) : delete x.s, me(e, d, g) }), e.merges = e.merges.filter(d => !we(d, p)); for (let d = p.r1; d <= p.r2; d += n)
    for (let g = p.c1; g <= p.c2; g += o) { const y = d - t.r1,
        x = g - t.c1; for (const b of h) { const m = { r1: b.r1 + y, c1: b.c1 + x, r2: b.r2 + y, c2: b.c2 + x };
        a(m) && e.merges.push(m) } for (const b of s) { const m = { r1: Math.max(b.range.r1, t.r1) + y, c1: Math.max(b.range.c1, t.c1) + x, r2: Math.min(b.range.r2, t.r2) + y, c2: Math.min(b.range.c2, t.c2) + x },
          C = { r1: Math.max(m.r1, p.r1), c1: Math.max(m.c1, p.c1), r2: Math.min(m.r2, p.r2), c2: Math.min(m.c2, p.c2) };
        C.r1 <= C.r2 && C.c1 <= C.c2 && e.cf.push({ ...b, range: C }) } }
  const i = d => d.r1 === 1 && d.r2 >= Ue,
    c = d => d.c1 === 1 && d.c2 >= Ge,
    u = (d, g, y) => { d[g] === void 0 ? delete d[y] : d[y] = d[g] }; if (i(t) && i(p))
    for (let d = p.c1; d <= p.c2; d++) u(e.colW, t.c1 + (d - p.c1) % o, d); if (c(t) && c(p))
    for (let d = p.r1; d <= p.r2; d++) u(e.rowH, t.r1 + (d - p.r1) % n, d); return p }
const Ud = { redFill: { fill: "#ffc7ce", color: "#9c0006", label: "Light Red Fill with Dark Red Text" }, yellowFill: { fill: "#ffeb9c", color: "#9c5700", label: "Yellow Fill with Dark Yellow Text" }, greenFill: { fill: "#c6efce", color: "#006100", label: "Green Fill with Dark Green Text" }, lightRedFill: { fill: "#ffc7ce", label: "Light Red Fill" }, redText: { color: "#9c0006", label: "Red Text" }, redBorder: { border: "#9c0006", label: "Red Border" } };

function Gd(e, t) { const r = []; return oe(e.range, (n, o) => r.push(t[O(n, o)] ?? null)), r }
const or = e => typeof e == "string" ? e.toLowerCase() : String(e),
  $u = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4 - Date.UTC(1899, 11, 30)) / 864e5),
  zd = ["Yesterday", "Today", "Tomorrow", "In the last 7 days", "Last week", "This week", "Next week", "Last month", "This month", "Next month"];

function Vu(e, t, r) { const n = Math.floor(e),
    o = p => p - ((p - 1) % 7 + 7) % 7,
    l = p => { const f = new Date(Date.UTC(1899, 11, 30) + p * 864e5); return f.getUTCFullYear() * 12 + f.getUTCMonth() }; switch (t) {
    case "Yesterday":
      return n === r - 1;
    case "Today":
      return n === r;
    case "Tomorrow":
      return n === r + 1;
    case "In the last 7 days":
      return n > r - 7 && n <= r;
    case "Last week":
      return o(n) === o(r) - 7;
    case "This week":
      return o(n) === o(r);
    case "Next week":
      return o(n) === o(r) + 7;
    case "Last month":
      return l(n) === l(r) - 1;
    case "This month":
      return l(n) === l(r);
    case "Next month":
      return l(n) === l(r) + 1 } return !1 }

function $d(e, t, r = [], n = $u()) { if (t === null || t === "" || typeof t == "object") return !1; if (e.op === "contains") return String(t).toLowerCase().includes(e.a.toLowerCase()); if (e.op === "dateOccurring") return typeof t == "number" && Vu(t, e.a, n); if (e.op === "duplicate" || e.op === "unique") { const p = r.filter(f => f !== null && f !== "" && typeof f != "object" && or(f) === or(t)).length; return e.op === "duplicate" ? p > 1 : p === 1 } const o = r.filter(p => typeof p == "number"); if (e.op === "aboveAvg" || e.op === "belowAvg") { if (typeof t != "number" || !o.length) return !1; const p = o.reduce((f, h) => f + h, 0) / o.length; return e.op === "aboveAvg" ? t > p : t < p } if (e.op === "top" || e.op === "bottom" || e.op === "topPct" || e.op === "bottomPct") { if (typeof t != "number" || !o.length) return !1; const p = e.op === "topPct" || e.op === "bottomPct",
      f = Math.max(1, Math.floor(p ? o.length * Number(e.a) / 100 : Number(e.a))),
      h = e.op.startsWith("top"),
      s = [...o].sort((i, c) => h ? c - i : i - c),
      a = s[Math.min(f, s.length) - 1]; return h ? t >= a : t <= a } const l = Number(e.a); return e.op === "eq" ? Number.isFinite(l) && e.a.trim() !== "" ? t === l : String(t).toLowerCase() === e.a.toLowerCase() : typeof t != "number" ? !1 : e.op === "gt" ? t > l : e.op === "lt" ? t < l : t >= Math.min(l, Number(e.b)) && t <= Math.max(l, Number(e.b)) }

function Vd(e, t, r) { const n = r === "down" || r === "up",
    o = r === "left" || r === "up",
    l = n ? t.r2 - t.r1 + 1 : t.c2 - t.c1 + 1,
    p = (i, c) => n ? c >= t.c1 && c <= t.c2 && i >= t.r1 : i >= t.r1 && i <= t.r2 && c >= t.c1; if (e.merges.some(i => { const [c, u, d, g, y] = n ? [i.c1, i.c2, t.c1, t.c2, i.r2 >= t.r1] : [i.r1, i.r2, t.r1, t.r2, i.c2 >= t.c1]; return y && c <= g && u >= d && (c < d || u > g) })) return "This operation will cause some merged cells to unmerge. Do you wish to continue?"; const h = (i, c) => { if (!p(i, c)) return { r: i, c }; if (o && Wt(t, i, c)) return null; const u = o ? -l : l; return n ? { r: i + u, c } : { r: i, c: c + u } },
    s = {}; for (const [i, c] of Object.entries(e.cells)) { const u = ze(i),
      d = h(u.r, u.c);!d || d.r > Ue || d.c > Ge || (s[O(d.r, d.c)] = c) } for (const i of Object.values(s)) i.raw.startsWith("=") && (i.raw = Yt(i.raw, (c, u) => { if (u) { const g = n ? Math.min(c.col, u.col) : Math.min(c.row, u.row),
        y = n ? Math.max(c.col, u.col) : Math.max(c.row, u.row); if (n ? g < t.c1 || y > t.c2 : g < t.r1 || y > t.r2) return c } const d = h(c.row, c.col); return d ? { ...c, row: d.r, col: d.c } : null }));
  e.cells = s; const a = i => { const c = h(i.r1, i.c1),
      u = h(i.r2, i.c2); return c && u ? { r1: c.r, c1: c.c, r2: u.r, c2: u.c } : null }; return e.merges = e.merges.flatMap(i => (c => c ? [c] : [])(a(i))), e.cf = e.cf.flatMap(i => (c => c ? [{ ...i, range: c }] : [])(a(i.range))), null }

function Wd(e, t, r) { let n = t;
  r === "down" && n.r1 === n.r2 && n.r1 > 1 && (n = { ...n, r1: n.r1 - 1 }), r === "right" && n.c1 === n.c2 && n.c1 > 1 && (n = { ...n, c1: n.c1 - 1 }); const o = r === "down" ? { ...n, r2: n.r1 } : r === "up" ? { ...n, r1: n.r2 } : r === "right" ? { ...n, c2: n.c1 } : { ...n, c1: n.c2 },
    l = new Map;
  oe(o, (p, f) => l.set(O(p, f), e.cells[O(p, f)])), oe(n, (p, f) => { if (Wt(o, p, f)) return; const h = r === "down" || r === "up" ? o.r1 : p,
      s = r === "right" || r === "left" ? o.c1 : f,
      a = l.get(O(h, s)),
      i = fe(e, p, f);
    i.raw = a?.raw.startsWith("=") ? Un(a.raw, p - h, f - s) : a?.raw ?? "", a?.s ? i.s = structuredClone(a.s) : delete i.s, me(e, p, f) }) }

function Yd(e, t, r, n) { const o = r.by === "columns" ? t.c2 - t.c1 + 1 : t.r2 - t.r1 + 1,
    l = r.by === "columns" ? t.r2 - t.r1 + 1 : t.c2 - t.c1 + 1; for (let p = 0; p < o; p++) { const f = c => r.by === "columns" ? { r: t.r1 + c, c: t.c1 + p } : { r: t.r1 + p, c: t.c1 + c },
      h = f(0); if (r.type === "autofill") { Gu(e, { r1: h.r, c1: h.c, r2: h.r, c2: h.c }, r.by === "columns" ? { r1: t.r1, c1: h.c, r2: t.r2, c2: h.c } : { r1: h.r, c1: t.c1, r2: h.r, c2: t.c2 }); continue } const s = n[O(h.r, h.c)]; if (typeof s != "number") continue; const a = e.cells[O(h.r, h.c)]?.s; let i = s; for (let c = 1; c < l && (r.type === "linear" ? i = i + r.step : r.type === "growth" ? i = i * r.step : i = Wu(i, r.unit, r.step), !(r.stop !== null && (r.step >= 0 || r.type === "growth" ? i > r.stop : i < r.stop))); c++) { const u = f(c),
        d = fe(e, u.r, u.c);
      d.raw = String(Number(i.toPrecision(15))), a && (d.s = structuredClone(a)), me(e, u.r, u.c) } } }

function Wu(e, t, r) { if (t === "day") return e + r; if (t === "weekday") { let f = e; for (let h = Math.abs(r); h > 0;) { f += r < 0 ? -1 : 1; const s = ((Math.floor(f) - 1) % 7 + 7) % 7;
      s !== 0 && s !== 6 && h-- } return f } const n = 864e5,
    o = f => new Date((f < 60 ? Date.UTC(1899, 11, 31) : Date.UTC(1899, 11, 30)) + f * n),
    l = f => { const h = Math.round((f.getTime() - Date.UTC(1899, 11, 30)) / n); return h >= 61 ? h : h - 1 },
    p = o(e); return t === "month" ? p.setUTCMonth(p.getUTCMonth() + r) : p.setUTCFullYear(p.getUTCFullYear() + r), l(p) }

function Kd(e, t, r) { const n = []; for (let l = t.r1; l <= t.r2; l++) n.push(...hn(e, l, t.c1).split(/\s+/).filter(Boolean)); const o = []; for (const l of n) { const p = o[o.length - 1];
    p !== void 0 && r(`${p} ${l}`) ? o[o.length - 1] = `${p} ${l}` : o.push(l) } if (o.length > t.r2 - t.r1 + 1) return !1; for (let l = t.r1; l <= t.r2; l++) { const p = fe(e, l, t.c1);
    p.raw = o[l - t.r1] ?? "", me(e, l, t.c1) } return !0 }

function Yu(e) { const t = Nu(); for (const [r, n] of Object.entries(e)) t.cells[r.toUpperCase()] = { raw: String(n) }; return t }
const Ku = { hair: "hair", thin: "thin", medium: "medium", thick: "thick", double: "double", dotted: "dotted", dashed: "dashed" },
  Ct = (e, t, r, n) => { const o = io(e, t, r, n); return o ? Ku[o.style] ?? "other" : null },
  Ju = { top: "top", middle: "center", bottom: "bottom", justify: "justify", distributed: "distributed" };

function Zu(e, t = Pu(e)) { const r = {}; for (const [s, a] of Object.entries(e.cells)) { const i = a.raw.startsWith("=") && a.raw.length > 1,
      c = t[s] ?? null; if (c === null && !i) continue; const { r: u, c: d } = ze(s), g = a.s ?? {};
    r[s] = { value: Y(c) ? c.e : c, formula: i ? a.raw : null, bold: !!g.bold, italic: !!g.italic, underline: !!g.underline, fontName: g.fontName ?? Ru, fontSizePt: g.fontSize ?? Tu, fontColor: g.color ?? null, fillColor: g.fill ?? null, horizontalAlign: g.hAlign === "left" || g.hAlign === "center" || g.hAlign === "right" ? g.hAlign : "general", numberFormat: g.numFmt ?? "General", merged: !!Fu(e, u, d), wrapText: !!g.wrap, hasBorder: ["t", "r", "b", "l"].every(y => it(e, u, d, y)), underlineStyle: g.underline ? g.underlineStyle ?? "single" : null, subscript: !!g.sub, superscript: !!g.sup, borders: { top: it(e, u, d, "t"), bottom: it(e, u, d, "b"), left: it(e, u, d, "l"), right: it(e, u, d, "r") }, borderStyles: { top: Ct(e, u, d, "t"), bottom: Ct(e, u, d, "b"), left: Ct(e, u, d, "l"), right: Ct(e, u, d, "r") }, verticalAlign: Ju[g.vAlign ?? "bottom"], indentLevel: g.indent ?? 0 } } const n = ao(e) ?? { r2: 1, c2: 1 },
    o = Math.min(n.r2 + 5, Ue + 5),
    l = Math.min(n.c2 + 3, Ge + 3),
    p = {}; for (let s = 1; s <= l; s++) p[s] = e.colW[s] ?? e.stdWidth ?? fn; const f = {}; for (let s = 1; s <= o; s++) f[s] = e.rowH[s] ?? Eu; const h = new Set([...e.hiddenRows, ...Mu(e, t, (s, a) => wu(s, a).text)]); return { activeSheetName: e.name, sheets: [{ name: e.name, cells: r, geometry: { rowCount: o, colCount: l, hiddenRows: [...h].sort((s, a) => s - a), hiddenCols: [...e.hiddenCols], colWidths: p, standardWidth: e.stdWidth ?? fn, rowHeights: f }, freezeRows: e.freezeRows, freezeCols: e.freezeCols, hasAutoFilter: !!e.filter, hasConditionalFormatting: e.cf.length > 0, charts: e.charts.map(s => ({ kind: s.kind, hasTitle: !!s.title, title: s.title })), orientation: e.orientation, margins: { ...Du(e) }, header: { ...e.header ?? Iu }, zoom: e.zoom, gridlines: e.gridlines, paperSize: e.paperSize ?? "letter", printArea: e.printArea ? Lu(e.printArea) : null, fitToPage: e.fitTo ?? null, printGridlines: !!e.printGridlines }] } }

function Le(e, t, r) { const n = e.questions.reduce((o, l) => o + l.marks, 0); return { schema: 1, id: e.id, app: "excel", title: t, timeLimitSec: e.durationSec, passMarks: r ?? Math.ceil(n * .36), set: e } }

function Jd(e) { const t = Yu(e.startCells); if (e.autoFitColumns) { const r = {}; for (const [n, o] of Object.entries(t.cells)) { const l = ze(n);
      r[l.c] = Math.max(r[l.c] ?? 0, o.raw.length) } for (const [n, o] of Object.entries(r)) o + 2 > fn && (t.colW[Number(n)] = Math.round((o * 1.05 + 2) * 100) / 100) } for (const r of e.startFormats ?? []) { const n = qu(r.range); if (!n) continue; const o = {};
    r.bold !== void 0 && (o.bold = r.bold || void 0), r.fontSizePt !== void 0 && (o.fontSize = r.fontSizePt), r.verticalAlign && (o.vAlign = r.verticalAlign === "center" ? "middle" : r.verticalAlign === "bottom" ? void 0 : r.verticalAlign), Hu(t, n, o) } return t }

function Zd(e, t, r) { const n = Po(Zu(t, r), e.set); return { total: n.maxTotal, earned: n.total, passed: n.total >= e.passMarks, questions: n.perQuestion.map(o => { const l = o.failedAssertion ? String(o.failedAssertion) : "",
        p = l ? l[0].toUpperCase() + l.slice(1) + "." : ""; return { id: o.questionId, marks: o.marks, earned: o.awarded, pass: o.passed, checks: [{ pass: o.passed, message: { en: p, hi: p } }] } }) } }
const Xu = { A1: "ID CODE", B1: "NAME", C1: "ADDRESS", D1: "M/F", E1: "Mobile no.", F1: "Batch", G1: "Course", H1: "Course fee", A2: "MS-001", B2: "Chandrapal", C2: "Sikar", D2: "MALE", E2: 9509680333, F2: "Nov-24", G2: "TYPING", H2: 2e3, A3: "MS-002", B3: "Sangeeta Jakhar", C3: "Doojod", D3: "FEMALE", E3: 9509680334, F3: "Aug-24", G3: "RS-CIT", H3: 4200, A4: "MS-003", B4: "Nikhil Tailor", C4: "Dhod", D4: "male", E4: 9509680335, F4: "Dec-24", G4: "TYPING", H4: 2e3, A5: "MS-004", B5: "Arun Kumar", C5: "Nechawa", D5: "MALE", E5: 9509680336, F5: "Dec-24", G5: "TALLY PRIME", H5: 15500, A6: "MS-005", B6: "Anjali Sharma", C6: "Sikar", D6: "FEMALE", E6: 9509680337, F6: "Oct-24", G6: "RS-CIT", H6: 4200, A7: "MS-006", B7: "Lalit Sharma", C7: "Sikar", D7: "male", E7: 9509680338, F7: "Dec-24", G7: "RS-CIT", H7: 4200, A8: "MS-007", B8: "Surendra Singh", C8: "Dhod", D8: "Male", E8: 9509680339, F8: "Oct-24", G8: "Adv EXCEL", H8: 8500, A9: "MS-008", B9: "Chaina Ram", C9: "Nechawa", D9: "MALE", E9: 9509680340, F9: "Dec-24", G9: "office 365", H9: 9500, A10: "MS-009", B10: "Sunita Khokhar", C10: "SIKAR", D10: "FEMALE", E10: 9509680341, F10: "Nov-24", G10: "office 365 + google suite", H10: 18500, A11: "MS-010", B11: "Vinay Khichar", C11: "Gokulpura", D11: "MALE", E11: 9509680342, F11: "Dec-24", G11: "TALLY + GST Return", H11: 22500 },
  lt = "ID CODE",
  lo = { id: "excel-rssb-ldc-01", label: "RSSB LDC — Excel Home Tab (Model Paper ME05)", language: "hindi", durationSec: 900, startCells: Xu, instructions: [{ hi: '"LDC TEST 2026" नामक पत्रक से A3:H13 तक का आँकड़ा पत्रक-1 में प्रतिलिपि करके चिपकाएँ तथा समस्त आँकड़ों पर मूल स्वरूप (Default Formatting) लागू करें।', en: 'Copy the data from the "LDC TEST 2026" sheet into Sheet 1 and apply default formatting to all of it.' }, { hi: "मूल स्वरूप (Default Formatting) का अर्थ है पंक्ति मोड़ (Wrap Text) तथा स्तम्भ की चौड़ाई स्वतः समायोजित (AutoFit Column Width) करना।", en: "Default formatting means Wrap Text and AutoFit Column Width." }, { hi: "परीक्षा में Ctrl, Double Click तथा Right Click का उपयोग नहीं करना है।", en: "Ctrl, double-click and right-click may not be used during the test." }], questions: [{ id: "q1", no: 1, marks: 10, text: { hi: "प्रथम पंक्ति के ऊपर एक नई पंक्ति जोड़ें तथा प्रथम स्तम्भ के बाद एक नया स्तम्भ जोड़ें।", en: "Insert a new row above the first row, and a new column after the first column." }, selector: { type: "sheet" }, assertions: [{ kind: "rowInserted", anchor: { by: "value", col: "A", value: lt }, position: "above" }, { kind: "columnInserted", anchor: { by: "header", value: lt }, position: "after" }] }, { id: "q2", no: 2, marks: 10, text: { hi: "नाम वाले स्तम्भ के बाद एक रिक्त स्तम्भ जोड़ें तथा तीसरी पंक्ति के बाद एक रिक्त पंक्ति जोड़ें।", en: "Insert a blank column after the NAME column, and a blank row after the third row." }, selector: { type: "sheet" }, assertions: [{ kind: "columnInserted", anchor: { by: "header", value: "NAME" }, position: "after" }, { kind: "rowInserted", anchor: { by: "value", col: "A", value: "MS-001" }, position: "below" }] }, { id: "q3", no: 3, marks: 10, text: { hi: "प्रथम चार अभिलेखों के आईडी कोड पर लाल भराव रंग, श्वेत अक्षर रंग तथा गाढ़ा अक्षर लागू करें।", en: "Apply a red fill, white font colour and bold to the first four records' ID CODE cells." }, selector: { type: "cellsAt", col: { by: "header", value: lt }, rows: [{ by: "value", col: "A", value: "MS-001" }, { by: "value", col: "A", value: "MS-002" }, { by: "value", col: "A", value: "MS-003" }, { by: "value", col: "A", value: "MS-004" }] }, assertions: [{ kind: "cellFillChanged" }, { kind: "cellFontColorChanged" }, { kind: "cellBold" }] }, { id: "q4", no: 4, marks: 10, text: { hi: "समस्त शीर्षकों को मध्य (क्षैतिज) में रखें, गाढ़ा करें तथा हल्का नीला भराव रंग लागू करें।", en: "Centre all the headings horizontally, make them bold, and apply a light blue fill." }, selector: { type: "rowCells", row: { by: "value", col: "A", value: lt } }, assertions: [{ kind: "cellAlign", expected: "center" }, { kind: "cellBold" }, { kind: "cellFillChanged" }] }, { id: "q5", no: 5, marks: 10, text: { hi: "प्रथम व द्वितीय रिक्त पंक्ति को छिपाएँ तथा आईडी कोड वाले स्तंभ के बाद द्वितीय रिक्त स्तंभ को छिपाएँ। तत्पश्चात छिपाई गई द्वितीय पंक्ति को पुनः प्रदर्शित करें।", en: "Hide the first and second blank rows, and hide the second blank column after the ID CODE column. Then unhide the second hidden row." }, selector: { type: "sheet" }, assertions: [{ kind: "rowHidden", anchor: { by: "blankAbove", col: "A", value: lt, nth: 1 } }, { kind: "columnHidden", anchor: { by: "blankAfter", value: "NAME", nth: 1 } }, { kind: "rowVisible", anchor: { by: "blankBelow", col: "A", value: "MS-001", nth: 1 } }] }] },
  Gn = [
    ["Ramesh", "JAIPUR", "AJMER", 135, 2.5, 450],
    ["Sunita", "KOTA", "BUNDI", 36, .75, 120],
    ["Arjun", "UDAIPUR", "CHITTORGARH", 112, 2, 380],
    ["Meena", "BIKANER", "NAGAUR", 113, 2.25, 400],
    ["Imran", "JODHPUR", "PALI", 72, 1.5, 260],
    ["Kavita", "SIKAR", "JHUNJHUNU", 70, 1.25, 240]
  ],
  Qu = { A1: "Traveller", B1: "Starting Point", C1: "Destination", D1: "Distance (km)", E1: "Time (hours)", F1: "Speed (km/h)", G1: "Fare (Rs)", H1: "Starting Point (lowercase)", ...Object.fromEntries(Gn.flatMap(([e, t, r, n, o, l], p) => { const f = p + 2; return [
        [`A${f}`, e],
        [`B${f}`, t],
        [`C${f}`, r],
        [`D${f}`, n],
        [`E${f}`, o],
        [`G${f}`, l]
      ] })) },
  ju = Object.fromEntries(Gn.map(([, , , e, t], r) => [`F${r+2}`, Math.round(e / t * 1e6) / 1e6])),
  _u = Object.fromEntries(Gn.map(([, e], t) => [`H${t+2}`, e.toLowerCase()])),
  ef = { id: "excel-rssb-ldc-02", label: "RSSB LDC — Excel Efficiency Paper (English)", language: "english", durationSec: 600, autoFitColumns: !0, changedCellsZero: !0, startCells: Qu, startFormats: [{ range: "A1:H1", bold: !0 }, { range: "B2:B6", verticalAlign: "top" }], instructions: [{ en: "The given cells must not be changed or deleted: a task on a changed cell earns no marks, even if it was done right.", hi: "दिए गए cells में बदलाव या delete न करें: बदले गए cell पर किए गए सही task के भी अंक नहीं मिलेंगे।" }, { en: "In the blank cells, work only with a formula or function.", hi: "खाली cells में केवल formula या function से गणना करें।" }], questions: [{ id: "q1", no: 1, marks: 1, selector: { type: "range", from: "A1", to: "H1" }, assertions: [{ kind: "cellUnderlineStyle", expected: "double" }], text: { en: "Apply Double underline on the cell range A1:H1." } }, { id: "q2", no: 2, marks: 1, selector: { type: "range", from: "A4", to: "E4" }, assertions: [{ kind: "cellSubscript" }], text: { en: "Apply subscript effect on the text of the cell range A4:E4." } }, { id: "q3", no: 3, marks: 1, selector: { type: "range", from: "A7", to: "E7" }, assertions: [{ kind: "cellFillFamily", family: "purple" }], text: { en: "Apply Purple cell background color on the cell range A7:E7." } }, { id: "q4", no: 4, marks: 1, selector: { type: "range", from: "A1", to: "H1" }, assertions: [{ kind: "cellNotBold" }], text: { en: "Remove Bold effect on the text of the cell range A1:H1." } }, { id: "q5", no: 5, marks: 1, selector: { type: "range", from: "A2", to: "E2" }, assertions: [{ kind: "cellFontSize", expectedPt: 12 }], text: { en: "Change the font size to 12 on the text of the cell range A2:E2." } }, { id: "q6", no: 6, marks: 1, selector: { type: "range", from: "A3", to: "E3" }, assertions: [{ kind: "cellItalic" }], text: { en: "Apply Italic effect to the text of the cell range A3:E3." } }, { id: "q7", no: 7, marks: 1, selector: { type: "range", from: "A5", to: "E5" }, assertions: [{ kind: "cellBorderSides", sides: ["top", "bottom"] }], text: { en: "Apply Top and Bottom Border to the cell range A5:E5." } }, { id: "q8", no: 8, marks: 1, selector: { type: "range", from: "G2", to: "G6" }, assertions: [{ kind: "cellFontColorFamily", family: "blue" }], text: { en: "Apply Font Color Blue to the cell range G2:G6." } }, { id: "q9", no: 9, marks: 1, selector: { type: "range", from: "B2", to: "B6" }, assertions: [{ kind: "cellVerticalAlign", expected: "bottom" }], text: { en: "Apply Bottom Align to the cell range B2:B6." } }, { id: "q10", no: 10, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetOrientation", expected: "landscape" }], text: { en: "Set the Page Orientation to Landscape." } }, { id: "q11", no: 11, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "sheetMargin", side: "top", value: 2.2 }, { kind: "sheetMargin", side: "header", value: 3 }], text: { en: "Set the Page Top Margin to 2.2 and Header Margin to 3." } }, { id: "q12", no: 12, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "headerPageNumber", section: "right" }], text: { en: "Insert Page number in the Right Section of the Page Header." } }, { id: "q13", no: 13, marks: 3, selector: { type: "range", from: "A2", to: "A7" }, assertions: [{ kind: "cellIndent", expected: 1, align: "right" }], text: { en: "Apply Right Indent value 1 on the text of the cell range A2:A7." } }, { id: "q14", no: 14, marks: 4, selector: { type: "range", from: "F2", to: "F7" }, assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: ju }], text: { en: "Using the appropriate function / formula, calculate the Speed in the cell range F2:F7. [Speed = Distance/Time]" } }, { id: "q15", no: 15, marks: 4, selector: { type: "range", from: "H2", to: "H7" }, assertions: [{ kind: "usesFormula", anyOf: ["LOWER"] }, { kind: "cellValuesMatch", expected: _u }], text: { en: 'Using the appropriate function / formula in the cell range H2:H7, display the text of the column "Starting Point" in lowercase.' } }] },
  zn = [
    [101, "Anita Sharma", 78, 65, 82],
    [102, "Rahul Meena", 56, 71, 64],
    [103, "Pooja Saini", 88, 79, 91],
    [104, "Vikram Singh", 45, 58, 52],
    [105, "Neha Jain", 67, 84, 73],
    [106, "Suresh Kumar", 72, 60, 69]
  ],
  tf = { A1: "Roll No", B1: "Student Name", C1: "Hindi", D1: "English", E1: "Maths", F1: "Total", G1: "Average", ...Object.fromEntries(zn.flatMap(([e, t, r, n, o], l) => { const p = l + 2; return [
        [`A${p}`, e],
        [`B${p}`, t],
        [`C${p}`, r],
        [`D${p}`, n],
        [`E${p}`, o]
      ] })) },
  nf = Object.fromEntries(zn.map(([, , e, t, r], n) => [`F${n+2}`, e + t + r])),
  rf = Object.fromEntries(zn.map(([, , e, t, r], n) => [`G${n+2}`, Math.round((e + t + r) / 3 * 1e6) / 1e6])),
  of = { id: "excel-rssb-ldc-03", label: "RSSB LDC — Excel Practice Paper 03 (Easy)", language: "english", durationSec: 600, autoFitColumns: !0, changedCellsZero: !0, startCells: tf, instructions: [{ en: "The given cells must not be changed or deleted: a task on a changed cell earns no marks, even if it was done right.", hi: "दिए गए cells में बदलाव या delete न करें: बदले गए cell पर किए गए सही task के भी अंक नहीं मिलेंगे।" }, { en: "In the blank cells, work only with a formula or function.", hi: "खाली cells में केवल formula या function से गणना करें।" }], questions: [{ id: "q1", no: 1, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellBold" }], text: { en: "Apply Bold effect on the text of the cell range A1:G1.", hi: "सेल रेंज A1:G1 के text पर Bold effect लगाएँ।" } }, { id: "q2", no: 2, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellFillFamily", family: "yellow" }], text: { en: "Apply Yellow cell background color on the cell range A1:G1.", hi: "सेल रेंज A1:G1 पर Yellow रंग का cell background (Fill Color) लगाएँ।" } }, { id: "q3", no: 3, marks: 1, selector: { type: "range", from: "B2", to: "B7" }, assertions: [{ kind: "cellItalic" }], text: { en: "Apply Italic effect to the text of the cell range B2:B7.", hi: "सेल रेंज B2:B7 के text पर Italic effect लगाएँ।" } }, { id: "q4", no: 4, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellFontSize", expectedPt: 14 }], text: { en: "Change the font size to 14 on the text of the cell range A1:G1.", hi: "सेल रेंज A1:G1 के text का font size 14 करें।" } }, { id: "q5", no: 5, marks: 1, selector: { type: "range", from: "A2", to: "A7" }, assertions: [{ kind: "cellAlign", expected: "center" }], text: { en: "Apply Center alignment to the cell range A2:A7.", hi: "सेल रेंज A2:A7 पर Center alignment लगाएँ।" } }, { id: "q6", no: 6, marks: 1, selector: { type: "range", from: "C2", to: "E7" }, assertions: [{ kind: "cellFontColorFamily", family: "blue" }], text: { en: "Apply Font Color Blue to the cell range C2:E7.", hi: "सेल रेंज C2:E7 पर Blue रंग का Font Color लगाएँ।" } }, { id: "q7", no: 7, marks: 1, selector: { type: "range", from: "A1", to: "E7" }, assertions: [{ kind: "cellHasBorder" }], text: { en: "Apply All Borders to the cell range A1:E7.", hi: "सेल रेंज A1:E7 पर All Borders लगाएँ।" } }, { id: "q8", no: 8, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellWrapped" }], text: { en: "Apply Wrap Text to the cell range A1:G1.", hi: "सेल रेंज A1:G1 पर Wrap Text लगाएँ।" } }, { id: "q9", no: 9, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetOrientation", expected: "landscape" }], text: { en: "Set the Page Orientation to Landscape.", hi: "Page Orientation को Landscape करें।" } }, { id: "q10", no: 10, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetMargin", side: "top", value: 2 }], text: { en: "Set the Page Top Margin to 2.", hi: "Page का Top Margin 2 करें।" } }, { id: "q11", no: 11, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "headerPageNumber", section: "center" }], text: { en: "Insert Page number in the Center Section of the Page Header.", hi: "Page Header के Center Section में Page number डालें।" } }, { id: "q12", no: 12, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "sheetFrozen", rows: 1 }], text: { en: "Freeze the Top Row of the sheet.", hi: "शीट की Top Row को Freeze करें।" } }, { id: "q13", no: 13, marks: 3, selector: { type: "sheet" }, assertions: [{ kind: "hasAutoFilter" }], text: { en: "Apply Filter to the data in the cell range A1:G7.", hi: "सेल रेंज A1:G7 के data पर Filter लगाएँ।" } }, { id: "q14", no: 14, marks: 4, selector: { type: "range", from: "F2", to: "F7" }, assertions: [{ kind: "usesFormula", anyOf: ["SUM"] }, { kind: "cellValuesMatch", expected: nf }], text: { en: "Using the SUM function, calculate the Total of Hindi, English and Maths in the cell range F2:F7.", hi: "SUM function से सेल रेंज F2:F7 में Hindi, English और Maths का Total निकालें।" } }, { id: "q15", no: 15, marks: 4, selector: { type: "range", from: "G2", to: "G7" }, assertions: [{ kind: "usesFormula", anyOf: ["AVERAGE"] }, { kind: "cellValuesMatch", expected: rf }], text: { en: "Using the AVERAGE function, calculate the Average of Hindi, English and Maths in the cell range G2:G7.", hi: "AVERAGE function से सेल रेंज G2:G7 में Hindi, English और Maths का Average निकालें।" } }] },
  $n = [
    ["Register", "Paper", 25, 48.5],
    ["Ball Pen", "Writing", 120, 6.25],
    ["Stapler", "Office", 15, 85],
    ["File Cover", "Paper", 200, 4.75],
    ["Ink Pad", "Office", 12, 32.5],
    ["Marker", "Writing", 40, 18]
  ],
  af = { A1: "Item", B1: "Category", C1: "Quantity", D1: "Rate (Rs)", E1: "Amount (Rs)", F1: "Item (Capital)", ...Object.fromEntries($n.flatMap(([e, t, r, n], o) => { const l = o + 2; return [
        [`A${l}`, e],
        [`B${l}`, t],
        [`C${l}`, r],
        [`D${l}`, n]
      ] })) },
  lf = Object.fromEntries($n.map(([, , e, t], r) => [`E${r+2}`, Math.round(e * t * 1e6) / 1e6])),
  sf = Object.fromEntries($n.map(([e], t) => [`F${t+2}`, e.toUpperCase()])),
  pf = { id: "excel-rssb-ldc-04", label: "RSSB LDC — Excel Practice Paper 04 (Exam level)", language: "english", durationSec: 600, autoFitColumns: !0, changedCellsZero: !0, startCells: af, startFormats: [{ range: "A1:F1", bold: !0 }, { range: "B2:B7", verticalAlign: "top" }], instructions: [{ en: "The given cells must not be changed or deleted: a task on a changed cell earns no marks, even if it was done right.", hi: "दिए गए cells में बदलाव या delete न करें: बदले गए cell पर किए गए सही task के भी अंक नहीं मिलेंगे।" }, { en: "In the blank cells, work only with a formula or function.", hi: "खाली cells में केवल formula या function से गणना करें।" }], questions: [{ id: "q1", no: 1, marks: 1, selector: { type: "range", from: "A1", to: "F1" }, assertions: [{ kind: "cellNotBold" }], text: { en: "Remove Bold effect on the text of the cell range A1:F1.", hi: "सेल रेंज A1:F1 के text से Bold effect हटाएँ।" } }, { id: "q2", no: 2, marks: 1, selector: { type: "range", from: "A1", to: "F1" }, assertions: [{ kind: "cellUnderlineStyle", expected: "double" }], text: { en: "Apply Double underline on the cell range A1:F1.", hi: "सेल रेंज A1:F1 पर Double underline लगाएँ।" } }, { id: "q3", no: 3, marks: 1, selector: { type: "range", from: "A3", to: "D3" }, assertions: [{ kind: "cellSubscript" }], text: { en: "Apply subscript effect on the text of the cell range A3:D3.", hi: "सेल रेंज A3:D3 के text पर subscript effect लगाएँ।" } }, { id: "q4", no: 4, marks: 1, selector: { type: "range", from: "A7", to: "D7" }, assertions: [{ kind: "cellFillFamily", family: "green" }], text: { en: "Apply Green cell background color on the cell range A7:D7.", hi: "सेल रेंज A7:D7 पर Green रंग का cell background (Fill Color) लगाएँ।" } }, { id: "q5", no: 5, marks: 1, selector: { type: "range", from: "A2", to: "D2" }, assertions: [{ kind: "cellFontSize", expectedPt: 12 }], text: { en: "Change the font size to 12 on the text of the cell range A2:D2.", hi: "सेल रेंज A2:D2 के text का font size 12 करें।" } }, { id: "q6", no: 6, marks: 1, selector: { type: "range", from: "A4", to: "D4" }, assertions: [{ kind: "cellItalic" }], text: { en: "Apply Italic effect to the text of the cell range A4:D4.", hi: "सेल रेंज A4:D4 के text पर Italic effect लगाएँ।" } }, { id: "q7", no: 7, marks: 1, selector: { type: "range", from: "A6", to: "D6" }, assertions: [{ kind: "cellBorderSides", sides: ["top", "bottom"] }], text: { en: "Apply Top and Bottom Border to the cell range A6:D6.", hi: "सेल रेंज A6:D6 पर Top and Bottom Border लगाएँ।" } }, { id: "q8", no: 8, marks: 1, selector: { type: "range", from: "C2", to: "C7" }, assertions: [{ kind: "cellFontColorFamily", family: "red" }], text: { en: "Apply Font Color Red to the cell range C2:C7.", hi: "सेल रेंज C2:C7 पर Red रंग का Font Color लगाएँ।" } }, { id: "q9", no: 9, marks: 1, selector: { type: "range", from: "B2", to: "B7" }, assertions: [{ kind: "cellVerticalAlign", expected: "bottom" }], text: { en: "Apply Bottom Align to the cell range B2:B7.", hi: "सेल रेंज B2:B7 पर Bottom Align लगाएँ।" } }, { id: "q10", no: 10, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetOrientation", expected: "landscape" }], text: { en: "Set the Page Orientation to Landscape.", hi: "Page Orientation को Landscape करें।" } }, { id: "q11", no: 11, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "sheetMargin", side: "left", value: 1.5 }, { kind: "sheetMargin", side: "footer", value: 2 }], text: { en: "Set the Page Left Margin to 1.5 and Footer Margin to 2.", hi: "Page का Left Margin 1.5 और Footer Margin 2 करें।" } }, { id: "q12", no: 12, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "headerPageNumber", section: "left" }], text: { en: "Insert Page number in the Left Section of the Page Header.", hi: "Page Header के Left Section में Page number डालें।" } }, { id: "q13", no: 13, marks: 3, selector: { type: "range", from: "D2", to: "D7" }, assertions: [{ kind: "numberFormat", decimals: 2 }], text: { en: "Apply Number format with 2 decimal places to the cell range D2:D7.", hi: "सेल रेंज D2:D7 पर 2 decimal places वाला Number format लगाएँ।" } }, { id: "q14", no: 14, marks: 4, selector: { type: "range", from: "E2", to: "E7" }, assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: lf }], text: { en: "Using the appropriate function / formula, calculate the Amount in the cell range E2:E7. [Amount = Quantity x Rate]", hi: "उचित function / formula से सेल रेंज E2:E7 में Amount निकालें। [Amount = Quantity x Rate]" } }, { id: "q15", no: 15, marks: 4, selector: { type: "range", from: "F2", to: "F7" }, assertions: [{ kind: "usesFormula", anyOf: ["UPPER"] }, { kind: "cellValuesMatch", expected: sf }], text: { en: 'Using the appropriate function / formula in the cell range F2:F7, display the text of the column "Item" in capital letters (uppercase).', hi: 'सेल रेंज F2:F7 में उचित function / formula से "Item" कॉलम का text capital letters (uppercase) में दिखाएँ।' } }] },
  xt = [
    ["Kamla Devi", "Accounts", 32e3, 3e3],
    ["Mohan Lal", "Stores", 28500, 2500],
    ["Farida Khan", "Accounts", 41e3, 3500],
    ["Ravi Verma", "Establishment", 36500, 3e3],
    ["Geeta Kumari", "Accounts", 25500, 2e3],
    ["Harish Joshi", "Stores", 47e3, 4e3]
  ],
  cf = { A1: "Employee", B1: "Section", C1: "Basic Pay", D1: "Allowance", E1: "DA (42%)", F1: "Gross Pay", G1: "Grade", A9: "Employees in Accounts", ...Object.fromEntries(xt.flatMap(([e, t, r, n], o) => { const l = o + 2; return [
        [`A${l}`, e],
        [`B${l}`, t],
        [`C${l}`, r],
        [`D${l}`, n]
      ] })) },
  so = e => Math.round(e * 1e6) / 1e6,
  uf = Object.fromEntries(xt.map(([, , e], t) => [`E${t+2}`, so(e * .42)])),
  ff = Object.fromEntries(xt.map(([, , e, t], r) => [`F${r+2}`, so(e + t + e * .42)])),
  df = Object.fromEntries(xt.map(([, , e, t], r) => [`G${r+2}`, e + t + e * .42 >= 5e4 ? "A" : "B"])),
  hf = xt.filter(([, e]) => e === "Accounts").length,
  gf = { id: "excel-rssb-ldc-05", label: "RSSB LDC — Excel Practice Paper 05 (Hard)", language: "english", durationSec: 600, autoFitColumns: !0, changedCellsZero: !0, startCells: cf, startFormats: [{ range: "A1:G1", bold: !0 }], instructions: [{ en: "The given cells must not be changed or deleted: a task on a changed cell earns no marks, even if it was done right.", hi: "दिए गए cells में बदलाव या delete न करें: बदले गए cell पर किए गए सही task के भी अंक नहीं मिलेंगे।" }, { en: "In the blank cells, work only with a formula or function.", hi: "खाली cells में केवल formula या function से गणना करें।" }], questions: [{ id: "q1", no: 1, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellFontName", expected: "Times New Roman" }], text: { en: "Change the font of the cell range A1:G1 to Times New Roman.", hi: "सेल रेंज A1:G1 का font Times New Roman करें।" } }, { id: "q2", no: 2, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellFillFamily", family: "purple" }], text: { en: "Apply Purple cell background color on the cell range A1:G1.", hi: "सेल रेंज A1:G1 पर Purple रंग का cell background (Fill Color) लगाएँ।" } }, { id: "q3", no: 3, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellFontColorFamily", family: "white" }], text: { en: "Apply Font Color White to the cell range A1:G1.", hi: "सेल रेंज A1:G1 पर White रंग का Font Color लगाएँ।" } }, { id: "q4", no: 4, marks: 1, selector: { type: "range", from: "C2", to: "D7" }, assertions: [{ kind: "numberFormat", category: "currency" }], text: { en: "Apply Currency format to the cell range C2:D7.", hi: "सेल रेंज C2:D7 पर Currency format लगाएँ।" } }, { id: "q5", no: 5, marks: 1, selector: { type: "range", from: "B2", to: "B7" }, assertions: [{ kind: "cellIndent", expected: 2, align: "left" }], text: { en: "Apply Left Indent value 2 on the text of the cell range B2:B7.", hi: "सेल रेंज B2:B7 के text पर Left Indent value 2 लगाएँ।" } }, { id: "q6", no: 6, marks: 1, selector: { type: "range", from: "A1", to: "G1" }, assertions: [{ kind: "cellVerticalAlign", expected: "center" }], text: { en: "Apply Middle Align to the cell range A1:G1.", hi: "सेल रेंज A1:G1 पर Middle Align लगाएँ।" } }, { id: "q7", no: 7, marks: 1, selector: { type: "range", from: "A2", to: "D7" }, assertions: [{ kind: "cellHasBorder" }], text: { en: "Apply All Borders to the cell range A2:D7.", hi: "सेल रेंज A2:D7 पर All Borders लगाएँ।" } }, { id: "q8", no: 8, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "columnHidden", anchor: { by: "header", value: "Allowance" } }], text: { en: 'Hide the column "Allowance".', hi: '"Allowance" कॉलम को Hide करें।' } }, { id: "q9", no: 9, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetFrozen", rows: 1, cols: 1 }], text: { en: "Freeze the first row and the first column together (Freeze Panes at B2).", hi: "पहली row और पहला column एक साथ Freeze करें (B2 पर Freeze Panes)।" } }, { id: "q10", no: 10, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetMargin", side: "bottom", value: 2.5 }], text: { en: "Set the Page Bottom Margin to 2.5.", hi: "Page का Bottom Margin 2.5 करें।" } }, { id: "q11", no: 11, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "sheetMargin", side: "header", value: 1.5 }, { kind: "sheetMargin", side: "footer", value: 1.5 }], text: { en: "Set the Page Header Margin and Footer Margin to 1.5.", hi: "Page का Header Margin और Footer Margin 1.5 करें।" } }, { id: "q12", no: 12, marks: 2, selector: { type: "range", from: "E2", to: "E7" }, assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: uf }], text: { en: "Using a formula, calculate DA in the cell range E2:E7 as 42% of the Basic Pay.", hi: "formula से सेल रेंज E2:E7 में DA निकालें, जो Basic Pay का 42% है।" } }, { id: "q13", no: 13, marks: 3, selector: { type: "range", from: "F2", to: "F7" }, assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: ff }], text: { en: "Using the appropriate function / formula, calculate the Gross Pay in the cell range F2:F7. [Gross Pay = Basic Pay + Allowance + DA]", hi: "उचित function / formula से सेल रेंज F2:F7 में Gross Pay निकालें। [Gross Pay = Basic Pay + Allowance + DA]" } }, { id: "q14", no: 14, marks: 4, selector: { type: "range", from: "G2", to: "G7" }, assertions: [{ kind: "usesFormula", anyOf: ["IF"] }, { kind: "cellValuesMatch", expected: df }], text: { en: 'Using the IF function in the cell range G2:G7, show Grade "A" when the Gross Pay is 50000 or more, otherwise "B".', hi: 'सेल रेंज G2:G7 में IF function से Grade दिखाएँ: Gross Pay 50000 या उससे अधिक हो तो "A", नहीं तो "B"।' } }, { id: "q15", no: 15, marks: 4, selector: { type: "range", from: "B9", to: "B9" }, assertions: [{ kind: "usesFormula", anyOf: ["COUNTIF"] }, { kind: "cellValue", expected: hf }], text: { en: 'Using the COUNTIF function in the cell B9, count how many employees are in the "Accounts" section.', hi: 'सेल B9 में COUNTIF function से गिनें कि "Accounts" section में कितने कर्मचारी हैं।' } }] },
  Vn = [
    ["April", 412, 7.5],
    ["May", 538, 7.5],
    ["June", 601, 8],
    ["July", 476, 8],
    ["August", 455, 8],
    ["September", 389, 8.25]
  ],
  yf = { A1: "Month", B1: "Units Used", C1: "Rate (Rs)", D1: "Bill (Rs)", E1: "*", A8: "Total Units", A10: "* Rate per unit", ...Object.fromEntries(Vn.flatMap(([e, t, r], n) => { const o = n + 2; return [
        [`A${o}`, e],
        [`B${o}`, t],
        [`C${o}`, r]
      ] })) },
  mf = Object.fromEntries(Vn.map(([, e, t], r) => [`D${r+2}`, Math.round(e * t * 1e6) / 1e6])),
  xf = Vn.reduce((e, [, t]) => e + t, 0),
  kf = { id: "excel-rssb-ldc-06", label: "RSSB LDC — Excel Practice Paper 06 (Page setup and view)", language: "english", durationSec: 600, autoFitColumns: !0, changedCellsZero: !0, startCells: yf, instructions: [{ en: "The given cells must not be changed or deleted: a task on a changed cell earns no marks, even if it was done right.", hi: "दिए गए cells में बदलाव या delete न करें: बदले गए cell पर किए गए सही task के भी अंक नहीं मिलेंगे।" }, { en: "In the blank cells, work only with a formula or function.", hi: "खाली cells में केवल formula या function से गणना करें।" }], questions: [{ id: "q1", no: 1, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetZoom", expected: 120 }], text: { en: "Set the Zoom of the sheet to 120%.", hi: "शीट का Zoom 120% करें।" } }, { id: "q2", no: 2, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetGridlines", shown: !1 }], text: { en: "Hide the Gridlines of the sheet (View tab).", hi: "शीट की Gridlines छिपाएँ (View टैब)।" } }, { id: "q3", no: 3, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetPaperSize", expected: "legal" }], text: { en: "Set the Paper Size to Legal.", hi: "Paper Size को Legal करें।" } }, { id: "q4", no: 4, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetPrintGridlines" }], text: { en: "Set the Gridlines to print (Page Layout > Sheet Options).", hi: "Gridlines को print होने के लिए सेट करें (Page Layout > Sheet Options)।" } }, { id: "q5", no: 5, marks: 1, selector: { type: "cell", ref: "E1" }, assertions: [{ kind: "cellSuperscript" }], text: { en: "Apply Superscript effect on the text of the cell E1.", hi: "सेल E1 के text पर Superscript effect लगाएँ।" } }, { id: "q6", no: 6, marks: 1, selector: { type: "range", from: "A1", to: "C7" }, assertions: [{ kind: "rangeOutline", style: "thick" }], text: { en: "Apply Thick Box Border (Thick Outside Borders) to the cell range A1:C7.", hi: "सेल रेंज A1:C7 पर Thick Box Border (Thick Outside Borders) लगाएँ।" } }, { id: "q7", no: 7, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetColumnWidth", anchor: { by: "header", value: "Month" }, expected: 15 }], text: { en: 'Set the Column Width of the column "Month" to exactly 15.', hi: '"Month" कॉलम की Column Width ठीक 15 करें।' } }, { id: "q8", no: 8, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetRowHeight", anchor: { by: "value", col: "A", value: "Month" }, expected: 30 }], text: { en: "Set the Row Height of row 1 to exactly 30.", hi: "पंक्ति 1 की Row Height ठीक 30 करें।" } }, { id: "q9", no: 9, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetOrientation", expected: "landscape" }], text: { en: "Set the Page Orientation to Landscape.", hi: "Page Orientation को Landscape करें।" } }, { id: "q10", no: 10, marks: 1, selector: { type: "sheet" }, assertions: [{ kind: "sheetFitToPage", wide: 1, tall: 1 }], text: { en: "Scale the sheet to Fit to 1 page wide by 1 tall (Page Setup).", hi: "Page Setup में शीट को 1 page wide by 1 tall में Fit करें।" } }, { id: "q11", no: 11, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "sheetPrintArea", from: "A1", to: "D8" }], text: { en: "Set the Print Area to the cell range A1:D8.", hi: "सेल रेंज A1:D8 को Print Area सेट करें।" } }, { id: "q12", no: 12, marks: 2, selector: { type: "sheet" }, assertions: [{ kind: "headerPageNumber", section: "right" }], text: { en: "Insert Page number in the Right Section of the Page Header.", hi: "Page Header के Right Section में Page number डालें।" } }, { id: "q13", no: 13, marks: 3, selector: { type: "range", from: "C2", to: "C7" }, assertions: [{ kind: "numberFormat", decimals: 2 }], text: { en: "Apply Number format with 2 decimal places to the cell range C2:C7.", hi: "सेल रेंज C2:C7 पर 2 decimal places वाला Number format लगाएँ।" } }, { id: "q14", no: 14, marks: 4, selector: { type: "range", from: "D2", to: "D7" }, assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: mf }], text: { en: "Using the appropriate function / formula, calculate the Bill in the cell range D2:D7. [Bill = Units Used x Rate]", hi: "उचित function / formula से सेल रेंज D2:D7 में Bill निकालें। [Bill = Units Used x Rate]" } }, { id: "q15", no: 15, marks: 4, selector: { type: "cell", ref: "B8" }, assertions: [{ kind: "usesFormula", anyOf: ["SUM"] }, { kind: "cellValue", expected: xf }], text: { en: "Using the SUM function in the cell B8, calculate the Total Units of all six months.", hi: "सेल B8 में SUM function से सभी छह महीनों की Total Units निकालें।" } }] },
  bf = { A1: "Employee", B1: "Department", C1: "Basic Pay", D1: "Allowance", E1: "Total", A2: "Anil Kumar", B2: "Accounts", C2: 24e3, D2: 4800, A3: "Priya Sharma", B3: "Administration", C3: 31e3, D3: 6200, A4: "Ravi Verma", B4: "Accounts", C4: 27500, D4: 5500, A5: "Sunita Devi", B5: "Stores", C5: 22e3, D5: 4400, A6: "Manoj Singh", B6: "Administration", C6: 35e3, D6: 7e3, A8: "Total Basic Pay", A9: "Average Basic Pay", A10: "Highest Basic Pay", A11: "Employees above 25000" },
  po = { id: "excel-set-01", label: "Excel Efficiency Test 1 — Salary Sheet", language: "english", durationSec: 600, startCells: bf, autoFitColumns: !0, questions: [{ id: "q1", no: 1, marks: 3, text: { en: "In cell E2, use a formula to add Basic Pay and Allowance, so E2 shows the total pay." }, selector: { type: "cell", ref: "E2" }, assertions: [{ kind: "isFormula" }, { kind: "cellValue", expected: 28800 }] }, { id: "q2", no: 2, marks: 3, text: { en: "In cell B8, use the SUM function to total all Basic Pay values (C2:C6)." }, selector: { type: "cell", ref: "B8" }, assertions: [{ kind: "usesFormula", anyOf: ["SUM"] }, { kind: "formulaReferences", from: "C2", to: "C6" }, { kind: "cellValue", expected: 139500 }] }, { id: "q3", no: 3, marks: 3, text: { en: "In cell B9, use the AVERAGE function to find the average Basic Pay (C2:C6)." }, selector: { type: "cell", ref: "B9" }, assertions: [{ kind: "usesFormula", anyOf: ["AVERAGE"] }, { kind: "cellValue", expected: 27900 }] }, { id: "q4", no: 4, marks: 3, text: { en: "In cell B10, use the MAX function to find the highest Basic Pay (C2:C6)." }, selector: { type: "cell", ref: "B10" }, assertions: [{ kind: "usesFormula", anyOf: ["MAX"] }, { kind: "cellValue", expected: 35e3 }] }, { id: "q5", no: 5, marks: 3, text: { en: "In cell B11, use COUNTIF to count how many employees have Basic Pay above 25000." }, selector: { type: "cell", ref: "B11" }, assertions: [{ kind: "usesFormula", anyOf: ["COUNTIF", "COUNTIFS"] }, { kind: "cellValue", expected: 3 }] }, { id: "q6", no: 6, marks: 3, text: { en: "Make the heading row (A1 to E1) bold." }, selector: { type: "range", from: "A1", to: "E1" }, assertions: [{ kind: "cellBold" }] }, { id: "q7", no: 7, marks: 3, text: { en: "Centre-align the heading row (A1 to E1)." }, selector: { type: "range", from: "A1", to: "E1" }, assertions: [{ kind: "cellAlign", expected: "center" }] }, { id: "q8", no: 8, marks: 3, text: { en: "Apply a background fill colour of your choice to the heading row (A1 to E1)." }, selector: { type: "range", from: "A1", to: "E1" }, assertions: [{ kind: "cellFillChanged" }] }, { id: "q9", no: 9, marks: 3, text: { en: "Format the Basic Pay column (C2 to C6) as Currency." }, selector: { type: "range", from: "C2", to: "C6" }, assertions: [{ kind: "numberFormat", category: "currency" }] }, { id: "q10", no: 10, marks: 3, text: { en: "In cell F2, divide Anil Kumar’s Basic Pay (C2) by the Total Basic Pay (B8), then format F2 as a percentage. Do not multiply by 100 — the percentage format does that for you." }, selector: { type: "cell", ref: "F2" }, assertions: [{ kind: "isFormula" }, { kind: "numberFormat", category: "percent" }] }, { id: "q11", no: 11, marks: 4, text: { en: "Set the font of the heading row (A1 to E1) to Times New Roman, size 14." }, selector: { type: "range", from: "A1", to: "E1" }, assertions: [{ kind: "cellFontName", expected: "Times New Roman" }, { kind: "cellFontSize", expectedPt: 14 }] }, { id: "q12", no: 12, marks: 4, text: { en: "Apply borders to the data table (A1 to E6)." }, selector: { type: "range", from: "A1", to: "E6" }, assertions: [{ kind: "cellHasBorder" }] }, { id: "q13", no: 13, marks: 4, text: { en: "Freeze the heading row so it stays visible when scrolling." }, selector: { type: "sheet" }, assertions: [{ kind: "sheetFrozen", rows: 1 }] }, { id: "q14", no: 14, marks: 4, text: { en: "Apply an AutoFilter to the data table." }, selector: { type: "sheet" }, assertions: [{ kind: "hasAutoFilter" }] }, { id: "q15", no: 15, marks: 4, text: { en: "Select C1:C6 and insert a column chart of the Basic Pay values." }, selector: { type: "sheet" }, assertions: [{ kind: "hasChart", chartKind: "column" }] }] },
  Cf = [{ id: "word-rssb-ldc-01", label: "RSSB LDC — वर्ड दक्षता पेपर 01 (राष्ट्रीय ध्वज)", language: "hindi", durationSec: 600, changedTextZeroes: !0, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1", shading: "#D9D9D9" }, content: [{ type: "text", text: "राष्ट्रीय ध्वज किसी भी देश की पहचान और गौरव का प्रतीक होता है। भारत के झंडे को तिरंगा कहा जाता है क्योंकि इसमें तीन रंग हैं। स्वतंत्रता संग्राम के समय अनेक सेनानियों ने इसी झंडे के सम्मान के लिए अपना जीवन समर्पित कर दिया।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "तिरंगे में सबसे ऊपर केसरिया रंग होता है, जो साहस और त्याग का प्रतीक माना जाता है। बीच में सफेद रंग शांति और सत्य को दर्शाता है, जबकि सबसे नीचे का हरा रंग देश की हरियाली, उर्वरता और समृद्धि का संकेत देता है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "सफेद पट्टी के मध्य में नीले रंग का अशोक चक्र बना होता है, जिसमें चौबीस तीलियाँ होती हैं। यह चक्र निरंतर प्रगति और गतिशीलता का प्रतीक है। इसे सारनाथ स्थित अशोक के सिंह स्तंभ से लिया गया है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "संविधान सभा ने बाईस जुलाई सन् उन्नीस सौ सैंतालीस को वर्तमान स्वरूप वाले ध्वज को राष्ट्रीय ध्वज के रूप में स्वीकार किया। ध्वज की लंबाई और चौड़ाई का अनुपात तीन और दो का होता है।" }] }, { type: "paragraph", attrs: { pid: "p5" }, content: [{ type: "text", text: "भारतीय ध्वज संहिता में ध्वज फहराने के नियम दिए गए हैं। आम नागरिक भी सम्मानपूर्वक किसी भी दिन अपने घर या कार्यालय पर ध्वज फहरा सकते हैं, परंतु ध्वज का अपमान करना दंडनीय अपराध है।", marks: [{ type: "doubleStrike" }] }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "रंग या भाग", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अर्थ" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "स्थान" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "केसरिया", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "साहस और त्याग" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "ऊपर" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सफेद", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "शांति और सत्य" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "मध्य" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हरा", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "समृद्धि और हरियाली" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "नीचे" }] }] }] }] }] }, questions: [{ id: "q1", no: 1, label: "1 (अ)", text: { hi: "पृष्ठ का ओरिएंटेशन लैंडस्केप (Landscape) सेट करें।", en: "Set the page orientation to Landscape." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }] }, { id: "q2", no: 1, label: "1 (ब)", text: { hi: 'द्वितीय पैराग्राफ़ की राईट इंडेंटेशन (Right Indentation) को 1.1" सेट करें।', en: 'Set the right indentation of the second paragraph to 1.1".' }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentRight", expectedIn: 1.1 }] }, { id: "q3", no: 1, label: "1 (ब)", text: { hi: 'तृतीय पैराग्राफ़ की राईट इंडेंटेशन (Right Indentation) को 1.1" सेट करें।', en: 'Set the right indentation of the third paragraph to 1.1".' }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "indentRight", expectedIn: 1.1 }] }, { id: "q4", no: 1, label: "1 (स)", text: { hi: "द्वितीय पैराग्राफ में 1.5 लाइन स्पेसिंग (Line Spacing) सेट करें।", en: "Set 1.5 line spacing in the second paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q5", no: 1, label: "1 (स)", text: { hi: "तृतीय पैराग्राफ में 1.5 लाइन स्पेसिंग (Line Spacing) सेट करें।", en: "Set 1.5 line spacing in the third paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q6", no: 2, label: "2 (अ)", text: { hi: "प्रथम पैराग्राफ की बैकग्राउंड कलर / शेडिंग (Background Color/Shading) इफेक्ट को दूर (REMOVE) करें।", en: "Remove the background colour / shading of the first paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "shadingRemoved" }] }, { id: "q7", no: 2, label: "2 (ब)", text: { hi: "तृतीय पैराग्राफ़ के फॉन्ट कलर (Font Color) को ग्रीन (Green) सेट करें।", en: "Set the font colour of the third paragraph to Green." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "fontColor", family: "green" }] }, { id: "q8", no: 2, label: "2 (ब)", text: { hi: "चतुर्थ पैराग्राफ के फॉन्ट कलर (Font Color) को डार्क रेड (Dark Red) सेट करें।", en: "Set the font colour of the fourth paragraph to Dark Red." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "fontColor", family: "red", tone: "dark" }] }, { id: "q9", no: 2, label: "2 (स)", text: { hi: "पृष्ठ (Page) के हेडर (Header) में पेज नम्बर डालें।", en: "Insert a page number in the page header." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "header" }] }, { id: "q10", no: 2, label: "2 (स)", text: { hi: "पेज नम्बर 3 से स्टार्ट करें।", en: "Start the page numbers at 3." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageNumberStart", startAt: 3 }] }, { id: "q11", no: 3, label: "3 (अ)", text: { hi: 'पहले पैराग्राफ के पहले शब्द "झंडे" को सबस्क्रिप्ट इफेक्ट (Subscript effect) दें।', en: 'Apply the Subscript effect to the first "झंडे" in the first paragraph.' }, marks: .5, selector: { type: "textOccurrences", pid: "p1", text: "झंडे", occurrence: 1 }, assertions: [{ kind: "mark", mark: "subscript" }] }, { id: "q12", no: 3, label: "3 (अ)", text: { hi: 'पहले पैराग्राफ के दूसरे शब्द "झंडे" को सबस्क्रिप्ट इफेक्ट (Subscript effect) दें।', en: 'Apply the Subscript effect to the second "झंडे" in the first paragraph.' }, marks: .5, selector: { type: "textOccurrences", pid: "p1", text: "झंडे", occurrence: 2 }, assertions: [{ kind: "mark", mark: "subscript" }] }, { id: "q13", no: 3, label: "3 (ब)", text: { hi: "द्वितीय पैराग्राफ का फ़ॉन्ट साइज 15pt सेट करें।", en: "Set the font size of the second paragraph to 15pt." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "fontSize", expectedPt: 15 }] }, { id: "q14", no: 3, label: "3 (ब)", text: { hi: "तृतीय पैराग्राफ का फ़ॉन्ट साइज 15pt सेट करें।", en: "Set the font size of the third paragraph to 15pt." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "fontSize", expectedPt: 15 }] }, { id: "q15", no: 3, label: "3 (स)", text: { hi: 'पृष्ठ में "DO NOT COPY" वॉटर मार्क (Watermark) अंकित करें।', en: 'Add the watermark "DO NOT COPY" to the page.' }, marks: 2, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "DO NOT COPY" }] }, { id: "q16", no: 4, label: "4 (अ)", text: { hi: "पाँचवें पैराग्राफ की डबल स्ट्राइकथ्रु इफेक्ट (Double Strikethrough effect) दूर करें।", en: "Remove the Double Strikethrough effect from the fifth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "markRemoved", mark: "doubleStrike" }] }, { id: "q17", no: 4, label: "4 (ब)", text: { hi: "चतुर्थ पैराग्राफ को ब्लू कलर (Blue Color) टेक्स्ट हाईलाईट (Text Highlight) करें।", en: "Give the fourth paragraph a Blue text highlight." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "highlightColor", family: "blue" }] }, { id: "q18", no: 4, label: "4 (ब)", text: { hi: "पाँचवें पैराग्राफ को ब्लू कलर (Blue Color) टेक्स्ट हाईलाईट (Text Highlight) करें।", en: "Give the fifth paragraph a Blue text highlight." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "highlightColor", family: "blue" }] }, { id: "q19", no: 4, label: "4 (स)", text: { hi: 'पृष्ठ की गटर (Gutter) वैल्यू 0.5" सेट करें।', en: 'Set the page gutter to 0.5".' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "gutterMargin", expectedIn: .5 }] }, { id: "q20", no: 4, label: "4 (स)", text: { hi: "गटर पोजीशन (Gutter Position) टॉप (Top) सेट करें।", en: "Set the gutter position to Top." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "gutterPosition", expected: "top" }] }, { id: "q21", no: 5, label: "5 (अ)", text: { hi: "टेबल के प्रथम स्तंभ (Column) के टेक्स्ट की अंडरलाइन इफेक्ट (Underline effect) दूर करें।", en: "Remove the underline from the text of the first table column." }, marks: 1, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "markRemoved", mark: "underline" }] }, { id: "q22", no: 5, label: "5 (ब)", text: { hi: "टेबल के तृतीय स्तंभ (Column) के टेक्स्ट को बोल्ड (Bold) करें।", en: "Make the text of the third table column Bold." }, marks: 1, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q23", no: 5, label: "5 (ब)", text: { hi: "टेबल के तृतीय स्तंभ (Column) के टेक्स्ट का फ़ॉन्ट कलर लाल (Red Color) सेट करें।", en: "Set the font colour of the third table column to Red." }, marks: 1, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "fontColor", family: "red" }] }, { id: "q24", no: 5, label: "5 (स)", text: { hi: "टेबल की प्रथम पंक्ति (Row) को जस्टिफाई अलाइन (Justify Align) सेट करें।", en: "Justify the first table row." }, marks: 1, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "align", expected: "justify" }] }, { id: "q25", no: 5, label: "5 (स)", text: { hi: "टेबल की तृतीय पंक्ति (Row) को जस्टिफाई अलाइन (Justify Align) सेट करें।", en: "Justify the third table row." }, marks: 1, selector: { type: "tableRow", row: 3 }, assertions: [{ kind: "align", expected: "justify" }] }] }, { id: "word-rssb-ldc-02", label: "RSSB LDC — वर्ड दक्षता पेपर 02 (एशिया महाद्वीप)", language: "hindi", durationSec: 600, changedTextZeroes: !0, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "एशिया क्षेत्रफल और जनसंख्या दोनों की दृष्टि से संसार का सबसे बड़ा महाद्वीप है। विश्व की लगभग साठ प्रतिशत जनसंख्या इसी महाद्वीप में निवास करती है। उत्तर में आर्कटिक महासागर से लेकर दक्षिण में हिंद महासागर तक इसका विस्तार है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "इस महाद्वीप में ऊँचे पर्वत, विशाल पठार, उपजाऊ मैदान और विस्तृत मरुस्थल सभी पाए जाते हैं। हिमालय पर्वत की माउंट एवरेस्ट चोटी विश्व की सबसे ऊँची चोटी है, जो एशियाई भूभाग की विविधता का सबसे बड़ा उदाहरण है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "गंगा, सिंधु, यांग्त्सी और ह्वांग हो जैसी बड़ी नदियों के किनारे प्राचीन सभ्यताओं का विकास हुआ। इन नदी घाटियों में कृषि, व्यापार और नगरों का विकास बहुत पहले ही हो गया था, जिसने मानव इतिहास को नई दिशा दी।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "भारत, चीन, जापान और इंडोनेशिया जैसे देश आज विश्व की अर्थव्यवस्था में महत्वपूर्ण स्थान रखते हैं। सूचना प्रौद्योगिकी, विनिर्माण और सेवा क्षेत्र में इन देशों ने उल्लेखनीय प्रगति की है।", marks: [{ type: "bold" }] }] }, { type: "paragraph", attrs: { pid: "p5" }, content: [{ type: "text", text: "सांस्कृतिक दृष्टि से भी यह महाद्वीप अत्यंत समृद्ध है। विश्व के कई प्रमुख धर्मों का जन्म यहीं हुआ और एशियाई कला, संगीत तथा साहित्य ने पूरे संसार को प्रभावित किया है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "देश", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "राजधानी", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "मुद्रा", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "भारत", marks: [{ type: "shadow" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "नई दिल्ली", marks: [{ type: "shadow" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "रुपया", marks: [{ type: "shadow" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जापान", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "टोक्यो", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "येन", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "चीन", marks: [{ type: "shadow" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "बीजिंग", marks: [{ type: "shadow" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "युआन", marks: [{ type: "shadow" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "नेपाल", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "काठमांडू", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "नेपाली रुपया", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }] }] }, startSettings: { footer: { enabled: !0, content: "कंप्यूटर दक्षता परीक्षा, राजस्थान — भारत", align: "center" } }, questions: [{ id: "q1", no: 1, label: "1 (अ)", text: { hi: 'द्वितीय पैराग्राफ की पहली पंक्ति इंडेंटेशन (First Line Indentation) 0.7" सेट करें।', en: 'Set a 0.7" first line indentation on the second paragraph.' }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: .7 } }] }, { id: "q2", no: 1, label: "1 (ब)", text: { hi: "पृष्ठ के कलर (Page color) को येलो कलर (Yellow Color) करें।", en: "Set the page colour to Yellow." }, marks: 2, selector: { type: "document" }, assertions: [{ kind: "pageColor", expected: "#FFFF00" }] }, { id: "q3", no: 1, label: "1 (स)", text: { hi: 'फ़ूटर के "भारत" शब्द को बोल्ड (Bold) करें।', en: 'Make the word "भारत" in the footer Bold.' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "footerWordBold", text: "भारत" }] }, { id: "q4", no: 1, label: "1 (स)", text: { hi: "फ़ूटर को लेफ्ट अलाइन (Left Align) सेट करें।", en: "Left-align the footer." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "footerContent", align: "left" }] }, { id: "q5", no: 2, label: "2 (अ)", text: { hi: "चतुर्थ पैराग्राफ को जस्टीफाई अलाइन (Justify Align) करें।", en: "Justify the fourth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "align", expected: "justify" }] }, { id: "q6", no: 2, label: "2 (ब)", text: { hi: "प्रथम पैराग्राफ का लाइन स्पेसिंग (Line Spacing) 1.5 सेट करें।", en: "Set 1.5 line spacing on the first paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q7", no: 2, label: "2 (ब)", text: { hi: "पाँचवें पैराग्राफ का लाइन स्पेसिंग (Line Spacing) 1.5 सेट करें।", en: "Set 1.5 line spacing on the fifth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q8", no: 2, label: "2 (स)", text: { hi: "तृतीय पैराग्राफ में टेक्स्ट का फ़ॉन्ट स्टाइल बोल्ड (Bold) सेट करें।", en: "Make the text of the third paragraph Bold." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q9", no: 2, label: "2 (स)", text: { hi: "तृतीय पैराग्राफ में टेक्स्ट का फ़ॉन्ट स्टाइल इटालिक (Italic) सेट करें।", en: "Make the text of the third paragraph Italic." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "italic" }] }, { id: "q10", no: 3, label: "3 (अ)", text: { hi: "चतुर्थ पैराग्राफ की बोल्ड इफेक्ट (Bold Effect) दूर करें।", en: "Remove the Bold effect from the fourth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "markRemoved", mark: "bold" }] }, { id: "q11", no: 3, label: "3 (ब)", text: { hi: "प्रथम पैराग्राफ को राईट बोर्डर (Right Border) दें।", en: "Give the first paragraph a Right Border." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "paragraphBorder", sides: ["right"] }] }, { id: "q12", no: 3, label: "3 (ब)", text: { hi: "तृतीय पैराग्राफ को राईट बोर्डर (Right Border) दें।", en: "Give the third paragraph a Right Border." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "paragraphBorder", sides: ["right"] }] }, { id: "q13", no: 3, label: "3 (स)", text: { hi: 'द्वितीय पैराग्राफ के "एशियाई" शब्द को थिक अंडरलाइन (Thick Underline) इफ़ेक्ट दें।', en: 'Give the word "एशियाई" in the second paragraph a Thick Underline.' }, marks: 1, selector: { type: "textOccurrences", pid: "p2", text: "एशियाई", occurrence: 1 }, assertions: [{ kind: "underlineStyle", expected: "thick" }] }, { id: "q14", no: 3, label: "3 (स)", text: { hi: 'पाँचवें पैराग्राफ के "एशियाई" शब्द को थिक अंडरलाइन (Thick Underline) इफ़ेक्ट दें।', en: 'Give the word "एशियाई" in the fifth paragraph a Thick Underline.' }, marks: 1, selector: { type: "textOccurrences", pid: "p5", text: "एशियाई", occurrence: 1 }, assertions: [{ kind: "underlineStyle", expected: "thick" }] }, { id: "q15", no: 4, label: "4 (अ)", text: { hi: "पृष्ठ की साईज लीगल (Legal) सेट करें।", en: "Set the page size to Legal." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "legal" }] }, { id: "q16", no: 4, label: "4 (ब)", text: { hi: "द्वितीय पैराग्राफ को डबल स्ट्राइकथ्रु इफेक्ट (Double Strikethrough Effect) दें।", en: "Give the second paragraph the Double Strikethrough effect." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "mark", mark: "doubleStrike" }] }, { id: "q17", no: 4, label: "4 (ब)", text: { hi: "तृतीय पैराग्राफ को डबल स्ट्राइकथ्रु इफेक्ट (Double Strikethrough Effect) दें।", en: "Give the third paragraph the Double Strikethrough effect." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "doubleStrike" }] }, { id: "q18", no: 4, label: "4 (स)", text: { hi: 'तृतीय पैराग्राफ का लेफ्ट इंडेंटेशन (Left Indentation) 1.2" सेट करें।', en: 'Set the left indentation of the third paragraph to 1.2".' }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "indentLeft", expectedIn: 1.2 }] }, { id: "q19", no: 4, label: "4 (स)", text: { hi: 'प्रथम पैराग्राफ का लेफ्ट इंडेंटेशन (Left Indentation) 1.2" सेट करें।', en: 'Set the left indentation of the first paragraph to 1.2".' }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "indentLeft", expectedIn: 1.2 }] }, { id: "q20", no: 5, label: "5 (अ)", text: { hi: "टेबल की प्रथम पंक्ति (Row) को सेंटर अलाइन (Centre Align) करें।", en: "Centre-align the first table row." }, marks: 1, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q21", no: 5, label: "5 (ब)", text: { hi: "टेबल के द्वितीय स्तम्भ (Column) के टेक्स्ट (Text) की फॉन्ट साईज (Font Size) को 12pt करें।", en: "Set the font size of the second table column to 12pt." }, marks: 1, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "fontSize", expectedPt: 12 }] }, { id: "q22", no: 5, label: "5 (ब)", text: { hi: "टेबल के तृतीय स्तम्भ (Column) के टेक्स्ट (Text) की फॉन्ट साईज (Font Size) को 12pt करें।", en: "Set the font size of the third table column to 12pt." }, marks: 1, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "fontSize", expectedPt: 12 }] }, { id: "q23", no: 5, label: "5 (स)", text: { hi: "टेबल की द्वितीय पंक्ति (Row) का शैडो इफेक्ट (Shadow effect) दूर करें।", en: "Remove the Shadow effect from the second table row." }, marks: 1, selector: { type: "tableRow", row: 2 }, assertions: [{ kind: "markRemoved", mark: "shadow" }] }, { id: "q24", no: 5, label: "5 (स)", text: { hi: "टेबल की चतुर्थ पंक्ति (Row) का शैडो इफेक्ट (Shadow effect) दूर करें।", en: "Remove the Shadow effect from the fourth table row." }, marks: 1, selector: { type: "tableRow", row: 4 }, assertions: [{ kind: "markRemoved", mark: "shadow" }] }] }, { id: "word-rssb-ldc-03", label: "RSSB LDC — वर्ड अभ्यास पेपर 03 (जल संरक्षण) · आसान", language: "hindi", durationSec: 600, changedTextZeroes: !0, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "जल ही जीवन है। मनुष्य, पशु-पक्षी और पेड़-पौधे सभी के लिए पानी आवश्यक है। धरती पर उपलब्ध कुल जल का बहुत छोटा भाग ही पीने योग्य है, इसलिए हर बूँद को बचाना हम सबकी जिम्मेदारी है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राजस्थान जैसे कम वर्षा वाले प्रदेश में जल का महत्व और भी बढ़ जाता है। यहाँ के लोगों ने सदियों से बावड़ी, टांका, जोहड़ और कुंड बनाकर वर्षा के पानी को सहेजने की परंपरा निभाई है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "आज बढ़ती जनसंख्या और लापरवाही के कारण भूजल का स्तर लगातार नीचे जा रहा है। नल खुला छोड़ देना, पाइप से गाड़ियाँ धोना और खेतों में आवश्यकता से अधिक सिंचाई करना पानी की बर्बादी के मुख्य कारण हैं।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "वर्षा जल संचयन जल संरक्षण का सबसे सरल उपाय है। घर की छत पर गिरने वाले पानी को टैंक या गड्ढे में इकट्ठा करके भूजल को फिर से भरा जा सकता है। खेतों में बूँद-बूँद सिंचाई से भी काफी पानी बचता है।", marks: [{ type: "bold" }] }] }, { type: "paragraph", attrs: { pid: "p5" }, content: [{ type: "text", text: "जल संरक्षण केवल सरकार का काम नहीं है। यदि हर परिवार प्रतिदिन थोड़ा पानी बचाए तो आने वाली पीढ़ियों को जल संकट का सामना नहीं करना पड़ेगा। आइए, आज से ही पानी बचाने का संकल्प लें।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "उपाय" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "स्थान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "लाभ" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "टांका" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "घर का आँगन" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पीने का पानी" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जोहड़" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गाँव" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पशुओं के लिए जल" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "बूँद-बूँद सिंचाई" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "खेत" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कम पानी में फसल" }] }] }] }] }] }, questions: [{ id: "q1", no: 1, label: "1 (अ)", text: { hi: "प्रथम पैराग्राफ को सेंटर अलाइन (Center Align) करें।", en: "Centre-align the first paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q2", no: 1, label: "1 (ब)", text: { hi: "द्वितीय पैराग्राफ का फ़ॉन्ट साइज 14pt सेट करें।", en: "Set the font size of the second paragraph to 14pt." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }, { id: "q3", no: 1, label: "1 (ब)", text: { hi: "तृतीय पैराग्राफ का फ़ॉन्ट साइज 14pt सेट करें।", en: "Set the font size of the third paragraph to 14pt." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }, { id: "q4", no: 1, label: "1 (स)", text: { hi: "पाँचवें पैराग्राफ के टेक्स्ट को इटालिक (Italic) करें।", en: "Make the text of the fifth paragraph Italic." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "mark", mark: "italic" }] }, { id: "q5", no: 1, label: "1 (स)", text: { hi: "पाँचवें पैराग्राफ के टेक्स्ट को अंडरलाइन (Underline) करें।", en: "Underline the text of the fifth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "mark", mark: "underline" }] }, { id: "q6", no: 2, label: "2 (अ)", text: { hi: "चतुर्थ पैराग्राफ की बोल्ड इफेक्ट (Bold Effect) दूर करें।", en: "Remove the Bold effect from the fourth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "markRemoved", mark: "bold" }] }, { id: "q7", no: 2, label: "2 (ब)", text: { hi: "प्रथम पैराग्राफ के फॉन्ट कलर (Font Color) को ब्लू (Blue) सेट करें।", en: "Set the font colour of the first paragraph to Blue." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "fontColor", family: "blue" }] }, { id: "q8", no: 2, label: "2 (ब)", text: { hi: "तृतीय पैराग्राफ के फॉन्ट कलर (Font Color) को ब्लू (Blue) सेट करें।", en: "Set the font colour of the third paragraph to Blue." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "fontColor", family: "blue" }] }, { id: "q9", no: 2, label: "2 (स)", text: { hi: "पृष्ठ का ओरिएंटेशन लैंडस्केप (Landscape) सेट करें।", en: "Set the page orientation to Landscape." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }] }, { id: "q10", no: 2, label: "2 (स)", text: { hi: "पृष्ठ की साईज लीगल (Legal) सेट करें।", en: "Set the page size to Legal." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "legal" }] }, { id: "q11", no: 3, label: "3 (अ)", text: { hi: "द्वितीय पैराग्राफ को जस्टीफाई अलाइन (Justify Align) करें।", en: "Justify the second paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "align", expected: "justify" }] }, { id: "q12", no: 3, label: "3 (ब)", text: { hi: "चतुर्थ पैराग्राफ का लाइन स्पेसिंग (Line Spacing) डबल (Double) सेट करें।", en: "Set double line spacing on the fourth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "lineSpacing", expected: { rule: "double" } }] }, { id: "q13", no: 3, label: "3 (ब)", text: { hi: "पाँचवें पैराग्राफ का लाइन स्पेसिंग (Line Spacing) डबल (Double) सेट करें।", en: "Set double line spacing on the fifth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "lineSpacing", expected: { rule: "double" } }] }, { id: "q14", no: 3, label: "3 (स)", text: { hi: "द्वितीय पैराग्राफ को येलो कलर (Yellow Color) टेक्स्ट हाईलाईट (Text Highlight) करें।", en: "Give the second paragraph a Yellow text highlight." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "highlightColor", family: "yellow" }] }, { id: "q15", no: 3, label: "3 (स)", text: { hi: "चतुर्थ पैराग्राफ को येलो कलर (Yellow Color) टेक्स्ट हाईलाईट (Text Highlight) करें।", en: "Give the fourth paragraph a Yellow text highlight." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "highlightColor", family: "yellow" }] }, { id: "q16", no: 4, label: "4 (अ)", text: { hi: "पृष्ठ (Page) के फ़ूटर (Footer) में पेज नम्बर डालें।", en: "Insert a page number in the page footer." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer" }] }, { id: "q17", no: 4, label: "4 (ब)", text: { hi: 'पृष्ठ का टॉप मार्जिन (Top Margin) 1.5" सेट करें।', en: 'Set the top margin of the page to 1.5".' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1.5 }] }, { id: "q18", no: 4, label: "4 (ब)", text: { hi: 'पृष्ठ का बॉटम मार्जिन (Bottom Margin) 1.5" सेट करें।', en: 'Set the bottom margin of the page to 1.5".' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "margin", side: "bottom", expectedIn: 1.5 }] }, { id: "q19", no: 4, label: "4 (स)", text: { hi: 'पृष्ठ में "SAVE WATER" वॉटर मार्क (Watermark) अंकित करें।', en: 'Add the watermark "SAVE WATER" to the page.' }, marks: 2, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "SAVE WATER" }] }, { id: "q20", no: 5, label: "5 (अ)", text: { hi: "टेबल की प्रथम पंक्ति (Row) के टेक्स्ट को बोल्ड (Bold) करें।", en: "Make the text of the first table row Bold." }, marks: 1, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q21", no: 5, label: "5 (ब)", text: { hi: "टेबल के द्वितीय स्तंभ (Column) को सेंटर अलाइन (Center Align) करें।", en: "Centre-align the second table column." }, marks: 1, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q22", no: 5, label: "5 (ब)", text: { hi: "टेबल के तृतीय स्तंभ (Column) को सेंटर अलाइन (Center Align) करें।", en: "Centre-align the third table column." }, marks: 1, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q23", no: 5, label: "5 (स)", text: { hi: "टेबल की द्वितीय पंक्ति (Row) का फ़ॉन्ट साइज 14pt सेट करें।", en: "Set the font size of the second table row to 14pt." }, marks: 1, selector: { type: "tableRow", row: 2 }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }, { id: "q24", no: 5, label: "5 (स)", text: { hi: "टेबल की चतुर्थ पंक्ति (Row) का फ़ॉन्ट साइज 14pt सेट करें।", en: "Set the font size of the fourth table row to 14pt." }, marks: 1, selector: { type: "tableRow", row: 4 }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }] }, { id: "word-rssb-ldc-04", label: "RSSB LDC — वर्ड अभ्यास पेपर 04 (डिजिटल भुगतान) · परीक्षा स्तर", language: "hindi", durationSec: 600, changedTextZeroes: !0, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "डिजिटल भुगतान ने लेन-देन के तरीके को पूरी तरह बदल दिया है। आज छोटी दुकान से लेकर बड़े शोरूम तक मोबाइल फोन से कुछ ही क्षणों में भुगतान किया जा सकता है। इससे नकद रखने की आवश्यकता काफी कम हो गई है।" }] }, { type: "paragraph", attrs: { pid: "p2", shading: "#D9D9D9" }, content: [{ type: "text", text: "यूपीआई के माध्यम से एक बैंक खाते से दूसरे खाते में तुरंत पैसा भेजा जा सकता है। इसके लिए केवल मोबाइल नंबर या क्यूआर कोड की आवश्यकता होती है। यह सुविधा दिन-रात और छुट्टी के दिन भी उपलब्ध रहती है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "डिजिटल भुगतान से सरकारी योजनाओं का लाभ सीधे लाभार्थियों के बैंक खाते में पहुँचता है। इससे बिचौलियों की भूमिका समाप्त होती है और पारदर्शिता बढ़ती है। ग्रामीण क्षेत्रों में भी बैंकिंग सेवाएँ आसानी से पहुँच रही हैं।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "सुविधा के साथ सावधानी भी आवश्यक है। किसी भी अनजान व्यक्ति को अपना पिन, पासवर्ड या ओटीपी नहीं बताना चाहिए। संदिग्ध लिंक पर क्लिक करने से बैंक खाते की जानकारी चोरी हो सकती है।" }] }, { type: "paragraph", attrs: { pid: "p5" }, content: [{ type: "text", text: "यदि किसी के साथ ऑनलाइन धोखाधड़ी हो जाए तो उसे तुरंत अपने बैंक और साइबर अपराध हेल्पलाइन पर शिकायत दर्ज करानी चाहिए। समय पर दी गई सूचना से कई बार पैसा वापस मिल जाता है।", marks: [{ type: "doubleStrike" }] }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "माध्यम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "उपयोग", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "आवश्यकता" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "यूपीआई" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "तुरंत भुगतान", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "मोबाइल फोन" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "डेबिट कार्ड" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "खरीदारी", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पिन" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "नेट बैंकिंग" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "बड़ी राशि भेजना", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पासवर्ड" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्यूआर कोड" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "दुकान पर भुगतान", marks: [{ type: "underline" }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "स्कैनर ऐप" }] }] }] }] }] }, questions: [{ id: "q1", no: 1, label: "1 (अ)", text: { hi: "पृष्ठ का ओरिएंटेशन लैंडस्केप (Landscape) सेट करें।", en: "Set the page orientation to Landscape." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }] }, { id: "q2", no: 1, label: "1 (ब)", text: { hi: 'द्वितीय पैराग्राफ का लेफ्ट इंडेंटेशन (Left Indentation) 0.8" सेट करें।', en: 'Set the left indentation of the second paragraph to 0.8".' }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: .8 }] }, { id: "q3", no: 1, label: "1 (ब)", text: { hi: 'चतुर्थ पैराग्राफ का लेफ्ट इंडेंटेशन (Left Indentation) 0.8" सेट करें।', en: 'Set the left indentation of the fourth paragraph to 0.8".' }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "indentLeft", expectedIn: .8 }] }, { id: "q4", no: 1, label: "1 (स)", text: { hi: "प्रथम पैराग्राफ में 1.5 लाइन स्पेसिंग (Line Spacing) सेट करें।", en: "Set 1.5 line spacing in the first paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q5", no: 1, label: "1 (स)", text: { hi: "तृतीय पैराग्राफ में 1.5 लाइन स्पेसिंग (Line Spacing) सेट करें।", en: "Set 1.5 line spacing in the third paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q6", no: 2, label: "2 (अ)", text: { hi: "द्वितीय पैराग्राफ की बैकग्राउंड कलर / शेडिंग (Background Color/Shading) इफेक्ट को दूर (REMOVE) करें।", en: "Remove the background colour / shading of the second paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "shadingRemoved" }] }, { id: "q7", no: 2, label: "2 (ब)", text: { hi: "प्रथम पैराग्राफ के फॉन्ट कलर (Font Color) को ग्रीन (Green) सेट करें।", en: "Set the font colour of the first paragraph to Green." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "fontColor", family: "green" }] }, { id: "q8", no: 2, label: "2 (ब)", text: { hi: "चतुर्थ पैराग्राफ के फॉन्ट कलर (Font Color) को डार्क रेड (Dark Red) सेट करें।", en: "Set the font colour of the fourth paragraph to Dark Red." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "fontColor", family: "red", tone: "dark" }] }, { id: "q9", no: 2, label: "2 (स)", text: { hi: "पृष्ठ (Page) के फ़ूटर (Footer) में पेज नम्बर डालें।", en: "Insert a page number in the page footer." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer" }] }, { id: "q10", no: 2, label: "2 (स)", text: { hi: "पेज नम्बर 2 से स्टार्ट करें।", en: "Start the page numbers at 2." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageNumberStart", startAt: 2 }] }, { id: "q11", no: 3, label: "3 (अ)", text: { hi: 'पहले पैराग्राफ के पहले शब्द "भुगतान" को सुपरस्क्रिप्ट इफेक्ट (Superscript effect) दें।', en: 'Apply the Superscript effect to the first "भुगतान" in the first paragraph.' }, marks: .5, selector: { type: "textOccurrences", pid: "p1", text: "भुगतान", occurrence: 1 }, assertions: [{ kind: "mark", mark: "superscript" }] }, { id: "q12", no: 3, label: "3 (अ)", text: { hi: 'पहले पैराग्राफ के दूसरे शब्द "भुगतान" को सुपरस्क्रिप्ट इफेक्ट (Superscript effect) दें।', en: 'Apply the Superscript effect to the second "भुगतान" in the first paragraph.' }, marks: .5, selector: { type: "textOccurrences", pid: "p1", text: "भुगतान", occurrence: 2 }, assertions: [{ kind: "mark", mark: "superscript" }] }, { id: "q13", no: 3, label: "3 (ब)", text: { hi: "चतुर्थ पैराग्राफ का फ़ॉन्ट साइज 14pt सेट करें।", en: "Set the font size of the fourth paragraph to 14pt." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }, { id: "q14", no: 3, label: "3 (ब)", text: { hi: "पाँचवें पैराग्राफ का फ़ॉन्ट साइज 14pt सेट करें।", en: "Set the font size of the fifth paragraph to 14pt." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }, { id: "q15", no: 3, label: "3 (स)", text: { hi: 'पृष्ठ में "CONFIDENTIAL" वॉटर मार्क (Watermark) अंकित करें।', en: 'Add the watermark "CONFIDENTIAL" to the page.' }, marks: 2, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "CONFIDENTIAL" }] }, { id: "q16", no: 4, label: "4 (अ)", text: { hi: "पाँचवें पैराग्राफ की डबल स्ट्राइकथ्रु इफेक्ट (Double Strikethrough effect) दूर करें।", en: "Remove the Double Strikethrough effect from the fifth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "markRemoved", mark: "doubleStrike" }] }, { id: "q17", no: 4, label: "4 (ब)", text: { hi: "तृतीय पैराग्राफ को येलो कलर (Yellow Color) टेक्स्ट हाईलाईट (Text Highlight) करें।", en: "Give the third paragraph a Yellow text highlight." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "highlightColor", family: "yellow" }] }, { id: "q18", no: 4, label: "4 (ब)", text: { hi: "पाँचवें पैराग्राफ को येलो कलर (Yellow Color) टेक्स्ट हाईलाईट (Text Highlight) करें।", en: "Give the fifth paragraph a Yellow text highlight." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "highlightColor", family: "yellow" }] }, { id: "q19", no: 4, label: "4 (स)", text: { hi: 'पृष्ठ की गटर (Gutter) वैल्यू 0.4" सेट करें।', en: 'Set the page gutter to 0.4".' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "gutterMargin", expectedIn: .4 }] }, { id: "q20", no: 4, label: "4 (स)", text: { hi: "गटर पोजीशन (Gutter Position) टॉप (Top) सेट करें।", en: "Set the gutter position to Top." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "gutterPosition", expected: "top" }] }, { id: "q21", no: 5, label: "5 (अ)", text: { hi: "टेबल के द्वितीय स्तंभ (Column) के टेक्स्ट की अंडरलाइन इफेक्ट (Underline effect) दूर करें।", en: "Remove the underline from the text of the second table column." }, marks: 1, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "markRemoved", mark: "underline" }] }, { id: "q22", no: 5, label: "5 (ब)", text: { hi: "टेबल के प्रथम स्तंभ (Column) के टेक्स्ट को बोल्ड (Bold) करें।", en: "Make the text of the first table column Bold." }, marks: 1, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q23", no: 5, label: "5 (ब)", text: { hi: "टेबल के प्रथम स्तंभ (Column) के टेक्स्ट का फ़ॉन्ट कलर ब्लू (Blue) सेट करें।", en: "Set the font colour of the first table column to Blue." }, marks: 1, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "fontColor", family: "blue" }] }, { id: "q24", no: 5, label: "5 (स)", text: { hi: "टेबल की प्रथम पंक्ति (Row) को सेंटर अलाइन (Centre Align) करें।", en: "Centre-align the first table row." }, marks: 1, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q25", no: 5, label: "5 (स)", text: { hi: "टेबल की तृतीय पंक्ति (Row) को सेंटर अलाइन (Centre Align) करें।", en: "Centre-align the third table row." }, marks: 1, selector: { type: "tableRow", row: 3 }, assertions: [{ kind: "align", expected: "center" }] }] }, { id: "word-rssb-ldc-05", label: "RSSB LDC — वर्ड अभ्यास पेपर 05 (राजस्थान की लोक कलाएँ) · कठिन", language: "hindi", durationSec: 600, changedTextZeroes: !0, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राजस्थान अपनी रंगीन लोक संस्कृति के लिए पूरे विश्व में जाना जाता है। यहाँ के लोक नृत्य, लोक संगीत, चित्रकला और हस्तशिल्प पीढ़ी-दर-पीढ़ी चलते आ रहे हैं। मेले और त्योहार इन कलाओं को जीवित रखने का सबसे बड़ा माध्यम हैं।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "घूमर राजस्थान का प्रसिद्ध लोक नृत्य है, जिसमें महिलाएँ घेरदार घाघरा पहनकर गोल घेरे में नृत्य करती हैं। कालबेलिया नृत्य को यूनेस्को ने मानवता की अमूर्त सांस्कृतिक धरोहर की सूची में शामिल किया है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "फड़ चित्रकला में कपड़े के लंबे पट पर लोक देवताओं की कथाएँ चित्रित की जाती हैं। भोपा गायक रात भर इन चित्रों के सामने गाकर कथा सुनाते हैं। यह कला भीलवाड़ा क्षेत्र की विशेष पहचान है।", marks: [{ type: "shadow" }] }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "कठपुतली कला राजस्थान की प्राचीन मनोरंजन परंपरा है। कलाकार धागों की सहायता से लकड़ी की पुतलियों को नचाते हैं और लोक कथाएँ प्रस्तुत करते हैं। आज यह कला देश-विदेश के मंचों तक पहुँच चुकी है।", marks: [{ type: "underline" }] }] }, { type: "paragraph", attrs: { pid: "p5" }, content: [{ type: "text", text: "ब्लू पॉटरी, बंधेज, लहरिया और मीनाकारी जैसे हस्तशिल्प राजस्थान के कारीगरों की कुशलता के उदाहरण हैं। इन कलाओं को बढ़ावा देने से ग्रामीण कारीगरों को रोजगार मिलता है और लोक संस्कृति सुरक्षित रहती है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कला", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्रकार", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्रमुख क्षेत्र", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "घूमर", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "लोक नृत्य", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "संपूर्ण राजस्थान", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "फड़", marks: [{ type: "doubleStrike" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "चित्रकला", marks: [{ type: "doubleStrike" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "भीलवाड़ा", marks: [{ type: "doubleStrike" }, { type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "ब्लू पॉटरी", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हस्तशिल्प", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जयपुर", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "मीनाकारी", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "आभूषण कला", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जयपुर", marks: [{ type: "textStyle", attrs: { fontSize: "10pt" } }] }] }] }] }] }] }, questions: [{ id: "q1", no: 1, label: "1 (अ)", text: { hi: 'पाँचवें पैराग्राफ में हैंगिंग इंडेंटेशन (Hanging Indentation) 0.5" सेट करें।', en: 'Set a 0.5" hanging indentation on the fifth paragraph.' }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "indentSpecial", expected: { type: "hanging", by: .5 } }] }, { id: "q2", no: 1, label: "1 (ब)", text: { hi: "द्वितीय पैराग्राफ का कैरेक्टर स्पेसिंग (Character Spacing) एक्सपैंडेड (Expanded) 1.5pt सेट करें।", en: "Set the character spacing of the second paragraph to Expanded by 1.5pt." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "characterSpacing", expandedByPt: 1.5 }] }, { id: "q3", no: 1, label: "1 (ब)", text: { hi: "द्वितीय पैराग्राफ से पहले 12pt स्पेस (Spacing Before) सेट करें।", en: "Set 12pt spacing before the second paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceBefore", expectedPt: 12 }] }, { id: "q4", no: 1, label: "1 (स)", text: { hi: "प्रथम पैराग्राफ को टॉप और बॉटम बोर्डर (Top and Bottom Border) दें।", en: "Give the first paragraph a Top and Bottom Border." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom"] }] }, { id: "q5", no: 1, label: "1 (स)", text: { hi: "प्रथम पैराग्राफ को येलो (Yellow) शेडिंग (Shading) दें।", en: "Give the first paragraph Yellow shading." }, marks: 1, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "paragraphShading", family: "yellow" }] }, { id: "q6", no: 2, label: "2 (अ)", text: { hi: "तृतीय पैराग्राफ का शैडो इफेक्ट (Shadow effect) दूर करें।", en: "Remove the Shadow effect from the third paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "markRemoved", mark: "shadow" }] }, { id: "q7", no: 2, label: "2 (ब)", text: { hi: 'द्वितीय पैराग्राफ के "घूमर" शब्द को डबल अंडरलाइन (Double Underline) दें।', en: 'Give the word "घूमर" in the second paragraph a Double Underline.' }, marks: 1, selector: { type: "textOccurrences", pid: "p2", text: "घूमर", occurrence: 1 }, assertions: [{ kind: "underlineStyle", expected: "double" }] }, { id: "q8", no: 2, label: "2 (ब)", text: { hi: 'द्वितीय पैराग्राफ के "कालबेलिया" शब्द को डबल अंडरलाइन (Double Underline) दें।', en: 'Give the word "कालबेलिया" in the second paragraph a Double Underline.' }, marks: 1, selector: { type: "textOccurrences", pid: "p2", text: "कालबेलिया", occurrence: 1 }, assertions: [{ kind: "underlineStyle", expected: "double" }] }, { id: "q9", no: 2, label: "2 (स)", text: { hi: 'पृष्ठ का टॉप मार्जिन (Top Margin) 1.25" सेट करें।', en: 'Set the top margin of the page to 1.25".' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1.25 }] }, { id: "q10", no: 2, label: "2 (स)", text: { hi: 'पृष्ठ का बॉटम मार्जिन (Bottom Margin) 1.25" सेट करें।', en: 'Set the bottom margin of the page to 1.25".' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "margin", side: "bottom", expectedIn: 1.25 }] }, { id: "q11", no: 3, label: "3 (अ)", text: { hi: "चतुर्थ पैराग्राफ की अंडरलाइन इफेक्ट (Underline effect) दूर करें।", en: "Remove the Underline effect from the fourth paragraph." }, marks: 1, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "markRemoved", mark: "underline" }] }, { id: "q12", no: 3, label: "3 (ब)", text: { hi: 'तृतीय पैराग्राफ का लेफ्ट इंडेंटेशन (Left Indentation) 0.6" सेट करें।', en: 'Set the left indentation of the third paragraph to 0.6".' }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "indentLeft", expectedIn: .6 }] }, { id: "q13", no: 3, label: "3 (ब)", text: { hi: 'तृतीय पैराग्राफ का राईट इंडेंटेशन (Right Indentation) 0.6" सेट करें।', en: 'Set the right indentation of the third paragraph to 0.6".' }, marks: 1, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "indentRight", expectedIn: .6 }] }, { id: "q14", no: 3, label: "3 (स)", text: { hi: 'पृष्ठ में "RSSB PRACTICE" वॉटर मार्क (Watermark) अंकित करें।', en: 'Add the watermark "RSSB PRACTICE" to the page.' }, marks: 2, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "RSSB PRACTICE" }] }, { id: "q15", no: 4, label: "4 (अ)", text: { hi: "पृष्ठ की साईज लेटर (Letter) सेट करें।", en: "Set the page size to Letter." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "letter" }] }, { id: "q16", no: 4, label: "4 (ब)", text: { hi: "पृष्ठ (Page) के फ़ूटर (Footer) में बीच में (Center) पेज नम्बर डालें।", en: "Insert a page number in the centre of the page footer." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", align: "center" }] }, { id: "q17", no: 4, label: "4 (ब)", text: { hi: "पेज नम्बर 4 से स्टार्ट करें।", en: "Start the page numbers at 4." }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "pageNumberStart", startAt: 4 }] }, { id: "q18", no: 4, label: "4 (स)", text: { hi: 'पृष्ठ की गटर (Gutter) वैल्यू 0.6" सेट करें।', en: 'Set the page gutter to 0.6".' }, marks: 1, selector: { type: "document" }, assertions: [{ kind: "gutterMargin", expectedIn: .6 }] }, { id: "q19", no: 4, label: "4 (स)", text: { hi: "पाँचवें पैराग्राफ का लाइन स्पेसिंग (Line Spacing) At least 20pt सेट करें।", en: "Set the line spacing of the fifth paragraph to At least 20pt." }, marks: 1, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "lineSpacing", expected: { rule: "atLeast", at: 20 } }] }, { id: "q20", no: 5, label: "5 (अ)", text: { hi: "टेबल की तृतीय पंक्ति (Row) की डबल स्ट्राइकथ्रु इफेक्ट (Double Strikethrough effect) दूर करें।", en: "Remove the Double Strikethrough effect from the third table row." }, marks: 1, selector: { type: "tableRow", row: 3 }, assertions: [{ kind: "markRemoved", mark: "doubleStrike" }] }, { id: "q21", no: 5, label: "5 (ब)", text: { hi: "टेबल के द्वितीय स्तम्भ (Column) के टेक्स्ट (Text) की फॉन्ट साईज (Font Size) को 12pt करें।", en: "Set the font size of the second table column to 12pt." }, marks: 1, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "fontSize", expectedPt: 12 }] }, { id: "q22", no: 5, label: "5 (ब)", text: { hi: "टेबल के तृतीय स्तम्भ (Column) के टेक्स्ट (Text) की फॉन्ट साईज (Font Size) को 12pt करें।", en: "Set the font size of the third table column to 12pt." }, marks: 1, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "fontSize", expectedPt: 12 }] }, { id: "q23", no: 5, label: "5 (स)", text: { hi: "टेबल की प्रथम पंक्ति (Row) के टेक्स्ट को बोल्ड (Bold) करें।", en: "Make the text of the first table row Bold." }, marks: 1, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q24", no: 5, label: "5 (स)", text: { hi: "टेबल की प्रथम पंक्ति (Row) को सेंटर अलाइन (Centre Align) करें।", en: "Centre-align the first table row." }, marks: 1, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "align", expected: "center" }] }] }],
  wf = { id: "word-model-paper-01", label: "वर्ड दक्षता — मॉडल पेपर 01", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राजस्थान भारत का सबसे बड़ा राज्य है और यह अपनी समृद्ध सांस्कृतिक विरासत, भव्य ऐतिहासिक किलों तथा विशाल रेगिस्तानी भू-भाग के लिए विश्वभर में प्रसिद्ध है। राजस्थान सरकार द्वारा समय-समय पर विभिन्न सरकारी विभागों में भर्ती हेतु अधिसूचनाएँ जारी की जाती हैं, जिनमें राजस्थान अधीनस्थ एवं मंत्रालयिक सेवा चयन बोर्ड (RSSB) एक प्रमुख भूमिका निभाता है। प्रदेश के समस्त नागरिकों को समान अवसर प्रदान करने के उद्देश्य से राजस्थान में सदैव योग्यता आधारित एवं पारदर्शी चयन प्रक्रिया अपनाई जाती है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "इस परीक्षा का मुख्य उद्देश्य अभ्यर्थियों की कंप्यूटर एवं शब्द संसाधन (Word Processing) दक्षता का सही एवं निष्पक्ष मूल्यांकन करना है। परीक्षा अवधि के दौरान प्रत्येक अभ्यर्थी को निर्धारित समय-सीमा के भीतर दिए गए मॉडल दस्तावेज़ में अनेक प्रकार के फॉर्मेटिंग कार्य पूर्ण करने होते हैं, जिनमें पैराग्राफ फॉर्मेटिंग, फॉन्ट एवं रंग परिवर्तन, टेबल संपादन, हेडर-फुटर सेटिंग तथा पेज लेआउट से संबंधित अनेक कार्य सम्मिलित हैं। यह अत्यंत आवश्यक है कि प्रत्येक अभ्यर्थी दिए गए निर्देशों का पालन पूर्ण सटीकता के साथ करे, क्योंकि मूल्यांकन प्रक्रिया पूर्णतः स्वचालित (Automated) पद्धति पर आधारित होती है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राजस्थान अधीनस्थ एवं मंत्रालयिक सेवा चयन बोर्ड द्वारा आयोजित प्रत्येक परीक्षा में पारदर्शिता एवं निष्पक्षता को सर्वोच्च प्राथमिकता दी जाती है। चयन प्रक्रिया के अंतर्गत अभ्यर्थियों को लिखित परीक्षा, कौशल परीक्षा तथा दस्तावेज़ सत्यापन जैसे विभिन्न चरणों से होकर गुजरना पड़ता है। बोर्ड समय-समय पर अभ्यर्थियों के हित में महत्वपूर्ण सूचनाएँ एवं दिशा-निर्देश जारी करता रहता है, ताकि संपूर्ण परीक्षा प्रक्रिया सुचारू ढंग से संपन्न हो सके।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अभ्यर्थी का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पद का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल प्राप्तांक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "रोहित शर्मा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कनिष्ठ सहायक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "78" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्रिया वर्मा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "एल.डी.सी." }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "85" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अंकित सिंह" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कनिष्ठ सहायक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "69" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सीमा गुप्ता" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "एल.डी.सी." }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "91" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में Character Spacing Expanded by 2pt सेट करें।" }, hint: { hi: "प्रथम पैराग्राफ चुनें → Home Tab → Font Dialog Launcher (Ctrl+D) → Advanced Tab → Spacing: Expanded, By: 2pt सेट करें → OK करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterSpacing", expandedByPt: 2 }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ का Line Spacing Exactly 18pt करें।" }, hint: { hi: "पैराग्राफ चुनें → Home/Layout Tab → Paragraph Dialog Launcher → Line Spacing: Exactly, At: 18pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "exactly", at: 18 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में जहाँ भी "राजस्थान" शब्द आया है, उसे Bold, Italic और Red Font Color दें।' }, hint: { hi: "Home Tab → Replace (Find & Replace) खोलें → Find what: 'राजस्थान' → More → Format → Font: Bold, Italic, Font Color: Red सेट कर Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "राजस्थान" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "italic" }, { kind: "fontColor", family: "red" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ का Left Indent 1.2" और Right Indent 1.2" सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Layout Tab → Indent Left: 1.2", Indent Right: 1.2" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: 1.2 }, { kind: "indentRight", expectedIn: 1.2 }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर 15% Gray Shading (पृष्ठभूमि रंग) लागू करें।" }, hint: { hi: "पैराग्राफ चुनें → Home Tab → Shading ड्रॉपडाउन → White, Background 1, Darker 15% (पहला कॉलम, ऊपर से तीसरा बॉक्स) चुनें। या More Colors → Custom → RGB 217, 217, 217।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphShading", expected: "#D9D9D9" }] }, { id: "q6", no: 6, marks: 4, text: { hi: 'द्वितीय पैराग्राफ में Hanging Indent 0.8" लागू करें।' }, hint: { hi: 'पैराग्राफ चुनें → Paragraph Dialog → Special: Hanging, By: 0.8" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentSpecial", expected: { type: "hanging", by: .8 } }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Drop Cap (Dropped) प्रभाव दें (Lines to drop: 3)।" }, hint: { hi: "पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap → Drop Cap Options → Position: Dropped, Lines to Drop: 3 सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "dropped", lines: 3 }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पेज का Margin: Normal और Orientation: Landscape सेट करें।" }, hint: { hi: "Layout Tab → Margins → Normal चुनें → Orientation → Landscape चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }, { kind: "margin", side: "all", expectedIn: 1 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में "दक्षता परीक्षा - 2026" लिखकर उसे Right Align करें।' }, hint: { hi: "Insert Tab → Header → Blank चुनें → 'दक्षता परीक्षा - 2026' टाइप करें → Ctrl+R (Align Right) लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", nonEmpty: !0, align: "right" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर में Page Number (Bottom of Page - Right) इंसर्ट करें।" }, hint: { hi: "Insert Tab → Page Number → Bottom of Page → Plain Number 3 (Right Aligned) चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", align: "right" }] }, { id: "q12", no: 12, marks: 4, text: { hi: 'वॉटरमार्क में टेक्स्ट "HIGH COURT" सेट करें और कलर Red करें।' }, hint: { hi: "Design Tab → Watermark → Custom Watermark → Text: 'HIGH COURT', Color: Red सेट कर Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "HIGH COURT", family: "red" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के प्रथम कॉलम के टेक्स्ट को Center Align और Bold करें।" }, hint: { hi: 'टेबल के प्रथम कॉलम की सभी सेल्स चुनें → Home Tab → Bold दबाएँ → Home Tab → Center (Align Center) दबाएँ। ध्यान दें: Table Layout में "Align Center Left" न चुनें, वह टेक्स्ट को बाईं ओर रखता है।' }, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "align", expected: "center" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की तीसरी रो (Row) की हाइट 0.4" करें।' }, hint: { hi: 'टेबल की तीसरी रो चुनें → Table Layout Tab → Height बॉक्स में 0.4" टाइप करें।' }, selector: { type: "tableRow", row: 3 }, assertions: [{ kind: "rowHeight", expectedIn: .4 }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल के अंतिम कॉलम का बैकग्राउंड कलर Yellow सेट करें।" }, hint: { hi: "टेबल के अंतिम कॉलम की सभी सेल्स चुनें → Table Design Tab → Shading → Yellow चुनें।" }, selector: { type: "tableColumn", column: 4 }, assertions: [{ kind: "paragraphShading", family: "yellow" }] }] },
  Af = { id: "word-model-paper-02", label: "वर्ड दक्षता — मॉडल पेपर 02", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "वर्तमान समय में सरकारी कार्यालयों में Computer एवं Internet के उपयोग से कार्यप्रणाली में पारदर्शिता एवं गति दोनों में उल्लेखनीय वृद्धि हुई है। अभ्यर्थी अब अपने Application Form को Online पोर्टल के माध्यम से Submit कर सकते हैं तथा अपने Password एवं Username का प्रयोग करके अपनी प्रोफाइल को कभी भी Update कर सकते हैं। इस डिजिटल व्यवस्था ने Data Entry एवं दस्तावेज़ सत्यापन जैसी प्रक्रियाओं को भी अत्यंत सरल बना दिया है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य के प्रत्येक सरकारी विभाग को यह सुनिश्चित करना आवश्यक है कि उसके अंतर्गत कार्यरत समस्त कर्मचारियों को समय पर वेतन एवं अन्य सुविधाएँ प्राप्त हों। प्रत्येक विभाग द्वारा वार्षिक बजट का उचित उपयोग सुनिश्चित करने हेतु नियमित निरीक्षण एवं समीक्षा बैठकों का आयोजन किया जाता है। विभाग स्तर पर जारी किए गए परिपत्रों एवं दिशा-निर्देशों का पालन सभी कार्यालयों के लिए अनिवार्य होता है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राजस्थान कर्मचारी चयन बोर्ड द्वारा आयोजित परीक्षाओं में प्रश्न पत्र की गोपनीयता बनाए रखने हेतु अनेक स्तरों पर सुरक्षा व्यवस्था लागू की जाती है। परीक्षा केंद्रों पर सीसीटीवी कैमरों की निगरानी, बायोमेट्रिक सत्यापन तथा जैमर उपकरणों का उपयोग सुनिश्चित किया जाता है, ताकि परीक्षा प्रक्रिया पूर्णतः निष्पक्ष एवं पारदर्शी बनी रहे।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "राजस्थान लोक सेवा आयोग एवं राजस्थान कर्मचारी चयन बोर्ड द्वारा प्रतिवर्ष लाखों अभ्यर्थी विभिन्न भर्ती परीक्षाओं में सम्मिलित होते हैं। प्रत्येक अभ्यर्थी को अपने प्रवेश पत्र, फोटो पहचान पत्र तथा अन्य आवश्यक दस्तावेज़ परीक्षा केंद्र पर अनिवार्य रूप से साथ लाने होते हैं।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अवधि (घंटे)" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल अंक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य ज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी एवं अंग्रेजी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1.5" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "75" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गणित" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कंप्यूटर ज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "50" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ का फ़ॉन्ट साइज 18pt तथा फ़ॉन्ट स्टाइल Italic करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Home Tab → Font Size: 18 → Ctrl+I (Italic) लागू करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "italic" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Before Spacing 12pt तथा After Spacing 12pt करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing Before: 12pt, After: 12pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "spaceBefore", expectedPt: 12 }, { kind: "spaceAfter", expectedPt: 12 }] }, { id: "q3", no: 3, marks: 4, text: { hi: "प्रथम पैराग्राफ के सभी अंग्रेजी शब्दों पर Subscript प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 1 में प्रत्येक अंग्रेजी शब्द (Computer, Internet आदि) को चुनकर Ctrl+= (Subscript) लागू करें।" }, selector: { type: "paragraph", pid: "p1", only: "latin" }, assertions: [{ kind: "mark", mark: "subscript" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Outside Border (Box Border) लगाएं।" }, hint: { hi: "पैराग्राफ 2 चुनें → Home Tab → Borders ड्रॉपडाउन → Outside Borders चुनें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom", "left", "right"] }] }, { id: "q5", no: 5, marks: 3, text: { hi: 'द्वितीय पैराग्राफ में First Line Indent 0.75" सेट करें।' }, hint: { hi: 'पैराग्राफ चुनें → Paragraph Dialog → Special: First Line, By: 0.75" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: .75 } }] }, { id: "q6", no: 6, marks: 4, text: { hi: 'द्वितीय पैराग्राफ में "विभाग" शब्द को खोजकर Green Font Color और Double Underline दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'विभाग' → More → Format → Font Color: Green, Underline: Double → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p2", text: "विभाग" }, assertions: [{ kind: "mark", mark: "underline" }, { kind: "underlineStyle", expected: "double" }, { kind: "fontColor", family: "green" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ का अलाइनमेंट Justify करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Ctrl+J (Justify) लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "align", expected: "justify" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ के टेक्स्ट पर Strikethrough प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Home Tab → Font Group → Strikethrough बटन लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पेज का साइज A4 से बदलकर Letter सेट करें।" }, hint: { hi: "Layout Tab → Size → Letter चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "letter" }] }, { id: "q10", no: 10, marks: 3, text: { hi: "फुटर में Current Date इंसर्ट करें और Left Align करें।" }, hint: { hi: "Insert Tab → Footer → Blank चुनें → Insert Tab → Date & Time से वर्तमान तिथि इंसर्ट करें → Ctrl+L (Left Align) लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", nonEmpty: !0, align: "left" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "डॉक्यूमेंट में Page Border (3pt Thickness, Blue Color) लागू करें।" }, hint: { hi: "Design Tab → Page Borders → Width: 3pt, Color: Blue → Apply to: Whole Document → OK करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageBorder", style: "solid" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के दूसरे कॉलम के टेक्स्ट का आकार 14pt करें।" }, hint: { hi: "टेबल के दूसरे कॉलम की सभी सेल्स चुनें → Font Size: 14 सेट करें।" }, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की पहली रो (Header Row) को Light Gray Shading दें।" }, hint: { hi: "टेबल की पहली रो चुनें → Table Design Tab → Shading → Light Gray चुनें।" }, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "paragraphShading", family: "gray", tone: "light" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल की सभी पंक्तियों का अलाइनमेंट Align Center (Table Layout से) करें।" }, hint: { hi: "पूरी टेबल चुनें → Table Layout Tab → Alignment Group → Align Center चुनें।" }, selector: { type: "tableRows", rows: [1, 2, 3, 4, 5] }, assertions: [{ kind: "cellVerticalAlign", expected: "center" }, { kind: "align", expected: "center" }] }] },
  vf = { id: "word-model-paper-03", label: "वर्ड दक्षता — मॉडल पेपर 03", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "भारत एक विशाल एवं विविधताओं से भरा देश है, जिसमें अनेक राज्य अपनी भाषा, संस्कृति एवं परंपराओं के साथ एक सूत्र में बंधे हुए हैं। भारत सरकार द्वारा संचालित विभिन्न योजनाओं का उद्देश्य प्रत्येक नागरिक के जीवन स्तर में सुधार लाना है। भारत के संविधान में सभी नागरिकों को समानता एवं अवसर की स्वतंत्रता प्रदान की गई है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राजस्थान कर्मचारी चयन बोर्ड द्वारा वर्ष 2026 में आयोजित होने वाली परीक्षा में लगभग 15000 पदों पर भर्ती प्रस्तावित है। इस परीक्षा हेतु न्यूनतम आयु सीमा 18 वर्ष तथा अधिकतम आयु सीमा 40 वर्ष निर्धारित की गई है। आवेदन शुल्क सामान्य वर्ग के लिए 600 रुपये तथा आरक्षित वर्ग के लिए 400 रुपये रखा गया है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राजकीय कार्यालयों में समय की पाबंदी एवं अनुशासन का विशेष महत्व होता है। प्रत्येक कर्मचारी से अपेक्षा की जाती है कि वह निर्धारित समय पर कार्यालय पहुँचे तथा अपने दायित्वों का निर्वहन पूर्ण निष्ठा के साथ करे। अनुशासनहीनता की स्थिति में संबंधित कर्मचारी के विरुद्ध नियमानुसार कार्यवाही की जाती है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "डिजिटल इंडिया अभियान के अंतर्गत राजस्थान सरकार द्वारा भी अनेक ई-गवर्नेंस सेवाएँ प्रारंभ की गई हैं, जिससे नागरिकों को अपने कार्यों हेतु कार्यालयों के बार-बार चक्कर नहीं लगाने पड़ते। अब अधिकांश प्रमाण पत्र एवं सेवाएँ ऑनलाइन माध्यम से ही उपलब्ध हो जाती हैं।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जिले का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल पद" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अंतिम तिथि" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जयपुर" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "120" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "15/03/2026" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जोधपुर" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "95" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "15/03/2026" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कोटा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "80" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "15/03/2026" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "उदयपुर" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "60" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "15/03/2026" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !0, text: "DRAFT COPY" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में Font Family: Arial और साइज 15pt लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Home Tab → Font Name: Arial → Font Size: 15 सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "fontSize", expectedPt: 15 }, { kind: "fontFamily", expected: "Arial" }] }, { id: "q2", no: 2, marks: 3, text: { hi: 'प्रथम पैराग्राफ के Gutter Margin 0.5" (Left) सेट करें।' }, hint: { hi: 'Layout Tab → Margins → Custom Margins → Gutter बॉक्स में 0.5" डालें → Gutter Position: Left चुनें। (यह सेटिंग पूरे डॉक्यूमेंट पर लागू होती है, कर्सर पैराग्राफ 1 में रखकर करें।)' }, selector: { type: "document" }, assertions: [{ kind: "gutterMargin", expectedIn: .5 }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "भारत" शब्द को Yellow Highlight Color दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'भारत' → More → Format → Highlight → Replace All करें (अथवा शब्द चुनकर Home Tab → Text Highlight Color → Yellow लागू करें)।" }, selector: { type: "textOccurrences", pid: "p1", text: "भारत" }, assertions: [{ kind: "mark", mark: "highlight" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ को Right Align करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Ctrl+R (Align Right) लागू करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "align", expected: "right" }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ की लाइन स्पेसिंग Double (2.0) करें।" }, hint: { hi: "पैराग्राफ चुनें → Home Tab → Line and Paragraph Spacing → 2.0 चुनें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "double" } }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ में मौजूद सभी अंकों (Digits) को Bold करें।" }, hint: { hi: "पैराग्राफ 2 में मौजूद प्रत्येक संख्या (2026, 15000, 18, 40, 600, 400) को चुनकर Ctrl+B लागू करें।" }, selector: { type: "paragraph", pid: "p2", only: "digits" }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ की After Spacing 24pt करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing After: 24pt सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "spaceAfter", expectedPt: 24 }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'डॉक्यूमेंट में के मार्जिन को Narrow (Top/Bottom/Left/Right: 0.5") करें।' }, hint: { hi: 'Layout Tab → Margins → Narrow चुनें (सभी साइड 0.5")।' }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "all", expectedIn: .5 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में "गोपनीय (CONFIDENTIAL)" लिखें और Center Align करें।' }, hint: { hi: "Insert Tab → Header → Blank चुनें → 'गोपनीय (CONFIDENTIAL)' टाइप करें → Ctrl+E (Center) लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "गोपनीय (CONFIDENTIAL)", align: "center" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "वॉटरमार्क हटाएँ (Remove Watermark)।" }, hint: { hi: "Design Tab → Watermark → Remove Watermark चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "watermark" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ को Highlight (Bright Green) करें।" }, hint: { hi: "पैराग्राफ 4 का टेक्स्ट चुनें → Home Tab → Text Highlight Color → Bright Green चुनें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "highlight" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के चौथे कॉलम को Italic करें और टेक्स्ट कलर Dark Red दें।" }, hint: { hi: "टेबल के चौथे कॉलम की सभी सेल्स चुनें → Ctrl+I लागू करें → Font Color → Dark Red चुनें।" }, selector: { type: "tableColumn", column: 4 }, assertions: [{ kind: "mark", mark: "italic" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की अंतिम रो को Bold करें और उसकी हाइट 0.5" करें।' }, hint: { hi: 'टेबल की अंतिम रो चुनें → Ctrl+B लागू करें → Table Layout Tab → Height: 0.5" सेट करें।' }, selector: { type: "tableRow", row: "last" }, assertions: [{ kind: "rowHeight", expectedIn: .5 }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल की ग्रिडलाइन्स (Gridlines) या बॉर्डर का रंग Automatic/Black सेट करें।" }, hint: { hi: "पूरी टेबल चुनें → Table Design Tab → Borders → Borders and Shading → Color: Automatic → All Borders लागू करें।" }, selector: { type: "table", pid: "t1" }, assertions: [{ kind: "tableBorder", scope: "all", color: "#000000" }] }] },
  Ef = { id: "word-model-paper-04", label: "वर्ड दक्षता — मॉडल पेपर 04", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राज्य सरकार द्वारा समय-समय पर विभिन्न विभागों को आवश्यक आदेश एवं परिपत्र जारी किए जाते हैं, जिनका पालन सभी संबंधित कार्यालयों के लिए बाध्यकारी होता है। प्रत्येक आदेश में उसकी प्रभावी तिथि, संदर्भ संख्या तथा जारीकर्ता अधिकारी का उल्लेख स्पष्ट रूप से किया जाता है। यह सुनिश्चित करना प्रत्येक कर्मचारी का कर्तव्य है कि वह जारी आदेशों की पूर्ण जानकारी रखे।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "कार्यालय में प्रत्येक कर्मचारी को अपने कार्यस्थल पर निर्धारित समय-सारणी के अनुसार उपस्थित रहना आवश्यक है। बिना पूर्व अनुमति के अनुपस्थित रहने पर संबंधित कर्मचारी के विरुद्ध अनुशासनात्मक कार्यवाही की जा सकती है। कार्यालय प्रमुख द्वारा प्रत्येक माह उपस्थिति पंजिका की समीक्षा की जाती है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राजस्थान में सरकारी भर्ती परीक्षाओं का आयोजन पूर्णतः पारदर्शी एवं निष्पक्ष प्रक्रिया के अंतर्गत किया जाता है। परीक्षा से पूर्व अभ्यर्थियों के दस्तावेज़ों का सत्यापन तथा पहचान की पुष्टि अनिवार्य रूप से की जाती है। किसी भी प्रकार की अनियमितता पाए जाने पर संबंधित अभ्यर्थी की उम्मीदवारी तत्काल प्रभाव से निरस्त कर दी जाती है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "चयनित अभ्यर्थियों को नियुक्ति पत्र जारी करने से पूर्व चिकित्सा परीक्षण तथा चरित्र सत्यापन की प्रक्रिया पूर्ण की जाती है। इन सभी औपचारिकताओं के सफलतापूर्वक पूर्ण होने के पश्चात ही संबंधित अभ्यर्थी को पदस्थापन आदेश प्रदान किया जाता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पद का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "महिला आरक्षित पद" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "दिव्यांग आरक्षित पद" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कनिष्ठ सहायक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "12" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "एल.डी.सी." }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "0" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कंप्यूटर ऑपरेटर" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "8" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "0" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !0, content: "राजस्थान अधीनस्थ सेवा चयन बोर्ड", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !0, position: "footer", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में Superscript प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 1 का समस्त टेक्स्ट चुनें → Ctrl+Shift+= (Superscript) लागू करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "superscript" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ में Space Before 6pt और Space After 18pt करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing Before: 6pt, After: 18pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "spaceBefore", expectedPt: 6 }, { kind: "spaceAfter", expectedPt: 18 }] }, { id: "q3", no: 3, marks: 4, text: { hi: '"आदेश" शब्द को All Caps और Underline करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'आदेश' → More → Format → Font: All Caps चेक करें, Underline लागू करें → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "आदेश" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ का अलाइनमेंट Justify करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Home Tab → Paragraph → Justify (Ctrl+J)।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "align", expected: "justify" }] }, { id: "q5", no: 5, marks: 3, text: { hi: 'द्वितीय पैराग्राफ का Right Indent 1.5" सेट करें।' }, hint: { hi: 'पैराग्राफ चुनें → Layout Tab → Indent Right: 1.5" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentRight", expectedIn: 1.5 }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ के टेक्स्ट का बैकग्राउंड Light Blue करें।" }, hint: { hi: "पैराग्राफ 2 का टेक्स्ट चुनें → Home Tab → Text Highlight Color → नज़दीकी Light Blue/Turquoise चुनें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphShading", family: "blue", tone: "light", acceptHighlight: !0 }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ में Condensed Character Spacing by 1.5pt लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Advanced → Spacing: Condensed, By: 1.5pt सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "characterSpacing", expandedByPt: -1.5 }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पूरे डॉक्यूमेंट का ओरिएंटेशन Landscape सेट करें।" }, hint: { hi: "Layout Tab → Orientation → Landscape चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }] }, { id: "q10", no: 10, marks: 3, text: { hi: "फुटर से पेज नंबर हटाएँ (Remove Page Number)।" }, hint: { hi: "फुटर में मौजूद Page Number फील्ड चुनें → Delete दबाएँ (अथवा Insert Tab → Page Number → Remove Page Numbers चुनें)।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "pageNumber" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "हेडर का टेक्स्ट कलर Purple और साइज 12pt करें।" }, hint: { hi: "हेडर में मौजूद टेक्स्ट चुनें → Font Color: Purple → Font Size: 12 सेट करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", nonEmpty: !0, fontSizePt: 12, color: "#7030A0" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ में Double Strikethrough प्रभाव दें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Font Dialog (Ctrl+D) → Effects → Double Strikethrough चेक करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल की रो 2 और रो 3 का बैकग्राउंड Orange (Lighter 80%) करें।" }, hint: { hi: "टेबल की दूसरी और तीसरी रो चुनें → Table Design Tab → Shading → Orange, Accent, Lighter 80% चुनें।" }, selector: { type: "tableRows", rows: [2, 3] }, assertions: [{ kind: "paragraphShading", family: "orange", tone: "light" }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल के प्रथम कॉलम के सभी टेक्स्ट को Align Top Right सेट करें।" }, hint: { hi: "टेबल के प्रथम कॉलम की सभी सेल्स चुनें → Table Layout Tab → Alignment → Align Top Right चुनें।" }, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "cellVerticalAlign", expected: "top" }, { kind: "align", expected: "right" }] }, { id: "q15", no: 15, marks: 4, text: { hi: 'टेबल के तृतीय कॉलम में जहां भी "0" या "शून्य" है, उसे Bold करें।' }, hint: { hi: "टेबल के तृतीय कॉलम में जहाँ भी '0' है उसे चुनकर Ctrl+B लागू करें।" }, selector: { type: "tableCellsWithText", text: "0", column: 3 }, assertions: [{ kind: "mark", mark: "bold" }] }] },
  Rf = { id: "word-model-paper-05", label: "वर्ड दक्षता — मॉडल पेपर 05", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राजस्थान अधीनस्थ एवं मंत्रालयिक सेवा चयन बोर्ड द्वारा समय-समय पर अभ्यर्थियों के हित में महत्वपूर्ण सूचना जारी की जाती है। प्रत्येक सूचना को बोर्ड की आधिकारिक वेबसाइट पर प्रकाशित किया जाता है, ताकि सभी अभ्यर्थियों तक सही जानकारी समय पर पहुँच सके। अभ्यर्थियों को सलाह दी जाती है कि वे प्रत्येक सूचना को ध्यानपूर्वक पढ़ें तथा उसमें दिए गए निर्देशों का पालन करें।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "आधुनिक प्रशासनिक व्यवस्था में Online Application, Digital Signature तथा E-Verification जैसी प्रक्रियाओं का व्यापक उपयोग हो रहा है। अभ्यर्थी अब अपने Admit Card एवं Result को Official Website से सीधे Download कर सकते हैं। इस व्यवस्था से समय की बचत होने के साथ-साथ प्रक्रिया में पारदर्शिता भी सुनिश्चित होती है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "चयन प्रक्रिया के प्रत्येक चरण में अभ्यर्थियों को अपने दस्तावेज़ पूर्ण सावधानी के साथ तैयार रखने चाहिए। किसी भी प्रकार की त्रुटि अथवा असावधानी अभ्यर्थी की उम्मीदवारी को प्रभावित कर सकती है। अतः सभी अभ्यर्थियों से अनुरोध है कि वे निर्धारित समय-सीमा के भीतर अपने समस्त दस्तावेज़ सत्यापन हेतु प्रस्तुत करें।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "बोर्ड द्वारा अंतिम चयन सूची जारी करने से पूर्व सभी शॉर्टलिस्टेड अभ्यर्थियों के दस्तावेज़ों का पुनः सत्यापन किया जाता है। इस प्रक्रिया में किसी भी विसंगति के पाए जाने पर संबंधित अभ्यर्थी को पूर्व सूचना देकर स्पष्टीकरण हेतु आमंत्रित किया जाता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पद कोड" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल पद" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "योग्यता" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "JA-101" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "45" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "स्नातक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "LDC-205" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "60" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "12वीं उत्तीर्ण" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "CO-310" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "25" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "स्नातक + कंप्यूटर डिप्लोमा" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "JA-104" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "38" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "स्नातक" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ की फ़ॉन्ट साइज 15.5pt करें और फ़ॉन्ट स्टाइल Bold & Italic लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Size: 15.5 → Ctrl+B और Ctrl+I दोनों लागू करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "italic" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing 1.15 करें और Before Spacing 10pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing: 1.15 चुनें → Layout Tab → Spacing Before: 10pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "spaceBefore", expectedPt: 10 }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में जहाँ भी "सूचना" शब्द आया है, उसका फ़ॉन्ट कलर Blue करें और Double Underline दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'सूचना' → More → Format → Font Color: Blue, Underline: Double → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "सूचना" }, assertions: [{ kind: "mark", mark: "underline" }, { kind: "underlineStyle", expected: "double" }, { kind: "fontColor", family: "blue" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ का Left Indent 1.0" और Hanging Indent 0.5" सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Paragraph Dialog → Indentation Left: 1.0", Special: Hanging, By: 0.5" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: 1 }, { kind: "indentSpecial", expected: { type: "hanging", by: .5 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Shading Color - Light Orange लागू करें।" }, hint: { hi: "पैराग्राफ चुनें → Shading ड्रॉपडाउन → नारंगी (Orange) कॉलम का सबसे हल्का रंग (Lighter 80%) चुनें। (Word 2013 और नए में यह Accent 2 है, Word 2007/2010 में Accent 6।)" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphShading", family: "orange", tone: "light" }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ में मौजूद सभी अंग्रेजी के शब्दों को UPPERCASE में बदलें।" }, hint: { hi: "पैराग्राफ 2 में प्रत्येक अंग्रेजी शब्द (Online, Application आदि) चुनकर Home Tab → Change Case → UPPERCASE लागू करें।" }, selector: { type: "paragraph", pid: "p2", only: "latin" }, assertions: [{ kind: "textCase", expected: "upper" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Drop Cap (In Margin) प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap → Drop Cap Options → Position: In Margin चुनें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "inMargin" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ के टेक्स्ट पर Subscript प्रभाव दें।" }, hint: { hi: "पैराग्राफ 3 का टेक्स्ट चुनें → Ctrl+= (Subscript) लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "subscript" }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'डॉक्यूमेंट का पेज साइज Legal सेट करें और Margins Custom (Top: 1", Bottom: 1", Left: 1.25", Right: 1.25") करें।' }, hint: { hi: 'Layout Tab → Size → Legal चुनें → Margins → Custom Margins → Top: 1", Bottom: 1", Left: 1.25", Right: 1.25" सेट करें।' }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "legal" }, { kind: "margin", side: "top", expectedIn: 1 }, { kind: "margin", side: "bottom", expectedIn: 1 }, { kind: "margin", side: "left", expectedIn: 1.25 }, { kind: "margin", side: "right", expectedIn: 1.25 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में "राजस्थान कर्मचारी चयन बोर्ड" लिखकर उसे Center Align करें।' }, hint: { hi: "Insert Tab → Header → Blank चुनें → 'राजस्थान कर्मचारी चयन बोर्ड' टाइप करें → Ctrl+E (Center) लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "राजस्थान कर्मचारी चयन बोर्ड", align: "center" }] }, { id: "q11", no: 11, marks: 3, text: { hi: 'वॉटरमार्क में Custom Text "ORIGINAL COPY" दर्ज करें (Color: Dark Red)।' }, hint: { hi: "Design Tab → Watermark → Custom Watermark → Text: 'ORIGINAL COPY', Color: Dark Red सेट कर Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "ORIGINAL COPY", family: "red", tone: "dark" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ की After Spacing 30pt सेट करें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Layout Tab → Spacing After: 30pt सेट करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "spaceAfter", expectedPt: 30 }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के तीसरे कॉलम के सभी आंकड़ों को Right Align (Table Layout से) करें।" }, hint: { hi: "टेबल के तीसरे कॉलम की सभी सेल्स चुनें → Table Layout Tab → Alignment → Align Center Right/Right चुनें।" }, selector: { type: "tableColumn", column: 3, only: "digits" }, assertions: [{ kind: "align", expected: "right" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की प्रथम पंक्ति (Header Row) की रो-हाइट 0.4" करें और बैकग्राउंड Dark Blue तथा टेक्स्ट कलर White करें।' }, hint: { hi: 'टेबल की पहली रो चुनें → Table Layout Tab → Height: 0.4" सेट करें → Table Design Tab → Shading: Dark Blue → Font Color: White लागू करें।' }, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "rowHeight", expectedIn: .4 }, { kind: "paragraphShading", family: "blue", tone: "dark" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल के द्वितीय कॉलम में जहाँ भी अंक या संख्याएँ हैं, उन्हें Italic करें।" }, hint: { hi: "टेबल के दूसरे कॉलम में जहाँ भी अंक हैं (101, 205 आदि), उन्हें चुनकर Ctrl+I लागू करें।" }, selector: { type: "tableColumn", column: 2, only: "digits" }, assertions: [{ kind: "mark", mark: "italic" }] }] },
  Tf = { id: "word-model-paper-06", label: "वर्ड दक्षता — मॉडल पेपर 06", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राजस्थान सिविल सेवा (वर्गीकरण, नियंत्रण एवं अपील) नियम तथा संबंधित अधिनियम राज्य कर्मचारियों के आचरण एवं अनुशासन को नियंत्रित करते हैं। किसी भी अधिनियम के प्रावधानों का उल्लंघन करने पर संबंधित कर्मचारी के विरुद्ध विभागीय कार्यवाही प्रारंभ की जा सकती है। प्रत्येक कर्मचारी से अपेक्षा की जाती है कि वह लागू अधिनियम एवं नियमों की जानकारी रखे तथा उनका पूर्ण रूप से पालन करे।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राजकीय कार्यालयों में फाइलों के निस्तारण हेतु एक निर्धारित समय-सीमा तय की गई है, जिसका पालन करना प्रत्येक अधिकारी एवं कर्मचारी के लिए अनिवार्य है। समय पर फाइल निस्तारण न होने की स्थिति में संबंधित अधिकारी को स्पष्टीकरण प्रस्तुत करना होता है। वरिष्ठ अधिकारियों द्वारा नियमित रूप से लंबित फाइलों की समीक्षा की जाती है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य में ई-गवर्नेंस को बढ़ावा देने हेतु सरकार द्वारा अनेक डिजिटल पहलें शुरू की गई हैं। नागरिकों को अब अधिकांश सेवाओं के लिए बार-बार कार्यालय जाने की आवश्यकता नहीं होती, क्योंकि अधिकांश कार्य ऑनलाइन माध्यम से ही संपन्न हो जाते हैं। इस दिशा में राज्य सरकार निरंतर नवाचार को प्रोत्साहित कर रही है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "बोर्ड द्वारा जारी परीक्षा कार्यक्रम के अनुसार सभी अभ्यर्थियों को अपने प्रवेश पत्र निर्धारित तिथि से पूर्व डाउनलोड कर लेने चाहिए। प्रवेश पत्र में अंकित निर्देशों का पालन करना प्रत्येक अभ्यर्थी के लिए अनिवार्य है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्राप्तांक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्रतिशत" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "45" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "90%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गणित" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "38" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "76%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "तर्कशक्ति" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "42" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "84%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य ज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "40" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "80%" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !0, content: "मॉडल टेस्ट पेपर - 06", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: 'प्रथम पैराग्राफ का Right Indent 1.25" सेट करें।' }, hint: { hi: 'पैराग्राफ 1 चुनें → Layout Tab → Indent Right: 1.25" सेट करें।' }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "indentRight", expectedIn: 1.25 }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ में Character Spacing Expanded by 1.8pt लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog (Ctrl+D) → Advanced → Spacing: Expanded, By: 1.8pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterSpacing", expandedByPt: 1.8 }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "अधिनियम" शब्द को खोजकर Yellow Highlight करें और फ़ॉन्ट साइज 16pt करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'अधिनियम' → More → Format → Highlight तथा Font Size: 16pt सेट कर Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "अधिनियम" }, assertions: [{ kind: "mark", mark: "highlight" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ को Justify अलाइन करें तथा First Line Indent 1.0" सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Ctrl+J (Justify) लागू करें → Paragraph Dialog → Special: First Line, By: 1.0" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: 1 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ की Line Spacing Multiple 1.3 करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing ड्रॉपडाउन → Line Spacing Options → Multiple, At: 1.3 सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "multiple", at: 1.3 } }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ के चारों ओर Top and Bottom Border लागू करें (Line Width: 1.5pt)।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading डायलॉग → केवल Top व Bottom बॉर्डर चुनें → Width: 1.5pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom"], widthPt: 1.5 }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Hidden (या Strikethrough) फ़ॉन्ट इफेक्ट लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → Hidden चेकबॉक्स टिक करें (वैकल्पिक रूप से Strikethrough भी लागू किया जा सकता है)।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "markAnyOf", marks: ["hidden", "strike"] }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पेज का ओरिएंटेशन Landscape करें और पेज बॉर्डर में Shadow Border लागू करें।" }, hint: { hi: "Layout Tab → Orientation → Landscape चुनें → Design Tab → Page Borders → Setting: Shadow चुनें → Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }, { kind: "pageBorder", style: "solid" }] }, { id: "q10", no: 10, marks: 3, text: { hi: "फुटर में Page Number (Page X of Y) सेंटर में इंसर्ट करें।" }, hint: { hi: "Insert Tab → Page Number → Bottom of Page → Page X of Y विकल्प चुनें → Center Align सेट करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", withTotal: !0 }] }, { id: "q11", no: 11, marks: 3, text: { hi: "हेडर से सभी टेक्स्ट हटाएँ (Remove Header Text)।" }, hint: { hi: "हेडर में मौजूद टेक्स्ट चुनें → Delete दबाएँ (अथवा Insert Tab → Header → Remove Header चुनें)।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "header" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ की Before Spacing 18pt करें और background shading Gray 10% दें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Layout Tab → Spacing Before: 18pt सेट करें → Shading ड्रॉपडाउन से Gray 10% चुनें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "spaceBefore", expectedPt: 18 }, { kind: "paragraphShading", family: "gray", tone: "light" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के प्रथम और द्वितीय कॉलम के टेक्स्ट को Center Align करें।" }, hint: { hi: "टेबल के प्रथम व द्वितीय कॉलम की सेल्स चुनें → Table Layout Tab → Alignment → Align Center चुनें।" }, selector: { type: "tableColumns", columns: [1, 2] }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की अंतिम पंक्ति (Last Row) को Bold करें और फ़ॉन्ट कलर Green दें।" }, hint: { hi: "टेबल की अंतिम पंक्ति चुनें → Ctrl+B लागू करें → Font Color: Green चुनें।" }, selector: { type: "tableRow", row: "last" }, assertions: [{ kind: "fontColor", coverage: "any", family: "green" }] }, { id: "q15", no: 15, marks: 4, text: { hi: 'टेबल की चौथी पंक्ति की हाइट Exact 0.5" सेट करें।' }, hint: { hi: 'टेबल की चौथी पंक्ति चुनें → Table Layout Tab → Height: 0.5" सेट करें।' }, selector: { type: "tableRow", row: 4 }, assertions: [{ kind: "rowHeight", expectedIn: .5 }] }] },
  Sf = { id: "word-model-paper-07", label: "वर्ड दक्षता — मॉडल पेपर 07", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "किसी भी सरकारी भर्ती परीक्षा में सम्मिलित होने से पूर्व प्रत्येक आवेदक को अधिसूचना में दी गई पात्रता शर्तों को ध्यानपूर्वक पढ़ना चाहिए। आवेदक द्वारा गलत जानकारी प्रस्तुत करने पर उसका आवेदन किसी भी स्तर पर निरस्त किया जा सकता है। प्रत्येक आवेदक को अपने दस्तावेज़ आवेदन पत्र के साथ संलग्न करने अनिवार्य होते हैं।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "परीक्षा केंद्र पर अभ्यर्थियों को निर्धारित समय से कम से कम एक घंटा पूर्व पहुँचना आवश्यक है। देरी से पहुँचने वाले अभ्यर्थियों को परीक्षा कक्ष में प्रवेश की अनुमति नहीं दी जाएगी। सभी अभ्यर्थियों को अपने साथ मूल फोटो पहचान पत्र लाना अनिवार्य है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "चयन बोर्ड द्वारा परीक्षा परिणाम घोषित करने से पूर्व उत्तर कुंजी को आधिकारिक वेबसाइट पर प्रकाशित किया जाता है, ताकि अभ्यर्थी उस पर आपत्ति दर्ज करा सकें। प्राप्त आपत्तियों का परीक्षण विषय विशेषज्ञों द्वारा किया जाता है तथा तदनुसार अंतिम उत्तर कुंजी जारी की जाती है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "अंतिम रूप से चयनित अभ्यर्थियों की सूची बोर्ड की वेबसाइट पर प्रकाशित की जाती है तथा संबंधित विभाग को नियुक्ति हेतु अग्रेषित की जाती है। नियुक्ति से संबंधित समस्त प्रक्रिया पूर्णतः पारदर्शी तरीके से संपन्न की जाती है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल प्रश्न" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल अंक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "25" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "50" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य ज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "30" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "60" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "रीजनिंग" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "20" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "40" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !0, text: "SAMPLE" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में सभी अक्षरों पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing At least 20pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing Options → At Least, At: 20pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "atLeast", at: 20 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "आवेदक" शब्द का फ़ॉन्ट कलर Red और स्टाइल Bold करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'आवेदक' → More → Format → Font Color: Red, Bold → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "आवेदक" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "fontColor", family: "red" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ का Left Indent 0.5" और Right Indent 0.5" करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Layout Tab → Indent Left: 0.5", Indent Right: 0.5" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: .5 }, { kind: "indentRight", expectedIn: .5 }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ की After Spacing 15pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing After: 15pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceAfter", expectedPt: 15 }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ पर Drop Cap (Dropped) प्रभाव दें (Lines to drop: 4)।" }, hint: { hi: "पैराग्राफ 2 पर कर्सर रखें → Insert Tab → Drop Cap → Drop Cap Options → Position: Dropped, Lines to Drop: 4 सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "dropCap", position: "dropped", lines: 4 }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ का अलाइनमेंट Right सेट करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Ctrl+R लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "align", expected: "right" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ के टेक्स्ट पर Double Strikethrough प्रभाव दें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Effects → Double Strikethrough चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पूरे डॉक्यूमेंट का मार्जिन Moderate करें।" }, hint: { hi: "Layout Tab → Margins → Moderate चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1 }, { kind: "margin", side: "bottom", expectedIn: 1 }, { kind: "margin", side: "left", expectedIn: .75 }, { kind: "margin", side: "right", expectedIn: .75 }] }, { id: "q10", no: 10, marks: 3, text: { hi: "वॉटरमार्क का कलर बदल कर Light Blue करें तथा लेआउट Horizontal सेट करें।" }, hint: { hi: "Design Tab → Watermark → Custom Watermark → मौजूदा वॉटरमार्क में Color: Light Blue चुनें → Layout: Horizontal चुनें → Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", family: "blue", tone: "light" }] }, { id: "q11", no: 11, marks: 3, text: { hi: 'फुटर में "प्रारूप - 1" दर्ज कर Left Align करें।' }, hint: { hi: "Insert Tab → Footer → Blank चुनें → 'प्रारूप - 1' टाइप करें → Ctrl+L लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", nonEmpty: !0, align: "left" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के चौथे कॉलम का फ़ॉन्ट साइज 14pt करें।" }, hint: { hi: "टेबल के चौथे कॉलम की सभी सेल्स चुनें → Font Size: 14 सेट करें।" }, selector: { type: "tableColumn", column: 4 }, assertions: [{ kind: "fontSize", expectedPt: 14 }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की तीसरी रो का बैकग्राउंड कलर Yellow करें।" }, hint: { hi: "टेबल की तीसरी रो चुनें → Table Design Tab → Shading → Yellow चुनें।" }, selector: { type: "tableRow", row: 3 }, assertions: [{ kind: "paragraphShading", family: "yellow" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल की सभी कोशिकाओं (Cells) में टेक्स्ट का वर्टिकल अलाइनमेंट Align Center (Table Layout से) करें।" }, hint: { hi: "पूरी टेबल चुनें → Table Layout Tab → Alignment Group → Align Center चुनें।" }, selector: { type: "tableRows", rows: [1, 2, 3, 4] }, assertions: [{ kind: "cellVerticalAlign", expected: "center" }, { kind: "align", expected: "center" }] }] },
  If = { id: "word-model-paper-08", label: "वर्ड दक्षता — मॉडल पेपर 08", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "प्रत्येक सरकारी कार्यालय में सेवा नियम एवं आचरण नियम का कड़ाई से पालन किया जाना आवश्यक है। किसी भी नियम का उल्लंघन करने पर संबंधित कर्मचारी के विरुद्ध अनुशासनात्मक कार्यवाही अमल में लाई जाती है। नवनियुक्त कर्मचारियों को कार्यभार ग्रहण करने के समय ही सभी लागू नियमों से अवगत कराया जाता है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राजकीय भवनों के रखरखाव एवं मरम्मत कार्य हेतु प्रत्येक कार्यालय को वार्षिक बजट आवंटित किया जाता है। इस बजट का उपयोग पूर्णतः पारदर्शी प्रक्रिया के माध्यम से किया जाना अनिवार्य है। किसी भी अनियमितता की स्थिति में संबंधित अधिकारी उत्तरदायी होगा।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "परीक्षा प्रक्रिया के दौरान अभ्यर्थियों को किसी भी प्रकार की इलेक्ट्रॉनिक डिवाइस परीक्षा कक्ष में ले जाने की अनुमति नहीं होती। नियमों का उल्लंघन करते पाए जाने पर संबंधित अभ्यर्थी को परीक्षा से तत्काल निष्कासित कर दिया जाता है तथा भविष्य की परीक्षाओं हेतु भी प्रतिबंधित किया जा सकता है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "बोर्ड द्वारा प्रत्येक परीक्षा के पश्चात एक विस्तृत प्रतिवेदन तैयार किया जाता है, जिसमें परीक्षा के संचालन, उपस्थिति तथा किसी भी अनियमितता का उल्लेख किया जाता है। यह प्रतिवेदन भविष्य की परीक्षाओं की योजना बनाने में सहायक सिद्ध होता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अभ्यर्थी का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्राप्तांक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल प्रतिशत (%)" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विकास मीणा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "410" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "82%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "नेहा जैन" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "430" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "86%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सुरेश कुमार" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "375" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "75%" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !0, content: "गोपनीय दस्तावेज़", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में Character Spacing Condensed by 1.2pt लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog → Advanced → Spacing: Condensed, By: 1.2pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterSpacing", expandedByPt: -1.2 }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ को Center Align करें और फ़ॉन्ट साइज 17pt करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Ctrl+E (Center) लागू करें → Font Size: 17 सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में जितने भी "नियम" शब्द हैं, उन्हें Superscript और Purple Font Color दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'नियम' → More → Format → Font Color: Purple → Replace All करें → तत्पश्चात प्रत्येक 'नियम' शब्द चुनकर Ctrl+Shift+= (Superscript) लागू करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "नियम" }, assertions: [{ kind: "mark", mark: "superscript" }, { kind: "fontColor", family: "purple" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ की Before Spacing 14pt और After Spacing 14pt करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Layout Tab → Spacing Before: 14pt, After: 14pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceBefore", expectedPt: 14 }, { kind: "spaceAfter", expectedPt: 14 }] }, { id: "q5", no: 5, marks: 3, text: { hi: 'द्वितीय पैराग्राफ में Hanging Indent 1.0" लागू करें।' }, hint: { hi: 'पैराग्राफ चुनें → Paragraph Dialog → Special: Hanging, By: 1.0" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentSpecial", expected: { type: "hanging", by: 1 } }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ पर Box Border (Color: Red, Width: 1pt) लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading → Box Setting, Color: Red, Width: 1pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom", "left", "right"], widthPt: 1, family: "red" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Underline (Words only / Dotted Underline) लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Underline Style: Words Only (या Dotted) चुनें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "underline" }, { kind: "underlineStyle", expected: ["words", "dotted"] }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'पेज का साइज A4 सेट करें और Gutter Margin 0.4" (Left) लागू करें।' }, hint: { hi: 'Layout Tab → Size → A4 चुनें → Margins → Custom Margins → Gutter: 0.4", Position: Left सेट करें।' }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "a4" }, { kind: "gutterMargin", expectedIn: .4 }] }, { id: "q10", no: 10, marks: 3, text: { hi: "हेडर में Current Time / Date इंसर्ट कर Right Align करें।" }, hint: { hi: "Insert Tab → Header → Blank चुनें → Date & Time इंसर्ट करें → Ctrl+R लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", nonEmpty: !0, align: "right" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर हटाएँ (Remove Footer)।" }, hint: { hi: "फुटर में मौजूदा सामग्री चुनें → Delete दबाएँ (अथवा Insert Tab → Footer → Remove Footer चुनें)।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "footer" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ को Green Highlight Color दें।" }, hint: { hi: "पैराग्राफ 4 का टेक्स्ट चुनें → Text Highlight Color → Green चुनें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "highlight" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के पहले कॉलम के टेक्स्ट को Bold और Italic करें।" }, hint: { hi: "टेबल के पहले कॉलम की सभी सेल्स चुनें → Ctrl+B और Ctrl+I दोनों लागू करें।" }, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "italic" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की दूसरी रो की हाइट 0.6" सेट करें।' }, hint: { hi: 'टेबल की दूसरी रो चुनें → Table Layout Tab → Height: 0.6" सेट करें।' }, selector: { type: "tableRow", row: 2 }, assertions: [{ kind: "rowHeight", expectedIn: .6 }] }, { id: "q15", no: 15, marks: 4, text: { hi: 'टेबल के अंतिम कॉलम में जहाँ भी "%" या "कुल" लिखा है, उसे Red Font Color दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: '%' → More → Format → Font Color: Red → Replace All करें (इसी प्रकार 'कुल' शब्द हेतु भी दोहराएँ)।" }, selector: { type: "tableCellsWithText", text: "%", column: "last" }, assertions: [{ kind: "fontColor", coverage: "any", family: "red" }] }] },
  Df = { id: "word-model-paper-09", label: "वर्ड दक्षता — मॉडल पेपर 09", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राजस्थान उच्च न्यायालय द्वारा समय-समय पर अधीनस्थ न्यायालयों हेतु महत्वपूर्ण दिशा-निर्देश जारी किए जाते हैं। प्रत्येक न्यायालय को इन दिशा-निर्देशों का पालन सुनिश्चित करना होता है। न्यायालय द्वारा दिए गए आदेशों की अवहेलना गंभीर कदाचार की श्रेणी में आती है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "न्यायिक प्रक्रिया के आधुनिकीकरण हेतु अब अधिकांश न्यायालयों में Case Management System तथा Digital Filing की सुविधा उपलब्ध कराई गई है। अधिवक्ता एवं वादी अब अपने Case Status को Online Portal के माध्यम से कभी भी Track कर सकते हैं। इससे न्यायिक प्रक्रिया में पारदर्शिता एवं गति दोनों में वृद्धि हुई है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "न्यायालयों में लंबित प्रकरणों के शीघ्र निस्तारण हेतु राज्य सरकार द्वारा विशेष अभियान चलाए जाते हैं। इन अभियानों के अंतर्गत पुराने एवं लंबित मामलों की प्राथमिकता के आधार पर सुनवाई सुनिश्चित की जाती है। इससे न्याय प्रणाली में जनता का विश्वास और अधिक सुदृढ़ होता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अभ्यर्थी का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पद" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल अंक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "दीपक शर्मा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कनिष्ठ सहायक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "415" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अनीता राठौड़" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "एल.डी.सी." }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "398" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "मोहन लाल" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कनिष्ठ सहायक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "372" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में Character Spacing Expanded by 2.5pt लागू करें और फ़ॉन्ट साइज 15pt करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Size: 15 सेट करें → Font Dialog → Advanced → Spacing: Expanded, By: 2.5pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterSpacing", expandedByPt: 2.5 }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing Exactly 22pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing: Exactly, At: 22pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "exactly", at: 22 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "न्यायालय" शब्द आया है, उसे Bold, Underline करें और फ़ॉन्ट कलर Dark Red दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'न्यायालय' → More → Format → Bold, Underline, Font Color: Dark Red → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "न्यायालय" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "underline" }, { kind: "fontColor", family: "red", tone: "dark" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ का Left Indent 1.5" और Right Indent 1.0" सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Layout Tab → Indent Left: 1.5", Indent Right: 1.0" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: 1.5 }, { kind: "indentRight", expectedIn: 1 }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Shading Color - Light Blue लागू करें।" }, hint: { hi: "पैराग्राफ चुनें → Shading ड्रॉपडाउन → Blue, Accent 1, Lighter 80% चुनें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphShading", family: "blue", tone: "light" }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ में मौजूद सभी अंग्रेजी शब्दों पर Subscript प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 2 में प्रत्येक अंग्रेजी शब्द (Case, Management, System आदि) चुनकर Ctrl+= (Subscript) लागू करें।" }, selector: { type: "paragraph", pid: "p2", only: "latin" }, assertions: [{ kind: "mark", mark: "subscript" }] }, { id: "q7", no: 7, marks: 3, text: { hi: 'तृतीय पैराग्राफ पर Drop Cap (Dropped) प्रभाव दें (Lines to drop: 2, Distance from text: 0.1")।' }, hint: { hi: 'पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap Options → Lines to Drop: 2, Distance from Text: 0.1" सेट करें।' }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "dropped", lines: 2 }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'पूरे डॉक्यूमेंट का मार्जिन Custom (Top: 1.2", Bottom: 1.2", Left: 1.5", Right: 1.0") सेट करें।' }, hint: { hi: 'Layout Tab → Margins → Custom Margins → Top: 1.2", Bottom: 1.2", Left: 1.5", Right: 1.0" सेट करें।' }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1.2 }, { kind: "margin", side: "bottom", expectedIn: 1.2 }, { kind: "margin", side: "left", expectedIn: 1.5 }, { kind: "margin", side: "right", expectedIn: 1 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में "राजस्थान उच्च न्यायालय, जोधपुर" दर्ज कर उसे Center Align करें।' }, hint: { hi: "Insert Tab → Header → Blank चुनें → 'राजस्थान उच्च न्यायालय, जोधपुर' टाइप करें → Ctrl+E लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "राजस्थान उच्च न्यायालय, जोधपुर", align: "center" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर में Page Number (Bottom of Page - Right) इंसर्ट करें।" }, hint: { hi: "Insert Tab → Page Number → Bottom of Page → Plain Number 3 (Right Aligned) चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", align: "right" }] }, { id: "q12", no: 12, marks: 4, text: { hi: 'वॉटरमार्क में "FOR PRACTICE ONLY" दर्ज करें (Color: Gray, Layout: Diagonal)।' }, hint: { hi: "Design Tab → Watermark → Custom Watermark → Text: 'FOR PRACTICE ONLY', Color: Gray, Layout: Diagonal सेट कर Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "FOR PRACTICE ONLY", family: "gray" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के दूसरे कॉलम के सभी सेल्स को Center Align (Table Layout से) करें और फ़ॉन्ट Italic करें।" }, hint: { hi: "टेबल के दूसरे कॉलम की सभी सेल्स चुनें → Table Layout Tab → Align Center चुनें → Ctrl+I लागू करें।" }, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "mark", mark: "italic" }, { kind: "align", expected: "center" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की प्रथम पंक्ति (Header Row) की रो-हाइट 0.5" करें और बैकग्राउंड Dark Gray तथा टेक्स्ट White करें।' }, hint: { hi: 'टेबल की पहली रो चुनें → Height: 0.5" सेट करें → Shading: Dark Gray चुनें → Font Color: White लागू करें।' }, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "rowHeight", expectedIn: .5 }, { kind: "paragraphShading", family: "gray", tone: "dark" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल के चतुर्थ कॉलम में जितने भी अंक या संख्याएँ हैं, उन्हें Bold करें।" }, hint: { hi: "टेबल के चौथे कॉलम की सभी सेल्स चुनें → Ctrl+B लागू करें।" }, selector: { type: "tableColumn", column: 4, only: "digits" }, assertions: [{ kind: "mark", mark: "bold" }] }] },
  Nf = { id: "word-model-paper-10", label: "वर्ड दक्षता — मॉडल पेपर 10", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "शासन द्वारा जारी आदेश की प्रति समस्त संबंधित कार्यालयों को सूचनार्थ एवं आवश्यक कार्यवाही हेतु प्रेषित की जाती है। किसी भी आदेश के क्रियान्वयन में विलंब होने पर संबंधित अधिकारी को कारण सहित स्पष्टीकरण प्रस्तुत करना होता है। सभी आदेशों का पालन समयबद्ध रूप से सुनिश्चित किया जाना अनिवार्य है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य में मानव संसाधन प्रबंधन को सुदृढ़ बनाने हेतु सरकार द्वारा एक एकीकृत सॉफ्टवेयर प्रणाली विकसित की गई है। इस प्रणाली के माध्यम से कर्मचारियों की उपस्थिति, अवकाश तथा वेतन संबंधी समस्त जानकारी एक ही स्थान पर उपलब्ध हो जाती है। इससे प्रशासनिक कार्यों में दक्षता एवं पारदर्शिता दोनों में सुधार हुआ है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "परीक्षा से संबंधित किसी भी शिकायत अथवा सुझाव हेतु बोर्ड द्वारा एक समर्पित हेल्पलाइन जारी की गई है। अभ्यर्थी अपनी समस्याओं का समाधान इस हेल्पलाइन के माध्यम से शीघ्र प्राप्त कर सकते हैं। बोर्ड का प्रयास है कि प्रत्येक अभ्यर्थी की समस्या का समयबद्ध निवारण किया जाए।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "नियुक्ति उपरांत प्रत्येक कर्मचारी को एक निर्धारित प्रशिक्षण कार्यक्रम से गुजरना होता है, जिसका उद्देश्य उसे अपने कार्यक्षेत्र से भली-भांति परिचित कराना है। प्रशिक्षण अवधि के दौरान कर्मचारी के प्रदर्शन का नियमित मूल्यांकन भी किया जाता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अभ्यर्थी का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल प्रतिशत (%)" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कविता शर्मा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "88%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "राजेश पटेल" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "79%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अंजलि वर्मा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "92%" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !0, content: "मॉडल टेस्ट पेपर - 10", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: 'प्रथम पैराग्राफ का First Line Indent 1.25" सेट करें।' }, hint: { hi: 'पैराग्राफ 1 चुनें → Paragraph Dialog → Special: First Line, By: 1.25" सेट करें।' }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: 1.25 } }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Before Spacing 15pt और After Spacing 15pt करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing Before: 15pt, After: 15pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "spaceBefore", expectedPt: 15 }, { kind: "spaceAfter", expectedPt: 15 }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "आदेश" शब्द को खोजकर Yellow Highlight करें और फ़ॉन्ट स्टाइल Bold करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'आदेश' → More → Format → Highlight, Bold → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "आदेश" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "highlight" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ को Justify अलाइन करें तथा Line Spacing Double (2.0) सेट करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Ctrl+J लागू करें → Line Spacing: 2.0 चुनें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "double" } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Double Line Box Border लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading → Style: Double Line, Setting: Box चुनें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom", "left", "right"], style: "double" }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ के टेक्स्ट पर Superscript प्रभाव दें।" }, hint: { hi: "पैराग्राफ 3 का टेक्स्ट चुनें → Ctrl+Shift+= लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "superscript" }] }, { id: "q8", no: 8, marks: 3, text: { hi: 'तृतीय पैराग्राफ का Right Indent 1.5" सेट करें।' }, hint: { hi: 'पैराग्राफ चुनें → Layout Tab → Indent Right: 1.5" सेट करें।' }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "indentRight", expectedIn: 1.5 }] }, { id: "q9", no: 9, marks: 4, text: { hi: "डॉक्यूमेंट का पेज ओरिएंटेशन Landscape करें और पेज बॉर्डर Box Border (Thickness 2.25pt) लागू करें।" }, hint: { hi: "Layout Tab → Orientation → Landscape चुनें → Design Tab → Page Borders → Setting: Box, Width: 2.25pt सेट करें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }, { kind: "pageBorder", style: "solid" }] }, { id: "q10", no: 10, marks: 3, text: { hi: "फुटर में Current Date & Time इंसर्ट कर Left Align करें।" }, hint: { hi: "Insert Tab → Footer → Blank चुनें → Date & Time इंसर्ट करें → Ctrl+L लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", nonEmpty: !0, align: "left" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "हेडर से सभी सामग्री हटाएँ (Remove Header)।" }, hint: { hi: "हेडर में मौजूद सामग्री चुनें → Delete दबाएँ (अथवा Insert Tab → Header → Remove Header चुनें)।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "header" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ में Character Spacing Condensed by 1.5pt लागू करें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Font Dialog → Advanced → Spacing: Condensed, By: 1.5pt सेट करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "characterSpacing", expandedByPt: -1.5 }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के प्रथम कॉलम के सभी टेक्स्ट को Align Center करें।" }, hint: { hi: "पहला कॉलम सिलेक्ट करें → Table Tools → Layout → Alignment → Align Center।" }, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की अंतिम पंक्ति (Last Row) को Bold करें और उसकी रो-हाइट 0.4" करें।' }, hint: { hi: 'टेबल की अंतिम पंक्ति चुनें → Ctrl+B लागू करें → Height: 0.4" सेट करें।' }, selector: { type: "tableRow", row: "last" }, assertions: [{ kind: "rowHeight", expectedIn: .4 }] }, { id: "q15", no: 15, marks: 4, text: { hi: 'टेबल के तृतीय कॉलम में जहाँ भी "%" या "कुल" लिखा है, उसे Red Font Color दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: '%' → More → Format → Font Color: Red → Replace All करें।" }, selector: { type: "tableCellsWithText", text: "%", column: 3 }, assertions: [{ kind: "fontColor", coverage: "any", family: "red" }] }] },
  qf = { id: "word-model-paper-11", label: "वर्ड दक्षता — मॉडल पेपर 11", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "किसी भी सरकारी सेवा हेतु आवेदन करते समय अभ्यर्थी को अपने समस्त शैक्षणिक प्रमाणपत्र मूल रूप में प्रस्तुत करने होते हैं। बिना वैध प्रमाणपत्र के किसी भी अभ्यर्थी का आवेदन स्वीकार नहीं किया जाता। सत्यापन प्रक्रिया के दौरान प्रत्येक प्रमाणपत्र की प्रामाणिकता की गहन जांच की जाती है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य सरकार द्वारा संचालित विभिन्न कल्याणकारी योजनाओं का लाभ प्राप्त करने हेतु पात्र नागरिकों को निर्धारित प्रक्रिया के अंतर्गत आवेदन करना होता है। प्रत्येक योजना के लिए अलग-अलग पात्रता मानदंड निर्धारित किए गए हैं। संबंधित विभाग द्वारा आवेदनों की जांच के पश्चात ही लाभ स्वीकृत किया जाता है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "परीक्षा परिणाम घोषित होने के पश्चात चयनित अभ्यर्थियों को दस्तावेज़ सत्यापन हेतु निर्धारित तिथि पर उपस्थित होना आवश्यक है। सत्यापन के समय मूल दस्तावेज़ों के साथ-साथ स्व-अभिप्रमाणित प्रतिलिपियाँ भी साथ लानी होती हैं। किसी भी विसंगति की स्थिति में अभ्यर्थी की उम्मीदवारी पर पुनर्विचार किया जा सकता है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "बोर्ड द्वारा समय-समय पर अभ्यर्थियों की सुविधा हेतु हेल्पडेस्क सेवा भी उपलब्ध कराई जाती है, जिसके माध्यम से अभ्यर्थी अपनी शंकाओं का समाधान प्राप्त कर सकते हैं। यह सेवा कार्यदिवसों में निर्धारित समय के दौरान सक्रिय रहती है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अवधि (घंटे)" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्राप्तांक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1.5" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "42" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य ज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "38" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "रीजनिंग" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "33" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !0, text: "CONFIDENTIAL" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ पर Small Caps प्रभाव लागू करें और फ़ॉन्ट साइज 16pt सेट करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें → Font Size: 16 सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing At least 18pt करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing Options → At Least, At: 18pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "atLeast", at: 18 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "प्रमाणपत्र" शब्द का फ़ॉन्ट कलर Green करें और Dotted Underline दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'प्रमाणपत्र' → More → Format → Font Color: Green, Underline Style: Dotted → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "प्रमाणपत्र" }, assertions: [{ kind: "mark", mark: "underline" }, { kind: "underlineStyle", expected: "dotted" }, { kind: "fontColor", family: "green" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ में Hanging Indent 0.75" लागू करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Paragraph Dialog → Special: Hanging, By: 0.75" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentSpecial", expected: { type: "hanging", by: .75 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ की After Spacing 20pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing After: 20pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceAfter", expectedPt: 20 }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ को Gray 15% Shading (पृष्ठभूमि) दें।" }, hint: { hi: "पैराग्राफ चुनें → Home Tab → Shading ड्रॉपडाउन → White, Background 1, Darker 15% (पहला कॉलम, ऊपर से तीसरा बॉक्स) चुनें। या More Colors → Custom → RGB 217, 217, 217।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphShading", expected: "#D9D9D9" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ का अलाइनमेंट Right करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Ctrl+R लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "align", expected: "right" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Double Strikethrough प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Effects → Double Strikethrough चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पूरे डॉक्यूमेंट का मार्जिन Narrow सेट करें।" }, hint: { hi: "Layout Tab → Margins → Narrow चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "all", expectedIn: .5 }] }, { id: "q10", no: 10, marks: 3, text: { hi: "वॉटरमार्क का फ़ॉन्ट बदलकर Arial करें और लेआउट Horizontal सेट करें।" }, hint: { hi: "Design Tab → Watermark → Custom Watermark → मौजूदा वॉटरमार्क में Font: Arial चुनें → Layout: Horizontal चुनें → Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", font: "Arial", layout: "horizontal" }] }, { id: "q11", no: 11, marks: 3, text: { hi: 'फुटर में "गोपनीय दस्तावेज़" लिखकर Right Align करें।' }, hint: { hi: "Insert Tab → Footer → Blank चुनें → 'गोपनीय दस्तावेज़' टाइप करें → Ctrl+R लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", text: "गोपनीय दस्तावेज़", align: "right" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के तीसरे कॉलम का फ़ॉन्ट आकार 13.5pt करें।" }, hint: { hi: "टेबल के तीसरे कॉलम की सभी सेल्स चुनें → Font Size: 13.5 सेट करें।" }, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "fontSize", expectedPt: 13.5 }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की द्वितीय और तृतीय रो का बैकग्राउंड कलर Light Green करें।" }, hint: { hi: "टेबल की दूसरी और तीसरी रो चुनें → Table Design Tab → Shading → Light Green चुनें।" }, selector: { type: "tableRows", rows: [2, 3] }, assertions: [{ kind: "paragraphShading", family: "green", tone: "light" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल के सभी सेल्स का वर्टिकल अलाइनमेंट Align Center (Table Layout से) करें।" }, hint: { hi: "पूरी टेबल चुनें → Table Layout Tab → Alignment Group → Align Center चुनें।" }, selector: { type: "tableRows", rows: [1, 2, 3, 4] }, assertions: [{ kind: "cellVerticalAlign", expected: "center" }, { kind: "align", expected: "center" }] }] },
  Lf = { id: "word-model-paper-12", label: "वर्ड दक्षता — मॉडल पेपर 12", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राज्य सरकार द्वारा नागरिकों के कल्याण हेतु अनेक महत्वाकांक्षी योजनाएँ संचालित की जा रही हैं। केंद्र सरकार एवं राज्य सरकार के संयुक्त प्रयासों से इन योजनाओं का क्रियान्वयन सुनिश्चित किया जाता है। सरकार का उद्देश्य प्रत्येक नागरिक तक बुनियादी सुविधाएँ पहुंचाना है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "डिजिटल इंडिया मिशन के अंतर्गत सरकारी सेवाओं को Online Mode में उपलब्ध कराया जा रहा है। नागरिक अब अपने Certificate, License तथा अन्य Documents को Digital Locker में सुरक्षित रख सकते हैं। इस पहल से Paperwork में उल्लेखनीय कमी आई है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य में निवेश को बढ़ावा देने हेतु सरकार द्वारा एकल खिड़की व्यवस्था लागू की गई है, जिससे उद्यमियों को आवश्यक स्वीकृतियाँ शीघ्रता से प्राप्त हो सकें। इस व्यवस्था से राज्य में औद्योगिक विकास को गति मिली है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "राजकीय सेवा में नियुक्ति के पश्चात प्रत्येक कर्मचारी को अनिवार्य रूप से प्रशिक्षण कार्यक्रम में सम्मिलित होना होता है। यह प्रशिक्षण कर्मचारी को अपने दायित्वों के प्रति सजग एवं दक्ष बनाने के उद्देश्य से आयोजित किया जाता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रमांक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अभ्यर्थी का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पद" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्राप्तांक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गौरव सिंह" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कनिष्ठ सहायक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "402" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पूजा शर्मा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "एल.डी.सी." }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "389" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विनोद कुमार" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कनिष्ठ सहायक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "415" }] }] }] }] }] }, startSettings: { page: { size: "legal", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !0, position: "footer", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ को Center Align करें और फ़ॉन्ट स्टाइल Italic दें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Ctrl+E लागू करें → Ctrl+I लागू करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q2", no: 2, marks: 3, text: { hi: 'प्रथम पैराग्राफ का Left Indent 0.8" और Right Indent 0.8" सेट करें।' }, hint: { hi: 'पैराग्राफ 1 चुनें → Layout Tab → Indent Left: 0.8", Indent Right: 0.8" सेट करें।' }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "indentLeft", expectedIn: .8 }, { kind: "indentRight", expectedIn: .8 }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में जहाँ भी "सरकार" शब्द आया है, उसे Superscript और Purple Font Color लागू करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'सरकार' → More → Format → Font Color: Purple → Replace All करें → पश्चात प्रत्येक 'सरकार' शब्द चुनकर Ctrl+Shift+= (Superscript) लागू करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "सरकार" }, assertions: [{ kind: "mark", mark: "superscript" }, { kind: "fontColor", family: "purple" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ की Before Spacing 18pt करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Layout Tab → Spacing Before: 18pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceBefore", expectedPt: 18 }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Top & Bottom Border (Line Width: 1.5pt) लगाएं।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading → केवल Top व Bottom बॉर्डर चुनें → Width: 1.5pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom"], widthPt: 1.5 }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ में Character Spacing Expanded by 1.2pt लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Advanced → Spacing: Expanded, By: 1.2pt सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "characterSpacing", expandedByPt: 1.2 }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Drop Cap (In Margin) प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap → Drop Cap Options → Position: In Margin चुनें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "inMargin" }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'पेज का साइज Legal से बदलकर A4 सेट करें और Gutter Margin 0.5" (Left) लागू करें।' }, hint: { hi: 'Layout Tab → Size → A4 चुनें → Margins → Custom Margins → Gutter: 0.5", Position: Left सेट करें।' }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "a4" }, { kind: "gutterMargin", expectedIn: .5 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में "दक्षता परीक्षा - सेट 12" दर्ज कर Right Align करें।' }, hint: { hi: "Insert Tab → Header → Blank चुनें → 'दक्षता परीक्षा - सेट 12' टाइप करें → Ctrl+R लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", nonEmpty: !0, align: "right" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर से पेज नंबर हटाएँ (Remove Page Number)।" }, hint: { hi: "फुटर में मौजूद Page Number फील्ड चुनें → Delete दबाएँ (अथवा Insert Tab → Page Number → Remove Page Numbers चुनें)।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "pageNumber" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ को Bright Green Highlight Color दें।" }, hint: { hi: "पैराग्राफ 4 का टेक्स्ट चुनें → Text Highlight Color → Bright Green चुनें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "highlight" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के चतुर्थ कॉलम के टेक्स्ट को Bold और Right Align करें।" }, hint: { hi: "टेबल के चौथे कॉलम की सभी सेल्स चुनें → Ctrl+B लागू करें → Table Layout Tab → Right Align चुनें।" }, selector: { type: "tableColumn", column: 4 }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की तीसरी रो की हाइट Exact 0.5" सेट करें।' }, hint: { hi: 'टेबल की तीसरी रो चुनें → Table Layout Tab → Height: 0.5" सेट करें।' }, selector: { type: "tableRow", row: 3 }, assertions: [{ kind: "rowHeight", expectedIn: .5 }] }, { id: "q15", no: 15, marks: 4, text: { hi: 'टेबल के प्रथम कॉलम में जहाँ भी "क्रमांक" या "सं." लिखा है, उसे Dark Blue Font Color दें।' }, hint: { hi: "टेबल के प्रथम कॉलम में 'क्रमांक' शब्द चुनें → Font Color: Dark Blue लागू करें।" }, selector: { type: "tableCellsWithText", text: "क्रमांक", column: 1 }, assertions: [{ kind: "fontColor", coverage: "any", family: "blue", tone: "dark" }] }] },
  Ff = { id: "word-model-paper-13", label: "वर्ड दक्षता — मॉडल पेपर 13", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "प्रत्येक सरकारी कार्यालय में एक जिम्मेदार अधिकारी को कार्यालय प्रमुख के रूप में नियुक्त किया जाता है। अधिकारी का यह दायित्व होता है कि वह अपने अधीनस्थ कर्मचारियों के कार्यों का उचित पर्यवेक्षण करे। किसी भी अधिकारी द्वारा शक्तियों का दुरुपयोग किए जाने पर उसके विरुद्ध कठोर कार्यवाही की जाती है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य सरकार द्वारा सुशासन को बढ़ावा देने हेतु विभिन्न Governance Reforms लागू किए जा रहे हैं। प्रत्येक विभाग को अपने Performance Indicators के आधार पर वार्षिक Review प्रस्तुत करना अनिवार्य है। इससे प्रशासनिक जवाबदेही में उल्लेखनीय सुधार देखा गया है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य में सड़क सुरक्षा को बढ़ावा देने हेतु परिवहन विभाग द्वारा समय-समय पर जागरूकता अभियान चलाए जाते हैं। इन अभियानों के माध्यम से नागरिकों को यातायात नियमों के पालन हेतु प्रेरित किया जाता है। नियमों का उल्लंघन करने वालों के विरुद्ध चालान की कार्यवाही भी की जाती है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल अंक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गणित" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ फ़ॉन्ट साइज 18pt करें तथा फ़ॉन्ट स्टाइल Bold लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Size: 18 सेट करें → Ctrl+B लागू करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ का Line Spacing 1.5 Lines और Before Spacing 12pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing: 1.5 चुनें → Layout Tab → Spacing Before: 12pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में जहाँ भी "अधिकारी" शब्द आया है, उसे Red Font Color और Double Underline दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'अधिकारी' → More → Format → Font Color: Red, Underline: Double → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "अधिकारी" }, assertions: [{ kind: "mark", mark: "underline" }, { kind: "underlineStyle", expected: "double" }, { kind: "fontColor", family: "red" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ का Left Indent 1.25" और Right Indent 1.25" सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Layout Tab → Indent Left: 1.25", Indent Right: 1.25" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: 1.25 }, { kind: "indentRight", expectedIn: 1.25 }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Shading Color - Light Yellow लागू करें।" }, hint: { hi: "पैराग्राफ चुनें → Shading ड्रॉपडाउन → पीले (Yellow/Gold) कॉलम का सबसे हल्का रंग (Lighter 80%) चुनें। (Word 2013 और नए में यह Accent 4 है।)" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphShading", family: "yellow", tone: "light" }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ के सभी अंग्रेजी शब्दों पर All Caps प्रभाव दें।" }, hint: { hi: "पैराग्राफ 2 में प्रत्येक अंग्रेजी शब्द (Governance, Reforms आदि) चुनकर Font Dialog → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p2", only: "latin" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Drop Cap (Dropped) प्रभाव लागू करें (Lines to drop: 3)।" }, hint: { hi: "पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap Options → Lines to Drop: 3 सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "dropped", lines: 3 }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ के टेक्स्ट पर Strikethrough प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Home Tab → Strikethrough बटन लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'पूरे डॉक्यूमेंट का मार्जिन Custom (Top: 1.0", Bottom: 1.0", Left: 1.5", Right: 1.5") सेट करें।' }, hint: { hi: 'Layout Tab → Margins → Custom Margins → Top: 1.0", Bottom: 1.0", Left: 1.5", Right: 1.5" सेट करें।' }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1 }, { kind: "margin", side: "bottom", expectedIn: 1 }, { kind: "margin", side: "left", expectedIn: 1.5 }, { kind: "margin", side: "right", expectedIn: 1.5 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में "राजस्थान प्रशासनिक सेवा" लिखकर उसे Right Align करें।' }, hint: { hi: "Insert Tab → Header → Blank चुनें → 'राजस्थान प्रशासनिक सेवा' टाइप करें → Ctrl+R लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "राजस्थान प्रशासनिक सेवा", align: "right" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर में Page Number (Page X of Y - Center) इंसर्ट करें।" }, hint: { hi: "Insert Tab → Page Number → Bottom of Page → Page X of Y विकल्प चुनें → Center Align सेट करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", align: "center", withTotal: !0 }] }, { id: "q12", no: 12, marks: 4, text: { hi: 'वॉटरमार्क में टेक्स्ट "DRAFT ONLY" सेट करें (Color: Dark Blue, Layout: Diagonal)।' }, hint: { hi: "Design Tab → Watermark → Custom Watermark → Text: 'DRAFT ONLY', Color: Dark Blue, Layout: Diagonal सेट कर Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "DRAFT ONLY", family: "blue", tone: "dark" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के प्रथम कॉलम के सभी टेक्स्ट को Bold करें और Center Align करें।" }, hint: { hi: "टेबल के प्रथम कॉलम की सभी सेल्स चुनें → Ctrl+B लागू करें → Align Center चुनें।" }, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "align", expected: "center" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की द्वितीय पंक्ति (Row 2) की हाइट 0.45" सेट करें।' }, hint: { hi: 'टेबल की दूसरी रो चुनें → Table Layout Tab → Height: 0.45" सेट करें।' }, selector: { type: "tableRow", row: 2 }, assertions: [{ kind: "rowHeight", expectedIn: .45 }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल के तृतीय कॉलम का बैकग्राउंड कलर Light Blue सेट करें।" }, hint: { hi: "टेबल के तीसरे कॉलम की सभी सेल्स चुनें → Table Design Tab → Shading → Light Blue चुनें।" }, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "paragraphShading", family: "blue", tone: "light" }] }] },
  Pf = { id: "word-model-paper-14", label: "वर्ड दक्षता — मॉडल पेपर 14", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "चयन प्रक्रिया पूर्ण होने के पश्चात सफल अभ्यर्थियों को नियुक्ति पत्र जारी किया जाता है। नियुक्ति पत्र प्राप्त होने के एक माह के भीतर संबंधित अभ्यर्थी को कार्यभार ग्रहण करना अनिवार्य होता है। नियत समय पर कार्यभार ग्रहण न करने की स्थिति में नियुक्ति स्वतः निरस्त मानी जाती है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राजकीय सेवा में कार्यरत प्रत्येक कर्मचारी को वार्षिक स्वास्थ्य परीक्षण करवाना अनिवार्य है। यह व्यवस्था कर्मचारियों के स्वास्थ्य की नियमित निगरानी सुनिश्चित करने हेतु लागू की गई है। स्वास्थ्य परीक्षण की रिपोर्ट संबंधित विभाग में जमा करानी होती है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य के सुदूरवर्ती क्षेत्रों में सरकारी सेवाओं की पहुंच सुनिश्चित करने हेतु मोबाइल गवर्नेंस वैन जैसी नवाचारी पहलें प्रारंभ की गई हैं। इन वैनों के माध्यम से ग्रामीण नागरिकों को उनके द्वार पर ही विभिन्न सेवाएँ उपलब्ध कराई जाती हैं।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "बोर्ड द्वारा प्रत्येक भर्ती प्रक्रिया के पश्चात एक फीडबैक सर्वेक्षण आयोजित किया जाता है, जिसमें अभ्यर्थियों से परीक्षा प्रक्रिया के संबंध में सुझाव आमंत्रित किए जाते हैं। प्राप्त सुझावों के आधार पर भविष्य की परीक्षाओं में आवश्यक सुधार किए जाते हैं।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "जिला" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल पद" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "चयनित" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अजमेर" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "55" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "48" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "भरतपुर" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "40" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "35" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "बीकानेर" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "60" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "52" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !0, content: "मॉडल टेस्ट पेपर - 14", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: 'प्रथम पैराग्राफ का First Line Indent 0.75" सेट करें।' }, hint: { hi: 'पैराग्राफ 1 चुनें → Paragraph Dialog → Special: First Line, By: 0.75" सेट करें।' }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: .75 } }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ में Character Spacing Expanded by 2.0pt लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog → Advanced → Spacing: Expanded, By: 2.0pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterSpacing", expandedByPt: 2 }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में जहाँ भी "नियुक्ति" शब्द आया है, उसे Turquoise Highlight Color दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'नियुक्ति' → More → Format → Highlight → Replace All करें (Turquoise रंग चुनें)।" }, selector: { type: "textOccurrences", pid: "p1", text: "नियुक्ति" }, assertions: [{ kind: "mark", mark: "highlight" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ को Justify अलाइन करें तथा Line Spacing Exactly 20pt सेट करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Ctrl+J लागू करें → Line Spacing: Exactly, At: 20pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "exactly", at: 20 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Box Border (Line Width: 1.5pt, Color: Green) लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading → Setting: Box, Width: 1.5pt, Color: Green सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom", "left", "right"], widthPt: 1.5 }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Superscript प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 का टेक्स्ट चुनें → Ctrl+Shift+= लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "superscript" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ की After Spacing 18pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing After: 18pt सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "spaceAfter", expectedPt: 18 }] }, { id: "q9", no: 9, marks: 4, text: { hi: "डॉक्यूमेंट का ओरिएंटेशन Landscape करें और पेज बॉर्डर 3D / Shadow Border लागू करें।" }, hint: { hi: "Layout Tab → Orientation → Landscape चुनें → Design Tab → Page Borders → Setting: Shadow चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }, { kind: "pageBorder", style: "solid" }] }, { id: "q10", no: 10, marks: 3, text: { hi: "फुटर में Current Date इंसर्ट करें और उसे Left Align करें।" }, hint: { hi: "Insert Tab → Footer → Blank चुनें → Date & Time इंसर्ट करें → Ctrl+L लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", nonEmpty: !0, align: "left" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "हेडर से सभी सामग्री हटाएँ (Remove Header)।" }, hint: { hi: "हेडर में मौजूद सामग्री चुनें → Delete दबाएँ (अथवा Insert Tab → Header → Remove Header चुनें)।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "header" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ को Gray 15% Shading दें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Shading ड्रॉपडाउन → Gray 15% चुनें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "paragraphShading", expected: "#D9D9D9" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के चतुर्थ कॉलम के टेक्स्ट को Italic करें और Align Top Right (Table Layout से) सेट करें।" }, hint: { hi: "टेबल के चौथे कॉलम की सभी सेल्स चुनें → Ctrl+I लागू करें → Table Layout Tab → Align Top Right चुनें।" }, selector: { type: "tableColumn", column: 4 }, assertions: [{ kind: "cellVerticalAlign", expected: "top" }, { kind: "align", expected: "right" }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की प्रथम पंक्ति (Header Row) का बैकग्राउंड Dark Red और फ़ॉन्ट कलर White करें।" }, hint: { hi: "टेबल की पहली रो चुनें → Shading: Dark Red चुनें → Font Color: White लागू करें।" }, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "paragraphShading", family: "red", tone: "dark" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल की अंतिम पंक्ति में जहाँ भी संख्याएँ/आंकड़े हैं, उन्हें Bold करें।" }, hint: { hi: "टेबल की अंतिम पंक्ति में मौजूद संख्याओं को चुनें → Ctrl+B लागू करें।" }, selector: { type: "tableRow", row: "last", only: "digits" }, assertions: [{ kind: "mark", mark: "bold" }] }] },
  Bf = { id: "word-model-paper-15", label: "वर्ड दक्षता — मॉडल पेपर 15", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "ऑनलाइन आवेदन प्रक्रिया के दौरान प्रत्येक आवेदक को अपनी व्यक्तिगत जानकारी सावधानीपूर्वक भरनी चाहिए। आवेदक द्वारा प्रस्तुत जानकारी में किसी भी प्रकार की त्रुटि पाए जाने पर आवेदन निरस्त किया जा सकता है। सभी आवेदकों को अंतिम तिथि से पूर्व अपना आवेदन शुल्क जमा कराना अनिवार्य है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "अभ्यर्थियों की सुविधा हेतु बोर्ड द्वारा एक Mobile Application भी विकसित किया गया है, जिसके माध्यम से वे अपने Exam Schedule एवं Result की जानकारी प्राप्त कर सकते हैं। इसके अतिरिक्त Live Chat Support की सुविधा भी उपलब्ध कराई गई है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "परीक्षा केंद्रों के आवंटन की प्रक्रिया पूर्णतः कंप्यूटरीकृत एवं यादृच्छिक (Random) आधार पर की जाती है, ताकि किसी भी प्रकार के पक्षपात की संभावना न रहे। अभ्यर्थी अपने प्रवेश पत्र में उल्लिखित परीक्षा केंद्र पर ही उपस्थित हो सकते हैं।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "चयन प्रक्रिया की समाप्ति के पश्चात बोर्ड द्वारा एक विस्तृत परिणाम विश्लेषण रिपोर्ट तैयार की जाती है, जिसमें जिलावार एवं श्रेणीवार आंकड़ों का समावेश होता है। यह रिपोर्ट भविष्य की नीति निर्माण प्रक्रिया में सहायक सिद्ध होती है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्राप्तांक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "स्थिति" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "88" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "उत्तीर्ण" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गणित" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "45" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "उत्तीर्ण" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "30" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अनुत्तीर्ण" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "4" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अंग्रेजी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "76" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "उत्तीर्ण" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !0, text: "OFFICIAL" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ पर Small Caps प्रभाव लागू करें और फ़ॉन्ट साइज 14.5pt करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog → Effects → Small Caps चेक करें → Font Size: 14.5 सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing Multiple 1.25 करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing Options → Multiple, At: 1.25 सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "multiple", at: 1.25 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "आवेदक" शब्द को खोजकर Purple Font Color और Single Underline लागू करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'आवेदक' → More → Format → Font Color: Purple, Underline: Single → Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "आवेदक" }, assertions: [{ kind: "mark", mark: "underline" }, { kind: "fontColor", family: "purple" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ में Hanging Indent 1.0" सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Paragraph Dialog → Special: Hanging, By: 1.0" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentSpecial", expected: { type: "hanging", by: 1 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ की Before Spacing 10pt तथा After Spacing 20pt करें।" }, hint: { hi: "पैराग्राफ चुनें → Layout Tab → Spacing Before: 10pt, After: 20pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceBefore", expectedPt: 10 }, { kind: "spaceAfter", expectedPt: 20 }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ में मौजूद सभी अंग्रेजी शब्दों को Italic करें।" }, hint: { hi: "पैराग्राफ 2 में प्रत्येक अंग्रेजी शब्द (Mobile, Application, Exam आदि) चुनकर Ctrl+I लागू करें।" }, selector: { type: "paragraph", pid: "p2", only: "latin" }, assertions: [{ kind: "mark", mark: "italic" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ का अलाइनमेंट Center करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Ctrl+E लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Double Strikethrough प्रभाव दें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Effects → Double Strikethrough चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पूरे डॉक्यूमेंट का मार्जिन Moderate करें तथा ओरिएंटेशन Portrait सेट करें।" }, hint: { hi: "Layout Tab → Margins → Moderate चुनें → Orientation → Portrait चुनें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "portrait" }, { kind: "margin", side: "top", expectedIn: 1 }, { kind: "margin", side: "bottom", expectedIn: 1 }, { kind: "margin", side: "left", expectedIn: .75 }, { kind: "margin", side: "right", expectedIn: .75 }] }, { id: "q10", no: 10, marks: 3, text: { hi: "वॉटरमार्क का कलर Gray करें और लेआउट Horizontal सेट करें।" }, hint: { hi: "Design Tab → Watermark → Custom Watermark → मौजूदा वॉटरमार्क में Color: Gray चुनें → Layout: Horizontal चुनें → Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", family: "gray" }] }, { id: "q11", no: 11, marks: 3, text: { hi: 'फुटर में "पृष्ठ संख्या" लिखकर Right Align करें।' }, hint: { hi: "Insert Tab → Footer → Blank चुनें → 'पृष्ठ संख्या' टाइप करें → Ctrl+R लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", text: "पृष्ठ संख्या", align: "right" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के दूसरे कॉलम के सभी सेल्स का फ़ॉन्ट साइज 13pt करें।" }, hint: { hi: "टेबल के दूसरे कॉलम की सभी सेल्स चुनें → Font Size: 13 सेट करें।" }, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "fontSize", expectedPt: 13 }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की तीसरी और चौथी रो का बैकग्राउंड कलर Light Green करें।" }, hint: { hi: "टेबल की तीसरी और चौथी रो चुनें → Table Design Tab → Shading → Light Green चुनें।" }, selector: { type: "tableRows", rows: [3, 4] }, assertions: [{ kind: "paragraphShading", family: "green", tone: "light" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल के सभी सेल्स में टेक्स्ट का वर्टिकल अलाइनमेंट Align Center करें।" }, hint: { hi: "पूरी टेबल चुनें → Table Layout Tab → Alignment Group → Align Center चुनें।" }, selector: { type: "tableRows", rows: [1, 2, 3, 4, 5] }, assertions: [{ kind: "cellVerticalAlign", expected: "center" }, { kind: "align", expected: "center" }] }] },
  Mf = { id: "word-model-paper-16", label: "वर्ड दक्षता — मॉडल पेपर 16", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "शासन द्वारा जारी प्रत्येक आदेश एवं निर्देश का क्रियान्वयन संबंधित विभाग द्वारा समयबद्ध रूप से सुनिश्चित किया जाना चाहिए। किसी भी निर्देश की अवहेलना करने पर संबंधित अधिकारी के विरुद्ध अनुशासनात्मक कार्यवाही की जा सकती है। सभी आदेशों एवं निर्देशों का अभिलेखीकरण भी अनिवार्य रूप से किया जाता है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य में शिक्षा के स्तर को सुधारने हेतु सरकार द्वारा Smart Classroom तथा Digital Learning जैसी पहलें प्रारंभ की गई हैं। विद्यार्थियों को अब E-Content एवं Online Study Material आसानी से उपलब्ध हो रहा है। इस दिशा में Teacher Training कार्यक्रम भी नियमित रूप से आयोजित किए जा रहे हैं।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य सरकार द्वारा किसानों के हित में समय-समय पर विभिन्न योजनाएँ लागू की जाती हैं, जिनका उद्देश्य कृषि उत्पादन को बढ़ावा देना तथा किसानों की आय में वृद्धि करना है। इन योजनाओं का लाभ पात्र किसानों तक पहुंचाने हेतु ग्राम स्तर पर शिविरों का आयोजन भी किया जाता है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "राज्य में स्वास्थ्य सेवाओं को सुदृढ़ बनाने हेतु सरकार द्वारा नए चिकित्सा महाविद्यालयों एवं अस्पतालों की स्थापना की जा रही है। दूरस्थ क्षेत्रों में भी गुणवत्तापूर्ण स्वास्थ्य सेवाएँ उपलब्ध कराना सरकार की प्राथमिकता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल अंक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्रतिशत" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "90%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गणित" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "85%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "92%" }] }] }] }] }] }, startSettings: { page: { size: "legal", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !0, content: "प्रारूप प्रति", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में Character Spacing Condensed by 1.0pt लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog (Ctrl+D) → Advanced → Spacing: Condensed, By: 1.0pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterSpacing", expandedByPt: -1 }] }, { id: "q2", no: 2, marks: 3, text: { hi: 'प्रथम पैराग्राफ का Right Indent 1.5" सेट करें।' }, hint: { hi: 'पैराग्राफ 1 चुनें → Layout Tab → Indent Right: 1.5" सेट करें।' }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "indentRight", expectedIn: 1.5 }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "आदेश" या "निर्देश" शब्द को Subscript और Dark Red Font Color दें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'आदेश' → More → Format → Font Color: Dark Red → Replace All करें → इसी प्रकार 'निर्देश' हेतु भी दोहराएँ → तत्पश्चात दोनों शब्दों को चुनकर Ctrl+= (Subscript) लागू करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "आदेश" }, assertions: [{ kind: "mark", mark: "subscript" }, { kind: "fontColor", family: "red", tone: "dark" }] }, { id: "q4", no: 4, marks: 3, text: { hi: "द्वितीय पैराग्राफ की Line Spacing At least 22pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing Options → At Least, At: 22pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "atLeast", at: 22 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Top & Bottom Border (Line Width: 2.25pt) लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading → केवल Top व Bottom बॉर्डर चुनें → Width: 2.25pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom"], widthPt: 2.25 }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ पर Small Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 2 चुनें → Font Dialog (Ctrl+D) → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "mark", mark: "smallCaps" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Drop Cap (In Margin) प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap → Drop Cap Options → Position: In Margin चुनें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "inMargin" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ का अलाइनमेंट Justify करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Ctrl+J लागू करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "align", expected: "justify" }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'पेज का आकार Legal से A4 में बदलें और Gutter Margin 0.6" (Left) लागू करें।' }, hint: { hi: 'Layout Tab → Size → A4 चुनें → Margins → Custom Margins → Gutter: 0.6", Position: Left सेट करें।' }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "a4" }, { kind: "gutterMargin", expectedIn: .6 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में "मॉडल टेस्ट पेपर - 16" दर्ज कर Center Align करें।' }, hint: { hi: "Insert Tab → Header → Blank चुनें → 'मॉडल टेस्ट पेपर - 16' टाइप करें → Ctrl+E लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerContent", nonEmpty: !0, align: "center" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर हटाएँ (Remove Footer)।" }, hint: { hi: "फुटर में मौजूदा सामग्री चुनें → Delete दबाएँ (अथवा Insert Tab → Footer → Remove Footer चुनें)।" }, selector: { type: "document" }, assertions: [{ kind: "absent", element: "footer" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ को Bright Green Highlight Color दें।" }, hint: { hi: "पैराग्राफ 4 का टेक्स्ट चुनें → Text Highlight Color → Bright Green चुनें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "mark", mark: "highlight" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के तीसरे कॉलम के टेक्स्ट को Bold और Align Center करें।" }, hint: { hi: "टेबल के तीसरे कॉलम की सभी सेल्स चुनें → Ctrl+B लागू करें → Align Center चुनें।" }, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "align", expected: "center" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की दूसरी रो की हाइट Exact 0.5" सेट करें।' }, hint: { hi: 'टेबल की दूसरी रो चुनें → Table Layout Tab → Height: 0.5" सेट करें।' }, selector: { type: "tableRow", row: 2 }, assertions: [{ kind: "rowHeight", expectedIn: .5 }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल के प्रथम कॉलम में जितने भी शब्द हैं, उनका फ़ॉन्ट कलर Blue करें।" }, hint: { hi: "टेबल के प्रथम कॉलम की सभी सेल्स चुनें → Font Color: Blue लागू करें।" }, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "fontColor", coverage: "any", family: "blue" }] }] },
  Of = { id: "word-model-paper-17", label: "वर्ड दक्षता — मॉडल पेपर 17", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राज्य में सूचना का अधिकार अधिनियम प्रभावी रूप से लागू है, जिसके अंतर्गत नागरिक Right to Information Portal के माध्यम से Online Application प्रस्तुत कर सकते हैं। इस अधिनियम का उद्देश्य Government Transparency को बढ़ावा देना तथा Public Accountability सुनिश्चित करना है। किसी भी अधिनियम के प्रावधानों की अवहेलना गंभीर मानी जाती है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य में भूमि अभिलेखों के डिजिटलीकरण की दिशा में उल्लेखनीय कार्य किया गया है। भू-अभिलेख पोर्टल के माध्यम से अब कोई भी नागरिक अपनी भूमि से जुड़े दस्तावेज़ ऑनलाइन प्राप्त कर सकता है। इस व्यवस्था से भूमि संबंधी विवादों में उल्लेखनीय कमी आई है तथा प्रशासनिक प्रक्रिया अधिक पारदर्शी एवं सुगम हुई है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य में जल संरक्षण को बढ़ावा देने हेतु सरकार द्वारा वृहद स्तर पर वर्षा जल संचयन परियोजनाएँ क्रियान्वित की जा रही हैं। इन परियोजनाओं के अंतर्गत तालाबों एवं बावड़ियों के जीर्णोद्धार का कार्य प्राथमिकता के आधार पर किया जा रहा है। ग्रामीण क्षेत्रों में जल स्तर में सुधार हेतु समुदाय आधारित प्रबंधन को भी प्रोत्साहित किया जा रहा है, जिससे दीर्घकालिक जल सुरक्षा सुनिश्चित हो सके।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अवधि" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल अंक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2 घंटे" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सामान्य ज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2 घंटे" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "रीजनिंग" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1.5 घंटे" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "75" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में Complex Script/Hindi Fonts की साइज़ 15.5pt करें, फ़ॉन्ट का नाम Mangal (या Kruti Dev) सेट करें तथा केवल अंग्रेजी शब्दों पर Strikethrough प्रभाव दें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Name: Mangal, Size: 15.5 सेट करें → प्रत्येक अंग्रेजी शब्द (Right, Information आदि) चुनकर Home Tab → Strikethrough बटन लागू करें।" }, selector: { type: "paragraph", pid: "p1", only: "latin" }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing Exactly 19.5pt करें और Space Before 8pt तथा Space After 14pt लागू करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing: Exactly, At: 19.5pt सेट करें → Layout Tab → Spacing Before: 8pt, After: 14pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "exactly", at: 19.5 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में जहाँ भी "अधिनियम" शब्द आया है, उसे Find & Replace के माध्यम से Bold, Italic, Red Font Color तथा Yellow Highlight एक साथ लागू करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'अधिनियम' → More → Format → Bold, Italic, Font Color: Red, Highlight: Yellow एक साथ सेट कर Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "अधिनियम" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "italic" }, { kind: "mark", mark: "highlight" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ में Left Indent 1.15", Right Indent 0.85" तथा First Line Indent 0.6" एक साथ सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Paragraph Dialog → Left: 1.15", Right: 0.85", Special: First Line By: 0.6" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: 1.15 }, { kind: "indentRight", expectedIn: .85 }, { kind: "indentSpecial", expected: { type: "firstLine", by: .6 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर Custom Paragraph Border लागू करें: केवल Left and Bottom Border दें (Line Width: 2.25pt, Color: Dark Red)।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading → Custom Setting → केवल Left व Bottom साइड पर बॉर्डर लागू करें → Width: 2.25pt, Color: Dark Red सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["bottom", "left"], widthPt: 2.25, family: "red", tone: "dark" }] }, { id: "q6", no: 6, marks: 4, text: { hi: 'द्वितीय पैराग्राफ में एक Tab Stop 3.5" (Center Alignment with Dotted Leader Line) पर सेट करें।' }, hint: { hi: 'पैराग्राफ 2 में कर्सर रखें → Home Tab → Paragraph Dialog Launcher → Tabs बटन → Position: 3.5", Alignment: Center, Leader: 2 (Dotted) सेट करें → Set → OK करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "tabStops", expected: [{ positionIn: 3.5, leader: "dots" }] }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ के टेक्स्ट पर Character Spacing Expanded by 2.2pt करें तथा Kerning for fonts 14pt and above को इनेबल करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Advanced → Spacing: Expanded, By: 2.2pt सेट करें → Kerning for fonts चेकबॉक्स टिक कर Points and above: 14 सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "characterSpacing", expandedByPt: 2.2 }] }, { id: "q8", no: 8, marks: 3, text: { hi: 'तृतीय पैराग्राफ पर Drop Cap (Dropped) लागू करें जिसमें Lines to drop: 4 तथा Distance from text: 0.25" हो।' }, hint: { hi: 'पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap Options → Lines to Drop: 4, Distance from Text: 0.25" सेट करें।' }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "dropped", lines: 4 }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'पूरे डॉक्यूमेंट में Custom Page Margins सेट करें: Top: 1.3", Bottom: 1.1", Left: 1.6", Right: 0.9" एवं Gutter Position: Top (0.4")।' }, hint: { hi: 'Layout Tab → Margins → Custom Margins → Top: 1.3", Bottom: 1.1", Left: 1.6", Right: 0.9" सेट करें → Gutter: 0.4", Gutter Position: Top चुनें।' }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1.3 }, { kind: "margin", side: "bottom", expectedIn: 1.1 }, { kind: "margin", side: "left", expectedIn: 1.6 }, { kind: "margin", side: "right", expectedIn: .9 }, { kind: "gutterMargin", expectedIn: .4 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में Odd & Even Pages Different इनेबल करें; केवल Odd Page Header में "राजस्थान सरकार - गोपनीय" लिखकर Right Align करें।' }, hint: { hi: "Layout Tab → Page Setup Dialog Launcher → Layout Tab → Headers and Footers → Different Odd and Even चेक करें → Odd Page Header में 'राजस्थान सरकार - गोपनीय' टाइप कर Ctrl+R लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerVariant", differentOddEven: !0 }, { kind: "headerContent", variant: "primary", text: "राजस्थान सरकार - गोपनीय", align: "right" }] }, { id: "q11", no: 11, marks: 3, text: { hi: 'फुटर में "Page X of Y" इंसर्ट करें और उसका फ़ॉन्ट Times New Roman, साइज 11pt करके Center Align करें।' }, hint: { hi: "Insert Tab → Page Number → Bottom of Page → Page X of Y चुनें → टेक्स्ट चुनकर Font: Times New Roman, Size: 11pt सेट करें → Ctrl+E लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", align: "center", withTotal: !0 }, { kind: "footerContent", nonEmpty: !0, fontSizePt: 11 }] }, { id: "q12", no: 12, marks: 4, text: { hi: 'वॉटरमार्क में Text: "STRICTLY CONFIDENTIAL", Font: Arial, Layout: Diagonal, और Semi-transparent विकल्प को Uncheck करें।' }, hint: { hi: "Design Tab → Watermark → Custom Watermark → Text: 'STRICTLY CONFIDENTIAL', Font: Arial, Layout: Diagonal सेट करें → Semi-transparent चेकबॉक्स को अनचेक करें → Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "STRICTLY CONFIDENTIAL", font: "Arial", layout: "diagonal" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के द्वितीय और तृतीय कॉलम के सेल्स को सिलेक्ट करके Text Alignment: Align Cell Center Right लागू करें।" }, hint: { hi: "टेबल के दूसरे व तीसरे कॉलम की सेल्स चुनें → Table Layout Tab → Alignment Group → Align Center Right चुनें।" }, selector: { type: "tableColumns", columns: [2, 3] }, assertions: [{ kind: "cellVerticalAlign", expected: "center" }, { kind: "align", expected: "right" }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की पहली दो पंक्तियों (First 2 Rows) का बैकग्राउंड कलर Dark Blue (Accent 1) तथा फ़ॉन्ट कलर White (Bold) करें।" }, hint: { hi: "टेबल की पहली दो पंक्तियाँ चुनें → Table Design Tab → Shading → Dark Blue, Accent 1 चुनें → Font Color: White, Ctrl+B लागू करें।" }, selector: { type: "tableRows", rows: [1, 2] }, assertions: [{ kind: "paragraphShading", family: "blue", tone: "dark" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल की सभी आंतरिक ग्रिडलाइन्स (Inside Gridlines) की मोटाई 0.5pt Dotted Line तथा बाहरी बॉर्डर (Outside Border) को 1.5pt Solid Line में बदलें।" }, hint: { hi: "पूरी टेबल चुनें → Table Design Tab → Borders and Shading → Inside Borders: Dotted, 0.5pt लागू करें → Outside Border: Solid, 1.5pt अलग से लागू करें।" }, selector: { type: "table", pid: "t1" }, assertions: [{ kind: "tableBorder", scope: "inside", widthPt: .5, style: "dotted" }, { kind: "tableBorder", scope: "outside", widthPt: 1.5, style: "solid" }] }] },
  Hf = { id: "word-model-paper-18", label: "वर्ड दक्षता — मॉडल पेपर 18", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "प्रत्येक सरकारी कार्यालय एवं विभाग को अपने कार्यों का संचालन निर्धारित नियमों के अनुसार करना अनिवार्य है। किसी भी विभाग द्वारा नियमों का उल्लंघन किए जाने पर संबंधित कार्यालय प्रमुख उत्तरदायी माना जाता है। प्रत्येक विभाग को अपने कार्यालय की वार्षिक रिपोर्ट सरकार को प्रस्तुत करनी होती है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "सुशासन सूचकांक (Governance Index) के अंतर्गत प्रत्येक विभाग का Performance Evaluation किया जाता है। इसमें Service Delivery, Grievance Redressal तथा Digital Adoption जैसे मापदंडों को सम्मिलित किया गया है। इस मूल्यांकन के आधार पर विभागों की रैंकिंग भी जारी की जाती है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य में पर्यटन को बढ़ावा देने हेतु सरकार द्वारा अनेक ऐतिहासिक एवं धार्मिक स्थलों का सौंदर्यीकरण किया जा रहा है। पर्यटकों की सुविधा हेतु बुनियादी ढांचे में भी निरंतर सुधार किया जा रहा है। इससे राज्य की अर्थव्यवस्था को भी महत्वपूर्ण योगदान प्राप्त हो रहा है।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "राज्य में सांस्कृतिक विरासत के संरक्षण हेतु पुरातत्व विभाग द्वारा निरंतर प्रयास किए जा रहे हैं। प्राचीन स्मारकों एवं धरोहरों के जीर्णोद्धार कार्य को प्राथमिकता दी जा रही है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्राप्तांक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्रतिशत" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "88" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "88%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गणित" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "45" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "45%" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "76" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "76%" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ में सभी अक्षरों पर Small Caps प्रभाव लागू करें तथा फ़ॉन्ट का Scale 110% (Font Dialog Window -> Advanced Tab से) सेट करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog → Effects → Small Caps चेक करें → Advanced Tab → Scale: 110% सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterScale", expectedPercent: 110 }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing Multiple 1.35 सेट करें तथा अलाइनमेंट Justify करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing Options → Multiple, At: 1.35 सेट करें → Ctrl+J लागू करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "multiple", at: 1.35 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में "विभाग" या "कार्यालय" शब्दों को खोजकर उनके फ़ॉन्ट का कलर Dark Green, स्टाइल Bold और Double Underline (Underline Color: Red) करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'विभाग' → More → Format → Font Color: Dark Green, Bold, Underline: Double, Underline Color: Red सेट कर Replace All करें → इसी प्रकार 'कार्यालय' हेतु भी दोहराएँ।" }, selector: { type: "textOccurrences", pid: "p1", text: "विभाग" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "underline" }, { kind: "underlineStyle", expected: "double" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ में Hanging Indent 1.35" लागू करें और Right Indent 1.1" करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Paragraph Dialog → Special: Hanging, By: 1.35", Right: 1.1" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentRight", expectedIn: 1.1 }, { kind: "indentSpecial", expected: { type: "hanging", by: 1.35 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ को 10% Gray Shading दें तथा Space Before 16pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Shading ड्रॉपडाउन → Gray 10% चुनें → Layout Tab → Spacing Before: 16pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceBefore", expectedPt: 16 }, { kind: "paragraphShading", family: "gray", tone: "light" }] }, { id: "q6", no: 6, marks: 4, text: { hi: "द्वितीय पैराग्राफ में मौजूद सभी अंग्रेजी शब्दों (English Words) को UPPERCASE में बदलें और Subscript प्रभाव दें।" }, hint: { hi: "पैराग्राफ 2 में प्रत्येक अंग्रेजी शब्द चुनकर Change Case → UPPERCASE लागू करें → तत्पश्चात Ctrl+= (Subscript) भी लागू करें।" }, selector: { type: "paragraph", pid: "p2", only: "latin" }, assertions: [{ kind: "textCase", expected: "upper" }, { kind: "mark", mark: "subscript" }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ के टेक्स्ट पर Condensed Character Spacing by 1.3pt लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Advanced → Spacing: Condensed, By: 1.3pt सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "characterSpacing", expandedByPt: -1.3 }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ पर Outline / Shadow (या Double Strikethrough) फ़ॉन्ट इफेक्ट लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog → Effects → Outline अथवा Shadow चेक करें (वैकल्पिक रूप से Double Strikethrough भी लागू किया जा सकता है)।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "markAnyOf", marks: ["outline", "shadow", "doubleStrike"] }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पेज का आकार A4 सेट करें, Page Orientation: Landscape करें और पेज के चारों तरफ 3pt Width वाली Custom Art/Box Page Border लागू करें।" }, hint: { hi: "Layout Tab → Size: A4, Orientation: Landscape चुनें → Design Tab → Page Borders → Art ड्रॉपडाउन से डिज़ाइन (या Box Setting), Width: 3pt सेट करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "a4" }, { kind: "orientation", expected: "landscape" }, { kind: "pageBorder" }] }, { id: "q10", no: 10, marks: 3, text: { hi: "हेडर से Different First Page इनेबल करें और प्रथम पेज के हेडर को खाली (Blank) छोड़ें।" }, hint: { hi: "Insert Tab → Header → Options → Different First Page चेक करें → प्रथम पेज के हेडर को खाली छोड़ दें।" }, selector: { type: "document" }, assertions: [{ kind: "headerVariant", differentFirstPage: !0, firstPageBlank: !0 }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर में Current Date & File Path (या Document Title) इंसर्ट कर Left Align करें।" }, hint: { hi: "Insert Tab → Footer → Blank चुनें → Date & Time इंसर्ट करें → Insert Tab → Quick Parts → Field → FileName चुनकर इंसर्ट करें → Ctrl+L लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", nonEmpty: !0, align: "left" }] }, { id: "q12", no: 12, marks: 4, text: { hi: 'चतुर्थ पैराग्राफ को सिलेक्ट करके उसे 2 Columns (Column Spacing: 0.3") में विभाजित करें।' }, hint: { hi: 'पैराग्राफ 4 चुनें → Layout Tab → Columns → More Columns → Number of Columns: 2, Spacing: 0.3" सेट करें → Apply to: Selected text चुनें।' }, selector: { type: "document" }, assertions: [{ kind: "columns", expectedCount: 2 }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के चौथे कॉलम (Column 4) के सभी आंकड़ों/टेक्स्ट का Font Size 13.5pt करें और स्टाइल Italic दें।" }, hint: { hi: "टेबल के चौथे कॉलम की सभी सेल्स चुनें → Font Size: 13.5 सेट करें → Ctrl+I लागू करें।" }, selector: { type: "tableColumn", column: 4 }, assertions: [{ kind: "fontSize", expectedPt: 13.5 }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की अंतिम पंक्ति (Last Row) की Row Height Exactly 0.55" सेट करें और उसके टेक्स्ट को Align Center करें।' }, hint: { hi: 'अंतिम पंक्ति सिलेक्ट करें → Table Tools → Layout → Cell Size में Height: 0.55" (Exactly) सेट करें → Alignment → Align Center चुनें।' }, selector: { type: "tableRow", row: "last" }, assertions: [{ kind: "rowHeight", expectedIn: .55 }, { kind: "align", expected: "center" }] }, { id: "q15", no: 15, marks: 4, text: { hi: 'टेबल में जहाँ भी अंक 50 से अधिक या "%" का चिन्ह आया है, उस विशिष्ट सेल का बैकग्राउंड Bright Yellow करें और टेक्स्ट को Bold करें।' }, hint: { hi: "टेबल में जिन सेल्स में 50 से अधिक अंक या '%' है, उन्हें चुनकर Shading: Bright Yellow लागू करें → Ctrl+B लागू करें।" }, selector: { type: "tableCellsWithText", text: "%" }, assertions: [{ kind: "paragraphShading", acceptHighlight: !0, family: "yellow" }] }] },
  Uf = { id: "word-model-paper-19", label: "वर्ड दक्षता — मॉडल पेपर 19", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राज्य में सुशासन एवं प्रभावी प्रशासन सुनिश्चित करने हेतु सरकार द्वारा निरंतर प्रयास किए जा रहे हैं। जिला प्रशासन को स्थानीय समस्याओं के त्वरित निवारण हेतु अधिक अधिकार प्रदान किए गए हैं। प्रशासन में पारदर्शिता लाने हेतु डिजिटल तकनीक का व्यापक उपयोग किया जा रहा है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य में रोजगार सृजन हेतु सरकार द्वारा अनेक औद्योगिक नीतियाँ लागू की गई हैं। नए उद्योगों की स्थापना हेतु निवेशकों को विभिन्न प्रकार की छूट एवं सुविधाएँ प्रदान की जा रही हैं। इससे राज्य में प्रत्यक्ष एवं अप्रत्यक्ष रोजगार के अवसरों में उल्लेखनीय वृद्धि हुई है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य में कौशल विकास को बढ़ावा देने हेतु Skill Development Centers स्थापित किए गए हैं, जहाँ युवाओं को Technical Training एवं Industry Exposure प्रदान किया जाता है। इन केंद्रों के माध्यम से Placement Assistance की सुविधा भी उपलब्ध कराई जाती है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम संख्या" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विषय का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "कुल अंक" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "हिंदी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "गणित" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "विज्ञान" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "100" }] }] }] }] }] }, startSettings: { page: { size: "a4", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ के Font Scale को 115% पर सेट करें और फ़ॉन्ट का नाम Kruti Dev 010 (या Mangal) रखकर साइज 16pt लागू करें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Name: Kruti Dev 010 (या Mangal), Size: 16 सेट करें → Font Dialog → Advanced → Scale: 115% सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterScale", expectedPercent: 115 }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ में Line Spacing Exactly 21pt करें तथा Space Before 12pt और Space After 18pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing: Exactly, At: 21pt सेट करें → Layout Tab → Spacing Before: 12pt, After: 18pt सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "exactly", at: 21 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: 'प्रथम पैराग्राफ में Find & Replace का उपयोग करके सभी "प्रशासन" शब्दों को Bold, Dark Red Font Color और Yellow Highlight Color एक साथ लागू करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'प्रशासन' → More → Format → Bold, Font Color: Dark Red, Highlight: Yellow सेट कर Replace All करें।" }, selector: { type: "textOccurrences", pid: "p1", text: "प्रशासन" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "highlight" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ में Left Indent 1.25", Right Indent 0.75" और First Line Indent 0.5" एक साथ लागू करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Paragraph Dialog → Left: 1.25", Right: 0.75", Special: First Line By: 0.5" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentLeft", expectedIn: 1.25 }, { kind: "indentRight", expectedIn: .75 }, { kind: "indentSpecial", expected: { type: "firstLine", by: .5 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ पर केवल Top & Bottom Custom Paragraph Border लगाएं (Line Width: 2.25pt, Color: Navy Blue)।" }, hint: { hi: "पैराग्राफ 2 चुनें → Borders and Shading → Custom → केवल Top व Bottom साइड लागू करें → Width: 2.25pt, Color: Navy Blue सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "paragraphBorder", sides: ["top", "bottom"], widthPt: 2.25 }] }, { id: "q6", no: 6, marks: 4, text: { hi: 'द्वितीय पैराग्राफ में Right Tab Stop 4.5" पर Dotted Leader Line (Option 2) के साथ सेट करें।' }, hint: { hi: 'पैराग्राफ 2 में कर्सर रखें → Paragraph Dialog → Tabs बटन → Position: 4.5", Alignment: Right, Leader: 2 (Dotted) सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "tabStops", expected: [{ positionIn: 4.5, align: "right", leader: "dots" }] }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ के केवल अंग्रेजी शब्दों पर Superscript तथा Strikethrough दोनों प्रभाव एक साथ लागू करें।" }, hint: { hi: "पैराग्राफ 3 में प्रत्येक अंग्रेजी शब्द चुनकर Ctrl+Shift+= (Superscript) तथा Strikethrough दोनों लागू करें।" }, selector: { type: "paragraph", pid: "p3", only: "latin" }, assertions: [{ kind: "mark", mark: "strike" }, { kind: "mark", mark: "superscript" }] }, { id: "q8", no: 8, marks: 3, text: { hi: 'तृतीय पैराग्राफ को 2 Columns (Columns Spacing: 0.4") में विभाजित करें तथा बीच में Line Between इनेबल करें।' }, hint: { hi: 'पैराग्राफ 3 चुनें → Layout Tab → Columns → More Columns → Number: 2, Spacing: 0.4", Line Between चेक करें → Apply to: Selected text चुनें।' }, selector: { type: "document" }, assertions: [{ kind: "columns", expectedCount: 2 }] }, { id: "q9", no: 9, marks: 4, text: { hi: 'पूरे डॉक्यूमेंट का Custom Margin सेट करें: Top: 1.4", Bottom: 1.2", Left: 1.5", Right: 1.0" एवं Gutter Margin: 0.5" (Left)।' }, hint: { hi: 'Layout Tab → Margins → Custom Margins → Top: 1.4", Bottom: 1.2", Left: 1.5", Right: 1.0" सेट करें → Gutter: 0.5", Position: Left चुनें।' }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1.4 }, { kind: "margin", side: "bottom", expectedIn: 1.2 }, { kind: "margin", side: "left", expectedIn: 1.5 }, { kind: "margin", side: "right", expectedIn: 1 }, { kind: "gutterMargin", expectedIn: .5 }] }, { id: "q10", no: 10, marks: 3, text: { hi: 'हेडर में Different Odd & Even Pages इनेबल करें; केवल Even Page Header में "राजस्थान उच्च न्यायालय" लिखकर Left Align करें।' }, hint: { hi: "Layout Tab → Page Setup Dialog → Headers and Footers → Different Odd and Even चेक करें → Even Page Header में 'राजस्थान उच्च न्यायालय' टाइप कर Ctrl+L लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "headerVariant", differentOddEven: !0 }, { kind: "headerContent", variant: "even", text: "राजस्थान उच्च न्यायालय", align: "left" }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर में Page Numbering (Format: - 1 -, - 2 -) सेंटर में इंसर्ट करें।" }, hint: { hi: "Insert Tab → Page Number → Format Page Numbers से कस्टम शैली चुनें (या फुटर में मैन्युअल रूप से '- ' और ' -' के साथ Page फील्ड इंसर्ट करें) → Center Align करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer" }] }, { id: "q12", no: 12, marks: 4, text: { hi: 'वॉटरमार्क में Custom Text: "CONFIDENTIAL DRAFT", Font: Times New Roman, Layout: Horizontal सेट करें और Semi-transparent चेकबॉक्स को Uncheck करें।' }, hint: { hi: "Design Tab → Watermark → Custom Watermark → Text: 'CONFIDENTIAL DRAFT', Font: Times New Roman, Layout: Horizontal सेट करें → Semi-transparent अनचेक करें → Apply करें।" }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "CONFIDENTIAL DRAFT", font: "Times New Roman", layout: "horizontal" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के तृतीय कॉलम (Column 3) के पूरे टेक्स्ट को Italic करें और Align Cell Bottom Right लागू करें।" }, hint: { hi: "टेबल के तीसरे कॉलम की सभी सेल्स चुनें → Ctrl+I लागू करें → Table Layout Tab → Align Bottom Right चुनें।" }, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "mark", mark: "italic" }] }, { id: "q14", no: 14, marks: 3, text: { hi: "टेबल की प्रथम दो पंक्तियों (First 2 Rows) का बैकग्राउंड कलर Light Blue (Accent 1, Lighter 60%) करें और फ़ॉन्ट साइज 13pt रखें।" }, hint: { hi: "टेबल की पहली दो पंक्तियाँ चुनें → Shading: Blue, Accent 1, Lighter 60% चुनें → Font Size: 13 सेट करें।" }, selector: { type: "tableRows", rows: [1, 2] }, assertions: [{ kind: "paragraphShading", family: "blue", tone: "light" }] }, { id: "q15", no: 15, marks: 4, text: { hi: "टेबल की बाहरी सीमा (Outside Border) को 1.5pt Solid Border तथा अंदर की सीमा (Inside Gridlines) को 0.75pt Dotted Border में बदलें।" }, hint: { hi: "पूरी टेबल चुनें → Table Design Tab → Borders and Shading → Outside Border: Solid, 1.5pt लागू करें → Inside Borders: Dotted, 0.75pt अलग से लागू करें।" }, selector: { type: "table", pid: "t1" }, assertions: [{ kind: "tableBorder", scope: "inside", widthPt: .75, style: "dotted" }, { kind: "tableBorder", scope: "outside", widthPt: 1.5, style: "solid" }] }] },
  Gf = { id: "word-model-paper-20", label: "वर्ड दक्षता — मॉडल पेपर 20", language: "hindi", durationSec: 900, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "राज्य में वर्ष 2026 में आयोजित होने वाली भर्ती परीक्षा हेतु कुल 25000 पदों पर नियुक्तियाँ प्रस्तावित हैं। इस हेतु न्यूनतम आयु 18 वर्ष तथा अधिकतम आयु 42 वर्ष निर्धारित की गई है। आवेदन शुल्क सामान्य वर्ग हेतु 700 रुपये तथा आरक्षित वर्ग हेतु 500 रुपये रखा गया है।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "राज्य में सड़क अवसंरचना को सुदृढ़ करने हेतु सरकार द्वारा वृहद स्तर पर सड़क निर्माण एवं मरम्मत कार्य किए जा रहे हैं। ग्रामीण क्षेत्रों को मुख्य मार्गों से जोड़ने हेतु विशेष योजनाएँ भी क्रियान्वित की जा रही हैं। इससे परिवहन सुविधाओं में उल्लेखनीय सुधार देखा जा रहा है।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "राज्य में महिला सशक्तिकरण हेतु सरकार द्वारा अनेक योजनाएँ संचालित की जा रही हैं, जिनका उद्देश्य महिलाओं को आर्थिक रूप से आत्मनिर्भर बनाना है। स्वयं सहायता समूहों के माध्यम से महिलाओं को रोजगार के नए अवसर भी उपलब्ध कराए जा रहे हैं।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "राज्य में बाल कल्याण से संबंधित योजनाओं का क्रियान्वयन महिला एवं बाल विकास विभाग द्वारा किया जाता है। इन योजनाओं के अंतर्गत बच्चों के पोषण, शिक्षा एवं स्वास्थ्य पर विशेष ध्यान दिया जाता है।" }] }, { type: "table", attrs: { pid: "t1" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "क्रम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अभ्यर्थी का नाम" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "प्राप्तांक" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "परिणाम" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "रमेश यादव" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "78%" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पास" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "सुनीता देवी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "45%" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "पास" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "अजय वर्मा" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "32%" }] }] }, { type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: "फेल" }] }] }] }] }] }, startSettings: { page: { size: "legal", orientation: "portrait", margins: { top: 1, right: 1, bottom: 1, left: 1 }, gutter: 0, columns: { count: 1 } }, header: { enabled: !1, content: "", align: "left" }, footer: { enabled: !1, content: "", align: "left" }, pageNumber: { enabled: !1, position: "header", align: "center", format: "numeric" }, watermark: { enabled: !1, text: "" } }, questions: [{ id: "q1", no: 1, marks: 3, text: { hi: "प्रथम पैराग्राफ पर Character Spacing Condensed by 1.4pt लागू करें और सभी अक्षरों को Small Caps प्रभाव दें।" }, hint: { hi: "पैराग्राफ 1 चुनें → Font Dialog → Advanced → Spacing: Condensed, By: 1.4pt सेट करें → Effects → Small Caps चेक करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "characterSpacing", expandedByPt: -1.4 }] }, { id: "q2", no: 2, marks: 3, text: { hi: "प्रथम पैराग्राफ की Line Spacing Multiple 1.4 सेट करें और अलाइनमेंट Justify करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing Options → Multiple, At: 1.4 सेट करें → Ctrl+J लागू करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "lineSpacing", expected: { rule: "multiple", at: 1.4 } }] }, { id: "q3", no: 3, marks: 4, text: { hi: "प्रथम पैराग्राफ में जितने भी अंक या संख्याएँ (Numbers) आई हैं, उन्हें खोजकर उनका फ़ॉन्ट कलर Blue, स्टाइल Bold और Single Underline (Underline Color: Red) करें।" }, hint: { hi: "पैराग्राफ 1 में मौजूद प्रत्येक संख्या (2026, 25000, 18, 42, 700, 500) चुनें → Font Color: Blue, Ctrl+B लागू करें → Underline: Single, Underline Color: Red सेट करें।" }, selector: { type: "paragraph", pid: "p1", only: "digits" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "underline" }, { kind: "fontColor", family: "blue" }] }, { id: "q4", no: 4, marks: 3, text: { hi: 'द्वितीय पैराग्राफ का Hanging Indent 1.1" और Right Indent 1.0" सेट करें।' }, hint: { hi: 'पैराग्राफ 2 चुनें → Paragraph Dialog → Special: Hanging, By: 1.1", Right: 1.0" सेट करें।' }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "indentRight", expectedIn: 1 }, { kind: "indentSpecial", expected: { type: "hanging", by: 1.1 } }] }, { id: "q5", no: 5, marks: 3, text: { hi: "द्वितीय पैराग्राफ को 15% Gray Shading दें तथा Space Before 14pt सेट करें।" }, hint: { hi: "पैराग्राफ चुनें → Shading ड्रॉपडाउन → Gray 15% चुनें → Layout Tab → Spacing Before: 14pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "spaceBefore", expectedPt: 14 }, { kind: "paragraphShading", expected: "#D9D9D9" }] }, { id: "q6", no: 6, marks: 4, text: { hi: 'तृतीय पैराग्राफ पर Drop Cap (Dropped) प्रभाव लागू करें जिसमें Lines to drop: 3 और Distance from text: 0.2" हो।' }, hint: { hi: 'पैराग्राफ 3 पर कर्सर रखें → Insert Tab → Drop Cap Options → Lines to Drop: 3, Distance from Text: 0.2" सेट करें।' }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "dropCap", position: "dropped", lines: 3 }] }, { id: "q7", no: 7, marks: 3, text: { hi: "तृतीय पैराग्राफ पर All Caps प्रभाव लागू करें।" }, hint: { hi: "पैराग्राफ 3 चुनें → Font Dialog (Ctrl+D) → Effects → All Caps चेक करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "allCaps" }] }, { id: "q8", no: 8, marks: 3, text: { hi: "तृतीय पैराग्राफ की Line Spacing At least 20pt लागू करें।" }, hint: { hi: "पैराग्राफ चुनें → Line Spacing Options → At Least, At: 20pt सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "lineSpacing", expected: { rule: "atLeast", at: 20 } }] }, { id: "q9", no: 9, marks: 4, text: { hi: "पेज साइज Legal से बदलकर A4 करें, ओरिएंटेशन Landscape करें और Box Page Border (Thickness 3pt, Color: Dark Red) लगाएं।" }, hint: { hi: "Layout Tab → Size: A4, Orientation: Landscape चुनें → Design Tab → Page Borders → Setting: Box, Width: 3pt, Color: Dark Red सेट करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "a4" }, { kind: "orientation", expected: "landscape" }, { kind: "pageBorder", style: "solid" }] }, { id: "q10", no: 10, marks: 3, text: { hi: "हेडर से Different First Page विकल्प चालू करके पहले पेज का हेडर पूरी तरह खाली (Blank) रखें।" }, hint: { hi: "Insert Tab → Header → Options → Different First Page चेक करें → प्रथम पेज के हेडर को खाली छोड़ दें।" }, selector: { type: "document" }, assertions: [{ kind: "headerVariant", differentFirstPage: !0, firstPageBlank: !0 }] }, { id: "q11", no: 11, marks: 3, text: { hi: "फुटर में वर्तमान तिथि (Date) तथा Document Title एक साथ इंसर्ट कर Right Align करें।" }, hint: { hi: "Insert Tab → Footer → Blank चुनें → Date & Time इंसर्ट करें → Insert Tab → Quick Parts → Field → Title चुनकर इंसर्ट करें → Ctrl+R लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "footerContent", nonEmpty: !0, align: "right" }] }, { id: "q12", no: 12, marks: 4, text: { hi: "चतुर्थ पैराग्राफ का बैकग्राउंड रंग Bright Green Shading करें और फ़ॉन्ट कलर Dark Blue लागू करें।" }, hint: { hi: "पैराग्राफ 4 चुनें → Shading ड्रॉपडाउन → Bright Green चुनें → Font Color: Dark Blue लागू करें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "paragraphShading", family: "green" }] }, { id: "q13", no: 13, marks: 3, text: { hi: "टेबल के द्वितीय और चौथे कॉलम (Columns 2 & 4) के टेक्स्ट/आंकड़ों का अलाइनमेंट Align Cell Center करें।" }, hint: { hi: "टेबल के दूसरे व चौथे कॉलम की सेल्स चुनें → Table Layout Tab → Align Center चुनें।" }, selector: { type: "tableColumns", columns: [2, 4] }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q14", no: 14, marks: 3, text: { hi: 'टेबल की अंतिम पंक्ति (Last Row) की हाइट Exact 0.5" सेट करें और टेक्स्ट को Bold करके Dark Green Font Color दें।' }, hint: { hi: 'टेबल की अंतिम पंक्ति चुनें → Height: 0.5" सेट करें → Ctrl+B लागू करें → Font Color: Dark Green लागू करें।' }, selector: { type: "tableRow", row: "last" }, assertions: [{ kind: "rowHeight", expectedIn: .5 }] }, { id: "q15", no: 15, marks: 4, text: { hi: 'टेबल में जहाँ भी "%" या "पास" लिखा है, उन विशिष्ट सेल्स का बैकग्राउंड कलर Bright Yellow करें।' }, hint: { hi: "Home Tab → Replace खोलें → Find what: 'पास' → More → Format → Highlight: Bright Yellow → Replace All करें (इसी प्रकार '%' हेतु भी दोहराएँ)।" }, selector: { type: "tableCellsWithText", text: "%" }, assertions: [{ kind: "paragraphShading", acceptHighlight: !0, family: "yellow" }] }] },
  zf = [wf, Af, vf, Ef, Rf, Tf, Sf, If, Df, Nf, qf, Lf, Ff, Pf, Bf, Mf, Of, Hf, Uf, Gf],
  ar = { paragraphs: ["वर्तमान युग में डिजिटल साक्षरता का महत्व बहुत अधिक बढ़ गया है। आज के समय में हर सरकारी और गैर-सरकारी कार्यालय में कंप्यूटर का उपयोग अनिवार्य हो गया है। सूचना प्रौद्योगिकी के इस दौर में सभी कार्य ऑनलाइन हो रहे हैं। इसलिए सभी कर्मचारियों को कंप्यूटर की मूलभूत जानकारी होना आवश्यक है, ताकि वे अपने दैनिक कार्यों को सफलतापूर्वक पूरा कर सकें।", "डिजिटल विकास के क्षेत्र में भारत ने पिछले कुछ वर्षों में अभूतपूर्व प्रगति की है। आज भारत दुनिया के सबसे बड़े डिजिटल नेटवर्क वाले देशों में गिना जाता है। भारत सरकार द्वारा चलाई जा रही विभिन्न योजनाएँ, जैसे डिजिटल इंडिया कार्यक्रम, ने ग्रामीण क्षेत्रों तक इंटरनेट की पहुँच सुनिश्चित की है। इससे भारत के दूरदराज के इलाकों में रहने वाले नागरिकों को भी सरकारी सेवाओं का लाभ सीधे मिल रहा है। विकास की इस गति ने देश को नई दिशा प्रदान की है।", "इस दक्षता परीक्षा का मुख्य उद्देश्य उम्मीदवारों की व्यावहारिक जानकारी का मूल्यांकन करना है। एक कुशल कंप्यूटर ऑपरेटर को वर्ड प्रोसेसिंग सॉफ़्टवेयर के विभिन्न उपकरणों, जैसे पाठ स्वरूपण, सारणी निर्माण तथा पृष्ठ विन्यास की अच्छी समझ होनी चाहिए। टाइपिंग गति के साथ-साथ दस्तावेज़ स्वरूपण में शुद्धता भी अत्यंत महत्वपूर्ण है। सही स्वरूपण से एक साधारण दस्तावेज़ भी अत्यंत आकर्षक और व्यवस्थित दिखाई देता है।", "पहले कार्यालयों में मैनुअल टाइपराइटर का उपयोग किया जाता था और सभी अभिलेख ऑफ़लाइन फ़ाइलों में सुरक्षित रखे जाते थे। उस समय की यह कागज़ आधारित व्यवस्था अपेक्षाकृत धीमी तथा त्रुटिपूर्ण थी। किसी भी जानकारी को खोजने में अधिक समय लगता था और आँकड़ों के नष्ट होने का खतरा भी बना रहता था। अब क्लाउड संग्रहण तथा उन्नत प्रणालियों ने इस पुरानी कार्यप्रणाली को पूरी तरह बदल दिया है।", "अतः सभी प्रशिक्षणार्थियों को सलाह दी जाती है कि वे कंप्यूटर अनुप्रयोगों का नियमित रूप से अभ्यास करें। कुंजीपटल शॉर्टकट तथा मेनू विकल्पों का सही उपयोग समय की बचत करता है। भविष्य में कार्यालय स्वचालन तथा कृत्रिम बुद्धिमत्ता जैसी तकनीकें हमारे कार्य करने के तरीकों को और भी अधिक सरल, तेज़ तथा पारदर्शी बना देंगी।"], tableRows: [
      ["क्रमांक", "विभाग का नाम", "प्रयुक्त सॉफ्टवेयर", "कर्मचारियों की संख्या"],
      ["1", "मानव संसाधन", "एमएस वर्ड", "45"],
      ["2", "वित्त विभाग", "एमएस एक्सेल", "30"],
      ["3", "सूचना प्रौद्योगिकी", "नेटवर्क यूटिलिटी", "15"],
      ["4", "जनसंपर्क", "एमएस पावरपॉइंट", "25"],
      ["5", "प्रशासनिक शाखा", "डाटाबेस सिस्टम", "50"]
    ] },
  ir = { paragraphs: ["राजस्थान सरकार प्रदेश के चहुँमुखी विकास के लिए निरंतर प्रयास कर रही है। राज्य के प्रत्येक नागरिक तक मूलभूत सुविधाएँ पहुँचाना ही वास्तविक विकास है। ग्रामीण और शहरी क्षेत्रों में समान रूप से विकास की गति को तेज करने के लिए कई नई जन-कल्याणकारी योजनाएं लागू की गई हैं। औद्योगिक विकास के साथ-साथ कृषि क्षेत्र में भी तकनीकी सुधार किये जा रहे हैं ताकि सर्वांगीण विकास का लक्ष्य समय पर प्राप्त किया जा सके।", "वर्तमान परिदृश्य में ई-गवर्नेंस सेवाओं का विस्तार बहुत तेजी से हो रहा है। आम जन को सरकारी दफ्तरों के चक्कर ना लगाने पड़ें, इसके लिए अधिकांश जन-सुविधाओं को ऑनलाइन पोर्टल के माध्यम से उपलब्ध कराया जा रहा है। सूचना तकनीक का उपयोग करके प्रशासनिक कार्यों में पारदर्शिता और जवाबदेही सुनिश्चित की जा रही है, जो कि एक सुदृढ़ और भ्रष्टाचार-मुक्त व्यवस्था का मुख्य आधार है।", "पुराने समय में सभी सरकारी दस्तावेज हाथ से लिखकर तैयार किये जाते थे और उन्हें बड़े-बड़े रिकॉर्ड रूम में भौतिक रूप से सुरक्षित रखना पड़ता था। इन पुरानी पत्रावलियों को खोजने में बहुत समय बर्बाद होता था और दीमक या नमी से महत्वपूर्ण दस्तावेजों के खराब होने का डर भी हमेशा बना रहता था। पारंपरिक फाइलिंग सिस्टम अब पूरी तरह से अप्रचलित और धीमा माना जाने लगा है।", "आधुनिक प्रशासन में सभी शासकीय कर्मचारियों के लिए कंप्यूटर दक्षता तथा डिजिटल संचार कौशल का होना अत्यंत आवश्यक है। प्रत्येक अभ्यर्थी को नियमित कार्यालयीन कार्य प्रारंभ करने से पहले मूलभूत कंप्यूटर प्रशिक्षण पूरा करना अनिवार्य है। इस प्रशिक्षण में वर्ड प्रोसेसिंग की मूलभूत जानकारी, स्प्रेडशीट प्रबंधन, इंटरनेट का उपयोग तथा ई-मेल लेखन जैसी आवश्यक दक्षताओं को शामिल किया जाता है।", "अतः सभी परीक्षार्थियों और नवनियुक्त कर्मचारियों को यह निर्देश दिया जाता है कि वे विभागीय कार्यप्रणाली को समझें और तकनीकी उपकरणों का दक्षता से उपयोग करें। कार्यालय की कार्यक्षमता बढ़ाने के लिए नवीनतम सॉफ्टवेयर और टूल्स का ज्ञान होना अत्यंत आवश्यक है।"], tableRows: [
      ["क्रम संख्या", "योजना का नाम", "लाभार्थी संख्या", "आवंटित बजट (करोड़ में)"],
      ["1", "जल जीवन मिशन", "250000", "500"],
      ["2", "ई-मित्र सुविधा", "150000", "300"],
      ["3", "किसान सम्मान", "400000", "800"],
      ["4", "युवा कौशल प्रशिक्षण", "120000", "250"]
    ] },
  [lr, sr, $f, Vf, Wf] = ["p1", "p2", "p3", "p4", "p5"],
  Yf = { type: "doc", content: [...ar.paragraphs.map((e, t) => ({ type: "paragraph", attrs: { pid: `p${t+1}` }, content: [{ type: "text", text: e }] })), { type: "table", attrs: { pid: "t1" }, content: ar.tableRows.map(e => ({ type: "tableRow", content: e.map(t => ({ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: t }] }] })) })) }] },
  Kf = { id: "word-cpct-01", label: "वर्ड दक्षता परीक्षा — पेपर 1", language: "hindi", durationSec: 900, startDoc: Yf, questions: [{ id: "q1a", no: 1, marks: 3, text: { en: "Set the first paragraph to font size 20pt and font Arial (or Mangal).", hi: "प्रथम पैराग्राफ की फ़ॉन्ट साइज 20pt करें और फ़ॉन्ट नाम Arial (या Mangal) लगा दें।" }, selector: { type: "paragraph", pid: lr }, assertions: [{ kind: "fontSize", expectedPt: 20 }, { kind: "fontFamilyAnyOf", expected: ["Arial", "Mangal"] }] }, { id: "q1b", no: 2, marks: 3, text: { en: "Justify the first paragraph and set its line spacing to 1.5.", hi: "प्रथम पैराग्राफ को Justify अलाइन करें और 1.5 Line Spacing दें।" }, selector: { type: "paragraph", pid: lr }, assertions: [{ kind: "align", expected: "justify" }, { kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q1c", no: 3, marks: 4, text: { en: 'In the second paragraph, highlight every occurrence of the word "भारत" in yellow and make it superscript.', hi: 'द्वितीय पैराग्राफ में जहाँ भी "भारत" शब्द आया है, उसे Yellow Highlight कर दें और Superscript प्रभाव दें।' }, selector: { type: "textOccurrences", pid: sr, text: "भारत" }, assertions: [{ kind: "mark", mark: "highlight" }, { kind: "mark", mark: "superscript" }] }, { id: "q2a", no: 4, marks: 3, text: { en: "Set a first-line indent of 0.5 inch on the third paragraph.", hi: "तृतीय पैराग्राफ का First Line Indent 0.5 inch पर सेट करें।" }, selector: { type: "paragraph", pid: $f }, assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: .5 } }] }, { id: "q2b", no: 5, marks: 3, text: { en: "Set the space before the second paragraph to 12pt.", hi: "द्वितीय पैराग्राफ की Before Spacing 12pt करें।" }, selector: { type: "paragraph", pid: sr }, assertions: [{ kind: "spaceBefore", expectedPt: 12 }] }, { id: "q2c", no: 6, marks: 4, text: { en: "Apply strikethrough and italic to the fourth paragraph.", hi: "चतुर्थ पैराग्राफ को Single Strikethrough करें और Italic प्रभाव दें।" }, selector: { type: "paragraph", pid: Vf }, assertions: [{ kind: "mark", mark: "strike" }, { kind: "mark", mark: "italic" }] }, { id: "q3a", no: 7, marks: 3, text: { en: "Set the page margins to 0.5 inch on all four sides (Narrow).", hi: 'डॉक्यूमेंट के Page Margins को Narrow (0.5") सेट करें।' }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "all", expectedIn: .5 }] }, { id: "q3b", no: 8, marks: 3, text: { en: 'Insert a header with the text "कंप्यूटर दक्षता परीक्षा", centre aligned.', hi: 'हेडर में "कंप्यूटर दक्षता परीक्षा" टेक्स्ट लिखें और उसे Center Align करें।' }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "कंप्यूटर दक्षता परीक्षा", align: "center" }] }, { id: "q3c", no: 9, marks: 4, text: { en: "Change the page orientation to Landscape and apply a box page border.", hi: "पेज का ओरिएंटेशन Landscape करें और पेज बॉर्डर में Box Border लागू करें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }, { kind: "pageBorder", style: "solid" }] }, { id: "q4a", no: 10, marks: 3, text: { en: 'Add a custom text watermark reading "CONFIDENTIAL".', hi: 'वॉटरमार्क में Custom Text "CONFIDENTIAL" लिखें।' }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "CONFIDENTIAL" }] }, { id: "q4b", no: 11, marks: 3, text: { en: "Insert page numbers at the bottom of the page, centre aligned.", hi: "फुटर में Page Number (Bottom of Page - Center) इंसर्ट करें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", align: "center" }] }, { id: "q4c", no: 12, marks: 4, text: { en: "Right-align the fifth paragraph and change its font colour to any colour other than black.", hi: "पंचम पैराग्राफ को Right Align करें और उसका फ़ॉन्ट कलर काले के अलावा कोई भी रंग करें।" }, selector: { type: "paragraph", pid: Wf }, assertions: [{ kind: "align", expected: "right" }, { kind: "fontColor", changedFrom: "#000000" }] }, { id: "q5a", no: 13, marks: 3, text: { en: "Make all text in the second column of the table bold and red.", hi: "टेबल के द्वितीय कॉलम के सभी टेक्स्ट को Bold करें और फ़ॉन्ट कलर Red दें।" }, selector: { type: "tableColumn", column: 2 }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "fontColor", family: "red" }] }, { id: "q5b", no: 14, marks: 3, text: { en: "Shade the first row of the table and centre align its text.", hi: "टेबल की प्रथम पंक्ति का बैकग्राउंड (Shading) दें और टेक्स्ट को Center Align करें।" }, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "paragraphShading", changed: !0 }, { kind: "align", expected: "center" }] }, { id: "q5c", no: 15, marks: 4, text: { en: "Underline the last row of the table and set its row height to 0.4 inch.", hi: "टेबल की अंतिम पंक्ति को Underline करें और उसकी हाईट 0.4 inch सेट करें।" }, selector: { type: "tableRow", row: "last" }, assertions: [{ kind: "mark", mark: "underline" }, { kind: "rowHeight", expectedIn: .4 }] }] },
  [en, tn, pr, Jf] = ["p1", "p2", "p3", "p4"],
  Zf = { type: "doc", content: [...ir.paragraphs.map((e, t) => ({ type: "paragraph", attrs: { pid: `p${t+1}` }, content: [{ type: "text", text: e }] })), { type: "table", attrs: { pid: "t1" }, content: ir.tableRows.map(e => ({ type: "tableRow", content: e.map(t => ({ type: "tableCell", content: [{ type: "paragraph", content: [{ type: "text", text: t }] }] })) })) }] },
  Xf = { id: "word-cpct-02", label: "वर्ड दक्षता परीक्षा — पेपर 2", language: "hindi", durationSec: 900, startDoc: Zf, questions: [{ id: "q1a", no: 1, marks: 3, text: { en: "Set the first paragraph to font size 16.", hi: "प्रथम पैराग्राफ का फ़ॉन्ट साइज 16 करें।" }, selector: { type: "paragraph", pid: en }, assertions: [{ kind: "fontSize", expectedPt: 16 }] }, { id: "q1b", no: 2, marks: 3, text: { en: "Centre align the first paragraph.", hi: "प्रथम पैराग्राफ को Center Align करें।" }, selector: { type: "paragraph", pid: en }, assertions: [{ kind: "align", expected: "center" }] }, { id: "q1c", no: 3, marks: 4, text: { en: 'In the first paragraph, make every occurrence of the word "विकास" italic and red.', hi: 'प्रथम पैराग्राफ में जहाँ भी "विकास" शब्द आया है, उसे Italic करें और फ़ॉन्ट कलर Red करें।' }, selector: { type: "textOccurrences", pid: en, text: "विकास" }, assertions: [{ kind: "mark", mark: "italic" }, { kind: "fontColor", family: "red" }] }, { id: "q2a", no: 4, marks: 3, text: { en: "Apply a first-line indent of 0.5 inch to the second paragraph.", hi: 'द्वितीय पैराग्राफ में First Line Indent 0.5" लागू करें।' }, selector: { type: "paragraph", pid: tn }, assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: .5 } }] }, { id: "q2b", no: 5, marks: 3, text: { en: "Set the line spacing of the second paragraph to 1.5.", hi: "द्वितीय पैराग्राफ की Line Spacing 1.5 करें।" }, selector: { type: "paragraph", pid: tn }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q2c", no: 6, marks: 4, text: { en: "Give the second paragraph a background shading colour using Borders and Shading.", hi: "द्वितीय पैराग्राफ को Border and Shading में जाकर बैकग्राउंड / शेडिंग कलर दें।" }, selector: { type: "paragraph", pid: tn }, assertions: [{ kind: "paragraphShading", changed: !0 }] }, { id: "q3a", no: 7, marks: 3, text: { en: "Set the space after the third paragraph to 18pt.", hi: "तृतीय पैराग्राफ की After Spacing 18pt करें।" }, selector: { type: "paragraph", pid: pr }, assertions: [{ kind: "spaceAfter", expectedPt: 18 }] }, { id: "q3b", no: 8, marks: 3, text: { en: "Apply a strikethrough effect to the third paragraph.", hi: "तृतीय पैराग्राफ में Strike-through प्रभाव दें।" }, selector: { type: "paragraph", pid: pr }, assertions: [{ kind: "mark", mark: "strike" }] }, { id: "q3c", no: 9, marks: 4, text: { en: "Set the left and right page margins to 0.75 inch and keep the orientation Portrait.", hi: 'पृष्ठ के Left व Right मार्जिन 0.75" सेट करें एवं ओरिएंटेशन Portrait रखें।' }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "left", expectedIn: .75 }, { kind: "margin", side: "right", expectedIn: .75 }, { kind: "orientation", expected: "portrait" }] }, { id: "q4a", no: 10, marks: 3, text: { en: "Justify the fourth paragraph and set its line spacing to double.", hi: "चतुर्थ पैराग्राफ को Justify अलाइन करें और उसकी Line Spacing Double करें।" }, selector: { type: "paragraph", pid: Jf }, assertions: [{ kind: "align", expected: "justify" }, { kind: "lineSpacing", expected: { rule: "double" } }] }, { id: "q4b", no: 11, marks: 3, text: { en: 'Insert a header with the text "राजस्थान सरकार", right aligned.', hi: 'हेडर में "राजस्थान सरकार" दर्ज कर Right Align करें।' }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "राजस्थान सरकार", align: "right" }] }, { id: "q4c", no: 12, marks: 4, text: { en: 'Add a custom text watermark reading "SUCCESS".', hi: 'वॉटरमार्क में "SUCCESS" लिखें।' }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "SUCCESS" }] }, { id: "q5a", no: 13, marks: 3, text: { en: "Make all text in the first column of the table bold.", hi: "टेबल के प्रथम कॉलम के पूरे टेक्स्ट को Bold करें।" }, selector: { type: "tableColumn", column: 1 }, assertions: [{ kind: "mark", mark: "bold" }] }, { id: "q5b", no: 14, marks: 3, text: { en: "Set the row height of the second row of the table to 0.5 inch.", hi: 'टेबल की द्वितीय पंक्ति की रो-हाइट 0.5" सेट करें।' }, selector: { type: "tableRow", row: 2 }, assertions: [{ kind: "rowHeight", expectedIn: .5 }] }, { id: "q5c", no: 15, marks: 4, text: { en: "Apply green font colour to all cells of the third column and centre align them.", hi: "टेबल के तृतीय कॉलम के सभी सेल्स में फ़ॉन्ट कलर Green लागू कर Center Align करें।" }, selector: { type: "tableColumn", column: 3 }, assertions: [{ kind: "fontColor", family: "green" }, { kind: "align", expected: "center" }] }] },
  Qf = { type: "doc", content: [{ type: "heading", attrs: { level: 1, pid: "p1" }, content: [{ type: "text", text: "OFFICE NOTICE" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "This is to inform all staff members that the revised formatting guidelines must be followed in all official correspondence with immediate effect." }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "Every document submitted to this office should be reviewed carefully before final submission to the department head for approval." }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "For any queries regarding these guidelines, please contact the administration office during normal working hours." }] }, { type: "paragraph", attrs: { pid: "p5" }, content: [{ type: "text", text: "Thank you for your continued cooperation in this matter." }] }] },
  jf = { id: "word-set-01", label: "Word Efficiency Test — Set 1", language: "english", durationSec: 600, startDoc: Qf, questions: [{ id: "q1", no: 1, marks: 3, text: { en: "Set the page margins to 1.5 inches on all four sides.", hi: "पेज के सभी चारों ओर मार्जिन 1.5 इंच सेट करें।" }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "all", expectedIn: 1.5 }] }, { id: "q2", no: 2, marks: 3, text: { en: "Change the page orientation to Landscape.", hi: "पेज ओरिएंटेशन को लैंडस्केप में बदलें।" }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }] }, { id: "q3", no: 3, marks: 3, text: { en: "Set the font of the heading to Times New Roman, size 16.", hi: "हेडिंग का फॉन्ट Times New Roman और साइज़ 16 सेट करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "fontFamily", expected: "Times New Roman" }, { kind: "fontSize", expectedPt: 16 }] }, { id: "q4", no: 4, marks: 3, text: { en: "Bold and underline the heading text.", hi: "हेडिंग को बोल्ड और अंडरलाइन करें।" }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "bold" }, { kind: "mark", mark: "underline" }] }, { id: "q5", no: 5, marks: 3, text: { en: "Set the line spacing of the second paragraph to 1.5.", hi: "दूसरे पैराग्राफ की लाइन स्पेसिंग 1.5 सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }] }, { id: "q6", no: 6, marks: 3, text: { en: 'Insert a header with the text "Confidential", aligned to the right.', hi: 'हेडर में "Confidential" टेक्स्ट डालें और उसे दाईं ओर संरेखित करें।' }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "Confidential", align: "right" }] }, { id: "q7", no: 7, marks: 3, text: { en: "Insert page numbers at the bottom of the page.", hi: "पेज के निचले हिस्से में पेज नंबर डालें।" }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer" }] }, { id: "q8", no: 8, marks: 3, text: { en: "Apply a solid page border around the page.", hi: "पेज के चारों ओर एक सॉलिड पेज बॉर्डर लगाएं।" }, selector: { type: "document" }, assertions: [{ kind: "pageBorder", style: "solid" }] }, { id: "q9", no: 9, marks: 3, text: { en: "Set the left indent of the third paragraph to 0.5 inches.", hi: "तीसरे पैराग्राफ का लेफ्ट इंडेंट 0.5 इंच सेट करें।" }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "indentLeft", expectedIn: .5 }] }, { id: "q10", no: 10, marks: 3, text: { en: "Insert a table with 3 rows and 3 columns anywhere in the document.", hi: "दस्तावेज़ में कहीं भी 3 पंक्तियों और 3 कॉलम की एक टेबल डालें।" }, selector: { type: "anyTable" }, assertions: [{ kind: "tableRowCount", expected: 3 }, { kind: "tableColCount", expected: 3 }] }, { id: "q11", no: 11, marks: 4, text: { en: "Center-align the second paragraph and set spacing after it to 12pt.", hi: "दूसरे पैराग्राफ को सेंटर संरेखित करें और उसके बाद की स्पेसिंग 12pt सेट करें।" }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "align", expected: "center" }, { kind: "spaceAfter", expectedPt: 12 }] }, { id: "q12", no: 12, marks: 4, text: { en: 'Add a diagonal watermark with the text "DRAFT".', hi: '"DRAFT" टेक्स्ट के साथ एक डायगोनल वॉटरमार्क जोड़ें।' }, selector: { type: "document" }, assertions: [{ kind: "watermark", text: "DRAFT" }] }, { id: "q13", no: 13, marks: 4, text: { en: "Set the page size to Legal and change the document to two columns.", hi: "पेज साइज़ Legal सेट करें और दस्तावेज़ को दो कॉलम में बदलें।" }, selector: { type: "document" }, assertions: [{ kind: "pageSize", expected: "legal" }, { kind: "columns", expectedCount: 2 }] }, { id: "q14", no: 14, marks: 4, text: { en: "Change the font color of the fourth paragraph to any color other than black.", hi: "चौथे पैराग्राफ का फॉन्ट रंग काले के अलावा किसी भी अन्य रंग में बदलें।" }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "fontColor", changedFrom: "#000000" }] }, { id: "q15", no: 15, marks: 4, text: { en: "Format the fifth paragraph as a bulleted list.", hi: "पांचवें पैराग्राफ को बुलेटेड लिस्ट के रूप में फॉर्मेट करें।" }, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "listType", expected: "bullet" }] }] },
  _f = { normal: { top: 1, bottom: 1, left: 1, right: 1 }, narrow: { top: .5, bottom: .5, left: .5, right: .5 }, moderate: { top: 1, bottom: 1, left: .75, right: .75 }, wide: { top: 1, bottom: 1, left: 2, right: 2 } },
  Xd = { a4: { w: 8.27, h: 11.69, label: "A4" }, letter: { w: 8.5, h: 11, label: "Letter" }, legal: { w: 8.5, h: 14, label: "Legal" } },
  Qd = { margins: _f.normal, orientation: "portrait", size: "a4", columns: 1, pageColor: null, pageBorder: !1, headerText: "", footerText: "", pageNumber: null },
  jd = 14,
  _d = "Nirmala UI",
  ed = ["Nirmala UI", "Mangal", "Noto Sans Devanagari", "Arial", "Calibri", "Cambria", "Courier New", "Georgia", "Tahoma", "Times New Roman", "Verdana"],
  eh = 8,
  th = { normal: { label: "Normal" }, noSpacing: { label: "No Spacing" }, heading1: { label: "Heading 1" }, heading2: { label: "Heading 2" }, title: { label: "Title" }, subtitle: { label: "Subtitle" } },
  nh = 1.15,
  co = { id: "word-hi-1", label: "Word · हिन्दी · पेपर 1: गाँव का पुस्तकालय", language: "hindi", durationSec: 600, startDoc: { type: "doc", content: [{ type: "paragraph", attrs: { pid: "title" }, content: [{ type: "text", text: "गाँव का पुस्तकालय" }] }, { type: "paragraph", attrs: { pid: "p1" }, content: [{ type: "text", text: "हमारे गाँव में पिछले वर्ष एक छोटा पुस्तकालय खुला। शुरू में वहाँ केवल दो अलमारियाँ थीं और हर किताब दान में मिली थी। धीरे-धीरे लोग अपने घर से एक-एक किताब लाने लगे।" }] }, { type: "paragraph", attrs: { pid: "p2" }, content: [{ type: "text", text: "पुस्तकालय हर शाम चार बजे खुलता है। बच्चे स्कूल के बाद सीधे यहाँ आते हैं और अपनी पसंद की किताब चुनते हैं। पढ़ने के लिए कोई शुल्क नहीं लिया जाता।" }] }, { type: "paragraph", attrs: { pid: "p3" }, content: [{ type: "text", text: "पंचायत ने पुस्तकालय के लिए एक कमरा और बिजली की व्यवस्था की है। गाँव के शिक्षक सप्ताह में एक दिन बच्चों को कहानी पढ़कर सुनाते हैं।" }] }, { type: "paragraph", attrs: { pid: "p4" }, content: [{ type: "text", text: "जो पाठक एक महीने में चार से अधिक किताब पढ़ता है, उसका नाम सूचना पट्ट पर लिखा जाता है। इससे बच्चों में पढ़ने की आदत तेज़ी से बढ़ी है।" }] }, { type: "paragraph", attrs: { pid: "p5" }, content: [{ type: "text", text: "अगले वर्ष पुस्तकालय में अख़बार और प्रतियोगी परीक्षाओं की सामग्री भी रखी जाएगी।" }] }, { type: "table", attrs: { pid: "tb" }, content: [{ type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "क्रम सं." }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "माह" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "नए सदस्य" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "जारी पुस्तकें" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "1" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "जनवरी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "12" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "85" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "2" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "फ़रवरी" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "9" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "102" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "3" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "मार्च" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "15" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "120" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "4" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "अप्रैल" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "7" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "96" }] }] }] }, { type: "tableRow", content: [{ type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "5" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "मई" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "11" }] }] }, { type: "tableCell", content: [{ type: "paragraph", attrs: {}, content: [{ type: "text", text: "134" }] }] }] }] }] }, questions: [{ id: "q1", no: 1, marks: 1.5, text: { hi: "शीर्षक (पहली पंक्ति) को सेंटर करें।", en: "Centre the title (first line)." }, selector: { type: "paragraph", pid: "title" }, assertions: [{ kind: "align", expected: "center" }], hint: { en: "Click anywhere in the paragraph. Then: Home > Paragraph > Center (Ctrl+E)", hi: "पैराग्राफ में कहीं भी क्लिक करें। फिर: Home > Paragraph > Center (Ctrl+E)" } }, { id: "q2", no: 2, marks: 1.5, text: { hi: "शीर्षक को अंडरलाइन करें।", en: "Underline the title." }, selector: { type: "paragraph", pid: "title" }, assertions: [{ kind: "mark", mark: "underline" }], hint: { en: "Select the whole paragraph (triple-click it, or double-click in the left margin). Then: Home > Font > Underline (Ctrl+U)", hi: "पूरा पैराग्राफ चुनें (उस पर तीन बार क्लिक करें, या बाएँ मार्जिन में दो बार क्लिक करें)। फिर: Home > Font > Underline (Ctrl+U)" } }, { id: "q3", no: 3, marks: 1.5, text: { hi: "पहले पैराग्राफ के टेक्स्ट को बोल्ड करें।", en: "Make the text of the first paragraph bold." }, selector: { type: "paragraph", pid: "p1" }, assertions: [{ kind: "mark", mark: "bold" }], hint: { en: "Select the whole paragraph (triple-click it, or double-click in the left margin). Then: Home > Font > Bold (Ctrl+B)", hi: "पूरा पैराग्राफ चुनें (उस पर तीन बार क्लिक करें, या बाएँ मार्जिन में दो बार क्लिक करें)। फिर: Home > Font > Bold (Ctrl+B)" } }, { id: "q4", no: 4, marks: 1.5, text: { hi: "तीसरे पैराग्राफ को इटैलिक करें। पूरे पैराग्राफ पर यह प्रभाव होना चाहिए।", en: "Make the third paragraph italic. The whole paragraph must be affected." }, selector: { type: "paragraph", pid: "p3" }, assertions: [{ kind: "mark", mark: "italic" }], hint: { en: "Select the whole paragraph (triple-click it, or double-click in the left margin). Then: Home > Font > Italic (Ctrl+I)", hi: "पूरा पैराग्राफ चुनें (उस पर तीन बार क्लिक करें, या बाएँ मार्जिन में दो बार क्लिक करें)। फिर: Home > Font > Italic (Ctrl+I)" } }, { id: "q5", no: 5, marks: 1.5, text: { hi: "दूसरे पैराग्राफ की लाइन स्पेसिंग 1.5 करें।", en: "Set the line spacing of the second paragraph to 1.5." }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }], hint: { en: "Click anywhere in the paragraph. Then: Home > Paragraph > Line and Paragraph Spacing > 1.5 (Ctrl+5)", hi: "पैराग्राफ में कहीं भी क्लिक करें। फिर: Home > Paragraph > Line and Paragraph Spacing > 1.5 (Ctrl+5)" } }, { id: "q6", no: 6, marks: 1.5, text: { hi: "चौथे पैराग्राफ को जस्टिफाई करें।", en: "Justify the fourth paragraph." }, selector: { type: "paragraph", pid: "p4" }, assertions: [{ kind: "align", expected: "justify" }], hint: { en: "Click anywhere in the paragraph. Then: Home > Paragraph > Justify (Ctrl+J)", hi: "पैराग्राफ में कहीं भी क्लिक करें। फिर: Home > Paragraph > Justify (Ctrl+J)" } }, { id: "q8", no: 7, marks: 1.5, text: { hi: "पाँचवें पैराग्राफ का फ़ॉन्ट साइज़ 18 करें।", en: "Set the font size of the fifth paragraph to 18." }, selector: { type: "paragraph", pid: "p5" }, assertions: [{ kind: "fontSize", expectedPt: 18 }], hint: { en: "Select the whole paragraph (triple-click it, or double-click in the left margin). Then: Home > Font > Font Size box. Type 18 and press Enter", hi: "पूरा पैराग्राफ चुनें (उस पर तीन बार क्लिक करें, या बाएँ मार्जिन में दो बार क्लिक करें)। फिर: Home > Font > Font Size बॉक्स। 18 लिखें और Enter दबाएँ" } }, { id: "q9", no: 8, marks: 1.5, text: { hi: "दूसरे पैराग्राफ के टेक्स्ट का रंग नीला (Blue) करें।", en: "Change the text colour of the second paragraph to Blue." }, selector: { type: "paragraph", pid: "p2" }, assertions: [{ kind: "fontColor", family: "blue" }], hint: { en: "Select the whole paragraph (triple-click it, or double-click in the left margin). Then: Home > Font > Font Color (arrow) > Blue", hi: "पूरा पैराग्राफ चुनें (उस पर तीन बार क्लिक करें, या बाएँ मार्जिन में दो बार क्लिक करें)। फिर: Home > Font > Font Color (arrow) > Blue" } }, { id: "q10", no: 9, marks: 1.5, text: { hi: "डॉक्यूमेंट का पेज मार्जिन मॉडरेट (Moderate) सेट करें।", en: "Set the page margins to Moderate." }, selector: { type: "document" }, assertions: [{ kind: "margin", side: "top", expectedIn: 1 }, { kind: "margin", side: "bottom", expectedIn: 1 }, { kind: "margin", side: "left", expectedIn: .75 }, { kind: "margin", side: "right", expectedIn: .75 }], hint: { en: "Page Layout > Page Setup > Margins > Moderate", hi: "Page Layout > Page Setup > Margins > Moderate" } }, { id: "q11", no: 10, marks: 2, text: { hi: 'हेडर में "ग्राम पंचायत पुस्तकालय" टाइप करें।', en: 'Type "ग्राम पंचायत पुस्तकालय" in the header.' }, selector: { type: "document" }, assertions: [{ kind: "headerContent", text: "ग्राम पंचायत पुस्तकालय" }], hint: { en: 'Insert > Header & Footer > Header. Type "ग्राम पंचायत पुस्तकालय" and press Enter', hi: 'Insert > Header & Footer > Header। "ग्राम पंचायत पुस्तकालय" लिखें और Enter दबाएँ' } }, { id: "q12", no: 11, marks: 2, text: { hi: "पेज के नीचे दाईं ओर (Right) पेज नंबर डालें।", en: "Insert a page number at the bottom right of the page." }, selector: { type: "document" }, assertions: [{ kind: "pageNumber", position: "footer", align: "right" }], hint: { en: "Insert > Header & Footer > Page Number > Bottom of Page > Plain Number 3", hi: "Insert > Header & Footer > Page Number > Bottom of Page > Plain Number 3" } }, { id: "q13", no: 12, marks: 2, text: { hi: "टेबल की पहली पंक्ति के टेक्स्ट को बोल्ड करें।", en: "Make the text in the first row of the table bold." }, selector: { type: "tableRow", row: 1 }, assertions: [{ kind: "mark", mark: "bold" }], hint: { en: "Click the first cell of the row, hold Shift and click its last cell. Then: Home > Font > Bold (Ctrl+B)", hi: "पंक्ति के पहले सेल में क्लिक करें, Shift दबाकर आख़िरी सेल में क्लिक करें। फिर: Home > Font > Bold (Ctrl+B)" } }, { id: "q14", no: 13, marks: 2, text: { hi: "टेबल के अंत में एक नई पंक्ति जोड़ें।", en: "Add one new row at the end of the table." }, selector: { type: "table", pid: "tb" }, assertions: [{ kind: "tableRowCount", expected: 7 }, { kind: "tableColCount", expected: 4 }], hint: { en: "Click in the last row of the table. Then: Table Tools > Layout > Insert Below", hi: "टेबल की आख़िरी पंक्ति में क्लिक करें। फिर: Table Tools > Layout > Insert Below" } }, { id: "q15", no: 14, marks: 1.5, text: { hi: "पेज ओरिएंटेशन लैंडस्केप (Landscape) करें।", en: "Change the page orientation to Landscape." }, selector: { type: "document" }, assertions: [{ kind: "orientation", expected: "landscape" }], hint: { en: "Page Layout > Page Setup > Orientation > Landscape", hi: "Page Layout > Page Setup > Orientation > Landscape" } }] },
  nn = new Set(["bold", "italic", "underline", "strike", "subscript", "superscript", "highlight", "doubleStrike", "smallCaps", "allCaps", "hidden"]),
  cr = new Set(ed);

function td(e) { switch (e.kind) {
    case "align":
    case "spaceBefore":
    case "spaceAfter":
    case "indentLeft":
    case "indentRight":
    case "indentSpecial":
    case "listType":
    case "fontSize":
    case "fontColor":
    case "paragraphShading":
    case "tabStops":
    case "paragraphBorder":
    case "characterSpacing":
    case "characterScale":
    case "textCase":
    case "orientation":
    case "margin":
    case "columns":
    case "pageColor":
    case "tableRowCount":
    case "tableColCount":
      return !0;
    case "lineSpacing":
      return !0;
    case "mark":
      return nn.has(e.mark);
    case "markAnyOf":
      return e.marks.some(t => nn.has(t));
    case "fontFamily":
      return cr.has(e.expected);
    case "fontFamilyAnyOf":
      return e.expected.some(t => cr.has(t));
    case "pageSize":
      return e.expected === "a4" || e.expected === "letter" || e.expected === "legal";
    case "headerContent":
      return (e.variant == null || e.variant === "primary") && (e.align == null || e.align === "left") && e.color == null && e.fontSizePt == null;
    case "footerContent":
      return e.color == null && e.fontSizePt == null;
    case "pageNumber":
      return !e.withTotal;
    case "pageBorder":
      return !0;
    case "absent":
      return !0;
    case "markRemoved":
      return nn.has(e.mark) || e.mark === "shadow";
    case "shadingRemoved":
    case "underlineStyle":
    case "highlightColor":
    case "gutterPosition":
    case "gutterMargin":
    case "pageNumberStart":
    case "footerWordBold":
      return !0;
    case "watermark":
      return !0;
    case "rowHeight":
    case "cellVerticalAlign":
    case "kerning":
    case "dropCap":
    case "headerVariant":
    case "tableBorder":
      return !1;
    default: { const t = e; throw new Error(`webCanProduce: no decision for assertion ${JSON.stringify(t)}`) } } }
const ur = e => e.assertions.every(td);

function uo(e) { const t = e.questions.filter(ur); return { set: e, label: e.label, web: t, appOnly: e.questions.filter(r => !ur(r)), webMax: t.reduce((r, n) => r + n.marks, 0) } }
const nd = { body: "13pt", table: "12pt" };

function fr(e, t) { const r = (n, o) => { if (n.type === "text") { const l = (n.marks ?? []).filter(f => f.type !== "textStyle"),
        p = (n.marks ?? []).find(f => f.type === "textStyle")?.attrs ?? {}; return { ...n, marks: [...l, { type: "textStyle", attrs: { ...p, fontSize: p.fontSize ?? (o ? t.table : t.body) } }] } } return n.content ? { ...n, content: n.content.map(l => r(l, o || n.type === "table")) } : n }; return { ...e, startDoc: r(e.startDoc, !1) } }

function rd(e) { const t = r => { const n = r.type === "heading" ? { ...r, type: "paragraph", attrs: { ...r.attrs ?? {}, level: void 0, pstyle: r.attrs?.level === 2 ? "heading2" : "heading1" } } : r; return n.content ? { ...n, content: n.content.map(t) } : n }; return { ...e, startDoc: t(e.startDoc) } }
const od = { body: "12pt", table: "12pt" },
  fo = [co, ...zf.map(e => fr(e, nd)), jf, Kf, Xf, ...Cf.map(e => fr(e, od))].map(rd),
  ad = new Map(fo.map(e => [e.id, e]));

function id() { return fo.map(uo) }

function ld(e) { const t = ad.get(e); return t ? uo(t) : null }
const sd = co.id;

function rh(e) { const t = { ...Wn, ...e.startSettings ?? {}, page: { ...Wn.page, ...e.startSettings?.page ?? {} } },
    r = t.page.size === "letter" || t.page.size === "legal" ? t.page.size : "a4"; return { margins: { top: t.page.margins.top, bottom: t.page.margins.bottom, left: t.page.margins.left, right: t.page.margins.right }, orientation: t.page.orientation, size: r, columns: t.page.columns.count, pageColor: t.pageColor ?? null, pageBorder: !!t.pageBorder, headerText: t.header?.enabled ? t.header.content : "", footerText: t.footer?.enabled ? t.footer.content : "", ...t.footer?.enabled && t.footer.align && t.footer.align !== "left" ? { footerAlign: t.footer.align } : {}, pageNumber: t.pageNumber?.enabled ? { position: t.pageNumber.position === "header" ? "top" : "bottom", align: t.pageNumber.align ?? "center" } : null, ...t.pageNumber?.startAt != null ? { pageNumberStart: t.pageNumber.startAt } : {}, ...t.page.gutter ? { gutter: t.page.gutter } : {}, ...t.page.gutterPosition === "top" ? { gutterPosition: "top" } : {}, ...t.watermark?.enabled && t.watermark.text ? { watermark: { text: t.watermark.text, font: t.watermark.font ?? "Calibri", sizePt: t.watermark.size ?? null, color: t.watermark.color ?? null, semitransparent: !0, diagonal: t.watermark.diagonal !== !1 } } : {} } }
const oh = (e, t) => t === "en" ? e.text.en ?? e.text.hi : e.text.hi,
  ah = (e, t) => e.hint ? t === "en" ? e.hint.en ?? e.hint.hi : e.hint.hi : null,
  dr = e => /^\s*(ms\s+)?word\b/i.test(e) ? e : `Word · ${e}`,
  ho = e => ({ app: "word", id: e.set.id, title: { en: dr(e.label), hi: dr(e.label) }, timeLimitSec: e.set.durationSec, ws: e }),
  go = [Le(po, { en: "Excel · Paper 1 · Salary sheet", hi: "Excel · पेपर 1 · वेतन पत्रक" }), Le(lo, { en: "Excel · RSSB LDC · Home tab", hi: "Excel · RSSB LDC · होम टैब" }), Le(ef, { en: "Excel · RSSB LDC · Exam paper", hi: "Excel · RSSB LDC · परीक्षा पेपर" }), Le(of, { en: "Excel · RSSB LDC · Practice 03 (Easy)", hi: "Excel · RSSB LDC · अभ्यास 03 (आसान)" }), Le(pf, { en: "Excel · RSSB LDC · Practice 04 (Exam level)", hi: "Excel · RSSB LDC · अभ्यास 04 (परीक्षा स्तर)" }), Le(gf, { en: "Excel · RSSB LDC · Practice 05 (Hard)", hi: "Excel · RSSB LDC · अभ्यास 05 (कठिन)" }), Le(kf, { en: "Excel · RSSB LDC · Practice 06 (Page setup and view)", hi: "Excel · RSSB LDC · अभ्यास 06 (पेज सेटअप और व्यू)" })],
  pd = { "excel-en-1": po.id, "excel-rssb-ldc-1": lo.id },
  cd = sd;

function ud(e) { const t = pd[e] ?? e,
    r = go.find(o => o.id === t); if (r) return r; const n = ld(t); return n ? ho(n) : null }

function fd() { return [...id().map(ho), ...go] }
const ih = Object.freeze(Object.defineProperty({ __proto__: null, DEFAULT_PAPER_ID: cd, getPaper: ud, listPapers: fd }, Symbol.toStringTag, { value: "Module" }));
export { Mu as $, Fu as A, Wt as B, Ge as C, jd as D, $d as E, ed as F, Ud as G, io as H, Tu as I, Ru as J, Ad as K, Hn as L, _f as M, qd as N, oo as O, Xd as P, Eu as Q, Ue as R, fn as S, vd as T, ro as U, Bu as V, zd as W, Lu as X, Iu as Y, qu as Z, Pu as _, Wn as a, Ed as a0, Nd as a1, bd as a2, mu as a3, Cd as a4, Du as a5, Su as a6, oe as a7, hn as a8, Hu as a9, Id as aa, Dd as ab, Od as ac, Yd as ad, pu as ae, Ou as af, Ye as ag, Rd as ah, wd as ai, Td as aj, Vd as ak, Ld as al, Fd as am, Pd as an, Bd as ao, Md as ap, Wd as aq, Kd as ar, Nu as as, ao as at, Sd as au, Gu as av, Hd as aw, fe as ax, me as ay, ih as az, eh as b, nh as c, hd as d, md as e, Kn as f, ud as g, yd as h, xo as i, Jd as j, Zd as k, gd as l, ah as m, _d as n, Qd as o, ko as p, oh as q, xd as r, rh as s, th as t, ze as u, O as v, wu as w, dn as x, kd as y, Gd as z };
