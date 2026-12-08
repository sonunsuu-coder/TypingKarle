const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./index-Bmez8QEm.js", "./typing-engine-DEiMlmIA.js", "./index-D_z71gS3.css"]))) => i.map(i => d[i]);
import { a as K, j as l } from "./typing-engine-DEiMlmIA.js";
import { b4 as ue, $ as fe, a1 as he, L as pe, b5 as le, b3 as ge, b6 as xe } from "./index-Bmez8QEm.js";
import { S as se } from "./share-2-7gJoIgeA.js";
import { I as re } from "./image-CWNfcL93.js";
const we = "https://www.typingwale.com/live-typing-test";

function Q(e, c) { return `${we}?exam=${encodeURIComponent(e)}&utm_source=live_share&utm_medium=${c}` }
const Y = e => e == null || e === "" || !Number.isFinite(Number(e)) ? null : Number(e);

function I(e) { return e.toFixed(2).replace(/\.?0+$/, "") }

function ye(e) { return { language: e.language, marks: Y(e.marks), netWpm: Y(e.net_wpm), accuracy: Y(e.accuracy), qualified: e.qualified ?? null } }

function $e(e, c) { const r = e.map(ye),
    b = r.length > 0 && r.every(a => a.marks != null); return { papers: r, paperMax: b ? c : null, institute: e.find(a => a.institute_name)?.institute_name ?? null } }

function je(e, c) { return e != null && e !== "" ? `${I(Number(e))} marks` : `${Number(c??0).toFixed(2)} WPM` }

function X(e, c) { const r = e.rank ? `${e.total} में से #${e.rank} rank पाई (${e.figure})` : `${e.figure} बनाए`; return `मैंने आज के ${e.examName} Live Typing Test में ${r}।
आप भी आज का Live Test free में दें:
${c}` }

