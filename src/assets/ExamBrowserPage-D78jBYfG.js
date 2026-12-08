import { u as Q, a as x, j as a } from "./typing-engine-DEiMlmIA.js";
import { ay as V, u as Z, c8 as ee, c9 as te, ca as re, cb as R, cc as F, cd as ae, al as se, ce as ne, n as oe, cf as ie, cg as le, ch as ce } from "./index-Bmez8QEm.js";
import { S as de } from "./search-AH_8ZA7P.js";
import { P as ue } from "./play-r9DFfvEe.js";
const fe = { sci: ["supreme court"], supreme: ["supreme court"], hc: ["high court"], ahc: ["allahabad high court", "allahabad hc"], mphc: ["mp high court", "madhya pradesh high court", "mphc"], rhc: ["rajasthan high court", "hcraj"], hcraj: ["rajasthan high court"], dhc: ["delhi high court"], bhc: ["bombay high court"], phc: ["patna high court"], rssb: ["rsmssb"], rsmssb: ["rssb"], ldc: ["lower division clerk"], jsa: ["junior secretariat"], ja: ["junior assistant", "jr asst"], jr: ["junior"], junior: ["jr"], asst: ["assistant"], assistant: ["asst"], jja: ["junior judicial assistant"], jca: ["junior court assistant"], deo: ["data entry operator", "deo"], dest: ["data entry speed test", "dest"], steno: ["stenographer"], pa: ["personal assistant"], spa: ["senior personal assistant"], ro: ["review officer"], aro: ["assistant review officer"], co: ["computer operator"], chsl: ["ssc chsl"], cgl: ["ssc cgl"], ntpc: ["rrb ntpc"], rail: ["rrb"], railway: ["rrb"], cpct: ["mp cpct"], ctsp: ["cg ctsp"], setc: ["hartron setc"], bssc: ["bihar ssc"], kvs: ["kendriya vidyalaya"], nvs: ["navodaya"], mp: ["madhya pradesh"], up: ["uttar pradesh"], cg: ["chhattisgarh"] },
  me = /[\/\\().,\-–—:;·|&+'"]+/g;

function E(e) { return e ? e.toLowerCase().replace(me, " ").split(/\s+/).filter(Boolean) : [] }

function ge(e) { return E(e).filter(t => !/^\d{4}$/.test(t)) }

function pe(e) { const t = E(e.name); return { name: t.join(" "), nameWords: t, initials: t.map(r => r[0]).join(""), aliasWords: (e.aliases ?? []).flatMap(E), longWords: [...E(e.post), ...E(e.fullName)] } }
const D = (e, t) => e.some(r => r.startsWith(t));

function B(e, t) { return t.nameWords.includes(e) ? 60 : D(t.nameWords, e) ? 50 : D(t.aliasWords, e) ? 40 : e.length >= 2 && t.initials.startsWith(e) ? 35 : e.length >= 4 && D(t.longWords, e) ? 15 : 0 }

function he(e, t) { let r = B(e, t); for (const c of fe[e] ?? []) { const u = E(c).map(i => B(i, t));
    u.every(i => i > 0) && (r = Math.max(r, Math.min(40, Math.min(...u)))) } return r }

function be(e, t, r) { const c = ge(e); if (c.length === 0) return t; const o = c.join(" "),
    u = []; return t.forEach((i, f) => { const l = pe(r(i)); let n = 0; for (const m of c) { const h = he(m, l); if (h === 0) return;
      n += h } l.name === o ? n += 100 : l.name.startsWith(o) && (n += 30), u.push({ e: i, s: n, i: f }) }), u.sort((i, f) => f.s - i.s || i.i - f.i), u.map(i => i.e) }
const xe = ["hindi", "english", "marathi"],
  Se = /\s+(?:English|Hindi|Marathi)(?:\s*\([^)]*\))?(\s+\d{4})?$/i,
  Ce = { "Allahabad HC": "Allahabad High Court", "MP High Court": "MP High Court Jabalpur", "Rajasthan HC": "Rajasthan High Court", "Jharkhand HC": "Jharkhand High Court", "CG High Court": "Chhattisgarh High Court", "CRPF HC Min.": "CRPF Head Constable (Min.)", "Delhi Police HC Min.": "Delhi Police HC Ministerial", "UPSSSC Jr. Asst": "UPSSSC Junior Assistant", "UPPSC RO/ARO": "UPPSC RO / ARO", "HSSC Clerk": "HSSC Clerk (Group-C)", "Bihar SSC": "Bihar SSC (BSSC) LDC/Steno" };

