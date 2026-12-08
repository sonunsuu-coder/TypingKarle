// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { startCells } from "./excel-set-01";
import { text } from "./../../../examTiming";
var rows3 = [
  ["Register", "Paper", 25, 48.5],
  ["Ball Pen", "Writing", 120, 6.25],
  ["Stapler", "Office", 15, 85],
  ["File Cover", "Paper", 200, 4.75],
  ["Ink Pad", "Office", 12, 32.5],
  ["Marker", "Writing", 40, 18]
];
var startCells5 = {
  A1: "Item",
  B1: "Category",
  C1: "Quantity",
  D1: "Rate (Rs)",
  E1: "Amount (Rs)",
  F1: "Item (Capital)",
  ...Object.fromEntries(rows3.flatMap(([a, b, c, d], i) => {
    const r = i + 2;
    return [[`A${r}`, a], [`B${r}`, b], [`C${r}`, c], [`D${r}`, d]];
  }))
};
var amount = Object.fromEntries(rows3.map(([, , q, rate], i) => [`E${i + 2}`, Math.round(q * rate * 1e6) / 1e6]));
var upper = Object.fromEntries(rows3.map(([a], i) => [`F${i + 2}`, a.toUpperCase()]));
var excelRssbLdc04 = {
  id: "excel-rssb-ldc-04",
  label: "RSSB LDC \u2014 Excel Practice Paper 04 (Exam level)",
  language: "english",
  durationSec: 600,
  autoFitColumns: true,
  changedCellsZero: true,
  startCells: startCells5,
  startFormats: [
    { range: "A1:F1", bold: true },
    { range: "B2:B7", verticalAlign: "top" }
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
      selector: { type: "range", from: "A1", to: "F1" },
      assertions: [{ kind: "cellNotBold" }],
      text: { en: "Remove Bold effect on the text of the cell range A1:F1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:F1 \u0915\u0947 text \u0938\u0947 Bold effect \u0939\u091F\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q2",
      no: 2,
      marks: 1,
      selector: { type: "range", from: "A1", to: "F1" },
      assertions: [{ kind: "cellUnderlineStyle", expected: "double" }],
      text: { en: "Apply Double underline on the cell range A1:F1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:F1 \u092A\u0930 Double underline \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q3",
      no: 3,
      marks: 1,
      selector: { type: "range", from: "A3", to: "D3" },
      assertions: [{ kind: "cellSubscript" }],
      text: { en: "Apply subscript effect on the text of the cell range A3:D3.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A3:D3 \u0915\u0947 text \u092A\u0930 subscript effect \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q4",
      no: 4,
      marks: 1,
      selector: { type: "range", from: "A7", to: "D7" },
      assertions: [{ kind: "cellFillFamily", family: "green" }],
      text: { en: "Apply Green cell background color on the cell range A7:D7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A7:D7 \u092A\u0930 Green \u0930\u0902\u0917 \u0915\u093E cell background (Fill Color) \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q5",
      no: 5,
      marks: 1,
      selector: { type: "range", from: "A2", to: "D2" },
      assertions: [{ kind: "cellFontSize", expectedPt: 12 }],
      text: { en: "Change the font size to 12 on the text of the cell range A2:D2.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A2:D2 \u0915\u0947 text \u0915\u093E font size 12 \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q6",
      no: 6,
      marks: 1,
      selector: { type: "range", from: "A4", to: "D4" },
      assertions: [{ kind: "cellItalic" }],
      text: { en: "Apply Italic effect to the text of the cell range A4:D4.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A4:D4 \u0915\u0947 text \u092A\u0930 Italic effect \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q7",
      no: 7,
      marks: 1,
      selector: { type: "range", from: "A6", to: "D6" },
      assertions: [{ kind: "cellBorderSides", sides: ["top", "bottom"] }],
      text: { en: "Apply Top and Bottom Border to the cell range A6:D6.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A6:D6 \u092A\u0930 Top and Bottom Border \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q8",
      no: 8,
      marks: 1,
      selector: { type: "range", from: "C2", to: "C7" },
      assertions: [{ kind: "cellFontColorFamily", family: "red" }],
      text: { en: "Apply Font Color Red to the cell range C2:C7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C C2:C7 \u092A\u0930 Red \u0930\u0902\u0917 \u0915\u093E Font Color \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q9",
      no: 9,
      marks: 1,
      selector: { type: "range", from: "B2", to: "B7" },
      assertions: [{ kind: "cellVerticalAlign", expected: "bottom" }],
      text: { en: "Apply Bottom Align to the cell range B2:B7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C B2:B7 \u092A\u0930 Bottom Align \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q10",
      no: 10,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetOrientation", expected: "landscape" }],
      text: { en: "Set the Page Orientation to Landscape.", hi: "Page Orientation \u0915\u094B Landscape \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q11",
      no: 11,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetMargin", side: "left", value: 1.5 }, { kind: "sheetMargin", side: "footer", value: 2 }],
      text: { en: "Set the Page Left Margin to 1.5 and Footer Margin to 2.", hi: "Page \u0915\u093E Left Margin 1.5 \u0914\u0930 Footer Margin 2 \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q12",
      no: 12,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "headerPageNumber", section: "left" }],
      text: { en: "Insert Page number in the Left Section of the Page Header.", hi: "Page Header \u0915\u0947 Left Section \u092E\u0947\u0902 Page number \u0921\u093E\u0932\u0947\u0902\u0964" }
    },
    {
      id: "q13",
      no: 13,
      marks: 3,
      selector: { type: "range", from: "D2", to: "D7" },
      assertions: [{ kind: "numberFormat", decimals: 2 }],
      text: { en: "Apply Number format with 2 decimal places to the cell range D2:D7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C D2:D7 \u092A\u0930 2 decimal places \u0935\u093E\u0932\u093E Number format \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q14",
      no: 14,
      marks: 4,
      selector: { type: "range", from: "E2", to: "E7" },
      assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: amount }],
      text: { en: "Using the appropriate function / formula, calculate the Amount in the cell range E2:E7. [Amount = Quantity x Rate]", hi: "\u0909\u091A\u093F\u0924 function / formula \u0938\u0947 \u0938\u0947\u0932 \u0930\u0947\u0902\u091C E2:E7 \u092E\u0947\u0902 Amount \u0928\u093F\u0915\u093E\u0932\u0947\u0902\u0964 [Amount = Quantity x Rate]" }
    },
    {
      id: "q15",
      no: 15,
      marks: 4,
      selector: { type: "range", from: "F2", to: "F7" },
      assertions: [{ kind: "usesFormula", anyOf: ["UPPER"] }, { kind: "cellValuesMatch", expected: upper }],
      text: { en: 'Using the appropriate function / formula in the cell range F2:F7, display the text of the column "Item" in capital letters (uppercase).', hi: '\u0938\u0947\u0932 \u0930\u0947\u0902\u091C F2:F7 \u092E\u0947\u0902 \u0909\u091A\u093F\u0924 function / formula \u0938\u0947 "Item" \u0915\u0949\u0932\u092E \u0915\u093E text capital letters (uppercase) \u092E\u0947\u0902 \u0926\u093F\u0916\u093E\u090F\u0901\u0964' }
    }
  ]
};


export { excelRssbLdc04 };
