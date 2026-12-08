// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { startCells } from "./excel-set-01";
import { text } from "./../../../examTiming";
var rows = [
  ["Ramesh", "JAIPUR", "AJMER", 135, 2.5, 450],
  ["Sunita", "KOTA", "BUNDI", 36, 0.75, 120],
  ["Arjun", "UDAIPUR", "CHITTORGARH", 112, 2, 380],
  ["Meena", "BIKANER", "NAGAUR", 113, 2.25, 400],
  ["Imran", "JODHPUR", "PALI", 72, 1.5, 260],
  ["Kavita", "SIKAR", "JHUNJHUNU", 70, 1.25, 240]
];
var startCells3 = {
  A1: "Traveller",
  B1: "Starting Point",
  C1: "Destination",
  D1: "Distance (km)",
  E1: "Time (hours)",
  F1: "Speed (km/h)",
  G1: "Fare (Rs)",
  H1: "Starting Point (lowercase)",
  ...Object.fromEntries(rows.flatMap(([a, b, c, d, e, g], i) => {
    const r = i + 2;
    return [[`A${r}`, a], [`B${r}`, b], [`C${r}`, c], [`D${r}`, d], [`E${r}`, e], [`G${r}`, g]];
  }))
};
var speed = Object.fromEntries(rows.map(([, , , d, e], i) => [`F${i + 2}`, Math.round(d / e * 1e6) / 1e6]));
var lower = Object.fromEntries(rows.map(([, b], i) => [`H${i + 2}`, b.toLowerCase()]));
var excelRssbLdc02 = {
  id: "excel-rssb-ldc-02",
  label: "RSSB LDC \u2014 Excel Efficiency Paper (English)",
  language: "english",
  durationSec: 600,
  autoFitColumns: true,
  changedCellsZero: true,
  startCells: startCells3,
  startFormats: [
    { range: "A1:H1", bold: true },
    { range: "B2:B6", verticalAlign: "top" }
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
      selector: { type: "range", from: "A1", to: "H1" },
      assertions: [{ kind: "cellUnderlineStyle", expected: "double" }],
      text: { en: "Apply Double underline on the cell range A1:H1." }
    },
    {
      id: "q2",
      no: 2,
      marks: 1,
      selector: { type: "range", from: "A4", to: "E4" },
      assertions: [{ kind: "cellSubscript" }],
      text: { en: "Apply subscript effect on the text of the cell range A4:E4." }
    },
    {
      id: "q3",
      no: 3,
      marks: 1,
      selector: { type: "range", from: "A7", to: "E7" },
      assertions: [{ kind: "cellFillFamily", family: "purple" }],
      text: { en: "Apply Purple cell background color on the cell range A7:E7." }
    },
    {
      id: "q4",
      no: 4,
      marks: 1,
      selector: { type: "range", from: "A1", to: "H1" },
      assertions: [{ kind: "cellNotBold" }],
      text: { en: "Remove Bold effect on the text of the cell range A1:H1." }
    },
    {
      id: "q5",
      no: 5,
      marks: 1,
      selector: { type: "range", from: "A2", to: "E2" },
      assertions: [{ kind: "cellFontSize", expectedPt: 12 }],
      text: { en: "Change the font size to 12 on the text of the cell range A2:E2." }
    },
    {
      id: "q6",
      no: 6,
      marks: 1,
      selector: { type: "range", from: "A3", to: "E3" },
      assertions: [{ kind: "cellItalic" }],
      text: { en: "Apply Italic effect to the text of the cell range A3:E3." }
    },
    {
      id: "q7",
      no: 7,
      marks: 1,
      selector: { type: "range", from: "A5", to: "E5" },
      assertions: [{ kind: "cellBorderSides", sides: ["top", "bottom"] }],
      text: { en: "Apply Top and Bottom Border to the cell range A5:E5." }
    },
    {
      id: "q8",
      no: 8,
      marks: 1,
      selector: { type: "range", from: "G2", to: "G6" },
      assertions: [{ kind: "cellFontColorFamily", family: "blue" }],
      text: { en: "Apply Font Color Blue to the cell range G2:G6." }
    },
    {
      id: "q9",
      no: 9,
      marks: 1,
      selector: { type: "range", from: "B2", to: "B6" },
      assertions: [{ kind: "cellVerticalAlign", expected: "bottom" }],
      text: { en: "Apply Bottom Align to the cell range B2:B6." }
    },
    {
      id: "q10",
      no: 10,
      marks: 1,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetOrientation", expected: "landscape" }],
      text: { en: "Set the Page Orientation to Landscape." }
    },
    {
      id: "q11",
      no: 11,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetMargin", side: "top", value: 2.2 }, { kind: "sheetMargin", side: "header", value: 3 }],
      text: { en: "Set the Page Top Margin to 2.2 and Header Margin to 3." }
    },
    {
      id: "q12",
      no: 12,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "headerPageNumber", section: "right" }],
      text: { en: "Insert Page number in the Right Section of the Page Header." }
    },
    {
      id: "q13",
      no: 13,
      marks: 3,
      selector: { type: "range", from: "A2", to: "A7" },
      assertions: [{ kind: "cellIndent", expected: 1, align: "right" }],
      text: { en: "Apply Right Indent value 1 on the text of the cell range A2:A7." }
    },
    {
      id: "q14",
      no: 14,
      marks: 4,
      selector: { type: "range", from: "F2", to: "F7" },
      assertions: [{ kind: "isFormula" }, { kind: "cellValuesMatch", expected: speed }],
      text: { en: "Using the appropriate function / formula, calculate the Speed in the cell range F2:F7. [Speed = Distance/Time]" }
    },
    {
      id: "q15",
      no: 15,
      marks: 4,
      selector: { type: "range", from: "H2", to: "H7" },
      assertions: [{ kind: "usesFormula", anyOf: ["LOWER"] }, { kind: "cellValuesMatch", expected: lower }],
      text: { en: 'Using the appropriate function / formula in the cell range H2:H7, display the text of the column "Starting Point" in lowercase.' }
    }
  ]
};


export { excelRssbLdc02, rows };
