import { c as i, c3 as c, c4 as t, B as n, c5 as d, c6 as r, c7 as m } from "./index-Bmez8QEm.js";
import { a as o, j as e } from "./typing-engine-DEiMlmIA.js";
const x = [
    ["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z", key: "uqj9uw" }],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
  ],
  f = i("volume-2", x);

function p({ children: a }) { return e.jsx(e.Fragment, { children: a }) }
const g = o.memo(p, (a, s) => a.closed && s.closed);

function j({ onDismiss: a }) { o.useEffect(() => { c() }, []); const s = () => { d(), window.electronAPI?.openExternal ? window.electronAPI.openExternal(r) : window.open(r, "_blank"), a() },
    l = () => { m(), a() }; return e.jsxs("div", { className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[340px] rounded-xl border border-border bg-card shadow-xl px-5 py-4 animate-in slide-in-from-bottom-4 duration-300", children: [e.jsxs("div", { className: "flex items-start gap-3", children: [e.jsx("div", { className: "flex items-center justify-center size-10 rounded-xl bg-amber-100 shrink-0", children: e.jsx(t, { className: "h-5 w-5 text-amber-500 fill-amber-400" }) }), e.jsxs("div", { className: "flex-1 min-w-0", children: [e.jsx("p", { className: "text-sm font-bold text-foreground leading-tight", children: "TypingKarle kaisa laga?" }), e.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-snug", children: "Aapka 1 minute hamari bohot help karega. Microsoft Store par review do!" })] })] }), e.jsxs("div", { className: "flex items-center gap-2 mt-3", children: [e.jsxs(n, { size: "sm", onClick: s, className: "flex-1 gap-1.5", children: [e.jsx(t, { className: "h-3.5 w-3.5 fill-current" }), "Rate Now"] }), e.jsx(n, { size: "sm", variant: "outline", onClick: l, className: "text-xs px-4", children: "Later" })] })] }) }
export { j as R, f as V, g as W };
