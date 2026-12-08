const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./handsScene-DB_dxUj6.js", "./typing-engine-DEiMlmIA.js", "./RatingPrompt-DxbzK8QX.js", "./index-Bmez8QEm.js", "./index-D_z71gS3.css", "./lessons-Cn7TwcjB.js", "./ResultBrandMark-Cin1228h.js", "./OldPassagesPanel-DNtHVadW.js", "./chevron-down-D9RBnLCv.js", "./lock-Cf97PMMX.js", "./search-AH_8ZA7P.js", "./ShareResultCard-C4QrpYO4.js", "./share-2-7gJoIgeA.js", "./arrow-left-3RzU7e3L.js", "./image-CWNfcL93.js", "./lessonName-DFeGF2ek.js", "./chevron-left-DNsM8Lhm.js", "./text-align-start-CGlzYNKh.js", "./sliders-horizontal-B-ki6rOJ.js", "./volume-x-BDnuKDQX.js", "./rotate-ccw-B_74lKIp.js", "./trophy-NoOe3-du.js", "./arrow-right-RF-fJz-D.js"]))) => i.map(i => d[i]);
import { j as e, a as o, aa as Ks, u as Ms, ab as Cs, ac as kn, F as ss, ad as vn, x as Sn, E as En, d as Et, n as Lt, ae as Ln, af as Tn, z as Tt, C as Kt, ag as Kn, ah as Mn, ai as Cn, aj as _n, J as Dn, N as An, A as $n, B as Rn } from "./typing-engine-DEiMlmIA.js";
import { V as Pn, W as ot, R as Fn } from "./RatingPrompt-DxbzK8QX.js";
import { c as Bn, bF as On, bG as _s, bH as Wn, bI as $t, aL as ve, bJ as In, bK as Hn, b4 as Ds, ai as Gn, bL as zn, u as Vn, D as Un, bM as qn, bN as Qn, S as Yn, ao as Xn, aj as Zn, i as Jn, bO as er, bP as tr, bQ as sr, aw as Mt, bR as ns, B as O, bS as rs, bT as as, bU as is, bV as nr, bW as rr, a as ar, bX as lt, bY as ct, bZ as Ke, b_ as Ct, aQ as ir, b$ as Rt, c0 as or, b0 as lr, c1 as Oe, aE as os, aF as ls, aB as cs, aC as ds, aD as hs, O as cr, c2 as dr, ax as hr } from "./index-Bmez8QEm.js";
import { g as fr, a as ur, b as mr, P as gr } from "./lessons-Cn7TwcjB.js";
import { R as xr } from "./ResultBrandMark-Cin1228h.js";
import { f as pr, c as yr, E as br, l as wr, a as fs, H as jr, O as Nr, Q as kr } from "./OldPassagesPanel-DNtHVadW.js";
import { S as vr } from "./ShareResultCard-C4QrpYO4.js";
import { l as _t } from "./lessonName-DFeGF2ek.js";
import { A as Sr } from "./arrow-left-3RzU7e3L.js";
import { C as Er } from "./chevron-left-DNsM8Lhm.js";
import { C as us } from "./chevron-down-D9RBnLCv.js";
import { L as dt } from "./lock-Cf97PMMX.js";
import { T as Lr } from "./text-align-start-CGlzYNKh.js";
import { S as Tr } from "./sliders-horizontal-B-ki6rOJ.js";
import { V as Kr } from "./volume-x-BDnuKDQX.js";
import { R as ms } from "./rotate-ccw-B_74lKIp.js";
import { T as Mr } from "./trophy-NoOe3-du.js";
import { S as Cr } from "./share-2-7gJoIgeA.js";
import { A as gs } from "./arrow-right-RF-fJz-D.js";
const _r = [
    ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }]
  ],
  Dr = Bn("move-horizontal", _r);

function Ar(s) { const t = s.layoutId === "english-qwerty" ? "english" : "hindi",
    r = s.composedTypedText.replace(/\s+/g, " ").trim(),
    a = On(s.targetText, t, s.layoutId).split(/\s+/).filter(Boolean),
    i = r ? r.split(" ") : []; let l = 0;
  i.forEach((b, h) => { b === a[h] && l++ }); const c = Math.max(s.elapsedSec, 1) / 60,
    u = i.length - l,
    y = r.length / 5 / c,
    g = Math.max(0, y - u / c),
    w = i.length > 0 ? l / i.length * 100 : 0,
    S = b => Math.round(b * 100) / 100; return { wordsTyped: i.length, correct: l, wrong: u, grossWpm: S(y), netWpm: S(g), accuracy: S(w), minutes: c } }
const As = [{ code: "NumLock", label: "Num", char: null, finger: 4, col: 1, row: 1 }, { code: "NumpadDivide", label: "/", char: "/", finger: 5, col: 2, row: 1 }, { code: "NumpadMultiply", label: "*", char: "*", finger: 6, col: 3, row: 1 }, { code: "NumpadSubtract", label: "-", char: "-", finger: 7, col: 4, row: 1 }, { code: "Numpad7", label: "7", char: "7", finger: 4, col: 1, row: 2 }, { code: "Numpad8", label: "8", char: "8", finger: 5, col: 2, row: 2 }, { code: "Numpad9", label: "9", char: "9", finger: 6, col: 3, row: 2 }, { code: "NumpadAdd", label: "+", char: "+", finger: 7, col: 4, row: 2, rowSpan: 2 }, { code: "Numpad4", label: "4", char: "4", finger: 4, col: 1, row: 3 }, { code: "Numpad5", label: "5", char: "5", finger: 5, col: 2, row: 3 }, { code: "Numpad6", label: "6", char: "6", finger: 6, col: 3, row: 3 }, { code: "Numpad1", label: "1", char: "1", finger: 4, col: 1, row: 4 }, { code: "Numpad2", label: "2", char: "2", finger: 5, col: 2, row: 4 }, { code: "Numpad3", label: "3", char: "3", finger: 6, col: 3, row: 4 }, { code: "NumpadEnter", label: "Enter", char: null, finger: 7, col: 4, row: 4, rowSpan: 2 }, { code: "Numpad0", label: "0", char: "0", finger: 9, col: 1, row: 5, colSpan: 2 }, { code: "NumpadDecimal", label: ".", char: ".", finger: 6, col: 3, row: 5 }],
  $r = new Map(As.filter(s => s.char).map(s => [s.char, s]));

function ft(s) { return s ? $r.get(s) ?? null : null }
const $s = "tw_number_keys";

function Rr() { try { return localStorage.getItem($s) === "numpad" ? "numpad" : "row" } catch { return "row" } }

function Pr(s) { try { localStorage.setItem($s, s) } catch {} }
const Rs = "passage_scroll";

function Fr() { return _s(Rs, [])[0] === "manual" ? "manual" : "auto" }

function Br(s) { Wn(Rs, [s], $t) }
const Or = { 4: "bg-sky-300/80 dark:bg-sky-500/60", 5: "bg-emerald-300/80 dark:bg-emerald-500/60", 6: "bg-amber-300/80 dark:bg-amber-500/60", 7: "bg-rose-300/80 dark:bg-rose-500/60", 9: "bg-violet-300/80 dark:bg-violet-500/60" };

function Wr({ nextCharacter: s, pressedKeys: t = new Set, showFingerGuide: r = !0, className: a }) { const i = ft(s); return e.jsx("div", { className: ve("select-none rounded-xl bg-gray-200 p-2 dark:bg-gray-800", a), role: "img", "aria-label": i ? `Numeric keypad, next key ${i.label}` : "Numeric keypad", children: e.jsx("div", { className: "grid gap-1", style: { gridTemplateColumns: "repeat(4, 2.8rem)", gridTemplateRows: "repeat(5, 2.25rem)" }, children: As.map(l => { const c = i?.code === l.code,
          u = t.has(l.code); return e.jsx("div", { className: ve("relative flex items-center justify-center rounded-md border-2 font-semibold transition-all duration-100", "shadow-[0_2px_0_0_rgba(0,0,0,0.15)]", l.char ? "text-[15px] text-gray-800 dark:text-gray-100" : "text-[10px] text-gray-600 dark:text-gray-300", c ? "bg-amber-400 border-amber-600 ring-2 ring-amber-400/70 -translate-y-1 scale-[1.06] text-amber-950" : r && l.char ? Or[l.finger] ?? "bg-white" : "bg-white dark:bg-gray-700", !c && "border-gray-500", i && !c && !u && "opacity-80", u && "scale-[0.98] translate-y-0 bg-blue-200 border-blue-400"), style: { gridColumn: `${l.col} / span ${l.colSpan??1}`, gridRow: `${l.row} / span ${l.rowSpan??1}` }, children: l.label }, l.code) }) }) }) }

function Je(...s) { return In(Hn(s)) }
const Ir = ["bg-rose-400 dark:bg-rose-500/60", "bg-amber-300 dark:bg-amber-500/60", "bg-emerald-400 dark:bg-emerald-500/60", "bg-sky-400 dark:bg-sky-500/60", "bg-sky-400 dark:bg-sky-500/60", "bg-emerald-400 dark:bg-emerald-500/60", "bg-amber-300 dark:bg-amber-500/60", "bg-rose-400 dark:bg-rose-500/60", "bg-violet-400 dark:bg-violet-500/60", "bg-violet-400 dark:bg-violet-500/60"],
  Hr = { WebkitTextStroke: "0.6px transparent" },
  Gr = { WebkitTextStroke: "0.6px currentColor" },
  zr = o.memo(function({ mapping: t, modifierState: r, isPressed: a = !1, isNext: i = !1, isNextPreHinted: l = !1, isWrong: c = !1, isDimmed: u = !1, showFingerGuide: y = !1, isTabHint: g = !1, finger: w }) { const S = (() => { switch (r) {
          case "shift":
            return t.shift;
          case "altgr":
            return t.altgr;
          case "altgr-shift":
            return t.altgrShift;
          default:
            return t.normal } })(),
      b = Ir[w ?? t.finger],
      h = Vr(t.key, t.label),
      N = !t.normal && !t.shift && !t.altgr && !t.altgrShift; return e.jsx("div", { className: Je("relative flex items-center justify-center", "h-9 rounded-md", "border-2", "select-none cursor-default", "transition-all duration-100", "shadow-[0_2px_0_0_rgba(0,0,0,0.15)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.4)]", c ? "bg-red-500/15" : i ? "bg-amber-400 dark:bg-amber-400" : l ? "bg-amber-100 dark:bg-amber-900/30" : N ? "bg-gray-300 dark:bg-gray-600" : y ? b : "bg-white dark:bg-gray-700", c ? "border-red-500 ring-2 ring-red-500/50 scale-105" : i ? "border-amber-600 ring-2 ring-amber-400/70 -translate-y-1.5 shadow-[0_5px_0_0_rgba(146,64,14,0.8),0_8px_16px_-2px_rgba(217,119,6,0.5)] scale-[1.08]" : l ? "border-amber-400/60 ring-1 ring-amber-400/30" : g ? "border-orange-400/70 ring-1 ring-orange-400/40 animate-pulse" : N ? "border-gray-400 dark:border-gray-500" : "border-gray-500 dark:border-gray-400", u && "opacity-80", a && "translate-y-0 shadow-[0_1px_0_0_rgba(0,0,0,0.1)] scale-[0.98]"), children: N ? e.jsx("span", { className: Je("text-[10px] font-semibold px-1 text-center leading-tight", i ? "text-amber-900" : l ? "text-amber-800 dark:text-amber-300" : "text-gray-600 dark:text-gray-300"), children: h }) : e.jsxs("div", { className: "flex flex-col items-center justify-between w-full h-full py-0.5 px-1", children: [e.jsx("div", { className: Je("w-full text-[10px] font-bold leading-none", i ? "text-amber-900" : l ? "text-amber-700 dark:text-amber-400" : "text-gray-700 dark:text-gray-300"), children: h }), e.jsx("div", { className: Je("font-hindi text-[18px] leading-none font-semibold", i ? "text-gray-900" : l ? "text-amber-800 dark:text-amber-300" : "text-gray-900 dark:text-gray-100"), style: i ? Gr : Hr, children: S || " " })] }) }) });