function be(e) { return `https://wa.me/?text=${encodeURIComponent(e)}` } async function ve(e) { const b = document.createElement("canvas");
  b.width = 1080, b.height = 1080; const a = b.getContext("2d"); if (!a) throw new Error("This device cannot draw the image."); const E = t => { try { return getComputedStyle(document.body).getPropertyValue(t).trim() } catch { return "" } },
    N = E("--font-devanagari") || '"Noto Sans Devanagari"',
    f = [E("--font-bricolage"), N, '"Segoe UI"', "Arial", "sans-serif"].filter(Boolean).join(", "),
    C = [E("--font-mukta"), N, '"Segoe UI"', "Arial", "sans-serif"].filter(Boolean).join(", "),
    s = (t, o, n = C) => `${t} ${o}px ${n}`; try { await Promise.all([600, 700, 800].flatMap(t => [document.fonts.load(s(t, 40, f), "Aa1#"), document.fonts.load(s(t, 40), "Aa हिंदी")])), await document.fonts.ready } catch {} const U = t => new Promise((o, n) => { const h = new Image;
    h.onload = () => o(h), h.onerror = n, h.src = t }); let v = null; for (const t of ["/logo.png", "./fonts/typingkarle_logo.png"]) try { v = await U(t); break } catch {}
  let p = null; try { p = (await ue(async () => { const { default: o } = await import("./index-Bmez8QEm.js").then(n => n.b); return { default: o } }, __vite__mapDeps([0, 1, 2]), import.meta.url)).default.create(Q(e.examSlug, "image"), { errorCorrectionLevel: "L" }).modules } catch {} const w = "#0A1024",
    k = "#6B7280",
    T = "#E5E7EB",
    V = "#F5F7FB",
    d = "#1a56db",
    m = "#FF5722",
    $ = "#0F9D58",
    S = "#DC2626",
    i = (t, o, n, h, L, y = "left", F = 952) => { a.font = h, a.fillStyle = L, a.textAlign = y, a.textBaseline = "alphabetic"; let x = t; for (; a.measureText(x).width > F && x.length > 4;) x = `${x.slice(0,-2).replace(/[\s·…]+$/,"")}…`; return a.fillText(x, o, n), a.measureText(x).width },
    J = (t, o) => (a.font = o, a.measureText(t).width),
    W = (t, o, n, h, L, y) => { a.beginPath(), a.roundRect(t, o, n, h, L), a.fillStyle = y, a.fill() }; if (a.fillStyle = "#ffffff", a.fillRect(0, 0, 1080, 1080), a.fillStyle = d, a.fillRect(0, 0, 1080, 12), v) { const t = v.naturalWidth / 1080;
    a.drawImage(v, 170 * t, 210 * t, 740 * t, 640 * t, 64, 52, 74, 64) } i("TypingKarle", 64 + (v ? 90 : 0), 100, s(800, 44, f), d), i("LIVE TYPING TEST", 1016, 76, s(800, 22), m, "right"), i(e.dateLabel, 1016, 114, s(800, 36, f), w, "right"), a.fillStyle = T, a.fillRect(64, 152, 952, 2); const u = (e.papers ?? []).slice().sort((t, o) => t.language === o.language ? 0 : t.language === "hindi" ? -1 : 1),
    q = e.paperMax != null && u.length > 0 && u.every(t => t.marks != null),
    _ = u.length > 0 && u.every(t => t.qualified != null) ? u.every(t => t.qualified) : null,
    g = []; if (g.push(["रैंक · RANK", e.rank ? `#${e.rank}` : "—", e.rank ? `/ ${e.total}` : "", m]), u.length > 1) { const t = q ? u.reduce((o, n) => o + (n.marks ?? 0), 0) : null;
    g.push(t != null ? ["कुल अंक · TOTAL MARKS", I(t), `/ ${(e.paperMax??0)*u.length}`, d] : ["SCORE", e.figure, "", d]) } else if (u.length === 1) { const t = u[0];
    q && g.push(["अंक · MARKS", I(t.marks ?? 0), `/ ${e.paperMax}`, d]), g.push(["नेट स्पीड · NET SPEED", t.netWpm != null ? t.netWpm.toFixed(2) : "—", "WPM", w]), g.push(["शुद्धता · ACCURACY", t.accuracy != null ? `${I(t.accuracy)}%` : "—", "", $]) } else g.push(["SCORE", e.figure, "", d]); const A = 20,
    B = 952,
    j = g.length === 3 ? 3 : Math.min(2, g.length),
    D = Math.ceil(g.length / j),
    R = D > 1 ? 150 : 176,
    ce = u.length > 1 ? 54 + u.length * 64 : 0,
    de = 290 + (e.institute ? 46 : 0) + (_ != null ? 70 : 0) + 40 + D * R + (D - 1) * A + ce,
    me = Math.max(0, Math.round((828 - de - 36) / 2));
  a.save(), a.translate(0, me); const Z = u.map(t => t.language === "hindi" ? "Hindi" : "English").join(" + ");
  i(Z ? `${e.examName} · ${Z}` : e.examName, 64, 214, s(800, 34, f), d); const ee = e.name || "Today’s result"; let O = 62; for (; O > 42 && J(ee, s(800, O, f)) > 952;) O -= 4;
  i(ee, 64, 290, s(800, O, f), w); let M = 290; if (e.institute && (M += 46, i(e.institute, 64, M, s(600, 30), k)), _ != null) { const t = _ ? "QUALIFIED · उत्तीर्ण" : "NOT QUALIFIED · अनुत्तीर्ण",
      o = s(800, 22),
      n = J(t, o) + 44;
    M += 26, W(64, M, n, 44, 22, _ ? "#E7F6EE" : "#FDECEC"), i(t, 86, M + 30, o, _ ? $ : S), M += 44 } const te = M + 40; if (g.forEach(([t, o, n, h], L) => { const y = (B - A * (j - 1)) / j,
        F = 64 + L % j * (y + A),
        x = te + Math.floor(L / j) * (R + A);
      W(F, x, y, R, 24, V), i(t, F + 28, x + R / 2 - 22, s(700, 22), k, "left", y - 56); const ne = x + R / 2 + 44,
        oe = i(o, F + 28, ne, s(800, j === 3 ? 56 : 62, f), h, "left", y - 56);
      n && i(n, F + 28 + oe + 8, ne, s(700, 26), k, "left", y - 64 - oe) }), u.length > 1) { let t = te + D * R + (D - 1) * A + 20; const o = [484, 764, 64 + B];
    [q ? `अंक /${e.paperMax}` : "", "नेट स्पीड · Net speed", "शुद्धता · Accuracy"].forEach((n, h) => { n && i(n, o[h], t + 22, s(700, 20), k, "right") }), t += 34; for (const n of u) a.fillStyle = T, a.fillRect(64, t, B, 2), i(n.language === "hindi" ? "हिंदी" : "English", 64, t + 46, s(800, 28), w), q && i(I(n.marks ?? 0), o[0], t + 46, s(800, 30, f), d, "right"), i(n.netWpm != null ? `${n.netWpm.toFixed(2)} WPM` : "—", o[1], t + 46, s(800, 30, f), w, "right"), i(n.accuracy != null ? `${I(n.accuracy)}%` : "—", o[2], t + 46, s(800, 30, f), $, "right"), t += 64 } a.restore(); const P = 828;
  W(64, P, B, 196, 28, "#EEF3FF"); const z = 156,
    G = 996 - z,
    ae = P + 20; if (p) { W(G - 10, ae - 10, z + 20, z + 20, 14, "#ffffff"); const t = z / p.size;
    a.fillStyle = w; for (let o = 0; o < p.size; o++)
      for (let n = 0; n < p.size; n++) p.data[o * p.size + n] && a.fillRect(G + n * t, ae + o * t, Math.ceil(t), Math.ceil(t)) } const H = (p ? G - 30 : 984) - 96; return i("आप भी आज का Live Test free में दें", 96, P + 66, s(800, 34), w, "left", H), i("typingwale.com/live-typing-test", 96, P + 116, s(800, 30, f), d, "left", H), i(p ? "रोज़ सुबह 7 से रात 11 बजे · QR स्कैन करें" : "रोज़ सुबह 7 से रात 11 बजे", 96, P + 160, s(600, 26), k, "left", H), await new Promise((t, o) => b.toBlob(n => n ? t(n) : o(new Error("Could not make the image.")), "image/png")) }

