import { a as h, j as e } from "./typing-engine-DEiMlmIA.js";
import { F as M, l as de } from "./passageRuns-fSqQE15D.js";
import { S as G } from "./switch-BEuP6LNn.js";
import { c as B, b0 as ue, b1 as xe, a1 as I, b2 as pe, L as Z, b3 as he, aL as K, i as me, a4 as fe, C as L } from "./index-Bmez8QEm.js";
import { L as ge } from "./lightbulb-CeYfoZQA.js";
import { P as $ } from "./ShareResultCard-C4QrpYO4.js";
import { T as be } from "./target-Bgmh_5WC.js";
import { V as ye } from "./RatingPrompt-DxbzK8QX.js";
import { D as we } from "./RssbResultSections-CC3PAEC3.js";
import { H as je } from "./highlighter-Bg-CFiC6.js";
import { L as ve } from "./lock-Cf97PMMX.js";
import { S as Ne, a as ke } from "./ShareDialog-D_EWuWyh.js";
import { I as Se, J as Te, l as Ce, L as Ee, y as Ae } from "./liveApi-BEb6ZwgW.js";
import { S as Fe } from "./share-2-7gJoIgeA.js";
import { R as Pe } from "./rotate-ccw-B_74lKIp.js";
import { A as Me } from "./arrow-left-3RzU7e3L.js";
const $e = [
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ],
  Be = B("ban", $e);
const Re = [
    ["path", { d: "M12 2v20", key: "t6zp3m" }],
    ["path", { d: "m8 18 4 4 4-4", key: "bh5tu3" }],
    ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }]
  ],
  Oe = B("move-vertical", Re);
const Le = [
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71", key: "1jlk70" }],
    ["path", { d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264", key: "18rp1v" }]
  ],
  De = B("shield-off", Le);
const Ie = [
    ["path", { d: "M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1", key: "lt2kga" }]
  ],
  _e = B("space", Ie);

function X(s) { const n = s.trim().split(/\s+/).filter(Boolean).length; return n ? s.length / n : 0 }

function He(s) { return s.trim().split(/\s+/).filter(Boolean).length }

function We(s, n) { const a = s.replace(/\s+/g, " ").trim(); return !n || n <= 0 ? X(a) : X(a.split(" ").slice(0, n).join(" ")) }
const Y = new Map,
  J = new Map;

function jt(s, n) { const a = `${n}${s}`; let i = Y.get(a); return i === void 0 && (i = We(s, n), Y.set(a, i)), i }

function vt(s) { let n = J.get(s); return n === void 0 && (n = He(s), J.set(s, n)), n }

function V({ visibleToggles: s, settings: n, updateSetting: a, examLabel: i }) { const [o, t] = de(); return e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "px-4 py-2.5 bg-[#F2F5FD] text-[11px] leading-relaxed text-[#374151] border-b border-black/5", children: [e.jsx("span", { className: "font-semibold", children: "Note:" }), " Ye features aapko effectively practice karne mein help karte hain, lekin actual ", i, " exam mein shayad na ho."] }), e.jsxs("div", { className: "px-2 py-1", children: [s.map(({ key: r, label: l, help: u, icon: p }) => e.jsxs("div", { className: "flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50", children: [e.jsx(p, { className: "h-4 w-4 text-gray-500 shrink-0" }), e.jsxs("div", { className: "flex-1 min-w-0", children: [e.jsx("div", { className: "text-[13px] font-semibold leading-tight", children: l }), e.jsx("div", { className: "text-[11px] text-gray-400 leading-tight", children: u })] }), e.jsx(G, { checked: n[r], onCheckedChange: d => a(r, d), className: "cursor-pointer" })] }, r)), e.jsxs("div", { className: "flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50", children: [e.jsx(ye, { className: "h-4 w-4 text-gray-500 shrink-0" }), e.jsxs("div", { className: "flex-1 min-w-0", children: [e.jsx("div", { className: "text-[13px] font-semibold leading-tight", children: "Exam Hall Sound" }), e.jsx("div", { className: "text-[11px] text-gray-400 leading-tight", children: "The sound of a real exam hall while you type" })] }), e.jsx(G, { checked: o, onCheckedChange: t, className: "cursor-pointer" })] }), e.jsx(Q, { title: "Backspace Options", icon: we, options: Ue, value: n.backspaceMode, onChange: r => a("backspaceMode", r) }), e.jsx(Q, { title: "Highlight Options", icon: je, options: ze, value: n.highlightMode, onChange: r => a("highlightMode", r) })] }), e.jsx("div", { className: "m-3 rounded-lg bg-[#FFF8E1] border border-[#FFE0A3] px-3 py-2.5", children: e.jsxs("div", { className: "flex items-start gap-2", children: [e.jsx(pe, { className: "h-3.5 w-3.5 text-[#E65100] shrink-0 mt-0.5" }), e.jsxs("p", { className: "text-[11px] leading-relaxed text-[#7A4F01]", children: ["Actual ", i, " exam ka interface locked hoga: sirf passage, typing box aur timer dikhega. Apne final 2–3 din settings ", e.jsx("strong", { children: "off" }), " karke practice karein."] })] }) })] }) }
const Nt = ["hintMode"],
  Ue = [{ value: "unrestricted", label: "Full Backspace" }, { value: "current-word", label: "One Word Backspace" }, { value: "current-and-previous", label: "Current + Previous Word" }, { value: "none", label: "Deactivate Backspace" }],
  ze = [{ value: "word", label: "Word Highlight" }, { value: "word-error", label: "Word + Error Highlight" }, { value: "none", label: "No Highlight" }];

