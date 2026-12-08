import { a as b, j as e } from "./typing-engine-DEiMlmIA.js";
import { u as v, a1 as w, aL as u, a as k } from "./index-Bmez8QEm.js";
import { CPCT_PYQ_HINDI as P, CPCT_PYQ_ENGLISH as C } from "./cpctPyqPassages-D6K3eTxn.js";
import { B as g } from "./passageRuns-fSqQE15D.js";
import { L as N } from "./lock-Cf97PMMX.js";
import "./FlowNextButton-C4T5_AsT.js";
import "./arrow-right-RF-fJz-D.js";
import "./timer-BCWkNn2c.js";
import "./chevron-down-D9RBnLCv.js";
import "./graduation-cap-CQYIYbz9.js";
import "./MistakeWordsReport-Dxen3nbo.js";
import "./ResultBrandMark-Cin1228h.js";
import "./circle-x-CKRjLHgu.js";
import "./lightbulb-CeYfoZQA.js";
import "./target-Bgmh_5WC.js";
import "./MyPassagesPanel-xzGslNsT.js";
import "./save-CVYacbXf.js";
import "./RssbResultSections-CC3PAEC3.js";
import "./flowLocal-DFp7i2Vq.js";
import "./ShareResultCard-C4QrpYO4.js";
import "./share-2-7gJoIgeA.js";
import "./arrow-left-3RzU7e3L.js";
import "./image-CWNfcL93.js";
import "./lock-open-C3bCElR2.js";
import "./users-BZYWVphu.js";
import "./chevron-left-DNsM8Lhm.js";

function j(s) { return s.replace(/\s*\(Shift \d+\)\s*$/, "").trim() }

function S(s) { const r = s.split(" "); return { top: `${r[0]} ${r[1]}`, sub: r[2] ?? "2026" } }

function D({ passage: s, isPro: r, onSelect: l, onUpgrade: n }) { const d = s.label.match(/\(Shift \d+\)/)?.[0] ?? s.label,
    x = s.text.slice(0, 200),
    a = s.text.slice(200, 500),
    o = s.isFree || r; return e.jsxs("div", { className: "border border-gray-200 rounded-lg p-4 hover:border-[#1a1a2e]/30 hover:shadow-sm transition-all", children: [e.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [e.jsx("span", { className: "text-[10px] font-bold uppercase tracking-wider text-[#1565c0] bg-blue-50 px-1.5 py-0.5 rounded", children: d }), s.isFree && e.jsx("span", { className: "text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded", children: "Free" }), e.jsxs("span", { className: "ml-auto text-[9px] text-gray-400 font-medium", children: [s.language === "hindi" ? "हिंदी" : "English", " · CPCT"] })] }), e.jsxs("p", { className: "text-xs text-gray-600 leading-relaxed", children: [x, "…"] }), o ? e.jsxs(e.Fragment, { children: [e.jsxs("p", { className: "text-xs text-gray-500 leading-relaxed mt-1", children: [a, "…"] }), e.jsxs("button", { onClick: l, className: "mt-3 flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold text-white rounded cursor-pointer hover:opacity-90 transition-opacity", style: { background: "#1a1a2e" }, children: ["Practice this passage", e.jsx(k, { className: "h-3 w-3" })] })] }) : e.jsxs("div", { className: "relative mt-1", children: [e.jsx("p", { className: "text-xs text-gray-500 leading-relaxed select-none", style: { filter: "blur(4px)", userSelect: "none" }, children: a }), e.jsxs("div", { className: "mt-3 flex items-center gap-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200", children: [e.jsx(N, { className: "h-3.5 w-3.5 text-amber-500 shrink-0" }), e.jsx("p", { className: "text-[11px] text-amber-800 font-medium flex-1", children: "Full passage on Pro" }), e.jsx("button", { onClick: n, className: "text-[10px] font-bold text-white px-2.5 py-1 rounded cursor-pointer hover:opacity-90 transition-opacity shrink-0", style: { background: "linear-gradient(135deg, #1a56db 0%, #7c3aed 100%)" }, children: "Upgrade" })] })] })] }) }

function te({ open: s, onClose: r, language: l, isPro: n, onSelectPassage: d }) { const x = v(),
    a = l === "hindi" ? P : C,
    o = b.useMemo(() => { const t = new Set,
        c = []; for (const h of a) { const i = j(h.label);
        t.has(i) || (t.add(i), c.push(i)) } return c }, [a]),
    [m, y] = b.useState(null),
    p = m && o.includes(m) ? m : o[0] ?? null,
    f = b.useMemo(() => a.filter(t => j(t.label) === p), [a, p]); return s ? e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "fixed inset-0 z-[80] bg-black/50", onClick: r }), e.jsxs("div", { className: "fixed right-0 top-0 h-full z-[90] flex flex-col shadow-2xl", style: { width: "min(520px, 100vw)", background: "#fff" }, children: [e.jsxs("div", { className: "shrink-0 flex items-center justify-between px-4 h-10", style: { background: "#1a1a2e" }, children: [e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx(g, { className: "h-4 w-4 text-amber-400" }), e.jsx("span", { className: "text-sm font-bold text-white", children: "CPCT PYQ Passages" }), e.jsx("span", { className: "text-[10px] font-semibold text-white/50 uppercase tracking-wide px-1.5 py-0.5 bg-white/10 rounded", children: l }), !n && e.jsxs("span", { className: "flex items-center gap-1 text-[9px] font-bold text-amber-300 bg-amber-400/20 border border-amber-400/30 px-1.5 py-0.5 rounded uppercase tracking-wide", children: [e.jsx(N, { className: "h-2.5 w-2.5" }), "Pro"] })] }), e.jsx("button", { onClick: r, className: "text-white/60 hover:text-white p-1 rounded hover:bg-white/20 cursor-pointer transition-colors", children: e.jsx(w, { className: "h-4 w-4" }) })] }), e.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [e.jsx("div", { className: "w-[104px] shrink-0 overflow-y-auto border-r border-gray-200", style: { background: "#f8f9fa" }, children: o.map(t => { const { top: c, sub: h } = S(t), i = p === t; return e.jsxs("button", { onClick: () => y(t), className: u("w-full text-left px-3 py-2.5 border-b border-gray-100 cursor-pointer transition-colors", i ? "bg-[#1a1a2e]" : "hover:bg-gray-100"), children: [e.jsx("div", { className: u("text-[11px] font-bold leading-tight", i ? "text-white" : "text-gray-800"), children: c }), e.jsx("div", { className: u("text-[9px] font-medium mt-0.5", i ? "text-white/55" : "text-gray-400"), children: h })] }, t) }) }), e.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-3", children: [f.length === 0 && e.jsxs("div", { className: "flex flex-col items-center justify-center h-40 gap-3 text-center text-gray-400", children: [e.jsx(g, { className: "h-8 w-8 opacity-30" }), e.jsx("p", { className: "text-xs font-semibold", children: "Select a date to load passages" })] }), f.map(t => e.jsx(D, { passage: t, isPro: n, onUpgrade: () => { r(), x("/subscription") }, onSelect: () => { d({ id: t.id, label: t.label, text: t.text }), r() } }, t.id))] })] })] })] }) : null }
export { te as CpctPyqPanel };
