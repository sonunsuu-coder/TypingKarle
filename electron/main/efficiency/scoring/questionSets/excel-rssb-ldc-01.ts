// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { startCells } from "./excel-set-01";
import { text } from "./../../../examTiming";
import { rows } from "./excel-rssb-ldc-02";
var startCells2 = {
  A1: "ID CODE",
  B1: "NAME",
  C1: "ADDRESS",
  D1: "M/F",
  E1: "Mobile no.",
  F1: "Batch",
  G1: "Course",
  H1: "Course fee",
  A2: "MS-001",
  B2: "Chandrapal",
  C2: "Sikar",
  D2: "MALE",
  E2: 9509680333,
  F2: "Nov-24",
  G2: "TYPING",
  H2: 2e3,
  A3: "MS-002",
  B3: "Sangeeta Jakhar",
  C3: "Doojod",
  D3: "FEMALE",
  E3: 9509680334,
  F3: "Aug-24",
  G3: "RS-CIT",
  H3: 4200,
  A4: "MS-003",
  B4: "Nikhil Tailor",
  C4: "Dhod",
  D4: "male",
  E4: 9509680335,
  F4: "Dec-24",
  G4: "TYPING",
  H4: 2e3,
  A5: "MS-004",
  B5: "Arun Kumar",
  C5: "Nechawa",
  D5: "MALE",
  E5: 9509680336,
  F5: "Dec-24",
  G5: "TALLY PRIME",
  H5: 15500,
  A6: "MS-005",
  B6: "Anjali Sharma",
  C6: "Sikar",
  D6: "FEMALE",
  E6: 9509680337,
  F6: "Oct-24",
  G6: "RS-CIT",
  H6: 4200,
  A7: "MS-006",
  B7: "Lalit Sharma",
  C7: "Sikar",
  D7: "male",
  E7: 9509680338,
  F7: "Dec-24",
  G7: "RS-CIT",
  H7: 4200,
  A8: "MS-007",
  B8: "Surendra Singh",
  C8: "Dhod",
  D8: "Male",
  E8: 9509680339,
  F8: "Oct-24",
  G8: "Adv EXCEL",
  H8: 8500,
  A9: "MS-008",
  B9: "Chaina Ram",
  C9: "Nechawa",
  D9: "MALE",
  E9: 9509680340,
  F9: "Dec-24",
  G9: "office 365",
  H9: 9500,
  A10: "MS-009",
  B10: "Sunita Khokhar",
  C10: "SIKAR",
  D10: "FEMALE",
  E10: 9509680341,
  F10: "Nov-24",
  G10: "office 365 + google suite",
  H10: 18500,
  A11: "MS-010",
  B11: "Vinay Khichar",
  C11: "Gokulpura",
  D11: "MALE",
  E11: 9509680342,
  F11: "Dec-24",
  G11: "TALLY + GST Return",
  H11: 22500
};
var ID = "ID CODE";
var excelRssbLdc01 = {
  id: "excel-rssb-ldc-01",
  label: "RSSB LDC \u2014 Excel Home Tab (Model Paper ME05)",
  language: "hindi",
  durationSec: 15 * 60,
  startCells: startCells2,
  instructions: [
    {
      hi: '"LDC TEST 2026" \u0928\u093E\u092E\u0915 \u092A\u0924\u094D\u0930\u0915 \u0938\u0947 A3:H13 \u0924\u0915 \u0915\u093E \u0906\u0901\u0915\u0921\u093C\u093E \u092A\u0924\u094D\u0930\u0915-1 \u092E\u0947\u0902 \u092A\u094D\u0930\u0924\u093F\u0932\u093F\u092A\u093F \u0915\u0930\u0915\u0947 \u091A\u093F\u092A\u0915\u093E\u090F\u0901 \u0924\u0925\u093E \u0938\u092E\u0938\u094D\u0924 \u0906\u0901\u0915\u0921\u093C\u094B\u0902 \u092A\u0930 \u092E\u0942\u0932 \u0938\u094D\u0935\u0930\u0942\u092A (Default Formatting) \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964',
      en: 'Copy the data from the "LDC TEST 2026" sheet into Sheet 1 and apply default formatting to all of it.'
    },
    {
      hi: "\u092E\u0942\u0932 \u0938\u094D\u0935\u0930\u0942\u092A (Default Formatting) \u0915\u093E \u0905\u0930\u094D\u0925 \u0939\u0948 \u092A\u0902\u0915\u094D\u0924\u093F \u092E\u094B\u0921\u093C (Wrap Text) \u0924\u0925\u093E \u0938\u094D\u0924\u092E\u094D\u092D \u0915\u0940 \u091A\u094C\u0921\u093C\u093E\u0908 \u0938\u094D\u0935\u0924\u0903 \u0938\u092E\u093E\u092F\u094B\u091C\u093F\u0924 (AutoFit Column Width) \u0915\u0930\u0928\u093E\u0964",
      en: "Default formatting means Wrap Text and AutoFit Column Width."
    },
    {
      hi: "\u092A\u0930\u0940\u0915\u094D\u0937\u093E \u092E\u0947\u0902 Ctrl, Double Click \u0924\u0925\u093E Right Click \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0928\u0939\u0940\u0902 \u0915\u0930\u0928\u093E \u0939\u0948\u0964",
      en: "Ctrl, double-click and right-click may not be used during the test."
    }
  ],
  questions: [
    {
      id: "q1",
      no: 1,
      marks: 10,
      text: {
        hi: "\u092A\u094D\u0930\u0925\u092E \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u0947 \u090A\u092A\u0930 \u090F\u0915 \u0928\u0908 \u092A\u0902\u0915\u094D\u0924\u093F \u091C\u094B\u0921\u093C\u0947\u0902 \u0924\u0925\u093E \u092A\u094D\u0930\u0925\u092E \u0938\u094D\u0924\u092E\u094D\u092D \u0915\u0947 \u092C\u093E\u0926 \u090F\u0915 \u0928\u092F\u093E \u0938\u094D\u0924\u092E\u094D\u092D \u091C\u094B\u0921\u093C\u0947\u0902\u0964",
        en: "Insert a new row above the first row, and a new column after the first column."
      },
      selector: { type: "sheet" },
      assertions: [
        { kind: "rowInserted", anchor: { by: "value", col: "A", value: ID }, position: "above" },
        { kind: "columnInserted", anchor: { by: "header", value: ID }, position: "after" }
      ]
    },
    {
      id: "q2",
      no: 2,
      marks: 10,
      text: {
        hi: "\u0928\u093E\u092E \u0935\u093E\u0932\u0947 \u0938\u094D\u0924\u092E\u094D\u092D \u0915\u0947 \u092C\u093E\u0926 \u090F\u0915 \u0930\u093F\u0915\u094D\u0924 \u0938\u094D\u0924\u092E\u094D\u092D \u091C\u094B\u0921\u093C\u0947\u0902 \u0924\u0925\u093E \u0924\u0940\u0938\u0930\u0940 \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u0947 \u092C\u093E\u0926 \u090F\u0915 \u0930\u093F\u0915\u094D\u0924 \u092A\u0902\u0915\u094D\u0924\u093F \u091C\u094B\u0921\u093C\u0947\u0902\u0964",
        en: "Insert a blank column after the NAME column, and a blank row after the third row."
      },
      selector: { type: "sheet" },
      assertions: [
        { kind: "columnInserted", anchor: { by: "header", value: "NAME" }, position: "after" },
        // "After the third row" is, once Q1 has run, the row holding the first
        // record — anchored by that record rather than by the number 3, which Q1
        // already changed the meaning of.
        { kind: "rowInserted", anchor: { by: "value", col: "A", value: "MS-001" }, position: "below" }
      ]
    },
    {
      id: "q3",
      no: 3,
      marks: 10,
      text: {
        hi: "\u092A\u094D\u0930\u0925\u092E \u091A\u093E\u0930 \u0905\u092D\u093F\u0932\u0947\u0916\u094B\u0902 \u0915\u0947 \u0906\u0908\u0921\u0940 \u0915\u094B\u0921 \u092A\u0930 \u0932\u093E\u0932 \u092D\u0930\u093E\u0935 \u0930\u0902\u0917, \u0936\u094D\u0935\u0947\u0924 \u0905\u0915\u094D\u0937\u0930 \u0930\u0902\u0917 \u0924\u0925\u093E \u0917\u093E\u0922\u093C\u093E \u0905\u0915\u094D\u0937\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964",
        en: "Apply a red fill, white font colour and bold to the first four records' ID CODE cells."
      },
      // The four records by NAME, not by row number: Q2 inserts a blank row between
      // the first and second of them, so they are no longer consecutive.
      selector: {
        type: "cellsAt",
        col: { by: "header", value: ID },
        rows: [
          { by: "value", col: "A", value: "MS-001" },
          { by: "value", col: "A", value: "MS-002" },
          { by: "value", col: "A", value: "MS-003" },
          { by: "value", col: "A", value: "MS-004" }
        ]
      },
      // "Changed" rather than an exact colour: the paper says red and white without
      // naming a shade, and Excel's palette offers several of each. Failing a
      // candidate for picking a different red than the author had in mind would be
      // marking the colour picker, not the skill.
      assertions: [
        { kind: "cellFillChanged" },
        { kind: "cellFontColorChanged" },
        { kind: "cellBold" }
      ]
    },
    {
      id: "q4",
      no: 4,
      marks: 10,
      text: {
        hi: "\u0938\u092E\u0938\u094D\u0924 \u0936\u0940\u0930\u094D\u0937\u0915\u094B\u0902 \u0915\u094B \u092E\u0927\u094D\u092F (\u0915\u094D\u0937\u0948\u0924\u093F\u091C) \u092E\u0947\u0902 \u0930\u0916\u0947\u0902, \u0917\u093E\u0922\u093C\u093E \u0915\u0930\u0947\u0902 \u0924\u0925\u093E \u0939\u0932\u094D\u0915\u093E \u0928\u0940\u0932\u093E \u092D\u0930\u093E\u0935 \u0930\u0902\u0917 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964",
        en: "Centre all the headings horizontally, make them bold, and apply a light blue fill."
      },
      // Every non-empty cell of the header row. Non-empty matters: Q1 and Q2 insert
      // blank columns THROUGH this row, and a heading that was never there must not
      // fail "all headings are bold".
      selector: { type: "rowCells", row: { by: "value", col: "A", value: ID } },
      assertions: [
        { kind: "cellAlign", expected: "center" },
        { kind: "cellBold" },
        { kind: "cellFillChanged" }
      ]
    },
    {
      id: "q5",
      no: 5,
      marks: 10,
      text: {
        hi: "\u092A\u094D\u0930\u0925\u092E \u0935 \u0926\u094D\u0935\u093F\u0924\u0940\u092F \u0930\u093F\u0915\u094D\u0924 \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u094B \u091B\u093F\u092A\u093E\u090F\u0901 \u0924\u0925\u093E \u0906\u0908\u0921\u0940 \u0915\u094B\u0921 \u0935\u093E\u0932\u0947 \u0938\u094D\u0924\u0902\u092D \u0915\u0947 \u092C\u093E\u0926 \u0926\u094D\u0935\u093F\u0924\u0940\u092F \u0930\u093F\u0915\u094D\u0924 \u0938\u094D\u0924\u0902\u092D \u0915\u094B \u091B\u093F\u092A\u093E\u090F\u0901\u0964 \u0924\u0924\u094D\u092A\u0936\u094D\u091A\u093E\u0924 \u091B\u093F\u092A\u093E\u0908 \u0917\u0908 \u0926\u094D\u0935\u093F\u0924\u0940\u092F \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u094B \u092A\u0941\u0928\u0903 \u092A\u094D\u0930\u0926\u0930\u094D\u0936\u093F\u0924 \u0915\u0930\u0947\u0902\u0964",
        en: "Hide the first and second blank rows, and hide the second blank column after the ID CODE column. Then unhide the second hidden row."
      },
      selector: { type: "sheet" },
      assertions: [
        // First blank row: the one Q1 put above the header.
        { kind: "rowHidden", anchor: { by: "blankAbove", col: "A", value: ID, nth: 1 } },
        // The paper's "second blank column after ID CODE" is the one Q2 put after
        // NAME. It is anchored to NAME rather than counted from ID CODE because the
        // count would have to walk THROUGH the NAME column to reach it, and a run of
        // blanks stops at the first cell that has content.
        { kind: "columnHidden", anchor: { by: "blankAfter", value: "NAME", nth: 1 } },
        // Second blank row: the one Q2 put below the first record — hidden, then
        // shown again, so its end state is VISIBLE.
        { kind: "rowVisible", anchor: { by: "blankBelow", col: "A", value: "MS-001", nth: 1 } }
      ]
    }
  ]
};


export { excelRssbLdc01 };