function Q({ title: s, icon: n, options: a, value: i, onChange: o }) { return e.jsxs("div", { className: "px-2 py-2.5", children: [e.jsxs("div", { className: "mb-1.5 flex items-center gap-3", children: [e.jsx(n, { className: "h-4 w-4 shrink-0 text-gray-500" }), e.jsx("div", { className: "text-[13px] font-semibold leading-tight", children: s })] }), e.jsx("div", { className: "flex flex-col gap-1.5 pl-7", children: a.map(t => e.jsxs("label", { className: "flex cursor-pointer items-center gap-2", children: [e.jsx("input", { type: "radio", checked: i === t.value, onChange: () => o(t.value), className: "accent-[#1565c0] cursor-pointer" }), e.jsx("span", { className: "text-[12px] text-gray-700", children: t.label })] }, t.value)) })] }) }
const q = [{ key: "nightMode", label: "Night Mode", help: "Easy on eyes during long practice", icon: ue }, { key: "hintMode", label: "Hint Mode", help: "Hover a character to see its key", icon: ge }, { key: "printToScreen", label: "Print to Screen", help: "Hides the passage, as in Print Mode, without printing — type from your sheet", icon: $ }, { key: "extraSpaces", label: "Extra Spaces", help: "Space moves the cursor forward, as in any text box; extra spaces are counted on the result. Off: an extra Space does nothing.", icon: _e }, { key: "hideTypingArea", label: "Hide Typing Area", help: "Advanced memory-typing practice", icon: xe }, { key: "autoScroll", label: "Auto-Scroll", help: "Passage scrolls as you type", icon: Oe }, { key: "removeAltWords", label: "Remove Alt-code words", help: "As in RSSB, where the Alt key is not allowed: words with a letter typed by an Alt code (ऊ, ँ, प्र, क्र, त्त, ट्ट, brackets) are left out", icon: Be }, { key: "bsfPenaltyEnabled", label: "BSF Penalty Rule", help: "On: matches the real exam — 5% forgiven, then 10 words off per extra mistake. Turn off while practicing.", icon: De }, { key: "bsfStrictAccuracy", label: "Strict 95% Accuracy", help: "Stricter practice: Backspace off, and Not Qualified below 95% accuracy. Not BSF's own rule — off matches the real exam.", icon: be }],
  kt = ["hintMode"];

