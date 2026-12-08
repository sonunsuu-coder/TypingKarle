// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { page } from "./../../oauthLoopback";
import { text } from "./../../examTiming";
var PAGE_SIZES = {
  a3: { width: 11.69, height: 16.54 },
  a4: { width: 8.27, height: 11.69 },
  a5: { width: 5.83, height: 8.27 },
  b5: { width: 6.93, height: 9.84 },
  letter: { width: 8.5, height: 11 },
  legal: { width: 8.5, height: 14 }
};
var EPSILON = {
  /** Inches. Word's dialogs display 2dp. */
  inches: 5e-3,
  /** Points. Word spacing steps are whole or half points. */
  points: 0.25,
  /** Line-spacing multiplier. */
  multiple: 5e-3
};
var DEFAULT_SETTINGS = {
  page: {
    size: "a4",
    orientation: "portrait",
    margins: { top: 1, right: 1, bottom: 1, left: 1 },
    columns: { count: 1 }
  },
  header: { enabled: false, content: "", align: "left" },
  footer: { enabled: false, content: "", align: "left" },
  pageNumber: { enabled: false, position: "footer", align: "center", format: "numeric" },
  watermark: { enabled: false, text: "" },
  pageColor: null,
  pageBorder: null
};
var DEFAULT_PARAGRAPH_FORMAT = {
  textAlign: "left",
  lineSpacing: { rule: "single" },
  spaceBefore: 0,
  spaceAfter: 0,
  indentLeft: 0,
  indentRight: 0,
  indentSpecial: { type: "none" },
  // Absent by default: a paragraph with no drop cap and no explicit tab stops. Both
  // are questions that demand an explicit change, so the default must not satisfy them.
  dropCap: null,
  tabStops: [],
  // No borders by default: a question demanding one must not be satisfied by the
  // starting document.
  borders: {}
};
var DOCUMENT_FONTS = [
  { id: "carlito", label: "Calibri", css: "var(--font-doc-calibri), Calibri, sans-serif" },
  { id: "caladea", label: "Cambria", css: "var(--font-doc-cambria), Cambria, serif" },
  { id: "arimo", label: "Arial", css: "var(--font-doc-arial), Arial, sans-serif" },
  { id: "tinos", label: "Times New Roman", css: "var(--font-doc-times), 'Times New Roman', serif" },
  { id: "cousine", label: "Courier New", css: "var(--font-doc-courier), 'Courier New', monospace" },
  { id: "gelasio", label: "Georgia", css: "var(--font-doc-georgia), Georgia, serif" },
  { id: "pt-sans", label: "Verdana", css: "var(--font-doc-verdana), Verdana, sans-serif" },
  { id: "noto-sans", label: "Tahoma", css: "var(--font-doc-tahoma), Tahoma, sans-serif" },
  { id: "comic-neue", label: "Comic Sans MS", css: "var(--font-doc-comicsans), 'Comic Sans MS', cursive" },
  { id: "anton", label: "Impact", css: "var(--font-doc-impact), Impact, sans-serif" },
  { id: "eb-garamond", label: "Garamond", css: "var(--font-doc-garamond), Garamond, serif" },
  { id: "mangal", label: "Mangal", css: "'Mangal', 'Noto Sans Devanagari', sans-serif" }
];


export { DEFAULT_PARAGRAPH_FORMAT, DEFAULT_SETTINGS, DOCUMENT_FONTS, EPSILON, PAGE_SIZES };
