// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { text } from "./../../../examTiming";
import { rows } from "./excel-rssb-ldc-02";
var startCells = {
  A1: "Employee",
  B1: "Department",
  C1: "Basic Pay",
  D1: "Allowance",
  E1: "Total",
  A2: "Anil Kumar",
  B2: "Accounts",
  C2: 24e3,
  D2: 4800,
  A3: "Priya Sharma",
  B3: "Administration",
  C3: 31e3,
  D3: 6200,
  A4: "Ravi Verma",
  B4: "Accounts",
  C4: 27500,
  D4: 5500,
  A5: "Sunita Devi",
  B5: "Stores",
  C5: 22e3,
  D5: 4400,
  A6: "Manoj Singh",
  B6: "Administration",
  C6: 35e3,
  D6: 7e3,
  A8: "Total Basic Pay",
  A9: "Average Basic Pay",
  // "Highest BASIC PAY", not "Highest Total". The label used to read "Highest Total"
  // while q4 asks for the highest Basic Pay — so a candidate reading the sheet was
  // told one thing and a candidate reading the task another. Following the label
  // means MAX over the Total column, where only E2 has a value, giving 28800 instead
  // of 35000 and a mark lost to our wording rather than their skill. Reported from
  // real testing.
  A10: "Highest Basic Pay",
  A11: "Employees above 25000"
};
var excelSet01 = {
  id: "excel-set-01",
  label: "Excel Efficiency Test 1 \u2014 Salary Sheet",
  language: "english",
  durationSec: 600,
  startCells,
  // Our own paper, and nothing in it asks for column widths -- so a candidate who
  // cannot read "Administration" is fighting the sheet, not the exercise. The real
  // exam replicas (excel-rssb-ldc-01) deliberately leave this off: that paper's own
  // preamble tells the candidate to AutoFit, and doing it for them would remove a task.
  autoFitColumns: true,
  questions: [
    {
      id: "q1",
      no: 1,
      marks: 3,
      text: { en: "In cell E2, use a formula to add Basic Pay and Allowance, so E2 shows the total pay." },
      selector: { type: "cell", ref: "E2" },
      // Any formula is accepted (=C2+D2 and =SUM(C2:D2) are equally correct), but it
      // must BE a formula -- typing 28800 by hand should not earn the mark.
      assertions: [{ kind: "isFormula" }, { kind: "cellValue", expected: 28800 }]
    },
    {
      id: "q2",
      no: 2,
      marks: 3,
      text: { en: "In cell B8, use the SUM function to total all Basic Pay values (C2:C6)." },
      selector: { type: "cell", ref: "B8" },
      assertions: [
        { kind: "usesFormula", anyOf: ["SUM"] },
        { kind: "formulaReferences", from: "C2", to: "C6" },
        { kind: "cellValue", expected: 139500 }
      ]
    },
    {
      id: "q3",
      no: 3,
      marks: 3,
      text: { en: "In cell B9, use the AVERAGE function to find the average Basic Pay (C2:C6)." },
      selector: { type: "cell", ref: "B9" },
      assertions: [
        { kind: "usesFormula", anyOf: ["AVERAGE"] },
        { kind: "cellValue", expected: 27900 }
      ]
    },
    {
      id: "q4",
      no: 4,
      marks: 3,
      text: { en: "In cell B10, use the MAX function to find the highest Basic Pay (C2:C6)." },
      selector: { type: "cell", ref: "B10" },
      assertions: [
        { kind: "usesFormula", anyOf: ["MAX"] },
        { kind: "cellValue", expected: 35e3 }
      ]
    },
    {
      id: "q5",
      no: 5,
      marks: 3,
      text: { en: "In cell B11, use COUNTIF to count how many employees have Basic Pay above 25000." },
      selector: { type: "cell", ref: "B11" },
      assertions: [
        { kind: "usesFormula", anyOf: ["COUNTIF", "COUNTIFS"] },
        { kind: "cellValue", expected: 3 }
      ]
    },
    {
      id: "q6",
      no: 6,
      marks: 3,
      text: { en: "Make the heading row (A1 to E1) bold." },
      selector: { type: "range", from: "A1", to: "E1" },
      assertions: [{ kind: "cellBold" }]
    },
    {
      id: "q7",
      no: 7,
      marks: 3,
      text: { en: "Centre-align the heading row (A1 to E1)." },
      selector: { type: "range", from: "A1", to: "E1" },
      assertions: [{ kind: "cellAlign", expected: "center" }]
    },
    {
      id: "q8",
      no: 8,
      marks: 3,
      text: { en: "Apply a background fill colour of your choice to the heading row (A1 to E1)." },
      selector: { type: "range", from: "A1", to: "E1" },
      assertions: [{ kind: "cellFillChanged" }]
    },
    {
      id: "q9",
      no: 9,
      marks: 3,
      text: { en: "Format the Basic Pay column (C2 to C6) as Currency." },
      selector: { type: "range", from: "C2", to: "C6" },
      assertions: [{ kind: "numberFormat", category: "currency" }]
    },
    {
      id: "q10",
      no: 10,
      marks: 3,
      // Text asks for EXACTLY what is checked. An earlier draft also asked for a
      // heading in F1 that no assertion verified -- wording a checker does not
      // enforce either misleads candidates or fails them for the wrong reason.
      // "Do not multiply by 100" is not hand-holding, it is the difference between a
      // right and a wrong answer, and the old wording did not say which it wanted.
      // Excel's Percentage format ALREADY multiplies by 100 for display, so =C2/B8
      // shows 17.2% while =C2/B8*100 shows 1720%. Both are "a formula formatted as a
      // percentage", so both PASS the assertions below -- meaning two candidates got
      // the same mark for visibly different sheets, and a teacher cross-checking
      // against the answer key could not tell which was intended. Reported from real
      // testing.
      text: {
        en: "In cell F2, divide Anil Kumar\u2019s Basic Pay (C2) by the Total Basic Pay (B8), then format F2 as a percentage. Do not multiply by 100 \u2014 the percentage format does that for you."
      },
      selector: { type: "cell", ref: "F2" },
      // DELIBERATELY no cellValue assertion, even though the value is now
      // unambiguous. F2 depends on B8, which q2 produces -- checking the value here
      // would fail a candidate who got q10 right for not having done a DIFFERENT
      // question. Cross-question dependencies are exactly what the set's authoring
      // rules forbid. The wording carries the correctness; the checker stays lenient.
      assertions: [
        { kind: "isFormula" },
        { kind: "numberFormat", category: "percent" }
      ]
    },
    {
      id: "q11",
      no: 11,
      marks: 4,
      text: { en: "Set the font of the heading row (A1 to E1) to Times New Roman, size 14." },
      selector: { type: "range", from: "A1", to: "E1" },
      assertions: [
        { kind: "cellFontName", expected: "Times New Roman" },
        { kind: "cellFontSize", expectedPt: 14 }
      ]
    },
    {
      id: "q12",
      no: 12,
      marks: 4,
      text: { en: "Apply borders to the data table (A1 to E6)." },
      selector: { type: "range", from: "A1", to: "E6" },
      assertions: [{ kind: "cellHasBorder" }]
    },
    {
      id: "q13",
      no: 13,
      marks: 4,
      text: { en: "Freeze the heading row so it stays visible when scrolling." },
      selector: { type: "sheet" },
      assertions: [{ kind: "sheetFrozen", rows: 1 }]
    },
    {
      id: "q14",
      no: 14,
      marks: 4,
      text: { en: "Apply an AutoFilter to the data table." },
      selector: { type: "sheet" },
      assertions: [{ kind: "hasAutoFilter" }]
    },
    {
      id: "q15",
      no: 15,
      marks: 4,
      // Was "showing Basic Pay for each employee", which asks for a chart of TWO
      // non-adjacent ranges (A1:A6 names + C1:C6 pay) -- a Ctrl+click multi-select.
      // Two problems with that, both reported from real testing:
      //
      //  1. The panel tells the candidate "shortcut keys are disabled", so requiring
      //     Ctrl reads as asking for something we just took away. (It is not actually
      //     blocked -- OnKey intercepts key COMBINATIONS, and Ctrl held with a mouse
      //     click is not one -- but a candidate has no way to know that.)
      //  2. It broke this file's own rule, stated on q10: the text must ask for
      //     EXACTLY what is checked. The assertion only verifies that a column chart
      //     exists, so "for each employee" was never enforced and a candidate who
      //     charted C1:C6 alone passed anyway.
      //
      // Naming the single contiguous range fixes both: no Ctrl needed, and the task
      // is now the thing that is graded.
      text: { en: "Select C1:C6 and insert a column chart of the Basic Pay values." },
      selector: { type: "sheet" },
      assertions: [{ kind: "hasChart", chartKind: "column" }]
    }
  ]
};


export { excelSet01, startCells };
