function b() { return '"Noto Sans Devanagari", Mangal, sans-serif' }

function v(e) { return e.devanagari ? b() : 'system-ui, -apple-system, "Segoe UI", sans-serif' }

function D(e, i, t, n, a, o) { e.beginPath(), e.moveTo(i + o, t), e.arcTo(i + n, t, i + n, t + a, o), e.arcTo(i + n, t + a, i, t + a, o), e.arcTo(i, t + a, i, t, o), e.arcTo(i, t, i + n, t, o), e.closePath() }

function w(e, i, t, n) { const a = i.split(/\s+/).filter(Boolean),
    o = []; let r = ""; if (a.length === 1 && e.measureText(a[0]).width > t) return [u(e, a[0], t)]; for (const c of a) { const l = r ? r + " " + c : c; if (e.measureText(l).width > t && r) { if (o.push(r), r = c, o.length === n) return o[n - 1] = u(e, o[n - 1], t), o } else r = l } return r && (o.length < n ? o.push(r) : o.length && (o[o.length - 1] = u(e, o[o.length - 1], t))), o.filter(Boolean).slice(0, n) }

function A(e, i, t) { return e.measureText(i).width <= t ? i : u(e, i, t) }

function u(e, i, t) { let n = i; for (; n.length > 1 && e.measureText(n + "…").width > t;) n = n.slice(0, -1); return n + "…" }

function x(e) { const i = document.createElement("canvas");
  i.width = 1080, i.height = 1440; const t = i.getContext("2d"); if (!t) throw new Error("no 2d context"); const n = v(e);
  t.fillStyle = "#FFFFFF", t.fillRect(0, 0, 1080, 1440), t.save(), t.translate(1080 / 2, 1440 * .46), t.rotate(-24 * Math.PI / 180), t.fillStyle = "rgba(26, 86, 219, 0.042)", t.font = "800 148px " + n; const a = "TypingKarle";
  t.fillText(a, -t.measureText(a).width / 2, 0), t.restore(), t.fillStyle = "#1a56db", t.fillRect(0, 0, 1080, 14), t.fillStyle = "#1a56db", t.font = "800 34px " + n, t.fillText("TypingKarle", 84, 108), t.fillStyle = "#9CA3AF", t.font = "500 26px " + n, t.fillText("typingwale.com", 996 - t.measureText("typingwale.com").width, 108), e.candidate && (t.fillStyle = "#6B7280", t.font = "600 25px " + n, t.fillText(A(t, e.candidate, 912), 84, 148)), t.fillStyle = "#111827", t.font = "800 52px " + n; let o = e.candidate ? 232 : 210; for (const l of w(t, e.title, 912, 2)) t.fillText(l, 84, o), o += 64;
  t.fillStyle = "#6B7280", t.font = "500 27px " + n; for (const l of w(t, e.subtitle, 912, 2)) t.fillText(l, 84, o), o += 38;
  o = 452, t.fillStyle = "#111827", t.font = "800 150px " + n, t.fillText(e.hero.value, 84, o + 110); const r = t.measureText(e.hero.value).width; if (e.hero.unit && (t.fillStyle = "#6B7280", t.font = "700 44px " + n, t.fillText(e.hero.unit, 84 + r + 18, o + 110)), t.fillStyle = "#6B7280", t.font = "500 28px " + n, t.fillText(e.hero.label, 84, o + 158), e.badge) { t.font = "700 32px " + n; const l = t.measureText(e.badge.text).width,
      s = 996 - l - 56;
    t.fillStyle = e.badge.good ? "#DCFCE7" : "#FEE2E2", D(t, s, o + 40, l + 56, 68, 34), t.fill(), t.fillStyle = e.badge.good ? "#15803D" : "#B91C1C", t.fillText(e.badge.text, s + 28, o + 84) } o = 690; const c = e.rows.length > 0 ? Math.min(84, Math.max(56, 648 / e.rows.length)) : 0; for (const l of e.rows) { t.strokeStyle = "#F3F4F6", t.lineWidth = 2, t.beginPath(), t.moveTo(84, o), t.lineTo(996, o), t.stroke(), o += c * .62, t.fillStyle = "#374151", t.font = "600 30px " + n, t.fillText(l.label, 84, o), t.fillStyle = "#111827", t.font = "700 34px " + n; const s = t.measureText(l.value).width; if (l.note) { t.font = "500 26px " + n; const d = t.measureText(l.note).width;
      t.fillStyle = "#6B7280", t.fillText(l.note, 996 - d, o), t.fillStyle = "#111827", t.font = "700 34px " + n, t.fillText(l.value, 996 - d - 16 - s, o) } else t.fillText(l.value, 996 - s, o);
    o += c * .38 } return t.strokeStyle = "#F3F4F6", t.lineWidth = 2, t.beginPath(), t.moveTo(84, o), t.lineTo(996, o), t.stroke(), t.fillStyle = "#9CA3AF", t.font = "500 24px " + n, t.fillText("Practice free at typingwale.com: 40+ government typing exams", 84, 1384), i }

