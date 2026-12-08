// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { text } from "./../../../examTiming";
var startDoc = {
  type: "doc",
  content: [
    {
      type: "heading",
      attrs: { level: 1, pid: "p1" },
      content: [{ type: "text", text: "OFFICE NOTICE" }]
    },
    {
      type: "paragraph",
      attrs: { pid: "p2" },
      content: [{
        type: "text",
        text: "This is to inform all staff members that the revised formatting guidelines must be followed in all official correspondence with immediate effect."
      }]
    },
    {
      type: "paragraph",
      attrs: { pid: "p3" },
      content: [{
        type: "text",
        text: "Every document submitted to this office should be reviewed carefully before final submission to the department head for approval."
      }]
    },
    {
      type: "paragraph",
      attrs: { pid: "p4" },
      content: [{
        type: "text",
        text: "For any queries regarding these guidelines, please contact the administration office during normal working hours."
      }]
    },
    {
      type: "paragraph",
      attrs: { pid: "p5" },
      content: [{ type: "text", text: "Thank you for your continued cooperation in this matter." }]
    }
  ]
};
var wordSet01 = {
  id: "word-set-01",
  label: "Word Efficiency Test \u2014 Set 1",
  language: "english",
  durationSec: 600,
  // 10 minutes, per the founder's spec
  startDoc,
  questions: [
    {
      id: "q1",
      no: 1,
      marks: 3,
      text: {
        // 1.5", not 1" — the app's own default margin is already 1" on all
        // sides (see defaults.ts DEFAULT_SETTINGS), so asking for 1" here
        // would award marks for a candidate who never touched Margins at all.
        en: "Set the page margins to 1.5 inches on all four sides.",
        hi: "\u092A\u0947\u091C \u0915\u0947 \u0938\u092D\u0940 \u091A\u093E\u0930\u094B\u0902 \u0913\u0930 \u092E\u093E\u0930\u094D\u091C\u093F\u0928 1.5 \u0907\u0902\u091A \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "document" },
      assertions: [{ kind: "margin", side: "all", expectedIn: 1.5 }]
    },
    {
      id: "q2",
      no: 2,
      marks: 3,
      text: {
        en: "Change the page orientation to Landscape.",
        hi: "\u092A\u0947\u091C \u0913\u0930\u093F\u090F\u0902\u091F\u0947\u0936\u0928 \u0915\u094B \u0932\u0948\u0902\u0921\u0938\u094D\u0915\u0947\u092A \u092E\u0947\u0902 \u092C\u0926\u0932\u0947\u0902\u0964"
      },
      selector: { type: "document" },
      assertions: [{ kind: "orientation", expected: "landscape" }]
    },
    {
      id: "q3",
      no: 3,
      marks: 3,
      text: {
        en: "Set the font of the heading to Times New Roman, size 16.",
        hi: "\u0939\u0947\u0921\u093F\u0902\u0917 \u0915\u093E \u092B\u0949\u0928\u094D\u091F Times New Roman \u0914\u0930 \u0938\u093E\u0907\u091C\u093C 16 \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: "p1" },
      assertions: [
        { kind: "fontFamily", expected: "Times New Roman" },
        { kind: "fontSize", expectedPt: 16 }
      ]
    },
    {
      id: "q4",
      no: 4,
      marks: 3,
      text: {
        en: "Bold and underline the heading text.",
        hi: "\u0939\u0947\u0921\u093F\u0902\u0917 \u0915\u094B \u092C\u094B\u0932\u094D\u0921 \u0914\u0930 \u0905\u0902\u0921\u0930\u0932\u093E\u0907\u0928 \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: "p1" },
      assertions: [
        { kind: "mark", mark: "bold" },
        { kind: "mark", mark: "underline" }
      ]
    },
    {
      id: "q5",
      no: 5,
      marks: 3,
      text: {
        en: "Set the line spacing of the second paragraph to 1.5.",
        hi: "\u0926\u0942\u0938\u0930\u0947 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u0940 \u0932\u093E\u0907\u0928 \u0938\u094D\u092A\u0947\u0938\u093F\u0902\u0917 1.5 \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: "p2" },
      assertions: [{ kind: "lineSpacing", expected: { rule: "onePointFive" } }]
    },
    {
      id: "q6",
      no: 6,
      marks: 3,
      text: {
        en: 'Insert a header with the text "Confidential", aligned to the right.',
        hi: '\u0939\u0947\u0921\u0930 \u092E\u0947\u0902 "Confidential" \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0921\u093E\u0932\u0947\u0902 \u0914\u0930 \u0909\u0938\u0947 \u0926\u093E\u0908\u0902 \u0913\u0930 \u0938\u0902\u0930\u0947\u0916\u093F\u0924 \u0915\u0930\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [{ kind: "headerContent", text: "Confidential", align: "right" }]
    },
    {
      id: "q7",
      no: 7,
      marks: 3,
      text: {
        en: "Insert page numbers at the bottom of the page.",
        hi: "\u092A\u0947\u091C \u0915\u0947 \u0928\u093F\u091A\u0932\u0947 \u0939\u093F\u0938\u094D\u0938\u0947 \u092E\u0947\u0902 \u092A\u0947\u091C \u0928\u0902\u092C\u0930 \u0921\u093E\u0932\u0947\u0902\u0964"
      },
      selector: { type: "document" },
      assertions: [{ kind: "pageNumber", position: "footer" }]
    },
    {
      id: "q8",
      no: 8,
      marks: 3,
      text: {
        en: "Apply a solid page border around the page.",
        hi: "\u092A\u0947\u091C \u0915\u0947 \u091A\u093E\u0930\u094B\u0902 \u0913\u0930 \u090F\u0915 \u0938\u0949\u0932\u093F\u0921 \u092A\u0947\u091C \u092C\u0949\u0930\u094D\u0921\u0930 \u0932\u0917\u093E\u090F\u0902\u0964"
      },
      selector: { type: "document" },
      assertions: [{ kind: "pageBorder", style: "solid" }]
    },
    {
      id: "q9",
      no: 9,
      marks: 3,
      text: {
        en: "Set the left indent of the third paragraph to 0.5 inches.",
        hi: "\u0924\u0940\u0938\u0930\u0947 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u093E \u0932\u0947\u092B\u094D\u091F \u0907\u0902\u0921\u0947\u0902\u091F 0.5 \u0907\u0902\u091A \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: "p3" },
      assertions: [{ kind: "indentLeft", expectedIn: 0.5 }]
    },
    {
      id: "q10",
      no: 10,
      marks: 3,
      text: {
        en: "Insert a table with 3 rows and 3 columns anywhere in the document.",
        hi: "\u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C\u093C \u092E\u0947\u0902 \u0915\u0939\u0940\u0902 \u092D\u0940 3 \u092A\u0902\u0915\u094D\u0924\u093F\u092F\u094B\u0902 \u0914\u0930 3 \u0915\u0949\u0932\u092E \u0915\u0940 \u090F\u0915 \u091F\u0947\u092C\u0932 \u0921\u093E\u0932\u0947\u0902\u0964"
      },
      // A table the candidate inserts mid-attempt has no pid (pids are
      // stamped once, at document load) — `anyTable` finds it by existence.
      selector: { type: "anyTable" },
      assertions: [
        { kind: "tableRowCount", expected: 3 },
        { kind: "tableColCount", expected: 3 }
      ]
    },
    {
      id: "q11",
      no: 11,
      marks: 4,
      text: {
        en: "Center-align the second paragraph and set spacing after it to 12pt.",
        hi: "\u0926\u0942\u0938\u0930\u0947 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B \u0938\u0947\u0902\u091F\u0930 \u0938\u0902\u0930\u0947\u0916\u093F\u0924 \u0915\u0930\u0947\u0902 \u0914\u0930 \u0909\u0938\u0915\u0947 \u092C\u093E\u0926 \u0915\u0940 \u0938\u094D\u092A\u0947\u0938\u093F\u0902\u0917 12pt \u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: "p2" },
      assertions: [
        { kind: "align", expected: "center" },
        { kind: "spaceAfter", expectedPt: 12 }
      ]
    },
    {
      id: "q12",
      no: 12,
      marks: 4,
      text: {
        en: 'Add a diagonal watermark with the text "DRAFT".',
        hi: '"DRAFT" \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0938\u093E\u0925 \u090F\u0915 \u0921\u093E\u092F\u0917\u094B\u0928\u0932 \u0935\u0949\u091F\u0930\u092E\u093E\u0930\u094D\u0915 \u091C\u094B\u0921\u093C\u0947\u0902\u0964'
      },
      selector: { type: "document" },
      assertions: [{ kind: "watermark", text: "DRAFT" }]
    },
    {
      id: "q13",
      no: 13,
      marks: 4,
      text: {
        en: "Set the page size to Legal and change the document to two columns.",
        hi: "\u092A\u0947\u091C \u0938\u093E\u0907\u091C\u093C Legal \u0938\u0947\u091F \u0915\u0930\u0947\u0902 \u0914\u0930 \u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C\u093C \u0915\u094B \u0926\u094B \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u092C\u0926\u0932\u0947\u0902\u0964"
      },
      selector: { type: "document" },
      assertions: [
        { kind: "pageSize", expected: "legal" },
        { kind: "columns", expectedCount: 2 }
      ]
    },
    {
      id: "q14",
      no: 14,
      marks: 4,
      text: {
        en: "Change the font color of the fourth paragraph to any color other than black.",
        hi: "\u091A\u094C\u0925\u0947 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u093E \u092B\u0949\u0928\u094D\u091F \u0930\u0902\u0917 \u0915\u093E\u0932\u0947 \u0915\u0947 \u0905\u0932\u093E\u0935\u093E \u0915\u093F\u0938\u0940 \u092D\u0940 \u0905\u0928\u094D\u092F \u0930\u0902\u0917 \u092E\u0947\u0902 \u092C\u0926\u0932\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: "p4" },
      assertions: [{ kind: "fontColor", changedFrom: "#000000" }]
    },
    {
      id: "q15",
      no: 15,
      marks: 4,
      text: {
        en: "Format the fifth paragraph as a bulleted list.",
        hi: "\u092A\u093E\u0902\u091A\u0935\u0947\u0902 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B \u0915\u094B \u092C\u0941\u0932\u0947\u091F\u0947\u0921 \u0932\u093F\u0938\u094D\u091F \u0915\u0947 \u0930\u0942\u092A \u092E\u0947\u0902 \u092B\u0949\u0930\u094D\u092E\u0947\u091F \u0915\u0930\u0947\u0902\u0964"
      },
      selector: { type: "paragraph", pid: "p5" },
      assertions: [{ kind: "listType", expected: "bullet" }]
    }
  ]
};


export { startDoc, wordSet01 };
