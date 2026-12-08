import { b7 as c, n as w } from "./index-Bmez8QEm.js";
const p = new Set(["rssb-ldc-typing-test", "rajasthan-high-court-typing-test", "mphc-assistant-grade-3-typing-test", "mphc-jja-typing-test", "allahabad-high-court-ro-aro-typing-test", "mp-police-asi-ldc-typing-test", "bombay-high-court-clerk-typing-test"]),
  h = t => t == null || t === "" || Number.isNaN(Number(t)) ? null : Number(t);

function k(t, e) { if (p.has(t.exam_slug ?? e.exam_slug ?? "")) { const i = h(t.marks),
      r = h(e.marks); if (i != null && r != null && i !== r) return r - i; if (i == null != (r == null)) return i == null ? 1 : -1 } const a = Number(e.net_wpm) - Number(t.net_wpm); if (a !== 0) return a; const n = h(t.accuracy),
    s = h(e.accuracy); return n != null && s != null && n !== s ? s - n : String(t.submitted_at).localeCompare(String(e.submitted_at)) }

function A(t) { return [...t].sort(k) }

function $(t) { return p.has(t ?? "") ? "ranked by marks, then net speed, then accuracy" : "ranked by net speed, then accuracy" }
const J = 25,
  H = { "rssb-ldc-typing-test": 25, "rajasthan-high-court-typing-test": 25, "cpct-typing-test": 100, "mphc-assistant-grade-3-typing-test": 50, "mphc-jja-typing-test": 40, "supreme-court-jca-typing-test": 50, "delhi-police-hcm-typing-test": 25, "patna-high-court-typing-test": 100, "allahabad-high-court-junior-assistant-typing-test": 25, "allahabad-high-court-ro-aro-typing-test": 50, "mp-police-asi-ldc-typing-test": 50, "bombay-high-court-clerk-typing-test": 20 };

function M(t) { return H[t ?? ""] ?? null }
const _ = { "cpct-typing-test": "CPCT score" };

function I(t, e) { const a = _[t ?? ""] ?? "Marks",
    n = M(t); return n ? `${a} /${n}` : a }
const U = t => _[t ?? ""] ? "score" : "marks",
  P = new Set(["rssb-ldc-typing-test", "rajasthan-high-court-typing-test"]),
  v = t => P.has(t ?? ""),
  L = { male: "M", female: "F", other: "O" };

function x(t, e) { const a = t ? L[t] ?? null : null,
    n = e || null; return a && n ? `${a} - ${n}` : a ?? n }

function F(t, e) { return e && t.trim().split(/\s+/)[0] || t }

function R(t, e = 30) { const a = new Map; for (const n of t) { const s = (n ?? "").replace(/\s+/g, " ").trim(); if (s.length < 2) continue; const i = s.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, ""); if (!i) continue; const r = a.get(i) ?? new Map;
    r.set(s, (r.get(s) ?? 0) + 1), a.set(i, r) } return [...a.values()].map(n => { const s = [...n.values()].reduce((r, o) => r + o, 0); return { best: [...n.entries()].sort((r, o) => o[1] - r[1] || r[0].localeCompare(o[0]))[0][0], total: s } }).sort((n, s) => s.total - n.total || n.best.localeCompare(s.best)).slice(0, e).map(n => n.best) }

function G(t, e) { return e ? `${t} - ${e}` : t }

function K(t, e) { const a = [...t ?? []].sort((i, r) => i.n - r.n),
    n = a.length ? a[a.length - 1].n : 0,
    s = (i, r) => Number(i).toFixed(r).replace(/\.?0+$/, ""); return a.map(i => { const r = `Attempt ${i.n}${i.n===n?" (counts)":""}: `; if (i.status === "review") return `${r}under review`; if (i.status !== "completed" || i.net_wpm == null) return `${r}not finished`; const o = e && i.marks != null ? `${s(i.marks,2)} marks · ` : ""; return `${r}${o}${s(i.net_wpm,2)} WPM` }).join(`
`) }
const d = t => t == null || t === "" || Number.isNaN(Number(t)) ? null : Number(t);

