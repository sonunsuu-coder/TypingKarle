const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./PaperRunner-BtjAKFZA.js", "./index-Bmez8QEm.js", "./typing-engine-DEiMlmIA.js", "./index-D_z71gS3.css", "./papers-aSw_kUGF.js", "./history-ODVpfFYa.js", "./type-CyG9wMQy.js", "./pencil-C0nyNgKU.js", "./image-CWNfcL93.js", "./circle-x-CKRjLHgu.js", "./lock-Cf97PMMX.js", "./lightbulb-CeYfoZQA.js", "./list-checks-CXGcw9Xx.js", "./timer-BCWkNn2c.js", "./chevron-down-D9RBnLCv.js", "./chevron-left-DNsM8Lhm.js", "./arrow-left-3RzU7e3L.js", "./minus-DFPUkPjm.js", "./save-CVYacbXf.js", "./search-AH_8ZA7P.js", "./highlighter-Bg-CFiC6.js", "./text-align-start-CGlzYNKh.js", "./PaperRunner-1h2hdlPB.css"]))) => i.map(i => d[i]);
import { bL as f, c8 as u, u as d, aj as l, d3 as x, b7 as E, L as g, b4 as h } from "./index-Bmez8QEm.js";
import { j as e, a as t } from "./typing-engine-DEiMlmIA.js";
import { F as b } from "./efficiencyFree-CkgTaFzo.js";
import { g as j } from "./papers-aSw_kUGF.js";
import { s as v, r as _ } from "./history-ODVpfFYa.js";
const y = t.lazy(() => h(() => import("./PaperRunner-BtjAKFZA.js").then(s => s.a), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]), import.meta.url)),
  P = b;

function w() { const { id: s = "" } = f(), [r] = u(), i = d(), { efficiencyUnlocked: c } = l(), a = j(decodeURIComponent(s)); if (!a || !c && !P.has(a.id)) return e.jsx(x, { to: "/efficiency", replace: !0 }); const n = r.get("mode") === "exam" ? "exam" : "practice"; return e.jsx("div", { className: "h-screen w-screen overflow-hidden bg-background", children: e.jsx(t.Suspense, { fallback: e.jsxs("div", { className: "flex h-full items-center justify-center gap-2 text-sm text-muted-foreground", children: [e.jsx(g, { className: "h-4 w-4 animate-spin" }), " Opening the built-in ", a.app === "excel" ? "Excel" : "Word", "…"] }), children: e.jsx(y, { paper: a, mode: n, inApp: !0, onExit: () => i("/efficiency"), backHref: "#/efficiency", saveResult: ({ result: o, elapsedSec: m, mode: p }) => v(E, _(a, o, "builtin", p, m)) }) }) }) }
export { w as default };