function St({ settings: s, updateSetting: n, examLabel: a = "UPSSSC JA", omitKeys: i, bsfExam: o = !1, printToScreenExam: t = !1, extraSpacesExam: r = !1, altCodeWordsOption: l = !1, placement: u = "top-up", variant: p = "fab", controlledOpen: d, onControlledClose: m }) { const y = (i ? q.filter(x => !i.includes(x.key)) : q).filter(x => o || x.key !== "bsfPenaltyEnabled").filter(x => o || x.key !== "bsfStrictAccuracy").filter(x => t || x.key !== "printToScreen").filter(x => r || x.key !== "extraSpaces").filter(x => l || x.key !== "removeAltWords"),
    [w, c] = h.useState(!1),
    j = h.useRef(null); if (h.useEffect(() => { if (!w) return; const x = N => { j.current && !j.current.contains(N.target) && c(!1) },
        f = N => { N.key === "Escape" && c(!1) }; return document.addEventListener("mousedown", x), document.addEventListener("keydown", f), () => { document.removeEventListener("mousedown", x), document.removeEventListener("keydown", f) } }, [w]), d !== void 0) return d ? e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "fixed inset-0 z-[80] bg-black/50", onClick: m }), e.jsxs("div", { className: "fixed right-0 top-0 h-full z-[90] flex flex-col shadow-2xl", style: { width: "min(360px, 100vw)", background: "#fff" }, children: [e.jsxs("div", { className: "shrink-0 flex items-center justify-between px-4 h-10", style: { background: "#1a1a2e" }, children: [e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx(M, { className: "h-4 w-4 text-white/70" }), e.jsx("span", { className: "text-sm font-bold text-white", children: "Practice Settings" }), e.jsx("span", { className: "text-[10px] font-semibold text-white/50 uppercase tracking-wide px-1.5 py-0.5 bg-white/10 rounded", children: a })] }), e.jsx("button", { onClick: m, className: "text-white/60 hover:text-white p-1 rounded hover:bg-white/20 cursor-pointer transition-colors", children: e.jsx(I, { className: "h-4 w-4" }) })] }), e.jsx("div", { className: "flex-1 overflow-y-auto text-[#111]", children: e.jsx(V, { visibleToggles: y, settings: s, updateSetting: n, examLabel: a }) })] })] }) : null; const S = u === "bottom-down" ? "absolute top-full right-0 mt-2" : "absolute bottom-full right-0 mb-2"; return e.jsxs("div", { ref: j, className: "relative inline-flex", children: [w && e.jsxs("div", { className: `${S} w-[300px] max-h-[70vh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-black/10 text-[#111] z-50`, children: [e.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-black/10", children: [e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx(M, { className: "h-4 w-4 text-[#1565c0]" }), e.jsx("span", { className: "text-sm font-bold", children: "Exam Settings: Practice Tools" })] }), e.jsx("button", { onClick: () => c(!1), className: "text-gray-400 hover:text-[#111] cursor-pointer", children: e.jsx(I, { className: "h-4 w-4" }) })] }), e.jsx(V, { visibleToggles: y, settings: s, updateSetting: n, examLabel: a })] }), p === "chip" ? e.jsxs("button", { onClick: () => c(x => !x), title: "Practice settings", className: `h-6 px-2 inline-flex items-center gap-1 text-xs rounded border border-white/20 text-white cursor-pointer transition-colors ${w?"bg-white/20":"bg-white/10 hover:bg-white/20"}`, children: [e.jsx(M, { className: "h-3.5 w-3.5" }), e.jsx("span", { className: "hidden sm:inline", children: "Settings" })] }) : e.jsx("button", { onClick: () => c(x => !x), title: "Practice settings", className: `h-9 w-9 rounded-full bg-[#1565c0] text-white shadow-lg flex items-center justify-center cursor-pointer transition-opacity ${w?"opacity-100":"opacity-40 hover:opacity-100"}`, children: e.jsx(M, { className: "h-5 w-5" }) })] }) }
const v = 1240,
  k = 1754,
  g = 96,
  _ = 200,
  F = 90,
  ee = _ + 24,
  Ge = k - F - 24,
  Ke = 25,
  Xe = 19,
  te = 1.62;

function ne() { if (typeof document > "u") return "sans-serif"; const s = getComputedStyle(document.documentElement).getPropertyValue("--font-devanagari").trim(); return s ? s + ', "Noto Sans Devanagari", sans-serif' : '"Noto Sans Devanagari", sans-serif' }

function se(s) { return s === "hindi" ? ne() : 'system-ui, -apple-system, "Segoe UI", sans-serif' }

function ae(s, n, a) { const i = n.split(/\s+/).filter(Boolean),
    o = []; let t = "",
    r = 0; for (const l of i) { const u = t ? t + " " + l : l;
    s.measureText(u).width > a && t ? (r += t.length + 1, o.push({ line: t, countAtEnd: r }), t = l) : t = u } return t && (r += t.length, o.push({ line: t, countAtEnd: r })), o }

function Ye(s, n, a, i) { s.font = `400 ${a}px ${i}`; const o = v - g * 2 - 90,
    t = ae(s, n, o),
    r = a * te,
    l = Ge - ee; return t.length * r <= l }

function re(s, n, a) { for (let i = Ke; i >= Xe; i -= 1)
    if (Ye(s, n, i, a)) return i; return null }

function Je(s, n, a, i) { const o = document.createElement("canvas");
  o.width = v, o.height = k; const t = o.getContext("2d"); if (!t) throw new Error("no 2d context"); const r = se(n.language),
    l = re(t, s.text, r); if (l == null) return null;
  t.fillStyle = "#FFFFFF", t.fillRect(0, 0, v, k), t.save(), t.translate(v / 2, k * .5), t.rotate(-24 * Math.PI / 180), t.fillStyle = "rgba(26, 86, 219, 0.035)", t.font = `800 170px ${r}`; const u = "TypingKarle";
  t.fillText(u, -t.measureText(u).width / 2, 0), t.restore(), t.fillStyle = "#1a56db", t.fillRect(0, 0, v, 14), t.fillStyle = "#1a56db", t.font = `800 36px ${r}`, t.fillText("TypingKarle", g, 76), t.fillStyle = "#9CA3AF", t.font = `500 24px ${r}`, t.fillText("typingwale.com", v - g - t.measureText("typingwale.com").width, 76), n.candidate && (t.fillStyle = "#6B7280", t.font = `500 22px ${r}`, t.fillText(n.candidate, g, 106)), t.fillStyle = "#111827", t.font = `800 46px ${r}`, t.fillText(s.exerciseNumber != null ? `Exercise ${s.exerciseNumber}` : "Practice Passage", g, 158), t.fillStyle = "#6B7280", t.font = `500 24px ${r}`; const p = [n.examName, s.label, `${s.wordCount} words`].filter(Boolean);
  s.difficulty && p.push(s.difficulty), t.fillText(p.join("  ·  "), g, 190), t.strokeStyle = "#E5E7EB", t.lineWidth = 2, t.beginPath(), t.moveTo(g, _), t.lineTo(v - g, _), t.stroke(); const d = v - g * 2 - 90;
  t.font = `400 ${l}px ${r}`; const m = ae(t, s.text, d),
    b = l * te; let y = ee + l;
  t.fillStyle = "#111111", m.forEach((c, j) => { t.font = `400 ${l}px ${r}`, t.fillText(c.line, g, y), (j % 2 === 1 || j === m.length - 1) && (t.fillStyle = "#9CA3AF", t.font = `500 ${Math.max(16,l-6)}px ${r}`, t.fillText(String(c.countAtEnd), v - g - t.measureText(String(c.countAtEnd)).width, y), t.fillStyle = "#111111"), y += b }), t.strokeStyle = "#E5E7EB", t.lineWidth = 2, t.beginPath(), t.moveTo(g, k - F), t.lineTo(v - g, k - F), t.stroke(), t.fillStyle = "#9CA3AF", t.font = `500 22px ${r}`, t.fillText("TypingKarle — Practice free at typingwale.com", g, k - F + 40); const w = `Page ${a+1} of ${i}`; return t.fillText(w, v - g - t.measureText(w).width, k - F + 40), o }

function Ve(s) { const n = atob(s.slice(s.indexOf(",") + 1)),
    a = new Uint8Array(n.length); for (let i = 0; i < n.length; i++) a[i] = n.charCodeAt(i); return a }

function Qe(s) { if (s.length === 0) throw new Error("multiJpegToPdf: no pages"); const n = new TextEncoder,
    a = [],
    i = []; let o = 0; const t = c => { a.push(c), o += c.length },
    r = c => t(n.encode(c)),
    l = c => { i[c] = o },
    u = 72 / 150,
    p = 2 + s.length * 3,
    d = s.map((c, j) => 3 + j * 3);
  r(`%PDF-1.4
`), l(1), r(`1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
`), l(2), r(`2 0 obj
<< /Type /Pages /Kids [` + d.map(c => `${c} 0 R`).join(" ") + "] /Count " + s.length + ` >>
endobj
`), s.forEach((c, j) => { const S = 3 + j * 3,
      x = S + 1,
      f = S + 2,
      N = (c.pxW * u).toFixed(2),
      A = (c.pxH * u).toFixed(2),
      T = "q " + N + " 0 0 " + A + ` 0 0 cm /Im0 Do Q
`;
    l(S), r(`${S} 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${N} ${A}] /Resources << /XObject << /Im0 ${x} 0 R >> >> /Contents ${f} 0 R >>
endobj
`), l(x), r(`${x} 0 obj
<< /Type /XObject /Subtype /Image /Width ${c.pxW} /Height ${c.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${c.jpeg.length} >>
stream
`), t(c.jpeg), r(`
endstream
endobj
`), l(f), r(`${f} 0 obj
<< /Length ${T.length} >>
stream
${T}endstream
endobj
`) }); const m = o; let b = `xref
0 ${p+1}
0000000000 65535 f 
`; for (let c = 1; c <= p; c++) b += String(i[c]).padStart(10, "0") + ` 00000 n 
`;
  r(b), r(`trailer
<< /Size ${p+1} /Root 1 0 R >>
startxref
${m}
%%EOF
`); const y = new Uint8Array(o); let w = 0; for (const c of a) y.set(c, w), w += c.length; return y } async function qe(s) { if (!(typeof document > "u" || !document.fonts)) try { s === "hindi" && await Promise.all(["400 25px ", "500 24px ", "800 46px "].map(n => document.fonts.load(n + ne(), "क्ष अ"))), await document.fonts.ready } catch {} } async function Ze(s, n, a) { await qe(n.language); const i = document.createElement("canvas");
  i.width = v, i.height = k; const o = i.getContext("2d"); if (!o) throw new Error("no 2d context"); const t = se(n.language),
    r = [],
    l = []; for (const d of s)(re(o, d.text, t) == null ? l : r).push(d); const u = []; for (let d = 0; d < r.length; d++) { const m = Je(r[d], n, d, r.length);
    u.push({ jpeg: Ve(m.toDataURL("image/jpeg", .72)), pxW: m.width, pxH: m.height }), a?.(d + 1, r.length), await new Promise(b => setTimeout(b, 0)) } if (u.length === 0) return { blob: new Blob([], { type: "application/pdf" }), pageCount: 0, skipped: l }; const p = Qe(u); return { blob: new Blob([p], { type: "application/pdf" }), pageCount: u.length, skipped: l } } async function et(s, n, a, i) { const o = await Ze(s, n, i); if (o.pageCount === 0) return o; const t = URL.createObjectURL(o.blob),
    r = document.createElement("a"); return r.href = t, r.download = a, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(t), 1e4), o }
const ie = 3,
  tt = [10, 20, 50],
  D = 50;

function nt({ isPro: s, count: n, onChange: a, max: i, onUpgrade: o }) { const t = Math.min(D, i ?? D),
    [r, l] = h.useState(!1),
    [u, p] = h.useState(String(n)); return s ? e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [tt.filter(d => d <= t).map(d => e.jsx("button", { type: "button", onClick: () => { a(d), l(!1) }, className: K("px-3 py-1.5 rounded-lg text-[13px] font-semibold border transition-colors cursor-pointer", !r && n === d ? "bg-[#1a56db] text-white border-[#1a56db]" : "bg-white text-[#374151] border-[rgba(0,0,0,0.12)] hover:border-[#1a56db]"), children: d }, d)), e.jsx("button", { type: "button", onClick: () => { l(!0), p(String(n)) }, className: K("px-3 py-1.5 rounded-lg text-[13px] font-semibold border transition-colors cursor-pointer", r ? "bg-[#1a56db] text-white border-[#1a56db]" : "bg-white text-[#374151] border-[rgba(0,0,0,0.12)] hover:border-[#1a56db]"), children: "Custom" }), r && e.jsxs("div", { className: "flex items-center gap-1.5", children: [e.jsx("input", { id: "print-batch-custom-count", type: "number", min: 1, max: t, value: u, onChange: d => { const m = d.target.value; if (m === "") { p(""); return } const b = Math.min(t, Math.max(1, Number(m) || 1));
          p(String(b)), a(b) }, className: "w-16 text-[13px] border border-[rgba(0,0,0,0.12)] rounded-lg px-2 py-1.5 text-center" }), e.jsxs("span", { className: "text-[11px] text-[#9CA3AF]", children: ["max ", t] })] })] }) : e.jsxs("div", { className: "flex items-center gap-2 text-[13px] text-[#374151] bg-[#FAFBFF] border border-[rgba(0,0,0,0.08)] rounded-lg px-3 py-2", children: [e.jsx(ve, { className: "h-3.5 w-3.5 text-[#9CA3AF] shrink-0" }), e.jsxs("span", { children: [ie, " exercises (free) —", " ", e.jsx("button", { type: "button", onClick: o, className: "text-[#1a56db] font-semibold hover:underline cursor-pointer bg-transparent border-0 p-0", children: "upgrade to Pro" }), " ", "to print up to ", D, " at once"] })] }) }

function Tt({ open: s, onClose: n, isPro: a, examName: i, language: o, candidate: t, totalAvailable: r, available: l, firstExerciseNumber: u, buildEntries: p, singlePassage: d, singlePassageNote: m, filename: b, onEnterPrintMode: y, onUpgrade: w }) { const c = r ?? l,
    [j, S] = h.useState(10),
    [x, f] = h.useState("idle"),
    [N, A] = h.useState([0, 0]),
    [T, H] = h.useState(0),
    [W, U] = h.useState(String(u ?? 1)),
    P = Math.min(Math.max(1, Number(W) || 1), Math.max(1, c)),
    R = d ? 1 : Math.max(1, c - P + 1); if (!s) return null; const C = d ? 1 : Math.min(a ? j : ie, R),
    oe = async () => { f("building"), A([0, C]); try { const O = await p(C, P),
          E = await et(O, { examName: i, language: o, candidate: t }, b, (le, ce) => A([le, ce])); if (E.pageCount === 0) { H(E.skipped.length), f("error"); return } if (E.skipped.length > 0) { H(E.skipped.length), f("skipped"); return } f("idle"), y() } catch { f("error") } }, z = () => { f("idle"), n() }; return e.jsx("div", { className: "fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4", role: "dialog", "aria-modal": "true", "aria-label": "Print Mode", children: e.jsxs("div", { className: "relative w-full max-w-md rounded-2xl bg-white shadow-2xl text-left overflow-hidden", children: [e.jsxs("div", { className: "relative bg-[#1a56db] px-6 pt-5 pb-4", children: [e.jsx("button", { type: "button", onClick: z, "aria-label": "Close", className: "absolute right-3 top-3 text-white/70 hover:text-white cursor-pointer bg-transparent border-0", children: e.jsx(I, { className: "h-4 w-4" }) }), e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx($, { className: "h-5 w-5 text-white" }), e.jsx("h2", { className: "text-[17px] font-extrabold text-white", children: "Print Mode" })] })] }), e.jsxs("div", { className: "p-6 pt-4 space-y-4", children: [e.jsxs("p", { className: "text-[13px] leading-relaxed text-[#6B7280]", children: ["The real ", i, " exam is paper-based: you type from a printed sheet, not from the screen. Print your sheets first — the passage is then hidden on screen so you type from paper, like the real exam."] }), d ? e.jsx("p", { className: "text-[12px] text-[#374151] bg-[#FAFBFF] border border-[rgba(0,0,0,0.08)] rounded-lg px-3 py-2", children: m ?? "You are on a Daily / Current Affairs passage, so only this one passage will be printed." }) : e.jsxs("div", { className: "space-y-3", children: [a && c > 1 && e.jsxs("div", { children: [e.jsx("label", { htmlFor: "print-batch-start", className: "block text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5", children: "Start from exercise" }), e.jsxs("div", { className: "flex items-center gap-1.5", children: [e.jsx("input", { id: "print-batch-start", type: "number", min: 1, max: c, value: W, onChange: O => { const E = O.target.value; if (E === "") { U(""); return } U(String(Math.min(Math.max(1, Number(E) || 1), c))) }, className: "w-20 text-[13px] border border-[rgba(0,0,0,0.12)] rounded-lg px-2 py-1.5 text-center" }), e.jsxs("span", { className: "text-[12px] text-[#9CA3AF]", children: ["of ", c] })] })] }), e.jsxs("div", { children: [e.jsx("label", { className: "block text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5", children: "How many exercises" }), e.jsx(nt, { isPro: a, count: C, onChange: S, max: R, onUpgrade: w }), e.jsxs("p", { className: "mt-2 text-[12px] text-[#6B7280]", children: ["Prints Exercise ", P, C > 1 ? ` to ${P+C-1}` : "", ", one per page."] })] })] }), x === "skipped" && e.jsxs("div", { className: "rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-[12px] text-[#92400E] space-y-2", children: [e.jsxs("p", { children: ["Saved, but ", T, " passage", T > 1 ? "s were" : " was", " too long to fit one page each and", T > 1 ? " were" : " was", " left out — rather than shrunk until it is unreadable. Check the sheets before you start."] }), e.jsx("button", { type: "button", onClick: () => { f("idle"), y() }, className: "font-bold underline cursor-pointer bg-transparent border-0 p-0", children: "Start Print Mode anyway" })] }), x === "error" && e.jsx("p", { className: "text-[12px] text-red-600", children: T > 0 ? "None of these passages fit on one page, so no file was made." : "Something went wrong building the PDF — try again, or a smaller batch." }), e.jsx("button", { type: "button", onClick: oe, disabled: x === "building", className: "w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1a56db] px-4 py-2.5 text-[13px] font-bold text-white disabled:opacity-60 cursor-pointer border-0", children: x === "building" ? e.jsxs(e.Fragment, { children: [e.jsx(Z, { className: "h-4 w-4 animate-spin" }), " Building PDF… ", N[0], "/", N[1]] }) : e.jsxs(e.Fragment, { children: [e.jsx(he, { className: "h-4 w-4" }), " Download ", C, " ", C === 1 ? "sheet" : "sheets", " (PDF) & start Print Mode"] }) }), e.jsxs("div", { className: "flex items-center justify-between gap-3", children: [e.jsx("button", { type: "button", onClick: () => { f("idle"), y() }, disabled: x === "building", className: "text-[12px] font-semibold text-[#1a56db] hover:underline cursor-pointer bg-transparent border-0 p-0 disabled:opacity-50", children: "Already printed. Start Print Mode" }), e.jsx("button", { type: "button", onClick: z, className: "text-[12px] text-[#6B7280] hover:text-[#111] cursor-pointer bg-transparent border-0 p-0", children: "Cancel" })] })] })] }) }) }

function Ct({ onPrint: s, onShow: n, printed: a = !1, night: i = !1, className: o, style: t }) { return e.jsxs("div", { "data-testid": "paper-gate", className: o ?? "flex flex-col items-center justify-center gap-2 py-6 text-center", style: { background: i ? "#1e1e2e" : "#ffffff", ...t }, children: [e.jsx($, { className: "h-7 w-7", style: { color: i ? "#6b7280" : "#9ca3af" }, "aria-hidden": !0 }), e.jsx("p", { className: "text-[15px] font-bold", style: { color: i ? "#cdd3e0" : "#111827" }, children: "Type from the printed passage" }), e.jsx("p", { className: "text-[13px] max-w-sm px-3", style: { color: i ? "#8a8e98" : "#6b7280" }, children: "In this exam the passage is given on paper. Print it, then type it here." }), e.jsxs("button", { type: "button", "data-testid": "paper-gate-print", onClick: r => { r.currentTarget.blur(), s() }, className: "mt-1 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1565c0] px-4 py-2 text-[14px] font-bold text-white hover:bg-[#0d47a1]", children: [e.jsx($, { className: "h-4 w-4", "aria-hidden": !0 }), a ? "Print again" : "Print passage"] }), e.jsx("button", { type: "button", "data-testid": "paper-gate-show", onClick: r => { r.currentTarget.blur(), n() }, className: "cursor-pointer bg-transparent border-0 p-0 text-[13px] font-semibold underline", style: { color: i ? "#93c5fd" : "#1565c0" }, children: "No printer? Show it on screen" })] }) }
const st = { nightMode: !1, hintMode: !1, hideTypingArea: !1, printToScreen: !1, extraSpaces: !0, backspaceMode: "unrestricted", highlightMode: "word", autoScroll: !0, showLiveStats: !0, bsfPenaltyEnabled: !0, bsfStrictAccuracy: !1, wordLimit: 0, removeAltWords: !1 },
  at = "tw-exam-settings::";

function Et(s) { const n = s?.examKey ?? "default",
    a = s?.ruleDefaults,
    i = !!s?.fixed,
    o = h.useMemo(() => ({ ...st, ...a }), [a]),
    [t, r] = h.useState(o),
    l = h.useMemo(() => JSON.stringify(a ?? {}), [a]),
    u = h.useRef(o);
  u.current = o, h.useEffect(() => { try { localStorage.removeItem(at + n) } catch {} r(u.current) }, [n, l, i]); const p = h.useCallback((d, m) => { i || r(b => ({ ...b, [d]: m })) }, [i]); return [t, p] }

function At(s) { const n = s ?? {}; if (n.livePaper) { const a = n.livePaper; return { kind: "live", passageId: `live:${a.attemptId}`, title: a.title, layoutId: a.layoutId, passageText: a.passageText, durationSec: null, live: { attemptId: a.attemptId, sessionId: a.sessionId, examSlug: a.examSlug, language: a.language, windowEnd: a.windowEnd } } } if (n.instituteAssignment) { const a = n.instituteAssignment; return { kind: "assignment", passageId: `assignment:${a.id}`, title: a.title, layoutId: a.layoutId, passageText: a.passageText, durationSec: a.durationSec, locked: a.typingSettings ?? null } } return null }

function Ft(s, n, a) { const [i, o] = h.useState({ state: "idle" }), t = h.useRef(!1), r = h.useRef(a);
  r.current = a; const l = h.useCallback(async () => { if (!s?.live) return; const u = r.current(); if (u) { o({ state: "sending" }); try { o({ state: "sent", result: await Se(s.live.attemptId, u) }) } catch (p) { o({ state: "failed", error: p instanceof Error ? p.message : "Could not submit." }) } } }, [s]); return h.useEffect(() => {!n || !s?.live || t.current || (t.current = !0, l()) }, [n, s, l]), { status: i, retry: l } }

function Pt({ paper: s, status: n, retry: a, top: i }) { const [o, t] = h.useState(!1), { user: r } = me(); if (s?.kind !== "live" || !s.live) return null; const l = s.live,
    u = new Date(new Date(s.live.windowEnd).getTime() + Te * 6e4).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }),
    p = new Date(s.live.windowEnd).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }); return e.jsxs("div", { className: `fixed top-2 left-1/2 -translate-x-1/2 ${i?"z-[95]":"z-[60]"} flex items-center gap-2 rounded-full border bg-background/95 px-4 py-1.5 text-xs font-semibold shadow-md`, children: [n.state === "idle" && e.jsxs(e.Fragment, { children: [e.jsx(fe, { className: "h-3.5 w-3.5 text-red-500" }), " Live test · ", s.title] }), n.state === "sending" && e.jsxs(e.Fragment, { children: [e.jsx(Z, { className: "h-3.5 w-3.5 animate-spin" }), " Submitting to the live leaderboard…"] }), n.state === "sent" && (n.result.excluded ? e.jsxs(e.Fragment, { children: [e.jsx(L, { className: "h-3.5 w-3.5 text-emerald-600" }), " Submitted. This result is checked before it appears on the board."] }) : n.result.rank ? e.jsxs(e.Fragment, { children: [e.jsx(L, { className: "h-3.5 w-3.5 text-emerald-600" }), " You are ", e.jsxs("span", { className: "text-[#FF5722]", children: ["#", n.result.rank] }), " of ", n.result.total, " so far · the board updates live until ", p, e.jsxs("button", { onClick: () => t(!0), className: "ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#25D366] px-2.5 py-0.5 font-extrabold text-white", children: [e.jsx(Fe, { className: "h-3 w-3" }), " Share"] })] }) : e.jsxs(e.Fragment, { children: [e.jsx(L, { className: "h-3.5 w-3.5 text-emerald-600" }), " Submitted. Rank and leaderboard at ", u, "."] })), o && n.state === "sent" && e.jsx(Ne, { result: { examSlug: l.examSlug, examName: Ae(l.examSlug), rank: n.result.rank ?? null, total: n.result.total ?? 0, figure: ke(n.result.marks, n.result.netWPM), name: r?.name ?? null, papers: [{ language: l.language, marks: n.result.marks ?? null, netWpm: n.result.netWPM, accuracy: n.result.accuracy ?? null, qualified: n.result.qualified }], paperMax: n.result.marks != null ? Ce(l.examSlug) ?? Ee : null, dateLabel: new Date(l.windowEnd).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }) }, onClose: () => t(!1) }), n.state === "failed" && e.jsxs(e.Fragment, { children: [e.jsxs("span", { className: "text-destructive", children: ["Not submitted: ", n.error] }), e.jsxs("button", { onClick: a, className: "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 hover:bg-muted cursor-pointer", children: [e.jsx(Pe, { className: "h-3 w-3" }), " Retry"] })] })] }) }

function Mt({ examLabel: s, onBack: n, tone: a = "light", children: i }) { const o = a === "dark"; return e.jsxs("div", { className: `shrink-0 flex h-10 items-center gap-3 border-b px-3 text-[12.5px] print:hidden ${o?"border-white/10 bg-[#1a1a2e] text-white":"border-[#c8d1dc] bg-[#e8eef3] text-[#333]"}`, "data-testid": "live-exam-bar", children: [e.jsx("button", { onClick: n, className: `cursor-pointer rounded p-1 ${o?"hover:bg-white/20":"hover:bg-black/10"}`, title: "Back", children: e.jsx(Me, { className: "h-4 w-4" }) }), e.jsx("span", { className: "truncate font-bold", children: s }), i] }) }
export { St as E, Pt as L, Ct as P, Nt as Q, kt as T, jt as a, Ft as b, vt as c, Mt as d, He as e, Tt as f, At as r, Et as u, X as w };