function B(t, e) { return e.total_marks - t.total_marks || e.combined_net - t.combined_net || String(t.submitted_at).localeCompare(String(e.submitted_at)) }

function V(t) { const e = new Map; for (const n of A(t)) { if (!n.candidate_key) continue; const s = e.get(n.candidate_key) ?? {};
    s[n.language] || (s[n.language] = n), e.set(n.candidate_key, s) } const a = []; for (const [n, { hindi: s, english: i }] of e) { if (!s || !i) continue; const r = d(s.marks),
      o = d(i.marks);
    a.push({ candidate_key: n, display_name: s.display_name, district: s.district ?? null, category: s.category ?? null, gender: s.gender ?? null, institute_name: s.institute_name ?? null, hi_marks: r, en_marks: o, total_marks: Math.round(((r ?? 0) + (o ?? 0)) * 100) / 100, hi_net: Number(s.net_wpm), en_net: Number(i.net_wpm), combined_net: Number(s.net_wpm) + Number(i.net_wpm), hi_accuracy: d(s.accuracy), en_accuracy: d(i.accuracy), hi_backspaces: d(s.backspace_count), en_backspaces: d(i.backspace_count), hi_layout: s.layout_id ?? null, submitted_at: s.submitted_at < i.submitted_at ? s.submitted_at : i.submitted_at, hi_attempt_id: s.attempt_id, en_attempt_id: i.attempt_id }) } return a.sort(B) }
const y = "https://www.typingwale.com",
  X = { morning: "7:00 – 8:30 AM", afternoon: "12:00 – 1:30 PM", night: "8:00 – 9:30 PM", day: "7:00 AM – 11:00 PM" },
  N = { krutidev: "Kruti Dev", "remington-gail": "Remington GAIL", inscript: "INSCRIPT", "english-qwerty": "English" };

function q(t, e) { return t ? t === "krutidev" && /rssb/i.test(e ?? "") ? "DevLys" : t === "remington-gail" && /ssb-head|ssb head/i.test(e ?? "") ? "Mangal" : N[t] ?? t : "" }
const E = "*";
async function m(t, e) { const a = []; for (let n = 0; n < 5e4; n += 1e3) { const { data: s, error: i } = await t(n, n + 999); if (i) throw new u(e, 0); const r = s ?? []; if (a.push(...r), r.length < 1e3) break } return a } async function z(t) { return t.length === 0 ? [] : m((e, a) => c.from("live_leaderboard_public").select(E).in("session_id", t).order("net_wpm", { ascending: !1 }).order("submitted_at", { ascending: !0 }).order("attempt_id", { ascending: !0 }).range(e, a), "Could not load the leaderboard.") } async function W(t) { return t.length === 0 ? [] : m((e, a) => c.from("live_leaderboard_public").select("session_id,language,candidate_key").in("session_id", t).order("attempt_id", { ascending: !0 }).range(e, a), "Could not load the leaderboard.") } async function Y(t, e) { return m((a, n) => c.from("live_leaderboard_public").select("candidate_key").gte("window_end", t).lt("window_end", e).order("attempt_id", { ascending: !0 }).range(a, n), "Could not load the leaderboard.") }

