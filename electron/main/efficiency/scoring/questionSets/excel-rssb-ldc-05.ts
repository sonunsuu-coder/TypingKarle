// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { startCells } from "./excel-set-01";
import { text } from "./../../../examTiming";
import { rows } from "./excel-rssb-ldc-02";
var rows4 = [
  ["Kamla Devi", "Accounts", 32e3, 3e3],
  ["Mohan Lal", "Stores", 28500, 2500],
  ["Farida Khan", "Accounts", 41e3, 3500],
  ["Ravi Verma", "Establishment", 36500, 3e3],
  ["Geeta Kumari", "Accounts", 25500, 2e3],
  ["Harish Joshi", "Stores", 47e3, 4e3]
];
var startCells6 = {
  A1: "Employee",
  B1: "Section",
  C1: "Basic Pay",
  D1: "Allowance",
  E1: "DA (42%)",
  F1: "Gross Pay",
  G1: "Grade",
  A9: "Employees in Accounts",
  ...Object.fromEntries(rows4.flatMap(([a, b, c, d], i) => {
    const r = i + 2;
    return [[`A${r}`, a], [`B${r}`, b], [`C${r}`, c], [`D${r}`, d]];
  }))
};
var r6 = (n) => Math.round(n * 1e6) / 1e6;
var da = Object.fromEntries(rows4.map(([, , basic], i) => [`E${i + 2}`, r6(basic * 0.42)]));
var gross = Object.fromEntries(rows4.map(([, , basic, allow], i) => [`F${i + 2}`, r6(basic + allow + basic * 0.42)]));
var grade = Object.fromEntries(rows4.map(([, , basic, allow], i) => [`G${i + 2}`, basic + allow + basic * 0.42 >= 5e4 ? "A" : "B"]));
var inAccounts = rows4.filter(([, s]) => s === "Accounts").length;
var excelRssbLdc05 = {
  id: "excel-rssb-ldc-05",
  label: "RSSB LDC \u2014 Excel Practice Paper 05 (Hard)",
  language: "english",
  durationSec: 600,
  autoFitColumns: true,
  changedCellsZero: true,
  startCells: startCells6,
  startFormats: [
    { range: "A1:G1", bold: true }
  ],
  instructions: [
    { en: "The given cells must not be changed or deleted: a task on a changed cell earns no marks, even if it was done right.", hi: "\u0926\u093F\u090F \u0917\u090F cells \u092E\u0947\u0902 \u092C\u0926\u0932\u093E\u0935 \u092F\u093E delete \u0928 \u0915\u0930\u0947\u0902: \u092C\u0926\u0932\u0947 \u0917\u090F cell \u092A\u0930 \u0915\u093F\u090F \u0917\u090F \u0938\u0939\u0940 task \u0915\u0947 \u092D\u0940 \u0905\u0902\u0915 \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u0947\u0902\u0917\u0947\u0964" },
    { en: "In the blank cells, work only with a formula or function.", hi: "\u0916\u093E\u0932\u0940 cells \u092E\u0947\u0902 \u0915\u0947\u0935\u0932 formula \u092F\u093E function \u0938\u0947 \u0917\u0923\u0928\u093E \u0915\u0930\u0947\u0902\u0964" }
  ],
  questions: [
    {
      id: "q1",
      no: 1,
      marks: 1,
      selector: { type: "range", from: "A1", to: "G1" },
      assertions: [{ kind: "cellFontName", expected: "Times New Roman" }],
      text: { en: "Change the font of the cell range A1:G1 to Times New Roman.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u0915\u093E font Times New Roman \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q2",
      no: 2,
      marks: 1,
      selector: { type: "range", from: "A1", to: "G1" },
      assertions: [{ kind: "cellFillFamily", family: "purple" }],
      text: { en: "Apply Purple cell background color on the cell range A1:G1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u092A\u0930 Purple \u0930\u0902\u0917 \u0915\u093E cell background (Fill Color) \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q3",
      no: 3,
      marks: 1,
      selector: { type: "range", from: "A1", to: "G1" },
      assertions: [{ kind: "cellFontColorFamily", family: "white" }],
      text: { en: "Apply Font Color White to the cell range A1:G1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u092A\u0930 White \u0930\u0902\u0917 \u0915\u093E Font Color \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q4",
      no: 4,
      marks: 1,
      selector: { type: "range", from: "C2", to: "D7" },
      assertions: [{ kind: "numberFormat", category: "currency" }],
      text: { en: "Apply Currency format to the cell range C2:D7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C C2:D7 \u092A\u0930 Currency format \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q5",
      no: 5,
      marks: 1,
      selector: { type: "range", from: "B2", to: "B7" },
      assertions: [{ kind: "cellIndent", expected: 2, align: "left" }],
      text: { en: "Apply Left Indent value 2 on the text of the cell range B2:B7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C B2:B7 \u0915\u0947 text \u092A\u0930 Left Indent value 2 \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q6",
      no: 6,
      marks: 1,
      selector: { type: "range", from: "A1", to: "G1" },
      assertions: [{ kind: "cellVerticalAlign", expected: "center" }],
      text: { en: "Apply Middle Align to the cell range A1:G1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u092A\u0930 Middle Align \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q7",
      no: 7,
      marks: 1,
      selector: { type: "range", from: "A2", to: "D7" },
      assertions: [{ kind: "cellHasBorder" }],
      text: { en: "Apply All Borders to the cell range A2:D7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A2:D7 \u092A\u0930 All Borders \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q8",
      no: 8,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "columnHidden", anchor: { by: "header", value: "Allowance" } }],
      text: { en: 'Hide the column "Allowance".', hi: '"Allowance" \u0915\u0949\u0932\u092E \u0915\u094B Hide \u0915\u0930\u0947\u0902\u0964' }
    },
    {
      id: "q9",
      no: 9,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetFrozen", rows: 1, cols: 1 }],
      text: { en: "Freeze the first row and the first column together (Freeze Panes at B2).", hi: "\u092A\u0939\u0932\u0940 row \u0914\u0930 \u092A\u0939\u0932\u093E column \u090F\u0915 \u0938\u093E\u0925 Freeze \u0915\u0930\u0947\u0902 (B2 \u092A\u0930 Freeze Panes)\u0964" }
    },
    {
      id: "q10",
      no: 10,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetMargin", side: "bottom", value: 2.5 }],
      text: { en: "Set the Page Bottom Margin to 2.5.", hi: "Page \u0915\u093E Bottom Margin 2.5 \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q11",
      no: 11,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetMargin", side: "header", value: 1.5 }, { kind: "sheetMargin", side: "footer", value: 1.5 }],
      text: { en: "Set the Page Header Margin and Footer Margin to 1.5.", hi: "Page \u0915\u093E Header Margin \u0914\u0930 Footer Margin 1.5 \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q12",
      no: 12,
      marks: 2,
      selector: { type: "range", from: "E2", to: "E7" },
      assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: da }],
      text: { en: "Using a formula, calculate DA in the cell range E2:E7 as 42% of the Basic Pay.", hi: "formula \u0938\u0947 \u0938\u0947\u0932 \u0930\u0947\u0902\u091C E2:E7 \u092E\u0947\u0902 DA \u0928\u093F\u0915\u093E\u0932\u0947\u0902, \u091C\u094B Basic Pay \u0915\u093E 42% \u0939\u0948\u0964" }
    },
    {
      id: "q13",
      no: 13,
      marks: 3,
      selector: { type: "range", from: "F2", to: "F7" },
      assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: gross }],
      text: { en: "Using the appropriate function / formula, calculate the Gross Pay in the cell range F2:F7. [Gross Pay = Basic Pay + Allowance + DA]", hi: "\u0909\u091A\u093F\u0924 function / formula \u0938\u0947 \u0938\u0947\u0932 \u0930\u0947\u0902\u091C F2:F7 \u092E\u0947\u0902 Gross Pay \u0928\u093F\u0915\u093E\u0932\u0947\u0902\u0964 [Gross Pay = Basic Pay + Allowance + DA]" }
    },
    {
      id: "q14",
      no: 14,
      marks: 4,
      selector: { type: "range", from: "G2", to: "G7" },
      assertions: [{ kind: "usesFormula", anyOf: ["IF"] }, { kind: "cellValuesMatch", expected: grade }],
      text: { en: 'Using the IF function in the cell range G2:G7, show Grade "A" when the Gross Pay is 50000 or more, otherwise "B".', hi: '\u0938\u0947\u0932 \u0930\u0947\u0902\u091C G2:G7 \u092E\u0947\u0902 IF function \u0938\u0947 Grade \u0926\u093F\u0916\u093E\u090F\u0901: Gross Pay 50000 \u092F\u093E \u0909\u0938\u0938\u0947 \u0905\u0927\u093F\u0915 \u0939\u094B \u0924\u094B "A", \u0928\u0939\u0940\u0902 \u0924\u094B "B"\u0964' }
    },
    {
      id: "q15",
      no: 15,
      marks: 4,
      selector: { type: "range", from: "B9", to: "B9" },
      assertions: [{ kind: "usesFormula", anyOf: ["COUNTIF"] }, { kind: "cellValue", expected: inAccounts }],
      text: { en: 'Using the COUNTIF function in the cell B9, count how many employees are in the "Accounts" section.', hi: '\u0938\u0947\u0932 B9 \u092E\u0947\u0902 COUNTIF function \u0938\u0947 \u0917\u093F\u0928\u0947\u0902 \u0915\u093F "Accounts" section \u092E\u0947\u0902 \u0915\u093F\u0924\u0928\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0939\u0948\u0902\u0964' }
    }
  ]
};


export { excelRssbLdc05 };