function _e(e) { const r = V(e).replace(Se, (c, o) => o ?? "").trim(); return Ce[r] ?? r }

function W(e) { return e.fonts.filter(t => t !== "choice") }

function q(e, t) { return W(e).every(r => r === "qwerty") ? "english" : t }

function ye(e) { const t = new Map; for (const r of e) { const c = _e(r.name),
      o = t.get(c);
    o ? o.entries.push(r) : t.set(c, { title: c, entries: [r] }) } return [...t.entries()].map(([r, { title: c, entries: o }]) => { const u = []; for (const i of xe) { const f = o.filter(n => q(n, n._lang) === i); if (f.length === 0) continue; const l = []; for (const n of f)
        for (const m of W(n)) l.some(h => h.font === m) || l.push({ entry: n, font: m });
      u.push({ lang: i, entries: f, options: l }) } return { key: r, title: c, entries: o, languages: u } }) }

function ve(e, t) { for (const r of t ?? [])
    if (r && e.languages.some(c => c.lang === r)) return r; return e.languages[0].lang }
const I = "tw_exam_family_lang";

function ke(e) { try { const r = JSON.parse(localStorage.getItem(I) ?? "{}")[e]; return r === "hindi" || r === "english" || r === "marathi" ? r : null } catch { return null } }

function je(e, t) { try { const r = JSON.parse(localStorage.getItem(I) ?? "{}");
    r[e] = t, localStorage.setItem(I, JSON.stringify(r)) } catch {} }
const Ee = "exam-docs",
  Ne = "https://api.typingwale.com",
  Pe = { "BSF Head Constable (Min.)": [{ label: "Official Notification (PDF)", file: "BSF_HCM_Official_Notification_2024.pdf" }], "BSF / CISF / ITBP HC Hindi": [{ label: "Official Notification (PDF)", file: "BSF_HCM_Official_Notification_2024.pdf" }], "CG CTSP 5000": [{ label: "CG Gazette Rules (PDF)", file: "CG_CTSP_Official_Circular.pdf" }], "CG CTSP 8000": [{ label: "CG Gazette Rules (PDF)", file: "CG_CTSP_Official_Circular.pdf" }], "CG CTSP 10000": [{ label: "CG Gazette Rules (PDF)", file: "CG_CTSP_Official_Circular.pdf" }], "CG CTSP 5000 Hindi": [{ label: "CG Gazette Rules (PDF)", file: "CG_CTSP_Official_Circular.pdf" }], "CG CTSP 8000 Hindi": [{ label: "CG Gazette Rules (PDF)", file: "CG_CTSP_Official_Circular.pdf" }], "CG CTSP 10000 Hindi": [{ label: "CG Gazette Rules (PDF)", file: "CG_CTSP_Official_Circular.pdf" }], "BHU Junior Clerk": [{ label: "Assessment Guidelines (PDF)", file: "BHU_Typing_Test_Assessment_Guidelines.pdf" }], "BHU Junior Clerk Hindi": [{ label: "Assessment Guidelines (PDF)", file: "BHU_Typing_Test_Assessment_Guidelines.pdf" }], "SSC CGL DEST": [{ label: "SSC CGL Notification (PDF)", file: "SSC_CGL_Notification_2026.pdf" }, { label: "Evaluation Guidelines: Typing Test/DEST (PDF)", file: "SSC_Evaluation_Guidelines_TypingTest_DEST.pdf" }], "SSC CGL DEST Hindi": [{ label: "SSC CGL Notification (PDF)", file: "SSC_CGL_Notification_2026.pdf" }, { label: "Evaluation Guidelines: Typing Test/DEST (PDF)", file: "SSC_Evaluation_Guidelines_TypingTest_DEST.pdf" }], "SSC CHSL": [{ label: "SSC CHSL Notification (PDF)", file: "SSC_CHSL_Notification_2025.pdf" }, { label: "Evaluation Guidelines: Typing Test/DEST (PDF)", file: "SSC_Evaluation_Guidelines_TypingTest_DEST.pdf" }], "SSC CHSL Hindi": [{ label: "SSC CHSL Notification (PDF)", file: "SSC_CHSL_Notification_2025.pdf" }, { label: "Evaluation Guidelines: Typing Test/DEST (PDF)", file: "SSC_Evaluation_Guidelines_TypingTest_DEST.pdf" }] };

