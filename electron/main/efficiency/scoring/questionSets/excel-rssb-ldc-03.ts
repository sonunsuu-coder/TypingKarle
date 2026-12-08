// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { startCells } from "./excel-set-01";
import { text } from "./../../../examTiming";
import { rows } from "./excel-rssb-ldc-02";
var rows2 = [
  [101, "Anita Sharma", 78, 65, 82],
  [102, "Rahul Meena", 56, 71, 64],
  [103, "Pooja Saini", 88, 79, 91],
  [104, "Vikram Singh", 45, 58, 52],
  [105, "Neha Jain", 67, 84, 73],
  [106, "Suresh Kumar", 72, 60, 69]
];
var startCells4 = {
  A1: "Roll No",
  B1: "Student Name",
  C1: "Hindi",
  D1: "English",
  E1: "Maths",
  F1: "Total",
  G1: "Average",
  ...Object.fromEntries(rows2.flatMap(([roll, name, h, e, m], i) => {
    const r = i + 2;
    return [[`A${r}`, roll], [`B${r}`, name], [`C${r}`, h], [`D${r}`, e], [`E${r}`, m]];
  }))
};
var total = Object.fromEntries(rows2.map(([, , h, e, m], i) => [`F${i + 2}`, h + e + m]));
var average = Object.fromEntries(rows2.map(([, , h, e, m], i) => [`G${i + 2}`, Math.round((h + e + m) / 3 * 1e6) / 1e6]));
var excelRssbLdc03 = {
  id: "excel-rssb-ldc-03",
  label: "RSSB LDC \u2014 Excel Practice Paper 03 (Easy)",
  language: "english",
  durationSec: 600,
  autoFitColumns: true,
  changedCellsZero: true,
  startCells: startCells4,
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
      assertions: [{ kind: "cellBold" }],
      text: { en: "Apply Bold effect on the text of the cell range A1:G1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u0915\u0947 text \u092A\u0930 Bold effect \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q2",
      no: 2,
      marks: 1,
      selector: { type: "range", from: "A1", to: "G1" },
      assertions: [{ kind: "cellFillFamily", family: "yellow" }],
      text: { en: "Apply Yellow cell background color on the cell range A1:G1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u092A\u0930 Yellow \u0930\u0902\u0917 \u0915\u093E cell background (Fill Color) \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q3",
      no: 3,
      marks: 1,
      selector: { type: "range", from: "B2", to: "B7" },
      assertions: [{ kind: "cellItalic" }],
      text: { en: "Apply Italic effect to the text of the cell range B2:B7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C B2:B7 \u0915\u0947 text \u092A\u0930 Italic effect \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q4",
      no: 4,
      marks: 1,
      selector: { type: "range", from: "A1", to: "G1" },
      assertions: [{ kind: "cellFontSize", expectedPt: 14 }],
      text: { en: "Change the font size to 14 on the text of the cell range A1:G1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u0915\u0947 text \u0915\u093E font size 14 \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q5",
      no: 5,
      marks: 1,
      selector: { type: "range", from: "A2", to: "A7" },
      assertions: [{ kind: "cellAlign", expected: "center" }],
      text: { en: "Apply Center alignment to the cell range A2:A7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A2:A7 \u092A\u0930 Center alignment \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q6",
      no: 6,
      marks: 1,
      selector: { type: "range", from: "C2", to: "E7" },
      assertions: [{ kind: "cellFontColorFamily", family: "blue" }],
      text: { en: "Apply Font Color Blue to the cell range C2:E7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C C2:E7 \u092A\u0930 Blue \u0930\u0902\u0917 \u0915\u093E Font Color \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q7",
      no: 7,
      marks: 1,
      selector: { type: "range", from: "A1", to: "E7" },
      assertions: [{ kind: "cellHasBorder" }],
      text: { en: "Apply All Borders to the cell range A1:E7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:E7 \u092A\u0930 All Borders \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q8",
      no: 8,
      marks: 1,
      selector: { type: "range", from: "A1", to: "G1" },
      assertions: [{ kind: "cellWrapped" }],
      text: { en: "Apply Wrap Text to the cell range A1:G1.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G1 \u092A\u0930 Wrap Text \u0932\u0917\u093E\u090F\u0901\u0964" }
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
      assertions: [{ kind: "sheetMargin", side: "top", value: 2 }],
      text: { en: "Set the Page Top Margin to 2.", hi: "Page \u0915\u093E Top Margin 2 \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q11",
      no: 11,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "headerPageNumber", section: "center" }],
      text: { en: "Insert Page number in the Center Section of the Page Header.", hi: "Page Header \u0915\u0947 Center Section \u092E\u0947\u0902 Page number \u0921\u093E\u0932\u0947\u0902\u0964" }
    },
    {
      id: "q12",
      no: 12,
      marks: 2,
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetFrozen", rows: 1 }],
      text: { en: "Freeze the Top Row of the sheet.", hi: "\u0936\u0940\u091F \u0915\u0940 Top Row \u0915\u094B Freeze \u0915\u0930\u0947\u0902\u0964" }
    },
    {
      id: "q13",
      no: 13,
      marks: 3,
      selector: { type: "sheet" },
      assertions: [{ kind: "hasAutoFilter" }],
      text: { en: "Apply Filter to the data in the cell range A1:G7.", hi: "\u0938\u0947\u0932 \u0930\u0947\u0902\u091C A1:G7 \u0915\u0947 data \u092A\u0930 Filter \u0932\u0917\u093E\u090F\u0901\u0964" }
    },
    {
      id: "q14",
      no: 14,
      marks: 4,
      selector: { type: "range", from: "F2", to: "F7" },
      assertions: [{ kind: "usesFormula", anyOf: ["SUM"] }, { kind: "cellValuesMatch", expected: total }],
      text: { en: "Using the SUM function, calculate the Total of Hindi, English and Maths in the cell range F2:F7.", hi: "SUM function \u0938\u0947 \u0938\u0947\u0932 \u0930\u0947\u0902\u091C F2:F7 \u092E\u0947\u0902 Hindi, English \u0914\u0930 Maths \u0915\u093E Total \u0928\u093F\u0915\u093E\u0932\u0947\u0902\u0964" }
    },
    {
      id: "q15",
      no: 15,
      marks: 4,
      selector: { type: "range", from: "G2", to: "G7" },
      assertions: [{ kind: "usesFormula", anyOf: ["AVERAGE"] }, { kind: "cellValuesMatch", expected: average }],
      text: { en: "Using the AVERAGE function, calculate the Average of Hindi, English and Maths in the cell range G2:G7.", hi: "AVERAGE function \u0938\u0947 \u0938\u0947\u0932 \u0930\u0947\u0902\u091C G2:G7 \u092E\u0947\u0902 Hindi, English \u0914\u0930 Maths \u0915\u093E Average \u0928\u093F\u0915\u093E\u0932\u0947\u0902\u0964" }
    }
  ]
};


export { excelRssbLdc03, total };