function Q(t) { const e = new Set; let a = 0; for (const n of t) n.candidate_key ? e.add(n.candidate_key) : a++; return e.size + a }
const D = { rank: "board_rank", name: "display_name", district: "district", category: "category", marks: "marks", net: "net_wpm", accuracy: "accuracy", tests: "tests_taken", total: "total_marks", hiMarks: "hi_marks", enMarks: "en_marks", hiNet: "hi_net", enNet: "en_net", hiAcc: "hi_accuracy", enAcc: "en_accuracy", hiBs: "hi_backspaces", enBs: "en_backspaces" };
async function T(t, e, a = {}) { const { offset: n = 0, limit: s = 100, sort: i = { key: "rank", dir: "asc" } } = a, r = D[i.key] ?? "board_rank"; let o = c.from(e === "all" ? "live_overall_combined_public" : "live_overall_public").select("*", { count: "exact" }).eq("exam_slug", t);
  e !== "all" && (o = o.eq("language", e)), o = o.order(r, { ascending: i.dir === "asc", nullsFirst: !1 }), r !== "board_rank" && (o = o.order("board_rank", { ascending: !0 })); const { data: S, error: f, count: C } = await o.range(n, n + s - 1); if (f) throw new u("Could not load the all-time leaderboard.", 0); const g = S ?? []; return { rows: g, total: C ?? g.length } } async function Z(t) { const e = v(t) ? ["english", "hindi", "all"] : ["english", "hindi"],
    a = await Promise.all(e.map(n => T(t, n, { limit: 1 }).then(s => s.total).catch(() => 0))); return { english: a[0], hindi: a[1], all: a[2] ?? 0 } } async function tt(t) { const { data: e } = await c.from("live_overall_public").select("institute_name").eq("exam_slug", t).not("institute_name", "is", null).limit(1e3); return R((e ?? []).map(a => a.institute_name)) } async function et(t, e) { const { data: a } = await c.auth.getSession(); if (!a.session) return null; const { data: n, error: s } = await c.rpc("live_my_overall_position", { p_exam: t, p_language: e }); return s || !n ? null : n } async function nt(t) { const e = new Date(Date.now() - t * 864e5).toISOString(),
    a = new Date().toISOString(); return m((n, s) => c.from("live_leaderboard_public").select("session_id,exam_slug,window_end,language,net_wpm").gte("window_end", e).lt("window_end", a).order("window_end", { ascending: !1 }).order("attempt_id", { ascending: !0 }).range(n, s), "Could not load past tests.") }

function at(t) { let e = 0; const a = c.channel("live-board").on("broadcast", { event: "board-changed" }, s => { const i = Date.now();
      i - e < 1500 || (e = i, t(s.payload?.session_id ?? null)) }).subscribe(),
    n = setInterval(() => { document.visibilityState === "visible" && t(null) }, 12e4); return () => { clearInterval(n), c.removeChannel(a) } }
