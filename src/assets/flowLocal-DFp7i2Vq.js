const s = t => `tw_flow_local_v1:${t}`;

function i(t) { try { const e = localStorage.getItem(s(t)),
      n = e ? JSON.parse(e) : [],
      o = Date.now(); return Array.isArray(n) ? n.filter(r => r && typeof r.at == "number" && o - r.at < 2592e5) : [] } catch { return [] } }

function f(t) { return i(t) }

function m(t, e) { try { const n = i(t).filter(o => o.clientAttemptId !== e.clientAttemptId);
    n.push({ ...e, at: Date.now() }), localStorage.setItem(s(t), JSON.stringify(n.slice(-200))) } catch {} }
const c = t => `tw_flow_unsent_v1:${t}`;

function l(t) { try { const e = JSON.parse(localStorage.getItem(c(t)) ?? "[]"); return Array.isArray(e) ? e : [] } catch { return [] } }

function S(t, e) { try { const n = l(t).filter(o => o.clientAttemptId !== e.clientAttemptId);
    n.push(e), localStorage.setItem(c(t), JSON.stringify(n.slice(-20))) } catch {} }

function a(t, e) { try { const n = l(t).filter(o => o.clientAttemptId !== e);
    n.length ? localStorage.setItem(c(t), JSON.stringify(n)) : localStorage.removeItem(c(t)) } catch {} }

function g(t, e) { for (const n of l(t)) e(n).then(() => a(t, n.clientAttemptId), () => {}) }
export { m as a, a as d, S as h, f as l, g as r };
