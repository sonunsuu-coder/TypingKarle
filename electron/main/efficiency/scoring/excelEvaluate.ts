// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { rows } from "./questionSets/excel-rssb-ldc-02";
import { evaluateExcelAssertion } from "./excelCheckers";
import { describeExcelAssertion } from "./describeAssertion";
import { total } from "./questionSets/excel-rssb-ldc-03";
function rc(ref) {
  const m = /^([A-Z]+)(\d+)$/.exec(ref.toUpperCase());
  if (!m) return null;
  let c = 0;
  for (const ch of m[1]) c = c * 26 + (ch.charCodeAt(0) - 64);
  return { r: Number(m[2]), c };
}
function questionSpan(q) {
  const sel = q.selector;
  const ends = sel.type === "cell" ? [sel.ref, sel.ref] : sel.type === "range" ? [sel.from, sel.to] : null;
  if (!ends) return null;
  const a = rc(ends[0]);
  const b = rc(ends[1]);
  if (!a || !b) return null;
  const rows6 = /* @__PURE__ */ new Set();
  const cols = /* @__PURE__ */ new Set();
  for (let r = Math.min(a.r, b.r); r <= Math.max(a.r, b.r); r++) rows6.add(r);
  for (let c = Math.min(a.c, b.c); c <= Math.max(a.c, b.c); c++) cols.add(c);
  return { rows: rows6, cols };
}
function excelChangedCells(state, set) {
  var _a;
  const sheet = state.sheets.find((s) => s.name === state.activeSheetName) ?? state.sheets[0];
  if (!sheet) return [];
  const out = [];
  for (const [ref, given] of Object.entries(set.startCells)) {
    const now2 = (_a = sheet.cells[ref.toUpperCase()]) == null ? void 0 : _a.value;
    const same = typeof given === "number" ? typeof now2 === "number" && Math.abs(now2 - given) < 1e-9 : String(now2 ?? "").trim() === String(given).trim();
    if (!same) out.push(ref.toUpperCase());
  }
  return out;
}
function evaluateExcelQuestion(state, question, changedCells) {
  const span = (changedCells == null ? void 0 : changedCells.length) ? questionSpan(question) : null;
  const hit = span ? changedCells.find((ref) => {
    const p = rc(ref);
    return !!p && span.rows.has(p.r) && span.cols.has(p.c);
  }) : void 0;
  if (hit) {
    return {
      questionId: question.id,
      no: question.no,
      marks: question.marks,
      awarded: 0,
      passed: false,
      ...question.label ? { label: question.label } : {},
      textChanged: hit,
      failedAssertion: `given cell ${hit} was changed or deleted, so no marks for this task`
    };
  }
  let failedReason;
  for (const assertion of question.assertions) {
    if (!evaluateExcelAssertion(state, question.selector, assertion)) {
      failedReason = describeExcelAssertion(assertion);
      break;
    }
  }
  const passed = failedReason === void 0;
  return {
    questionId: question.id,
    no: question.no,
    ...question.label ? { label: question.label } : {},
    marks: question.marks,
    awarded: passed ? question.marks : 0,
    passed,
    // Shown on the review screen only; never used for scoring.
    failedAssertion: failedReason
  };
}
function evaluateExcelQuestionSet(state, questionSet) {
  const changed = questionSet.changedCellsZero ? excelChangedCells(state, questionSet) : void 0;
  const perQuestion = questionSet.questions.map((q) => evaluateExcelQuestion(state, q, changed));
  return {
    total: perQuestion.reduce((sum, r) => sum + r.awarded, 0),
    maxTotal: questionSet.questions.reduce((sum, q) => sum + q.marks, 0),
    perQuestion
  };
}


export { evaluateExcelQuestion, evaluateExcelQuestionSet };