const st = 15;
class u extends Error { constructor(e, a) { super(e), this.status = a } } async function j() { const { data: t } = await c.auth.getSession(), e = t.session?.access_token; if (!e) throw new u("Sign in to take live tests.", 401); return e } async function l(t, e, a = !1) { let n; try { n = await fetch(`${y}/api/live/${t}`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await j()}` }, body: JSON.stringify(e) }) } catch { throw new u("Could not reach TypingKarle. Check the internet connection and try again.", 0) } if (n.status === 401 && !a) return await c.auth.refreshSession().catch(() => {}), l(t, e, !0); const s = await n.json().catch(() => null); if (!n.ok) throw new u(s?.error ?? "Something went wrong. Please try again.", n.status); return s } async function it() { let t; try { t = await fetch(`${y}/api/live/sessions?list=3`) } catch { throw new u("Could not reach TypingKarle. Check the internet connection and try again.", 0) } if (!t.ok) throw new u("Could not load the live tests.", t.status); return await t.json() }
const rt = t => l("me", { sessionIds: t }),
  ot = (t, e) => l("remind", { sessionId: t, remindAt: e ?? null }),
  ct = t => l("remind", { sessionId: t, remove: !0 }),
  lt = (t, e, a, n = !1) => l("start", { sessionId: t, language: e, layoutId: a, ...n ? { retake: !0 } : {} }),
  ut = (t, e) => l("submit", { attemptId: t, input: e }),
  dt = t => l("details", { examSlug: t }).then(e => e.details),
  ht = (t, e) => l("details", { examSlug: t, details: e }).then(a => a.details),
  mt = t => l("details", { examSlug: t, remove: !0 }).then(() => null),
  b = { "cpct-typing-test": { english: "MP CPCT English", hindi: "MP CPCT Hindi", name: "MP CPCT" }, "rssb-ldc-typing-test": { english: "RSSB LDC / Junior Asst", hindi: "RSSB LDC Hindi", name: "RSSB LDC" }, "ssc-chsl-ldc-jsa-typing-test": { english: "SSC CHSL", hindi: "SSC CHSL Hindi", name: "SSC CHSL" }, "ssc-cgl-typing-test": { english: "SSC CGL DEST", hindi: "SSC CGL DEST", name: "SSC CGL" }, "rrb-ntpc-graduate-typing-test": { english: "RRB NTPC Graduate", hindi: "RRB NTPC Graduate Hindi", name: "RRB NTPC" }, "upsssc-junior-assistant-typing-test": { english: "UPSSSC Junior Assistant", hindi: "UPSSSC Jr. Asst Hindi", name: "UPSSSC Junior Assistant" }, "bsf-hcm-typing-test": { english: "BSF Head Constable (Min.)", hindi: "BSF / CISF / ITBP HC Hindi", name: "BSF HCM (paper to screen)" }, "mphc-assistant-grade-3-typing-test": { english: "MP High Court JJA/Steno", hindi: "MPHC Assistant Grade-3 Hindi", name: "MP High Court" }, "kvs-typing-test": { english: "KVS JSA", hindi: "KVS JSA Hindi", name: "KVS / NVS" }, "rajasthan-high-court-typing-test": { english: "Rajasthan High Court", hindi: "Rajasthan HC Hindi", name: "Rajasthan High Court" }, "supreme-court-jca-typing-test": { english: "Supreme Court JCA", hindi: "Supreme Court JCA", name: "Supreme Court JCA" }, "ssb-head-constable-typing-test": { english: "SSB Head Constable (Min.)", hindi: "SSB Head Constable (Min.) Hindi", name: "SSB Head Constable" }, "bsf-hcm-screen-typing-test": { english: "BSF HCM Screen", hindi: "BSF HCM Screen Hindi", name: "BSF HCM (screen to screen)" }, "mphc-jja-typing-test": { english: "MP High Court JJA/Steno", hindi: "MP High Court Hindi", name: "MP High Court JJA" }, "up-police-typing-test": { english: "UP Police SI/ASI/CO", hindi: "UP Police SI/ASI/CO Hindi", name: "UP Police" }, "rrb-ntpc-ug-typing-test": { english: "RRB NTPC UG", hindi: "RRB NTPC UG Hindi", name: "RRB NTPC UG" }, "patna-high-court-typing-test": { english: "Patna High Court", hindi: "Patna High Court Hindi", name: "Patna High Court" }, "allahabad-high-court-junior-assistant-typing-test": { english: "Allahabad HC JA", hindi: "Allahabad HC Hindi", name: "Allahabad HC Junior Assistant" }, "allahabad-high-court-ro-aro-typing-test": { english: "Allahabad High Court", hindi: "Allahabad High Court", name: "Allahabad HC RO/ARO" }, "mp-police-asi-ldc-typing-test": { english: "MP Police ASI/LDC", hindi: "MP Police ASI/LDC Hindi", name: "MP Police ASI / LDC" }, "bombay-high-court-clerk-typing-test": { english: "Bombay High Court Clerk", hindi: "Bombay High Court Clerk", name: "Bombay High Court Clerk" } };

function gt(t) { return b[t]?.name ?? t.replace(/-typing-test$/, "").replace(/-/g, " ") }

function pt(t, e) { const a = b[t]?.[e] ?? "UPSSSC Junior Assistant"; return { examName: a, route: w(a).layoutId === "tcs-ion" ? "/exam/tcs" : "/exam/upsssc" } }

function _t(t) { return new Date(t + 5.5 * 36e5).toISOString().slice(0, 10) }
export { ct as A, it as B, rt as C, W as D, z as E, Y as F, nt as G, tt as H, ut as I, st as J, J as L, p as M, X as S, F as a, K as b, I as c, Z as d, et as e, T as f, Q as g, v as h, _t as i, A as j, q as k, M as l, U as m, G as n, mt as o, ht as p, dt as q, $ as r, at as s, lt as t, pt as u, V as v, x as w, y as x, gt as y, ot as z };