function Te(e) { const t = Pe[e]; return t ? t.map(({ label: r, file: c }) => ({ label: r, url: `${Ne}/storage/v1/object/public/${Ee}/${c}` })) : [] }
const A = te;

function Le() { const [e, t] = x.useState(() => R()); return { favs: e, toggle: c => { const o = c.entries.map(A),
        u = R(); if (o.some(i => u.includes(i))) { let i = u; for (const f of o) i.includes(f) && (i = ie(f));
        t(i) } else t(le(o)) } } }
const Ge = { hindi: { label: "हिंदी", className: "bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700/50" }, english: { label: "English", className: "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700/50" }, marathi: { label: "मराठी", className: "bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700/50" } };

function U(e, t) { return (t?.fontLabelOverrides?.[e] ?? ce[e]?.label ?? e).replace(/^Mangal\s*[·•]\s*/i, "") }
const Fe = { kd: "bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-700/60", mgr: "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700/60", mi: "bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-900/40 dark:text-sky-300 dark:border-sky-700/60", kd055: "bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-900/40 dark:text-orange-300 dark:border-orange-700/60", mr: "bg-teal-100 text-teal-700 border-teal-300 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-700/60", qwerty: "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:border-slate-500" };

function Ae({ family: e, preferredLangs: t, onStart: r, isFavorite: c, onToggleFavorite: o }) { const [u, i] = x.useState(() => ve(e, [...t, ke(e.key)])), f = e.languages.find(d => d.lang === u) ?? e.languages[0], l = f.options, [n, m] = x.useState(null), [h, C] = x.useState(!1), S = l.length === 1 ? l[0] : l.find(d => d.font === n) ?? null, y = d => { d !== u && (i(d), m(null), C(!1), je(e.key, d)) }, v = d => { if (!S) { C(!0); return } r(S.entry, d, S.font) }, N = Te((S?.entry ?? f.entries[0]).name); return a.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden flex flex-col hover:shadow-md hover:border-primary/20 transition-all", children: [a.jsxs("div", { className: "px-4 pt-3.5 pb-3 flex flex-col gap-2.5 flex-1", children: [a.jsxs("div", { className: "flex items-start justify-between gap-2", children: [a.jsx("p", { className: "min-w-0 flex-1 font-semibold text-[13px] leading-snug text-foreground", children: e.title }), o && a.jsx("button", { onClick: () => o(e), title: c ? "Remove from favorites" : "Add to favorites", className: "shrink-0 text-muted-foreground/30 hover:text-rose-500 transition-colors cursor-pointer mt-0.5", children: a.jsx(ae, { className: `h-4 w-4 ${c?"fill-rose-500 text-rose-500":""}` }) })] }), a.jsx("div", { className: "flex gap-1.5 flex-wrap", children: e.languages.map(({ lang: d }) => { const g = Ge[d]; return e.languages.length === 1 ? a.jsx("span", { className: `text-[11px] font-bold px-2 py-0.5 rounded-md ${g.className}`, children: g.label }, d) : a.jsx("button", { type: "button", onClick: () => y(d), "aria-pressed": d === u, className: `text-[11px] font-bold px-2 py-0.5 rounded-md border transition-all cursor-pointer ${d===u?g.className:"text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"}`, children: g.label }, d) }) }), a.jsxs("div", { children: [a.jsx("p", { className: "text-[11.5px] font-medium text-muted-foreground mb-1.5", children: "Select Layout:" }), a.jsx("div", { className: "flex gap-1.5 flex-wrap", children: l.map(({ entry: d, font: g }) => { const L = S?.font === g,
              P = Fe[g] ?? "bg-primary/10 text-primary border-primary/30"; return l.length === 1 ? a.jsx("span", { className: `text-[11px] font-semibold px-2.5 py-1 rounded-md border ${P}`, children: U(g, d) }, g) : a.jsx("button", { onClick: () => { m(g), C(!1) }, className: `text-[11px] font-semibold px-2.5 py-1 rounded-md border transition-all cursor-pointer ${L?P:h?"text-muted-foreground border-red-400 dark:border-red-500/70 hover:border-foreground/30 hover:text-foreground":"text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"}`, children: U(g, d) }, g) }) }), h && a.jsx("p", { role: "alert", className: "text-[11px] font-semibold text-red-600 dark:text-red-400 mt-1.5", children: "Please select a layout to continue." })] }), N.length > 0 && a.jsx("div", { className: "flex flex-col gap-1", children: N.map(d => a.jsxs("button", { type: "button", onClick: () => window.electronAPI?.openExternal?.(d.url), className: "inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline w-fit cursor-pointer bg-transparent border-0 p-0 text-left", children: [a.jsx(se, { className: "h-3 w-3 shrink-0" }), d.label] }, d.url)) })] }), a.jsxs("div", { className: "border-t border-border flex bg-muted/30", children: [a.jsxs("button", { onClick: () => v("tw"), className: "flex-1 flex items-center justify-center gap-1.5 text-[12px] font-semibold py-2.5 text-primary hover:bg-primary/10 transition-colors cursor-pointer border-r border-border", children: [a.jsx(ue, { className: "h-3 w-3" }), "Practice"] }), a.jsx("button", { onClick: () => v("tcs"), className: "flex-1 flex items-center justify-center text-[12px] font-semibold py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer", children: "Exam Mode" })] })] }) }