function O(e, i, t) { const n = new TextEncoder,
    a = [],
    o = []; let r = 0; const c = f => { a.push(f), r += f.length },
    l = f => c(n.encode(f)),
    s = f => { o[f] = r },
    d = 72 / 150,
    p = (i * d).toFixed(2),
    g = (t * d).toFixed(2),
    y = "q " + p + " 0 0 " + g + ` 0 0 cm /Im0 Do Q
`;
  l(`%PDF-1.4
`), s(1), l(`1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
`), s(2), l(`2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
`), s(3), l(`3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ` + p + " " + g + `] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>
endobj
`), s(4), l(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ` + i + " /Height " + t + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + e.length + ` >>
stream
`), c(e), l(`
endstream
endobj
`), s(5), l(`5 0 obj
<< /Length ` + y.length + ` >>
stream
` + y + `endstream
endobj
`); const R = r; let m = `xref
0 6
0000000000 65535 f 
`; for (let f = 1; f <= 5; f++) m += String(o[f]).padStart(10, "0") + ` 00000 n 
`;
  l(m), l(`trailer
<< /Size 6 /Root 1 0 R >>
startxref
` + R + `
%%EOF
`); const T = new Uint8Array(r); let h = 0; for (const f of a) T.set(f, h), h += f.length; return T }

function F(e) { const i = atob(e.slice(e.indexOf(",") + 1)),
    t = new Uint8Array(i.length); for (let n = 0; n < i.length; n++) t[n] = i.charCodeAt(n); return t } async function S(e) { if (!(typeof document > "u" || !document.fonts)) try { e.devanagari && await Promise.all(["500 30px ", "700 34px ", "800 52px ", "800 150px "].map(i => document.fonts.load(i + b(), "क्ष अ"))), await document.fonts.ready } catch {} } async function W(e) { await S(e); const i = x(e),
    t = F(i.toDataURL("image/jpeg", .92)),
    n = O(t, i.width, i.height); return new Blob([n], { type: "application/pdf" }) } async function P(e) { await S(e); const i = x(e); return await new Promise((t, n) => { i.toBlob(a => a ? t(a) : n(new Error("canvas.toBlob returned null")), "image/png") }) } async function j(e, i, t) { const n = await P(e),
    a = new File([n], i, { type: "image/png" }); if (typeof navigator < "u" && navigator.canShare?.({ files: [a] })) { const c = t && navigator.canShare?.({ files: [a], text: t }); try { return await navigator.share(c ? { files: [a], text: t, title: e.title } : { files: [a], title: e.title }), "shared" } catch (l) { if (l instanceof DOMException && l.name === "AbortError") return "cancelled" } } const o = URL.createObjectURL(n),
    r = document.createElement("a"); return r.href = o, r.download = i, r.click(), setTimeout(() => URL.revokeObjectURL(o), 1e4), "downloaded" } async function U(e, i, t) { const n = await W(e),
    a = new File([n], i, { type: "application/pdf" }); if (typeof navigator < "u" && navigator.canShare?.({ files: [a] })) { const c = t && navigator.canShare?.({ files: [a], text: t }); try { return await navigator.share(c ? { files: [a], text: t, title: e.title } : { files: [a], title: e.title }), "shared" } catch (l) { if (l instanceof DOMException && l.name === "AbortError") return "cancelled" } } const o = URL.createObjectURL(n),
    r = document.createElement("a"); return r.href = o, r.download = i, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e4), "downloaded" } async function B(e) { const i = await P(e),
    t = URL.createObjectURL(i),
    n = window.open("", "_blank"); if (!n) return URL.revokeObjectURL(t), "blocked";
  n.document.write(`<!doctype html><title>${e.title}</title><style>html,body{margin:0}img{width:100%;display:block}@media print{@page{margin:12mm}}</style><img src="${t}" alt="">`), n.document.close(); const a = n.document.querySelector("img"),
    o = () => { n.focus(), n.print(), n.close(), URL.revokeObjectURL(t) }; return a && !a.complete ? a.onload = o : setTimeout(o, 150), "printed" }
export { P as buildScoreSheetImage, W as buildScoreSheetPdf, x as drawScoreCard, O as jpegToPdf, B as printScoreSheet, j as shareScoreImage, U as shareScoreSheet };
