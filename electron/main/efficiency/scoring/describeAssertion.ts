// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

function humanKind(kind) {
  return kind.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
}
function describeExcelAssertion(a) {
  switch (a.kind) {
    case "cellValue":
      return `the result must be ${a.expected}`;
    case "cellNotEmpty":
      return "it must not be left empty";
    case "isFormula":
      return "it must be a formula, not a typed-in number";
    case "usesFormula":
      return `it must use ${a.anyOf.join(" or ")}`;
    case "formulaReferences":
      return `the formula must refer to ${a.from}:${a.to}`;
    case "cellBold":
      return "it must be bold";
    case "cellItalic":
      return "it must be italic";
    case "cellUnderline":
      return "it must be underlined";
    case "cellFontName":
      return `the font must be ${a.expected}`;
    case "cellFontSize":
      return `the font size must be ${a.expectedPt}`;
    case "cellFontColorChanged":
      return "the font colour must be changed";
    case "cellFillChanged":
      return "a background fill colour must be applied";
    case "cellAlign":
      return `it must be ${a.expected}-aligned`;
    case "numberFormat":
      return a.category ? `the number format must be ${a.category}` : `the number format must be ${a.expected}`;
    case "cellMerged":
      return "the cells must be merged";
    case "cellWrapped":
      return "Wrap Text must be on";
    case "cellHasBorder":
      return "borders must be applied";
    case "sheetFrozen":
      return a.rows ? `panes must be frozen at ${a.rows} row${a.rows === 1 ? "" : "s"}` : "panes must be frozen";
    case "hasAutoFilter":
      return "AutoFilter must be on";
    case "hasConditionalFormatting":
      return "conditional formatting must be applied";
    case "hasChart":
      return `a ${a.chartKind ?? ""} chart must exist`.replace("  ", " ");
    case "sheetOrientation":
      return `the page orientation must be ${a.expected}`;
    case "rowInserted":
      return `a new row must be inserted ${a.position} the right row`;
    case "columnInserted":
      return `a new column must be inserted ${a.position} the right column`;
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
      return `the underline must be ${a.expected === "double" ? "Double" : "Single"}`;
    case "cellSubscript":
      return "the text must be subscript";
    case "cellFillFamily":
      return `the fill must be ${a.family}`;
    case "cellFontColorFamily":
      return `the font colour must be ${a.family}`;
    case "cellBorderSides":
      return `a border is needed on the ${a.sides.join(" and ")}`;
    case "cellVerticalAlign":
      return `vertical alignment must be ${a.expected}`;
    case "cellIndent":
      return `indent must be ${a.expected}${a.align ? `, aligned ${a.align}` : ""}`;
    case "sheetMargin":
      return `the ${a.side} margin must be ${a.value}`;
    case "cellValuesMatch":
      return "every row must show the right result";
    case "headerPageNumber":
      return `a page number is needed in the ${a.section} section of the header`;
    case "cellSuperscript":
      return "the text must be superscript";
    case "rangeOutline":
      return `the outside border of the range must be ${a.style === "thick" ? "thick (Thick Box Border)" : a.style}`;
    case "sheetColumnWidth":
      return `the column width must be ${a.expected}`;
    case "sheetRowHeight":
      return `the row height must be ${a.expected}`;
    case "sheetZoom":
      return `the zoom must be ${a.expected}%`;
    case "sheetGridlines":
      return a.shown ? "gridlines must be shown" : "gridlines must be hidden";
    case "sheetPaperSize":
      return `the paper size must be ${a.expected === "a4" ? "A4" : a.expected[0].toUpperCase() + a.expected.slice(1)}`;
    case "sheetPrintArea":
      return `the print area must be ${a.from}:${a.to}`;
    case "sheetFitToPage":
      return `the sheet must be fitted to ${a.wide} page wide by ${a.tall} tall`;
    case "sheetPrintGridlines":
      return "gridlines must be set to print";
    default:
      return humanKind(a.kind);
  }
}


export { describeExcelAssertion };