const J = { bsf: { label: "BSF / CAPF Head Constable (Ministerial)", match: e => e.name.startsWith("BSF") }, sci: { label: "Supreme Court of India — Junior Court Assistant", match: e => e.name === "Supreme Court JCA" } },
  M = ["hindi", "english", "marathi"];

function O(e, t, r, c, o) { const u = [],
    i = new Set,
    f = (l, n) => { const m = `${n}|${l.name}||${l.post}`;
      i.has(m) || (i.add(m), u.push({ ...l, _lang: n })) }; for (const l of e) t === "central" && r ? (F[l].central[r] ?? []).forEach(n => f(n, l)) : t === "state" && c && o ? (F[l].states?.[c]?.[o] ?? []).forEach(n => f(n, l)) : (Object.values(F[l].central).forEach(n => n.forEach(m => f(m, l))), Object.values(F[l].states ?? {}).forEach(n => Object.values(n).forEach(m => m.forEach(h => f(h, l))))); return u }

function Oe() { const e = Z(),
    [t, r] = ee(),
    { setLayout: c } = Q(),
    [o, u] = x.useState(() => t.get("q") ?? ""),
    i = s => { u(s); const p = new URLSearchParams(t);
      s.trim() ? p.set("q", s) : p.delete("q"), r(p, { replace: !0 }) };
  x.useEffect(() => { const s = t.get("q") ?? "";
    s !== o && u(s) }, [t]); const { favs: f, toggle: l } = Le(), n = t.get("sec"), m = t.get("group"), h = t.get("state"), C = t.get("sub"), S = t.get("examId"), y = t.get("pin"), v = t.get("lang"), N = v === "hindi" || v === "english" || v === "marathi" ? v : null, d = x.useRef(!1);
  x.useEffect(() => { if (!d.current) { d.current = !0; return } t.get("q") || i("") }, [n, m, h, C, S, y]); const g = x.useMemo(() => O(M), []),
    L = x.useMemo(() => ye(g), [g]),
    P = x.useMemo(() => { const s = new Map; for (const p of L)
        for (const b of p.entries) s.set(`${b._lang}|${A(b)}`, p); return s }, [L]),
    j = s => { const p = new Map; for (const b of s) { const _ = P.get(`${b._lang}|${A(b)}`); if (!_) continue; const k = q(b, b._lang),
          T = p.get(_.key);
        T ? T.langs.add(k) : p.set(_.key, { family: _, langs: new Set([k]), first: k }) } return [...p.values()].map(({ family: b, langs: _, first: k }) => ({ family: b, hint: _.size < b.languages.length ? k : void 0 })) },
    $ = x.useMemo(() => { if (S) { const s = j(g.filter(p => `${p.name}||${p.post}` === S)); return [{ groupLabel: s[0]?.family.title ?? "Exam", exams: s }] } if (y && J[y] && !o.trim()) { const s = J[y]; return [{ groupLabel: s.label, exams: j(g.filter(s.match)) }] } return o.trim() ? [{ groupLabel: `Results for "${o}"`, exams: j(be(o, g, s => ({ name: s.name, post: s.post }))) }] : n === "central" && m ? [{ groupLabel: m, exams: j(O(M, n, m)) }] : n === "state" && h && C ? [{ groupLabel: `${h}: ${C}`, exams: j(O(M, n, null, h, C)) }] : [{ groupLabel: "All Exams", exams: j(g) }] }, [n, m, h, C, S, y, o, g, P]);

  function z(s, p, b) { const _ = s._lang ?? "hindi",
      k = b ?? s.fonts.find(X => X !== "choice") ?? "qwerty",
      T = ne[k];
    T && c(T); const G = { state: { examName: s.name, examPost: s.post, examLanguage: _ } }; if (p === "tw") { e("/exam", { state: { ...G.state, isPracticePassages: !0 } }); return } const w = oe(s.name); if (w.layoutId === "upsssc" || w.layoutId === "full-width") { e("/exam/upsssc", G); return } if (w.layoutId === "tcs-ion") { e("/exam/tcs", G); return } e("/exam/tcs", G) } const H = $[0]?.exams ?? [],
    K = $[0]?.groupLabel ?? "All Exams",
    Y = `${H.length} exam(s) · All Languages`; return a.jsxs("div", { className: "p-6 max-w-5xl mx-auto", children: [a.jsxs("div", { className: "flex items-start justify-between gap-4 mb-5", children: [a.jsxs("div", { children: [a.jsx("h1", { className: "text-xl font-bold", children: K }), a.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: Y })] }), a.jsxs("div", { className: "relative shrink-0", children: [a.jsx(de, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }), a.jsx(re, { value: o, onChange: s => i(s.target.value), placeholder: "Search exams…", className: "pl-8 h-9 w-52 text-sm" })] })] }), a.jsx("div", { children: H.length === 0 ? a.jsx("p", { className: "text-sm text-muted-foreground py-8 text-center", children: "No exams found." }) : a.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3", children: H.map(({ family: s, hint: p }) => a.jsx(Ae, { family: s, preferredLangs: [p, N], onStart: z, isFavorite: s.entries.some(b => f.includes(A(b))), onToggleFavorite: l }, `${s.key}|${p??""}|${N??""}`)) }) })] }) }
export { Oe as ExamBrowserPage };