function Vr(s, t) { if (t && t !== s) return t; const r = { Backquote: "`", Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/", Space: "Space", Backspace: "Backspace", Tab: "Tab", Enter: "Enter", ShiftLeft: "Shift", ShiftRight: "Shift", CapsLock: "Caps" }; return r[s] ? r[s] : s.startsWith("Key") ? s.replace("Key", "") : s.startsWith("Digit") ? s.replace("Digit", "") : s }

function Ur(s, t, r) { return r }

function qr(s) { return s <= 3 ? { hand: "left", finger: s } : s <= 7 ? { hand: "right", finger: 7 - s } : { hand: s === 8 ? "left" : "right", finger: 4 } }
const Qr = "1.8rem",
  Yr = new Set(["Backquote", "Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Tab", "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "CapsLock", "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "ShiftLeft", "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "ControlLeft", "AltLeft", "Space"]),
  Xr = new Set;

function Zr({ modifierState: s, pressedKeys: t = Xr, nextCharacter: r, showFingerGuide: a = !0, className: i, isTutorMode: l = !1, wrongKeyCode: c = null, showTabHint: u = !1, numpad: y = !1 }) { const g = Ks(),
    { currentLayout: w } = g,
    { currentLayoutId: S } = Ms(),
    b = y && !!ft(r),
    h = b ? void 0 : r,
    N = h ? g.findKeysForCharacter(h) : [],
    E = N.find(P => P.modifierState === s) || N[0],
    p = E?.key,
    C = E?.modifierState === "shift",
    G = E?.modifierState === "altgr" || E?.modifierState === "altgr-shift",
    L = p ? Yr.has(p) ? "ShiftRight" : "ShiftLeft" : null; return e.jsx("div", { className: Je("select-none flex flex-col", i), children: e.jsxs("div", { className: "flex-none flex items-start justify-center gap-3", children: [e.jsx("div", { className: "bg-gray-200 dark:bg-gray-800 p-2 rounded-xl space-y-1.5", children: w.rows.map((P, W) => e.jsx("div", { className: "grid gap-1", style: { gridTemplateColumns: Jr(W, w.name), gridAutoColumns: Qr }, children: P.map(T => { const oe = C && s !== "shift" && T.key === L,
              I = C && s === "shift" && p === T.key,
              _ = G && T.key === "AltRight",
              k = !C && !G && p === T.key && s === "normal" || oe || I || _,
              F = !k && (C && s !== "shift" && p === T.key || G && s !== "altgr" && p === T.key),
              me = !!p && !k && !F && !t.has(T.key); return e.jsx(zr, { mapping: Cs(T, S), modifierState: s, isPressed: t.has(T.key), isNext: k, isNextPreHinted: F, isWrong: c === T.key, isDimmed: me, showFingerGuide: a, isTabHint: u && T.key === "Tab", finger: Ur(S, T.key, T.finger) }, T.key) }) }, W)) }), y && e.jsx(Wr, { nextCharacter: b ? r : void 0, pressedKeys: t, showFingerGuide: a })] }) }) }

function Jr(s, t) { const r = "minmax(2.8rem, 2.8rem)"; switch (s) {
    case 0:
      return `
        repeat(13, ${r})
        minmax(5.6rem, 5.6rem)
      `;
    case 1:
      return `
        minmax(4.2rem, 4.2rem)   /* Tab */
        repeat(12, ${r})
        minmax(4.2rem, 4.2rem)   /* \\ */
      `;
    case 2:
      return `
        minmax(4.9rem, 4.9rem)   /* Caps */
        repeat(11, ${r})
        minmax(6.3rem, 6.3rem)   /* Enter */
      `;
    case 3:
      return `
        minmax(6.3rem, 6.3rem)   /* Shift */
        repeat(10, ${r})
        minmax(6.3rem, 6.3rem)   /* Shift */
      `;
    case 4:
      return `
        minmax(3.5rem, 3.5rem)
        minmax(3.5rem, 3.5rem)
        minmax(28rem, 28rem)
        minmax(3.5rem, 3.5rem)
        minmax(3.5rem, 3.5rem)
      `;
    default:
      return "" } }
const ea = 400,
  xs = 150,
  ta = 1;

function sa(s, t) { if (typeof getComputedStyle != "function") return; const r = parseFloat(getComputedStyle(s).lineHeight); if (!(r > 0)) return; const a = s.getBoundingClientRect(),
    i = t.getBoundingClientRect(),
    l = (i.top + i.bottom) / 2 - a.top - s.clientTop + s.scrollTop,
    c = l - r / 2,
    u = l + r / 2;
  c >= s.scrollTop - .5 && u <= s.scrollTop + s.clientHeight + .5 || (s.scrollTop = Math.max(0, Math.round(c - r * ta))) }
const na = 400;

function ra({ text: s, boxRef: t }) { const [r, a] = o.useState([]), i = o.useMemo(() => r.join(""), [r]), l = s.startsWith(i), c = l ? s.slice(i.length) : s; return o.useLayoutEffect(() => { if (!l) { a([]); return } const u = c.length < na ? void 0 : [...t.current?.childNodes ?? []].find(h => h.nodeType === 3); if (!u) return; const y = []; for (let h = 1; h < c.length; h++) c[h - 1] === " " && c[h] !== " " && y.push(h); if (y.length === 0) return; const g = document.createRange(); if (typeof g.getBoundingClientRect != "function") return; const w = h => (g.setStart(u, h), g.setEnd(u, h + 1), g.getBoundingClientRect().top),
      S = h => { let N = 0,
          E = y.length - 1; for (; N < E;) { const p = N + E >> 1;
          w(y[p]) < h - 1 ? N = p + 1 : E = p } return N }; let b = S(w(y[y.length - 1])); for (; b > 0 && new RegExp("\\p{M}", "u").test(c[y[b]]);) b = S(w(y[b - 1]));
    b > 0 && a(h => [...h, c.slice(0, y[b])]) }, [c, l, t]), o.useEffect(() => { const u = t.current; if (!u || typeof ResizeObserver > "u") return; let y = u.clientWidth; const g = new ResizeObserver(() => { u.clientWidth !== y && (y = u.clientWidth, a([])) }); return g.observe(u), () => g.disconnect() }, [t]), e.jsxs(e.Fragment, { children: [l && r.map((u, y) => e.jsx("div", { children: u }, y)), c] }) }
const Ps = { WebkitTextStroke: "0.8px transparent" },
  aa = { WebkitTextStrokeColor: "currentColor" },
  Fs = "var(--font-devanagari, 'Noto Sans Devanagari'), 'Noto Sans Devanagari', 'Mangal', sans-serif",
  ia = { fontFamily: Fs, ...Ps },
  oa = o.memo(function({ glyphs: t, firstIndex: r, typedCount: a, curAt: i, isCurWord: l, err: c, exam: u, showPosition: y, showErrors: g, currentRef: w }) { const S = a === t.length,
      b = u && S && g && c.includes("1"); return e.jsx("span", { ref: l ? w : void 0, "data-current-word": l || void 0, className: ve("rounded-md px-0.5 transition-colors", l && y && "bg-amber-200/80 ring-2 ring-amber-400 dark:bg-amber-500/25", u && y && S && (g ? b ? "text-red-600 dark:text-red-400" : "text-green-700 dark:text-green-400" : "text-foreground"), u && y && !S && !l && "text-muted-foreground", u && y && l && "text-foreground font-semibold"), children: t.map((h, N) => { const E = r + N; if (u || !y) return e.jsx("span", { children: h }, E); const p = N < a,
          C = N === i; return e.jsx("span", { className: ve(p && (g ? c[N] === "1" ? "text-red-600 dark:text-red-400" : "text-green-700 dark:text-green-400" : "text-foreground"), !p && !C && "text-muted-foreground", C && y && "text-primary underline decoration-amber-500 decoration-[3px] underline-offset-[6px]"), style: C && y ? aa : void 0, children: h }, E) }) }) });

function la({ graphemes: s, starts: t, decomposedLength: r, currentIndex: a, errors: i, typedText: l, isComplete: c, isHindi: u, highlightMode: y = "word-error", exam: g = !1, scrolling: w = "auto" }) { const S = y !== "none",
    b = y === "word-error",
    h = j => t[j + 1] ?? r,
    N = o.useMemo(() => new Set(i), [i]),
    E = o.useMemo(() => { const j = []; let x = -1; return s.forEach((d, M) => { d === " " ? (x >= 0 && j.push({ first: x, last: M - 1 }), x = -1) : d.startsWith(" ") ? (x >= 0 && j.push({ first: x, last: M - 1 }), x = M) : x < 0 && (x = M) }), x >= 0 && j.push({ first: x, last: s.length - 1 }), j }, [s]); let p = -1; { let j = 0,
      x = s.length - 1,
      d = -1; for (; j <= x;) { const M = j + x >> 1;
      t[M] <= a ? (d = M, j = M + 1) : x = M - 1 } d >= 0 && a < h(d) && (p = d) } let C = -1; if (!c && p >= 0) { let j = 0,
      x = E.length - 1; for (; j <= x;) { const d = j + x >> 1;
      E[d].last >= p ? (C = d, x = d - 1) : j = d + 1 } } const G = o.useRef(null),
    L = o.useRef(null);
  o.useEffect(() => { L.current && (L.current.scrollTop = L.current.scrollHeight) }, [l]); const P = j => { for (let x = t[j]; x < h(j); x++)
        if (N.has(x)) return !0; return !1 },
    { layout: W, wordAt: T, glyphs: oe } = o.useMemo(() => { const j = [],
        x = [],
        d = []; let M = 0; for (let Z = 0; Z < s.length; Z++) { const K = E[M]; if (K && Z === K.first) { x.push(j.length); const v = s[Z].startsWith(" ");
          v && j.push(e.jsx("span", { children: " " }, `s${Z}`)), j.push({ word: M }), d.push(s.slice(K.first, K.last + 1).map((D, ye) => ye === 0 && v ? D.slice(1) : D)), Z = K.last, M++ } else j.push(e.jsx("span", { children: " " }, Z)) } return { layout: j, wordAt: x, glyphs: d } }, [s, E]),
    I = o.useRef(null),
    _ = o.useRef(null);
  o.useLayoutEffect(() => { w === "auto" && I.current && G.current && sa(I.current, G.current) }, [C, w]); const [fe, k] = o.useState({ words: null, upTo: 0 }), F = E.length > ea, Q = !F || C < 0 ? E.length : Math.min(E.length, Math.max(C + xs, fe.words === E ? fe.upTo : 0)), me = Q >= E.length ? W.length : T[Q], Y = []; for (let j = 0; j < me; j++) { const x = W[j]; if (!("word" in x)) { Y.push(x); continue } const d = x.word,
      M = E[d],
      Z = M.last - M.first + 1; let K = a >= h(M.last) ? Z : 0; if (K === 0 && a >= h(M.first))
      for (let D = M.first; D <= M.last && a >= h(D); D++) K++; let v = ""; if (b && S && K > 0)
      for (let D = 0; D < K; D++) v += P(M.first + D) ? "1" : "0";
    Y.push(e.jsx(oa, { glyphs: oe[d], firstIndex: M.first, typedCount: K, curAt: p >= M.first && p <= M.last ? p - M.first : -1, isCurWord: d === C, err: v, exam: g, showPosition: S, showErrors: b, currentRef: G }, `w${d}`)) } o.useLayoutEffect(() => { const j = I.current,
      x = _.current; if (!j || !x || Q <= 0) return; const d = j.scrollHeight - x.offsetHeight;
    x.style.height = `${Math.round(d/Q*(E.length-Q))}px` }, [Q, E]); const qe = () => { const j = I.current,
        x = _.current; if (!j || !x) return; const d = j.scrollHeight - x.offsetHeight,
        M = j.scrollTop + j.clientHeight; if (M < d - 200) return; const Z = d / Math.max(1, Q),
        K = Math.min(E.length, Math.ceil((M + 400) / Math.max(1, Z)) + xs);
      K > Q && k({ words: E, upTo: K }) },
    Ce = u ? { fontFamily: Fs } : void 0; return e.jsxs("div", { className: "flex flex-col gap-2 shrink-0", children: [e.jsxs("div", { className: ve("max-h-40 overflow-y-auto rounded-lg border bg-card px-5 py-3 leading-[2.3] select-none", u ? "text-[26px]" : "text-[22px] tracking-wide"), style: u ? ia : Ps, "data-testid": "lesson-paragraph", ref: I, onScroll: F ? qe : void 0, children: [Y, Q < E.length && e.jsx("div", { ref: _, "aria-hidden": "true" })] }), e.jsxs("div", { ref: L, className: ve("h-20 overflow-y-auto rounded-lg border border-dashed bg-white px-5 py-2 leading-[1.9] text-black dark:bg-zinc-900 dark:text-white", u ? "text-[22px]" : "text-[19px]"), style: Ce, "data-testid": "lesson-typed", "aria-label": "What you have typed", children: [e.jsx(ra, { text: l, boxRef: L }), !c && e.jsx("span", { className: "ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-primary" })] })] }) }
const ca = { Backquote: { hand: "left", finger: 0 }, Digit1: { hand: "left", finger: 0 }, Digit2: { hand: "left", finger: 1 }, Digit3: { hand: "left", finger: 2 }, Digit4: { hand: "left", finger: 3 }, Digit5: { hand: "left", finger: 3 }, Tab: { hand: "left", finger: 0 }, KeyQ: { hand: "left", finger: 0 }, KeyW: { hand: "left", finger: 1 }, KeyE: { hand: "left", finger: 2 }, KeyR: { hand: "left", finger: 3 }, KeyT: { hand: "left", finger: 3 }, CapsLock: { hand: "left", finger: 0 }, KeyA: { hand: "left", finger: 0 }, KeyS: { hand: "left", finger: 1 }, KeyD: { hand: "left", finger: 2 }, KeyF: { hand: "left", finger: 3 }, KeyG: { hand: "left", finger: 3 }, ShiftLeft: { hand: "left", finger: 0 }, KeyZ: { hand: "left", finger: 0 }, KeyX: { hand: "left", finger: 1 }, KeyC: { hand: "left", finger: 2 }, KeyV: { hand: "left", finger: 3 }, KeyB: { hand: "left", finger: 3 }, ControlLeft: { hand: "left", finger: 0 }, AltLeft: { hand: "left", finger: 0 }, Space: { hand: "left", finger: 4 }, Digit6: { hand: "right", finger: 3 }, Digit7: { hand: "right", finger: 3 }, Digit8: { hand: "right", finger: 2 }, Digit9: { hand: "right", finger: 1 }, Digit0: { hand: "right", finger: 0 }, Minus: { hand: "right", finger: 0 }, Equal: { hand: "right", finger: 0 }, Backspace: { hand: "right", finger: 0 }, KeyY: { hand: "right", finger: 3 }, KeyU: { hand: "right", finger: 3 }, KeyI: { hand: "right", finger: 2 }, KeyO: { hand: "right", finger: 1 }, KeyP: { hand: "right", finger: 0 }, BracketLeft: { hand: "right", finger: 0 }, BracketRight: { hand: "right", finger: 0 }, Backslash: { hand: "right", finger: 0 }, KeyH: { hand: "right", finger: 3 }, KeyJ: { hand: "right", finger: 3 }, KeyK: { hand: "right", finger: 2 }, KeyL: { hand: "right", finger: 1 }, Semicolon: { hand: "right", finger: 0 }, Quote: { hand: "right", finger: 0 }, Enter: { hand: "right", finger: 0 }, KeyN: { hand: "right", finger: 3 }, KeyM: { hand: "right", finger: 3 }, Comma: { hand: "right", finger: 2 }, Period: { hand: "right", finger: 1 }, Slash: { hand: "right", finger: 0 }, ShiftRight: { hand: "right", finger: 0 }, AltRight: { hand: "right", finger: 0 }, ControlRight: { hand: "right", finger: 0 } };

function Bs(s, t) { let r; return r ??= ca[t], r ? r.finger === 4 ? "T" : `${r.hand==="left"?"L":"R"}${5-r.finger}` : null }
const da = { L5: "KeyA", L4: "KeyS", L3: "KeyD", L2: "KeyF", R2: "KeyJ", R3: "KeyK", R4: "KeyL", R5: "Semicolon" };

function ps(s) { return da }

function ha(s, t) { const r = t[0]; if (!r || r.modifierState !== "normal" && r.modifierState !== "shift") return null; const a = Bs(s, r.key); if (!a) return null; const i = r.modifierState === "shift",
    l = a[0] !== "R"; return { code: r.key, shift: i, finger: a, shiftCode: i ? l ? "ShiftRight" : "ShiftLeft" : null, shiftFinger: i ? l ? "R5" : "L5" : null } }

function fa(s) { const t = new Map; for (const r of kn[s].rows.flat()) { const a = Cs(r, s);
    t.set(r.key, { code: r.key, normal: a.normal, shift: a.shift, finger: Bs(s, r.key) }) } return t }
const We = 1100,
  Ie = 640,
  ys = .019,
  Pt = { fov: 22, height: .544, lookZ: .045 },
  ua = [
    [
      ["Backquote", 1],
      ["Digit1", 1],
      ["Digit2", 1],
      ["Digit3", 1],
      ["Digit4", 1],
      ["Digit5", 1],
      ["Digit6", 1],
      ["Digit7", 1],
      ["Digit8", 1],
      ["Digit9", 1],
      ["Digit0", 1],
      ["Minus", 1],
      ["Equal", 1],
      ["Backspace", 2]
    ],
    [
      ["Tab", 1.5],
      ["KeyQ", 1],
      ["KeyW", 1],
      ["KeyE", 1],
      ["KeyR", 1],
      ["KeyT", 1],
      ["KeyY", 1],
      ["KeyU", 1],
      ["KeyI", 1],
      ["KeyO", 1],
      ["KeyP", 1],
      ["BracketLeft", 1],
      ["BracketRight", 1],
      ["Backslash", 1.5]
    ],
    [
      ["CapsLock", 1.75],
      ["KeyA", 1],
      ["KeyS", 1],
      ["KeyD", 1],
      ["KeyF", 1],
      ["KeyG", 1],
      ["KeyH", 1],
      ["KeyJ", 1],
      ["KeyK", 1],
      ["KeyL", 1],
      ["Semicolon", 1],
      ["Quote", 1],
      ["Enter", 2.25]
    ],
    [
      ["ShiftLeft", 2.25],
      ["KeyZ", 1],
      ["KeyX", 1],
      ["KeyC", 1],
      ["KeyV", 1],
      ["KeyB", 1],
      ["KeyN", 1],
      ["KeyM", 1],
      ["Comma", 1],
      ["Period", 1],
      ["Slash", 1],
      ["ShiftRight", 2.75]
    ],
    [
      ["ControlLeft", 1.25],
      ["MetaLeft", 1.25],
      ["AltLeft", 1.25],
      ["Space", 6.25],
      ["AltRight", 1.25],
      ["MetaRight", 1.25],
      ["ContextMenu", 1.25],
      ["ControlRight", 1.25]
    ]
  ],
  Os = ua.flatMap((s, t) => { let r = 0; return s.map(([a, i]) => { const l = { code: a, row: t, x: r, w: i, cx: r + i / 2, cy: t + .5 }; return r += i, l }) }),
  ma = new Map(Os.map(s => [s.code, s]));

function Si(s) { const t = ma.get(s); if (!t) throw new Error(`finger guide: no key ${s}`); return t }
const Ws = Pt.height * Math.tan(Pt.fov / 2 * Math.PI / 180),
  ga = Ws * We / Ie;

function ut(s, t) { const r = (s - 7.5) * ys,
    a = (t - 2.5) * ys,
    i = r / ga,
    l = -(a - Pt.lookZ) / Ws; return [(i + 1) / 2 * We, (1 - l) / 2 * Ie] }
const xa = { Backquote: "`", Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/" };

function pa(s) { return s.startsWith("Key") ? s.slice(3) : s.startsWith("Digit") ? s.slice(5) : xa[s] ?? "" }
const bs = { Backspace: "⌫", Tab: "Tab", CapsLock: "Caps", Enter: "Enter", ShiftLeft: "Shift", ShiftRight: "Shift", ControlLeft: "Ctrl", MetaLeft: "Win", AltLeft: "Alt", Space: "Space", AltRight: "Alt", MetaRight: "Win", ContextMenu: "Menu", ControlRight: "Ctrl" },
  ya = { L5: "#7c5ce0", L4: "#0e9f9a", L3: "#f08a24", L2: "#1a56db", R2: "#1a56db", R3: "#f08a24", R4: "#0e9f9a", R5: "#7c5ce0", T: "#64748b" };

function ba(s) { const t = s.codePointAt(0); return t === void 0 || t === 2365 ? !1 : t >= 2304 && t <= 2307 || t >= 2362 && t <= 2383 || t >= 2385 && t <= 2391 || t >= 2402 && t <= 2403 }
const Ve = "font-family:var(--font-mukta),sans-serif",
  wa = "font-family:var(--font-devanagari),serif",
  Ue = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
  ja = { plate: "#eef2f8", key: "#ffffff", mod: "#f6f8fc", shadow: "#d5dcea", ink: "#0a1024", sub: "#8a94ad", outline: "#ebf0ff", outlineOk: "#e7f6ec", miss: "#fdecec", bump: "#9aa3b5" },
  Na = { plate: "#16191f", key: "#262b35", mod: "#1f232b", shadow: "#0b0d11", ink: "#f3f4f6", sub: "#8d96a8", outline: "#1c2a4d", outlineOk: "#123222", miss: "#3b1818", bump: "#6b7385" };

function ka(s, t, r, a = !1) { return Is(s, { target: null, shiftCode: null, layer: t, english: r, correct: !1, wrong: null, dark: a }, !0, () => !0) }

function va(s, t) { const r = new Set([t.target, t.shiftCode, t.wrong].filter(a => !!a)); return Is(s, t, !1, a => r.has(a)) }

function Is(s, t, r, a) { const [i, l] = ut(0, 0), [c, u] = ut(15, 5), y = (c - i) / 15, g = (u - l) / 5, w = t.correct ? "#15803d" : "#1a56db", S = t.dark ? Na : ja; let b = `<svg xmlns="http://www.w3.org/2000/svg" width="${We}" height="${Ie}" aria-hidden="true">`;
  r && (b += `<rect x="${i-12}" y="${l-12}" width="${c-i+24}" height="${u-l+24}" rx="20" fill="${S.plate}"/>`); for (const h of Os) { if (!a(h.code)) continue; const N = s.get(h.code),
      E = h.code in bs,
      p = t.wrong === h.code,
      C = t.target === h.code && h.code !== "Space" && !p,
      G = t.shiftCode === h.code || t.target === h.code && h.code === "Space",
      L = i + h.x * y + 2.5,
      P = l + h.row * g + 2.5,
      W = h.w * y - 5,
      T = g - 5; let oe = E ? S.mod : S.key,
      I = S.ink,
      _ = S.sub,
      fe = ""; if (C && (oe = w, I = _ = "#ffffff"), G && (oe = t.correct ? S.outlineOk : S.outline, I = _ = t.dark ? "#ffffff" : w, fe = w), p && (oe = S.miss, I = _ = "#ef4444", fe = "#dc2626"), b += `<rect x="${L}" y="${P+2.5}" width="${W}" height="${T}" rx="9" fill="${S.shadow}"/>`, C && !t.correct && (b += `<rect x="${L-5}" y="${P-5}" width="${W+10}" height="${T+10}" rx="13" fill="#1a56db" opacity="0.18"/>`), b += `<rect x="${L}" y="${P}" width="${W}" height="${T}" rx="9" fill="${oe}"${fe?` stroke="${fe}" stroke-width="2"`:""}/>`, h.row < 4 && N?.finger && N.finger !== "T" && !C && (b += `<rect x="${L+W/2-9}" y="${P+T-6}" width="18" height="3" rx="1.5" fill="${ya[N.finger]}" opacity="0.75"/>`), E) { const k = h.code === "Space";
      b += `<text x="${k?L+W/2:L+10}" y="${P+T/2+5}" font-size="12"${k?' text-anchor="middle"':""} fill="${G?I:_}" font-weight="${G?700:500}" style="${Ve}">${Ue(bs[h.code])}</text>`, t.shiftCode === h.code && (b += `<g transform="translate(${L+W-34} ${P+8})"><rect width="28" height="15" rx="7.5" fill="${w}"/><text x="14" y="11" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" style="${Ve}">HOLD</text></g>`) } else if (N) { if (t.english) { const k = /^[a-z]$/.test(N.normal),
          F = k ? N.normal.toUpperCase() : N.normal;!k && N.shift ? (b += `<text x="${L+W/2}" y="${P+T*.4}" font-size="12" text-anchor="middle" fill="${_}" style="${Ve}">${Ue(N.shift)}</text>`, b += `<text x="${L+W/2}" y="${P+T*.8}" font-size="16" font-weight="600" text-anchor="middle" fill="${I}" style="${Ve}">${Ue(F)}</text>`) : b += `<text x="${L+W/2}" y="${P+T*.66}" font-size="20" font-weight="600" text-anchor="middle" fill="${I}" style="${Ve}">${Ue(F)}</text>` } else { const k = t.layer === "shift" ? N.shift : N.normal,
          F = k && ba(k) ? "◌" + k : k;
        b += `<text x="${L+7}" y="${P+14}" font-size="10" fill="${_}" style="${Ve}">${Ue(pa(h.code))}</text>`, F && (b += `<text x="${L+W/2+3}" y="${P+T*.72}" font-size="${F.length>2?15:21}" font-weight="600" text-anchor="middle" fill="${I}" style="${wa}">${Ue(F)}</text>`) }(h.code === "KeyF" || h.code === "KeyJ") && (b += `<rect x="${L+6}" y="${P+T-7}" width="8" height="2.5" rx="1.2" fill="${C?"#fff":S.bump}"/>`) } } return b + "</svg>" }

function Sa(s, t) { return t.index > s.index && t.errors <= s.errors }
const Ea = "/models/hand-model.glb",
  La = 180;

function Ta(s) { const t = new MutationObserver(s); return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }), () => t.disconnect() }
const Ka = () => document.documentElement.classList.contains("dark"),
  Ma = "linear-gradient(to bottom, #000 56%, transparent 90%)",
  Bt = 14,
  et = Ie * .93,
  Ca = 378,
  _a = .33,
  ws = ut(0, 0)[0] - 20,
  Da = ut(15, 5)[0] + 20,
  Aa = .6,
  $a = 340 - Bt,
  Ra = 16;

function Pa(s, t) { const r = Math.min(s / We, t / Ca); if (r >= Aa) { const c = Math.min(et, r > 0 ? t / r : et); return { scale: r, visible: c, left: Math.max(0, (s - We * r) / 2) } } const a = Da - ws,
    i = Math.min(s / a, t / $a),
    l = Math.min(et, i > 0 ? t / i : et); return { scale: i, visible: l, left: (s - a * i) / 2 - ws * i } }

function js(s) { const t = Math.min(90, (Bt + s - 6) / Ie * 100); return t >= 90 ? Ma : `linear-gradient(to bottom, #000 ${Math.max(53,Math.min(56,t-12)).toFixed(1)}%, transparent ${t.toFixed(1)}%)` }

function Fa({ layoutId: s, step: t, charIndex: r, errorCount: a, wrongKeyCode: i, handStyle: l, instruction: c, onUnavailable: u, modelSource: y = Ea, boundsRef: g }) { const w = o.useRef(null),
    S = o.useRef(null),
    b = o.useRef(null),
    h = o.useRef(null),
    [N, E] = o.useState({ scale: 0, visible: et, left: 0 }),
    { scale: p, visible: C, left: G } = N,
    L = o.useRef({ step: t, layoutId: s, handStyle: l, onUnavailable: u, modelSource: y });
  L.current = { step: t, layoutId: s, handStyle: l, onUnavailable: u, modelSource: y }, o.useLayoutEffect(() => { const K = w.current; if (!K) return; const v = () => { const le = (g?.current ? g.current.getBoundingClientRect().bottom : window.innerHeight) - K.getBoundingClientRect().top - (g?.current ? 2 : Ra),
        be = Pa(K.clientWidth, le);
      E(ce => ce.scale === be.scale && ce.visible === be.visible && ce.left === be.left ? ce : be) };
    v(); const D = new ResizeObserver(v); return D.observe(K), D.observe(document.body), g?.current && D.observe(g.current), window.addEventListener("resize", v), () => { D.disconnect(), window.removeEventListener("resize", v) } }, [g]); const P = p > 0 && p < _a;
  o.useEffect(() => { let K = !1,
      v = null; return (async () => { try { const { createHandsScene: D } = await Ds(async () => { const { createHandsScene: ce } = await import("./handsScene-DB_dxUj6.js"); return { createHandsScene: ce } }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]), import.meta.url); if (K || !S.current || !b.current) return; const ye = window.matchMedia("(prefers-reduced-motion: reduce)").matches; if (v = await D(S.current, b.current, L.current.modelSource, { reducedMotion: ye, onContextLost: () => { K || L.current.onUnavailable() } }), K) { v.dispose(); return } const le = L.current;
        v.setHome(ps(le.layoutId)), v.setStyle(le.handStyle), v.show(le.step, !1), h.current = v; const be = window;
        be.__TW_GUIDE_PROBE__ && (be.__twGuide = v) } catch (D) { console.warn("[FingerGuide] 3D hands unavailable, showing the keyboard without hands", D), K || L.current.onUnavailable() } })(), () => { K = !0, v?.dispose(), h.current = null } }, []), o.useEffect(() => { h.current?.setHome(ps()) }, [s]), o.useEffect(() => { h.current?.setStyle(l) }, [l]); const W = o.useRef(r),
    T = o.useRef(a),
    oe = o.useRef(t),
    [I, _] = o.useState(null),
    [fe, k] = o.useState(null),
    F = o.useRef(i);
  F.current = i, o.useEffect(() => { i || k(null) }, [i]); const Q = t ? `${t.code}|${t.shift}` : "";
  o.useEffect(() => { const K = Sa({ index: W.current, errors: T.current }, { index: r, errors: a }),
      v = oe.current; if (W.current = r, T.current = a, oe.current = t, h.current?.show(t, K), K && F.current && k(F.current), K && v) { _(v); const D = setTimeout(() => _(null), La); return () => clearTimeout(D) } _(null) }, [Q, r, a]); const me = o.useMemo(() => fa(s), [s]),
    Y = I ?? t,
    [qe, Ce] = o.useState(!1);
  o.useEffect(() => { const K = le => le.key === "Shift",
      v = le => { K(le) && Ce(!0) },
      D = le => { K(le) && Ce(!1) },
      ye = () => Ce(!1); return window.addEventListener("keydown", v), window.addEventListener("keyup", D), window.addEventListener("blur", ye), () => { window.removeEventListener("keydown", v), window.removeEventListener("keyup", D), window.removeEventListener("blur", ye) } }, []); const j = Y?.shift || qe ? "shift" : "normal",
    x = s === "english-qwerty",
    d = o.useSyncExternalStore(Ta, Ka, () => !1),
    M = o.useMemo(() => ka(me, j, x, d), [me, j, x, d]),
    Z = o.useMemo(() => va(me, { target: Y?.code ?? null, shiftCode: Y?.shift ? Y.shiftCode : null, layer: j, english: x, correct: I !== null, wrong: i !== fe ? i : null, dark: d }), [me, Y, I, i, fe, j, x, d]); return e.jsxs("div", { className: "relative mx-auto w-full max-w-[1000px] overflow-hidden px-1 pb-2 pt-2", children: [c, e.jsx("div", { ref: w, className: "relative mt-1.5 w-full overflow-hidden", style: { height: P ? 0 : C * p }, children: e.jsxs("div", { className: "absolute origin-top-left", style: { top: -Bt * p, left: G, width: We, height: Ie, transform: `scale(${p})`, visibility: P ? "hidden" : void 0 }, children: [e.jsx("div", { className: "absolute left-0 top-0", dangerouslySetInnerHTML: { __html: M } }), e.jsx("div", { className: "absolute left-0 top-0", dangerouslySetInnerHTML: { __html: Z } }), e.jsx("canvas", { ref: S, className: "pointer-events-none absolute left-0 top-0", style: { WebkitMaskImage: js(C), maskImage: js(C) } }), e.jsx("canvas", { ref: b, className: "pointer-events-none absolute left-0 top-0", style: { width: We, height: Ie, imageRendering: "pixelated" } })] }) })] }) }
const Dt = { fontFamily: "var(--font-devanagari), serif" },
  At = 40;

function Ns(s, t, r) { for (let a = s; a < t; a++)
    if (r.has(a)) return !0; return !1 }

function Ba({ graphemes: s, starts: t, target: r, currentIndex: a, nextExpectedChar: i, hintGlyph: l, errorSet: c, isCompleted: u, highlight: y }) { const g = p => t[p + 1] ?? r.length; let w = -1; for (let p = 0; p < s.length; p++)
    if (a >= t[p] && a < g(p)) { w = p; break } const S = w >= 0 ? g(w) - t[w] : 1,
    b = Math.max(96, S * 64 + 24) / 2,
    h = w >= 0 ? w : s.length,
    N = w >= 0 ? w + 1 : s.length,
    E = p => y === "word-error" ? p ? "text-[#dc2626]" : "text-[#15803d]" : "text-[#0a1024] dark:text-white"; return e.jsxs("div", { className: "relative mb-4 h-24 overflow-hidden rounded-[20px] border border-[#e3e8f3] bg-white dark:border-white/10 dark:bg-[#171717]", children: [e.jsx("div", { className: "absolute inset-y-0 left-0 flex items-center justify-end overflow-hidden", style: { right: `calc(50% + ${b+11}px)` }, children: e.jsx("div", { className: "flex items-center gap-[22px] whitespace-nowrap", style: Dt, children: s.slice(Math.max(0, h - At), h).map((p, C) => { const G = Math.max(0, h - At) + C; return p === " " ? e.jsx("span", { className: "inline-block w-3" }, G) : e.jsx("span", { className: ve("text-[34px] font-medium leading-none", E(Ns(t[G], g(G), c))), children: p }, G) }) }) }), e.jsx("div", { className: "absolute inset-y-0 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center", style: { width: b * 2 }, children: u ? e.jsx("span", { className: "text-base font-bold text-[#15803d]", children: "Complete!" }) : w >= 0 && (s[w] === " " ? e.jsx("span", { className: "text-sm font-semibold text-[#5b6785]", children: "Space" }) : e.jsxs("span", { className: "inline-flex items-end gap-0.5 leading-none", style: Dt, children: [r.slice(t[w], a) && e.jsx("span", { className: ve("text-[34px] font-medium", E(Ns(t[w], a, c))), children: r.slice(t[w], a) }), i && e.jsx("span", { className: ve("px-2.5 pb-2.5 text-[58px] font-bold", y !== "none" ? "border-b-4 border-[#ff5722] text-[#1a56db]" : "text-[#0a1024] dark:text-white"), children: i === " " ? "␣" : l }), r.slice(a + (i?.length ?? 0), g(w)) && e.jsx("span", { className: "text-[34px] font-medium text-[#b6bfd3]", children: r.slice(a + (i?.length ?? 0), g(w)) })] })) }), e.jsx("div", { className: "absolute inset-y-0 right-0 flex items-center overflow-hidden", style: { left: `calc(50% + ${b+11}px)` }, children: e.jsx("div", { className: "flex items-center gap-[22px] whitespace-nowrap", style: Dt, children: s.slice(N, N + At).map((p, C) => p === " " ? e.jsx("span", { className: "inline-block w-3" }, N + C) : e.jsx("span", { className: "text-[34px] font-medium leading-none text-[#b6bfd3]", children: p }, N + C)) }) }), e.jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 z-30 w-14 bg-gradient-to-r from-white to-transparent dark:from-[#171717]" }), e.jsx("div", { className: "pointer-events-none absolute inset-y-0 right-0 z-30 w-14 bg-gradient-to-l from-white to-transparent dark:from-[#171717]" })] }) }
const Hs = { fontFamily: "var(--font-devanagari), serif" };

function ht({ main: s, children: t }) { return e.jsx("span", { className: ve("inline-flex h-11 min-w-[52px] items-center justify-center rounded-[11px] px-3 text-[17px] font-bold", s ? "border border-[#1a56db] bg-[#1a56db] text-white shadow-[0_3px_0_#1b3fa8]" : "border-[1.5px] border-[#c9d6f5] bg-white text-[#1a56db] shadow-[0_3px_0_#d5dcea]"), style: Hs, children: t }) }
const ks = () => e.jsx("span", { className: "mx-1.5 text-xl text-[#9aa3b5]", children: "+" });

function Oa({ glyph: s, keyDisplay: t, altAlternative: r, altFirst: a, showTabHint: i, started: l, labels: c }) { const u = y => a ? { order: y } : void 0; return e.jsxs("div", { className: "flex min-h-[56px] items-center justify-center gap-4", children: [i && e.jsxs("div", { className: "flex animate-pulse items-center gap-1.5", children: [e.jsx("kbd", { className: "inline-flex items-center rounded border border-orange-400/70 bg-orange-100 px-2 py-0.5 font-mono text-xs font-semibold text-orange-700", children: "Tab" }), e.jsx("span", { className: "text-xs text-orange-600", children: c.skip })] }), s !== null ? e.jsxs(e.Fragment, { children: [e.jsx("span", { className: "text-[17px] opacity-60", children: c.press }), e.jsx("span", { className: "text-[56px] font-bold leading-none text-[#1a56db]", style: Hs, children: s }), t && e.jsxs(e.Fragment, { children: [e.jsx("span", { className: "text-[22px] text-[#9aa3b5]", children: "=" }), e.jsxs("span", { className: "inline-flex items-center", style: u(3), children: [t.prefix && e.jsxs(e.Fragment, { children: [e.jsx(ht, { children: t.prefix.replace(/\s*\+$/, "") }), e.jsx(ks, {})] }), e.jsx(ht, { main: !0, children: t.label })] }), r && e.jsxs(e.Fragment, { children: [e.jsx("span", { style: u(2), className: "text-sm font-medium text-[#9aa3b5]", children: c.or }), e.jsxs("span", { className: "inline-flex items-center", style: u(1), children: [e.jsx(ht, { children: "Alt" }), e.jsx(ks, {}), e.jsx(ht, { main: !0, children: r })] })] })] })] }) : e.jsx("span", { className: "text-sm text-[#9CA3AF]", children: l ? "" : c.startHint })] }) }
const Gs = "(min-width: 48rem)";

function Wa(s) { const t = window.matchMedia(Gs); return t.addEventListener("change", s), () => t.removeEventListener("change", s) }

function Ia() { return o.useSyncExternalStore(Wa, () => window.matchMedia(Gs).matches, () => !1) }
const Ha = { key: "bundled-hand-model", bytes: async () => { const { default: s } = await Ds(async () => { const { default: a } = await import("./hand-model-FueFfHgS.js"); return { default: a } }, [], import.meta.url), t = atob(s.slice(s.indexOf(",") + 1)), r = new Uint8Array(t.length); for (let a = 0; a < t.length; a++) r[a] = t.charCodeAt(a); return r.buffer } },
  Ga = /[؀-؅۝܏࢐࢑࣢ൎ]|\uD804[\uDCBD\uDCCD\uDDC2\uDDC3]|\uD806[\uDD3F\uDD41\uDE3A\uDE84-\uDE89]|\uD807[\uDD46\uDF02]/;

function za(s) { if (Ga.test(s)) return ss(s); const t = new Map,
    r = []; let a = 0; for (let i = 1; i <= s.length; i++) { if (i < s.length && s.charCodeAt(i) !== 32) continue; const l = s.slice(a, i); let c = t.get(l);
    c || (c = ss(l), t.set(l, c)); for (let u = 0; u < c.length; u++) r.push(c[u]);
    a = i } return r }
const Va = typeof window > "u" ? o.useEffect : o.useLayoutEffect,
  Ft = "tw-lesson-keyboard",
  zs = s => s ? `${Ft}:${s}` : Ft;

function Ua(s) { try { return ((s ? localStorage.getItem(zs(s)) : null) ?? localStorage.getItem(Ft)) !== "hidden" } catch { return !0 } }

function qa(s) { const [t, r] = o.useState(!0), [a, i] = o.useState(!1);
  Va(() => { r(Ua(s)) }, [s]), o.useEffect(() => { let c; const u = requestAnimationFrame(() => { c = setTimeout(() => i(!0), 0) }); return () => { cancelAnimationFrame(u), c !== void 0 && clearTimeout(c) } }, []); const l = o.useCallback(() => { r(c => { try { localStorage.setItem(zs(s), c ? "hidden" : "shown") } catch {} return !c }) }, [s]); return { showKeyboard: t, painted: a, toggleKeyboard: l } }
const Qa = "https://www.typingwale.com/learn";

function Ya(s, t) { if (s === "english") return "https://www.typingwale.com/learn/english-typing"; if (s === "hindi") { if (t === "remington-gail") return "https://www.typingwale.com/learn/hindi-typing/remington-gail"; if (t === "remington-cbi") return "https://www.typingwale.com/learn/hindi-typing/remington-cbi"; if (t === "inscript") return "https://www.typingwale.com/learn/hindi-typing/mangal-inscript"; if (t === "krutidev") return "https://www.typingwale.com/learn/hindi-typing/krutidev" } if (s === "marathi") { if (t === "remington-gail") return "https://www.typingwale.com/learn/marathi-typing/remington"; if (t === "inscript") return "https://www.typingwale.com/learn/marathi-typing/mangal-inscript"; if (t === "krutidev") return "https://www.typingwale.com/learn/marathi-typing/krutidev-055" } return Qa }
const Xa = "https://www.typingwale.com/typing-test";

function Za(s, t) { if (s === "english") return "https://www.typingwale.com/typing-test/english-typing"; if (s === "hindi") { if (t === "remington-gail") return "https://www.typingwale.com/typing-test/hindi-typing/remington-gail"; if (t === "remington-cbi") return "https://www.typingwale.com/typing-test/hindi-typing/remington-cbi"; if (t === "inscript") return "https://www.typingwale.com/typing-test/hindi-typing/mangal-inscript"; if (t === "krutidev") return "https://www.typingwale.com/typing-test/hindi-typing/krutidev" } if (s === "marathi") { if (t === "remington-gail") return "https://www.typingwale.com/typing-test/marathi-typing/remington"; if (t === "inscript") return "https://www.typingwale.com/typing-test/marathi-typing/mangal-inscript"; if (t === "krutidev") return "https://www.typingwale.com/typing-test/marathi-typing/krutidev-055" } return Xa }
const vs = { Backquote: "`", Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/", Space: "Space", Enter: "Enter", Backspace: "←", Tab: "Tab", ShiftLeft: "Shift", ShiftRight: "Shift", CapsLock: "Caps", ControlLeft: "Ctrl", ControlRight: "Ctrl", AltLeft: "Alt", AltRight: "AltGr" };

function Ss(s) { return vs[s] ? vs[s] : s.startsWith("Key") ? s.replace("Key", "") : s.startsWith("Digit") ? s.replace("Digit", "") : s }
const Ja = o.memo(function({ store: t, ...r }) { const { pressedKeys: a, modifierState: i } = o.useSyncExternalStore(t.subscribe, t.getSnapshot); return e.jsx(Zr, { ...r, pressedKeys: a, modifierState: i }) }),
  Me = 32,
  ei = { u: "text-3xl font-hindi", f: "text-3xl font-hindi text-foreground", g: "text-3xl font-hindi text-green-600 dark:text-green-400", r: "text-3xl font-hindi text-red-600 dark:text-red-400" },
  Es = o.memo(function({ graphemes: t, start: r, colours: a }) { const i = []; for (let l = 0; l < a.length; l++) { const c = r + l;
      i.push(t[c] === " " ? e.jsx("span", { className: "inline-block w-4" }, c) : e.jsx("span", { className: ei[a[l]], children: t[c] }, c)) } return e.jsx(e.Fragment, { children: i }) }),
  pe = { onMouseDown: s => s.preventDefault(), onKeyDown: s => {
      (s.key === " " || s.key === "Enter") && s.preventDefault() } };

function ti(s) { const t = o.useRef(s); return o.useLayoutEffect(() => { t.current = s }), o.useMemo(() => Object.fromEntries(Object.keys(s).map(r => [r, (...a) => t.current[r](...a)])), []) }

function Ls(s) { switch (s) {
    case "shift":
      return "Shift";
    case "altgr":
      return "AltGr";
    case "altgr-shift":
      return "AltGr+Shift";
    default:
      return s } }
const si = { Backquote: { hand: "left", finger: 0 }, Digit1: { hand: "left", finger: 0 }, Digit2: { hand: "left", finger: 1 }, Digit3: { hand: "left", finger: 2 }, Digit4: { hand: "left", finger: 3 }, Digit5: { hand: "left", finger: 3 }, Tab: { hand: "left", finger: 0 }, KeyQ: { hand: "left", finger: 0 }, KeyW: { hand: "left", finger: 1 }, KeyE: { hand: "left", finger: 2 }, KeyR: { hand: "left", finger: 3 }, KeyT: { hand: "left", finger: 3 }, CapsLock: { hand: "left", finger: 0 }, KeyA: { hand: "left", finger: 0 }, KeyS: { hand: "left", finger: 1 }, KeyD: { hand: "left", finger: 2 }, KeyF: { hand: "left", finger: 3 }, KeyG: { hand: "left", finger: 3 }, ShiftLeft: { hand: "left", finger: 0 }, KeyZ: { hand: "left", finger: 0 }, KeyX: { hand: "left", finger: 1 }, KeyC: { hand: "left", finger: 2 }, KeyV: { hand: "left", finger: 3 }, KeyB: { hand: "left", finger: 3 }, ControlLeft: { hand: "left", finger: 0 }, AltLeft: { hand: "left", finger: 0 }, Space: { hand: "left", finger: 4 }, Digit6: { hand: "right", finger: 3 }, Digit7: { hand: "right", finger: 3 }, Digit8: { hand: "right", finger: 2 }, Digit9: { hand: "right", finger: 1 }, Digit0: { hand: "right", finger: 0 }, Minus: { hand: "right", finger: 0 }, Equal: { hand: "right", finger: 0 }, Backspace: { hand: "right", finger: 0 }, KeyY: { hand: "right", finger: 3 }, KeyU: { hand: "right", finger: 3 }, KeyI: { hand: "right", finger: 2 }, KeyO: { hand: "right", finger: 1 }, KeyP: { hand: "right", finger: 0 }, BracketLeft: { hand: "right", finger: 0 }, BracketRight: { hand: "right", finger: 0 }, Backslash: { hand: "right", finger: 0 }, KeyH: { hand: "right", finger: 3 }, KeyJ: { hand: "right", finger: 3 }, KeyK: { hand: "right", finger: 2 }, KeyL: { hand: "right", finger: 1 }, Semicolon: { hand: "right", finger: 0 }, Quote: { hand: "right", finger: 0 }, Enter: { hand: "right", finger: 0 }, KeyN: { hand: "right", finger: 3 }, KeyM: { hand: "right", finger: 3 }, Comma: { hand: "right", finger: 2 }, Period: { hand: "right", finger: 1 }, Slash: { hand: "right", finger: 0 }, ShiftRight: { hand: "right", finger: 0 }, AltRight: { hand: "right", finger: 0 }, ControlRight: { hand: "right", finger: 0 } },
  Ts = o.memo(function({ side: t, activeFingers: r, needsShift: a, needsAltGr: i }) { const l = t === "left",
      c = [0, 1, 2, 3, 4].map(u => r.includes(u) ? "#22c55e" : "#4b5563"); return e.jsxs("div", { className: "flex flex-col items-center", children: [e.jsxs("svg", { width: "140", height: "180", viewBox: "0 0 140 180", className: `${l?"":"scale-x-[-1]"}`, children: [e.jsx("path", { d: "M30 90 Q25 120 35 150 Q50 170 70 175 Q90 170 105 150 Q115 120 110 90 Q105 85 100 80 L40 80 Q35 85 30 90", fill: "#9ca3af", className: "dark:fill-gray-500" }), e.jsx("rect", { x: "25", y: "25", width: "16", height: "60", rx: "8", fill: c[0], className: "transition-colors duration-200" }), e.jsx("rect", { x: "45", y: "10", width: "18", height: "75", rx: "9", fill: c[1], className: "transition-colors duration-200" }), e.jsx("rect", { x: "67", y: "5", width: "18", height: "80", rx: "9", fill: c[2], className: "transition-colors duration-200" }), e.jsx("rect", { x: "89", y: "15", width: "18", height: "70", rx: "9", fill: c[3], className: "transition-colors duration-200" }), e.jsx("ellipse", { cx: "115", cy: "130", rx: "15", ry: "30", fill: c[4], transform: "rotate(-20 115 130)", className: "transition-colors duration-200" })] }), e.jsx("p", { className: "text-sm text-muted-foreground mt-1 mb-5", children: l ? "Left Hand" : "Right Hand" }), e.jsxs("div", { className: "flex gap-1 mt-2 h-6", children: [a && l && e.jsx(Rt, { variant: "secondary", className: "text-xs", children: "Shift" }), i && !l && e.jsx(Rt, { variant: "secondary", className: "text-xs", children: "AltGr" })] })] }) }, (s, t) => s.side === t.side && s.needsShift === t.needsShift && s.needsAltGr === t.needsAltGr && s.activeFingers.length === t.activeFingers.length && s.activeFingers.every((r, a) => r === t.activeFingers[a])),
  ni = {};

function ri() { const { t: s } = Gn(void 0, ni), { mode: t = "free", lessonId: r, setId: a } = zn(), i = t === "tutor" || t === "special", [l, c] = o.useState(() => { try { return localStorage.getItem("tw-lesson-view") === "paragraph" ? "paragraph" : "line" } catch { return "line" } }), [u, y] = o.useState(() => { try { return localStorage.getItem("tw-special-mode") === "exam" } catch { return !1 } }), g = t === "special" && u, [w, S] = o.useState(() => { try { const n = localStorage.getItem("tw-special-backspace"); return n === "unrestricted" || n === "none" ? n : "current-word" } catch { return "current-word" } }), b = n => { c(n); try { localStorage.setItem("tw-lesson-view", n) } catch {} }, [h, N] = o.useState(() => { try { return localStorage.getItem("tw-lesson-hand-style") === "retro" ? "retro" : "normal" } catch { return "normal" } }), E = n => { N(n); try { localStorage.setItem("tw-lesson-hand-style", n) } catch {} }, [p, C] = o.useState(!0), G = Ia(), [L, P] = o.useState(() => { try { const n = localStorage.getItem("tw-lesson-highlight"); return n === "none" || n === "word" || n === "word-error" ? n : "word-error" } catch { return "word-error" } }), W = n => { P(n); try { localStorage.setItem("tw-lesson-highlight", n) } catch {} }, [T, oe] = o.useState(Fr), I = n => { oe(n), Br(n) }, _ = Vn(), k = Un().state?.fromLanguage, F = pr(k), [Q, me] = o.useState(F[0]?.key ?? null), [Y, qe] = o.useState(null), [Ce, j] = o.useState(!1), x = o.useMemo(() => Q ? F.find(n => n.key === Q) ?? (Y?.key === Q ? Y : null) : null, [F, Q, Y]), { currentLayoutId: d, availableLayouts: M, pinLayout: Z } = Ms();
  o.useEffect(() => { if (t === "special" && qn(a)) return Z(Qn[a].layoutId) }, [t, a, Z]); const { findKeysForCharacter: K } = Ks(), [v, D] = o.useState(!1), ye = Yn({ enabled: !v, altCodeOverrides: d === "krutidev" ? $n : d === "remington-gail" || d === "remington-cbi" ? Rn : void 0, trackPressedKeys: !1 }), [le, be] = o.useState(!1), [ce, Vs] = o.useState(!0), [Ot, mt] = o.useState(!1), [Wt, Us] = o.useState(!1), { theme: tt, setTheme: qs } = Xn(), { canAccessLesson: _e, canAccessPractice: Qs, licenseUnlocked: Ys } = Zn(), { user: It } = Jn(), { showKeyboard: ue, painted: gt, toggleKeyboard: Xs } = qa(It?.id), Zs = o.useMemo(() => ({ keyboard: ue ? "shown" : "hidden", view: l === "paragraph" || g ? "paragraph" : "line", lang: a === "hindi" ? "hi" : a === "numeric" ? "num" : "en" }), [ue, l, g, a]);
  er(t === "special" ? `${a??""} ${r??""}` : null, gt, Zs, v); const ee = r ? parseInt(r, 10) : 1,
    Ae = fr(d);
  o.useEffect(() => { if (t === "tutor" && !r) { const n = _s(`lessons:${d}`, []),
        f = parseInt(localStorage.getItem(`typingwale-completed-${d}`) ?? "0", 10),
        m = Math.max(f, ...n, 0),
        $ = Math.min(m + 1, Ae);
      $ > 1 && _(`/practice/tutor/${$}`, { replace: !0 }) } }, [t, d]); const te = o.useMemo(() => { if (t === "special") { const n = tr(a, ee); if (n) return { title: _t(n, "exercise"), description: n.title, text: n.text, keys: n.keys } } if (t === "tutor") { const n = ur(ee, d); if (n) return { title: _t(n), description: n.title, text: n.text } } return x ? { title: x.title, description: x.topic, text: x.text } : t === "test" ? { title: "CPCT Practice Test", description: "5 minute timed test", text: "" } : { title: "TypingKarle Key Practice", description: "Learn typing one key at a time", text: "" } }, [t, ee, d, x]),
    Js = n => { n >= 1 && n <= Ae && _e(n, Ae) && _(`/practice/tutor/${n}`) },
    st = t === "special" ? sr(a) : mr(d),
    we = t === "special" ? st.length : Ae,
    Ht = n => t === "special" ? st.findIndex(f => f.id === n) + 1 : n,
    xt = n => t === "special" ? st[n - 1]?.id : n,
    ge = Ht(ee),
    en = n => { const f = Ht(n);
      f < 1 || f > we || !_e(f, we) || _(t === "special" ? `/practice/special/${a}/${n}` : `/practice/tutor/${n}`) },
    pt = t === "special" && a ? `/special/${a}` : k ? `/dashboard/${k}` : "/dashboard",
    tn = () => { mt(!0) },
    Se = t === "special",
    yt = t === "special" && a === "numeric",
    [nt, sn] = o.useState(() => Rr()),
    nn = n => { sn(n), Pr(n) },
    rt = yt && nt === "numpad",
    Gt = `tw_special_limit_${a??""}`,
    [re, rn] = o.useState(() => { if (typeof window > "u") return 1; try { return Number(localStorage.getItem(Gt) ?? "1") || 1 } catch { return 1 } }),
    an = n => { rn(n); try { localStorage.setItem(Gt, String(n)) } catch {} },
    bt = o.useMemo(() => { if (!Se || re <= 0) return te.text; const n = te.text.trim().split(/\s+/).filter(Boolean).length; if (n === 0) return te.text; const f = 120 * re,
        m = Math.max(1, Math.ceil(f / n)); return Array(m).fill(te.text.trim()).join(" ") }, [Se, re, te.text]),
    wt = "keys" in te ? te.keys : void 0,
    Qe = o.useMemo(() => { if (!wt) return; let n = wt.trim(); if (Se && re > 0) { const f = n.split(/\s+/).filter(Boolean).length;
        f > 0 && (n = Array(Math.max(1, Math.ceil(120 * re / f))).fill(n).join(" ")) } return n }, [wt, Se, re]),
    de = o.useMemo(() => { if (Qe) try { return vn(Qe, d) } catch { return } }, [Qe, d]),
    { currentIndex: A, typedText: $e, errors: Ee, currentStats: Le, isCompleted: H, reset: zt, nextExpectedChar: on, normalizedTarget: ae, wrongKeyCode: Vt, consecutiveWrongAttempts: jt, backspaceCount: Ut, wordBuffer: Re } = Sn({ targetText: bt, keyTokens: de, mode: t === "test" ? "practice" : "learn", keyPress: ye, quietClock: !0, quietStatsShown: t === "test" || v ? void 0 : An, onComplete: () => { D(!0), Mt(), hr() && be(!0) }, isTutorMode: i && !g, wordByWordMode: g, backspaceMode: i ? w : "unrestricted", allowTabSkip: !g }),
    { elapsed: Pe, isRunning: je, start: qt, pause: Ye, reset: ln } = En({ quiet: !0 });
  o.useEffect(() => {!Se || !re || !je || H || v || Pe < re * 6e4 || (Ye(), D(!0), Mt()) }, [Se, re, je, H, v, Pe, Ye]); const Te = o.useMemo(() => bt.replace(/\n/g, " "), [bt]),
    De = o.useMemo(() => de ? de.join("") : Et(Lt(Te), d), [Te, d, de]),
    Fe = o.useMemo(() => { if (!de) return za(Te); const n = Array.from(Qe ?? ""); return de.map((f, m) => Ln(n[m] ?? "", f, n[m - 1])) }, [Te, de, Qe]),
    he = o.useMemo(() => { const n = []; if (de) { let B = 0; for (const V of de) n.push(B), B += V.length; return n } const f = Fe,
        m = new Map; let $ = 0; for (let B = 0; B < f.length; B++) { n.push($); let V = m.get(f[B]);
        V === void 0 && (V = Et(Lt(f[B]), d).length, m.set(f[B], V)), $ += V } return n }, [Fe, d, de]),
    Qt = o.useMemo(() => new Set(Ee), [Ee]),
    cn = o.useMemo(() => { if (t !== "test" || A === 0) return ""; const n = Te; let f = 0,
        m = n.length,
        $ = ""; for (; f <= m;) { const B = Math.floor((f + m) / 2),
          V = n.substring(0, B),
          se = Et(Lt(V), d); if (se.length === A) { $ = V; break } else se.length < A ? f = B + 1 : ($ = V, m = B - 1) } return $ }, [t, A, Te]),
    Nt = i && (l === "paragraph" || g),
    dn = o.useMemo(() => Nt ? de ? Tn(g ? $e + Re : $e, d) : Tt(g ? $e + Re : $e, d) : "", [Nt, g, $e, Re, d, de]);
  o.useEffect(() => {
    (A > 0 || Re.length > 0) && !je && !H && !v && qt() }, [A, Re, je, H, v, qt]), o.useEffect(() => { H && je && Ye() }, [H, je, Ye]), o.useEffect(() => { H && (t === "tutor" ? ns(`lessons:${d}`, ee, $t) : t === "special" && a && ns(`special:${a}`, ee, $t)) }, [H, t, a, ee, d]); const kt = o.useRef(new Set),
    hn = () => { v || H || (Ye(), D(!0), Mt()) },
    Xe = () => { zt(), ln(), D(!1), kt.current.clear() },
    { showExitDialog: Yt, isQuitApp: fn, requestExit: un, confirmExit: mn, cancelExit: Xt } = yr(!H),
    gn = () => { const n = !ce;
      Vs(n), Kt.setEnabled(n) };
  o.useEffect(() => { Kt.setEnabled(ce) }, [ce]), o.useEffect(() => { Xe() }, [ee]), o.useEffect(() => { if (t !== "tutor" || A === 0 || !ae.length) return; const n = A / ae.length * 100;
    [25, 50, 75, 100].forEach((m, $) => { n >= m && !kt.current.has(m) && (kt.current.add(m), Kt.playMilestone($ + 1)) }) }, [A, ae.length, t]); const X = on,
    at = (() => { if (!X) return ""; if (de) { const n = he.indexOf(A + (g ? Re.length : 0)); if (n >= 0) return Fe[n].replace(" ", "") } return Kn(X) })(),
    z = X ? K(X) : null,
    He = (() => { if (!X) return null; const n = d === "krutidev",
        f = d === "remington-gail" || d === "remington-cbi"; return !n && !f && d !== "inscript" || (f || n) && z && z.length > 0 ? null : Mn(X, d) })(),
    it = He === null ? Cn(ae, A, d) : null,
    Zt = !!it && _n(ae, A, d),
    vt = n => Zt ? { order: n } : void 0,
    Be = i && !g && !rt && G,
    xn = He === null && z ? ha(d, z) : null,
    pn = X ? He !== null ? { prefix: "Alt +", label: He } : z && z[0] ? { prefix: z[0].modifierState === "shift" ? "Shift +" : z[0].modifierState !== "normal" ? `${Ls(z[0].modifierState)} +` : void 0, label: Ss(z[0].key) } : null : null,
    Jt = (() => { const n = rt ? ft(X) : null; if (n) { const $ = qr(n.finger); return { left: $.hand === "left" ? [$.finger] : [], right: $.hand === "right" ? [$.finger] : [] } } if (!z || z.length === 0) return { left: [], right: [] }; const f = z[0].key,
        m = si[f]; return m ? { left: m.hand === "left" ? [m.finger] : [], right: m.hand === "right" ? [m.finger] : [] } : { left: [], right: [] } })(),
    yn = !(rt && ft(X)) && z?.[0]?.modifierState === "shift",
    bn = z?.[0]?.modifierState === "altgr",
    Ze = n => { const f = Math.floor(n / 60),
        m = n % 60; return `${f}:${m.toString().padStart(2,"0")}` },
    R = ti({ requestExit: un, navigate: _, goToItem: en, reset: zt, handleReset: Xe, submitDrill: hn, chooseLessonView: b, chooseHandStyle: E, chooseLimit: an, chooseLessonHighlight: W, choosePassageScroll: I, setNumberKeys: nn, toggleKeyboard: Xs, toggleSound: gn, setTheme: qs }),
    wn = o.useMemo(() => e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx(O, { variant: "ghost", size: "icon", title: t === "special" ? "Back to the exercise list" : "Back to Dashboard", onClick: () => { R.requestExit(pt) && R.navigate(pt) }, children: e.jsx(Sr, { className: "h-5 w-5" }) }), e.jsx("div", { className: "w-px h-5 bg-border shrink-0" }), i ? e.jsxs("div", { className: "flex items-center gap-1", children: [e.jsx(O, { variant: "ghost", size: "icon", className: "h-7 w-7", onClick: () => { const n = xt(ge - 1);
            n && R.goToItem(n) }, disabled: ge <= 1, title: "Previous", children: e.jsx(Er, { className: "h-4 w-4" }) }), e.jsxs(rs, { children: [e.jsx(as, { asChild: !0, children: e.jsxs("button", { className: "flex min-w-0 flex-col text-left hover:text-primary transition-colors group px-1 rounded-md", children: [e.jsxs("span", { className: "flex items-center gap-1 whitespace-nowrap font-semibold text-sm leading-tight", children: [te.title, e.jsx(us, { className: "h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" })] }), e.jsx("span", { className: "block max-w-[9rem] truncate text-xs text-muted-foreground xl:max-w-[15rem]", title: te.description, children: te.description })] }) }), e.jsxs(is, { className: "w-72 overflow-hidden p-0", onCloseAutoFocus: n => n.preventDefault(), children: [e.jsx("div", { className: "max-h-[min(70vh,32rem)] overflow-y-auto", children: (() => { const n = st,
                  f = nr(n.length); return f.map((m, $) => e.jsxs("div", { children: [f.length > 1 && e.jsx("p", { className: "text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-2.5 pt-2 pb-1", children: m.label }), n.slice(m.start, m.end + 1).map((B, V) => { const se = _e(m.start + V + 1, we); return e.jsxs(rr, { onClick: () => se && R.goToItem(B.id), disabled: !se, className: B.id === ee ? "bg-accent" : "", children: [e.jsx("span", { className: "mr-1.5 w-3.5 shrink-0 flex items-center opacity-60", children: !se && e.jsx(dt, { className: "h-3 w-3" }) }), e.jsxs("div", { className: "flex flex-col min-w-0", children: [e.jsx("span", { className: "text-xs font-semibold truncate", children: _t(B, t === "special" ? "exercise" : "lesson") }), e.jsx("span", { className: "text-[11px] text-muted-foreground truncate", children: B.title })] })] }, B.id) })] }, $)) })() }), e.jsx("div", { className: "border-t flex justify-center py-1 bg-popover", children: e.jsx(us, { className: "h-3.5 w-3.5 text-muted-foreground" }) })] })] }), e.jsx(O, { variant: "ghost", size: "icon", className: "h-7 w-7", disabled: ge >= we, onClick: () => _e(ge + 1, we) ? R.goToItem(xt(ge + 1) ?? ee) : R.navigate("/subscription"), title: _e(ge + 1, we) ? "Next" : "Buy to unlock", children: _e(ge + 1, we) ? e.jsx(ar, { className: "h-4 w-4" }) : e.jsx(dt, { className: "h-4 w-4 text-muted-foreground" }) })] }) : e.jsxs("div", { children: [e.jsx("h1", { className: "font-semibold", children: te.title }), e.jsx("p", { className: "text-xs text-muted-foreground", children: te.description })] })] }), [R, t, i, te, ee, ge, we, a, d, Qs, pt]),
    jn = o.useMemo(() => e.jsxs(e.Fragment, { children: [k && t !== "tutor" && e.jsx(br, { disabled: je, value: x?.key ?? null, placeholder: s("practice.selectExercise"), triggerLabel: Y && x === Y ? Y.title : void 0, actions: k === "english" || k === "hindi" ? [{ key: "old", label: "Old passages", icon: e.jsx(jr, { className: "h-3.5 w-3.5 shrink-0" }), onSelect: () => j(!0) }] : void 0, triggerClassName: "h-8 w-60 rounded-md border border-input bg-background px-3 text-xs font-medium shadow-xs hover:bg-accent cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed", items: F.map(n => ({ value: n.key, number: n.no, title: n.title, level: fs(n.key), meta: fs(n.key) ? void 0 : n.topic })), onPick: n => { const f = F.find($ => $.key === n); if (!f) return; const m = () => { me(f.key), R.reset() }; if (!f.text && (k === "english" || k === "hindi")) { wr(k).then(m); return } m() } }), k && t !== "tutor" && (k === "english" || k === "hindi") && e.jsx(Nr, { open: Ce, onClose: () => j(!1), language: k, onSelectPassage: n => { qe({ key: n.id, no: 0, title: n.label, topic: "Old passage", text: n.text, free: !0 }), me(n.id), R.reset() } }), t === "special" && e.jsx("div", { className: "flex items-center rounded-md border p-0.5", role: "group", "aria-label": "Practice or exam", children: [
          [!1, "Practice", "A wrong key does not move on: type the right one"],
          [!0, "Exam", "Like a real paper: moves on after mistakes, scored at the end"]
        ].map(([n, f, m]) => e.jsx(O, { ...pe, variant: u === n ? "secondary" : "ghost", size: "sm", className: "h-7 px-2 text-xs", onClick: () => { if (u !== n) { y(n); try { localStorage.setItem("tw-special-mode", n ? "exam" : "practice") } catch {} R.handleReset() } }, "aria-pressed": u === n, title: m, children: f }, f)) }), i && !g && e.jsxs("div", { className: "flex items-center rounded-md border p-0.5", role: "group", "aria-label": "Lesson view", children: [e.jsxs(O, { ...pe, variant: l === "paragraph" ? "secondary" : "ghost", size: "sm", className: "h-7 gap-1 px-2 text-xs", onClick: () => R.chooseLessonView("paragraph"), "aria-pressed": l === "paragraph", title: "Show the whole paragraph, word by word", children: [e.jsx(Lr, { className: "h-3.5 w-3.5" }), e.jsx("span", { className: "hidden xl:inline", children: "Paragraph" })] }), e.jsxs(O, { ...pe, variant: l === "line" ? "secondary" : "ghost", size: "sm", className: "h-7 gap-1 px-2 text-xs", onClick: () => R.chooseLessonView("line"), "aria-pressed": l === "line", title: "One line, letter by letter", children: [e.jsx(Dr, { className: "h-3.5 w-3.5" }), e.jsx("span", { className: "hidden xl:inline", children: "Line" })] })] })] }), [R, s, k, t, x, u, i, g, l, Ce, Y]),
    Nn = o.useMemo(() => e.jsxs(e.Fragment, { children: [i && e.jsxs(rs, { children: [e.jsx(as, { asChild: !0, children: e.jsxs(O, { ...pe, variant: "outline", size: "sm", className: "h-8 gap-1 text-xs", title: "Time, highlight and backspace", children: [e.jsx(Tr, { className: "h-3.5 w-3.5" }), e.jsx("span", { className: "hidden xl:inline", children: "Settings" })] }) }), e.jsxs(is, { align: "end", className: "w-56", onCloseAutoFocus: n => { n.preventDefault(), document.activeElement?.blur() }, children: [Se && e.jsxs(e.Fragment, { children: [e.jsx(lt, { className: "text-xs", children: "Time limit" }), e.jsx(ct, { value: String(re), onValueChange: n => R.chooseLimit(Number(n)), children: [1, 2, 3, 5, 10].map(n => e.jsxs(Ke, { value: String(n), disabled: je, className: "text-xs", children: [n, " minute", n === 1 ? "" : "s"] }, n)) }), e.jsx(Ct, {})] }), (l === "paragraph" || g) && e.jsxs(e.Fragment, { children: [e.jsx(lt, { className: "text-xs", children: s("practice.passageScrolling") }), e.jsxs(ct, { value: T, onValueChange: n => R.choosePassageScroll(n), children: [e.jsx(Ke, { value: "auto", className: "text-xs", children: s("practice.passageScrollAuto") }), e.jsx(Ke, { value: "manual", className: "text-xs", children: s("practice.passageScrollManual") })] }), e.jsx(Ct, {})] }), e.jsx(lt, { className: "text-xs", children: "Highlight" }), e.jsxs(ct, { value: L, onValueChange: n => R.chooseLessonHighlight(n), children: [e.jsx(Ke, { value: "none", className: "text-xs", children: "None" }), e.jsx(Ke, { value: "word", className: "text-xs", children: "Current word" }), e.jsx(Ke, { value: "word-error", className: "text-xs", children: "Word + errors" })] }), i && e.jsxs(e.Fragment, { children: [e.jsx(Ct, {}), e.jsx(lt, { className: "text-xs", children: "Backspace" }), e.jsxs(ct, { value: w, onValueChange: n => { const f = n;
                S(f); try { localStorage.setItem("tw-special-backspace", f) } catch {} R.handleReset() }, children: [e.jsx(Ke, { value: "unrestricted", className: "text-xs", children: "Full" }), e.jsx(Ke, { value: "current-word", className: "text-xs", children: "Current word only" }), e.jsx(Ke, { value: "none", className: "text-xs", children: "Disabled" })] })] })] })] }), yt && e.jsxs("div", { className: "inline-flex items-center rounded-md border p-0.5", role: "group", "aria-label": "Number keys", children: [e.jsx("span", { className: "px-2 text-xs font-semibold text-muted-foreground", children: "Numbers:" }), [
          ["row", "Top row"],
          ["numpad", "Numpad"]
        ].map(([n, f]) => e.jsx(O, { ...pe, size: "sm", variant: nt === n ? "default" : "ghost", className: "h-7 px-2.5 text-xs", onClick: () => R.setNumberKeys(n), "aria-pressed": nt === n, title: n === "numpad" ? "Practise the numbers on the numeric keypad (right hand)" : "Practise the numbers on the row above the letters", children: f }, n))] }), Be && p && ue && e.jsx("div", { className: "flex items-center rounded-md border p-0.5", role: "group", "aria-label": "Hand style", children: [
          ["normal", "Normal", "Smooth hands"],
          ["retro", "Retro", "Pixel-art hands"]
        ].map(([n, f, m]) => e.jsx(O, { ...pe, variant: h === n ? "secondary" : "ghost", size: "sm", className: "h-7 px-2 text-xs", onClick: () => R.chooseHandStyle(n), "aria-pressed": h === n, title: m, children: f }, n)) }), i && e.jsxs(O, { ...pe, variant: ue ? "outline" : "secondary", size: "sm", className: "h-8 gap-1 text-xs", onClick: R.toggleKeyboard, "aria-pressed": !ue, title: ue ? "Hide the keyboard and hints" : "Show the keyboard and hints", children: [e.jsx(ir, { className: "h-3.5 w-3.5" }), e.jsx("span", { className: "xl:hidden", children: ue ? "Hide" : "Show" }), e.jsx("span", { className: "hidden xl:inline", children: ue ? "Hide keyboard" : "Show keyboard" })] }), t !== "special" && e.jsx(Rt, { variant: "outline", className: "hidden text-xs px-2 py-1 lg:inline-flex", children: M[d]?.name || "Layout" }), e.jsx(O, { variant: "outline", size: "icon", onClick: R.toggleSound, title: ce ? "Mute sounds" : "Enable sounds", children: ce ? e.jsx(Pn, { className: "h-4 w-4" }) : e.jsx(Kr, { className: "h-4 w-4" }) }), e.jsx(O, { variant: "outline", size: "icon", onClick: () => R.setTheme(tt === "dark" ? "light" : "dark"), title: tt === "dark" ? "Switch to light mode" : "Switch to dark mode", children: tt === "dark" ? e.jsx(or, { className: "h-4 w-4" }) : e.jsx(lr, { className: "h-4 w-4" }) }), t === "special" && e.jsx(O, { variant: "default", size: "sm", ...pe, onClick: R.submitDrill, disabled: !je, title: "Finish this drill now and see your result", children: "Submit" }), e.jsx(O, { variant: "outline", size: "icon", onClick: R.handleReset, children: e.jsx(ms, { className: "h-4 w-4" }) })] }), [R, s, l, g, T, i, Se, re, je, L, w, yt, nt, ue, t, M, d, ce, tt, Be, h, k, F, x]),
    xe = o.useMemo(() => ({ commonCancel: s("common.cancel"), commonExit: s("common.exit"), exitDialogExitApp: s("exitDialog.exitApp"), exitDialogExitPractice: s("exitDialog.exitPractice"), exitDialogProgressWillBeLost: s("exitDialog.progressWillBeLost"), practiceBackToDashboard: s("practice.backToDashboard"), practiceNextLesson: s("practice.nextLesson"), practiceTryAgain: s("practice.tryAgain"), shareShareResult: s("share.shareResult") }), [s]); return e.jsxs("div", { className: "h-screen bg-background flex flex-col overflow-hidden", children: [e.jsx("header", { className: "border-b bg-card/50 backdrop-blur-sm shrink-0", children: e.jsxs("div", { className: "mx-auto flex h-14 w-full max-w-[1536px] items-center justify-between gap-2 px-3 xl:px-4", children: [wn, e.jsxs("div", { className: "flex shrink-0 items-center gap-1.5 xl:gap-2", children: [jn, Se && re > 0 && (() => { const n = Math.max(0, Math.ceil((re * 6e4 - Pe) / 1e3)),
              f = n <= 60; return e.jsxs("span", { className: `inline-flex items-baseline gap-1.5 rounded-lg border px-3 py-1 font-mono tabular-nums ${f?"border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200":"border-primary/30 bg-primary/5 text-foreground"}`, "aria-live": "polite", "aria-label": `${Ze(n)} left`, children: [e.jsx("span", { className: "text-xl font-bold leading-none", children: Ze(n) }), e.jsx("span", { className: "hidden text-[11px] font-semibold uppercase tracking-wide opacity-70 xl:inline", children: "left" })] }) })(), Nn] })] }) }), e.jsxs("main", { className: "flex-1 px-6 py-3 flex flex-col gap-3 overflow-hidden", children: [t === "test" && e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "grid grid-cols-5 gap-3 shrink-0", children: [e.jsxs(Oe, { className: "p-3 text-center", children: [e.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1", children: "Time" }), e.jsx("p", { className: "text-2xl font-bold font-mono", children: Ze(Math.floor(Pe / 1e3)) })] }), e.jsxs(Oe, { className: "p-3 text-center", children: [e.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1", children: "WPM" }), e.jsx("p", { className: "text-2xl font-bold text-green-600 dark:text-green-400", children: Le.wpm })] }), e.jsxs(Oe, { className: "p-3 text-center", children: [e.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1", children: "Accuracy" }), e.jsxs("p", { className: "text-2xl font-bold text-blue-600 dark:text-blue-400", children: [Le.accuracy.toFixed(1), "%"] })] }), e.jsxs(Oe, { className: "p-3 text-center", children: [e.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1", children: "Errors" }), e.jsx("p", { className: "text-2xl font-bold text-red-600 dark:text-red-400", children: Le.incorrectChars })] }), e.jsxs(Oe, { className: "p-3 text-center", children: [e.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1", children: "Progress" }), e.jsxs("p", { className: "text-2xl font-bold", children: [Math.round(A / ae.length * 100), "%"] })] })] }), e.jsx(gr, { value: A / ae.length * 100, className: "h-1.5 shrink-0" })] }), t !== "test" && e.jsxs("div", { className: "shrink-0 px-1 mt-4", children: [e.jsxs("div", { className: "flex items-center justify-between mb-2", children: [e.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Lesson Progress" }), e.jsxs("span", { className: "text-xs font-medium text-muted-foreground tabular-nums", children: [ae.length > 0 ? Math.min(100, Math.round(A / ae.length * 100)) : 0, "%"] })] }), e.jsxs("div", { className: "relative h-2 mx-2", children: [e.jsx("div", { className: "absolute inset-0 bg-muted rounded-full" }), e.jsx("div", { className: "absolute inset-y-0 left-0 bg-primary rounded-full transition-all duration-300 ease-out", style: { width: `${ae.length>0?Math.min(100,A/ae.length*100):0}%` } }), [25, 50, 75, 100].map(n => { const m = (ae.length > 0 ? A / ae.length * 100 : 0) >= n; return e.jsx("div", { className: "absolute top-1/2 -translate-y-1/2 -translate-x-1/2", style: { left: `${n}%` }, children: e.jsx("div", { className: `w-4 h-4 rounded-full border-2 transition-all duration-300 ${m?"bg-primary border-primary shadow-[0_0_6px_2px] shadow-primary/40 scale-110":"bg-background border-muted-foreground/30"}` }) }, n) })] }), e.jsx("div", { className: "relative h-4 mt-0.5 mx-2", children: [25, 50, 75, 100].map(n => e.jsxs("span", { className: "absolute text-[14px] text-foreground/80 -translate-x-1/2 top-2", style: { left: `${n}%` }, children: [n, "%"] }, n)) })] }), Nt ? e.jsx(la, { graphemes: Fe, starts: he, decomposedLength: De.length, currentIndex: A, errors: Ee, typedText: dn, isComplete: H, isHindi: d !== "english-qwerty", highlightMode: L, exam: g, scrolling: T }) : Be ? e.jsx("div", { className: "mt-4 shrink-0", children: e.jsx(Ba, { graphemes: Fe, starts: he, target: ae, currentIndex: A, nextExpectedChar: X, hintGlyph: at, errorSet: Qt, isCompleted: H, highlight: L }) }) : t !== "test" ? e.jsx(Oe, { className: "p-4 mt-4 shrink-0 overflow-hidden", children: e.jsx("div", { className: "relative h-16 overflow-hidden", children: (() => { const n = Fe,
              f = Math.ceil((typeof window > "u" ? 1920 : window.innerWidth) / 10) + 16; let m = -1; { let J = 0,
                q = n.length - 1,
                U = -1; for (; J <= q;) { const ne = J + q >> 1;
                he[ne] <= A ? (U = ne, J = ne + 1) : q = ne - 1 } U >= 0 && A < (he[U + 1] ?? De.length) && (m = U) } const $ = m >= 0 ? (he[m + 1] ?? De.length) - he[m] : 1,
              B = Math.max(64, $ * 44 + 20),
              V = B / 2,
              se = m >= 0 ? m : n.length,
              Ge = m >= 0 ? m + 1 : n.length; return e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "absolute inset-y-0 left-0 flex items-center justify-end overflow-hidden", style: { right: `calc(50% + ${V+4}px)` }, children: e.jsx("div", { className: "whitespace-nowrap flex items-center", children: (() => { const J = []; for (let q = Math.floor(Math.max(0, se - f) / Me) * Me; q < se; q += Me) { let U = ""; for (let ne = q; ne < Math.min(q + Me, se); ne++) { if (L !== "word-error") { U += "f"; continue } const ie = he[ne],
                          ze = he[ne + 1] ?? De.length; let Ne = !1; for (let ke = ie; ke < ze; ke++)
                          if (Qt.has(ke)) { Ne = !0; break } U += Ne ? "r" : "g" } J.push(e.jsx(Es, { graphemes: n, start: q, colours: U }, q)) } return J })() }) }), e.jsx("div", { className: `absolute inset-y-1 left-1/2 -translate-x-1/2 bg-card rounded z-20 flex items-center justify-center transition-[width] duration-100 ${L!=="none"?"border-b-2 border-primary":""}`, style: { width: `${B}px` }, children: !H && m >= 0 && (() => { const J = he[m],
                    q = he[m + 1] ?? De.length; if (n[m] === " ") return e.jsx("span", { className: "text-sm text-muted-foreground px-1", children: "Space" }); const ne = X?.length ?? 0,
                    ie = De.slice(J, A),
                    ze = De.slice(A + ne, q),
                    Ne = (() => { for (let ke = J; ke < A; ke++)
                        if (Ee.includes(ke)) return !0; return !1 })(); return e.jsxs("span", { className: "inline-flex items-center gap-1 font-hindi leading-none", children: [ie && e.jsx("span", { style: { display: "inline-block" }, className: `text-2xl ${L==="word-error"?Ne?"text-red-500 dark:text-red-400":"text-green-500 dark:text-green-400":"text-foreground"}`, children: ie }), X && e.jsx("span", { style: { display: "inline-block" }, className: `text-4xl font-bold text-foreground pb-0.5 ${L!=="none"?"border-b-2 border-amber-500 dark:border-amber-400":""}`, children: at }), ze && e.jsx("span", { style: { display: "inline-block" }, className: "text-2xl text-muted-foreground/50", children: ze })] }) })() }), e.jsx("div", { className: "absolute inset-y-0 right-0 flex items-center overflow-hidden", style: { left: `calc(50% + ${V+4}px)` }, children: e.jsx("div", { className: "whitespace-nowrap text-muted-foreground/60 flex items-center", children: (() => { const J = [],
                      q = Math.min(n.length, Ge + f); for (let U = Ge; U < q; U = (Math.floor(U / Me) + 1) * Me) { const ne = Math.min(n.length, (Math.floor(U / Me) + 1) * Me);
                      J.push(e.jsx(Es, { graphemes: n, start: U, colours: "u".repeat(ne - U) }, Math.floor(U / Me))) } return J })() }) }), e.jsx("div", { className: "absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-card to-transparent pointer-events-none z-30" }), e.jsx("div", { className: "absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-card to-transparent pointer-events-none z-30" })] }) })() }) }) : e.jsx(Oe, { className: "p-4 shrink-0", children: e.jsx("div", { className: "text-xl text-center max-h-24 leading-relaxed font-hindi tracking-wide select-none overflow-hidden", children: (() => { const n = Te,
              f = Fe,
              m = cn.length,
              $ = 120,
              B = Math.floor($ / 2); let V = Math.max(0, m - B),
              se = Math.min(n.length, V + $);
            se === n.length && (V = Math.max(0, se - $)); let Ge = 0,
              J = 0,
              q = f.length; for (let ie = 0; ie < f.length; ie++) Ge < V && (J = ie + 1), Ge += f[ie].length, Ge >= se && q === f.length && (q = ie + 1); const U = V > 0,
              ne = se < n.length; return e.jsxs(e.Fragment, { children: [U && e.jsx("span", { className: "text-muted-foreground/50", children: "… " }), f.slice(J, q).map((ie, ze) => { const Ne = J + ze,
                  ke = he[Ne],
                  es = he[Ne + 1] || De.length; if (A < ke) return e.jsx("span", { children: ie }, Ne); if (A >= es) { let ts = !1; for (let St = ke; St < es; St++)
                    if (Ee.includes(St)) { ts = !0; break } return e.jsx("span", { className: ts ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400", children: ie }, Ne) } return e.jsx("span", { children: ie }, Ne) }), ne && e.jsx("span", { className: "text-muted-foreground/50", children: " …" })] }) })() }) }), i && !Be && jt >= 3 && !H && e.jsxs("div", { className: "flex items-center justify-center gap-2 shrink-0 animate-pulse", children: [e.jsx("kbd", { className: "inline-flex items-center px-2 py-0.5 text-xs font-mono font-semibold bg-orange-100 dark:bg-orange-900/30 border border-orange-400/70 rounded text-orange-700 dark:text-orange-300", children: "Tab" }), e.jsx("span", { className: "text-xs text-orange-600 dark:text-orange-400", children: "to skip this letter" })] }), X && !H && (!i || ue) && !Be && e.jsxs("div", { className: "flex items-center justify-center gap-3 shrink-0 py-1", children: [e.jsx("span", { className: "text-muted-foreground text-sm font-medium", children: "Press :" }), e.jsx("span", { className: `font-hindi font-extrabold text-primary leading-none ${i?"text-4xl":"text-2xl"}`, children: X === " " ? "␣" : at }), He !== null ? e.jsxs(e.Fragment, { children: [e.jsx("span", { className: "text-muted-foreground/50 text-lg", children: "→" }), e.jsxs("kbd", { className: `inline-flex items-center gap-1 bg-secondary text-secondary-foreground border border-border rounded-md font-mono font-bold shadow-[0_2px_0_0_rgba(0,0,0,0.2)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.5)] ${i?"px-3 py-1.5 text-base":"px-2 py-1 text-sm"}`, children: [e.jsx("span", { className: "opacity-70 text-xs", children: "Alt +" }), e.jsx("span", { children: He })] })] }) : z && z.length > 0 ? e.jsxs(e.Fragment, { children: [e.jsx("span", { className: "text-muted-foreground/50 text-lg", children: "→" }), e.jsxs("kbd", { style: vt(3), className: `inline-flex items-center gap-1 bg-secondary text-secondary-foreground border border-border rounded-md font-mono font-bold shadow-[0_2px_0_0_rgba(0,0,0,0.2)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.5)] ${i?"px-3 py-1.5 text-base":"px-2 py-1 text-sm"}`, children: [z[0].modifierState !== "normal" && e.jsxs("span", { className: "opacity-70 text-xs", children: [Ls(z[0].modifierState), " +"] }), e.jsx("span", { children: Ss(z[0].key) })] }), it && e.jsxs(e.Fragment, { children: [e.jsx("span", { style: vt(2), className: "text-muted-foreground text-xs font-medium", children: "or" }), e.jsxs("kbd", { style: vt(1), className: `inline-flex items-center gap-1 bg-secondary text-secondary-foreground border border-border rounded-md font-mono font-bold shadow-[0_2px_0_0_rgba(0,0,0,0.2)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.5)] ${i?"px-3 py-1.5 text-base":"px-2 py-1 text-sm"}`, children: [e.jsx("span", { className: "opacity-70 text-xs", children: "Alt +" }), e.jsx("span", { children: it })] })] })] }) : null] }), Be && gt && ue && e.jsx("div", { className: "shrink-0", children: e.jsx(Fa, { layoutId: d, step: H ? null : xn, charIndex: A, errorCount: Ee.length, wrongKeyCode: Vt, handStyle: h, modelSource: Ha, onUnavailable: () => C(!1), instruction: e.jsx(Oa, { glyph: X && !H ? X === " " ? "␣" : at : null, keyDisplay: pn, altAlternative: it, altFirst: Zt, showTabHint: jt >= 3 && !H, started: A > 0 || Ee.length > 0, labels: { press: "Press", or: "or", skip: "to skip this letter", startHint: "Start typing to see hints" } }) }) }), gt && (!i || ue) && !Be && e.jsxs("div", { className: "flex flex-col min-h-0 mx-auto", style: { width: "fit-content" }, children: [e.jsx("div", { className: "shrink-0", children: e.jsx(Ja, { store: ye.pressedStore, nextCharacter: H ? "" : X, isTutorMode: i, wrongKeyCode: Vt, showTabHint: i && jt >= 3, numpad: rt }) }), e.jsxs("div", { className: "flex items-start justify-between mt-1 shrink-0", children: [e.jsx(Ts, { side: "left", activeFingers: H ? [] : Jt.left, needsShift: yn }), e.jsx(Ts, { side: "right", activeFingers: H ? [] : Jt.right, needsAltGr: bn })] })] })] }), e.jsx(ot, { closed: !v, children: e.jsx(os, { open: v, onOpenChange: () => {}, children: e.jsxs(ls, { className: "sm:max-w-lg overflow-x-hidden text-black dark:text-white", showCloseButton: !1, onPointerDownOutside: n => n.preventDefault(), onEscapeKeyDown: n => n.preventDefault(), children: [e.jsxs(cs, { className: "flex-row items-center gap-2 space-y-0 pr-7", children: [e.jsxs(ds, { className: "flex items-center gap-2 text-xl", children: [e.jsx(Mr, { className: "h-6 w-6 text-yellow-500" }), e.jsx("span", { className: "text-black dark:text-white", children: "Great Job!" })] }), e.jsxs(hs, { children: [Ze(Math.floor(Pe / 1e3)), !g && e.jsxs(e.Fragment, { children: ["  ·  ", Ee.length, " errors"] })] }), e.jsx("div", { className: "ml-auto", children: e.jsx("div", { className: "flex justify-end", children: e.jsx(vr, { examLabel: `${te.title}: ${te.description}`, scoreLine: `${Le.netWPM} Net WPM · ${Le.accuracy.toFixed(1)}% Accuracy`, shareUrl: i ? Ya(k, d) : Za(k, d) }) }) })] }), g ? (() => { if (!v) return null; const n = Ar({ targetText: Te, composedTypedText: Tt($e + Re, d), layoutId: d, elapsedSec: Math.min(Pe, (re || 600) * 6e4) / 1e3 }),
              f = [
                ["Net Speed", `${n.netWpm.toFixed(1)} WPM`],
                ["Gross Speed", `${n.grossWpm.toFixed(1)} WPM`],
                ["Accuracy", `${n.accuracy.toFixed(1)}%`],
                ["Words typed", `${n.wordsTyped}  (${n.correct} correct, ${n.wrong} wrong)`],
                ["Backspace", `${Ut} times`],
                ["Time", Ze(Math.floor(Pe / 1e3))]
              ]; return e.jsxs("div", { className: "mt-1", children: [e.jsxs("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1", children: ["Exam result ", e.jsx("span", { className: "normal-case font-normal", children: "(5 characters = 1 word; net = gross minus wrong words per minute)" })] }), e.jsx("div", { className: "rounded-lg border divide-y text-sm text-black dark:text-white", children: f.map(([m, $]) => e.jsxs("div", { className: "flex justify-between gap-3 px-3 py-2", children: [e.jsx("span", { className: "text-muted-foreground", children: m }), e.jsx("span", { className: "font-semibold tabular-nums", children: $ })] }, m)) })] }) })() : e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "mt-1", children: [e.jsxs("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1", children: ["Method 1 ", e.jsx("span", { className: "normal-case font-normal", children: "(one word = 5 keystrokes)" })] }), e.jsx("div", { className: "rounded-lg border divide-y text-sm text-black dark:text-white", children: [{ label: "Net Speed", value: `${Le.netWPM} WPM` }, { label: "Gross Speed", value: `${Le.grossWPM} WPM` }, { label: "Accuracy", value: `${Le.accuracy.toFixed(1)}%` }, { label: "Backspace", value: `${Ut} times` }].map(({ label: n, value: f }) => e.jsxs("div", { className: "flex justify-between px-3 py-2", children: [e.jsx("span", { className: "text-muted-foreground", children: n }), e.jsx("span", { className: "font-semibold", children: f })] }, n)) })] }), e.jsxs("div", { className: "mt-3", children: [e.jsxs("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1", children: ["Method 2 ", e.jsx("span", { className: "normal-case font-normal", children: "(CPCT-style: word = space-separated)" })] }), e.jsx("div", { className: "rounded-lg border divide-y text-sm text-black dark:text-white", children: (() => { if (!v) return []; const n = Dn({ targetText: Te, composedTypedText: Tt($e, d), elapsedSec: Le.timeElapsed, errorCount: Ee.length }); return [{ label: "Net Speed", value: `${n.netWPM} WPM` }, { label: "Gross Speed", value: `${n.grossWPM} WPM` }, { label: "Accuracy", value: `${n.accuracy.toFixed(1)}%` }] })().map(({ label: n, value: f }) => e.jsxs("div", { className: "flex justify-between px-3 py-2", children: [e.jsx("span", { className: "text-muted-foreground", children: n }), e.jsx("span", { className: "font-semibold", children: f })] }, n)) })] })] }), !It?.has_free_month && !Ys && e.jsx("div", { className: "border-t pt-3 mt-2", children: e.jsxs("button", { onClick: tn, className: "w-full flex items-center justify-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors py-1", children: [e.jsx(Cr, { className: "h-4 w-4" }), xe.shareShareResult] }) }), e.jsxs("div", { className: "flex flex-wrap gap-2 justify-end mt-1", children: [e.jsx(O, { variant: "outline", ...pe, onClick: () => { Xe(), document.activeElement?.blur() }, children: e.jsxs("div", { className: "text-black dark:text-white flex justify-center items-center gap-2", children: [e.jsx(ms, { className: "h-4 w-4 mt-0.5" }), xe.practiceTryAgain] }) }), t === "tutor" && ee < Ae && (_e(ee + 1, Ae) ? e.jsx(O, { ...pe, onClick: () => { Xe(), Js(ee + 1) }, children: e.jsxs("div", { className: "flex justify-center items-center gap-2", children: [xe.practiceNextLesson, e.jsx(gs, { className: "h-4 w-4" })] }) }) : e.jsx(O, { variant: "default", disabled: !0, children: e.jsxs("div", { className: "flex justify-center items-center gap-2", children: [e.jsx(dt, { className: "h-4 w-4" }), "Locked"] }) })), t === "special" && ge < we && (_e(ge + 1, we) ? e.jsx(O, { ...pe, onClick: () => { Xe(), _(`/practice/special/${a}/${xt(ge+1)}`) }, children: e.jsxs("div", { className: "flex justify-center items-center gap-2", children: [xe.practiceNextLesson, e.jsx(gs, { className: "h-4 w-4" })] }) }) : e.jsx(O, { variant: "default", disabled: !0, children: e.jsxs("div", { className: "flex justify-center items-center gap-2", children: [e.jsx(dt, { className: "h-4 w-4" }), "Locked"] }) })), t === "special" && e.jsx(O, { variant: "outline", onClick: () => _(`/special/${a}`), children: xe.practiceBackToDashboard }), t !== "special" && (t !== "tutor" || ee >= Ae) && e.jsx(O, { onClick: () => _(k ? `/dashboard/${k}` : -1), children: xe.practiceBackToDashboard })] }), e.jsx(xr, { className: "bottom-1.5 right-6 sm:right-6" })] }) }) }), e.jsx(ot, { closed: !Yt, children: e.jsx(os, { open: Yt, onOpenChange: n => !n && Xt(), children: e.jsxs(ls, { className: "sm:max-w-sm text-black dark:text-white", children: [e.jsxs(cs, { children: [e.jsx(ds, { className: "text-black dark:text-white", children: fn ? xe.exitDialogExitApp : xe.exitDialogExitPractice }), e.jsx(hs, { className: "text-gray-600 dark:text-gray-300", children: xe.exitDialogProgressWillBeLost })] }), e.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [e.jsx(O, { variant: "outline", onClick: Xt, className: "text-black dark:text-white", children: xe.commonCancel }), e.jsx(O, { variant: "destructive", onClick: () => { const n = mn();
                n === kr ? (console.log("[PracticePage] QUIT_APP: calling confirmClose, electronAPI =", !!window.electronAPI), window.electronAPI?.app.setFullscreen?.(!1), window.electronAPI?.app.confirmClose()) : (typeof n == "number" || n) && _(n) }, children: xe.commonExit })] })] }) }) }), e.jsx(ot, { closed: !Wt, children: e.jsx(cr, { open: Wt, onOpenChange: Us, onSuccess: () => mt(!0) }) }), e.jsx(ot, { closed: !Ot, children: e.jsx(dr, { open: Ot, onOpenChange: mt }) }), le && e.jsx(Fn, { onDismiss: () => be(!1) })] }) }
const Ei = Object.freeze(Object.defineProperty({ __proto__: null, PracticePage: ri }, Symbol.toStringTag, { value: "Module" }));
export { Pt as C, Os as K, Ei as P, We as S, ys as U, Ie as a, Si as k };
