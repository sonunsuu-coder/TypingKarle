// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { evaluateAssertion, resolveNodes } from "./checkers";
import { describeWordFailure } from "./describeWordFailure";
import { total } from "./questionSets/excel-rssb-ldc-03";
function selectorTargets(sel) {
  switch (sel.type) {
    case "paragraph":
    case "textOccurrences":
      return [sel.pid];
    case "paragraphs":
      return sel.pids;
    case "table":
    case "tableColumn":
    case "tableColumns":
    case "tableRow":
    case "tableRows":
    case "tableCellsWithText":
      return ["table"];
    default:
      return [];
  }
}
function evaluateQuestion(state, question, integrity) {
  const changed = integrity ? selectorTargets(question.selector).find((t) => integrity.changed.includes(t)) : void 0;
  if (changed) {
    return {
      questionId: question.id,
      no: question.no,
      marks: question.marks,
      awarded: 0,
      passed: false,
      ...question.label ? { label: question.label } : {},
      textChanged: changed,
      failedDetail: changed === "table" ? "The table's given text was changed or deleted, so no marks for it" : "This paragraph's given text was changed or deleted, so no marks for it"
    };
  }
  let failedAssertion;
  let failedDetail;
  for (const assertion of question.assertions) {
    if (!evaluateAssertion(state, question.selector, assertion)) {
      failedAssertion = assertion.kind;
      try {
        failedDetail = describeWordFailure(state, question.selector, assertion);
      } catch {
        failedDetail = void 0;
      }
      break;
    }
  }
  const passed = failedAssertion === void 0;
  return {
    questionId: question.id,
    no: question.no,
    ...question.label ? { label: question.label } : {},
    marks: question.marks,
    awarded: passed ? question.marks : 0,
    passed,
    failedAssertion,
    failedDetail
  };
}
function evaluateQuestionSet(state, questionSet, integrity) {
  const perQuestion = questionSet.questions.map((q) => evaluateQuestion(state, q, integrity));
  return {
    total: perQuestion.reduce((sum, r) => sum + r.awarded, 0),
    maxTotal: questionSet.questions.reduce((sum, q) => sum + q.marks, 0),
    perQuestion
  };
}
function textOf3(node) {
  if (!node) return "";
  return (node.text ?? "") + (node.content ?? []).map(textOf3).join("");
}
function integrityReport(start, now2, set) {
  var _a, _b, _c, _d;
  const norm2 = (s) => s.replace(/\s+/g, " ").trim();
  const changed = [];
  const pids = /* @__PURE__ */ new Set();
  for (const q of set.questions) for (const t of selectorTargets(q.selector)) if (t !== "table") pids.add(t);
  for (const pid of pids) {
    const was = (_a = resolveNodes(start.doc, { type: "paragraph", pid })) == null ? void 0 : _a[0];
    if (!was) continue;
    const is = (_b = resolveNodes(now2.doc, { type: "paragraph", pid })) == null ? void 0 : _b[0];
    if (!is || norm2(textOf3(is)) !== norm2(textOf3(was))) changed.push(pid);
  }
  if (set.questions.some((q) => selectorTargets(q.selector).includes("table"))) {
    const was = (_c = resolveNodes(start.doc, { type: "anyTable" })) == null ? void 0 : _c[0];
    const is = (_d = resolveNodes(now2.doc, { type: "anyTable" })) == null ? void 0 : _d[0];
    if (was && (!is || norm2(textOf3(is)) !== norm2(textOf3(was)))) changed.push("table");
  }
  return { changed };
}


export { evaluateQuestionSet, integrityReport, selectorTargets };
