import { j as s, a as g } from "./typing-engine-DEiMlmIA.js";
import { a1 as S, i as L, p as M, d4 as T } from "./index-Bmez8QEm.js";
import { a as E, L as A } from "./flow-logo-0QKvNg6y.js";
import { q as R, r as F } from "./MistakeWordsReport-Dxen3nbo.js";
import { T as O } from "./target-Bgmh_5WC.js";
import { A as _ } from "./arrow-right-RF-fJz-D.js";
import { R as U } from "./rotate-ccw-B_74lKIp.js";
import { ag as z } from "./passageRuns-fSqQE15D.js";
import { a as I } from "./fetchAttempts-C_V-TrTC.js";
import { h as q } from "./OldPassagesPanel-DNtHVadW.js";
import { B } from "./bell-BTlAjCqd.js";
import { S as $ } from "./send-scgw-f8T.js";
import "./catalogue-U8y9zlGw.js";
import "./ResultBrandMark-Cin1228h.js";
import "./circle-x-CKRjLHgu.js";
import "./chevron-down-D9RBnLCv.js";
import "./lightbulb-CeYfoZQA.js";
import "./FlowNextButton-C4T5_AsT.js";
import "./timer-BCWkNn2c.js";
import "./graduation-cap-CQYIYbz9.js";
import "./MyPassagesPanel-xzGslNsT.js";
import "./save-CVYacbXf.js";
import "./RssbResultSections-CC3PAEC3.js";
import "./flowLocal-DFp7i2Vq.js";
import "./ShareResultCard-C4QrpYO4.js";
import "./share-2-7gJoIgeA.js";
import "./arrow-left-3RzU7e3L.js";
import "./image-CWNfcL93.js";
import "./lock-Cf97PMMX.js";
import "./lock-open-C3bCElR2.js";
import "./users-BZYWVphu.js";
import "./chevron-left-DNsM8Lhm.js";
import "./search-AH_8ZA7P.js";
const j = "(max-width: 760px), (orientation: landscape) and (max-height: 500px)";

function D(e) { const [t, a] = g.useState(() => !!e || typeof window < "u" && !!window.matchMedia?.(j).matches); return g.useEffect(() => { if (e || !window.matchMedia) return; const l = window.matchMedia(j),
      c = () => a(l.matches); return l.addEventListener("change", c), () => l.removeEventListener("change", c) }, [e]), !!e || t }
const v = { retry: s.jsx(U, { size: 18 }), next: s.jsx(_, { size: 17 }), mistakes: s.jsx(O, { size: 18 }) };

function G(e) { const t = D(e.forcePhone); return s.jsx(R.Provider, { value: "flow", children: s.jsx(F.Provider, { value: e.frame ?? null, children: s.jsxs("div", { className: `tw-flow tw-result${t?" m":""}`, "data-testid": "flow-result", children: [s.jsx("div", { className: "mdim rsd" }), s.jsxs("div", { className: "rs", role: "dialog", "aria-label": e.meta, children: [s.jsxs("div", { className: "rs-h", children: [s.jsx("span", { className: "rs-logo", children: e.brand }), s.jsx("div", { className: "rs-hd", children: e.heading }), e.actions, s.jsx("i", { className: "rs-div" }), s.jsxs("button", { type: "button", className: "rs-btn", onClick: e.onClose, children: [s.jsx(S, { size: 18 }), e.closeLabel] })] }), s.jsxs("div", { className: "rs-b", children: [s.jsx("div", { className: "rs-cardwrap", children: e.children }), e.after && s.jsx("div", { className: "rs-after", children: e.after }), e.upNext && e.upNext.length > 0 && s.jsxs("div", { className: "rs-up", children: [s.jsxs("div", { className: "rs-uh", children: [s.jsx("h4", { children: e.upNextTitle }), e.upNextSub && s.jsx("span", { children: e.upNextSub })] }), s.jsx("div", { className: "rs-cards", children: e.upNext.map(a => s.jsxs("div", { className: "rs-pc", children: [s.jsxs("div", { className: "top", children: [a.top, a.chip && s.jsx("span", { className: `c${a.chipFree?" free":""}`, children: a.chip })] }), s.jsx("h5", { children: a.title }), a.sub && s.jsx("p", { children: a.sub }), s.jsxs("button", { type: "button", className: `rs-go ${a.kind==="next"?"blue":"ghost"}`, disabled: a.disabled, onClick: a.onClick, children: [a.kind !== "next" && v[a.kind], a.cta, a.kind === "next" && v.next] })] }, a.key)) })] }), e.promo && s.jsx("div", { className: "rs-promo", children: e.promo }), e.strip] })] })] }) }) }) }

