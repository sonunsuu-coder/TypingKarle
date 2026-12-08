// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { DEFAULT_PARAGRAPH_FORMAT, EPSILON } from "./defaults";
function approxEquals(a, b, epsilon) {
  return Math.abs(a - b) <= epsilon;
}
var inchesEqual = (a, b) => approxEquals(a, b, EPSILON.inches);
var pointsEqual = (a, b) => approxEquals(a, b, EPSILON.points);
function canonicalLineSpacing(ls) {
  switch (ls.rule) {
    case "single":
      return { rule: "multiple", at: 1 };
    case "onePointFive":
      return { rule: "multiple", at: 1.5 };
    case "double":
      return { rule: "multiple", at: 2 };
    default:
      return ls;
  }
}
function lineSpacingEquals(a, b) {
  const ca = canonicalLineSpacing(a);
  const cb = canonicalLineSpacing(b);
  if (ca.rule !== cb.rule) return false;
  if (ca.rule === "multiple" && cb.rule === "multiple") {
    return approxEquals(ca.at, cb.at, EPSILON.multiple);
  }
  if ((ca.rule === "atLeast" || ca.rule === "exactly") && "at" in cb) {
    return pointsEqual(ca.at, cb.at);
  }
  return true;
}
function indentSpecialEquals(a, b) {
  if (a.type !== b.type) return false;
  if (a.type === "none" || b.type === "none") return true;
  return inchesEqual(a.by, b.by);
}
function canonicalColor(input) {
  const v = input.trim().toLowerCase();
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(v);
  if (short) return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`;
  if (/^#[0-9a-f]{6}$/.test(v)) return v;
  const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(v);
  if (rgb) {
    const hex = (n) => Math.min(255, parseInt(n, 10)).toString(16).padStart(2, "0");
    return `#${hex(rgb[1])}${hex(rgb[2])}${hex(rgb[3])}`;
  }
  return v;
}
function colorsEqual(a, b) {
  return canonicalColor(a) === canonicalColor(b);
}
function classifyColor(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(canonicalColor(hex).replace(/^#/, "#"));
  if (!m) return null;
  const v = m[1];
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  const chroma = max - min;
  const sat = chroma === 0 ? 0 : chroma / (1 - Math.abs(2 * lightness - 1));
  if (lightness > 0.96) return { family: "white", lightness };
  if (lightness < 0.06) return { family: "black", lightness };
  if (sat < 0.15) return { family: "gray", lightness };
  let hue;
  if (max === r) hue = ((g - b) / chroma + (g < b ? 6 : 0)) * 60;
  else if (max === g) hue = ((b - r) / chroma + 2) * 60;
  else hue = ((r - g) / chroma + 4) * 60;
  const family = hue < 15 || hue >= 345 ? "red" : hue < 40 ? "orange" : hue < 70 ? "yellow" : hue < 170 ? "green" : hue < 200 ? "cyan" : hue < 260 ? "blue" : hue < 290 ? "purple" : "pink";
  return { family, lightness };
}
function colorInFamily(hex, family, tone) {
  const got = classifyColor(hex);
  if (!got) return false;
  const matches = got.family === family || family === "blue" && got.family === "cyan";
  if (!matches) return false;
  if (tone === "light" && got.lightness < 0.35) return false;
  if (tone === "dark" && got.lightness > 0.7) return false;
  return true;
}
function resolveParagraphFormat(attrs) {
  const a = attrs ?? {};
  return {
    pid: a.pid ?? null,
    textAlign: a.textAlign ?? DEFAULT_PARAGRAPH_FORMAT.textAlign,
    lineSpacing: a.lineSpacing ?? DEFAULT_PARAGRAPH_FORMAT.lineSpacing,
    spaceBefore: a.spaceBefore ?? DEFAULT_PARAGRAPH_FORMAT.spaceBefore,
    spaceAfter: a.spaceAfter ?? DEFAULT_PARAGRAPH_FORMAT.spaceAfter,
    indentLeft: a.indentLeft ?? DEFAULT_PARAGRAPH_FORMAT.indentLeft,
    indentRight: a.indentRight ?? DEFAULT_PARAGRAPH_FORMAT.indentRight,
    indentSpecial: a.indentSpecial ?? DEFAULT_PARAGRAPH_FORMAT.indentSpecial,
    dropCap: a.dropCap ?? DEFAULT_PARAGRAPH_FORMAT.dropCap,
    tabStops: a.tabStops ?? DEFAULT_PARAGRAPH_FORMAT.tabStops,
    borders: a.borders ?? DEFAULT_PARAGRAPH_FORMAT.borders
  };
}


export { colorInFamily, colorsEqual, inchesEqual, indentSpecialEquals, lineSpacingEquals, pointsEqual, resolveParagraphFormat };
