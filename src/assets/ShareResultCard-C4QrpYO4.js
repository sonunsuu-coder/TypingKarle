import { c as H, i as G, aj as Z, g as K, cA as Q, b4 as P, B as X, O as Y, aE as J, aF as ee, aB as te, aC as ne, L as U, b5 as oe, b6 as ae } from "./index-Bmez8QEm.js";
import { j as t, a as i } from "./typing-engine-DEiMlmIA.js";
import { S as I } from "./share-2-7gJoIgeA.js";
import { A as re } from "./arrow-left-3RzU7e3L.js";
import { I as se } from "./image-CWNfcL93.js";
const ce = [
    ["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", key: "1oefj6" }],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M12 18v-6", key: "17g6i2" }],
    ["path", { d: "m9 15 3 3 3-3", key: "1npd3o" }]
  ],
  ie = H("file-down", ce);
const le = [
    ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2", key: "143wyd" }],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
    ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
  ],
  de = H("printer", le);

function D(e, o) { const n = e.find(a => a.label === o); if (n) return n.note && /^of\s/.test(n.note) ? `${n.value} ${n.note}` : n.value }

function ue(e) { const o = e.rows,
    n = new Set,
    a = u => (n.add(u), D(o, u)),
    l = [],
    s = (u, b) => { b && l.push(`*${u}:* ${b}`) },
    h = a("Net speed"),
    d = a("Gross speed");
  h && d ? l.push(`*Speed:* ${h} net, ${d} gross`) : s("Speed", h ?? d), s("Accuracy", a("Accuracy")), s("Marks", a("Marks")), s("Score", a("Score")); const m = a("Words typed"),
    f = a("Correct words"),
    x = a("Incorrect words");
  m && f && x ? l.push(`*Words:* ${m} typed, ${f} right, ${x} wrong`) : (s("Words typed", m), s("Correct", f), s("Incorrect", x)), s("Time", a("Time taken")), s("Backspaces", a("Backspaces")), s("Keystrokes", a("Keystrokes")); for (const u of o) n.has(u.label) || s(u.label, D(o, u.label)); return l }

function pe({ sheet: e, scoreLine: o, examLabel: n, shareUrl: a }) { const l = `Typing karte karte syllabus bhi seekho, TypingKarle par:
${a}`; if (!e) return `🎯 ${o}

${l}`; const s = `${e.hero.value}${e.hero.unit?" "+e.hero.unit:""} ${e.hero.label.toLowerCase()}`,
    h = e.badge ? `${s} (${e.badge.text})` : s,
    d = n || e.title,
    m = e.subtitle.startsWith(d) ? e.subtitle.slice(d.length).replace(/^[\s·]+/, "") : e.subtitle,
    f = [d, m].filter(Boolean).join("  ·  "),
    x = e.candidate ? `${e.candidate}
` : ""; return `*${e.title}*
🎯 *${h}*
${f}
${x}
${ue(e).join(`
`)}

${l}` }

