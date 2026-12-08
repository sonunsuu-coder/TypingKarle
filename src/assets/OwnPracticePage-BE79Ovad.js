import { j as t, u as U, a, x as H, y as G, z as $, N as V, A as W, B as X } from "./typing-engine-DEiMlmIA.js";
import { u as _, D as Y, B as y, R as J, S as Q, P as Z, T as ee, U as te, C as se, V as ae } from "./index-Bmez8QEm.js";
import { c as ne, M as re, F as ie } from "./FlowNextButton-C4T5_AsT.js";
import { h as oe, d as ce, a as de } from "./flowLocal-DFp7i2Vq.js";
import { A as le } from "./arrow-left-3RzU7e3L.js";
import { M as ue } from "./minus-DFPUkPjm.js";
import "./arrow-right-RF-fJz-D.js";
const me = e => /[ऀ-ॿ]/.test(e),
  b = 12,
  N = 36,
  A = "tw_own_practice_font";

function pe() { try { const e = Number(localStorage.getItem(A)); return e >= b && e <= N ? e : 18 } catch { return 18 } }

function fe(e) { const r = e?.ownPractice; return r && typeof r.text == "string" && r.text.trim() && typeof r.groupId == "string" && typeof r.userId == "string" ? r : null }

function Se() { const e = _(),
    r = fe(Y().state); return r ? t.jsx(xe, { own: r }) : t.jsxs("div", { className: "mx-auto max-w-md px-6 py-16 text-center", children: [t.jsx("p", { className: "font-semibold", children: "This practice could not be opened" }), t.jsx(y, { className: "mt-4 cursor-pointer", onClick: () => e("/institute"), children: "Back to My Institute" })] }) }

