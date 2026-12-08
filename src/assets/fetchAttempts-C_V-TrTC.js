const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./index-Bmez8QEm.js", "./typing-engine-DEiMlmIA.js", "./index-D_z71gS3.css"]))) => i.map(i => d[i]);
import { ay as g, b4 as w, bn as h, d5 as y, d6 as b, d7 as S } from "./index-Bmez8QEm.js";
const f = "*",
  x = ["id", "created_at", "exam_slug", "exam_name", "mode", "language", "layout_id", "scoring_system", "passage_source", "passage_ref", "passage_label", "passage_no", "passage_hash", "duration_sec", "time_taken_sec", "keystrokes_given", "gross_keystrokes", "net_keystrokes", "backspace_count", "total_words", "correct_words", "wrong_words", "omitted_words", "extra_words", "char_errors", "gross_wpm", "net_wpm", "accuracy", "marks", "max_marks", "qualified", "score_inputs", "platform", "app_version", "mistake_counts:mistakes->counts"].join(",");
async function u() { const { supabase: t } = await w(async () => { const { supabase: e } = await import("./index-Bmez8QEm.js").then(s => s.de); return { supabase: e } }, __vite__mapDeps([0, 1, 2]), import.meta.url); return t }
const d = 1e3;
async function v(t = {}) { const e = await u(),
    { data: { session: s } } = await e.auth.getSession(),
    n = s?.user; if (!n) return []; const a = t.limit ?? 50,
    r = []; for (let o = 0; o < a; o += d) { const l = Math.min(o + d, a) - 1; let c = e.from("typing_attempts").select(x).eq("user_id", n.id).order("created_at", { ascending: !1 }).range(o, l);
    t.examSlug && (c = c.eq("exam_slug", t.examSlug)), t.modes?.length && (c = t.modes.includes("exam") ? c.or(`mode.in.(${t.modes.join(",")}),mode.is.null`) : c.in("mode", t.modes)); const { data: _, error: m } = await c.abortSignal(AbortSignal.timeout(12e3)); if (m) { if (console.warn("[attempts] could not load history:", m.message), r.length === 0) throw new Error(`history-unavailable: ${m.message}`); break } if (r.push(..._ ?? []), (_?.length ?? 0) < l - o + 1) break } return (r ?? []).map(o => ({ ...o, exam_name: g(o.exam_name) })) } async function q(t) { const e = await u(),
    { data: { session: s } } = await e.auth.getSession(),
    n = s?.user; if (!n) return null; const { data: a, error: r } = await e.from("typing_attempts").select(f).eq("user_id", n.id).eq("id", t).maybeSingle(); if (r || !a) return r && console.warn("[attempts] could not load attempt:", r.message), null; const i = a; return { ...i, exam_name: g(i.exam_name) } } async function T(t) { const e = await u(),
    { data: { session: s } } = await e.auth.getSession(),
    n = s?.user; if (!n) return null; const a = () => e.from("typing_attempts").select(f).eq("user_id", n.id).lt("created_at", t.created_at).order("created_at", { ascending: !1 }).limit(1),
    { data: r } = await a().eq("passage_hash", t.passage_hash); if (r && r.length > 0) return { previous: r[0], samePassage: !0 }; if (!t.exam_slug) return null; const { data: i } = await a().eq("exam_slug", t.exam_slug); return i && i.length > 0 ? { previous: i[0], samePassage: !1 } : null }

function P(t) { if (t.length === 0) return { bestNetWpm: null, bestNetWpmAttempt: null, averageAccuracy: null, totalAttempts: 0 }; let e = null,
    s = 0,
    n = 0; for (const a of t) a.net_wpm != null && (e?.net_wpm == null || a.net_wpm > e.net_wpm) && (e = a), a.accuracy != null && (s += a.accuracy, n++); return { bestNetWpm: e?.net_wpm ?? null, bestNetWpmAttempt: e, averageAccuracy: n > 0 ? s / n : null, totalAttempts: t.length } }
const C = t => ["attempts", t],
  p = t => `history:${t}`;

function A(t) { return S(t).map(({ row: e, queuedAt: s }) => ({ ...e, id: `queued:${String(e.client_attempt_id??s)}`, created_at: new Date(s).toISOString(), pending: !0 })).reverse() } async function N(t) { const e = await k(t),
    s = A(t); if (!s.length) return e; const n = new Set(e.attempts.map(a => a.client_attempt_id).filter(Boolean)); return { ...e, attempts: [...s.filter(a => !n.has(a.client_attempt_id)), ...e.attempts] } } async function k(t) { const e = !h(),
    s = () => v({ limit: 5e3, modes: ["exam", "practice", "practice_mistakes"] }); try { const n = await s().catch(a => { if (/abort|timeout/i.test(String(a?.message))) throw a; return s() }); return e && y(p(t), { at: Date.now(), attempts: n }), { attempts: n, savedAt: null } } catch (n) { const a = e ? await b(p(t)) : void 0; if (a?.attempts) return { attempts: a.attempts, savedAt: a.at }; throw n } }
export { C as A, v as a, T as f, q as g, N as l, P as s };