function he(e) { const o = encodeURIComponent(e).length; return o <= 300 ? 220 : o <= 600 ? 280 : o <= 900 ? 320 : 336 }
const y = e => ({ viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": !0, ...e });

function me(e) { return t.jsx("svg", { ...y(e), children: t.jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" }) }) }

function fe(e) { return t.jsx("svg", { ...y(e), children: t.jsx("path", { d: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" }) }) }

function xe(e) { return t.jsx("svg", { ...y(e), children: t.jsx("path", { d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" }) }) }

function ge(e) { return t.jsx("svg", { ...y(e), children: t.jsx("path", { d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" }) }) }

function be(e) { return t.jsx("svg", { ...y(e), children: t.jsx("path", { d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" }) }) }

function we(e) { const o = { t: e.title, s: e.subtitle, h: e.hero.unit ? [e.hero.value, e.hero.label, e.hero.unit] : [e.hero.value, e.hero.label], r: e.rows.map(n => n.note ? [n.label, n.value, n.note] : [n.label, n.value]) }; return e.candidate && (o.c = e.candidate), e.badge && (o.b = [e.badge.text, e.badge.good ? 1 : 0]), e.devanagari && (o.d = 1), o }

function ye(e) { const o = new TextEncoder().encode(e); let n = ""; for (const a of o) n += String.fromCharCode(a); return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") }
const ke = "/s";

function je(e, o = "https://www.typingwale.com") { return `${o}${ke}#${ye(JSON.stringify(we(e)))}` }

function _e({ isLoading: e, signedIn: o, licenseUnlocked: n }) { return !e && !o && !n }

function ve({ isLoading: e, signedIn: o, licenseUnlocked: n }) { return !e && !o && !n }

function Ce(e) { if (!e) return null; const o = [e.label, e.instituteName].map(n => typeof n == "string" ? n.trim() : "").filter(Boolean); return o.length ? o.join(" · ") : null }

function Ee(e) { return e ? "Practice on a centre computer is not saved unless you sign in. Sign in before your next test to keep your results and send them to your teacher." : "You are not signed in, so this result has not been kept yet. Sign in now and it will be added to your progress." }
const Se = "https://www.typingwale.com/exams";

function Re({ examLabel: e, scoreLine: o, shareUrl: n = Se, sheet: a, fileName: l }) { const [s, h] = i.useState(!1), { user: d, isLoading: m } = G(), { licenseUnlocked: f } = Z(), { device: x } = K(), [u, b] = i.useState(!1), O = () => { ve({ isLoading: m, signedIn: !!d, licenseUnlocked: f }) ? b(!0) : h(!0) }, v = !d && !a?.candidate ? Ce(x) : null, c = i.useMemo(() => a && v ? { ...a, candidate: v } : a, [a, v]), [k, B] = i.useState(""), [N, T] = i.useState(!1), [W, C] = i.useState(!1), [g, L] = i.useState(null), [A, _] = i.useState(null), p = pe({ sheet: c, scoreLine: o, examLabel: e, shareUrl: n }), E = `https://wa.me/?text=${encodeURIComponent(p)}`, S = "https://www.typingwale.com/", z = [{ label: "WhatsApp", Icon: me, href: E }, { label: "Telegram", Icon: fe, href: `https://t.me/share/url?url=${encodeURIComponent(S)}&text=${encodeURIComponent(p)}` }, { label: "X", Icon: xe, href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(p)}` }, { label: "Facebook", Icon: ge, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(S)}&quote=${encodeURIComponent(p)}` }, { label: "LinkedIn", Icon: be, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(S)}` }], $ = c ? je(c) : E, w = he(c ? $ : p);
  i.useEffect(() => { if (!s || k) return; let r = !1; return Q.toDataURL($, { width: w, margin: 1, errorCorrectionLevel: "L" }).then(j => { r || B(j) }).catch(() => {}), () => { r = !0 } }, [s, k, $, w]); const F = i.useCallback(async () => { if (!c || g) return;
      await (await P(() => import("./scoreSheetPdf-9D1lDXYm.js"), [], import.meta.url)).printScoreSheet(c) }, [c, g]),
    V = i.useCallback(async () => { try { await navigator.clipboard.writeText(p), T(!0), setTimeout(() => T(!1), 2e3) } catch {} }, [p]),
    R = i.useCallback(async r => { if (!(!c || g)) { L(r), _(null); try { const j = await P(() => import("./scoreSheetPdf-9D1lDXYm.js"), [], import.meta.url),
            M = (l ?? `typingwale-${e}`).replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").toLowerCase() || "typingwale-score";
          (r === "pdf" ? await j.shareScoreSheet(c, `${M}.pdf`, p) : await j.shareScoreImage(c, `${M}.png`, p)) !== "cancelled" && _(r) } catch {} finally { L(null) } } }, [c, g, l, e, p]),
    q = r => { window.electronAPI?.openExternal ? window.electronAPI.openExternal(r) : window.open(r, "_blank", "noopener,noreferrer") }; return t.jsxs(t.Fragment, { children: [t.jsxs(X, { variant: "outline", className: "text-black dark:text-white gap-1.5", onClick: O, children: [t.jsx(I, { className: "h-4 w-4" }), "Share Score"] }), t.jsx(Y, { open: u, onOpenChange: b, onSuccess: () => { b(!1), h(!0) } }), t.jsx(J, { open: s, onOpenChange: h, children: t.jsxs(ee, { className: "sm:max-w-sm text-black dark:text-white", children: [t.jsx(te, { children: t.jsxs(ne, { className: "flex items-center gap-2 text-black dark:text-white", children: [t.jsx(I, { className: "h-5 w-5 text-primary" }), "Share Your Score"] }) }), W ? t.jsxs("div", { className: "flex items-center gap-2", children: [t.jsx("button", { onClick: () => C(!1), "aria-label": "Back", className: "h-11 w-9 shrink-0 rounded-lg text-muted-foreground hover:bg-accent flex items-center justify-center cursor-pointer transition-colors", children: t.jsx(re, { className: "h-4 w-4" }) }), t.jsx("div", { className: "grid grid-cols-5 gap-2 flex-1", children: z.map(r => t.jsx("button", { onClick: () => { q(r.href), C(!1) }, title: r.label, "aria-label": `Share on ${r.label}`, className: "h-11 rounded-lg border border-input cursor-pointer hover:bg-accent transition-colors flex items-center justify-center", children: t.jsx(r.Icon, { className: "h-5 w-5" }) }, r.label)) })] }) : t.jsxs("button", { onClick: () => C(!0), className: "w-full h-11 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 transition-opacity bg-[#1a56db]", children: [t.jsx(I, { className: "h-4 w-4", strokeWidth: 2.5 }), "Share"] }), c && t.jsx("div", { className: "grid grid-cols-4 gap-2", children: [{ key: "pdf", icon: g === "pdf" ? t.jsx(U, { className: "h-5 w-5 animate-spin" }) : t.jsx(ie, { className: "h-5 w-5" }), label: "Save PDF", onClick: () => R("pdf") }, { key: "img", icon: g === "img" ? t.jsx(U, { className: "h-5 w-5 animate-spin" }) : t.jsx(se, { className: "h-5 w-5" }), label: "Save image", onClick: () => R("img") }, { key: "print", icon: t.jsx(de, { className: "h-5 w-5" }), label: "Print", onClick: F }, { key: "copy", icon: N ? t.jsx(oe, { className: "h-5 w-5 text-green-600" }) : t.jsx(ae, { className: "h-5 w-5" }), label: N ? "Copied" : "Copy", onClick: V }].map(r => t.jsxs("button", { onClick: r.onClick, disabled: g !== null, className: "flex flex-col items-center gap-1.5 py-3 rounded-xl border border-input cursor-pointer hover:bg-accent transition-colors disabled:opacity-70", children: [r.icon, t.jsx("span", { className: "text-[11px] font-bold leading-none", children: r.label })] }, r.key)) }), A && t.jsx("p", { className: "text-xs text-muted-foreground text-center", children: A === "pdf" ? "PDF saved." : "Image saved." }), t.jsxs("div", { className: "pt-2 border-t border-border flex flex-col items-center gap-2", children: [t.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground", children: "Or open on your phone" }), t.jsx("div", { className: "p-2 bg-white rounded-xl border border-input", children: k ? t.jsx("img", { src: k, alt: "Scan to open this result on your phone", width: w, height: w, className: "block" }) : t.jsx("div", { style: { width: w, height: w }, className: "flex items-center justify-center text-muted-foreground text-xs", children: "Generating…" }) })] })] }) })] }) }
export { de as P, Re as S, _e as r, Ee as s };
