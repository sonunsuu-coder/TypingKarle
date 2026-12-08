// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { colorInFamily } from "./normalize";
var DEFAULT_TOLERANCE = 1e-9;
function activeSheet(state) {
  var _a, _b;
  const sheet = ((_a = state == null ? void 0 : state.sheets) == null ? void 0 : _a.find((s) => s.name === state.activeSheetName)) ?? ((_b = state == null ? void 0 : state.sheets) == null ? void 0 : _b[0]) ?? null;
  if (!sheet) return null;
  return sheet.cells ? sheet : { ...sheet, cells: {} };
}
function parseRef(ref) {
  const m = /^([A-Z]+)(\d+)$/.exec(ref.trim().toUpperCase().replace(/\$/g, ""));
  if (!m) return null;
  let col = 0;
  for (const ch of m[1]) col = col * 26 + (ch.charCodeAt(0) - 64);
  return { col, row: Number(m[2]) };
}
function refsInRange(from, to) {
  const a = parseRef(from);
  const b = parseRef(to);
  if (!a || !b) return [];
  const refs = [];
  const colName = (n) => {
    let s = "";
    let x = n;
    while (x > 0) {
      const r = (x - 1) % 26;
      s = String.fromCharCode(65 + r) + s;
      x = Math.floor((x - 1) / 26);
    }
    return s;
  };
  for (let r = Math.min(a.row, b.row); r <= Math.max(a.row, b.row); r++) {
    for (let c = Math.min(a.col, b.col); c <= Math.max(a.col, b.col); c++) {
      refs.push(`${colName(c)}${r}`);
    }
  }
  return refs;
}
function resolveCells(state, selector) {
  const sheet = activeSheet(state);
  if (!sheet) return [];
  if (selector.type === "cell") {
    const cell = sheet.cells[selector.ref.toUpperCase()];
    return cell ? [cell] : [];
  }
  if (selector.type === "range") {
    const cells = refsInRange(selector.from, selector.to).map((r) => sheet.cells[r]).filter((c) => Boolean(c));
    return cells;
  }
  if (selector.type === "cellAt") {
    const r = resolveRowAnchor(sheet, selector.row);
    const c = resolveColAnchor(sheet, selector.col);
    if (r === null || c === null) return [];
    const cell = sheet.cells[`${colLetters(c)}${r}`];
    return cell ? [cell] : [];
  }
  if (selector.type === "cellsAt") {
    const c = resolveColAnchor(sheet, selector.col);
    if (c === null) return [];
    const out = [];
    for (const rowAnchor of selector.rows) {
      const r = resolveRowAnchor(sheet, rowAnchor);
      if (r === null) return [];
      const cell = sheet.cells[`${colLetters(c)}${r}`];
      if (!cell) return [];
      out.push(cell);
    }
    return out;
  }
  if (selector.type === "rowCells") {
    const geo = sheet.geometry;
    const r = resolveRowAnchor(sheet, selector.row);
    if (r === null || !geo) return [];
    const out = [];
    for (let c = 1; c <= geo.colCount; c++) {
      const cell = sheet.cells[`${colLetters(c)}${r}`];
      if (cell && cell.value !== null && cell.value !== void 0 && String(cell.value).trim() !== "") {
        out.push(cell);
      }
    }
    return out;
  }
  return [];
}
function formulaFunctions(formula) {
  return [...formula.toUpperCase().matchAll(/([A-Z][A-Z0-9.]*)\s*\(/g)].map((m) => m[1]);
}
function formulaReferencesRange(formula, from, to) {
  const want = { from: from.toUpperCase(), to: to.toUpperCase() };
  const matches = [...formula.toUpperCase().matchAll(/\$?([A-Z]+)\$?(\d+)\s*:\s*\$?([A-Z]+)\$?(\d+)/g)];
  return matches.some((m) => {
    const a = `${m[1]}${m[2]}`;
    const b = `${m[3]}${m[4]}`;
    return a === want.from && b === want.to || a === want.to && b === want.from;
  });
}
function numbersEqual(a, b, tolerance) {
  return Math.abs(a - b) <= (tolerance ?? DEFAULT_TOLERANCE);
}
function isPercentFormat(fmt) {
  return fmt.includes("%");
}
function isCurrencyFormat(fmt) {
  return /[₹$€£¥]/.test(fmt) || /\[\$/.test(fmt);
}
function isDateFormat(fmt) {
  return /\b(d{1,4}|y{2,4})\b/i.test(fmt) || /dd?\/mm?/i.test(fmt);
}
function decimalPlaces(fmt) {
  const m = /\.(0+)/.exec(fmt);
  return m ? m[1].length : 0;
}
function colNumber(name) {
  const t = name.trim().toUpperCase();
  if (!/^[A-Z]+$/.test(t)) return null;
  let n = 0;
  for (const ch of t) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n;
}
function colLetters(n) {
  let s = "";
  let x = n;
  while (x > 0) {
    const r = (x - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    x = Math.floor((x - 1) / 26);
  }
  return s;
}
function cellText(sheet, row, col) {
  const c = sheet.cells[`${colLetters(col)}${row}`];
  if (!c || c.value === null || c.value === void 0) return "";
  return String(c.value).trim().toLowerCase();
}
function rowIsBlank(sheet, row, geo) {
  for (let c = 1; c <= geo.colCount; c++) if (cellText(sheet, row, c) !== "") return false;
  return true;
}
function colIsBlank(sheet, col, geo) {
  for (let r = 1; r <= geo.rowCount; r++) if (cellText(sheet, r, col) !== "") return false;
  return true;
}
function findRowByValue(sheet, geo, col, value) {
  const c = colNumber(col);
  if (c === null) return null;
  const want = value.trim().toLowerCase();
  for (let r = 1; r <= geo.rowCount; r++) if (cellText(sheet, r, c) === want) return r;
  return null;
}
function findColByHeader(sheet, geo, value, headerRow) {
  const want = value.trim().toLowerCase();
  let row = headerRow;
  if (row === void 0) {
    for (let r = 1; r <= geo.rowCount; r++) {
      if (!rowIsBlank(sheet, r, geo)) {
        row = r;
        break;
      }
    }
  }
  if (row === void 0) return null;
  for (let c = 1; c <= geo.colCount; c++) if (cellText(sheet, row, c) === want) return c;
  return null;
}
function resolveRowAnchor(sheet, anchor) {
  const geo = sheet.geometry;
  if (!geo) return null;
  switch (anchor.by) {
    case "index":
      return anchor.index >= 1 ? anchor.index : null;
    case "value":
      return findRowByValue(sheet, geo, anchor.col, anchor.value);
    case "blankBelow":
    case "blankAbove": {
      const base = findRowByValue(sheet, geo, anchor.col, anchor.value);
      if (base === null) return null;
      const step = anchor.by === "blankBelow" ? 1 : -1;
      const nth = anchor.nth ?? 1;
      let seen = 0;
      for (let r = base + step; r >= 1 && r <= geo.rowCount; r += step) {
        if (!rowIsBlank(sheet, r, geo)) break;
        if (++seen === nth) return r;
      }
      return null;
    }
    default:
      return null;
  }
}
function resolveColAnchor(sheet, anchor) {
  const geo = sheet.geometry;
  if (!geo) return null;
  switch (anchor.by) {
    case "index":
      return anchor.index >= 1 ? anchor.index : null;
    case "header":
      return findColByHeader(sheet, geo, anchor.value, anchor.headerRow);
    case "blankAfter": {
      const base = findColByHeader(sheet, geo, anchor.value, anchor.headerRow);
      if (base === null) return null;
      const nth = anchor.nth ?? 1;
      let seen = 0;
      for (let c = base + 1; c <= geo.colCount; c++) {
        if (!colIsBlank(sheet, c, geo)) break;
        if (++seen === nth) return c;
      }
      return null;
    }
    default:
      return null;
  }
}
function evaluateExcelAssertion(state, selector, assertion) {
  var _a, _b, _c;
  const sheet = activeSheet(state);
  if (!sheet) return false;
  switch (assertion.kind) {
    case "sheetFrozen":
      return (assertion.rows === void 0 || sheet.freezeRows === assertion.rows) && (assertion.cols === void 0 || sheet.freezeCols === assertion.cols) && (sheet.freezeRows > 0 || sheet.freezeCols > 0);
    case "hasAutoFilter":
      return sheet.hasAutoFilter === true;
    case "hasConditionalFormatting":
      return sheet.hasConditionalFormatting === true;
    case "hasChart":
      return (sheet.charts ?? []).some((c) => (assertion.chartKind === void 0 || c.kind === assertion.chartKind) && (assertion.requireTitle !== true || c.hasTitle === true));
    case "sheetMargin": {
      const pt2 = (_a = sheet.margins) == null ? void 0 : _a[assertion.side];
      if (typeof pt2 !== "number") return false;
      const asInch = pt2 / 72;
      const asCm = pt2 / (72 / 2.54);
      return Math.abs(asInch - assertion.value) < 0.011 || Math.abs(asCm - assertion.value) < 0.011;
    }
    case "cellValuesMatch":
      return Object.entries(assertion.expected).every(([ref, want]) => {
        var _a2;
        const got = (_a2 = sheet.cells[ref.toUpperCase()]) == null ? void 0 : _a2.value;
        if (typeof want === "number") {
          const n = typeof got === "number" ? got : Number(got);
          return Number.isFinite(n) && Math.abs(n - want) <= 0.01;
        }
        return String(got ?? "").trim() === want;
      });
    case "headerPageNumber":
      return typeof ((_b = sheet.header) == null ? void 0 : _b[assertion.section]) === "string" && /&P/i.test(sheet.header[assertion.section]);
    case "sheetOrientation":
      return sheet.orientation === assertion.expected;
    // ── View and print settings (2026-11-03). Absent on an older readback: fail closed. ──
    case "sheetZoom":
      return typeof sheet.zoom === "number" && Math.abs(sheet.zoom - assertion.expected) < 0.5;
    case "sheetGridlines":
      return typeof sheet.gridlines === "boolean" && sheet.gridlines === assertion.shown;
    case "sheetPaperSize":
      return sheet.paperSize === assertion.expected;
    case "sheetPrintArea": {
      if (typeof sheet.printArea !== "string") return false;
      const r1c1 = (ref) => ref.replace(/^R(\d+)C(\d+)$/, (_, r, c) => `${colLetters(Number(c))}${r}`);
      const got = sheet.printArea.replace(/^.*!/, "").replace(/\$/g, "").toUpperCase().split(":").map(r1c1);
      const want = [assertion.from.toUpperCase(), assertion.to.toUpperCase()];
      if (got.length !== 2) return false;
      return got[0] === want[0] && got[1] === want[1] || got[0] === want[1] && got[1] === want[0];
    }
    case "sheetFitToPage":
      return !!sheet.fitToPage && sheet.fitToPage.wide === assertion.wide && sheet.fitToPage.tall === assertion.tall;
    case "sheetPrintGridlines":
      return sheet.printGridlines === true;
    case "rangeOutline": {
      if (selector.type !== "range") return false;
      const a = parseRef(selector.from);
      const b = parseRef(selector.to);
      if (!a || !b) return false;
      const [r1, r2] = [Math.min(a.row, b.row), Math.max(a.row, b.row)];
      const [c1, c2] = [Math.min(a.col, b.col), Math.max(a.col, b.col)];
      const fits = (line) => assertion.style === "thick" ? line === "medium" || line === "thick" : line === assertion.style;
      for (let r = r1; r <= r2; r++) {
        for (let c = c1; c <= c2; c++) {
          const st = (_c = sheet.cells[`${colLetters(c)}${r}`]) == null ? void 0 : _c.borderStyles;
          if (r === r1 && !fits(st == null ? void 0 : st.top)) return false;
          if (r === r2 && !fits(st == null ? void 0 : st.bottom)) return false;
          if (c === c1 && !fits(st == null ? void 0 : st.left)) return false;
          if (c === c2 && !fits(st == null ? void 0 : st.right)) return false;
        }
      }
      return true;
    }
    // ── Structure (Home tab › Cells & Editing) ───────────────────────────────
    // All of these fail closed when geometry is absent: a workbook captured
    // before geometry existed must not award structural marks by default.
    case "rowInserted": {
      const geo = sheet.geometry;
      if (!geo) return false;
      const at = resolveRowAnchor(sheet, assertion.anchor);
      if (at === null) return false;
      const target2 = assertion.position === "above" ? at - 1 : at + 1;
      if (target2 < 1 || target2 > geo.rowCount) return false;
      return rowIsBlank(sheet, target2, geo);
    }
    case "columnInserted": {
      const geo = sheet.geometry;
      if (!geo) return false;
      const at = resolveColAnchor(sheet, assertion.anchor);
      if (at === null) return false;
      const target2 = assertion.position === "after" ? at + 1 : at - 1;
      if (target2 < 1 || target2 > geo.colCount) return false;
      return colIsBlank(sheet, target2, geo);
    }
    case "rowHidden":
    case "rowVisible": {
      const geo = sheet.geometry;
      if (!geo) return false;
      const at = resolveRowAnchor(sheet, assertion.anchor);
      if (at === null) return false;
      const hidden = (geo.hiddenRows ?? []).includes(at);
      return assertion.kind === "rowHidden" ? hidden : !hidden;
    }
    case "columnHidden":
    case "columnVisible": {
      const geo = sheet.geometry;
      if (!geo) return false;
      const at = resolveColAnchor(sheet, assertion.anchor);
      if (at === null) return false;
      const hidden = (geo.hiddenCols ?? []).includes(at);
      return assertion.kind === "columnHidden" ? hidden : !hidden;
    }
    case "sheetColumnWidth": {
      const geo = sheet.geometry;
      if (!geo) return false;
      const at = resolveColAnchor(sheet, assertion.anchor);
      if (at === null) return false;
      const w = (geo.colWidths ?? {})[at];
      return typeof w === "number" && Math.abs(w - assertion.expected) <= 0.15;
    }
    case "sheetRowHeight": {
      const geo = sheet.geometry;
      if (!(geo == null ? void 0 : geo.rowHeights)) return false;
      const at = resolveRowAnchor(sheet, assertion.anchor);
      if (at === null) return false;
      const h = geo.rowHeights[at];
      return typeof h === "number" && Math.abs(h - assertion.expected) <= 0.5;
    }
    case "columnAutoFitted": {
      const geo = sheet.geometry;
      if (!geo) return false;
      const at = resolveColAnchor(sheet, assertion.anchor);
      if (at === null) return false;
      const w = (geo.colWidths ?? {})[at];
      if (typeof w !== "number") return false;
      if (assertion.minWidth !== void 0) return w >= assertion.minWidth;
      return w > geo.standardWidth + 0.5;
    }
    default:
      break;
  }
  const cells = resolveCells(state, selector);
  if (cells.length === 0) return false;
  return cells.every((cell) => {
    switch (assertion.kind) {
      case "cellNotEmpty":
        return cell.value !== null && cell.value !== "" && cell.value !== void 0;
      case "cellValue": {
        if (typeof assertion.expected === "number") {
          const actual = typeof cell.value === "number" ? cell.value : Number(cell.value);
          return Number.isFinite(actual) && numbersEqual(actual, assertion.expected, assertion.tolerance);
        }
        if (typeof assertion.expected === "boolean") return cell.value === assertion.expected;
        return String(cell.value ?? "").trim().toLowerCase() === String(assertion.expected).trim().toLowerCase();
      }
      case "isFormula":
        return typeof cell.formula === "string" && cell.formula.trim().startsWith("=");
      case "usesFormula": {
        if (!cell.formula) return false;
        const used = formulaFunctions(cell.formula);
        return assertion.anyOf.some((fn) => used.includes(fn.toUpperCase()));
      }
      case "formulaReferences":
        return Boolean(cell.formula) && formulaReferencesRange(cell.formula, assertion.from, assertion.to);
      case "cellBold":
        return cell.bold === true;
      case "cellItalic":
        return cell.italic === true;
      case "cellUnderline":
        return cell.underline === true;
      case "cellFontName":
        return typeof cell.fontName === "string" && cell.fontName.trim().toLowerCase() === assertion.expected.trim().toLowerCase();
      case "cellFontSize":
        return typeof cell.fontSizePt === "number" && numbersEqual(cell.fontSizePt, assertion.expectedPt, 0.01);
      case "cellFontColorChanged": {
        if (!cell.fontColor) return false;
        const baseline = (assertion.from ?? "#000000").toLowerCase();
        return cell.fontColor.toLowerCase() !== baseline;
      }
      case "cellFillChanged": {
        if (!cell.fillColor) return false;
        const baseline = (assertion.from ?? "#ffffff").toLowerCase();
        return cell.fillColor.toLowerCase() !== baseline;
      }
      case "cellAlign":
        return cell.horizontalAlign === assertion.expected;
      case "numberFormat": {
        const fmt = cell.numberFormat;
        if (!fmt) return false;
        if (assertion.expected !== void 0 && fmt !== assertion.expected) return false;
        if (assertion.category === "percent" && !isPercentFormat(fmt)) return false;
        if (assertion.category === "currency" && !isCurrencyFormat(fmt)) return false;
        if (assertion.category === "date" && !isDateFormat(fmt)) return false;
        if (assertion.decimals !== void 0 && decimalPlaces(fmt) !== assertion.decimals) return false;
        return true;
      }
      case "cellMerged":
        return cell.merged === true;
      case "cellWrapped":
        return cell.wrapText === true;
      case "cellHasBorder":
        return cell.hasBorder === true;
      // Read as bold === false: an older readback without the field fails, never passes.
      case "cellNotBold":
        return cell.bold === false;
      case "cellUnderlineStyle":
        return cell.underlineStyle === assertion.expected;
      case "cellSubscript":
        return cell.subscript === true;
      case "cellSuperscript":
        return cell.superscript === true;
      case "cellFillFamily":
        return !!cell.fillColor && colorInFamily(cell.fillColor, assertion.family);
      case "cellFontColorFamily":
        return !!cell.fontColor && colorInFamily(cell.fontColor, assertion.family);
      case "cellBorderSides":
        return !!cell.borders && assertion.sides.every((s) => cell.borders[s] === true);
      case "cellVerticalAlign":
        return cell.verticalAlign === assertion.expected;
      case "cellIndent":
        return cell.indentLevel === assertion.expected && (assertion.align === void 0 || cell.horizontalAlign === assertion.align);
      default:
        return false;
    }
  });
}


export { activeSheet, evaluateExcelAssertion, formulaFunctions, formulaReferencesRange, parseRef };
