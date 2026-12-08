// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { startCells } from "./excel-set-01";
import { text } from "./../../../examTiming";
var rows5 = [
  ["April", 412, 7.5],
  ["May", 538, 7.5],
  ["June", 601, 8],
  ["July", 476, 8],
  ["August", 455, 8],
  ["September", 389, 8.25]
];
var startCells7 = {
  A1: "Month",
  B1: "Units Used",
  C1: "Rate (Rs)",
  D1: "Bill (Rs)",
  E1: "*",
  A8: "Total Units",
  A10: "* Rate per unit",
  ...Object.fromEntries(rows5.flatMap(([m, u, r], i) => {
    const row = i + 2;
    return [[`A${row}`, m], [`B${row}`, u], [`C${row}`, r]];
  }))
};
var bill = Object.fromEntries(rows5.map(([, u, r], i) => [`D${i + 2}`, Math.round(u * r * 1e6) / 1e6]));
var totalUnits = rows5.reduce((n, [, u]) => n + u, 0);
var excelRssbLdc06 = {
  id: "excel-rssb-ldc-06",
  label: "RSSB LDC \u2014 Excel Practice Paper 06 (Page setup and view)",
  language: "english",
  durationSec: 600,
  autoFitColumns: true,
  changedCellsZero: true,
  startCells: startCells7,
  instructions: [
    { en: "The given cells must not be changed or deleted: a task on a changed cell earns no marks, even if it was done right.", hi: "\u0926\u093F\u090F \u0917\u090F cells \u092E\u0947\u0902 \u092C\u0926\u0932\u093E\u0935 \u092F\u093E delete \u0928 \u0915\u0930\u0947\u0902: \u092C\u0926\u0932\u0947 \u0917\u090F cell \u092A\u0930 \u0915\u093F\u090F \u0917\u090F \u0938\u0939\u0940 task \u0915\u0947 \u092D\u0940 \u0905\u0902\u0915 \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u0947\u0902\u0917\u0947\u0964" },
    { en: "In the blank cells, work only with a formula or function.", hi: "\u0916\u093E\u0932\u0940 cells \u092E\u0947\u0902 \u0915\u0947\u0935\u0932 formula \u092F\u093E function \u0938\u0947 \u0917\u0923\u0928\u093E \u0915\u0930\u0947\u0902\u0964" }
  ],
  questions: [
    {
      id: "q1",
      no: 1,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetZoom", expected: 120 }],
      text: { en: "Set the Zoom of the sheet to 120%.", hi: "\u0936\u0940\u091F \u0915\u093E Zoom 120% \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q2",
      no: 2,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetGridlines", shown: false }],
      text: { en: "Hide the Gridlines of the sheet (View tab).", hi: "\u0936\u0940\u091F \u0915\u0940 Gridlines \u091B\u093F\u092A\u093E\u090F\u0901 (View \u091F\u0948\u092C)\u0964" }
    },
    {
      id: "q3",
      no: 3,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetPaperSize", expected: "legal" }],
      text: { en: "Set the Paper Size to Legal.", hi: "Paper Size \u0915\u094B Legal \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q4",
      no: 4,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetPrintGridlines" }],
      text: { en: "Set the Gridlines to print (Page Layout > Sheet Options).", hi: "Gridlines \u0915\u094B print \u0939\u094B\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0938\u0947\u091F \u0915\u0930\u0947\u0902 (Page Layout > Sheet Options)\u0964" }
    },
    {
      id: "q5",
      no: 5,
      marks: 1,
      selector: { type: "cell", ref: "E1" },
      assertions: [{ kind: "cellSuperscript" }],
      text: { en: "Apply Superscript effect on the text of the cell E1.", hi: "\u0938\u0947\u0932 E1 \u0915\u0947 text \u092A\u0930 Superscript effect \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q6",
      no: 6,
      marks: 1,
      selector: { type: "range", from: "A1", to: "C7" },
      assertions: [{ kind: "rangeOutline", style: "thick" }],
      text: { en: "Apply Thick Box Border (Thick Outside Borders) to the cell range A1:C7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:C7 \u092A\u0930 Thick Box Border (Thick Outside Borders) \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q7",
      no: 7,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetColumnWidth", anchor: { by: "header", value: "Month" }, expected: 15 }],
      text: { en: 'Set the Column Width of the column "Month" to exactly 15.', hi: '"Month" \u0915\u0949\u0932\u092E \u0915\u0940 Column Width \u0920\u0940\u0915 15 \u0915\u0930\u0947\u0902\u0964' }
    },
    {
      id: "q8",
      no: 8,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetRowHeight", anchor: { by: "value", col: "A", value: "Month" }, expected: 30 }],
      text: { en: "Set the Row Height of row 1 to exactly 30.", hi: "\u092A\u0902\u0915\u094D\u0924\u093F 1 \u0915\u0940 Row Height \u0920\u0940\u0915 30 \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q9",
      no: 9,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetOrientation", expected: "landscape" }],
      text: { en: "Set the Page Orientation to Landscape.", hi: "Page Orientation \u0915\u094B Landscape \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q10",
      no: 10,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetFitToPage", wide: 1, tall: 1 }],
      text: { en: "Scale the sheet to Fit to 1 page wide by 1 tall (Page Setup).", hi: "Page Setup \u092E\u0947\u0902 \u0936\u0940\u091F \u0915\u094B 1 page wide by 1 tall \u092E\u0947\u0902 Fit \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q11",
      no: 11,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetPrintArea", from: "A1", to: "D8" }],
      text: { en: "Set the Print Area to the cell range A1:D8.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:D8 \u0915\u094B Print Area \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q12",
      no: 12,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "headerPageNumber", section: "right" }],
      text: { en: "Insert Page number in the Right Section of the Page Header.", hi: "Page Header \u0915\u0947 Right Section \u092E\u0947\u0902 Page number \u0921\u093E\u0932\u0947\u0902\u0964" }
    },
    {
      id: "q13",
      no: 13,
      marks: 3,
      selector: { type: "range", from: "C2", to: "C7" },
      assertions: [{ kind: "numberFormat", decimals: 2 }],
      text: { en: "Apply Number format with 2 decimal places to the cell range C2:C7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C C2:C7 \u092A\u0930 2 decimal places \u0935\u093E\u0932\u093E Number format \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q14",
      no: 14,
      marks: 4,
      selector: { type: "range", from: "D2", to: "D7" },
      assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: bill }],
      text: { en: "Using the appropriate function / formula, calculate the Bill in the cell range D2:D7. [Bill = Units Used x Rate]", hi: "\u0909\u091A\u093F\u0924 function / formula \u0938\u0947 \u0938\u0947\u0932 \u0930\u0947\u0902\u091C D2:D7 \u092E\u0947\u0902 Bill \u0928\u093F\u0915\u093E\u0932\u0947\u0902\u0964 [Bill = Units Used x Rate]" }
    },
    {
      id: "q15",
      no: 15,
      marks: 4,
      selector: { type: "cell", ref: "B8" },
      assertions: [{ kind: "usesFormula", anyOf: ["SUM"] }, { kind: "cellValue", expected: totalUnits }],
      text: { en: "Using the SUM function in the cell B8, calculate the Total Units of all six months.", hi: "\u0938\u0947\u0932 B8 \u092E\u0947\u0902 SUM function \u0938\u0947 \u0938\u092D\u0940 \u091B\u0939 \u092E\u0939\u0940\u0928\u094B\u0902 \u0915\u0940 Total Units \u0928\u093F\u0915\u093E\u0932\u0947\u0902\u0964" }
    }
  ]
};


export { excelRssbLdc06 };
