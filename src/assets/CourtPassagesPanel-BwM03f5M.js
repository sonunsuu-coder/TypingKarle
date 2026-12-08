import { a as N, j as e } from "./typing-engine-DEiMlmIA.js";
import { u as y, a1 as v, al as w, J as k, aL as x, a as C } from "./index-Bmez8QEm.js";
import { COURT_PASSAGES_HINDI as S, COURT_PASSAGES_ENGLISH as P } from "./courtPassages-BybSHDhV.js";
import { E as m } from "./passageRuns-fSqQE15D.js";
import { L as h } from "./lock-Cf97PMMX.js";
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
const E = [{ key: "notice", label: "Court Notice", Icon: w }, { key: "order", label: "Court Order", Icon: k }, { key: "judgment", label: "Court Judgment", Icon: m }];

function A({ passage: r, isPro: s, onSelect: a, onUpgrade: i }) { const d = r.text.slice(0, 200),
    l = r.text.slice(200, 500),
    o = r.isFree || s,
    n = r.label.length > 60 ? r.label.slice(0, 57) + "…" : r.label; return e.jsxs("div", { className: "border border-gray-200 rounded-lg p-4 hover:border-gray-300 hover:shadow-sm transition-all", children: [e.jsxs("div", { className: "flex items-start gap-2 mb-2", children: [e.jsx("span", { className: "text-[10px] font-bold uppercase tracking-wider text-[#1a56db] bg-blue-50 px-1.5 py-0.5 rounded leading-tight flex-1", children: n }), r.isFree && e.jsx("span", { className: "text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded shrink-0", children: "Free" })] }), e.jsxs("p", { className: "text-xs text-gray-600 leading-relaxed", children: [d, "…"] }), o ? e.jsxs(e.Fragment, { children: [e.jsxs("p", { className: "text-xs text-gray-500 leading-relaxed mt-1", children: [l, "…"] }), e.jsxs("button", { onClick: a, className: "mt-3 flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold text-white rounded cursor-pointer hover:opacity-90 transition-opacity", style: { background: "#1a1a2e" }, children: ["Practice this passage", e.jsx(C, { className: "h-3 w-3" })] })] }) : e.jsxs("div", { className: "relative mt-1", children: [e.jsx("p", { className: "text-xs text-gray-500 leading-relaxed select-none", style: { filter: "blur(4px)", userSelect: "none" }, children: l }), e.jsxs("div", { className: "mt-3 flex items-center gap-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200", children: [e.jsx(h, { className: "h-3.5 w-3.5 text-amber-500 shrink-0" }), e.jsx("p", { className: "text-[11px] text-amber-800 font-medium flex-1", children: "Full passage on Pro" }), e.jsx("button", { onClick: i, className: "text-[10px] font-bold text-white px-2.5 py-1 rounded cursor-pointer hover:opacity-90 transition-opacity shrink-0", style: { background: "linear-gradient(135deg, #1a56db 0%, #7c3aed 100%)" }, children: "Upgrade" })] })] })] }) }

function re({ open: r, onClose: s, language: a, isPro: i, onSelectPassage: d }) { const l = y(),
    o = a === "hindi" ? S : P,
    [n, b] = N.useState("notice"),
    p = o.filter(t => t.category === n); return r ? e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "fixed inset-0 z-[80] bg-black/50", onClick: s }), e.jsxs("div", { className: "fixed right-0 top-0 h-full z-[90] flex flex-col shadow-2xl", style: { width: "min(520px, 100vw)", background: "#fff" }, children: [e.jsxs("div", { className: "shrink-0 flex items-center justify-between px-4 h-10", style: { background: "#1a1a2e" }, children: [e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx(m, { className: "h-4 w-4 text-amber-400" }), e.jsx("span", { className: "text-sm font-bold text-white", children: "Court Legal Passages" }), e.jsx("span", { className: "text-[10px] font-semibold text-white/50 uppercase tracking-wide px-1.5 py-0.5 bg-white/10 rounded", children: a }), !i && e.jsxs("span", { className: "flex items-center gap-1 text-[9px] font-bold text-amber-300 bg-amber-400/20 border border-amber-400/30 px-1.5 py-0.5 rounded uppercase tracking-wide", children: [e.jsx(h, { className: "h-2.5 w-2.5" }), "Pro"] })] }), e.jsx("button", { onClick: s, className: "text-white/60 hover:text-white p-1 rounded hover:bg-white/20 cursor-pointer transition-colors", children: e.jsx(v, { className: "h-4 w-4" }) })] }), e.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [e.jsx("div", { className: "w-[112px] shrink-0 overflow-y-auto border-r border-gray-200", style: { background: "#f8f9fa" }, children: E.map(({ key: t, label: g, Icon: u }) => { const f = o.filter(j => j.category === t).length,
              c = n === t; return e.jsxs("button", { onClick: () => b(t), className: x("w-full text-left px-3 py-3 border-b border-gray-100 cursor-pointer transition-colors", c ? "bg-[#1a1a2e]" : "hover:bg-gray-100"), children: [e.jsx(u, { className: x("h-3.5 w-3.5 mb-1", c ? "text-amber-400" : "text-gray-400") }), e.jsx("div", { className: x("text-[11px] font-bold leading-tight", c ? "text-white" : "text-gray-800"), children: g }), e.jsxs("div", { className: x("text-[9px] font-medium mt-0.5", c ? "text-white/55" : "text-gray-400"), children: [f, " passages"] })] }, t) }) }), e.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-3", children: [p.length === 0 && e.jsxs("div", { className: "flex flex-col items-center justify-center h-40 gap-3 text-center text-gray-400", children: [e.jsx(m, { className: "h-8 w-8 opacity-30" }), e.jsx("p", { className: "text-xs font-semibold", children: "No passages available" })] }), p.map(t => e.jsx(A, { passage: t, isPro: i, onUpgrade: () => { s(), l("/subscription") }, onSelect: () => { d({ id: t.id, label: t.label, text: t.text }), s() } }, t.id))] })] })] })] }) : null }
export { re as CourtPassagesPanel };