function xe({ own: e }) { const r = _(),
    o = me(e.text),
    x = o ? e.hindiLayoutId && e.hindiLayoutId !== "english-qwerty" ? e.hindiLayoutId : "remington-gail" : "english-qwerty",
    { currentLayoutId: c, pinLayout: v, availableLayouts: w } = U();
  a.useEffect(() => { const s = x in w ? x : o ? "remington-gail" : "english-qwerty"; return v(s) }, [x, o, v, w]); const [i, R] = a.useState(null), [P, S] = a.useState(!1), [d, F] = a.useState(pe), j = s => { const n = Math.min(N, Math.max(b, d + s));
    F(n); try { localStorage.setItem(A, String(n)) } catch {} }, h = J(e.groupId, "own"), u = Math.max(0, e.requiredSec - e.doneSec), l = a.useMemo(() => ne(), []), p = a.useRef(null);
  a.useEffect(() => { const s = n => {!n.repeat && p.current === null && (p.current = Date.now()), l.press(Date.now(), n.repeat) }; return window.addEventListener("keydown", s, { capture: !0 }), () => window.removeEventListener("keydown", s, { capture: !0 }) }, [l]); const q = () => p.current === null ? 0 : Math.floor((Date.now() - p.current) / 1e3),
    z = Q({ trackPressedKeys: !1, enabled: i === null, altCodeOverrides: c === "krutidev" ? W : c === "remington-gail" || c === "remington-cbi" ? X : void 0 }),
    D = a.useMemo(() => { const s = e.text.split(/\s+/).filter(Boolean).length || 1,
        n = Math.max(1, Math.min(Math.ceil(5e3 / s), Math.ceil(Math.max(u, 60) / s) + 1)); return Array(n).fill(e.text.trim()).join(" ") }, [e.text, u]),
    { typedDisplay: I } = H({ targetText: D, mode: "practice", keyPress: z, quietClock: !0, quietStatsShown: V, backspaceMode: "unrestricted", spaceSkipFillsTyped: !1, allowTabSkip: !1, endOfPassage: "never" }),
    k = a.useMemo(() => G($(I, c)), [I, c]),
    T = a.useRef(null);
  a.useEffect(() => { const s = T.current;
    s && (s.scrollTop = s.scrollHeight) }, [k]); const M = a.useRef(!1),
    f = a.useMemo(() => crypto.randomUUID(), []),
    m = a.useCallback(() => { const s = l.seconds(),
        n = q(); if (M.current) return e.doneSec + Math.min(s, n); if (s <= 0 || n < re) return S(!0), e.doneSec;
      M.current = !0; const C = { clientAttemptId: f, examName: e.examName?.trim() || (o ? "Hindi Typing" : "English Typing"), mode: "practice_free", language: o ? "hindi" : "english", layoutId: c, passageId: h, passageLabel: `${e.exerciseTitle} · Own practice`, targetText: e.text, durationSec: n, timeTakenSec: n, scoreInputs: { step: "own", activeSec: s } }; return oe(e.userId, C), Z(C).then(O => { ce(e.userId, f), (O.saved || O.reason === "queued") && de(e.userId, { passageRef: h, clientAttemptId: f, step: "own", activeSec: s, timeTakenSec: n }) }).finally(() => S(!0)), e.doneSec + Math.min(s, n) }, [l, e, o, c, h, f]),
    g = a.useRef(m);
  a.useEffect(() => { g.current = m }, [m]), a.useEffect(() => { const s = () => { g.current() }; return window.addEventListener("beforeunload", s), () => { window.removeEventListener("beforeunload", s), g.current() } }, []); const [E, B] = a.useState(u <= 0);
  a.useEffect(() => { if (i !== null) return; const s = setInterval(() => B(l.seconds() >= u), 1e3); return () => clearInterval(s) }, [l, u, i]); const K = () => { m(), r("/institute") },
    L = o ? "font-hindi" : ""; return t.jsxs("div", { className: "flex h-screen flex-col bg-background text-foreground", "data-testid": "own-practice", children: [t.jsxs("div", { className: "flex h-11 shrink-0 items-center gap-3 border-b px-3 text-sm", children: [t.jsx("button", { type: "button", onClick: K, className: "cursor-pointer rounded p-1 hover:bg-muted", title: "Back", "data-testid": "own-back", children: t.jsx(le, { className: "size-4" }) }), t.jsxs("span", { className: "truncate font-bold", children: [e.exerciseTitle, " · Own practice"] }), t.jsxs("span", { className: "flex shrink-0 items-center rounded border", role: "group", "aria-label": "Font size", children: [t.jsx("button", { type: "button", onClick: () => j(-2), disabled: d <= b, className: "cursor-pointer p-1 hover:bg-muted disabled:cursor-default disabled:opacity-40", title: "Smaller text", "data-testid": "own-font-down", children: t.jsx(ue, { className: "size-3.5" }) }), t.jsx("span", { className: "w-7 select-none text-center text-xs tabular-nums", "data-testid": "own-font-size", children: d }), t.jsx("button", { type: "button", onClick: () => j(2), disabled: d >= N, className: "cursor-pointer p-1 hover:bg-muted disabled:cursor-default disabled:opacity-40", title: "Larger text", "data-testid": "own-font-up", children: t.jsx(ee, { className: "size-3.5" }) })] }), t.jsxs("span", { className: "ml-auto flex items-center gap-1.5 text-muted-foreground", "data-testid": "own-hint", children: [t.jsx(te, { className: "size-3.5", "aria-hidden": !0 }), "Type for ", e.minutes, " ", e.minutes === 1 ? "minute" : "minutes", " in all. Only typing counts; you can stop and come back."] })] }), t.jsxs("div", { className: "mx-auto flex w-full max-w-5xl min-h-0 flex-1 flex-col gap-3 p-4", children: [t.jsx("div", { className: `max-h-[40%] shrink-0 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border bg-muted/40 p-4 leading-relaxed ${L}`, style: { fontSize: d }, "data-testid": "own-reference", children: e.text }), t.jsx("div", { ref: T, className: `min-h-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border-2 border-primary/40 bg-card p-4 leading-relaxed ${L}`, style: { fontSize: d }, "data-testid": "own-typed", children: k || t.jsx("span", { className: "text-muted-foreground", children: "Start typing. What you type appears here." }) }), t.jsx("div", { className: "flex shrink-0 justify-end", children: t.jsx(y, { className: "cursor-pointer", disabled: !E || i !== null, onClick: () => R(m()), "data-testid": "own-finish", children: E ? "Required time done — continue or finish" : "Keep typing" }) })] }), i !== null && t.jsx("div", { className: "fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4", "data-testid": "own-done", children: t.jsxs("div", { className: "w-full max-w-sm space-y-4 rounded-2xl bg-card p-8 text-center shadow-2xl", children: [t.jsx(se, { className: "mx-auto size-10 text-emerald-600", "aria-hidden": !0 }), t.jsx("h2", { className: "text-xl font-bold", children: i >= e.requiredSec ? "Own practice done" : "Saved" }), t.jsx("p", { className: "text-muted-foreground", "data-testid": "own-minutes", children: ae(i, e.requiredSec) }), i >= e.requiredSec && t.jsx(ie, { afterTaskId: null, groupId: e.groupId, ready: P }), t.jsx(y, { variant: "outline", className: "w-full cursor-pointer", onClick: () => r("/institute"), children: "Back to My Institute" })] }) })] }) }
export { Se as default, fe as readOwnPractice };