function ie(e) { const c = r => r.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return `typingwale-${c(e.examName)}-${c(e.dateLabel)}.png` }

function Re({ result: e, onClose: c }) { const [r, b] = K.useState(null), [a, E] = K.useState(""), [N, f] = K.useState(""), C = r ? new File([r.blob], ie(e), { type: "image/png" }) : null, s = !!C && typeof navigator < "u" && !!navigator.canShare?.({ files: [C] }), U = typeof window < "u" && "ClipboardItem" in window && !!navigator.clipboard?.write;
  K.useEffect(() => { let m = "";
    ve(e).then(S => { m = URL.createObjectURL(S), b({ blob: S, url: m }) }).catch(S => E(S.message)); const $ = S => { S.key === "Escape" && c() }; return window.addEventListener("keydown", $), () => { window.removeEventListener("keydown", $), m && URL.revokeObjectURL(m) } }, []); const v = m => { f(m), setTimeout(() => f(""), 2e3) },
    p = () => window.open(be(X(e, Q(e.examSlug, "whatsapp"))), "_blank", "noopener"),
    w = async () => { if (C) try { await navigator.share({ files: [C], text: X(e, Q(e.examSlug, "native")) }) } catch {} }, k = async () => { if (r) try { await navigator.clipboard.write([new ClipboardItem({ "image/png": r.blob })]), v("image") } catch { E("Could not copy the image. Download it instead.") } }, T = () => { if (!r) return; const m = document.createElement("a");
      m.href = r.url, m.download = ie(e), m.click() }, V = async () => { try { await navigator.clipboard.writeText(X(e, Q(e.examSlug, "copy"))), v("link") } catch { E("Could not copy.") } }, d = "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold"; return fe.createPortal(l.jsx("div", { className: "fixed inset-0 z-[210] flex items-center justify-center bg-black/50 p-4", onClick: c, children: l.jsxs("div", { className: "relative max-h-[92vh] w-full max-w-sm overflow-y-auto rounded-2xl bg-background p-5 text-foreground shadow-xl", onClick: m => m.stopPropagation(), children: [l.jsx("button", { onClick: c, "aria-label": "Close", className: "absolute right-3 top-3 cursor-pointer rounded p-1 text-muted-foreground hover:bg-muted", children: l.jsx(he, { className: "h-4 w-4" }) }), l.jsxs("h2", { className: "mb-1 flex items-center gap-2 text-lg font-extrabold", children: [l.jsx(se, { className: "h-5 w-5 text-primary" }), " Share your rank"] }), l.jsxs("p", { className: "mb-3 text-sm text-muted-foreground", children: ["Your friends get a link to today's ", e.examName, " live test."] }), l.jsx("div", { className: "mb-4 overflow-hidden rounded-xl border bg-muted/40", children: r ? l.jsx("img", { src: r.url, alt: `Rank card: ${e.examName}`, className: "block w-full" }) : l.jsx("div", { className: "flex aspect-square items-center justify-center text-muted-foreground", children: l.jsx(pe, { className: "h-6 w-6 animate-spin" }) }) }), a && l.jsx("p", { className: "mb-3 text-sm text-destructive", children: a }), l.jsxs("div", { className: "space-y-2", children: [l.jsxs("button", { onClick: p, className: `${d} bg-[#25D366] text-white hover:opacity-90`, children: [l.jsx(se, { className: "h-4 w-4" }), " Share on WhatsApp"] }), s && l.jsxs("button", { onClick: w, className: `${d} bg-primary text-primary-foreground hover:opacity-90`, children: [l.jsx(re, { className: "h-4 w-4" }), " Share the image"] }), l.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [U && !s ? l.jsxs("button", { onClick: k, disabled: !r, className: `${d} border hover:border-primary disabled:opacity-50`, children: [N === "image" ? l.jsx(le, { className: "h-4 w-4 text-[#0F9D58]" }) : l.jsx(re, { className: "h-4 w-4" }), " ", N === "image" ? "Copied" : "Copy image"] }) : l.jsxs("button", { onClick: T, disabled: !r, className: `${d} border hover:border-primary disabled:opacity-50`, children: [l.jsx(ge, { className: "h-4 w-4" }), " Download"] }), l.jsxs("button", { onClick: V, className: `${d} border hover:border-primary`, children: [N === "link" ? l.jsx(le, { className: "h-4 w-4 text-[#0F9D58]" }) : l.jsx(xe, { className: "h-4 w-4" }), " ", N === "link" ? "Copied" : "Copy link"] })] }), U && !s && l.jsx("button", { onClick: T, disabled: !r, className: "w-full cursor-pointer text-center text-xs font-bold text-muted-foreground hover:underline", children: "Download the image" })] })] }) }), document.body) }
export { Re as S, je as a, $e as s };
