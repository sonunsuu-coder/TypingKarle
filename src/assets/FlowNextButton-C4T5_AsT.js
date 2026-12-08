import { bA as p, ar as f, bB as d, aJ as m, at as g, bC as I, bD as S, bE as y, u as k, B as A } from "./index-Bmez8QEm.js";
import { j as u } from "./typing-engine-DEiMlmIA.js";
import { A as b } from "./arrow-right-RF-fJz-D.js";
const h = 5,
  x = 20,
  l = 3e4;

function T(t) { const e = t.filter(r => Number.isFinite(r)).slice().sort((r, c) => r - c); if (e.length < 2) return 0; const s = h * 1e3; let n = 0,
    i = 0,
    a = 0; for (let r = 1; r < e.length; r++) { const c = e[r] - e[r - 1]; if (!(c > s)) { for (; e[i] < e[r] - l;) i++; for (a < r && (a = r); a < e.length && e[a] <= e[r] + l;) a++;
      a - i < x || (n += c) } } return Math.floor(n / 1e3) }

function F() { let t = []; return { press(e, s) { s || !Number.isFinite(e) || t.push(e) }, seconds: () => T(t), presses: () => t.length, reset() { t = [] } } }

function j(t) { return t?.step !== "mistakes" || !t.drill ? null : p(t.drill.doneSec, t.drill.requiredSec, t.drill.passAccuracy ?? null) }

function q(t, e, s, n) { if (!f(e, t.requiredSec)) return !1; const i = t.passAccuracy ?? null,
    a = s !== null && n >= g ? s : null; return d(i, m(t.bestAccuracy ?? null, a) ?? null) }

function L(t, e) { const s = M(t); return { examName: e.examName, examLanguage: e.examLanguage, practiceText: e.words.join(" "), layoutId: e.layoutId, ...s?.drill ? { flowStep: { ...s, step: "mistakes" } } : {} } }
const N = 5;

function M(t) { const e = t?.flowStep; if (!e || typeof e != "object" || e.step !== "first" && e.step !== "retest" && e.step !== "mistakes" || typeof e.userId != "string" || typeof e.groupId != "string" || typeof e.taskId != "string") return null; const s = e.drill; return { step: e.step, userId: e.userId, groupId: e.groupId, taskId: e.taskId, exerciseTitle: typeof e.exerciseTitle == "string" ? e.exerciseTitle : "", drill: s && typeof s.requiredSec == "number" && typeof s.doneSec == "number" ? { requiredSec: s.requiredSec, doneSec: s.doneSec, ...typeof s.passAccuracy == "number" ? { passAccuracy: s.passAccuracy, bestAccuracy: typeof s.bestAccuracy == "number" ? s.bestAccuracy : null } : {}, ...typeof s.unlocks == "string" ? { unlocks: s.unlocks } : {} } : null, typingSettings: e.typingSettings ?? null } }

function o(t, e) { const s = t.scoreInputs && typeof t.scoreInputs == "object" ? t.scoreInputs : {}; return { ...t, scoreInputs: { ...s, ...e } } }

function O(t, e, s) { if (!e) return t; if (e.step === "first" || e.step === "retest") return t.passageId !== I(e.taskId) ? t : o(t, { step: e.step }); if (t.mode !== "practice_mistakes") return t; const n = e.exerciseTitle ? `${e.exerciseTitle} · Mistake practice` : "Mistake practice"; return o({ ...t, passageId: S(e.groupId, e.taskId), passageLabel: n, ...e.drill ? { durationSec: Math.max(1, Math.round(t.timeTakenSec)) } : {} }, { step: "mistakes", activeSec: Math.max(0, Math.floor(s)) }) }

function _(t) { const e = y(t.mistakes)?.words; return Array.isArray(e) ? e.filter(s => typeof s == "string") : null }

function P(t) { const e = t.scoreInputs ?? {}; return t.timeTakenSec < N || !t.passageId ? null : e.step === "first" || e.step === "retest" ? t.passageId.startsWith("assignment:") ? { passageRef: t.passageId, clientAttemptId: t.clientAttemptId, step: e.step, wrongWords: e.step === "first" ? _(t) : null, timeTakenSec: t.timeTakenSec } : null : e.step === "mistakes" && t.passageId.startsWith("assignstep:") ? { passageRef: t.passageId, clientAttemptId: t.clientAttemptId, step: "mistakes", activeSec: Number(e.activeSec) || 0, timeTakenSec: t.timeTakenSec, accuracy: typeof t.accuracy == "number" ? t.accuracy : null } : null }

function W({ afterTaskId: t, groupId: e, ready: s = !0 }) { const n = k(); return u.jsxs(A, { className: "cursor-pointer", disabled: !s, "data-testid": "flow-next-step", onClick: () => n("/institute", { replace: !0, state: { flowContinue: { afterTaskId: t, groupId: e } } }), children: ["Next step", u.jsx(b, { className: "size-4", "aria-hidden": !0 })] }) }
export { W as F, N as M, q as a, O as b, F as c, j as d, P as l, L as m, M as r };
