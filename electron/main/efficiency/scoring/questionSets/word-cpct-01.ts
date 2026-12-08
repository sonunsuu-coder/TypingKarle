// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { text } from "./../../../examTiming";
import { wordPassage01 } from "./../wordPassages";
import { startDoc } from "./word-set-01";
var [P1, P2, P3, P4, P5] = ["p1", "p2", "p3", "p4", "p5"];
var startDoc2 = {
  type: "doc",
  content: [
    ...wordPassage01.paragraphs.map((text2, i) => ({
      type: "paragraph",
      attrs: { pid: `p${i + 1}` },
      content: [{ type: "text", text: text2 }]
    })),
    {
      type: "table",
      attrs: { pid: "t1" },
      content: wordPassage01.tableRows.map((cells) => ({
        type: "tableRow",
        content: cells.map((text2) => ({
          type: "tableCell",
          content: [{ type: "paragraph", content: [{ type: "text", text: text2 }] }]
        }))
      }))
    }
  ]
};
var wordCpct01 = {
  id: "word-cpct-01",
  label: "\u0935\u0930\u094D\u0921 \u0926\u0915\u094D\u0937\u0924\u093E \u092A\u0930\u0940\u0915\u094D\u0937\u093E \u2014 \u092A\u0947\u092A\u0930 1",
  language: "hindi",
  durationSec: 900,
  // 15 minutes
  startDoc: startDoc2,
  questions: [
    // ── प्रश्न सं. 1 ──────────────────────────────────────────────────────
    {
      id: "q1a",
      no: 1,
      marks: 3,
      text: {
        en: "Set the first paragraph to font size 20pt and font Arial (or Mangal).",
        hi: "\u092A\u094D\u0930\u0925\u092E \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u0940 \u092B\u093C\u0949\u0928\u094D\u091F \u0938\u093E\u0907\u091C 20pt \u0915\u0930\u0947\u0902 \u0914\u0930 \u092B\u093C\u0949\u0928\u094D\u091F \u0928\u093E\u092E Arial (\u092F\u093E Mangal) \u0932\u0917\u093E \u0926\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P1 },
      assertions: [
        { kind: "fontSize", expectedPt: 20 },
        { kind: "fontFamilyAnyOf", expected: ["Arial", "Mangal"] }
      ]
    },
    {
      id: "q1b",
      no: 2,
      marks: 3,
      text: {
        en: "Justify the first paragraph and set its line spacing to 1.5.",
        hi: "\u092A\u094D\u0930\u0925\u092E \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B Justify \u0905\u0932\u093E\u0907\u0928 \u0915\u0930\u0947\u0902 \u0914\u0930 1.5 Line Spacing \u0926\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P1 },
      assertions: [
        { kind: "align", expected: "justify" },
        { kind: "lineSpacing", expected: { rule: "onePointFive" } }
      ]
    },
    {
      id: "q1c",
      no: 3,
      marks: 4,
      text: {
        en: 'In the second paragraph, highlight every occurrence of the word "\u092D\u093E\u0930\u0924" in yellow and make it superscript.',
        hi: '\u0926\u094D\u0935\u093F\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u092E\u0947\u0902 \u091C\u0939\u093E\u0901 \u092D\u0940 "\u092D\u093E\u0930\u0924" \u0936\u092C\u094D\u0926 \u0906\u092F\u093E \u0939\u0948, \u0909\u0938\u0947 Yellow Highlight \u0915\u0930 \u0926\u0947\u0902 \u0914\u0930 Superscript \u092A\u094D\u0930\u092D\u093E\u0935 \u0926\u0947\u0902\u0964'
      },
      // Word-level, not paragraph-level: formatting the whole paragraph must not pass.
      selector: { type: "textOccurrences", pid: P2, text: "\u092D\u093E\u0930\u0924" },
      assertions: [
        { kind: "mark", mark: "highlight" },
        { kind: "mark", mark: "superscript" }
      ]
    },
    // ── प्रश्न सं. 2 ──────────────────────────────────────────────────────
    {
      id: "q2a",
      no: 4,
      marks: 3,
      text: {
        en: "Set a first-line indent of 0.5 inch on the third paragraph.",
        hi: "\u0924\u0943\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u093E First Line Indent 0.5 inch \u092A\u0930 \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P3 },
      assertions: [{ kind: "indentSpecial", expected: { type: "firstLine", by: 0.5 } }]
    },
    {
      id: "q2b",
      no: 5,
      marks: 3,
      text: {
        en: "Set the space before the second paragraph to 12pt.",
        hi: "\u0926\u094D\u0935\u093F\u0924\u0940\u092F \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u0940 Before Spacing 12pt \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P2 },
      assertions: [{ kind: "spaceBefore", expectedPt: 12 }]
    },
    {
      id: "q2c",
      no: 6,
      marks: 4,
      text: {
        en: "Apply strikethrough and italic to the fourth paragraph.",
        hi: "\u091A\u0924\u0941\u0930\u094D\u0925 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B Single Strikethrough \u0915\u0930\u0947\u0902 \u0914\u0930 Italic \u092A\u094D\u0930\u092D\u093E\u0935 \u0926\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P4 },
      assertions: [
        { kind: "mark", mark: "strike" },
        { kind: "mark", mark: "italic" }
      ]
    },
    // ── प्रश्न सं. 3 ──────────────────────────────────────────────────────
    {
      id: "q3a",
      no: 7,
      marks: 3,
      text: {
        en: "Set the page margins to 0.5 inch on all four sides (Narrow).",
        hi: '\u0921\u0949\u0915\u094D\u092F\u0942\u092E\u0947\u0902\u091F \u0915\u0947 Page Margins \u0915\u094B Narrow (0.5") \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [{ kind: "margin", side: "all", expectedIn: 0.5 }]
    },
    {
      id: "q3b",
      no: 8,
      marks: 3,
      text: {
        en: 'Insert a header with the text "\u0915\u0902\u092A\u094D\u092F\u0942\u091F\u0930 \u0926\u0915\u094D\u0937\u0924\u093E \u092A\u0930\u0940\u0915\u094D\u0937\u093E", centre aligned.',
        hi: '\u0939\u0947\u0921\u0930 \u092E\u0947\u0902 "\u0915\u0902\u092A\u094D\u092F\u0942\u091F\u0930 \u0926\u0915\u094D\u0937\u0924\u093E \u092A\u0930\u0940\u0915\u094D\u0937\u093E" \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0932\u093F\u0916\u0947\u0902 \u0914\u0930 \u0909\u0938\u0947 Center Align \u0915\u0930\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [{ kind: "headerContent", text: "\u0915\u0902\u092A\u094D\u092F\u0942\u091F\u0930 \u0926\u0915\u094D\u0937\u0924\u093E \u092A\u0930\u0940\u0915\u094D\u0937\u093E", align: "center" }]
    },
    {
      id: "q3c",
      no: 9,
      marks: 4,
      text: {
        en: "Change the page orientation to Landscape and apply a box page border.",
        hi: "\u092A\u0947\u091C \u0915\u093E \u0913\u0930\u093F\u090F\u0902\u091F\u0947\u0936\u0928 Landscape \u0915\u0930\u0947\u0902 \u0914\u0930 \u092A\u0947\u091C \u092C\u0949\u0930\u094D\u0921\u0930 \u092E\u0947\u0902 Box Border \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "document" },
      assertions: [
        { kind: "orientation", expected: "landscape" },
        { kind: "pageBorder", style: "solid" }
      ]
    },
    // ── प्रश्न सं. 4 ──────────────────────────────────────────────────────
    {
      id: "q4a",
      no: 10,
      marks: 3,
      text: {
        en: 'Add a custom text watermark reading "CONFIDENTIAL".',
        hi: '\u0935\u0949\u091F\u0930\u092E\u093E\u0930\u094D\u0915 \u092E\u0947\u0902 Custom Text "CONFIDENTIAL" \u0932\u093F\u0916\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [{ kind: "watermark", text: "CONFIDENTIAL" }]
    },
    {
      id: "q4b",
      no: 11,
      marks: 3,
      text: {
        en: "Insert page numbers at the bottom of the page, centre aligned.",
        hi: "\u092B\u0941\u091F\u0930 \u092E\u0947\u0902 Page Number (Bottom of Page - Center) \u0907\u0902\u0938\u0930\u094D\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "document" },
      assertions: [{ kind: "pageNumber", position: "footer", align: "center" }]
    },
    {
      // SUBSTITUTED -- see the deviations note at the top of this file.
      id: "q4c",
      no: 12,
      marks: 4,
      text: {
        en: "Right-align the fifth paragraph and change its font colour to any colour other than black.",
        hi: "\u092A\u0902\u091A\u092E \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B Right Align \u0915\u0930\u0947\u0902 \u0914\u0930 \u0909\u0938\u0915\u093E \u092B\u093C\u0949\u0928\u094D\u091F \u0915\u0932\u0930 \u0915\u093E\u0932\u0947 \u0915\u0947 \u0905\u0932\u093E\u0935\u093E \u0915\u094B\u0908 \u092D\u0940 \u0930\u0902\u0917 \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: P5 },
      assertions: [
        { kind: "align", expected: "right" },
        { kind: "fontColor", changedFrom: "#000000" }
      ]
    },
    // ── प्रश्न सं. 5 (Table Formatting) ───────────────────────────────────
    {
      id: "q5a",
      no: 13,
      marks: 3,
      text: {
        en: "Make all text in the second column of the table bold and red.",
        hi: "\u091F\u0947\u092C\u0932 \u0915\u0947 \u0926\u094D\u0935\u093F\u0924\u0940\u092F \u0915\u0949\u0932\u092E \u0915\u0947 \u0938\u092D\u0940 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B Bold \u0915\u0930\u0947\u0902 \u0914\u0930 \u092B\u093C\u0949\u0928\u094D\u091F \u0915\u0932\u0930 Red \u0926\u0947\u0902\u0964"
      },
      selector: { type: "tableColumn", column: 2 },
      assertions: [
        { kind: "mark", mark: "bold" },
        // "Red" names a colour, not a swatch (Microsoft 365's Standard Red is #EE0000): any red.
        { kind: "fontColor", family: "red" }
      ]
    },
    {
      id: "q5b",
      no: 14,
      marks: 3,
      text: {
        en: "Shade the first row of the table and centre align its text.",
        hi: "\u091F\u0947\u092C\u0932 \u0915\u0940 \u092A\u094D\u0930\u0925\u092E \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u093E \u092C\u0948\u0915\u0917\u094D\u0930\u093E\u0909\u0902\u0921 (Shading) \u0926\u0947\u0902 \u0914\u0930 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B Center Align \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "tableRow", row: 1 },
      assertions: [
        { kind: "paragraphShading", changed: true },
        { kind: "align", expected: "center" }
      ]
    },
    {
      id: "q5c",
      no: 15,
      marks: 4,
      text: {
        en: "Underline the last row of the table and set its row height to 0.4 inch.",
        hi: "\u091F\u0947\u092C\u0932 \u0915\u0940 \u0905\u0902\u0924\u093F\u092E \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u094B Underline \u0915\u0930\u0947\u0902 \u0914\u0930 \u0909\u0938\u0915\u0940 \u0939\u093E\u0908\u091F 0.4 inch \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "tableRow", row: "last" },
      assertions: [
        { kind: "mark", mark: "underline" },
        { kind: "rowHeight", expectedIn: 0.4 }
      ]
    }
  ]
};


export { wordCpct01 };
