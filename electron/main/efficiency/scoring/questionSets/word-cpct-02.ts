// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { text } from "./../../../examTiming";
import { wordPassage02 } from "./../wordPassages";
import { startDoc } from "./word-set-01";
var [P12, P22, P32, P42] = ["p1", "p2", "p3", "p4"];
var startDoc3 = {
  type: "doc",
  content: [
    ...wordPassage02.paragraphs.map((text2, i) => ({
      type: "paragraph",
      attrs: { pid: `p${i + 1}` },
      content: [{ type: "text", text: text2 }]
    })),
    {
      type: "table",
      attrs: { pid: "t1" },
      content: wordPassage02.tableRows.map((cells) => ({
        type: "tableRow",
        content: cells.map((text2) => ({
          type: "tableCell",
          content: [{ type: "paragraph", content: [{ type: "text", text: text2 }] }]
        }))
      }))
    }
  ]
};
var wordCpct02 = {
  id: "word-cpct-02",
  label: "\u0935\u0930\u094D\u0921 \u0926\u0915\u094D\u0937\u0924\u093E \u092A\u0930\u0940\u0915\u094D\u0937\u093E \u2014 \u092A\u0947\u092A\u0930 2",
  language: "hindi",
  durationSec: 900,
  startDoc: startDoc3,
  questions: [
    // ── प्रश्न सं. 1 ──────────────────────────────────────────────────────
    {
      id: "q1a",
      no: 1,
      marks: 3,
      text: {
        en: "Set the first paragraph to font size 16.",
        hi: "\u092A\u094D\u0930\u0925\u092E \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u093E \u092B\u093C\u0949\u0928\u094D\u091F \u0938\u093E\u0907\u091C 16 \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P12 },
      assertions: [{ kind: "fontSize", expectedPt: 16 }]
    },
    {
      id: "q1b",
      no: 2,
      marks: 3,
      text: {
        en: "Centre align the first paragraph.",
        hi: "\u092A\u094D\u0930\u0925\u092E \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B Center Align \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P12 },
      assertions: [{ kind: "align", expected: "center" }]
    },
    {
      id: "q1c",
      no: 3,
      marks: 4,
      text: {
        en: 'In the first paragraph, make every occurrence of the word "\u0935\u093F\u0915\u093E\u0938" italic and red.',
        hi: '\u092A\u094D\u0930\u0925\u092E \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u092E\u0947\u0902 \u091C\u0939\u093E\u0901 \u092D\u0940 "\u0935\u093F\u0915\u093E\u0938" \u0936\u092C\u094D\u0926 \u0906\u092F\u093E \u0939\u0948, \u0909\u0938\u0947 Italic \u0915\u0930\u0947\u0902 \u0914\u0930 \u092B\u093C\u0949\u0928\u094D\u091F \u0915\u0932\u0930 Red \u0915\u0930\u0947\u0902\u0964'
      },
      selector: { type: "textOccurrences", pid: P12, text: "\u0935\u093F\u0915\u093E\u0938" },
      assertions: [
        { kind: "mark", mark: "italic" },
        // "Red" names a colour, not a swatch (Microsoft 365's Standard Red is #EE0000): any red.
        { kind: "fontColor", family: "red" }
      ]
    },
    // ── प्रश्न सं. 2 ──────────────────────────────────────────────────────
    {
      id: "q2a",
      no: 4,
      marks: 3,
      text: {
        en: "Apply a first-line indent of 0.5 inch to the second paragraph.",
        hi: '\u0926\u094D\u0935\u093F\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u092E\u0947\u0902 First Line Indent 0.5" \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964'
      },
      selector: { type: "paragraph", pid: P22 },
      assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: 0.5 } }]
    },
    {
      id: "q2b",
      no: 5,
      marks: 3,
      text: {
        en: "Set the line spacing of the second paragraph to 1.5.",
        hi: "\u0926\u094D\u0935\u093F\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u0940 Line Spacing 1.5 \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P22 },
      assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }]
    },
    {
      id: "q2c",
      no: 6,
      marks: 4,
      text: {
        en: "Give the second paragraph a background shading colour using Borders and Shading.",
        hi: "\u0926\u094D\u0935\u093F\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B Border and Shading \u092E\u0947\u0902 \u091C\u093E\u0915\u0930 \u092C\u0948\u0915\u0917\u094D\u0930\u093E\u0909\u0902\u0921 / \u0936\u0947\u0921\u093F\u0902\u0917 \u0915\u0932\u0930 \u0926\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P22 },
      assertions: [{ kind: "paragraphShading", changed: true }]
    },
    // ── प्रश्न सं. 3 ──────────────────────────────────────────────────────
    {
      id: "q3a",
      no: 7,
      marks: 3,
      text: {
        en: "Set the space after the third paragraph to 18pt.",
        hi: "\u0924\u0943\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u0940 After Spacing 18pt \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P32 },
      assertions: [{ kind: "spaceAfter", expectedPt: 18 }]
    },
    {
      id: "q3b",
      no: 8,
      marks: 3,
      text: {
        en: "Apply a strikethrough effect to the third paragraph.",
        hi: "\u0924\u0943\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u092E\u0947\u0902 Strike-through \u092A\u094D\u0930\u092D\u093E\u0935 \u0926\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P32 },
      assertions: [{ kind: "mark", mark: "strike" }]
    },
    {
      id: "q3c",
      no: 9,
      marks: 4,
      text: {
        en: "Set the left and right page margins to 0.75 inch and keep the orientation Portrait.",
        hi: '\u092A\u0943\u0937\u094D\u0920 \u0915\u0947 Left \u0935 Right \u092E\u093E\u0930\u094D\u091C\u093F\u0928 0.75" \u0938\u0947\u091F \u0915\u0930\u0947\u0902 \u090F\u0935\u0902 \u0913\u0930\u093F\u090F\u0902\u091F\u0947\u0936\u0928 Portrait \u0930\u0916\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [
        { kind: "margin", side: "left", expectedIn: 0.75 },
        { kind: "margin", side: "right", expectedIn: 0.75 },
        { kind: "orientation", expected: "portrait" }
      ]
    },
    // ── प्रश्न सं. 4 ──────────────────────────────────────────────────────
    {
      // SUBSTITUTED -- see the deviations note at the top of this file.
      id: "q4a",
      no: 10,
      marks: 3,
      text: {
        en: "Justify the fourth paragraph and set its line spacing to double.",
        hi: "\u091A\u0924\u0941\u0930\u094D\u0925 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B Justify \u0905\u0932\u093E\u0907\u0928 \u0915\u0930\u0947\u0902 \u0914\u0930 \u0909\u0938\u0915\u0940 Line Spacing Double \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P42 },
      assertions: [
        { kind: "align", expected: "justify" },
        { kind: "lineSpacing", expected: { rule: "double" } }
      ]
    },
    {
      id: "q4b",
      no: 11,
      marks: 3,
      text: {
        en: 'Insert a header with the text "\u0930\u093E\u091C\u0938\u094D\u0925\u093E\u0928 \u0938\u0930\u0915\u093E\u0930", right aligned.',
        hi: '\u0939\u0947\u0921\u0930 \u092E\u0947\u0902 "\u0930\u093E\u091C\u0938\u094D\u0925\u093E\u0928 \u0938\u0930\u0915\u093E\u0930" \u0926\u0930\u094D\u091C \u0915\u0930 Right Align \u0915\u0930\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [{ kind: "headerContent", text: "\u0930\u093E\u091C\u0938\u094D\u0925\u093E\u0928 \u0938\u0930\u0915\u093E\u0930", align: "right" }]
    },
    {
      id: "q4c",
      no: 12,
      marks: 4,
      text: {
        en: 'Add a custom text watermark reading "SUCCESS".',
        hi: '\u0935\u0949\u091F\u0930\u092E\u093E\u0930\u094D\u0915 \u092E\u0947\u0902 "SUCCESS" \u0932\u093F\u0916\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [{ kind: "watermark", text: "SUCCESS" }]
    },
    // ── प्रश्न सं. 5 (Table Formatting) ───────────────────────────────────
    {
      id: "q5a",
      no: 13,
      marks: 3,
      text: {
        en: "Make all text in the first column of the table bold.",
        hi: "\u091F\u0947\u092C\u0932 \u0915\u0947 \u092A\u094D\u0930\u0925\u092E \u0915\u0949\u0932\u092E \u0915\u0947 \u092A\u0942\u0930\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B Bold \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "tableColumn", column: 1 },
      assertions: [{ kind: "mark", mark: "bold" }]
    },
    {
      id: "q5b",
      no: 14,
      marks: 3,
      text: {
        en: "Set the row height of the second row of the table to 0.5 inch.",
        hi: '\u091F\u0947\u092C\u0932 \u0915\u0940 \u0926\u094D\u0935\u093F\u0924\u0940\u092F \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u0940 \u0930\u094B-\u0939\u093E\u0907\u091F 0.5" \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964'
      },
      selector: { type: "tableRow", row: 2 },
      assertions: [{ kind: "rowHeight", expectedIn: 0.5 }]
    },
    {
      id: "q5c",
      no: 15,
      marks: 4,
      text: {
        en: "Apply green font colour to all cells of the third column and centre align them.",
        hi: "\u091F\u0947\u092C\u0932 \u0915\u0947 \u0924\u0943\u0924\u0940\u092F \u0915\u0949\u0932\u092E \u0915\u0947 \u0938\u092D\u0940 \u0938\u0947\u0932\u094D\u0938 \u092E\u0947\u0902 \u092B\u093C\u0949\u0928\u094D\u091F \u0915\u0932\u0930 Green \u0932\u093E\u0917\u0942 \u0915\u0930 Center Align \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "tableColumn", column: 3 },
      assertions: [
        // A green, not one swatch: #008000 is not in Word's font-colour picker at all (its
        // Standard "Green" is #00B050), so the exact value could never be earned (2026-10-05).
        { kind: "fontColor", family: "green" },
        { kind: "align", expected: "center" }
      ]
    }
  ]
};


export { wordCpct02 };