function K(e) { const t = e.labels,
    a = e.retry ? { key: "again", top: t.again, title: e.title, sub: t.againSub, cta: t.retry, kind: "retry", onClick: e.onRetry, disabled: e.retryDisabled } : null,
    l = e.mistakes > 0 && e.onMistakes ? { key: "mistakes", top: t.mistakesTop, title: t.mistakesTitle(e.mistakes), sub: t.mistakesSub, cta: t.mistakesCta, kind: "mistakes", onClick: e.onMistakes } : null,
    c = e.passages.length,
    n = Array.from({ length: Math.max(0, c - 1) }, (r, o) => (e.idx + 1 + o) % c),
    d = e.nextPassage ? n.filter(r => e.canAccess(r) && !e.typed.has(e.passages[r].id)) : [],
    h = e.passages.filter((r, o) => !e.canAccess(o)).length; if (e.nextPassage && !e.isPro && d.length === 0 && h > 0) { const r = [...l ? [l] : a ? [a] : [], { key: "daily", top: t.dailyTop, title: t.dailyTitle, sub: t.dailySub, cta: t.dailyCta, kind: "next", onClick: e.onDaily }, { key: "unlock", top: t.unlockTop, title: t.unlockTitle(h), sub: t.unlockSub, cta: t.unlock, kind: "next", onClick: e.onUnlock }]; return { line: t.allFreeTyped, cards: r } } const p = e.levels.indexOf(e.passages[e.idx]?.level ?? ""),
    i = e.passed && p >= 0 ? d.find(r => e.levels.indexOf(e.passages[r].level ?? "") > p) : void 0,
    m = i != null ? [i, ...d.filter(r => r !== i)] : d,
    x = m.length || !e.nextPassage || !e.isPro ? m : n.slice(0, 2),
    y = r => { const o = e.passages[r],
        k = e.canAccess(r),
        w = o.level ? t.level(o.level) : null; return { key: `next-${o.id}`, top: t.passageTop(e.numberOf(o.id)), chip: k ? o.free && !e.isPro ? t.free : void 0 : t.pro, chipFree: k, title: o.label ?? "", sub: [w, t.minutes(e.minutes)].filter(Boolean).join(" · "), cta: k ? t.start : t.unlock, kind: "next", onClick: () => e.onPick(r) } },
    f = (e.passed === !0 ? [l, a] : e.passed === !1 ? [l, a] : [a, l]).filter(Boolean),
    C = Math.max(0, 3 - f.length),
    u = x.slice(0, C).map(y),
    P = (e.passed === !0 ? [...u, ...f] : [...f, ...u]).slice(0, 3),
    b = i != null && e.passages[i].level ? t.level(e.passages[i].level) : null; return { line: e.passed === !0 ? e.mistakes > 0 ? t.passedMistakes(e.mistakes, b) : t.passedClean(b) : e.passed === !1 ? e.mistakes > 0 ? t.failedMistakes(e.mistakes) : t.failedClean : e.mistakes > 0 ? t.plainMistakes(e.mistakes) : t.plain(!e.isPro), cards: P } }
const N = "https://t.me/typingwale";

function we(e) { const { user: t, isLoading: a } = L(), l = E(), c = z(), n = e.upNext, { data: d } = M({ queryKey: ["flow-done", n?.examKey, n?.language], queryFn: () => I({ limit: 100 }).then(i => i.filter(m => m.exam_name === n?.examKey)), enabled: !!n?.nextPassage && !!t, staleTime: 5 * 6e4 }), h = g.useMemo(() => { const i = new Set; for (const x of d ?? []) x.language === n?.language && x.passage_ref && i.add(x.passage_ref); const m = n?.passages[n.idx]?.id; return m && i.add(m), i }, [d, n?.language, n?.passages, n?.idx]), p = n ? K({ ...n, typed: h, passed: c?.qualified ?? null, levels: q, numberOf: i => T(i) ?? null, labels: l }) : null; return s.jsx(G, { brand: s.jsxs(s.Fragment, { children: [s.jsx("img", { src: A, alt: "" }), s.jsxs("span", { children: ["Typing", s.jsx("em", { children: "Wale" })] })] }), meta: e.meta, forcePhone: e.forcePhone, actions: s.jsxs(s.Fragment, { children: [s.jsx("span", { className: "rs-act", children: e.feedback }), s.jsx("span", { className: "rs-act", children: e.share }), s.jsxs("a", { className: "rs-btn tg", href: N, target: "_blank", rel: "noopener noreferrer", onClick: e.openLink ? i => { i.preventDefault(), e.openLink?.(N) } : void 0, children: [s.jsx($, { size: 17 }), "Subscribe"] })] }), closeLabel: e.closeLabel ?? "Exam page", onClose: e.onExit, heading: e.heading, after: e.after, upNextTitle: "Up next", upNextSub: p?.line, upNext: p?.cards.filter(i => !(i.kind === "mistakes" && n && n.mistakes > 0 && n.onMistakes)), promo: e.promo, frame: n ? { isPro: a ? null : n.isPro, signedIn: !!t, onPractise: n.mistakes > 0 ? n.onMistakes : void 0, onUpgrade: n.onUnlock } : void 0, strip: e.onSignIn && !a && !t ? s.jsxs("div", { className: "rs-rem", children: [s.jsx("span", { className: "rs-bell", children: s.jsx(B, { size: 20 }) }), s.jsxs("div", { className: "tx", children: [s.jsx("b", { children: "Practise daily, for free" }), s.jsx("p", { children: "Sign up free to see all your mistakes, save every test and come back to today’s free passage tomorrow." })] }), s.jsx("div", { className: "rs-g", children: s.jsx("button", { type: "button", className: "rs-btn", onClick: e.onSignIn, children: "Sign up free" }) })] }) : void 0, children: e.children }) }
export { we as default };
