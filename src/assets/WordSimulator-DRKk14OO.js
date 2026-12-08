import { r as jg, w as ir, a as v, j as u } from "./typing-engine-DEiMlmIA.js";
import { da as Og, db as Ef, dc as Rg } from "./index-Bmez8QEm.js";
import { b as _t, c as jn, D as wo, n as Da, F as jf, P as Wn, o as Oc, M as Us, t as Jo } from "./papers-aSw_kUGF.js";
import { s as sn, D as Rt, F as Y, M as ge, a as or, b as fr, G as Be, B as X, C as Go, I as Z, S as Ks, c as Yo, H as Lg, d as Rc, e as qs, i as Lc } from "./ui-DtCit2Ja.js";
import { I as F } from "./PaperRunner-BtjAKFZA.js";
import "./history-ODVpfFYa.js";
import "./type-CyG9wMQy.js";
import "./pencil-C0nyNgKU.js";
import "./image-CWNfcL93.js";
import "./circle-x-CKRjLHgu.js";
import "./lock-Cf97PMMX.js";
import "./lightbulb-CeYfoZQA.js";
import "./list-checks-CXGcw9Xx.js";
import "./timer-BCWkNn2c.js";
import "./chevron-down-D9RBnLCv.js";
import "./chevron-left-DNsM8Lhm.js";
import "./arrow-left-3RzU7e3L.js";
import "./minus-DFPUkPjm.js";
import "./save-CVYacbXf.js";
import "./search-AH_8ZA7P.js";
import "./highlighter-Bg-CFiC6.js";
import "./text-align-start-CGlzYNKh.js";
var Dc = Object.defineProperty,
  Dg = (t, e) => { let n = {}; for (var r in t) Dc(n, r, { get: t[r], enumerable: !0 }); return Dc(n, Symbol.toStringTag, { value: "Module" }), n };

function tt(t) { this.content = t } tt.prototype = { constructor: tt, find: function(t) { for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === t) return e; return -1 }, get: function(t) { var e = this.find(t); return e == -1 ? void 0 : this.content[e + 1] }, update: function(t, e, n) { var r = n && n != t ? this.remove(n) : this,
      s = r.find(t),
      i = r.content.slice(); return s == -1 ? i.push(n || t, e) : (i[s + 1] = e, n && (i[s] = n)), new tt(i) }, remove: function(t) { var e = this.find(t); if (e == -1) return this; var n = this.content.slice(); return n.splice(e, 2), new tt(n) }, addToStart: function(t, e) { return new tt([t, e].concat(this.remove(t).content)) }, addToEnd: function(t, e) { var n = this.remove(t).content.slice(); return n.push(t, e), new tt(n) }, addBefore: function(t, e, n) { var r = this.remove(e),
      s = r.content.slice(),
      i = r.find(t); return s.splice(i == -1 ? s.length : i, 0, e, n), new tt(s) }, forEach: function(t) { for (var e = 0; e < this.content.length; e += 2) t(this.content[e], this.content[e + 1]) }, prepend: function(t) { return t = tt.from(t), t.size ? new tt(t.content.concat(this.subtract(t).content)) : this }, append: function(t) { return t = tt.from(t), t.size ? new tt(this.subtract(t).content.concat(t.content)) : this }, subtract: function(t) { var e = this;
    t = tt.from(t); for (var n = 0; n < t.content.length; n += 2) e = e.remove(t.content[n]); return e }, toObject: function() { var t = {}; return this.forEach(function(e, n) { t[e] = n }), t }, get size() { return this.content.length >> 1 } };
tt.from = function(t) { if (t instanceof tt) return t; var e = []; if (t)
    for (var n in t) e.push(n, t[n]); return new tt(e) };

function Of(t, e, n) { for (let r = 0;; r++) { if (r == t.childCount || r == e.childCount) return t.childCount == e.childCount ? null : n; let s = t.child(r),
      i = e.child(r); if (s == i) { n += s.nodeSize; continue } if (!s.sameMarkup(i)) return n; if (s.isText && s.text != i.text) { let o = s.text,
        l = i.text,
        a = 0; for (; o[a] == l[a]; a++) n++; return a && a < o.length && a < l.length && Df(o.charCodeAt(a - 1)) && Lf(o.charCodeAt(a)) && n--, n } if (s.content.size || i.content.size) { let o = Of(s.content, i.content, n + 1); if (o != null) return o } n += s.nodeSize } }

function Rf(t, e, n, r) { for (let s = t.childCount, i = e.childCount;;) { if (s == 0 || i == 0) return s == i ? null : { a: n, b: r }; let o = t.child(--s),
      l = e.child(--i),
      a = o.nodeSize; if (o == l) { n -= a, r -= a; continue } if (!o.sameMarkup(l)) return { a: n, b: r }; if (o.isText && o.text != l.text) { let c = o.text,
        d = l.text,
        f = c.length,
        h = d.length; for (; f > 0 && h > 0 && c[f - 1] == d[h - 1];) f--, h--, n--, r--; return f && h && f < c.length && Df(c.charCodeAt(f - 1)) && Lf(c.charCodeAt(f)) && (n++, r++), { a: n, b: r } } if (o.content.size || l.content.size) { let c = Rf(o.content, l.content, n - 1, r - 1); if (c) return c } n -= a, r -= a } }

function Lf(t) { return t >= 56320 && t < 57344 }

function Df(t) { return t >= 55296 && t < 56320 } class A { constructor(e, n) { if (this.content = e, this.size = n || 0, n == null)
      for (let r = 0; r < e.length; r++) this.size += e[r].nodeSize } nodesBetween(e, n, r, s = 0, i) { for (let o = 0, l = 0; l < n; o++) { let a = this.content[o],
        c = l + a.nodeSize; if (c > e && r(a, s + l, i || null, o) !== !1 && a.content.size) { let d = l + 1;
        a.nodesBetween(Math.max(0, e - d), Math.min(a.content.size, n - d), r, s + d) } l = c } } descendants(e) { this.nodesBetween(0, this.size, e) } textBetween(e, n, r, s) { let i = "",
      o = !0; return this.nodesBetween(e, n, (l, a) => { let c = l.isText ? l.text.slice(Math.max(e, a) - a, n - a) : l.isLeaf ? s ? typeof s == "function" ? s(l) : s : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
      l.isBlock && (l.isLeaf && c || l.isTextblock) && r && (o ? o = !1 : i += r), i += c }, 0), i } append(e) { if (!e.size) return this; if (!this.size) return e; let n = this.lastChild,
      r = e.firstChild,
      s = this.content.slice(),
      i = 0; for (n.isText && n.sameMarkup(r) && (s[s.length - 1] = n.withText(n.text + r.text), i = 1); i < e.content.length; i++) s.push(e.content[i]); return new A(s, this.size + e.size) } cut(e, n = this.size) { if (e == 0 && n == this.size) return this; let r = [],
      s = 0; if (n > e)
      for (let i = 0, o = 0; o < n; i++) { let l = this.content[i],
          a = o + l.nodeSize;
        a > e && ((o < e || a > n) && (l.isText ? l = l.cut(Math.max(0, e - o), Math.min(l.text.length, n - o)) : l = l.cut(Math.max(0, e - o - 1), Math.min(l.content.size, n - o - 1))), r.push(l), s += l.nodeSize), o = a }
    return new A(r, s) } cutByIndex(e, n) { return e == n ? A.empty : e == 0 && n == this.content.length ? this : new A(this.content.slice(e, n)) } replaceChild(e, n) { let r = this.content[e]; if (r == n) return this; let s = this.content.slice(),
      i = this.size + n.nodeSize - r.nodeSize; return s[e] = n, new A(s, i) } addToStart(e) { return new A([e].concat(this.content), this.size + e.nodeSize) } addToEnd(e) { return new A(this.content.concat(e), this.size + e.nodeSize) } eq(e) { if (this.content.length != e.content.length) return !1; for (let n = 0; n < this.content.length; n++)
      if (!this.content[n].eq(e.content[n])) return !1; return !0 } get firstChild() { return this.content.length ? this.content[0] : null } get lastChild() { return this.content.length ? this.content[this.content.length - 1] : null } get childCount() { return this.content.length } child(e) { let n = this.content[e]; if (!n) throw new RangeError("Index " + e + " out of range for " + this); return n } maybeChild(e) { return this.content[e] || null } forEach(e) { for (let n = 0, r = 0; n < this.content.length; n++) { let s = this.content[n];
      e(s, r, n), r += s.nodeSize } } findDiffStart(e, n = 0) { return Of(this, e, n) } findDiffEnd(e, n = this.size, r = e.size) { return Rf(this, e, n, r) } findIndex(e) { if (e == 0) return Js(0, e); if (e == this.size) return Js(this.content.length, e); if (e > this.size || e < 0) throw new RangeError(`Position ${e} outside of fragment (${this})`); for (let n = 0, r = 0;; n++) { let s = this.child(n),
        i = r + s.nodeSize; if (i >= e) return i == e ? Js(n + 1, i) : Js(n, r);
      r = i } } toString() { return "<" + this.toStringInner() + ">" } toStringInner() { return this.content.join(", ") } toJSON() { return this.content.length ? this.content.map(e => e.toJSON()) : null } static fromJSON(e, n) { if (!n) return A.empty; if (!Array.isArray(n)) throw new RangeError("Invalid input for Fragment.fromJSON"); return A.fromArray(n.map(e.nodeFromJSON)) } static fromArray(e) { if (!e.length) return A.empty; let n, r = 0; for (let s = 0; s < e.length; s++) { let i = e[s];
      r += i.nodeSize, s && i.isText && e[s - 1].sameMarkup(i) ? (n || (n = e.slice(0, s)), n[n.length - 1] = i.withText(n[n.length - 1].text + i.text)) : n && n.push(i) } return new A(n || e, r) } static from(e) { if (!e) return A.empty; if (e instanceof A) return e; if (Array.isArray(e)) return this.fromArray(e); if (e.attrs) return new A([e], e.nodeSize); throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : "")) } } A.empty = new A([], 0);
const Xo = { index: 0, offset: 0 };

function Js(t, e) { return Xo.index = t, Xo.offset = e, Xo }

function Ti(t, e) { if (t === e) return !0; if (!(t && typeof t == "object") || !(e && typeof e == "object")) return !1; let n = Array.isArray(t); if (Array.isArray(e) != n) return !1; if (n) { if (t.length != e.length) return !1; for (let r = 0; r < t.length; r++)
      if (!Ti(t[r], e[r])) return !1 } else { for (let r in t)
      if (!(r in e) || !Ti(t[r], e[r])) return !1; for (let r in e)
      if (!(r in t)) return !1 } return !0 }
let be = class Ll { constructor(e, n) { this.type = e, this.attrs = n } addToSet(e) { let n, r = !1; for (let s = 0; s < e.length; s++) { let i = e[s]; if (this.eq(i)) return e; if (this.type.excludes(i.type)) n || (n = e.slice(0, s));
      else { if (i.type.excludes(this.type)) return e;!r && i.type.rank > this.type.rank && (n || (n = e.slice(0, s)), n.push(this), r = !0), n && n.push(i) } } return n || (n = e.slice()), r || n.push(this), n } removeFromSet(e) { for (let n = 0; n < e.length; n++)
      if (this.eq(e[n])) return e.slice(0, n).concat(e.slice(n + 1)); return e } isInSet(e) { for (let n = 0; n < e.length; n++)
      if (this.eq(e[n])) return !0; return !1 } eq(e) { return this == e || this.type == e.type && Ti(this.attrs, e.attrs) } toJSON() { let e = { type: this.type.name }; for (let n in this.attrs) { e.attrs = this.attrs; break } return e } static fromJSON(e, n) { if (!n) throw new RangeError("Invalid input for Mark.fromJSON"); let r = e.marks[n.type]; if (!r) throw new RangeError(`There is no mark type ${n.type} in this schema`); return r.create(n.attrs) } static sameSet(e, n) { if (e == n) return !0; if (e.length != n.length) return !1; for (let r = 0; r < e.length; r++)
      if (!e[r].eq(n[r])) return !1; return !0 } static setFrom(e) { if (!e || Array.isArray(e) && e.length == 0) return Ll.none; if (e instanceof Ll) return [e]; let n = e.slice(); return n.sort((r, s) => r.type.rank - s.type.rank), n } };
be.none = [];
class ks extends Error {} class $ { constructor(e, n, r) { this.content = e, this.openStart = n, this.openEnd = r } get size() { return this.content.size - this.openStart - this.openEnd } insertAt(e, n) { let r = Pf(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1); return r && new $(r, this.openStart, this.openEnd) } removeBetween(e, n) { return new $(If(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd) } eq(e) { return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd } toString() { return this.content + "(" + this.openStart + "," + this.openEnd + ")" } toJSON() { if (!this.content.size) return null; let e = { content: this.content.toJSON() }; return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e } static fromJSON(e, n) { if (!n) return $.empty; let r = n.openStart || 0,
      s = n.openEnd || 0; if (typeof r != "number" || typeof s != "number") throw new RangeError("Invalid input for Slice.fromJSON"); return new $(A.fromJSON(e, n.content), r, s) } static maxOpen(e, n = !0) { let r = 0,
      s = 0; for (let i = e.firstChild; i && !i.isLeaf && (n || !i.type.spec.isolating); i = i.firstChild) r++; for (let i = e.lastChild; i && !i.isLeaf && (n || !i.type.spec.isolating); i = i.lastChild) s++; return new $(e, r, s) } } $.empty = new $(A.empty, 0, 0);

function If(t, e, n) { let { index: r, offset: s } = t.findIndex(e), i = t.maybeChild(r), { index: o, offset: l } = t.findIndex(n); if (s == e || i.isText) { if (l != n && !t.child(o).isText) throw new RangeError("Removing non-flat range"); return t.cut(0, e).append(t.cut(n)) } if (r != o) throw new RangeError("Removing non-flat range"); return t.replaceChild(r, i.copy(If(i.content, e - s - 1, n - s - 1))) }

function Pf(t, e, n, r, s, i) { let { index: o, offset: l } = t.findIndex(e), a = t.maybeChild(o); if (l == e || a.isText) return i && r <= 0 && s <= 0 && !i.canReplace(o, o, n) ? null : t.cut(0, e).append(n).append(t.cut(e)); let c = Pf(a.content, e - l - 1, n, o == 0 ? r - 1 : 0, o == t.childCount - 1 ? s - 1 : 0, a); return c && t.replaceChild(o, a.copy(c)) }

function Ig(t, e, n) { if (n.openStart > t.depth) throw new ks("Inserted content deeper than insertion position"); if (t.depth - n.openStart != e.depth - n.openEnd) throw new ks("Inconsistent open depths"); return $f(t, e, n, 0) }

function $f(t, e, n, r) { let s = t.index(r),
    i = t.node(r); if (s == e.index(r) && r < t.depth - n.openStart) { let o = $f(t, e, n, r + 1); return i.copy(i.content.replaceChild(s, o)) } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) { let o = t.parent,
        l = o.content; return er(o, l.cut(0, t.parentOffset).append(n.content).append(l.cut(e.parentOffset))) } else { let { start: o, end: l } = Pg(n, t); return er(i, zf(t, o, l, e, r)) } else return er(i, Ai(t, e, r)) }

function Bf(t, e) { if (!e.type.compatibleContent(t.type)) throw new ks("Cannot join " + e.type.name + " onto " + t.type.name) }

function Dl(t, e, n) { let r = t.node(n); return Bf(r, e.node(n)), r }

function Qn(t, e) { let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t) }

function is(t, e, n, r) { let s = (e || t).node(n),
    i = 0,
    o = e ? e.index(n) : s.childCount;
  t && (i = t.index(n), t.depth > n ? i++ : t.textOffset && (Qn(t.nodeAfter, r), i++)); for (let l = i; l < o; l++) Qn(s.child(l), r);
  e && e.depth == n && e.textOffset && Qn(e.nodeBefore, r) }

function er(t, e) { if (!t.type.validContent(e)) throw new ks("Invalid content for node " + t.type.name); return t.copy(e) }

function zf(t, e, n, r, s) { let i = t.depth > s && Dl(t, e, s + 1),
    o = r.depth > s && Dl(n, r, s + 1),
    l = []; return is(null, t, s, l), i && o && e.index(s) == n.index(s) ? (Bf(i, o), Qn(er(i, zf(t, e, n, r, s + 1)), l)) : (i && Qn(er(i, Ai(t, e, s + 1)), l), is(e, n, s, l), o && Qn(er(o, Ai(n, r, s + 1)), l)), is(r, null, s, l), new A(l) }

function Ai(t, e, n) { let r = []; if (is(null, t, n, r), t.depth > n) { let s = Dl(t, e, n + 1);
    Qn(er(s, Ai(t, e, n + 1)), r) } return is(e, null, n, r), new A(r) }

function Pg(t, e) { let n = e.depth - t.openStart,
    s = e.node(n).copy(t.content); for (let i = n - 1; i >= 0; i--) s = e.node(i).copy(A.from(s)); return { start: s.resolveNoCache(t.openStart + n), end: s.resolveNoCache(s.content.size - t.openEnd - n) } } class Ss { constructor(e, n, r) { this.pos = e, this.path = n, this.parentOffset = r, this.depth = n.length / 3 - 1 } resolveDepth(e) { return e == null ? this.depth : e < 0 ? this.depth + e : e } get parent() { return this.node(this.depth) } get doc() { return this.node(0) } node(e) { return this.path[this.resolveDepth(e) * 3] } index(e) { return this.path[this.resolveDepth(e) * 3 + 1] } indexAfter(e) { return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1) } start(e) { return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1 } end(e) { return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size } before(e) { if (e = this.resolveDepth(e), !e) throw new RangeError("There is no position before the top-level node"); return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] } after(e) { if (e = this.resolveDepth(e), !e) throw new RangeError("There is no position after the top-level node"); return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize } get textOffset() { return this.pos - this.path[this.path.length - 1] } get nodeAfter() { let e = this.parent,
      n = this.index(this.depth); if (n == e.childCount) return null; let r = this.pos - this.path[this.path.length - 1],
      s = e.child(n); return r ? e.child(n).cut(r) : s } get nodeBefore() { let e = this.index(this.depth),
      n = this.pos - this.path[this.path.length - 1]; return n ? this.parent.child(e).cut(0, n) : e == 0 ? null : this.parent.child(e - 1) } posAtIndex(e, n) { n = this.resolveDepth(n); let r = this.path[n * 3],
      s = n == 0 ? 0 : this.path[n * 3 - 1] + 1; for (let i = 0; i < e; i++) s += r.child(i).nodeSize; return s } marks() { let e = this.parent,
      n = this.index(); if (e.content.size == 0) return be.none; if (this.textOffset) return e.child(n).marks; let r = e.maybeChild(n - 1),
      s = e.maybeChild(n); if (!r) { let l = r;
      r = s, s = l } let i = r.marks; for (var o = 0; o < i.length; o++) i[o].type.spec.inclusive === !1 && (!s || !i[o].isInSet(s.marks)) && (i = i[o--].removeFromSet(i)); return i } marksAcross(e) { let n = this.parent.maybeChild(this.index()); if (!n || !n.isInline) return null; let r = n.marks,
      s = e.parent.maybeChild(e.index()); for (var i = 0; i < r.length; i++) r[i].type.spec.inclusive === !1 && (!s || !r[i].isInSet(s.marks)) && (r = r[i--].removeFromSet(r)); return r } sharedDepth(e) { for (let n = this.depth; n > 0; n--)
      if (this.start(n) <= e && this.end(n) >= e) return n; return 0 } blockRange(e = this, n) { if (e.pos < this.pos) return e.blockRange(this); for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--)
      if (e.pos <= this.end(r) && (!n || n(this.node(r)))) return new Ni(this, e, r); return null } sameParent(e) { return this.pos - this.parentOffset == e.pos - e.parentOffset } max(e) { return e.pos > this.pos ? e : this } min(e) { return e.pos < this.pos ? e : this } toString() { let e = ""; for (let n = 1; n <= this.depth; n++) e += (e ? "/" : "") + this.node(n).type.name + "_" + this.index(n - 1); return e + ":" + this.parentOffset } static resolve(e, n) { if (!(n >= 0 && n <= e.content.size)) throw new RangeError("Position " + n + " out of range"); let r = [],
      s = 0,
      i = n; for (let o = e;;) { let { index: l, offset: a } = o.content.findIndex(i), c = i - a; if (r.push(o, l, s + a), !c || (o = o.child(l), o.isText)) break;
      i = c - 1, s += a + 1 } return new Ss(n, r, i) } static resolveCached(e, n) { let r = Ic.get(e); if (r)
      for (let i = 0; i < r.elts.length; i++) { let o = r.elts[i]; if (o.pos == n) return o } else Ic.set(e, r = new $g); let s = r.elts[r.i] = Ss.resolve(e, n); return r.i = (r.i + 1) % Bg, s } } class $g { constructor() { this.elts = [], this.i = 0 } }
const Bg = 12,
  Ic = new WeakMap;
class Ni { constructor(e, n, r) { this.$from = e, this.$to = n, this.depth = r } get start() { return this.$from.before(this.depth + 1) } get end() { return this.$to.after(this.depth + 1) } get parent() { return this.$from.node(this.depth) } get startIndex() { return this.$from.index(this.depth) } get endIndex() { return this.$to.indexAfter(this.depth) } }
const zg = Object.create(null);
let tr = class Il { constructor(e, n, r, s = be.none) { this.type = e, this.attrs = n, this.marks = s, this.content = r || A.empty } get children() { return this.content.content } get nodeSize() { return this.isLeaf ? 1 : 2 + this.content.size } get childCount() { return this.content.childCount } child(e) { return this.content.child(e) } maybeChild(e) { return this.content.maybeChild(e) } forEach(e) { this.content.forEach(e) } nodesBetween(e, n, r, s = 0) { this.content.nodesBetween(e, n, r, s, this) } descendants(e) { this.nodesBetween(0, this.content.size, e) } get textContent() { return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "") } textBetween(e, n, r, s) { return this.content.textBetween(e, n, r, s) } get firstChild() { return this.content.firstChild } get lastChild() { return this.content.lastChild } eq(e) { return this == e || this.sameMarkup(e) && this.content.eq(e.content) } sameMarkup(e) { return this.hasMarkup(e.type, e.attrs, e.marks) } hasMarkup(e, n, r) { return this.type == e && Ti(this.attrs, n || e.defaultAttrs || zg) && be.sameSet(this.marks, r || be.none) } copy(e = null) { return e == this.content ? this : new Il(this.type, this.attrs, e, this.marks) } mark(e) { return e == this.marks ? this : new Il(this.type, this.attrs, this.content, e) } cut(e, n = this.content.size) { return e == 0 && n == this.content.size ? this : this.copy(this.content.cut(e, n)) } slice(e, n = this.content.size, r = !1) { if (e == n) return $.empty; let s = this.resolve(e),
      i = this.resolve(n),
      o = r ? 0 : s.sharedDepth(n),
      l = s.start(o),
      c = s.node(o).content.cut(s.pos - l, i.pos - l); return new $(c, s.depth - o, i.depth - o) } replace(e, n, r) { return Ig(this.resolve(e), this.resolve(n), r) } nodeAt(e) { for (let n = this;;) { let { index: r, offset: s } = n.content.findIndex(e); if (n = n.maybeChild(r), !n) return null; if (s == e || n.isText) return n;
      e -= s + 1 } } childAfter(e) { let { index: n, offset: r } = this.content.findIndex(e); return { node: this.content.maybeChild(n), index: n, offset: r } } childBefore(e) { if (e == 0) return { node: null, index: 0, offset: 0 }; let { index: n, offset: r } = this.content.findIndex(e); if (r < e) return { node: this.content.child(n), index: n, offset: r }; let s = this.content.child(n - 1); return { node: s, index: n - 1, offset: r - s.nodeSize } } resolve(e) { return Ss.resolveCached(this, e) } resolveNoCache(e) { return Ss.resolve(this, e) } rangeHasMark(e, n, r) { let s = !1; return n > e && this.nodesBetween(e, n, i => (r.isInSet(i.marks) && (s = !0), !s)), s } get isBlock() { return this.type.isBlock } get isTextblock() { return this.type.isTextblock } get inlineContent() { return this.type.inlineContent } get isInline() { return this.type.isInline } get isText() { return this.type.isText } get isLeaf() { return this.type.isLeaf } get isAtom() { return this.type.isAtom } toString() { if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this); let e = this.type.name; return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Ff(this.marks, e) } contentMatchAt(e) { let n = this.type.contentMatch.matchFragment(this.content, 0, e); if (!n) throw new Error("Called contentMatchAt on a node with invalid content"); return n } canReplace(e, n, r = A.empty, s = 0, i = r.childCount) { let o = this.contentMatchAt(e).matchFragment(r, s, i),
      l = o && o.matchFragment(this.content, n); if (!l || !l.validEnd) return !1; for (let a = s; a < i; a++)
      if (!this.type.allowsMarks(r.child(a).marks)) return !1; return !0 } canReplaceWith(e, n, r, s) { if (s && !this.type.allowsMarks(s)) return !1; let i = this.contentMatchAt(e).matchType(r),
      o = i && i.matchFragment(this.content, n); return o ? o.validEnd : !1 } canAppend(e) { return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type) } check() { this.type.checkContent(this.content), Pc(this.type.attrs, this.attrs, "node", this.type.name); let e = be.none; for (let n = 0; n < this.marks.length; n++) { let r = this.marks[n];
      Pc(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e) } if (!be.sameSet(e, this.marks)) throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map(n=>n.type.name)}`);
    this.content.forEach(n => n.check()) } toJSON() { let e = { type: this.type.name }; for (let n in this.attrs) { e.attrs = this.attrs; break } return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map(n => n.toJSON())), e } static fromJSON(e, n) { if (!n) throw new RangeError("Invalid input for Node.fromJSON"); let r; if (n.marks) { if (!Array.isArray(n.marks)) throw new RangeError("Invalid mark data for Node.fromJSON");
      r = n.marks.map(e.markFromJSON) } if (n.type == "text") { if (typeof n.text != "string") throw new RangeError("Invalid text node in JSON"); return e.text(n.text, r) } let s = A.fromJSON(e, n.content); return e.nodeType(n.type).create(n.attrs, s, r) } };
tr.prototype.text = void 0;
class Ei extends tr { constructor(e, n, r, s) { if (super(e, n, null, s), !r) throw new RangeError("Empty text nodes are not allowed");
    this.text = r } toString() { return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Ff(this.marks, JSON.stringify(this.text)) } get textContent() { return this.text } textBetween(e, n) { return this.text.slice(e, n) } get nodeSize() { return this.text.length } mark(e) { return e == this.marks ? this : new Ei(this.type, this.attrs, this.text, e) } withText(e) { return e == this.text ? this : new Ei(this.type, this.attrs, e, this.marks) } cut(e = 0, n = this.text.length) { return e == 0 && n == this.text.length ? this : this.withText(this.text.slice(e, n)) } eq(e) { return this.sameMarkup(e) && this.text == e.text } toJSON() { let e = super.toJSON(); return e.text = this.text, e } }

function Ff(t, e) { for (let n = t.length - 1; n >= 0; n--) e = t[n].type.name + "(" + e + ")"; return e }

function Pc(t, e, n, r) { for (let s in e)
    if (!(s in t)) throw new RangeError(`Unsupported attribute ${s} for ${n} of type ${r}`); for (let s in t) t[s].validate && t[s].validate(e[s]) } class lr { constructor(e) { this.validEnd = e, this.next = [], this.wrapCache = [] } static parse(e, n) { let r = new Fg(e, n); if (r.next == null) return lr.empty; let s = Hf(r);
    r.next && r.err("Unexpected trailing text"); let i = qg(Kg(s)); return Jg(i, r), i } matchType(e) { for (let n = 0; n < this.next.length; n++)
      if (this.next[n].type == e) return this.next[n].next; return null } matchFragment(e, n = 0, r = e.childCount) { let s = this; for (let i = n; s && i < r; i++) s = s.matchType(e.child(i).type); return s } get inlineContent() { return this.next.length != 0 && this.next[0].type.isInline } get defaultType() { for (let e = 0; e < this.next.length; e++) { let { type: n } = this.next[e]; if (!(n.isText || n.hasRequiredAttrs())) return n } return null } compatible(e) { for (let n = 0; n < this.next.length; n++)
      for (let r = 0; r < e.next.length; r++)
        if (this.next[n].type == e.next[r].type) return !0; return !1 } fillBefore(e, n = !1, r = 0) { let s = [this];

    function i(o, l) { let a = o.matchFragment(e, r); if (a && (!n || a.validEnd)) return A.from(l.map(c => c.createAndFill())); for (let c = 0; c < o.next.length; c++) { let { type: d, next: f } = o.next[c]; if (!(d.isText || d.hasRequiredAttrs()) && s.indexOf(f) == -1) { s.push(f); let h = i(f, l.concat(d)); if (h) return h } } return null } return i(this, []) } findWrapping(e) { for (let r = 0; r < this.wrapCache.length; r += 2)
      if (this.wrapCache[r] == e) return this.wrapCache[r + 1]; let n = this.computeWrapping(e); return this.wrapCache.push(e, n), n } computeWrapping(e) { let n = Object.create(null),
      r = [{ match: this, type: null, via: null }]; for (; r.length;) { let s = r.shift(),
        i = s.match; if (i.matchType(e)) { let o = []; for (let l = s; l.type; l = l.via) o.push(l.type); return o.reverse() } for (let o = 0; o < i.next.length; o++) { let { type: l, next: a } = i.next[o];!l.isLeaf && !l.hasRequiredAttrs() && !(l.name in n) && (!s.type || a.validEnd) && (r.push({ match: l.contentMatch, type: l, via: s }), n[l.name] = !0) } } return null } get edgeCount() { return this.next.length } edge(e) { if (e >= this.next.length) throw new RangeError(`There's no ${e}th edge in this content match`); return this.next[e] } toString() { let e = [];

    function n(r) { e.push(r); for (let s = 0; s < r.next.length; s++) e.indexOf(r.next[s].next) == -1 && n(r.next[s].next) } return n(this), e.map((r, s) => { let i = s + (r.validEnd ? "*" : " ") + " "; for (let o = 0; o < r.next.length; o++) i += (o ? ", " : "") + r.next[o].type.name + "->" + e.indexOf(r.next[o].next); return i }).join(`
`) } } lr.empty = new lr(!0);
class Fg { constructor(e, n) { this.string = e, this.nodeTypes = n, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift() } get next() { return this.tokens[this.pos] } eat(e) { return this.next == e && (this.pos++ || !0) } err(e) { throw new SyntaxError(e + " (in content expression '" + this.string + "')") } }

function Hf(t) { let e = [];
  do e.push(Hg(t)); while (t.eat("|")); return e.length == 1 ? e[0] : { type: "choice", exprs: e } }

function Hg(t) { let e = [];
  do e.push(Wg(t)); while (t.next && t.next != ")" && t.next != "|"); return e.length == 1 ? e[0] : { type: "seq", exprs: e } }

function Wg(t) { let e = Ug(t); for (;;)
    if (t.eat("+")) e = { type: "plus", expr: e };
    else if (t.eat("*")) e = { type: "star", expr: e };
  else if (t.eat("?")) e = { type: "opt", expr: e };
  else if (t.eat("{")) e = Vg(t, e);
  else break; return e }

function $c(t) { /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'"); let e = Number(t.next); return t.pos++, e }

function Vg(t, e) { let n = $c(t),
    r = n; return t.eat(",") && (t.next != "}" ? r = $c(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e } }

function _g(t, e) { let n = t.nodeTypes,
    r = n[e]; if (r) return [r]; let s = []; for (let i in n) { let o = n[i];
    o.isInGroup(e) && s.push(o) } return s.length == 0 && t.err("No node type or group '" + e + "' found"), s }

function Ug(t) { if (t.eat("(")) { let e = Hf(t); return t.eat(")") || t.err("Missing closing paren"), e } else if (/\W/.test(t.next)) t.err("Unexpected token '" + t.next + "'");
  else { let e = _g(t, t.next).map(n => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n })); return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e } } }

function Kg(t) { let e = [
    []
  ]; return s(i(t, 0), n()), e;

  function n() { return e.push([]) - 1 }

  function r(o, l, a) { let c = { term: a, to: l }; return e[o].push(c), c }

  function s(o, l) { o.forEach(a => a.to = l) }

  function i(o, l) { if (o.type == "choice") return o.exprs.reduce((a, c) => a.concat(i(c, l)), []); if (o.type == "seq")
      for (let a = 0;; a++) { let c = i(o.exprs[a], l); if (a == o.exprs.length - 1) return c;
        s(c, l = n()) } else if (o.type == "star") { let a = n(); return r(l, a), s(i(o.expr, a), a), [r(a)] } else if (o.type == "plus") { let a = n(); return s(i(o.expr, l), a), s(i(o.expr, a), a), [r(a)] } else { if (o.type == "opt") return [r(l)].concat(i(o.expr, l)); if (o.type == "range") { let a = l; for (let c = 0; c < o.min; c++) { let d = n();
          s(i(o.expr, a), d), a = d } if (o.max == -1) s(i(o.expr, a), a);
        else
          for (let c = o.min; c < o.max; c++) { let d = n();
            r(a, d), s(i(o.expr, a), d), a = d }
        return [r(a)] } else { if (o.type == "name") return [r(l, void 0, o.value)]; throw new Error("Unknown expr type") } } } }

function Wf(t, e) { return e - t }

function Bc(t, e) { let n = []; return r(e), n.sort(Wf);

  function r(s) { let i = t[s]; if (i.length == 1 && !i[0].term) return r(i[0].to);
    n.push(s); for (let o = 0; o < i.length; o++) { let { term: l, to: a } = i[o];!l && n.indexOf(a) == -1 && r(a) } } }

function qg(t) { let e = Object.create(null); return n(Bc(t, 0));

  function n(r) { let s = [];
    r.forEach(o => { t[o].forEach(({ term: l, to: a }) => { if (!l) return; let c; for (let d = 0; d < s.length; d++) s[d][0] == l && (c = s[d][1]);
        Bc(t, a).forEach(d => { c || s.push([l, c = []]), c.indexOf(d) == -1 && c.push(d) }) }) }); let i = e[r.join(",")] = new lr(r.indexOf(t.length - 1) > -1); for (let o = 0; o < s.length; o++) { let l = s[o][1].sort(Wf);
      i.next.push({ type: s[o][0], next: e[l.join(",")] || n(l) }) } return i } }

function Jg(t, e) { for (let n = 0, r = [t]; n < r.length; n++) { let s = r[n],
      i = !s.validEnd,
      o = []; for (let l = 0; l < s.next.length; l++) { let { type: a, next: c } = s.next[l];
      o.push(a.name), i && !(a.isText || a.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c) } i && e.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)") } }

function Vf(t) { let e = Object.create(null); for (let n in t) { let r = t[n]; if (!r.hasDefault) return null;
    e[n] = r.default } return e }

function _f(t, e) { let n = Object.create(null); for (let r in t) { let s = t[r],
      i = e && e[r]; if (i === void 0)
      if (s.hasDefault) i = s.default;
      else throw new RangeError("No value supplied for attribute " + r);
    else s.validate && s.validate(i);
    n[r] = i } return n }

function Uf(t, e) { let n = Object.create(null); if (e)
    for (let r in e) n[r] = new Yg(t, r, e[r]); return n }
let zc = class Kf { constructor(e, n, r) { this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Uf(e, r.attrs), this.defaultAttrs = Vf(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text" } get isInline() { return !this.isBlock } get isTextblock() { return this.isBlock && this.inlineContent } get isLeaf() { return this.contentMatch == lr.empty } get isAtom() { return this.isLeaf || !!this.spec.atom } isInGroup(e) { return this.groups.indexOf(e) > -1 } get whitespace() { return this.spec.whitespace || (this.spec.code ? "pre" : "normal") } hasRequiredAttrs() { for (let e in this.attrs)
      if (this.attrs[e].isRequired) return !0; return !1 } compatibleContent(e) { return this == e || this.contentMatch.compatible(e.contentMatch) } computeAttrs(e) { return !e && this.defaultAttrs ? this.defaultAttrs : _f(this.attrs, e) } create(e = null, n, r) { if (this.isText) throw new Error("NodeType.create can't construct text nodes"); return new tr(this, this.computeAttrs(e), A.from(n), be.setFrom(r)) } createChecked(e = null, n, r) { return n = A.from(n), this.checkContent(n), new tr(this, this.computeAttrs(e), n, be.setFrom(r)) } createAndFill(e = null, n, r) { if (e = this.computeAttrs(e), n = A.from(n), n.size) { let o = this.contentMatch.fillBefore(n); if (!o) return null;
      n = o.append(n) } let s = this.contentMatch.matchFragment(n),
      i = s && s.fillBefore(A.empty, !0); return i ? new tr(this, e, n.append(i), be.setFrom(r)) : null } validContent(e) { let n = this.contentMatch.matchFragment(e); if (!n || !n.validEnd) return !1; for (let r = 0; r < e.childCount; r++)
      if (!this.allowsMarks(e.child(r).marks)) return !1; return !0 } checkContent(e) { if (!this.validContent(e)) throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0,50)}`) } checkAttrs(e) {} allowsMarkType(e) { return this.markSet == null || this.markSet.indexOf(e) > -1 } allowsMarks(e) { if (this.markSet == null) return !0; for (let n = 0; n < e.length; n++)
      if (!this.allowsMarkType(e[n].type)) return !1; return !0 } allowedMarks(e) { if (this.markSet == null) return e; let n; for (let r = 0; r < e.length; r++) this.allowsMarkType(e[r].type) ? n && n.push(e[r]) : n || (n = e.slice(0, r)); return n ? n.length ? n : be.none : e } static compile(e, n) { let r = Object.create(null);
    e.forEach((i, o) => r[i] = new Kf(i, n, o)); let s = n.spec.topNode || "doc"; if (!r[s]) throw new RangeError("Schema is missing its top node type ('" + s + "')"); if (!r.text) throw new RangeError("Every schema needs a 'text' type"); for (let i in r.text.attrs) throw new RangeError("The text node type should not have attributes"); return r } };

function Gg(t, e, n) { let r = n.split("|"); return s => { let i = s === null ? "null" : typeof s; if (r.indexOf(i) < 0) throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${i}`) } } class Yg { constructor(e, n, r) { this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Gg(e, n, r.validate) : r.validate } get isRequired() { return !this.hasDefault } } class vo { constructor(e, n, r, s) { this.name = e, this.rank = n, this.schema = r, this.spec = s, this.attrs = Uf(e, s.attrs), this.excluded = null; let i = Vf(this.attrs);
    this.instance = i ? new be(this, i) : null } create(e = null) { return !e && this.instance ? this.instance : new be(this, _f(this.attrs, e)) } static compile(e, n) { let r = Object.create(null),
      s = 0; return e.forEach((i, o) => r[i] = new vo(i, s++, n, o)), r } removeFromSet(e) { for (var n = 0; n < e.length; n++) e[n].type == this && (e = e.slice(0, n).concat(e.slice(n + 1)), n--); return e } isInSet(e) { for (let n = 0; n < e.length; n++)
      if (e[n].type == this) return e[n] } excludes(e) { return this.excluded.indexOf(e) > -1 } } class qf { constructor(e) { this.linebreakReplacement = null, this.cached = Object.create(null); let n = this.spec = {}; for (let s in e) n[s] = e[s];
    n.nodes = tt.from(e.nodes), n.marks = tt.from(e.marks || {}), this.nodes = zc.compile(this.spec.nodes, this), this.marks = vo.compile(this.spec.marks, this); let r = Object.create(null); for (let s in this.nodes) { if (s in this.marks) throw new RangeError(s + " can not be both a node and a mark"); let i = this.nodes[s],
        o = i.spec.content || "",
        l = i.spec.marks; if (i.contentMatch = r[o] || (r[o] = lr.parse(o, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) { if (this.linebreakReplacement) throw new RangeError("Multiple linebreak nodes defined"); if (!i.isInline || !i.isLeaf) throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i } i.markSet = l == "_" ? null : l ? Fc(this, l.split(" ")) : l == "" || !i.inlineContent ? [] : null } for (let s in this.marks) { let i = this.marks[s],
        o = i.spec.excludes;
      i.excluded = o == null ? [i] : o == "" ? [] : Fc(this, o.split(" ")) } this.nodeFromJSON = s => tr.fromJSON(this, s), this.markFromJSON = s => be.fromJSON(this, s), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = Object.create(null) } node(e, n = null, r, s) { if (typeof e == "string") e = this.nodeType(e);
    else if (e instanceof zc) { if (e.schema != this) throw new RangeError("Node type from different schema used (" + e.name + ")") } else throw new RangeError("Invalid node type: " + e); return e.createChecked(n, r, s) } text(e, n) { let r = this.nodes.text; return new Ei(r, r.defaultAttrs, e, be.setFrom(n)) } mark(e, n) { return typeof e == "string" && (e = this.marks[e]), e.create(n) } nodeType(e) { let n = this.nodes[e]; if (!n) throw new RangeError("Unknown node type: " + e); return n } }

function Fc(t, e) { let n = []; for (let r = 0; r < e.length; r++) { let s = e[r],
      i = t.marks[s],
      o = i; if (i) n.push(i);
    else
      for (let l in t.marks) { let a = t.marks[l];
        (s == "_" || a.spec.group && a.spec.group.split(" ").indexOf(s) > -1) && n.push(o = a) }
    if (!o) throw new SyntaxError("Unknown mark type: '" + e[r] + "'") } return n }

function Xg(t) { return t.tag != null }

function Zg(t) { return t.style != null } class vn { constructor(e, n) { this.schema = e, this.rules = n, this.tags = [], this.styles = []; let r = this.matchedStyles = [];
    n.forEach(s => { if (Xg(s)) this.tags.push(s);
      else if (Zg(s)) { let i = /[^=]*/.exec(s.style)[0];
        r.indexOf(i) < 0 && r.push(i), this.styles.push(s) } }), this.normalizeLists = !this.tags.some(s => { if (!/^(ul|ol)\b/.test(s.tag) || !s.node) return !1; let i = e.nodes[s.node]; return i.contentMatch.matchType(i) }) } parse(e, n = {}) { let r = new Wc(this, n, !1); return r.addAll(e, be.none, n.from, n.to), r.finish() } parseSlice(e, n = {}) { let r = new Wc(this, n, !0); return r.addAll(e, be.none, n.from, n.to), $.maxOpen(r.finish()) } matchTag(e, n, r) { for (let s = r ? this.tags.indexOf(r) + 1 : 0; s < this.tags.length; s++) { let i = this.tags[s]; if (tb(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || n.matchesContext(i.context))) { if (i.getAttrs) { let o = i.getAttrs(e); if (o === !1) continue;
          i.attrs = o || void 0 } return i } } } matchStyle(e, n, r, s) { for (let i = s ? this.styles.indexOf(s) + 1 : 0; i < this.styles.length; i++) { let o = this.styles[i],
        l = o.style; if (!(l.indexOf(e) != 0 || o.context && !r.matchesContext(o.context) || l.length > e.length && (l.charCodeAt(e.length) != 61 || l.slice(e.length + 1) != n))) { if (o.getAttrs) { let a = o.getAttrs(n); if (a === !1) continue;
          o.attrs = a || void 0 } return o } } } static schemaRules(e) { let n = [];

    function r(s) { let i = s.priority == null ? 50 : s.priority,
        o = 0; for (; o < n.length; o++) { let l = n[o]; if ((l.priority == null ? 50 : l.priority) < i) break } n.splice(o, 0, s) } for (let s in e.marks) { let i = e.marks[s].spec.parseDOM;
      i && i.forEach(o => { r(o = Vc(o)), o.mark || o.ignore || o.clearMark || (o.mark = s) }) } for (let s in e.nodes) { let i = e.nodes[s].spec.parseDOM;
      i && i.forEach(o => { r(o = Vc(o)), o.node || o.ignore || o.mark || (o.node = s) }) } return n } static fromSchema(e) { return e.cached.domParser || (e.cached.domParser = new vn(e, vn.schemaRules(e))) } }
const Jf = { address: !0, article: !0, aside: !0, blockquote: !0, body: !0, canvas: !0, dd: !0, div: !0, dl: !0, fieldset: !0, figcaption: !0, figure: !0, footer: !0, form: !0, h1: !0, h2: !0, h3: !0, h4: !0, h5: !0, h6: !0, header: !0, hgroup: !0, hr: !0, li: !0, noscript: !0, ol: !0, output: !0, p: !0, pre: !0, section: !0, table: !0, tfoot: !0, ul: !0 },
  Qg = { head: !0, noscript: !0, object: !0, script: !0, style: !0, title: !0 },
  Gf = { ol: !0, ul: !0 },
  Cs = 1,
  Pl = 2,
  ls = 4;

function Hc(t, e, n) { return e != null ? (e ? Cs : 0) | (e === "full" ? Pl : 0) : t && t.whitespace == "pre" ? Cs | Pl : n & ~ls } class Gs { constructor(e, n, r, s, i, o) { this.type = e, this.attrs = n, this.marks = r, this.solid = s, this.options = o, this.content = [], this.activeMarks = be.none, this.match = i || (o & ls ? null : e.contentMatch) } findWrapping(e) { if (!this.match) { if (!this.type) return []; let n = this.type.contentMatch.fillBefore(A.from(e)); if (n) this.match = this.type.contentMatch.matchFragment(n);
      else { let r = this.type.contentMatch,
          s; return (s = r.findWrapping(e.type)) ? (this.match = r, s) : null } } return this.match.findWrapping(e.type) } finish(e) { if (!(this.options & Cs)) { let r = this.content[this.content.length - 1],
        s; if (r && r.isText && (s = /[ \t\r\n\u000c]+$/.exec(r.text))) { let i = r;
        r.text.length == s[0].length ? this.content.pop() : this.content[this.content.length - 1] = i.withText(i.text.slice(0, i.text.length - s[0].length)) } } let n = A.from(this.content); return !e && this.match && (n = n.append(this.match.fillBefore(A.empty, !0))), this.type ? this.type.create(this.attrs, n, this.marks) : n } inlineContext(e) { return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Jf.hasOwnProperty(e.parentNode.nodeName.toLowerCase()) } } class Wc { constructor(e, n, r) { this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1; let s = n.topNode,
      i, o = Hc(null, n.preserveWhitespace, 0) | (r ? ls : 0);
    s ? i = new Gs(s.type, s.attrs, be.none, !0, n.topMatch || s.type.contentMatch, o) : r ? i = new Gs(null, null, be.none, !0, null, o) : i = new Gs(e.schema.topNodeType, null, be.none, !0, null, o), this.nodes = [i], this.find = n.findPositions, this.needsBlock = !1 } get top() { return this.nodes[this.open] } addDOM(e, n) { e.nodeType == 3 ? this.addTextNode(e, n) : e.nodeType == 1 && this.addElement(e, n) } addTextNode(e, n) { let r = e.nodeValue,
      s = this.top,
      i = s.options & Pl ? "full" : this.localPreserveWS || (s.options & Cs) > 0,
      { schema: o } = this.parser; if (i === "full" || s.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) { if (i)
        if (i === "full") r = r.replace(/\r\n?/g, `
`);
        else if (o.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(o.linebreakReplacement.create())) { let l = r.split(/\r?\n|\r/); for (let a = 0; a < l.length; a++) a && this.insertNode(o.linebreakReplacement.create(), n, !0), l[a] && this.insertNode(o.text(l[a]), n, !/\S/.test(l[a]));
        r = "" } else r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) { let l = s.content[s.content.length - 1],
          a = e.previousSibling;
        (!l || a && a.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (r = r.slice(1)) } r && this.insertNode(o.text(r), n, !/\S/.test(r)), this.findInText(e) } else this.findInside(e) } addElement(e, n, r) { let s = this.localPreserveWS,
      i = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0); let o = e.nodeName.toLowerCase(),
      l;
    Gf.hasOwnProperty(o) && this.parser.normalizeLists && eb(e); let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Qg.hasOwnProperty(o)) this.findInside(e), this.ignoreFallback(e, n);
      else if (!a || a.skip || a.closeParent) { a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip); let c, d = this.needsBlock; if (Jf.hasOwnProperty(o)) i.content.length && i.content[0].isInline && this.open && (this.open--, i = this.top), c = !0, i.type || (this.needsBlock = !0);
      else if (!e.firstChild) { this.leafFallback(e, n); break e } let f = a && a.skip ? n : this.readStyles(e, n);
      f && this.addAll(e, f), c && this.sync(i), this.needsBlock = d } else { let c = this.readStyles(e, n);
      c && this.addElementByRule(e, a, c, a.consuming === !1 ? l : void 0) } this.localPreserveWS = s } leafFallback(e, n) { e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), n) } ignoreFallback(e, n) { e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), n, !0) } readStyles(e, n) { let r = e.style; if (r && r.length)
      for (let s = 0; s < this.parser.matchedStyles.length; s++) { let i = this.parser.matchedStyles[s],
          o = r.getPropertyValue(i); if (o)
          for (let l = void 0;;) { let a = this.parser.matchStyle(i, o, this, l); if (!a) break; if (a.ignore) return null; if (a.clearMark ? n = n.filter(c => !a.clearMark(c)) : n = n.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1) l = a;
            else break } }
    return n } addElementByRule(e, n, r, s) { let i, o; if (n.node)
      if (o = this.parser.schema.nodes[n.node], o.isLeaf) this.insertNode(o.create(n.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else { let a = this.enter(o, n.attrs || null, r, n.preserveWhitespace);
        a && (i = !0, r = a) } else { let a = this.parser.schema.marks[n.mark];
      r = r.concat(a.create(n.attrs)) } let l = this.top; if (o && o.isLeaf) this.findInside(e);
    else if (s) this.addElement(e, r, s);
    else if (n.getContent) this.findInside(e), n.getContent(e, this.parser.schema).forEach(a => this.insertNode(a, r, !1));
    else { let a = e;
      typeof n.contentElement == "string" ? a = e.querySelector(n.contentElement) : typeof n.contentElement == "function" ? a = n.contentElement(e) : n.contentElement && (a = n.contentElement), this.findAround(e, a, !0), this.addAll(a, r), this.findAround(e, a, !1) } i && this.sync(l) && this.open-- } addAll(e, n, r, s) { let i = r || 0; for (let o = r ? e.childNodes[r] : e.firstChild, l = s == null ? null : e.childNodes[s]; o != l; o = o.nextSibling, ++i) this.findAtPoint(e, i), this.addDOM(o, n);
    this.findAtPoint(e, i) } findPlace(e, n, r) { let s, i; for (let o = this.open, l = 0; o >= 0; o--) { let a = this.nodes[o],
        c = a.findWrapping(e); if (c && (!s || s.length > c.length + l) && (s = c, i = a, !c.length)) break; if (a.solid) { if (r) break;
        l += 2 } } if (!s) return null;
    this.sync(i); for (let o = 0; o < s.length; o++) n = this.enterInner(s[o], null, n, !1); return n } insertNode(e, n, r) { if (e.isInline && this.needsBlock && !this.top.type) { let i = this.textblockFromContext();
      i && (n = this.enterInner(i, null, n)) } let s = this.findPlace(e, n, r); if (s) { this.closeExtra(); let i = this.top;
      i.match && (i.match = i.match.matchType(e.type)); let o = be.none; for (let l of s.concat(e.marks))(i.type ? i.type.allowsMarkType(l.type) : _c(l.type, e.type)) && (o = l.addToSet(o)); return i.content.push(e.mark(o)), !0 } return !1 } enter(e, n, r, s) { let i = this.findPlace(e.create(n), r, !1); return i && (i = this.enterInner(e, n, r, !0, s)), i } enterInner(e, n, r, s = !1, i) { this.closeExtra(); let o = this.top;
    o.match = o.match && o.match.matchType(e); let l = Hc(e, i, o.options);
    o.options & ls && o.content.length == 0 && (l |= ls); let a = be.none; return r = r.filter(c => (o.type ? o.type.allowsMarkType(c.type) : _c(c.type, e)) ? (a = c.addToSet(a), !1) : !0), this.nodes.push(new Gs(e, n, a, s, null, l)), this.open++, r } closeExtra(e = !1) { let n = this.nodes.length - 1; if (n > this.open) { for (; n > this.open; n--) this.nodes[n - 1].content.push(this.nodes[n].finish(e));
      this.nodes.length = this.open + 1 } } finish() { return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen)) } sync(e) { for (let n = this.open; n >= 0; n--) { if (this.nodes[n] == e) return this.open = n, !0;
      this.localPreserveWS && (this.nodes[n].options |= Cs) } return !1 } get currentPos() { this.closeExtra(); let e = 0; for (let n = this.open; n >= 0; n--) { let r = this.nodes[n].content; for (let s = r.length - 1; s >= 0; s--) e += r[s].nodeSize;
      n && e++ } return e } findAtPoint(e, n) { if (this.find)
      for (let r = 0; r < this.find.length; r++) this.find[r].node == e && this.find[r].offset == n && (this.find[r].pos = this.currentPos) } findInside(e) { if (this.find)
      for (let n = 0; n < this.find.length; n++) this.find[n].pos == null && e.nodeType == 1 && e.contains(this.find[n].node) && (this.find[n].pos = this.currentPos) } findAround(e, n, r) { if (e != n && this.find)
      for (let s = 0; s < this.find.length; s++) this.find[s].pos == null && e.nodeType == 1 && e.contains(this.find[s].node) && n.compareDocumentPosition(this.find[s].node) & (r ? 2 : 4) && (this.find[s].pos = this.currentPos) } findInText(e) { if (this.find)
      for (let n = 0; n < this.find.length; n++) this.find[n].node == e && (this.find[n].pos = this.currentPos - (e.nodeValue.length - this.find[n].offset)) } matchesContext(e) { if (e.indexOf("|") > -1) return e.split(/\s*\|\s*/).some(this.matchesContext, this); let n = e.split("/"),
      r = this.options.context,
      s = !this.isOpen && (!r || r.parent.type == this.nodes[0].type),
      i = -(r ? r.depth + 1 : 0) + (s ? 0 : 1),
      o = (l, a) => { for (; l >= 0; l--) { let c = n[l]; if (c == "") { if (l == n.length - 1 || l == 0) continue; for (; a >= i; a--)
              if (o(l - 1, a)) return !0; return !1 } else { let d = a > 0 || a == 0 && s ? this.nodes[a].type : r && a >= i ? r.node(a - i).type : null; if (!d || d.name != c && !d.isInGroup(c)) return !1;
            a-- } } return !0 }; return o(n.length - 1, this.open) } textblockFromContext() { let e = this.options.context; if (e)
      for (let n = e.depth; n >= 0; n--) { let r = e.node(n).contentMatchAt(e.indexAfter(n)).defaultType; if (r && r.isTextblock && r.defaultAttrs) return r }
    for (let n in this.parser.schema.nodes) { let r = this.parser.schema.nodes[n]; if (r.isTextblock && r.defaultAttrs) return r } } }

function eb(t) { for (let e = t.firstChild, n = null; e; e = e.nextSibling) { let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Gf.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null) } }

function tb(t, e) { return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e) }

function Vc(t) { let e = {}; for (let n in t) e[n] = t[n]; return e }

function _c(t, e) { let n = e.schema.nodes; for (let r in n) { let s = n[r]; if (!s.allowsMarkType(t)) continue; let i = [],
      o = l => { i.push(l); for (let a = 0; a < l.edgeCount; a++) { let { type: c, next: d } = l.edge(a); if (c == e || i.indexOf(d) < 0 && o(d)) return !0 } }; if (o(s.contentMatch)) return !0 } } class hr { constructor(e, n) { this.nodes = e, this.marks = n } serializeFragment(e, n = {}, r) { r || (r = Ys(n).createDocumentFragment()); let s = r,
      i = []; return e.forEach(o => { if (i.length || o.marks.length) { let l = 0,
          a = 0; for (; l < i.length && a < o.marks.length;) { let c = o.marks[a]; if (!this.marks[c.type.name]) { a++; continue } if (!c.eq(i[l][0]) || c.type.spec.spanning === !1) break;
          l++, a++ } for (; l < i.length;) s = i.pop()[1]; for (; a < o.marks.length;) { let c = o.marks[a++],
            d = this.serializeMark(c, o.isInline, n);
          d && (i.push([c, s]), s.appendChild(d.dom), s = d.contentDOM || d.dom) } } s.appendChild(this.serializeNodeInner(o, n)) }), r } serializeNodeInner(e, n) { if (e.isText) return Ys(n).createTextNode(e.text); let { dom: r, contentDOM: s } = gi(Ys(n), this.nodes[e.type.name](e), null, e.attrs); if (s) { if (e.isLeaf) throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, n, s) } return r } serializeNode(e, n = {}) { let r = this.serializeNodeInner(e, n); for (let s = e.marks.length - 1; s >= 0; s--) { let i = this.serializeMark(e.marks[s], e.isInline, n);
      i && ((i.contentDOM || i.dom).appendChild(r), r = i.dom) } return r } serializeMark(e, n, r = {}) { let s = this.marks[e.type.name]; return s && gi(Ys(r), s(e, n), null, e.attrs) } static renderSpec(e, n, r = null, s) { return typeof n == "string" ? { dom: e.createTextNode(n) } : gi(e, n, r, s) } static fromSchema(e) { return e.cached.domSerializer || (e.cached.domSerializer = new hr(this.nodesFromSchema(e), this.marksFromSchema(e))) } static nodesFromSchema(e) { let n = Uc(e.nodes); return n.text || (n.text = r => r.text), n } static marksFromSchema(e) { return Uc(e.marks) } }

function Uc(t) { let e = {}; for (let n in t) { let r = t[n].spec.toDOM;
    r && (e[n] = r) } return e }

function Ys(t) { return t.document || window.document }
const Kc = new WeakMap;

function nb(t) { let e = Kc.get(t); return e === void 0 && Kc.set(t, e = rb(t)), e }

function rb(t) { let e = null;

  function n(r) { if (r && typeof r == "object")
      if (Array.isArray(r))
        if (typeof r[0] == "string") e || (e = []), e.push(r);
        else
          for (let s = 0; s < r.length; s++) n(r[s]);
    else
      for (let s in r) n(r[s]) } return n(t), e }

function gi(t, e, n, r) { if (e.nodeType == 1) return { dom: e }; if (e.dom && e.dom.nodeType == 1) return e; let s = e[0],
    i; if (typeof s != "string") throw new RangeError("Invalid array passed to renderSpec"); if (r && (i = nb(r)) && i.indexOf(e) > -1) throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack."); let o = s.indexOf(" ");
  o > 0 && (n = s.slice(0, o), s = s.slice(o + 1)); let l, a = n ? t.createElementNS(n, s) : t.createElement(s),
    c = e[1],
    d = 1; if (c && typeof c == "object" && c.nodeType == null && !Array.isArray(c)) { d = 2; for (let f in c)
      if (c[f] != null) { let h = f.indexOf(" ");
        h > 0 ? a.setAttributeNS(f.slice(0, h), f.slice(h + 1), c[f]) : f == "style" && a.style ? a.style.cssText = c[f] : a.setAttribute(f, c[f]) } } for (let f = d; f < e.length; f++) { let h = e[f]; if (h === 0) { if (f < e.length - 1 || f > d) throw new RangeError("Content hole must be the only child of its parent node"); return { dom: a, contentDOM: a } } else if (typeof h == "string") a.appendChild(t.createTextNode(h));
    else { let { dom: p, contentDOM: m } = gi(t, h, n, r); if (a.appendChild(p), m) { if (l) throw new RangeError("Multiple content holes");
        l = m } } } return { dom: a, contentDOM: l } }
const Yf = 65535,
  Xf = Math.pow(2, 16);

function sb(t, e) { return t + e * Xf }

function qc(t) { return t & Yf }

function ib(t) { return (t - (t & Yf)) / Xf }
const Zf = 1,
  Qf = 2,
  bi = 4,
  eh = 8;
class $l { constructor(e, n, r) { this.pos = e, this.delInfo = n, this.recover = r } get deleted() { return (this.delInfo & eh) > 0 } get deletedBefore() { return (this.delInfo & (Zf | bi)) > 0 } get deletedAfter() { return (this.delInfo & (Qf | bi)) > 0 } get deletedAcross() { return (this.delInfo & bi) > 0 } } class St { constructor(e, n = !1) { if (this.ranges = e, this.inverted = n, !e.length && St.empty) return St.empty } recover(e) { let n = 0,
      r = qc(e); if (!this.inverted)
      for (let s = 0; s < r; s++) n += this.ranges[s * 3 + 2] - this.ranges[s * 3 + 1]; return this.ranges[r * 3] + n + ib(e) } mapResult(e, n = 1) { return this._map(e, n, !1) } map(e, n = 1) { return this._map(e, n, !0) } _map(e, n, r) { let s = 0,
      i = this.inverted ? 2 : 1,
      o = this.inverted ? 1 : 2; for (let l = 0; l < this.ranges.length; l += 3) { let a = this.ranges[l] - (this.inverted ? s : 0); if (a > e) break; let c = this.ranges[l + i],
        d = this.ranges[l + o],
        f = a + c; if (e <= f) { let h = c ? e == a ? -1 : e == f ? 1 : n : n,
          p = a + s + (h < 0 ? 0 : d); if (r) return p; let m = e == (n < 0 ? a : f) ? null : sb(l / 3, e - a),
          b = 0; return c && (b |= e == a ? Qf : e == f ? Zf : bi, (n < 0 ? e != a : e != f) && (b |= eh)), new $l(p, b, m) } s += d - c } return r ? e + s : new $l(e + s, 0, null) } touches(e, n) { let r = 0,
      s = qc(n),
      i = this.inverted ? 2 : 1,
      o = this.inverted ? 1 : 2; for (let l = 0; l < this.ranges.length; l += 3) { let a = this.ranges[l] - (this.inverted ? r : 0); if (a > e) break; let c = this.ranges[l + i],
        d = a + c; if (e <= d && l == s * 3) return !0;
      r += this.ranges[l + o] - c } return !1 } forEach(e) { let n = this.inverted ? 2 : 1,
      r = this.inverted ? 1 : 2; for (let s = 0, i = 0; s < this.ranges.length; s += 3) { let o = this.ranges[s],
        l = o - (this.inverted ? i : 0),
        a = o + (this.inverted ? 0 : i),
        c = this.ranges[s + n],
        d = this.ranges[s + r];
      e(l, l + c, a, a + d), i += d - c } } invert() { return new St(this.ranges, !this.inverted) } toString() { return (this.inverted ? "-" : "") + JSON.stringify(this.ranges) } static offset(e) { return e == 0 ? St.empty : new St(e < 0 ? [0, -e, 0] : [0, 0, e]) } } St.empty = new St([]);
class ws { constructor(e, n, r = 0, s = e ? e.length : 0) { this.mirror = n, this.from = r, this.to = s, this._maps = e || [], this.ownData = !(e || n) } get maps() { return this._maps } slice(e = 0, n = this.maps.length) { return new ws(this._maps, this.mirror, e, n) } appendMap(e, n) { this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), n != null && this.setMirror(this._maps.length - 1, n) } appendMapping(e) { for (let n = 0, r = this._maps.length; n < e._maps.length; n++) { let s = e.getMirror(n);
      this.appendMap(e._maps[n], s != null && s < n ? r + s : void 0) } } getMirror(e) { if (this.mirror) { for (let n = 0; n < this.mirror.length; n++)
        if (this.mirror[n] == e) return this.mirror[n + (n % 2 ? -1 : 1)] } } setMirror(e, n) { this.mirror || (this.mirror = []), this.mirror.push(e, n) } appendMappingInverted(e) { for (let n = e.maps.length - 1, r = this._maps.length + e._maps.length; n >= 0; n--) { let s = e.getMirror(n);
      this.appendMap(e._maps[n].invert(), s != null && s > n ? r - s - 1 : void 0) } } invert() { let e = new ws; return e.appendMappingInverted(this), e } map(e, n = 1) { if (this.mirror) return this._map(e, n, !0); for (let r = this.from; r < this.to; r++) e = this._maps[r].map(e, n); return e } mapResult(e, n = 1) { return this._map(e, n, !1) } _map(e, n, r) { let s = 0; for (let i = this.from; i < this.to; i++) { let o = this._maps[i],
        l = o.mapResult(e, n); if (l.recover != null) { let a = this.getMirror(i); if (a != null && a > i && a < this.to) { i = a, e = this._maps[a].recover(l.recover); continue } } s |= l.delInfo, e = l.pos } return r ? e : new $l(e, s, null) } }
const Zo = Object.create(null);
class Ke { getMap() { return St.empty } merge(e) { return null } static fromJSON(e, n) { if (!n || !n.stepType) throw new RangeError("Invalid input for Step.fromJSON"); let r = Zo[n.stepType]; if (!r) throw new RangeError(`No step type ${n.stepType} defined`); return r.fromJSON(e, n) } static jsonID(e, n) { if (e in Zo) throw new RangeError("Duplicate use of step JSON ID " + e); return Zo[e] = n, n.prototype.jsonID = e, n } } class ze { constructor(e, n) { this.doc = e, this.failed = n } static ok(e) { return new ze(e, null) } static fail(e) { return new ze(null, e) } static fromReplace(e, n, r, s) { try { return ze.ok(e.replace(n, r, s)) } catch (i) { if (i instanceof ks) return ze.fail(i.message); throw i } } }

function Ia(t, e, n) { let r = []; for (let s = 0; s < t.childCount; s++) { let i = t.child(s);
    i.content.size && (i = i.copy(Ia(i.content, e, i))), i.isInline && (i = e(i, n, s)), r.push(i) } return A.fromArray(r) } class rn extends Ke { constructor(e, n, r) { super(), this.from = e, this.to = n, this.mark = r } apply(e) { let n = e.slice(this.from, this.to),
      r = e.resolve(this.from),
      s = r.node(r.sharedDepth(this.to)),
      i = new $(Ia(n.content, (o, l) => !o.isAtom || !l.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), s), n.openStart, n.openEnd); return ze.fromReplace(e, this.from, this.to, i) } invert(e) { let n = []; return e.nodesBetween(this.from, this.to, (r, s) => { if (r.isInline && r.isAtom) { let i = this.mark.addToSet(r.marks); if (!be.sameSet(i, r.marks)) { let o = Math.max(this.from, s),
            l = Math.min(this.to, s + r.nodeSize);
          ji(Kt, o, l, this.mark, n); for (let a of r.marks) a.isInSet(i) || ji(rn, o, l, a, n) } } }), n.length == 1 ? n[0] : new nr(n) } map(e) { let n = e.map(this.from, 1),
      r = e.map(this.to, -1); return n >= r ? null : new rn(n, r, this.mark) } merge(e) { return e instanceof rn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new rn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null } toJSON() { return { stepType: "addMark", mark: this.mark.toJSON(), from: this.from, to: this.to } } static fromJSON(e, n) { if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for AddMarkStep.fromJSON"); return new rn(n.from, n.to, e.markFromJSON(n.mark)) } } Ke.jsonID("addMark", rn);
class Kt extends Ke { constructor(e, n, r) { super(), this.from = e, this.to = n, this.mark = r } apply(e) { let n = e.slice(this.from, this.to),
      r = new $(Ia(n.content, s => s.mark(this.mark.removeFromSet(s.marks)), e), n.openStart, n.openEnd); return ze.fromReplace(e, this.from, this.to, r) } invert(e) { let n = []; return e.nodesBetween(this.from, this.to, (r, s) => { r.isInline && r.isAtom && this.mark.isInSet(r.marks) && ji(rn, Math.max(this.from, s), Math.min(this.to, s + r.nodeSize), this.mark, n) }), n.length == 1 ? n[0] : new nr(n) } map(e) { let n = e.map(this.from, 1),
      r = e.map(this.to, -1); return n >= r ? null : new Kt(n, r, this.mark) } merge(e) { return e instanceof Kt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Kt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null } toJSON() { return { stepType: "removeMark", mark: this.mark.toJSON(), from: this.from, to: this.to } } static fromJSON(e, n) { if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for RemoveMarkStep.fromJSON"); return new Kt(n.from, n.to, e.markFromJSON(n.mark)) } } Ke.jsonID("removeMark", Kt);

function ji(t, e, n, r, s) { let i = s.length ? s[s.length - 1] : null;
  i && i instanceof t && i.to == e && i.mark.eq(r) ? s[s.length - 1] = new t(i.from, n, r) : s.push(new t(e, n, r)) } class nr extends Ke { constructor(e) { super(), this.steps = e } apply(e) { for (let n of this.steps) { let r = n.apply(e); if (!r.doc) return r;
      e = r.doc } return new ze(e, null) } invert(e) { return new nr(this.steps.map(n => n.invert(e))) } map(e) { let n = []; for (let r of this.steps) { let s = r.map(e);
      s && n.push(s) } return n.length ? new nr(n) : null } toJSON() { return { stepType: "markSet", steps: this.steps.map(e => e.toJSON()) } } static fromJSON(e, n) { if (!Array.isArray(n.steps) || !n.steps.every(r => r.stepType == "addMark" || r.stepType == "removeMark")) throw new RangeError("Invalid JSON for MarkSetStep"); return new nr(n.steps.map(r => Ke.fromJSON(e, r))) } } Ke.jsonID("markSet", nr);
class Cn extends Ke { constructor(e, n) { super(), this.pos = e, this.mark = n } apply(e) { let n = e.nodeAt(this.pos); if (!n) return ze.fail("No node at mark step's position"); let r = n.type.create(n.attrs, null, this.mark.addToSet(n.marks)); return ze.fromReplace(e, this.pos, this.pos + 1, new $(A.from(r), 0, n.isLeaf ? 0 : 1)) } invert(e) { let n = e.nodeAt(this.pos); if (n) { let r = this.mark.addToSet(n.marks); if (r.length == n.marks.length) { for (let s = 0; s < n.marks.length; s++)
          if (!n.marks[s].isInSet(r)) return new Cn(this.pos, n.marks[s]); return new Cn(this.pos, this.mark) } } return new ar(this.pos, this.mark) } map(e) { let n = e.mapResult(this.pos, 1); return n.deletedAfter ? null : new Cn(n.pos, this.mark) } toJSON() { return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() } } static fromJSON(e, n) { if (typeof n.pos != "number") throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON"); return new Cn(n.pos, e.markFromJSON(n.mark)) } } Ke.jsonID("addNodeMark", Cn);
class ar extends Ke { constructor(e, n) { super(), this.pos = e, this.mark = n } apply(e) { let n = e.nodeAt(this.pos); if (!n) return ze.fail("No node at mark step's position"); let r = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks)); return ze.fromReplace(e, this.pos, this.pos + 1, new $(A.from(r), 0, n.isLeaf ? 0 : 1)) } invert(e) { let n = e.nodeAt(this.pos); return !n || !this.mark.isInSet(n.marks) ? this : new Cn(this.pos, this.mark) } map(e) { let n = e.mapResult(this.pos, 1); return n.deletedAfter ? null : new ar(n.pos, this.mark) } toJSON() { return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() } } static fromJSON(e, n) { if (typeof n.pos != "number") throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON"); return new ar(n.pos, e.markFromJSON(n.mark)) } } Ke.jsonID("removeNodeMark", ar);
class Oe extends Ke { constructor(e, n, r, s = !1) { super(), this.from = e, this.to = n, this.slice = r, this.structure = s } apply(e) { return this.structure && Bl(e, this.from, this.to) ? ze.fail("Structure replace would overwrite content") : ze.fromReplace(e, this.from, this.to, this.slice) } getMap() { return new St([this.from, this.to - this.from, this.slice.size]) } invert(e) { return new Oe(this.from, this.from + this.slice.size, e.slice(this.from, this.to)) } map(e) { let n = e.mapResult(this.to, -1),
      r = this.from == this.to && Oe.MAP_BIAS < 0 ? n : e.mapResult(this.from, 1); return r.deletedAcross && n.deletedAcross ? null : new Oe(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure) } merge(e) { if (!(e instanceof Oe) || e.structure || this.structure) return null; if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) { let n = this.slice.size + e.slice.size == 0 ? $.empty : new $(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd); return new Oe(this.from, this.to + (e.to - e.from), n, this.structure) } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) { let n = this.slice.size + e.slice.size == 0 ? $.empty : new $(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd); return new Oe(e.from, this.to, n, this.structure) } else return null } toJSON() { let e = { stepType: "replace", from: this.from, to: this.to }; return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e } static fromJSON(e, n) { if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for ReplaceStep.fromJSON"); return new Oe(n.from, n.to, $.fromJSON(e, n.slice), !!n.structure) } } Oe.MAP_BIAS = 1;
Ke.jsonID("replace", Oe);
class Xe extends Ke { constructor(e, n, r, s, i, o, l = !1) { super(), this.from = e, this.to = n, this.gapFrom = r, this.gapTo = s, this.slice = i, this.insert = o, this.structure = l } apply(e) { if (this.structure && (Bl(e, this.from, this.gapFrom) || Bl(e, this.gapTo, this.to))) return ze.fail("Structure gap-replace would overwrite content"); let n = e.slice(this.gapFrom, this.gapTo); if (n.openStart || n.openEnd) return ze.fail("Gap is not a flat range"); let r = this.slice.insertAt(this.insert, n.content); return r ? ze.fromReplace(e, this.from, this.to, r) : ze.fail("Content does not fit in gap") } getMap() { return new St([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]) } invert(e) { let n = this.gapTo - this.gapFrom; return new Xe(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure) } map(e) { let n = e.mapResult(this.from, 1),
      r = e.mapResult(this.to, -1),
      s = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1),
      i = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1); return n.deletedAcross && r.deletedAcross || s < n.pos || i > r.pos ? null : new Xe(n.pos, r.pos, s, i, this.slice, this.insert, this.structure) } toJSON() { let e = { stepType: "replaceAround", from: this.from, to: this.to, gapFrom: this.gapFrom, gapTo: this.gapTo, insert: this.insert }; return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e } static fromJSON(e, n) { if (typeof n.from != "number" || typeof n.to != "number" || typeof n.gapFrom != "number" || typeof n.gapTo != "number" || typeof n.insert != "number") throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON"); return new Xe(n.from, n.to, n.gapFrom, n.gapTo, $.fromJSON(e, n.slice), n.insert, !!n.structure) } } Ke.jsonID("replaceAround", Xe);

function Bl(t, e, n) { let r = t.resolve(e),
    s = n - e,
    i = r.depth; for (; s > 0 && i > 0 && r.indexAfter(i) == r.node(i).childCount;) i--, s--; if (s > 0) { let o = r.node(i).maybeChild(r.indexAfter(i)); for (; s > 0;) { if (!o || o.isLeaf) return !0;
      o = o.firstChild, s-- } } return !1 }

function ob(t, e, n, r) { let s = [];
  t.doc.nodesBetween(e, n, (i, o, l) => { if (!i.isInline) return; let a = i.marks; if (!r.isInSet(a) && l.type.allowsMarkType(r.type)) { let c = Math.max(o, e),
        d = Math.min(o + i.nodeSize, n);
      ji(rn, c, d, r, s) } }), s.forEach(i => t.step(i)) }

function lb(t, e, n, r) { let s = [],
    i = 0;
  t.doc.nodesBetween(e, n, (o, l) => { if (!o.isInline || !o.isAtom) return;
    i++; let a = null; if (r instanceof vo) { let c = o.marks,
        d; for (; d = r.isInSet(c);)(a || (a = [])).push(d), c = d.removeFromSet(c) } else r ? r.isInSet(o.marks) && (a = [r]) : a = o.marks; if (a && a.length) { let c = Math.min(l + o.nodeSize, n); for (let d = 0; d < a.length; d++) { let f = a[d],
          h; for (let p = 0; p < s.length; p++) { let m = s[p];
          m.step == i - 1 && f.eq(s[p].style) && (h = m) } h ? (h.to = c, h.step = i) : s.push({ style: f, from: Math.max(l, e), to: c, step: i }) } } }), s.forEach(o => t.step(new Kt(o.from, o.to, o.style))) }

function Pa(t, e, n, r = n.contentMatch, s = !0) { let i = t.doc.nodeAt(e),
    o = [],
    l = e + 1; for (let a = 0; a < i.childCount; a++) { let c = i.child(a),
      d = l + c.nodeSize,
      f = r.matchType(c.type); if (!f) o.push(new Oe(l, d, $.empty));
    else { r = f; for (let h = 0; h < c.marks.length; h++) n.allowsMarkType(c.marks[h].type) || t.step(new Kt(l, d, c.marks[h])); if (s && c.isText && n.whitespace != "pre") { let h, p = /\r?\n|\r/g,
          m; for (; h = p.exec(c.text);) m || (m = new $(A.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), o.push(new Oe(l + h.index, l + h.index + h[0].length, m)) } } l = d } if (!r.validEnd) { let a = r.fillBefore(A.empty, !0);
    t.replace(l, l, new $(a, 0, 0)) } for (let a = o.length - 1; a >= 0; a--) t.step(o[a]) }

function ab(t, e, n) { return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n)) }

function Hr(t) { let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex); for (let r = t.depth, s = 0, i = 0;; --r) { let o = t.$from.node(r),
      l = t.$from.index(r) + s,
      a = t.$to.indexAfter(r) - i; if (r < t.depth && o.canReplace(l, a, n)) return r; if (r == 0 || o.type.spec.isolating || !ab(o, l, a)) break;
    l && (s = 1), a < o.childCount && (i = 1) } return null }

function cb(t, e, n) { let { $from: r, $to: s, depth: i } = e, o = r.before(i + 1), l = s.after(i + 1), a = o, c = l, d = A.empty, f = 0; for (let m = i, b = !1; m > n; m--) b || r.index(m) > 0 ? (b = !0, d = A.from(r.node(m).copy(d)), f++) : a--; let h = A.empty,
    p = 0; for (let m = i, b = !1; m > n; m--) b || s.after(m + 1) < s.end(m) ? (b = !0, h = A.from(s.node(m).copy(h)), p++) : c++;
  t.step(new Xe(a, c, o, l, new $(d.append(h), f, p), d.size - f, !0)) }

function $a(t, e, n = null, r = t) { let s = db(t, e),
    i = s && ub(r, e); return i ? s.map(Jc).concat({ type: e, attrs: n }).concat(i.map(Jc)) : null }

function Jc(t) { return { type: t, attrs: null } }

function db(t, e) { let { parent: n, startIndex: r, endIndex: s } = t, i = n.contentMatchAt(r).findWrapping(e); if (!i) return null; let o = i.length ? i[0] : e; return n.canReplaceWith(r, s, o) ? i : null }

function ub(t, e) { let { parent: n, startIndex: r, endIndex: s } = t, i = n.child(r), o = e.contentMatch.findWrapping(i.type); if (!o) return null; let a = (o.length ? o[o.length - 1] : e).contentMatch; for (let c = r; a && c < s; c++) a = a.matchType(n.child(c).type); return !a || !a.validEnd ? null : o }

function fb(t, e, n) { let r = A.empty; for (let o = n.length - 1; o >= 0; o--) { if (r.size) { let l = n[o].type.contentMatch.matchFragment(r); if (!l || !l.validEnd) throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper") } r = A.from(n[o].type.create(n[o].attrs, r)) } let s = e.start,
    i = e.end;
  t.step(new Xe(s, i, s, i, new $(r, 0, 0), n.length, !0)) }

function hb(t, e, n, r, s) { if (!r.isTextblock) throw new RangeError("Type given to setBlockType should be a textblock"); let i = t.steps.length;
  t.doc.nodesBetween(e, n, (o, l) => { let a = typeof s == "function" ? s(o) : s; if (o.isTextblock && !o.hasMarkup(r, a) && pb(t.doc, t.mapping.slice(i).map(l), r)) { let c = null; if (r.schema.linebreakReplacement) { let p = r.whitespace == "pre",
          m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? c = !1 : !p && m && (c = !0) } c === !1 && nh(t, o, l, i), Pa(t, t.mapping.slice(i).map(l, 1), r, void 0, c === null); let d = t.mapping.slice(i),
        f = d.map(l, 1),
        h = d.map(l + o.nodeSize, 1); return t.step(new Xe(f, h, f + 1, h - 1, new $(A.from(r.create(a, null, o.marks)), 0, 0), 1, !0)), c === !0 && th(t, o, l, i), !1 } }) }

function th(t, e, n, r) { e.forEach((s, i) => { if (s.isText) { let o, l = /\r?\n|\r/g; for (; o = l.exec(s.text);) { let a = t.mapping.slice(r).map(n + 1 + i + o.index);
        t.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create()) } } }) }

function nh(t, e, n, r) { e.forEach((s, i) => { if (s.type == s.type.schema.linebreakReplacement) { let o = t.mapping.slice(r).map(n + 1 + i);
      t.replaceWith(o, o + 1, e.type.schema.text(`
`)) } }) }

function pb(t, e, n) { let r = t.resolve(e),
    s = r.index(); return r.parent.canReplaceWith(s, s + 1, n) }

function mb(t, e, n, r, s) { let i = t.doc.nodeAt(e); if (!i) throw new RangeError("No node at given position");
  n || (n = i.type); let o = n.create(r, null, s || i.marks); if (i.isLeaf) return t.replaceWith(e, e + i.nodeSize, o); if (!n.validContent(i.content)) throw new RangeError("Invalid content for node type " + n.name);
  t.step(new Xe(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new $(A.from(o), 0, 0), 1, !0)) }

function cn(t, e, n = 1, r) { let s = t.resolve(e),
    i = s.depth - n,
    o = r && r[r.length - 1] || s.parent; if (i < 0 || s.parent.type.spec.isolating || !s.parent.canReplace(s.index(), s.parent.childCount) || !o.type.validContent(s.parent.content.cutByIndex(s.index(), s.parent.childCount))) return !1; for (let c = s.depth - 1, d = n - 2; c > i; c--, d--) { let f = s.node(c),
      h = s.index(c); if (f.type.spec.isolating) return !1; let p = f.content.cutByIndex(h, f.childCount),
      m = r && r[d + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs))); let b = r && r[d] || f; if (!f.canReplace(h + 1, f.childCount) || !b.type.validContent(p)) return !1 } let l = s.indexAfter(i),
    a = r && r[0]; return s.node(i).canReplaceWith(l, l, a ? a.type : s.node(i + 1).type) }

function gb(t, e, n = 1, r) { let s = t.doc.resolve(e),
    i = A.empty,
    o = A.empty; for (let l = s.depth, a = s.depth - n, c = n - 1; l > a; l--, c--) { i = A.from(s.node(l).copy(i)); let d = r && r[c];
    o = A.from(d ? d.type.create(d.attrs, o) : s.node(l).copy(o)) } t.step(new Oe(e, e, new $(i.append(o), n, n), !0)) }

function Dn(t, e) { let n = t.resolve(e),
    r = n.index(); return rh(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1) }

function bb(t, e) { e.content.size || t.type.compatibleContent(e.type); let n = t.contentMatchAt(t.childCount),
    { linebreakReplacement: r } = t.type.schema; for (let s = 0; s < e.childCount; s++) { let i = e.child(s),
      o = i.type == r ? t.type.schema.nodes.text : i.type; if (n = n.matchType(o), !n || !t.type.allowsMarks(i.marks)) return !1 } return n.validEnd }

function rh(t, e) { return !!(t && e && !t.isLeaf && bb(t, e)) }

function Mo(t, e, n = -1) { let r = t.resolve(e); for (let s = r.depth;; s--) { let i, o, l = r.index(s); if (s == r.depth ? (i = r.nodeBefore, o = r.nodeAfter) : n > 0 ? (i = r.node(s + 1), l++, o = r.node(s).maybeChild(l)) : (i = r.node(s).maybeChild(l - 1), o = r.node(s + 1)), i && !i.isTextblock && rh(i, o) && r.node(s).canReplace(l, l + 1)) return e; if (s == 0) break;
    e = n < 0 ? r.before(s) : r.after(s) } }

function yb(t, e, n) { let r = null,
    { linebreakReplacement: s } = t.doc.type.schema,
    i = t.doc.resolve(e - n),
    o = i.node().type; if (s && o.inlineContent) { let d = o.whitespace == "pre",
      f = !!o.contentMatch.matchType(s);
    d && !f ? r = !1 : !d && f && (r = !0) } let l = t.steps.length; if (r === !1) { let d = t.doc.resolve(e + n);
    nh(t, d.node(), d.before(), l) } o.inlineContent && Pa(t, e + n - 1, o, i.node().contentMatchAt(i.index()), r == null); let a = t.mapping.slice(l),
    c = a.map(e - n); if (t.step(new Oe(c, a.map(e + n, -1), $.empty, !0)), r === !0) { let d = t.doc.resolve(c);
    th(t, d.node(), d.before(), t.steps.length) } return t }

function xb(t, e, n) { let r = t.resolve(e); if (r.parent.canReplaceWith(r.index(), r.index(), n)) return e; if (r.parentOffset == 0)
    for (let s = r.depth - 1; s >= 0; s--) { let i = r.index(s); if (r.node(s).canReplaceWith(i, i, n)) return r.before(s + 1); if (i > 0) return null }
  if (r.parentOffset == r.parent.content.size)
    for (let s = r.depth - 1; s >= 0; s--) { let i = r.indexAfter(s); if (r.node(s).canReplaceWith(i, i, n)) return r.after(s + 1); if (i < r.node(s).childCount) return null }
  return null }

function sh(t, e, n) { let r = t.resolve(e); if (!n.content.size) return e; let s = n.content; for (let i = 0; i < n.openStart; i++) s = s.firstChild.content; for (let i = 1; i <= (n.openStart == 0 && n.size ? 2 : 1); i++)
    for (let o = r.depth; o >= 0; o--) { let l = o == r.depth ? 0 : r.pos <= (r.start(o + 1) + r.end(o + 1)) / 2 ? -1 : 1,
        a = r.index(o) + (l > 0 ? 1 : 0),
        c = r.node(o),
        d = !1; if (i == 1) d = c.canReplace(a, a, s);
      else { let f = c.contentMatchAt(a).findWrapping(s.firstChild.type);
        d = f && c.canReplaceWith(a, a, f[0]) } if (d) return l == 0 ? r.pos : l < 0 ? r.before(o + 1) : r.after(o + 1) }
  return null }

function To(t, e, n = e, r = $.empty) { if (e == n && !r.size) return null; let s = t.resolve(e),
    i = t.resolve(n); return ih(s, i, r) ? new Oe(e, n, r) : new kb(s, i, r).fit() }

function ih(t, e, n) { return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content) } class kb { constructor(e, n, r) { this.$from = e, this.$to = n, this.unplaced = r, this.frontier = [], this.placed = A.empty; for (let s = 0; s <= e.depth; s++) { let i = e.node(s);
      this.frontier.push({ type: i.type, match: i.contentMatchAt(e.indexAfter(s)) }) } for (let s = e.depth; s > 0; s--) this.placed = A.from(e.node(s).copy(this.placed)) } get depth() { return this.frontier.length - 1 } fit() { for (; this.unplaced.size;) { let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode() } let e = this.mustMoveInline(),
      n = this.placed.size - this.depth - this.$from.depth,
      r = this.$from,
      s = this.close(e < 0 ? this.$to : r.doc.resolve(e)); if (!s) return null; let i = this.placed,
      o = r.depth,
      l = s.depth; for (; o && l && i.childCount == 1;) i = i.firstChild.content, o--, l--; let a = new $(i, o, l); return e > -1 ? new Xe(r.pos, e, this.$to.pos, this.$to.end(), a, n) : a.size || r.pos != this.$to.pos ? new Oe(r.pos, s.pos, a) : null } findFittable() { let e = this.unplaced.openStart; for (let n = this.unplaced.content, r = 0, s = this.unplaced.openEnd; r < e; r++) { let i = n.firstChild; if (n.childCount > 1 && (s = 0), i.type.spec.isolating && s <= r) { e = r; break } n = i.content } for (let n = 1; n <= 2; n++)
      for (let r = n == 1 ? e : this.unplaced.openStart; r >= 0; r--) { let s, i = null;
        r ? (i = Gc(this.unplaced.content, r - 1).firstChild, s = i.content) : s = this.unplaced.content; let o = s.firstChild; for (let l = this.depth; l >= 0; l--) { let { type: a, match: c } = this.frontier[l], d, f = null; if (n == 1 && (o ? c.matchType(o.type) || (f = c.fillBefore(A.from(o), !1)) : i && a.compatibleContent(i.type))) return { sliceDepth: r, frontierDepth: l, parent: i, inject: f }; if (n == 2 && o && (d = c.findWrapping(o.type))) return { sliceDepth: r, frontierDepth: l, parent: i, wrap: d }; if (i && c.matchType(i.type)) break } } } openMore() { let { content: e, openStart: n, openEnd: r } = this.unplaced; return Yc(e, -1) <= n ? !1 : (this.unplaced.size > 1 && Yc(e, 1) > r && r++, this.unplaced = new $(e, n + 1, r), !0) } dropNode() { let { content: e, openStart: n, openEnd: r } = this.unplaced, s = Gc(e, n); if (s.childCount <= 1 && n > 0) { let i = e.size - n <= n + s.size;
      this.unplaced = new $(Zr(e, n - 1, 1), n - 1, i ? n - 1 : r) } else this.unplaced = new $(Zr(e, n, 1), n, r) } placeNodes({ sliceDepth: e, frontierDepth: n, parent: r, inject: s, wrap: i }) { for (; this.depth > n;) this.closeFrontierNode(); if (i)
      for (let b = 0; b < i.length; b++) this.openFrontierNode(i[b]); let o = this.unplaced,
      l = r ? r.content : o.content,
      a = o.openStart - e,
      c = 0,
      d = [],
      { match: f, type: h } = this.frontier[n]; if (s) { for (let b = 0; b < s.childCount; b++) d.push(s.child(b));
      f = f.matchFragment(s) } let p = l.size + e - (o.content.size - o.openEnd); for (; c < l.childCount;) { let b = l.child(c),
        g = f.matchType(b.type); if (!g) break;
      c++, (c > 1 || a == 0 || b.content.size) && (f = g, d.push(oh(b.mark(h.allowedMarks(b.marks)), c == 1 ? a : 0, c == l.childCount ? p : -1))) } let m = c == l.childCount;
    m || (p = -1), this.placed = Qr(this.placed, n, A.from(d)), this.frontier[n].match = f, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode(); for (let b = 0, g = l; b < p; b++) { let x = g.lastChild;
      this.frontier.push({ type: x.type, match: x.contentMatchAt(x.childCount) }), g = x.content } this.unplaced = m ? e == 0 ? $.empty : new $(Zr(o.content, e - 1, 1), e - 1, p < 0 ? o.openEnd : e - 1) : new $(Zr(o.content, e, c), o.openStart, o.openEnd) } mustMoveInline() { if (!this.$to.parent.isTextblock) return -1; let e = this.frontier[this.depth],
      n; if (!e.type.isTextblock || !Qo(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth) return -1; let { depth: r } = this.$to, s = this.$to.after(r); for (; r > 1 && s == this.$to.end(--r);) ++s; return s } findCloseLevel(e) { e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) { let { match: r, type: s } = this.frontier[n], i = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), o = Qo(e, n, s, r, i); if (o) { for (let l = n - 1; l >= 0; l--) { let { match: a, type: c } = this.frontier[l], d = Qo(e, l, c, a, !0); if (!d || d.childCount) continue e } return { depth: n, fit: o, move: i ? e.doc.resolve(e.after(n + 1)) : e } } } } close(e) { let n = this.findCloseLevel(e); if (!n) return null; for (; this.depth > n.depth;) this.closeFrontierNode();
    n.fit.childCount && (this.placed = Qr(this.placed, n.depth, n.fit)), e = n.move; for (let r = n.depth + 1; r <= e.depth; r++) { let s = e.node(r),
        i = s.type.contentMatch.fillBefore(s.content, !0, e.index(r));
      this.openFrontierNode(s.type, s.attrs, i) } return e } openFrontierNode(e, n = null, r) { let s = this.frontier[this.depth];
    s.match = s.match.matchType(e), this.placed = Qr(this.placed, this.depth, A.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch }) } closeFrontierNode() { let n = this.frontier.pop().match.fillBefore(A.empty, !0);
    n.childCount && (this.placed = Qr(this.placed, this.frontier.length, n)) } }

function Zr(t, e, n) { return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(Zr(t.firstChild.content, e - 1, n))) }

function Qr(t, e, n) { return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(Qr(t.lastChild.content, e - 1, n))) }

function Gc(t, e) { for (let n = 0; n < e; n++) t = t.firstChild.content; return t }

function oh(t, e, n) { if (e <= 0) return t; let r = t.content; return e > 1 && (r = r.replaceChild(0, oh(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(A.empty, !0)))), t.copy(r) }

function Qo(t, e, n, r, s) { let i = t.node(e),
    o = s ? t.indexAfter(e) : t.index(e); if (o == i.childCount && !n.compatibleContent(i.type)) return null; let l = r.fillBefore(i.content, !0, o); return l && !Sb(n, i.content, o) ? l : null }

function Sb(t, e, n) { for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks)) return !0; return !1 }

function Cb(t) { return t.spec.defining || t.spec.definingForContent }

function Yc(t, e) { for (let n = 0;; n++) { let r = e < 0 ? t.firstChild : t.lastChild; if (!r || r.isAtom) return n;
    t = r.content } }

function wb(t, e, n, r) { if (!r.size) return t.deleteRange(e, n); let s = t.doc.resolve(e),
    i = t.doc.resolve(n); if (ih(s, i, r)) return t.step(new Oe(e, n, r)); let o = ah(s, i);
  o[o.length - 1] == 0 && o.pop(); let l = -(s.depth + 1);
  o.unshift(l); for (let h = s.depth, p = s.pos - 1; h > 0; h--, p--) { let m = s.node(h).type.spec; if (m.defining || m.definingAsContext || m.isolating) break;
    o.indexOf(h) > -1 ? l = h : s.before(h) == p && o.splice(1, 0, -h) } let a = o.indexOf(l),
    c = [],
    d = r.openStart; for (let h = r.content, p = 0;; p++) { let m = h.firstChild; if (c.push(m), p == r.openStart) break;
    h = m.content } for (let h = d - 1; h >= 0; h--) { let p = c[h],
      m = Cb(p.type); if (m && !p.sameMarkup(s.node(Math.abs(l) - 1))) d = h;
    else if (m || !p.type.isTextblock) break } for (let h = r.openStart; h >= 0; h--) { let p = (h + d + 1) % (r.openStart + 1),
      m = c[p]; if (m)
      for (let b = 0; b < o.length; b++) { let g = o[(b + a) % o.length],
          x = !0;
        g < 0 && (x = !1, g = -g); let C = s.node(g - 1),
          T = s.index(g - 1); if (C.canReplaceWith(T, T, m.type, m.marks)) return t.replace(s.before(g), x ? i.after(g) : n, new $(lh(r.content, 0, r.openStart, p), p, r.openEnd)) } } let f = t.steps.length; for (let h = o.length - 1; h >= 0 && (t.replace(e, n, r), !(t.steps.length > f)); h--) { let p = o[h];
    p < 0 || (e = s.before(p), n = i.after(p)) } }

function lh(t, e, n, r, s) { if (e < n) { let i = t.firstChild;
    t = t.replaceChild(0, i.copy(lh(i.content, e + 1, n, r, i))) } if (e > r) { let i = s.contentMatchAt(0),
      o = i.fillBefore(t).append(t);
    t = o.append(i.matchFragment(o).fillBefore(A.empty, !0)) } return t }

function vb(t, e, n, r) { if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) { let s = xb(t.doc, e, r.type);
    s != null && (e = n = s) } t.replaceRange(e, n, new $(A.from(r), 0, 0)) }

function Mb(t, e, n) { let r = t.doc.resolve(e),
    s = t.doc.resolve(n); if (r.parent.isTextblock && s.parent.isTextblock && r.start() != s.start() && r.parentOffset == 0 && s.parentOffset == 0) { let o = r.sharedDepth(n),
      l = !1; for (let a = r.depth; a > o; a--) r.node(a).type.spec.isolating && (l = !0); for (let a = s.depth; a > o; a--) s.node(a).type.spec.isolating && (l = !0); if (!l) { for (let a = r.depth; a > 0 && e == r.start(a); a--) e = r.before(a); for (let a = s.depth; a > 0 && n == s.start(a); a--) n = s.before(a);
      r = t.doc.resolve(e), s = t.doc.resolve(n) } } let i = ah(r, s); for (let o = 0; o < i.length; o++) { let l = i[o],
      a = o == i.length - 1; if (a && l == 0 || r.node(l).type.contentMatch.validEnd) return t.delete(r.start(l), s.end(l)); if (l > 0 && (a || r.node(l - 1).canReplace(r.index(l - 1), s.indexAfter(l - 1)))) return t.delete(r.before(l), s.after(l)) } for (let o = 1; o <= r.depth && o <= s.depth; o++)
    if (e - r.start(o) == r.depth - o && n > r.end(o) && s.end(o) - n != s.depth - o && r.start(o - 1) == s.start(o - 1) && r.node(o - 1).canReplace(r.index(o - 1), s.index(o - 1))) return t.delete(r.before(o), n);
  t.delete(e, n) }

function ah(t, e) { let n = [],
    r = Math.min(t.depth, e.depth); for (let s = r; s >= 0; s--) { let i = t.start(s); if (i < t.pos - (t.depth - s) || e.end(s) > e.pos + (e.depth - s) || t.node(s).type.spec.isolating || e.node(s).type.spec.isolating) break;
    (i == e.start(s) || s == t.depth && s == e.depth && t.parent.inlineContent && e.parent.inlineContent && s && e.start(s - 1) == i - 1) && n.push(s) } return n } class Er extends Ke { constructor(e, n, r) { super(), this.pos = e, this.attr = n, this.value = r } apply(e) { let n = e.nodeAt(this.pos); if (!n) return ze.fail("No node at attribute step's position"); let r = Object.create(null); for (let i in n.attrs) r[i] = n.attrs[i];
    r[this.attr] = this.value; let s = n.type.create(r, null, n.marks); return ze.fromReplace(e, this.pos, this.pos + 1, new $(A.from(s), 0, n.isLeaf ? 0 : 1)) } getMap() { return St.empty } invert(e) { return new Er(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]) } map(e) { let n = e.mapResult(this.pos, 1); return n.deletedAfter ? null : new Er(n.pos, this.attr, this.value) } toJSON() { return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value } } static fromJSON(e, n) { if (typeof n.pos != "number" || typeof n.attr != "string") throw new RangeError("Invalid input for AttrStep.fromJSON"); return new Er(n.pos, n.attr, n.value) } } Ke.jsonID("attr", Er);
class vs extends Ke { constructor(e, n) { super(), this.attr = e, this.value = n } apply(e) { let n = Object.create(null); for (let s in e.attrs) n[s] = e.attrs[s];
    n[this.attr] = this.value; let r = e.type.create(n, e.content, e.marks); return ze.ok(r) } getMap() { return St.empty } invert(e) { return new vs(this.attr, e.attrs[this.attr]) } map(e) { return this } toJSON() { return { stepType: "docAttr", attr: this.attr, value: this.value } } static fromJSON(e, n) { if (typeof n.attr != "string") throw new RangeError("Invalid input for DocAttrStep.fromJSON"); return new vs(n.attr, n.value) } } Ke.jsonID("docAttr", vs);
let Dr = class extends Error {};
Dr = function t(e) { let n = Error.call(this, e); return n.__proto__ = t.prototype, n };
Dr.prototype = Object.create(Error.prototype);
Dr.prototype.constructor = Dr;
Dr.prototype.name = "TransformError";
class Ba { constructor(e) { this.doc = e, this.steps = [], this.docs = [], this.mapping = new ws } get before() { return this.docs.length ? this.docs[0] : this.doc } step(e) { let n = this.maybeStep(e); if (n.failed) throw new Dr(n.failed); return this } maybeStep(e) { let n = e.apply(this.doc); return n.failed || this.addStep(e, n.doc), n } get docChanged() { return this.steps.length > 0 } changedRange() { let e = 1e9,
      n = -1e9; for (let r = 0; r < this.mapping.maps.length; r++) { let s = this.mapping.maps[r];
      r && (e = s.map(e, 1), n = s.map(n, -1)), s.forEach((i, o, l, a) => { e = Math.min(e, l), n = Math.max(n, a) }) } return e == 1e9 ? null : { from: e, to: n } } addStep(e, n) { this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = n } replace(e, n = e, r = $.empty) { let s = To(this.doc, e, n, r); return s && this.step(s), this } replaceWith(e, n, r) { return this.replace(e, n, new $(A.from(r), 0, 0)) } delete(e, n) { return this.replace(e, n, $.empty) } insert(e, n) { return this.replaceWith(e, e, n) } replaceRange(e, n, r) { return wb(this, e, n, r), this } replaceRangeWith(e, n, r) { return vb(this, e, n, r), this } deleteRange(e, n) { return Mb(this, e, n), this } lift(e, n) { return cb(this, e, n), this } join(e, n = 1) { return yb(this, e, n), this } wrap(e, n) { return fb(this, e, n), this } setBlockType(e, n = e, r, s = null) { return hb(this, e, n, r, s), this } setNodeMarkup(e, n, r = null, s) { return mb(this, e, n, r, s), this } setNodeAttribute(e, n, r) { return this.step(new Er(e, n, r)), this } setDocAttribute(e, n) { return this.step(new vs(e, n)), this } addNodeMark(e, n) { return this.step(new Cn(e, n)), this } removeNodeMark(e, n) { let r = this.doc.nodeAt(e); if (!r) throw new RangeError("No node at position " + e); if (n instanceof be) n.isInSet(r.marks) && this.step(new ar(e, n));
    else { let s = r.marks,
        i, o = []; for (; i = n.isInSet(s);) o.push(new ar(e, i)), s = i.removeFromSet(s); for (let l = o.length - 1; l >= 0; l--) this.step(o[l]) } return this } split(e, n = 1, r) { return gb(this, e, n, r), this } addMark(e, n, r) { return ob(this, e, n, r), this } removeMark(e, n, r) { return lb(this, e, n, r), this } clearIncompatible(e, n, r) { return Pa(this, e, n, r), this } }
const el = Object.create(null);
class G { constructor(e, n, r) { this.$anchor = e, this.$head = n, this.ranges = r || [new za(e.min(n), e.max(n))] } get anchor() { return this.$anchor.pos } get head() { return this.$head.pos } get from() { return this.$from.pos } get to() { return this.$to.pos } get $from() { return this.ranges[0].$from } get $to() { return this.ranges[0].$to } get empty() { let e = this.ranges; for (let n = 0; n < e.length; n++)
      if (e[n].$from.pos != e[n].$to.pos) return !1; return !0 } content() { return this.$from.doc.slice(this.from, this.to, !0) } replace(e, n = $.empty) { let r = n.content.lastChild,
      s = null; for (let l = 0; l < n.openEnd; l++) s = r, r = r.lastChild; let i = e.steps.length,
      o = this.ranges; for (let l = 0; l < o.length; l++) { let { $from: a, $to: c } = o[l], d = e.mapping.slice(i);
      e.replaceRange(d.map(a.pos), d.map(c.pos), l ? $.empty : n), l == 0 && Qc(e, i, (r ? r.isInline : s && s.isTextblock) ? -1 : 1) } } replaceWith(e, n) { let r = e.steps.length,
      s = this.ranges; for (let i = 0; i < s.length; i++) { let { $from: o, $to: l } = s[i], a = e.mapping.slice(r), c = a.map(o.pos), d = a.map(l.pos);
      i ? e.deleteRange(c, d) : (e.replaceRangeWith(c, d, n), Qc(e, r, n.isInline ? -1 : 1)) } } static findFrom(e, n, r = !1) { let s = e.parent.inlineContent ? new z(e) : kr(e.node(0), e.parent, e.pos, e.index(), n, r); if (s) return s; for (let i = e.depth - 1; i >= 0; i--) { let o = n < 0 ? kr(e.node(0), e.node(i), e.before(i + 1), e.index(i), n, r) : kr(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, n, r); if (o) return o } return null } static near(e, n = 1) { return this.findFrom(e, n) || this.findFrom(e, -n) || new wt(e.node(0)) } static atStart(e) { return kr(e, e, 0, 0, 1) || new wt(e) } static atEnd(e) { return kr(e, e, e.content.size, e.childCount, -1) || new wt(e) } static fromJSON(e, n) { if (!n || !n.type) throw new RangeError("Invalid input for Selection.fromJSON"); let r = el[n.type]; if (!r) throw new RangeError(`No selection type ${n.type} defined`); return r.fromJSON(e, n) } static jsonID(e, n) { if (e in el) throw new RangeError("Duplicate use of selection JSON ID " + e); return el[e] = n, n.prototype.jsonID = e, n } getBookmark() { return z.between(this.$anchor, this.$head).getBookmark() } } G.prototype.visible = !0;
class za { constructor(e, n) { this.$from = e, this.$to = n } }
let Xc = !1;

function Zc(t) {!Xc && !t.parent.inlineContent && (Xc = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")")) } class z extends G { constructor(e, n = e) { Zc(e), Zc(n), super(e, n) } get $cursor() { return this.$anchor.pos == this.$head.pos ? this.$head : null } map(e, n) { let r = e.resolve(n.map(this.head)); if (!r.parent.inlineContent) return G.near(r); let s = e.resolve(n.map(this.anchor)); return new z(s.parent.inlineContent ? s : r, r) } replace(e, n = $.empty) { if (super.replace(e, n), n == $.empty) { let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r) } } eq(e) { return e instanceof z && e.anchor == this.anchor && e.head == this.head } getBookmark() { return new Ao(this.anchor, this.head) } toJSON() { return { type: "text", anchor: this.anchor, head: this.head } } static fromJSON(e, n) { if (typeof n.anchor != "number" || typeof n.head != "number") throw new RangeError("Invalid input for TextSelection.fromJSON"); return new z(e.resolve(n.anchor), e.resolve(n.head)) } static create(e, n, r = n) { let s = e.resolve(n); return new this(s, r == n ? s : e.resolve(r)) } static between(e, n, r) { let s = e.pos - n.pos; if ((!r || s) && (r = s >= 0 ? 1 : -1), !n.parent.inlineContent) { let i = G.findFrom(n, r, !0) || G.findFrom(n, -r, !0); if (i) n = i.$head;
      else return G.near(n, r) } return e.parent.inlineContent || (s == 0 ? e = n : (e = (G.findFrom(e, -r, !0) || G.findFrom(e, r, !0)).$anchor, e.pos < n.pos != s < 0 && (e = n))), new z(e, n) } } G.jsonID("text", z);
class Ao { constructor(e, n) { this.anchor = e, this.head = n } map(e) { return new Ao(e.map(this.anchor), e.map(this.head)) } resolve(e) { return z.between(e.resolve(this.anchor), e.resolve(this.head)) } } class K extends G { constructor(e) { let n = e.nodeAfter,
      r = e.node(0).resolve(e.pos + n.nodeSize);
    super(e, r), this.node = n } map(e, n) { let { deleted: r, pos: s } = n.mapResult(this.anchor), i = e.resolve(s); return r ? G.near(i) : new K(i) } content() { return new $(A.from(this.node), 0, 0) } eq(e) { return e instanceof K && e.anchor == this.anchor } toJSON() { return { type: "node", anchor: this.anchor } } getBookmark() { return new Fa(this.anchor) } static fromJSON(e, n) { if (typeof n.anchor != "number") throw new RangeError("Invalid input for NodeSelection.fromJSON"); return new K(e.resolve(n.anchor)) } static create(e, n) { return new K(e.resolve(n)) } static isSelectable(e) { return !e.isText && e.type.spec.selectable !== !1 } } K.prototype.visible = !1;
G.jsonID("node", K);
class Fa { constructor(e) { this.anchor = e } map(e) { let { deleted: n, pos: r } = e.mapResult(this.anchor); return n ? new Ao(r, r) : new Fa(r) } resolve(e) { let n = e.resolve(this.anchor),
      r = n.nodeAfter; return r && K.isSelectable(r) ? new K(n) : G.near(n) } } class wt extends G { constructor(e) { super(e.resolve(0), e.resolve(e.content.size)) } replace(e, n = $.empty) { if (n == $.empty) { e.delete(0, e.doc.content.size); let r = G.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r) } else super.replace(e, n) } toJSON() { return { type: "all" } } static fromJSON(e) { return new wt(e) } map(e) { return new wt(e) } eq(e) { return e instanceof wt } getBookmark() { return Tb } } G.jsonID("all", wt);
const Tb = { map() { return this }, resolve(t) { return new wt(t) } };

function kr(t, e, n, r, s, i = !1) { if (e.inlineContent) return z.create(t, n); for (let o = r - (s > 0 ? 0 : 1); s > 0 ? o < e.childCount : o >= 0; o += s) { let l = e.child(o); if (l.isAtom) { if (!i && K.isSelectable(l)) return K.create(t, n - (s < 0 ? l.nodeSize : 0)) } else { let a = kr(t, l, n + s, s < 0 ? l.childCount : 0, s, i); if (a) return a } n += l.nodeSize * s } return null }

function Qc(t, e, n) { let r = t.steps.length - 1; if (r < e) return; let s = t.steps[r]; if (!(s instanceof Oe || s instanceof Xe)) return; let i = t.mapping.maps[r],
    o;
  i.forEach((l, a, c, d) => { o == null && (o = d) }), t.setSelection(G.near(t.doc.resolve(o), n)) }
const ed = 1,
  Xs = 2,
  td = 4;
class Ab extends Ba { constructor(e) { super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks } get selection() { return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection } setSelection(e) { if (e.$from.doc != this.doc) throw new RangeError("Selection passed to setSelection must point at the current document"); return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | ed) & ~Xs, this.storedMarks = null, this } get selectionSet() { return (this.updated & ed) > 0 } setStoredMarks(e) { return this.storedMarks = e, this.updated |= Xs, this } ensureMarks(e) { return be.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this } addStoredMark(e) { return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks())) } removeStoredMark(e) { return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks())) } get storedMarksSet() { return (this.updated & Xs) > 0 } addStep(e, n) { super.addStep(e, n), this.updated = this.updated & ~Xs, this.storedMarks = null } setTime(e) { return this.time = e, this } replaceSelection(e) { return this.selection.replace(this, e), this } replaceSelectionWith(e, n = !0) { let r = this.selection; return n && (e = e.mark(this.storedMarks || (r.empty ? r.$from.marks() : r.$from.marksAcross(r.$to) || be.none))), r.replaceWith(this, e), this } deleteSelection() { return this.selection.replace(this), this } insertText(e, n, r) { let s = this.doc.type.schema; if (n == null) return e ? this.replaceSelectionWith(s.text(e), !0) : this.deleteSelection(); { if (r == null && (r = n), !e) return this.deleteRange(n, r); let i = this.storedMarks; if (!i) { let o = this.doc.resolve(n);
        i = r == n ? o.marks() : o.marksAcross(this.doc.resolve(r)) } return this.replaceRangeWith(n, r, s.text(e, i)), !this.selection.empty && this.selection.to == n + e.length && this.setSelection(G.near(this.selection.$to)), this } } setMeta(e, n) { return this.meta[typeof e == "string" ? e : e.key] = n, this } getMeta(e) { return this.meta[typeof e == "string" ? e : e.key] } get isGeneric() { for (let e in this.meta) return !1; return !0 } scrollIntoView() { return this.updated |= td, this } get scrolledIntoView() { return (this.updated & td) > 0 } }

function nd(t, e) { return !e || !t ? t : t.bind(e) } class es { constructor(e, n, r) { this.name = e, this.init = nd(n.init, r), this.apply = nd(n.apply, r) } }
const Nb = [new es("doc", { init(t) { return t.doc || t.schema.topNodeType.createAndFill() }, apply(t) { return t.doc } }), new es("selection", { init(t, e) { return t.selection || G.atStart(e.doc) }, apply(t) { return t.selection } }), new es("storedMarks", { init(t) { return t.storedMarks || null }, apply(t, e, n, r) { return r.selection.$cursor ? t.storedMarks : null } }), new es("scrollToSelection", { init() { return 0 }, apply(t, e) { return t.scrolledIntoView ? e + 1 : e } })];
class tl { constructor(e, n) { this.schema = e, this.plugins = [], this.pluginsByKey = Object.create(null), this.fields = Nb.slice(), n && n.forEach(r => { if (this.pluginsByKey[r.key]) throw new RangeError("Adding different instances of a keyed plugin (" + r.key + ")");
      this.plugins.push(r), this.pluginsByKey[r.key] = r, r.spec.state && this.fields.push(new es(r.key, r.spec.state, r)) }) } } class on { constructor(e) { this.config = e } get schema() { return this.config.schema } get plugins() { return this.config.plugins } apply(e) { return this.applyTransaction(e).state } filterTransaction(e, n = -1) { for (let r = 0; r < this.config.plugins.length; r++)
      if (r != n) { let s = this.config.plugins[r]; if (s.spec.filterTransaction && !s.spec.filterTransaction.call(s, e, this)) return !1 } return !0 } applyTransaction(e) { if (!this.filterTransaction(e)) return { state: this, transactions: [] }; let n = [e],
      r = this.applyInner(e),
      s = null; for (;;) { let i = !1; for (let o = 0; o < this.config.plugins.length; o++) { let l = this.config.plugins[o]; if (l.spec.appendTransaction) { let a = s ? s[o].n : 0,
            c = s ? s[o].state : this,
            d = a < n.length && l.spec.appendTransaction.call(l, a ? n.slice(a) : n, c, r); if (d && r.filterTransaction(d, o)) { if (d.setMeta("appendedTransaction", e), !s) { s = []; for (let f = 0; f < this.config.plugins.length; f++) s.push(f < o ? { state: r, n: n.length } : { state: this, n: 0 }) } n.push(d), r = r.applyInner(d), i = !0 } s && (s[o] = { state: r, n: n.length }) } } if (!i) return { state: r, transactions: n } } } applyInner(e) { if (!e.before.eq(this.doc)) throw new RangeError("Applying a mismatched transaction"); let n = new on(this.config),
      r = this.config.fields; for (let s = 0; s < r.length; s++) { let i = r[s];
      n[i.name] = i.apply(e, this[i.name], this, n) } return n } get tr() { return new Ab(this) } static create(e) { let n = new tl(e.doc ? e.doc.type.schema : e.schema, e.plugins),
      r = new on(n); for (let s = 0; s < n.fields.length; s++) r[n.fields[s].name] = n.fields[s].init(e, r); return r } reconfigure(e) { let n = new tl(this.schema, e.plugins),
      r = n.fields,
      s = new on(n); for (let i = 0; i < r.length; i++) { let o = r[i].name;
      s[o] = this.hasOwnProperty(o) ? this[o] : r[i].init(e, s) } return s } toJSON(e) { let n = { doc: this.doc.toJSON(), selection: this.selection.toJSON() }; if (this.storedMarks && (n.storedMarks = this.storedMarks.map(r => r.toJSON())), e && typeof e == "object")
      for (let r in e) { if (r == "doc" || r == "selection") throw new RangeError("The JSON fields `doc` and `selection` are reserved"); let s = e[r],
          i = s.spec.state;
        i && i.toJSON && (n[r] = i.toJSON.call(s, this[s.key])) }
    return n } static fromJSON(e, n, r) { if (!n) throw new RangeError("Invalid input for EditorState.fromJSON"); if (!e.schema) throw new RangeError("Required config field 'schema' missing"); let s = new tl(e.schema, e.plugins),
      i = new on(s); return s.fields.forEach(o => { if (o.name == "doc") i.doc = tr.fromJSON(e.schema, n.doc);
      else if (o.name == "selection") i.selection = G.fromJSON(i.doc, n.selection);
      else if (o.name == "storedMarks") n.storedMarks && (i.storedMarks = n.storedMarks.map(e.schema.markFromJSON));
      else { if (r)
          for (let l in r) { let a = r[l],
              c = a.spec.state; if (a.key == o.name && c && c.fromJSON && Object.prototype.hasOwnProperty.call(n, l)) { i[o.name] = c.fromJSON.call(a, e, n[l], i); return } } i[o.name] = o.init(e, i) } }), i } }

function ch(t, e, n) { for (let r in t) { let s = t[r];
    s instanceof Function ? s = s.bind(e) : r == "handleDOMEvents" && (s = ch(s, e, {})), n[r] = s } return n } class ae { constructor(e) { this.spec = e, this.props = {}, e.props && ch(e.props, this, this.props), this.key = e.key ? e.key.key : dh("plugin") } getState(e) { return e[this.key] } }
const nl = Object.create(null);

function dh(t) { return t in nl ? t + "$" + ++nl[t] : (nl[t] = 0, t + "$") } class ye { constructor(e = "key") { this.key = dh(e) } get(e) { return e.config.pluginsByKey[this.key] } getState(e) { return e[this.key] } }
const uh = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);

function fh(t, e) { let { $cursor: n } = t.selection; return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n }
const hh = (t, e, n) => { let r = fh(t, n); if (!r) return !1; let s = Ha(r); if (!s) { let o = r.blockRange(),
        l = o && Hr(o); return l == null ? !1 : (e && e(t.tr.lift(o, l).scrollIntoView()), !0) } let i = s.nodeBefore; if (Ch(t, s, e, -1)) return !0; if (r.parent.content.size == 0 && (Ir(i, "end") || K.isSelectable(i)))
      for (let o = r.depth;; o--) { let l = To(t.doc, r.before(o), r.after(o), $.empty); if (l && l.slice.size < l.to - l.from) { if (e) { let a = t.tr.step(l);
            a.setSelection(Ir(i, "end") ? G.findFrom(a.doc.resolve(a.mapping.map(s.pos, -1)), -1) : K.create(a.doc, s.pos - i.nodeSize)), e(a.scrollIntoView()) } return !0 } if (o == 1 || r.node(o - 1).childCount > 1) break }
    return i.isAtom && s.depth == r.depth - 1 ? (e && e(t.tr.delete(s.pos - i.nodeSize, s.pos).scrollIntoView()), !0) : !1 },
  Eb = (t, e, n) => { let r = fh(t, n); if (!r) return !1; let s = Ha(r); return s ? ph(t, s, e) : !1 },
  jb = (t, e, n) => { let r = gh(t, n); if (!r) return !1; let s = Wa(r); return s ? ph(t, s, e) : !1 };

function ph(t, e, n) { let r = e.nodeBefore,
    s = r,
    i = e.pos - 1; for (; !s.isTextblock; i--) { if (s.type.spec.isolating) return !1; let d = s.lastChild; if (!d) return !1;
    s = d } let o = e.nodeAfter,
    l = o,
    a = e.pos + 1; for (; !l.isTextblock; a++) { if (l.type.spec.isolating) return !1; let d = l.firstChild; if (!d) return !1;
    l = d } let c = To(t.doc, i, a, $.empty); if (!c || c.from != i || c instanceof Oe && c.slice.size >= a - i) return !1; if (n) { let d = t.tr.step(c);
    d.setSelection(z.create(d.doc, i)), n(d.scrollIntoView()) } return !0 }

function Ir(t, e, n = !1) { for (let r = t; r; r = e == "start" ? r.firstChild : r.lastChild) { if (r.isTextblock) return !0; if (n && r.childCount != 1) return !1 } return !1 }
const mh = (t, e, n) => { let { $head: r, empty: s } = t.selection, i = r; if (!s) return !1; if (r.parent.isTextblock) { if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0) return !1;
    i = Ha(r) } let o = i && i.nodeBefore; return !o || !K.isSelectable(o) ? !1 : (e && e(t.tr.setSelection(K.create(t.doc, i.pos - o.nodeSize)).scrollIntoView()), !0) };

function Ha(t) { if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) { if (t.index(e) > 0) return t.doc.resolve(t.before(e + 1)); if (t.node(e).type.spec.isolating) break }
  return null }

function gh(t, e) { let { $cursor: n } = t.selection; return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n }
const bh = (t, e, n) => { let r = gh(t, n); if (!r) return !1; let s = Wa(r); if (!s) return !1; let i = s.nodeAfter; if (Ch(t, s, e, 1)) return !0; if (r.parent.content.size == 0 && (Ir(i, "start") || K.isSelectable(i))) { let o = To(t.doc, r.before(), r.after(), $.empty); if (o && o.slice.size < o.to - o.from) { if (e) { let l = t.tr.step(o);
          l.setSelection(Ir(i, "start") ? G.findFrom(l.doc.resolve(l.mapping.map(s.pos)), 1) : K.create(l.doc, l.mapping.map(s.pos))), e(l.scrollIntoView()) } return !0 } } return i.isAtom && s.depth == r.depth - 1 ? (e && e(t.tr.delete(s.pos, s.pos + i.nodeSize).scrollIntoView()), !0) : !1 },
  yh = (t, e, n) => { let { $head: r, empty: s } = t.selection, i = r; if (!s) return !1; if (r.parent.isTextblock) { if (n ? !n.endOfTextblock("forward", t) : r.parentOffset < r.parent.content.size) return !1;
      i = Wa(r) } let o = i && i.nodeAfter; return !o || !K.isSelectable(o) ? !1 : (e && e(t.tr.setSelection(K.create(t.doc, i.pos)).scrollIntoView()), !0) };

function Wa(t) { if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) { let n = t.node(e); if (t.index(e) + 1 < n.childCount) return t.doc.resolve(t.after(e + 1)); if (n.type.spec.isolating) break }
  return null }
const Ob = (t, e) => { let n = t.selection,
      r = n instanceof K,
      s; if (r) { if (n.node.isTextblock || !Dn(t.doc, n.from)) return !1;
      s = n.from } else if (s = Mo(t.doc, n.from, -1), s == null) return !1; if (e) { let i = t.tr.join(s);
      r && i.setSelection(K.create(i.doc, s - t.doc.resolve(s).nodeBefore.nodeSize)), e(i.scrollIntoView()) } return !0 },
  Rb = (t, e) => { let n = t.selection,
      r; if (n instanceof K) { if (n.node.isTextblock || !Dn(t.doc, n.to)) return !1;
      r = n.to } else if (r = Mo(t.doc, n.to, 1), r == null) return !1; return e && e(t.tr.join(r).scrollIntoView()), !0 },
  Lb = (t, e) => { let { $from: n, $to: r } = t.selection, s = n.blockRange(r), i = s && Hr(s); return i == null ? !1 : (e && e(t.tr.lift(s, i).scrollIntoView()), !0) },
  xh = (t, e) => { let { $head: n, $anchor: r } = t.selection; return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0) };

function Va(t) { for (let e = 0; e < t.edgeCount; e++) { let { type: n } = t.edge(e); if (n.isTextblock && !n.hasRequiredAttrs()) return n } return null }
const Db = (t, e) => { let { $head: n, $anchor: r } = t.selection; if (!n.parent.type.spec.code || !n.sameParent(r)) return !1; let s = n.node(-1),
      i = n.indexAfter(-1),
      o = Va(s.contentMatchAt(i)); if (!o || !s.canReplaceWith(i, i, o)) return !1; if (e) { let l = n.after(),
        a = t.tr.replaceWith(l, l, o.createAndFill());
      a.setSelection(G.near(a.doc.resolve(l), 1)), e(a.scrollIntoView()) } return !0 },
  kh = (t, e) => { let n = t.selection,
      { $from: r, $to: s } = n; if (n instanceof wt || r.parent.inlineContent || s.parent.inlineContent) return !1; let i = Va(s.parent.contentMatchAt(s.indexAfter())); if (!i || !i.isTextblock) return !1; if (e) { let o = (!r.parentOffset && s.index() < s.parent.childCount ? r : s).pos,
        l = t.tr.insert(o, i.createAndFill());
      l.setSelection(z.create(l.doc, o + 1)), e(l.scrollIntoView()) } return !0 },
  Sh = (t, e) => { let { $cursor: n } = t.selection; if (!n || n.parent.content.size) return !1; if (n.depth > 1 && n.after() != n.end(-1)) { let i = n.before(); if (cn(t.doc, i)) return e && e(t.tr.split(i).scrollIntoView()), !0 } let r = n.blockRange(),
      s = r && Hr(r); return s == null ? !1 : (e && e(t.tr.lift(r, s).scrollIntoView()), !0) };

function Ib(t) { return (e, n) => { if (e.selection instanceof K && e.selection.node.isBlock) { let { $from: p } = e.selection; return !p.parentOffset || !cn(e.doc, p.pos) ? !1 : (n && n(e.tr.split(p.pos).scrollIntoView()), !0) } if (!e.selection.$from.depth) return !1; let r = e.tr;!e.selection.empty && (e.selection instanceof z || e.selection instanceof wt) && r.deleteSelection(); let { $from: s } = r.selection, i = r.steps.length, o = [], l, a, c = !1, d = !1; for (let p = s.depth;; p--)
      if (s.node(p).isBlock) { c = s.end(p) == s.pos + (s.depth - p), d = s.start(p) == s.pos - (s.depth - p), a = Va(s.node(p - 1).contentMatchAt(s.indexAfter(p - 1))), o.unshift(c && a ? { type: a } : null), l = p; break } else { if (p == 1) return !1;
        o.unshift(null) } let f = s.pos,
      h = cn(r.doc, f, o.length, o); if (h || (o[0] = a ? { type: a } : null, h = cn(r.doc, f, o.length, o)), !h) return !1; if (r.split(f, o.length, o), !c && d && s.node(l).type != a) { let p = r.mapping.slice(i),
        m = p.map(s.before(l)),
        b = r.doc.resolve(m);
      a && s.node(l - 1).canReplaceWith(b.index(), b.index() + 1, a) && r.setNodeMarkup(p.map(s.before(l)), a) } return n && n(r.scrollIntoView()), !0 } }
const Pb = Ib(),
  $b = (t, e) => { let { $from: n, to: r } = t.selection, s, i = n.sharedDepth(r); return i == 0 ? !1 : (s = n.before(i), e && e(t.tr.setSelection(K.create(t.doc, s))), !0) };

function Bb(t, e, n) { let r = e.nodeBefore,
    s = e.nodeAfter,
    i = e.index(); return !r || !s || !r.type.compatibleContent(s.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(s.isTextblock || Dn(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0) }

function Ch(t, e, n, r) { let s = e.nodeBefore,
    i = e.nodeAfter,
    o, l, a = s.type.spec.isolating || i.type.spec.isolating; if (!a && Bb(t, e, n)) return !0; let c = !a && e.parent.canReplace(e.index(), e.index() + 1); if (c && (o = (l = s.contentMatchAt(s.childCount)).findWrapping(i.type)) && l.matchType(o[0] || i.type).validEnd) { if (n) { let p = e.pos + i.nodeSize,
        m = A.empty; for (let x = o.length - 1; x >= 0; x--) m = A.from(o[x].create(null, m));
      m = A.from(s.copy(m)); let b = t.tr.step(new Xe(e.pos - 1, p, e.pos, p, new $(m, 1, 0), o.length, !0)),
        g = b.doc.resolve(p + 2 * o.length);
      g.nodeAfter && g.nodeAfter.type == s.type && Dn(b.doc, g.pos) && b.join(g.pos), n(b.scrollIntoView()) } return !0 } let d = i.type.spec.isolating || r > 0 && a ? null : G.findFrom(e, 1),
    f = d && d.$from.blockRange(d.$to),
    h = f && Hr(f); if (h != null && h >= e.depth) return n && n(t.tr.lift(f, h).scrollIntoView()), !0; if (c && Ir(i, "start", !0) && Ir(s, "end")) { let p = s,
      m = []; for (; m.push(p), !p.isTextblock;) p = p.lastChild; let b = i,
      g = 1; for (; !b.isTextblock; b = b.firstChild) g++; if (p.canReplace(p.childCount, p.childCount, b.content)) { if (n) { let x = A.empty; for (let T = m.length - 1; T >= 0; T--) x = A.from(m[T].copy(x)); let C = t.tr.step(new Xe(e.pos - m.length, e.pos + i.nodeSize, e.pos + g, e.pos + i.nodeSize - g, new $(x, m.length, 0), 0, !0));
        n(C.scrollIntoView()) } return !0 } } return !1 }

function wh(t) { return function(e, n) { let r = e.selection,
      s = t < 0 ? r.$from : r.$to,
      i = s.depth; for (; s.node(i).isInline;) { if (!i) return !1;
      i-- } return s.node(i).isTextblock ? (n && n(e.tr.setSelection(z.create(e.doc, t < 0 ? s.start(i) : s.end(i)))), !0) : !1 } }
const zb = wh(-1),
  Fb = wh(1);

function Hb(t, e = null) { return function(n, r) { let { $from: s, $to: i } = n.selection, o = s.blockRange(i), l = o && $a(o, t, e); return l ? (r && r(n.tr.wrap(o, l).scrollIntoView()), !0) : !1 } }

function rd(t, e = null) { return function(n, r) { let s = !1; for (let i = 0; i < n.selection.ranges.length && !s; i++) { let { $from: { pos: o }, $to: { pos: l } } = n.selection.ranges[i];
      n.doc.nodesBetween(o, l, (a, c) => { if (s) return !1; if (!(!a.isTextblock || a.hasMarkup(t, e)))
          if (a.type == t) s = !0;
          else { let d = n.doc.resolve(c),
              f = d.index();
            s = d.parent.canReplaceWith(f, f + 1, t) } }) } if (!s) return !1; if (r) { let i = n.tr; for (let o = 0; o < n.selection.ranges.length; o++) { let { $from: { pos: l }, $to: { pos: a } } = n.selection.ranges[o];
        i.setBlockType(l, a, t, e) } r(i.scrollIntoView()) } return !0 } }

function _a(...t) { return function(e, n, r) { for (let s = 0; s < t.length; s++)
      if (t[s](e, n, r)) return !0; return !1 } } _a(uh, hh, mh);
_a(uh, bh, yh);
_a(xh, kh, Sh, Pb);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";

function Wb(t, e = null) { return function(n, r) { let { $from: s, $to: i } = n.selection, o = s.blockRange(i); if (!o) return !1; let l = r ? n.tr : null; return Vb(l, o, t, e) ? (r && r(l.scrollIntoView()), !0) : !1 } }

function Vb(t, e, n, r = null) { let s = !1,
    i = e,
    o = e.$from.doc; if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) { if (e.$from.index(e.depth - 1) == 0) return !1; let a = o.resolve(e.start - 2);
    i = new Ni(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new Ni(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), s = !0 } let l = $a(i, n, r, e); return l ? (t && _b(t, e, l, s, n), !0) : !1 }

function _b(t, e, n, r, s) { let i = A.empty; for (let d = n.length - 1; d >= 0; d--) i = A.from(n[d].type.create(n[d].attrs, i));
  t.step(new Xe(e.start - (r ? 2 : 0), e.end, e.start, e.end, new $(i, 0, 0), n.length, !0)); let o = 0; for (let d = 0; d < n.length; d++) n[d].type == s && (o = d + 1); let l = n.length - o,
    a = e.start + n.length - (r ? 2 : 0),
    c = e.parent; for (let d = e.startIndex, f = e.endIndex, h = !0; d < f; d++, h = !1) !h && cn(t.doc, a, l) && (t.split(a, l), a += 2 * l), a += c.child(d).nodeSize; return t }

function Ub(t) { return function(e, n) { let { $from: r, $to: s } = e.selection, i = r.blockRange(s, o => o.childCount > 0 && o.firstChild.type == t); return i ? n ? r.node(i.depth - 1).type == t ? Kb(e, n, t, i) : qb(e, n, i) : !0 : !1 } }

function Kb(t, e, n, r) { let s = t.tr,
    i = r.end,
    o = r.$to.end(r.depth);
  i < o && (s.step(new Xe(i - 1, o, i, o, new $(A.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Ni(s.doc.resolve(r.$from.pos), s.doc.resolve(o), r.depth)); const l = Hr(r); if (l == null) return !1;
  s.lift(r, l); let a = s.doc.resolve(s.mapping.map(i, -1) - 1); return Dn(s.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && s.join(a.pos), e(s.scrollIntoView()), !0 }

function qb(t, e, n) { let r = t.tr,
    s = n.parent; for (let p = n.end, m = n.endIndex - 1, b = n.startIndex; m > b; m--) p -= s.child(m).nodeSize, r.delete(p - 1, p + 1); let i = r.doc.resolve(n.start),
    o = i.nodeAfter; if (r.mapping.map(n.end) != n.start + i.nodeAfter.nodeSize) return !1; let l = n.startIndex == 0,
    a = n.endIndex == s.childCount,
    c = i.node(-1),
    d = i.index(-1); if (!c.canReplace(d + (l ? 0 : 1), d + 1, o.content.append(a ? A.empty : A.from(s)))) return !1; let f = i.pos,
    h = f + o.nodeSize; return r.step(new Xe(f - (l ? 1 : 0), h + (a ? 1 : 0), f + 1, h - 1, new $((l ? A.empty : A.from(s.copy(A.empty))).append(a ? A.empty : A.from(s.copy(A.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0 }

function Jb(t) { return function(e, n) { let { $from: r, $to: s } = e.selection, i = r.blockRange(s, c => c.childCount > 0 && c.firstChild.type == t); if (!i) return !1; let o = i.startIndex; if (o == 0) return !1; let l = i.parent,
      a = l.child(o - 1); if (a.type != t) return !1; if (n) { let c = a.lastChild && a.lastChild.type == l.type,
        d = A.from(c ? t.create() : null),
        f = new $(A.from(t.create(null, A.from(l.type.create(null, d)))), c ? 3 : 1, 0),
        h = i.start,
        p = i.end;
      n(e.tr.step(new Xe(h - (c ? 3 : 1), p, h, p, f, 1, !0)).scrollIntoView()) } return !0 } }
const nt = function(t) { for (var e = 0;; e++)
      if (t = t.previousSibling, !t) return e },
  Pr = function(t) { let e = t.assignedSlot || t.parentNode; return e && e.nodeType == 11 ? e.host : e };
let zl = null;
const tn = function(t, e, n) { let r = zl || (zl = document.createRange()); return r.setEnd(t, n ?? t.nodeValue.length), r.setStart(t, e || 0), r },
  Gb = function() { zl = null },
  cr = function(t, e, n, r) { return n && (sd(t, e, n, r, -1) || sd(t, e, n, r, 1)) },
  Yb = /^(img|br|input|textarea|hr)$/i;

function sd(t, e, n, r, s) { for (var i;;) { if (t == n && e == r) return !0; if (e == (s < 0 ? 0 : ct(t))) { let o = t.parentNode; if (!o || !J(o) || $s(t) || Yb.test(t.nodeName) || t.contentEditable == "false") return !1;
      e = nt(t) + (s < 0 ? 0 : 1), t = o } else if (J(t)) { let o = t.childNodes[e + (s < 0 ? -1 : 0)]; if (J(o) && o.contentEditable == "false")
        if (!((i = o.pmViewDesc) === null || i === void 0) && i.ignoreForSelection) e += s;
        else return !1;
      else t = o, e = s < 0 ? ct(t) : 0 } else return !1 } }

function ct(t) { return t.nodeType == 3 ? t.nodeValue.length : t.childNodes.length }

function J(t) { return t.nodeType == 1 }

function Ue(t) { return t.nodeType == 3 }

function dr(t, e) { return e ? t.contains(J(e) ? e : e.parentNode) : !1 }

function Xb(t, e) { for (;;) { if (Ue(t) && e) return t; if (J(t) && e > 0) { if (t.contentEditable == "false") return null;
      t = t.childNodes[e - 1], e = ct(t) } else if (t.parentNode && !$s(t)) e = nt(t), t = t.parentNode;
    else return null } }

function Zb(t, e) { for (;;) { if (Ue(t) && e < t.nodeValue.length) return t; if (J(t) && e < t.childNodes.length) { if (t.contentEditable == "false") return null;
      t = t.childNodes[e], e = 0 } else if (t.parentNode && !$s(t)) e = nt(t) + 1, t = t.parentNode;
    else return null } }

function Qb(t, e, n) { for (let r = e == 0, s = e == ct(t); r || s;) { if (t == n) return !0; let i = nt(t); if (t = t.parentNode, !t) return !1;
    r = r && i == 0, s = s && i == ct(t) } }

function $s(t) { let e; for (let n = t; n && !(e = n.pmViewDesc); n = n.parentNode); return e && e.node && e.node.isBlock && (e.dom == t || e.contentDOM == t) }
const No = function(t) { return t.focusNode && cr(t.focusNode, t.focusOffset, t.anchorNode, t.anchorOffset) };

function Vn(t, e) { let n = document.createEvent("Event"); return n.initEvent("keydown", !0, !0), n.keyCode = t, n.key = n.code = e, n }

function ey(t) { let e = t.activeElement; for (; e && e.shadowRoot;) e = e.shadowRoot.activeElement; return e }

function ty(t, e, n) { if (t.caretPositionFromPoint) try { let r = t.caretPositionFromPoint(e, n); if (r) return { node: r.offsetNode, offset: Math.min(ct(r.offsetNode), r.offset) } } catch {}
  if (t.caretRangeFromPoint) { let r = t.caretRangeFromPoint(e, n); if (r) return { node: r.startContainer, offset: Math.min(ct(r.startContainer), r.startOffset) } } }
const qt = typeof navigator < "u" ? navigator : null,
  id = typeof document < "u" ? document : null,
  In = qt && qt.userAgent || "",
  Fl = /Edge\/(\d+)/.exec(In),
  vh = /MSIE \d/.exec(In),
  Hl = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(In),
  bt = !!(vh || Hl || Fl),
  Mn = vh ? document.documentMode : Hl ? +Hl[1] : Fl ? +Fl[1] : 0,
  vt = !bt && /gecko\/(\d+)/i.test(In);
vt && +(/Firefox\/(\d+)/.exec(In) || [0, 0])[1];
const Wl = !bt && /Chrome\/(\d+)/.exec(In),
  st = !!Wl,
  Mh = Wl ? +Wl[1] : 0,
  dt = !bt && !!qt && /Apple Computer/.test(qt.vendor),
  $r = dt && (/Mobile\/\w+/.test(In) || !!qt && qt.maxTouchPoints > 2),
  jt = $r || (qt ? /Mac/.test(qt.platform) : !1),
  Th = qt ? /Win/.test(qt.platform) : !1,
  ln = /Android \d/.test(In),
  Eo = !!id && "webkitFontSmoothing" in id.documentElement.style,
  ny = Eo ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;

function ry(t) { let e = t.defaultView && t.defaultView.visualViewport; return e ? { left: 0, right: e.width, top: 0, bottom: e.height } : { left: 0, right: t.documentElement.clientWidth, top: 0, bottom: t.documentElement.clientHeight } }

function Gt(t, e) { return typeof t == "number" ? t : t[e] }

function sy(t) { let e = t.getBoundingClientRect(),
    n = e.width / t.offsetWidth || 1,
    r = e.height / t.offsetHeight || 1; return { left: e.left, right: e.left + t.clientWidth * n, top: e.top, bottom: e.top + t.clientHeight * r } }

function od(t, e, n) { if (!Vl(e) && e.left == 0) return; let r = t.someProp("scrollThreshold") || 0,
    s = t.someProp("scrollMargin") || 5,
    i = t.dom.ownerDocument; for (let o = n || t.dom; o;) { if (!J(o)) { o = Pr(o); continue } let l = o == i.body,
      a = l ? ry(i) : sy(o),
      c = 0,
      d = 0; if (e.top < a.top + Gt(r, "top") ? d = -(a.top - e.top + Gt(s, "top")) : e.bottom > a.bottom - Gt(r, "bottom") && (d = e.bottom - e.top > a.bottom - a.top ? e.top + Gt(s, "top") - a.top : e.bottom - a.bottom + Gt(s, "bottom")), e.left < a.left + Gt(r, "left") ? c = -(a.left - e.left + Gt(s, "left")) : e.right > a.right - Gt(r, "right") && (c = e.right - a.right + Gt(s, "right")), c || d)
      if (l) i.defaultView.scrollBy(c, d);
      else { let h = o.scrollLeft,
          p = o.scrollTop;
        d && (o.scrollTop += d), c && (o.scrollLeft += c); let m = o.scrollLeft - h,
          b = o.scrollTop - p;
        e = { left: e.left - m, top: e.top - b, right: e.right - m, bottom: e.bottom - b } } let f = l ? "fixed" : getComputedStyle(o).position; if (/^(fixed|sticky)$/.test(f)) break;
    o = f == "absolute" ? o.offsetParent : Pr(o) } }

function iy(t) { let e = t.dom.getBoundingClientRect(),
    n = Math.max(0, e.top),
    r, s; for (let i = (e.left + e.right) / 2, o = n + 1; o < Math.min(innerHeight, e.bottom); o += 5) { let l = t.root.elementFromPoint(i, o); if (!l || l == t.dom || !t.dom.contains(l)) continue; let a = l.getBoundingClientRect(); if (a.top >= n - 20) { r = l, s = a.top; break } } return { refDOM: r, refTop: s, stack: Ah(t.dom) } }

function Ah(t) { let e = [],
    n = t.ownerDocument; for (let r = t; r && (e.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), t != n); r = Pr(r)); return e }

function oy({ refDOM: t, refTop: e, stack: n }) { let r = t ? t.getBoundingClientRect().top : 0;
  Nh(n, r == 0 ? 0 : r - e) }

function Nh(t, e) { for (let n = 0; n < t.length; n++) { let { dom: r, top: s, left: i } = t[n];
    r.scrollTop != s + e && (r.scrollTop = s + e), r.scrollLeft != i && (r.scrollLeft = i) } }
let mr = null;

function ly(t) { if (t.setActive) return t.setActive(); if (mr) return t.focus(mr); let e = Ah(t);
  t.focus(mr == null ? { get preventScroll() { return mr = { preventScroll: !0 }, !0 } } : void 0), mr || (mr = !1, Nh(e, 0)) }

function Eh(t, e) { let n, r = 2e8,
    s, i = 0,
    o = e.top,
    l = e.top,
    a, c; for (let d = t.firstChild, f = 0; d; d = d.nextSibling, f++) { let h; if (J(d)) h = d.getClientRects();
    else if (Ue(d)) h = tn(d).getClientRects();
    else continue; for (let p = 0; p < h.length; p++) { let m = h[p]; if (m.top <= o && m.bottom >= l) { o = Math.max(m.bottom, o), l = Math.min(m.top, l); let b = m.left > e.left ? m.left - e.left : m.right < e.left ? e.left - m.right : 0; if (b < r) { n = d, r = b, s = b && Ue(n) ? { left: m.right < e.left ? m.right : m.left, top: e.top } : e, J(d) && b && (i = f + (e.left >= (m.left + m.right) / 2 ? 1 : 0)); continue } } else m.top > e.top && !a && m.left <= e.left && m.right >= e.left && (a = d, c = { left: Math.max(m.left, Math.min(m.right, e.left)), top: m.top });!n && (e.left >= m.right && e.top >= m.top || e.left >= m.left && e.top >= m.bottom) && (i = f + 1) } } return !n && a && (n = a, s = c, r = 0), n && Ue(n) ? ay(n, s) : !n || r ? { node: t, offset: i } : Eh(n, s) }

function ay(t, e) { let n = t.nodeValue.length,
    r = document.createRange(),
    s; for (let i = 0; i < n; i++) { r.setEnd(t, i + 1), r.setStart(t, i); let o = gn(r, 1); if (o.top != o.bottom && Ua(e, o)) { s = { node: t, offset: i + (e.left >= (o.left + o.right) / 2 ? 1 : 0) }; break } } return r.detach(), s || { node: t, offset: 0 } }

function Ua(t, e) { return t.left >= e.left - 1 && t.left <= e.right + 1 && t.top >= e.top - 1 && t.top <= e.bottom + 1 }

function cy(t, e) { let n = t.parentNode; return n && /^li$/i.test(n.nodeName) && e.left < t.getBoundingClientRect().left ? n : t }

function dy(t, e, n) { let { node: r, offset: s } = Eh(e, n), i = -1; if (J(r) && !r.firstChild) { let o = r.getBoundingClientRect();
    i = o.left != o.right && n.left > (o.left + o.right) / 2 ? 1 : -1 } return t.docView.posFromDOM(r, s, i) }

function uy(t, e, n, r) { let s = -1; for (let i = e, o = !1; i != t.dom;) { let l = t.docView.nearestDesc(i, !0),
      a; if (!l) return null; if (J(l.dom) && (l.node.isBlock && l.parent || !l.contentDOM) && ((a = l.dom.getBoundingClientRect()).width || a.height) && (l.node.isBlock && l.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(l.dom.nodeName) && (!o && a.left > r.left || a.top > r.top ? s = l.posBefore : (!o && a.right < r.left || a.bottom < r.top) && (s = l.posAfter), o = !0), !l.contentDOM && s < 0 && !l.node.isText)) return (l.node.isBlock ? r.top < (a.top + a.bottom) / 2 : r.left < (a.left + a.right) / 2) ? l.posBefore : l.posAfter;
    i = l.dom.parentNode } return s > -1 ? s : t.docView.posFromDOM(e, n, -1) }

function jh(t, e, n) { let r = t.childNodes.length; if (r && n.top < n.bottom)
    for (let s = Math.max(0, Math.min(r - 1, Math.floor(r * (e.top - n.top) / (n.bottom - n.top)) - 2)), i = s;;) { let o = t.childNodes[i]; if (J(o)) { let l = o.getClientRects(); for (let a = 0; a < l.length; a++) { let c = l[a]; if (Ua(e, c)) return jh(o, e, c) } } if ((i = (i + 1) % r) == s) break }
  return t }

function fy(t, e) { let n = t.dom.ownerDocument,
    r, s = 0,
    i = ty(n, e.left, e.top);
  i && ({ node: r, offset: s } = i); let o = (t.root.elementFromPoint ? t.root : n).elementFromPoint(e.left, e.top),
    l; if (!o || !t.dom.contains(o)) { let c = t.dom.getBoundingClientRect(); if (!Ua(e, c) || (o = jh(t.dom, e, c), !o)) return null } if (dt)
    for (let c = o; r && c; c = Pr(c)) c.draggable && (r = void 0); if (o = cy(o, e), r) { if (vt && J(r) && (s = Math.min(s, r.childNodes.length), s < r.childNodes.length)) { let d = r.childNodes[s],
        f;
      d.nodeName == "IMG" && (f = d.getBoundingClientRect()).right <= e.left && f.bottom > e.top && s++ } let c;
    Eo && s && J(r) && J(c = r.childNodes[s - 1]) && c.contentEditable == "false" && c.getBoundingClientRect().top >= e.top && s--, r == t.dom && s == r.childNodes.length - 1 && J(r.lastChild) && e.top > r.lastChild.getBoundingClientRect().bottom ? l = t.state.doc.content.size : (s == 0 || !J(r) || r.childNodes[s - 1].nodeName != "BR") && (l = uy(t, r, s, e)) } l == null && (l = dy(t, o, e)); let a = t.docView.nearestDesc(o, !0); return { pos: l, inside: a ? a.posAtStart - a.border : -1 } }

function Vl(t) { return t.top < t.bottom || t.left < t.right }

function gn(t, e) { let n = t.getClientRects(); if (n.length) { let r = n[e < 0 ? 0 : n.length - 1]; if (Vl(r)) return r } return Array.prototype.find.call(n, Vl) || t.getBoundingClientRect() }
const hy = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;

function Oh(t, e, n) { let { node: r, offset: s, atom: i } = t.docView.domFromPos(e, n < 0 ? -1 : 1), o = Eo || vt; if (Ue(r))
    if (o && (hy.test(r.nodeValue) || (n < 0 ? !s : s == r.nodeValue.length))) { let a = gn(tn(r, s, s), n); if (vt && s && /\s/.test(r.nodeValue[s - 1]) && s < r.nodeValue.length) { let c = gn(tn(r, s - 1, s - 1), -1); if (c.top == a.top) { let d = gn(tn(r, s, s + 1), -1); if (d.top != a.top) return Vr(d, d.left < c.left) } } return a } else { let a = s,
        c = s,
        d = n < 0 ? 1 : -1; return n < 0 && !s ? (c++, d = -1) : n >= 0 && s == r.nodeValue.length ? (a--, d = 1) : n < 0 ? a-- : c++, Vr(gn(tn(r, a, c), d), d < 0) } if (!t.state.doc.resolve(e - (i || 0)).parent.inlineContent) { if (i == null && s && (n < 0 || s == ct(r))) { let a = r.childNodes[s - 1]; if (J(a)) return rl(a.getBoundingClientRect(), !1) } if (i == null && s < ct(r)) { let a = r.childNodes[s]; if (J(a)) return rl(a.getBoundingClientRect(), !0) } return rl(r.getBoundingClientRect(), n >= 0) } if (i == null && s && (n < 0 || s == ct(r))) { let a = r.childNodes[s - 1],
      c = Ue(a) ? tn(a, ct(a) - (o ? 0 : 1)) : J(a) && (a.nodeName != "BR" || !a.nextSibling) ? a : null; if (c) return Vr(gn(c, 1), !1) } if (i == null && s < ct(r)) { let a = r.childNodes[s]; for (; a.pmViewDesc && a.pmViewDesc.ignoreForCoords;) a = a.nextSibling; let c = a ? Ue(a) ? tn(a, 0, o ? 0 : 1) : J(a) ? a : null : null; if (c) return Vr(gn(c, -1), !0) } return Vr(gn(Ue(r) ? tn(r) : r, -n), n >= 0) }

function Vr(t, e) { if (t.width == 0) return t; let n = e ? t.left : t.right; return { top: t.top, bottom: t.bottom, left: n, right: n } }

function rl(t, e) { if (t.height == 0) return t; let n = e ? t.top : t.bottom; return { top: n, bottom: n, left: t.left, right: t.right } }

function Rh(t, e, n) { let r = t.state,
    s = t.root.activeElement;
  r != e && t.updateState(e), s != t.dom && t.focus(); try { return n() } finally { r != e && t.updateState(r), s != t.dom && s && s.focus() } }

function py(t, e, n) { let r = e.selection,
    s = n == "up" ? r.$from : r.$to; return Rh(t, e, () => { let { node: i } = t.docView.domFromPos(s.pos, n == "up" ? -1 : 1); for (;;) { let l = t.docView.nearestDesc(i, !0); if (!l) break; if (l.node.isBlock) { i = l.contentDOM || l.dom; break } i = l.dom.parentNode } let o = Oh(t, s.pos, 1); for (let l = i.firstChild; l; l = l.nextSibling) { let a; if (J(l)) a = l.getClientRects();
      else if (Ue(l)) a = tn(l, 0, l.nodeValue.length).getClientRects();
      else continue; for (let c = 0; c < a.length; c++) { let d = a[c]; if (d.bottom > d.top + 1 && (n == "up" ? o.top - d.top > (d.bottom - o.top) * 2 : d.bottom - o.bottom > (o.bottom - d.top) * 2)) return !1 } } return !0 }) }
const my = /[\u0590-\u08ac]/;

function gy(t, e, n) { let { $head: r } = e.selection; if (!r.parent.isTextblock) return !1; let s = r.parentOffset,
    i = !s,
    o = s == r.parent.content.size,
    l = t.domSelection(); return l ? !my.test(r.parent.textContent) || !l.modify ? n == "left" || n == "backward" ? i : o : Rh(t, e, () => { let { focusNode: a, focusOffset: c, anchorNode: d, anchorOffset: f } = t.domSelectionRange(), h = l.caretBidiLevel;
    l.modify("move", n, "character"); let p = r.depth ? t.docView.domAfterPos(r.before()) : t.dom,
      { focusNode: m, focusOffset: b } = t.domSelectionRange(),
      g = m && !dr(p, m) || a == m && c == b; try { l.collapse(d, f), a && (a != d || c != f) && l.extend && l.extend(a, c) } catch {} return h != null && (l.caretBidiLevel = h), g }) : r.pos == r.start() || r.pos == r.end() }
let ld = null,
  ad = null,
  cd = !1;

function by(t, e, n) { return ld == e && ad == n ? cd : (ld = e, ad = n, cd = n == "up" || n == "down" ? py(t, e, n) : gy(t, e, n)) }
const Ot = 0,
  dd = 1,
  Kn = 2,
  Pt = 3;
class Bs { constructor(e, n, r, s) { this.parent = e, this.children = n, this.dom = r, this.contentDOM = s, this.dirty = Ot, r.pmViewDesc = this } matchesWidget(e) { return !1 } matchesMark(e) { return !1 } matchesNode(e, n, r) { return !1 } matchesHack(e) { return !1 } parseRule(e) { return null } stopEvent(e) { return !1 } get size() { let e = 0; for (let n = 0; n < this.children.length; n++) e += this.children[n].size; return e } get border() { return 0 } destroy() { this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0); for (let e = 0; e < this.children.length; e++) this.children[e].destroy() } posBeforeChild(e) { for (let n = 0, r = this.posAtStart;; n++) { let s = this.children[n]; if (s == e) return r;
      r += s.size } } get posBefore() { return this.parent.posBeforeChild(this) } get posAtStart() { return this.parent ? this.parent.posBeforeChild(this) + this.border : 0 } get posAfter() { return this.posBefore + this.size } get posAtEnd() { return this.posAtStart + this.size - 2 * this.border } localPosFromDOM(e, n, r) { if (this.contentDOM && dr(this.contentDOM, e))
      if (r < 0) { let i, o; if (e == this.contentDOM) i = e.childNodes[n - 1];
        else { for (; e.parentNode != this.contentDOM;) e = e.parentNode;
          i = e.previousSibling } for (; i && !((o = i.pmViewDesc) && o.parent == this);) i = i.previousSibling; return i ? this.posBeforeChild(o) + o.size : this.posAtStart } else { let i, o; if (e == this.contentDOM) i = e.childNodes[n];
        else { for (; e.parentNode != this.contentDOM;) e = e.parentNode;
          i = e.nextSibling } for (; i && !((o = i.pmViewDesc) && o.parent == this);) i = i.nextSibling; return i ? this.posBeforeChild(o) : this.posAtEnd } let s; if (e == this.dom && this.contentDOM) s = n > nt(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) { let i = e.compareDocumentPosition(this.contentDOM);
      i & 16 ? s = n > Array.from(e.childNodes).findIndex(o => o.contains(this.contentDOM)) : s = !(i & 4) } else if (this.dom.firstChild) { if (n == 0)
        for (let i = e;; i = i.parentNode) { if (i == this.dom) { s = !1; break } if (i.previousSibling) break }
      if (s == null && n == e.childNodes.length)
        for (let i = e;; i = i.parentNode) { if (i == this.dom) { s = !0; break } if (i.nextSibling) break } } return s ?? r > 0 ? this.posAtEnd : this.posAtStart } nearestDesc(e, n = !1) { for (let r = !0, s = e; s; s = s.parentNode) { let i = this.getDesc(s),
        o; if (i && (!n || i.node))
        if (r && (o = i.nodeDOM) && !(J(o) ? dr(o, e) : o == e)) r = !1;
        else return i } } getDesc(e) { let n = e.pmViewDesc; for (let r = n; r; r = r.parent)
      if (r == this) return n } posFromDOM(e, n, r) { for (let s = e; s; s = s.parentNode) { let i = this.getDesc(s); if (i) return i.localPosFromDOM(e, n, r) } return -1 } descAt(e) { for (let n = 0, r = 0; n < this.children.length; n++) { let s = this.children[n],
        i = r + s.size; if (r == e && i != r) { for (; !s.border && s.children.length;)
          for (let o = 0; o < s.children.length; o++) { let l = s.children[o]; if (l.size) { s = l; break } }
        return s } if (e < i) return s.descAt(e - r - s.border);
      r = i } } domFromPos(e, n) { if (!this.contentDOM) return { node: this.dom, offset: 0, atom: e + 1 }; let r = 0,
      s = 0; for (let i = 0; r < this.children.length; r++) { let o = this.children[r],
        l = i + o.size; if (l > e) { s = e - i; break } i = l } if (s) return this.children[r].domFromPos(s - this.children[r].border, n); for (; r > 0; r--) { let i = this.children[r - 1]; if (i.size || !(i instanceof Dh || i instanceof Lh && i.side >= 0)) break } if (n <= 0) { let i, o = !0; for (; i = r ? this.children[r - 1] : null, !(!i || i.dom.parentNode == this.contentDOM); r--, o = !1); return i && n && o && !i.border && !i.domAtom ? i.domFromPos(i.size, n) : { node: this.contentDOM, offset: i ? nt(i.dom) + 1 : 0 } } else { let i, o = !0; for (; i = r < this.children.length ? this.children[r] : null, !(!i || i.dom.parentNode == this.contentDOM); r++, o = !1); return i && o && !i.border && !i.domAtom ? i.domFromPos(0, n) : { node: this.contentDOM, offset: i ? nt(i.dom) : this.contentDOM.childNodes.length } } } parseRange(e, n, r = 0) { if (this.children.length == 0) return { node: this.contentDOM, from: e, to: n, fromOffset: 0, toOffset: this.contentDOM.childNodes.length }; let s = -1,
      i = -1; for (let o = r, l = 0;; l++) { let a = this.children[l],
        c = o + a.size; if (s == -1 && e <= c) { let d = o + a.border; if (e >= d && n <= c - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM)) return a.parseRange(e, n, d);
        e = o; for (let f = l; f > 0; f--) { let h = this.children[f - 1]; if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) { s = nt(h.dom) + 1; break } e -= h.size } s == -1 && (s = 0) } if (s > -1 && (c > n || l == this.children.length - 1)) { n = c; for (let d = l + 1; d < this.children.length; d++) { let f = this.children[d]; if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(-1)) { i = nt(f.dom); break } n += f.size } i == -1 && (i = this.contentDOM.childNodes.length); break } o = c } return { node: this.contentDOM, from: e, to: n, fromOffset: s, toOffset: i } } emptyChildAt(e) { if (this.border || !this.contentDOM || !this.children.length) return !1; let n = this.children[e < 0 ? 0 : this.children.length - 1]; return n.size == 0 || n.emptyChildAt(e) } domAfterPos(e) { let { node: n, offset: r } = this.domFromPos(e, 0); if (!J(n) || r == n.childNodes.length) throw new RangeError("No node after pos " + e); return n.childNodes[r] } setSelection(e, n, r, s = !1) { let i = Math.min(e, n),
      o = Math.max(e, n); for (let p = 0, m = 0; p < this.children.length; p++) { let b = this.children[p],
        g = m + b.size; if (i > m && o < g) return b.setSelection(e - m - b.border, n - m - b.border, r, s);
      m = g } let l = this.domFromPos(e, e ? -1 : 1),
      a = n == e ? l : this.domFromPos(n, n ? -1 : 1),
      c = r.root.getSelection(),
      d = r.domSelectionRange(),
      f = !1; if ((vt || dt) && e == n) { let { node: p, offset: m } = l; if (Ue(p)) { if (f = !!(m && p.nodeValue[m - 1] == `
`), f && m == p.nodeValue.length)
          for (let b = p, g; b; b = b.parentNode) { if (g = b.nextSibling) { g.nodeName == "BR" && (l = a = { node: g.parentNode, offset: nt(g) + 1 }); break } let x = b.pmViewDesc; if (x && x.node && x.node.isBlock) break } } else { let b = p.childNodes[m - 1];
        f = b && (b.nodeName == "BR" || b.contentEditable == "false") } } if (vt && d.focusNode && d.focusNode != a.node && J(d.focusNode)) { let p = d.focusNode.childNodes[d.focusOffset];
      p && p.contentEditable == "false" && (s = !0) } if (!(s || f && dt) && cr(l.node, l.offset, d.anchorNode, d.anchorOffset) && cr(a.node, a.offset, d.focusNode, d.focusOffset)) return; let h = !1; if ((c.extend || e == n) && !(f && vt)) { c.collapse(l.node, l.offset); try { e != n && c.extend(a.node, a.offset), h = !0 } catch {} } if (!h) { if (e > n) { let m = l;
        l = a, a = m } let p = document.createRange();
      p.setEnd(a.node, a.offset), p.setStart(l.node, l.offset), c.removeAllRanges(), c.addRange(p) } } ignoreMutation(e) { return !this.contentDOM && e.type != "selection" } get contentLost() { return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM) } markDirty(e, n) { for (let r = 0, s = 0; s < this.children.length; s++) { let i = this.children[s],
        o = r + i.size; if (r == o ? e <= o && n >= r : e < o && n > r) { let l = r + i.border,
          a = o - i.border; if (e >= l && n <= a) { this.dirty = e == r || n == o ? Kn : dd, e == l && n == a && (i.contentLost || i.dom.parentNode != this.contentDOM) ? i.dirty = Pt : i.markDirty(e - l, n - l); return } else i.dirty = i.dom == i.contentDOM && i.dom.parentNode == this.contentDOM && !i.children.length ? Kn : Pt } r = o } this.dirty = Kn } markParentsDirty() { let e = 1; for (let n = this.parent; n; n = n.parent, e++) { let r = e == 1 ? Kn : dd;
      n.dirty < r && (n.dirty = r) } } get domAtom() { return !1 } get ignoreForCoords() { return !1 } get ignoreForSelection() { return !1 } isText(e) { return !1 } } class Lh extends Bs { constructor(e, n, r, s) { let i, o = n.type.toDOM; if (typeof o == "function" && (o = o(r, () => { if (!i) return s; if (i.parent) return i.parent.posBeforeChild(i) })), !n.type.spec.raw) { let l = J(o) ? o : document.createElement("span");
      l != o && (l.appendChild(o), o = l), l.hasAttribute("contenteditable") || (l.contentEditable = "false"), l.classList.add("ProseMirror-widget") } super(e, [], o, null), this.widget = n, this.widget = n, i = this } matchesWidget(e) { return this.dirty == Ot && e.type.eq(this.widget.type) } parseRule() { return { ignore: !0 } } stopEvent(e) { let n = this.widget.spec.stopEvent; return n ? n(e) : !1 } ignoreMutation(e) { return e.type != "selection" || this.widget.spec.ignoreSelection } destroy() { this.widget.type.destroy(this.dom), super.destroy() } get domAtom() { return !0 } get ignoreForSelection() { return !!this.widget.type.spec.relaxedSide } get side() { return this.widget.type.side } } class yy extends Bs { constructor(e, n, r, s) { super(e, [], n, null), this.textDOM = r, this.text = s } get size() { return this.text.length } localPosFromDOM(e, n) { return e != this.textDOM ? this.posAtStart + (n ? this.size : 0) : this.posAtStart + n } domFromPos(e) { return { node: this.textDOM, offset: e } } ignoreMutation(e) { return e.type === "characterData" && e.target.nodeValue == e.oldValue } } class Tn extends Bs { constructor(e, n, r, s, i) { super(e, [], r, s), this.mark = n, this.spec = i } static create(e, n, r, s) { let i = s.nodeViews[n.type.name],
      o = i && i(n, s, r); return (!o || !o.dom) && (o = hr.renderSpec(document, n.type.spec.toDOM(n, r), null, n.attrs)), new Tn(e, n, o.dom, o.contentDOM || o.dom, o) } parseRule() { return this.dirty & Pt || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM } } matchesMark(e) { return this.dirty != Pt && this.mark.eq(e) } markDirty(e, n) { if (super.markDirty(e, n), this.dirty != Ot) { let r = this.parent; for (; !r.node;) r = r.parent;
      r.dirty < this.dirty && (r.dirty = this.dirty), this.dirty = Ot } } slice(e, n, r) { let s = Tn.create(this.parent, this.mark, !0, r),
      i = this.children,
      o = this.size;
    n < o && (i = Ul(i, n, o, r)), e > 0 && (i = Ul(i, 0, e, r)); for (let l = 0; l < i.length; l++) i[l].parent = s; return s.children = i, s } ignoreMutation(e) { return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e) } destroy() { this.spec.destroy && this.spec.destroy(), super.destroy() } } class An extends Bs { constructor(e, n, r, s, i, o, l) { super(e, [], i, o), this.node = n, this.outerDeco = r, this.innerDeco = s, this.nodeDOM = l } static create(e, n, r, s, i, o) { let l = i.nodeViews[n.type.name],
      a, c = l && l(n, i, () => { if (!a) return o; if (a.parent) return a.parent.posBeforeChild(a) }, r, s),
      d = c && c.dom,
      f = c && c.contentDOM; if (n.isText) { if (!d) d = document.createTextNode(n.text);
      else if (!Ue(d)) throw new RangeError("Text must be rendered as a DOM text node") } else d || ({ dom: d, contentDOM: f } = hr.renderSpec(document, n.type.spec.toDOM(n), null, n.attrs));!f && !n.isText && d.nodeName != "BR" && (d.hasAttribute("contenteditable") || (d.contentEditable = "false"), n.type.spec.draggable && (d.draggable = !0)); let h = d; return d = $h(d, r, n), c ? a = new xy(e, n, r, s, d, f || null, h, c) : n.isText ? new jo(e, n, r, s, d, h) : new An(e, n, r, s, d, f || null, h) } parseRule(e) { if (this.node.type.spec.reparseInView) return null; let n = { node: this.node.type.name, attrs: this.node.attrs }; if (this.node.type.whitespace == "pre" && (n.preserveWhitespace = "full"), !this.contentDOM) n.getContent = () => this.node.content;
    else if (!this.contentLost) n.contentElement = this.contentDOM;
    else { for (let r = this.children.length - 1; r >= 0; r--) { let s = this.children[r]; if (this.dom.contains(s.dom.parentNode)) { n.contentElement = s.dom.parentNode; break } } if (!n.contentElement) { let r = e && e.find(s => J(s) && e.indexOf(s.parentNode) < 0 && this.dom.contains(s));
        r ? n.contentElement = r : n.getContent = () => A.empty } } return n } matchesNode(e, n, r) { return this.dirty == Ot && e.eq(this.node) && Oi(n, this.outerDeco) && r.eq(this.innerDeco) } get size() { return this.node.nodeSize } get border() { return this.node.isLeaf ? 0 : 1 } updateChildren(e, n) { let r = this.node.inlineContent,
      s = n,
      i = e.composing ? this.localCompositionInfo(e, n) : null,
      o = i && i.pos > -1 ? i : null,
      l = i && i.pos < 0,
      a = new Sy(this, o && o.node, e),
      c = this.node.inlineContent,
      d = c && this.node.isBlock;
    vy(this.node, this.innerDeco, (f, h, p) => { f.spec.marks ? a.syncToMarks(f.spec.marks, r, e, h) : f.type.side >= 0 && !p && a.syncToMarks(h == this.node.childCount ? be.none : this.node.child(h).marks, r, e, h), a.placeWidget(f, e, s) }, (f, h, p, m) => { a.syncToMarks(f.marks, r, e, m), d && f.isAtom && !f.isText && a.addHackNode("IMG", a.top); let b;
      a.findNodeMatch(f, h, p, m) || l && e.state.selection.from > s && e.state.selection.to < s + f.nodeSize && (b = a.findIndexWithChild(i.node)) > -1 && a.updateNodeAt(f, h, p, b, e) || a.updateNextNode(f, h, p, e, m, s) || a.addNode(f, h, p, e, s), s += f.nodeSize, c && (d = f.isAtom && !f.isText) }), a.syncToMarks([], r, e, 0), this.node.isTextblock && a.addTextblockHacks(), a.destroyRest(), (a.changed || this.dirty == Kn) && (o && this.protectLocalComposition(e, o), Ih(this.contentDOM, this.children, e), $r && My(this.dom)) } localCompositionInfo(e, n) { let { from: r, to: s } = e.state.selection; if (!(e.state.selection instanceof z) || r < n || s > n + this.node.content.size) return null; let i = e.input.compositionNode; if (!i || !this.dom.contains(i.parentNode)) return null; if (this.node.inlineContent) { let o = i.nodeValue,
        l = Ty(this.node.content, o, r - n, s - n); return l < 0 ? null : { node: i, pos: l, text: o } } else return { node: i, pos: -1, text: "" } } protectLocalComposition(e, { node: n, pos: r, text: s }) { if (this.getDesc(n)) return; let i = n; for (; i.parentNode != this.contentDOM; i = i.parentNode) { for (; i.previousSibling;) i.parentNode.removeChild(i.previousSibling); for (; i.nextSibling;) i.parentNode.removeChild(i.nextSibling);
      i.pmViewDesc && (i.pmViewDesc = void 0) } let o = new yy(this, i, n, s);
    e.input.compositionNodes.push(o), this.children = Ul(this.children, r, r + s.length, e, o) } update(e, n, r, s) { return this.dirty == Pt || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, n, r, s), !0) } updateInner(e, n, r, s) { this.updateOuterDeco(n), this.node = e, this.innerDeco = r, this.contentDOM && this.updateChildren(s, this.posAtStart), this.dirty = Ot } updateOuterDeco(e) { if (Oi(e, this.outerDeco)) return; let n = !J(this.nodeDOM),
      r = this.dom;
    this.dom = Ph(this.dom, this.nodeDOM, _l(this.outerDeco, this.node, n), _l(e, this.node, n)), this.dom != r && (r.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e } selectNode() { J(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0)) } deselectNode() { J(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable")) } get domAtom() { return this.node.isAtom } }

function ud(t, e, n, r, s) { $h(r, e, t); let i = new An(void 0, t, e, n, r, r, r); return i.contentDOM && i.updateChildren(s, 0), i } class jo extends An { constructor(e, n, r, s, i, o) { super(e, n, r, s, i, null, o) } parseRule() { let e = this.nodeDOM.parentNode; for (; e && e != this.dom && !e.pmIsDeco;) e = e.parentNode; return { skip: e || !0 } } update(e, n, r, s) { return this.dirty == Pt || this.dirty != Ot && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(n), (this.dirty != Ot || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, s.trackWrites == this.nodeDOM && (s.trackWrites = null)), this.node = e, this.dirty = Ot, !0) } inParent() { let e = this.parent.contentDOM; for (let n = this.nodeDOM; n; n = n.parentNode)
      if (n == e) return !0; return !1 } domFromPos(e) { return { node: this.nodeDOM, offset: e } } localPosFromDOM(e, n, r) { return e == this.nodeDOM ? this.posAtStart + Math.min(n, this.node.text.length) : super.localPosFromDOM(e, n, r) } ignoreMutation(e) { return e.type != "characterData" && e.type != "selection" } slice(e, n, r) { let s = this.node.cut(e, n),
      i = document.createTextNode(s.text); return new jo(this.parent, s, this.outerDeco, this.innerDeco, i, i) } markDirty(e, n) { super.markDirty(e, n), this.dom != this.nodeDOM && (e == 0 || n == this.nodeDOM.nodeValue.length) && (this.dirty = Pt) } get domAtom() { return !1 } isText(e) { return this.node.text == e } } class Dh extends Bs { parseRule() { return { ignore: !0 } } matchesHack(e) { return this.dirty == Ot && this.dom.nodeName == e } get domAtom() { return !0 } get ignoreForCoords() { return this.dom.nodeName == "IMG" } } class xy extends An { constructor(e, n, r, s, i, o, l, a) { super(e, n, r, s, i, o, l), this.spec = a } update(e, n, r, s) { if (this.dirty == Pt) return !1; if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) { let i = this.spec.update(e, n, r); return i && this.updateInner(e, n, r, s), i } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, n, r, s) } selectNode() { this.spec.selectNode ? this.spec.selectNode() : super.selectNode() } deselectNode() { this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode() } setSelection(e, n, r, s) { this.spec.setSelection ? this.spec.setSelection(e, n, r.root) : super.setSelection(e, n, r, s) } destroy() { this.spec.destroy && this.spec.destroy(), super.destroy() } stopEvent(e) { return this.spec.stopEvent ? this.spec.stopEvent(e) : !1 } ignoreMutation(e) { return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e) } }

function Ih(t, e, n) { let r = t.firstChild,
    s = !1; for (let i = 0; i < e.length; i++) { let o = e[i],
      l = o.dom; if (l.parentNode == t) { for (; l != r;) r = fd(r), s = !0;
      r = r.nextSibling } else s = !0, t.insertBefore(l, r); if (o instanceof Tn) { let a = r ? r.previousSibling : t.lastChild;
      Ih(o.contentDOM, o.children, n), r = a ? a.nextSibling : t.firstChild } } for (; r;) r = fd(r), s = !0;
  s && n.trackWrites == t && (n.trackWrites = null) }
const as = function(t) { t && (this.nodeName = t) };
as.prototype = Object.create(null);
const qn = [new as];

function _l(t, e, n) { if (t.length == 0) return qn; let r = n ? qn[0] : new as,
    s = [r]; for (let i = 0; i < t.length; i++) { let o = t[i].type.attrs; if (o) { o.nodeName && s.push(r = new as(o.nodeName)); for (let l in o) { let a = o[l];
        a != null && (n && s.length == 1 && s.push(r = new as(e.isInline ? "span" : "div")), l == "class" ? r.class = (r.class ? r.class + " " : "") + a : l == "style" ? r.style = (r.style ? r.style + ";" : "") + a : l != "nodeName" && (r[l] = a)) } } } return s }

function Ph(t, e, n, r) { if (n == qn && r == qn) return e; let s = e; for (let i = 0; i < r.length; i++) { let o = r[i],
      l = n[i]; if (i) { let a;
      l && l.nodeName == o.nodeName && s != t && (a = s.parentNode) && a.nodeName.toLowerCase() == o.nodeName || (a = document.createElement(o.nodeName), a.pmIsDeco = !0, a.appendChild(s), l = qn[0]), s = a } ky(s, l || qn[0], o) } return s }

function ky(t, e, n) { for (let r in e) r != "class" && r != "style" && r != "nodeName" && !(r in n) && t.removeAttribute(r); for (let r in n) r != "class" && r != "style" && r != "nodeName" && n[r] != e[r] && t.setAttribute(r, n[r]); if (e.class != n.class) { let r = e.class ? e.class.split(" ").filter(Boolean) : [],
      s = n.class ? n.class.split(" ").filter(Boolean) : []; for (let i = 0; i < r.length; i++) s.indexOf(r[i]) == -1 && t.classList.remove(r[i]); for (let i = 0; i < s.length; i++) r.indexOf(s[i]) == -1 && t.classList.add(s[i]);
    t.classList.length == 0 && t.removeAttribute("class") } if (e.style != n.style) { if (e.style) { let r = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g,
        s; for (; s = r.exec(e.style);) t.style.removeProperty(s[1]) } n.style && (t.style.cssText += n.style) } }

function $h(t, e, n) { return Ph(t, t, qn, _l(e, n, !J(t))) }

function Oi(t, e) { if (t.length != e.length) return !1; for (let n = 0; n < t.length; n++)
    if (!t[n].type.eq(e[n].type)) return !1; return !0 }

function fd(t) { let e = t.nextSibling; return t.parentNode.removeChild(t), e } class Sy { constructor(e, n, r) { this.lock = n, this.view = r, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = Cy(e.node.content, e) } destroyBetween(e, n) { if (e != n) { for (let r = e; r < n; r++) this.top.children[r].destroy();
      this.top.children.splice(e, n - e), this.changed = !0 } } destroyRest() { this.destroyBetween(this.index, this.top.children.length) } syncToMarks(e, n, r, s) { let i = 0,
      o = this.stack.length >> 1,
      l = Math.min(o, e.length); for (; i < l && (i == o - 1 ? this.top : this.stack[i + 1 << 1]).matchesMark(e[i]) && e[i].type.spec.spanning !== !1;) i++; for (; i < o;) this.destroyRest(), this.top.dirty = Ot, this.index = this.stack.pop(), this.top = this.stack.pop(), o--; for (; o < e.length;) { this.stack.push(this.top, this.index + 1); let a = -1,
        c = this.top.children.length;
      s < this.preMatch.index && (c = Math.min(this.index + 3, c)); for (let d = this.index; d < c; d++) { let f = this.top.children[d]; if (f.matchesMark(e[o]) && !this.isLocked(f.dom)) { a = d; break } } if (a < 0 && this.index < this.top.children.length) { let d = this.top.children[this.index];
        d instanceof Tn && d.dirty != Pt && d.mark.type == e[o].type && d.spec.update && !this.isLocked(d.dom) && d.spec.update(e[o]) && (d.mark = e[o], a = this.index, this.changed = !0) } if (a > -1) a > this.index && (this.changed = !0, this.destroyBetween(this.index, a)), this.top = this.top.children[this.index];
      else { let d = Tn.create(this.top, e[o], n, r);
        this.top.children.splice(this.index, 0, d), this.top = d, this.changed = !0 } this.index = 0, o++ } } findNodeMatch(e, n, r, s) { let i = -1,
      o; if (s >= this.preMatch.index && (o = this.preMatch.matches[s - this.preMatch.index]).parent == this.top && o.matchesNode(e, n, r)) i = this.top.children.indexOf(o, this.index);
    else
      for (let l = this.index, a = Math.min(this.top.children.length, l + 5); l < a; l++) { let c = this.top.children[l]; if (c.matchesNode(e, n, r) && !this.preMatch.matched.has(c)) { i = l; break } }
    return i < 0 ? !1 : (this.destroyBetween(this.index, i), this.index++, !0) } updateNodeAt(e, n, r, s, i) { let o = this.top.children[s]; return o.dirty == Pt && o.dom == o.contentDOM && (o.dirty = Kn), o.update(e, n, r, i) ? (this.destroyBetween(this.index, s), this.index++, !0) : !1 } findIndexWithChild(e) { for (;;) { let n = e.parentNode; if (!n) return -1; if (n == this.top.contentDOM) { let r = e.pmViewDesc; if (r) { for (let s = this.index; s < this.top.children.length; s++)
            if (this.top.children[s] == r) return s } return -1 } e = n } } updateNextNode(e, n, r, s, i, o) { for (let l = this.index; l < this.top.children.length; l++) { let a = this.top.children[l]; if (a instanceof An) { let c = this.preMatch.matched.get(a); if (c != null && c != i) return !1; let d = a.dom,
          f, h = this.isLocked(d) && !(e.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == e.text && a.dirty != Pt && Oi(n, a.outerDeco)); if (!h && a.update(e, n, r, s)) return this.destroyBetween(this.index, l), a.dom != d && (this.changed = !0), this.index++, !0; if (!h && (f = this.recreateWrapper(a, e, n, r, s, o))) return this.destroyBetween(this.index, l), this.top.children[this.index] = f, f.contentDOM && (f.dirty = Kn, f.updateChildren(s, o + 1), f.dirty = Ot), this.changed = !0, this.index++, !0; break } } return !1 } recreateWrapper(e, n, r, s, i, o) { if (e.dirty || n.isAtom || !e.children.length || !e.node.content.eq(n.content) || !Oi(r, e.outerDeco) || !s.eq(e.innerDeco)) return null; let l = An.create(this.top, n, r, s, i, o); if (l.contentDOM) { l.children = e.children, e.children = []; for (let a of l.children) a.parent = l } return e.destroy(), l } addNode(e, n, r, s, i) { let o = An.create(this.top, e, n, r, s, i);
    o.contentDOM && o.updateChildren(s, i + 1), this.top.children.splice(this.index++, 0, o), this.changed = !0 } placeWidget(e, n, r) { let s = this.index < this.top.children.length ? this.top.children[this.index] : null; if (s && s.matchesWidget(e) && (e == s.widget || !s.widget.type.toDOM.parentNode)) this.index++;
    else { let i = new Lh(this.top, e, n, r);
      this.top.children.splice(this.index++, 0, i), this.changed = !0 } } addTextblockHacks() { let e = this.top.children[this.index - 1],
      n = this.top; for (; e instanceof Tn;) n = e, e = n.children[n.children.length - 1];
    (!e || !(e instanceof jo) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((dt || st) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", n), this.addHackNode("BR", this.top)) } addHackNode(e, n) { if (n == this.top && this.index < n.children.length && n.children[this.index].matchesHack(e)) this.index++;
    else { let r = document.createElement(e);
      e == "IMG" && (r.className = "ProseMirror-separator", r.alt = ""), e == "BR" && (r.className = "ProseMirror-trailingBreak"); let s = new Dh(this.top, [], r, null);
      n != this.top ? n.children.push(s) : n.children.splice(this.index++, 0, s), this.changed = !0 } } isLocked(e) { return this.lock && (e == this.lock || J(e) && e.contains(this.lock.parentNode)) } }

function Cy(t, e) { let n = e,
    r = n.children.length,
    s = t.childCount,
    i = new Map,
    o = [];
  e: for (; s > 0;) { let l; for (;;)
      if (r) { let c = n.children[r - 1]; if (c instanceof Tn) n = c, r = c.children.length;
        else { l = c, r--; break } } else { if (n == e) break e;
        r = n.parent.children.indexOf(n), n = n.parent } let a = l.node; if (a) { if (a != t.child(s - 1)) break;--s, i.set(l, s), o.push(l) } }
  return { index: s, matched: i, matches: o.reverse() } }

function wy(t, e) { return t.type.side - e.type.side }

function vy(t, e, n, r) { let s = e.locals(t),
    i = 0; if (s.length == 0) { for (let c = 0; c < t.childCount; c++) { let d = t.child(c);
      r(d, s, e.forChild(i, d), c), i += d.nodeSize } return } let o = 0,
    l = [],
    a = null; for (let c = 0;;) { let d, f; for (; o < s.length && s[o].to == i;) { let g = s[o++];
      g.widget && (d ? (f || (f = [d])).push(g) : d = g) } if (d)
      if (f) { f.sort(wy); for (let g = 0; g < f.length; g++) n(f[g], c, !!a) } else n(d, c, !!a); let h, p; if (a) p = -1, h = a, a = null;
    else if (c < t.childCount) p = c, h = t.child(c++);
    else break; for (let g = 0; g < l.length; g++) l[g].to <= i && l.splice(g--, 1); for (; o < s.length && s[o].from <= i && s[o].to > i;) l.push(s[o++]); let m = i + h.nodeSize; if (h.isText) { let g = m;
      o < s.length && s[o].from < g && (g = s[o].from); for (let x = 0; x < l.length; x++) l[x].to < g && (g = l[x].to);
      g < m && (a = h.cut(g - i), h = h.cut(0, g - i), m = g, p = -1) } else
      for (; o < s.length && s[o].to < m;) o++; let b = h.isInline && !h.isLeaf ? l.filter(g => !g.inline) : l.slice();
    r(h, b, e.forChild(i, h), p), i = m } }

function My(t) { if (t.nodeName == "UL" || t.nodeName == "OL") { let e = t.style.cssText;
    t.style.cssText = e + "; list-style: square !important", window.getComputedStyle(t).listStyle, t.style.cssText = e } }

function Ty(t, e, n, r) { for (let s = 0, i = 0; s < t.childCount && i <= r;) { let o = t.child(s++),
      l = i; if (i += o.nodeSize, !o.isText) continue; let a = o.text; for (; s < t.childCount;) { let c = t.child(s++); if (i += c.nodeSize, !c.isText) break;
      a += c.text } if (i >= n) { if (i >= r && a.slice(r - e.length - l, r - l) == e) return r - e.length; let c = l < r ? a.lastIndexOf(e, r - l - 1) : -1; if (c >= 0 && c + e.length + l >= n) return l + c; if (n == r && a.length >= r + e.length - l && a.slice(r - l, r - l + e.length) == e) return r } } return -1 }

function Ul(t, e, n, r, s) { let i = []; for (let o = 0, l = 0; o < t.length; o++) { let a = t[o],
      c = l,
      d = l += a.size;
    c >= n || d <= e ? i.push(a) : (c < e && i.push(a.slice(0, e - c, r)), s && (i.push(s), s = void 0), d > n && i.push(a.slice(n - c, a.size, r))) } return i }

function Ka(t, e = null) { let n = t.domSelectionRange(),
    r = t.state.doc; if (!n.focusNode) return null; let s = t.docView.nearestDesc(n.focusNode),
    i = s && s.size == 0,
    o = t.docView.posFromDOM(n.focusNode, n.focusOffset, 1); if (o < 0) return null; let l = r.resolve(o),
    a, c; if (No(n)) { for (a = o; s && !s.node;) s = s.parent; if (s && s.node.isAtom && K.isSelectable(s.node) && s.parent && !(s.node.isInline && Qb(n.focusNode, n.focusOffset, s.dom))) { let f = s.posBefore;
      c = new K(o == f ? l : r.resolve(f)) } else if (vt && e == "key" && o > t.state.selection.to && J(n.focusNode) && n.focusOffset == n.focusNode.childNodes.length && s && s.posAtStart > t.state.selection.to)
      for (let f = n.focusNode;; f = f.parentNode) { if (getComputedStyle(f).overflow != "visible") { c = G.findFrom(r.resolve(s.posAtStart), 1); break } if (f == s.dom || f.nextSibling || !f.parentNode || !J(f.parentNode)) break } } else { if (n instanceof t.dom.ownerDocument.defaultView.Selection && n.rangeCount > 1) { let f = o,
        h = o; for (let p = 0; p < n.rangeCount; p++) { let m = n.getRangeAt(p);
        f = Math.min(f, t.docView.posFromDOM(m.startContainer, m.startOffset, 1)), h = Math.max(h, t.docView.posFromDOM(m.endContainer, m.endOffset, -1)) } if (f < 0) return null;
      [a, o] = h == t.state.selection.anchor ? [h, f] : [f, h], l = r.resolve(o) } else a = t.docView.posFromDOM(n.anchorNode, n.anchorOffset, 1); if (a < 0) return null } let d = r.resolve(a); if (!c) { let f = e == "pointer" || t.state.selection.head < l.pos && !i ? 1 : -1;
    c = qa(t, d, l, f) } return c }

function Bh(t) { return t.editable ? t.hasFocus() : Fh(t) && document.activeElement && document.activeElement.contains(t.dom) }

function dn(t, e = !1) { let n = t.state.selection; if (zh(t, n), !Bh(t)) return; let r = t.input.mouseDown; if (!e && st && r) { let s = t.domSelectionRange(),
      i = t.domObserver.currentSelection; if (s.anchorNode && i.anchorNode && cr(s.anchorNode, s.anchorOffset, i.anchorNode, i.anchorOffset) && r.delaySelUpdate()) { t.domObserver.setCurSelection(); return } } if (t.domObserver.disconnectSelection(), t.cursorWrapper) Ny(t);
  else { let { anchor: s, head: i } = n, o, l;
    hd && !(n instanceof z) && (n.$from.parent.inlineContent || (o = pd(t, n.from)), !n.empty && !n.$from.parent.inlineContent && (l = pd(t, n.to))), t.docView.setSelection(s, i, t, e), hd && (o && md(o), l && md(l)), n.visible ? t.dom.classList.remove("ProseMirror-hideselection") : (t.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && Ay(t)) } t.domObserver.setCurSelection(), t.domObserver.connectSelection() }
const hd = dt || st && Mh < 63;

function pd(t, e) { let { node: n, offset: r } = t.docView.domFromPos(e, 0), s = r < n.childNodes.length ? n.childNodes[r] : null, i = r ? n.childNodes[r - 1] : null; if (dt && s && s.contentEditable == "false") return sl(s); if ((!s || s.contentEditable == "false") && (!i || i.contentEditable == "false")) { if (s) return sl(s); if (i) return sl(i) } }

function sl(t) { return t.contentEditable = "true", dt && t.draggable && (t.draggable = !1, t.wasDraggable = !0), t }

function md(t) { t.contentEditable = "false", t.wasDraggable && (t.draggable = !0, t.wasDraggable = null) }

function Ay(t) { let e = t.dom.ownerDocument;
  e.removeEventListener("selectionchange", t.input.hideSelectionGuard); let n = t.domSelectionRange(),
    r = n.anchorNode,
    s = n.anchorOffset;
  e.addEventListener("selectionchange", t.input.hideSelectionGuard = () => {
    (n.anchorNode != r || n.anchorOffset != s) && (e.removeEventListener("selectionchange", t.input.hideSelectionGuard), setTimeout(() => {
      (!Bh(t) || t.state.selection.visible) && t.dom.classList.remove("ProseMirror-hideselection") }, 20)) }) }

function Ny(t) { let e = t.domSelection(); if (!e) return; let n = t.cursorWrapper.dom,
    r = n.nodeName == "IMG";
  r ? e.collapse(n.parentNode, nt(n) + 1) : e.collapse(n, 0), !r && !t.state.selection.visible && bt && Mn <= 11 && (n.disabled = !0, n.disabled = !1) }

function zh(t, e) { if (e instanceof K) { let n = t.docView.descAt(e.from);
    n != t.lastSelectedViewDesc && (gd(t), n && n.selectNode(), t.lastSelectedViewDesc = n) } else gd(t) }

function gd(t) { t.lastSelectedViewDesc && (t.lastSelectedViewDesc.parent && t.lastSelectedViewDesc.deselectNode(), t.lastSelectedViewDesc = void 0) }

function qa(t, e, n, r) { return t.someProp("createSelectionBetween", s => s(t, e, n)) || z.between(e, n, r) }

function bd(t) { return t.editable && !t.hasFocus() ? !1 : Fh(t) }

function Fh(t) { let e = t.domSelectionRange(); if (!e.anchorNode) return !1; try { return dr(t.dom, e.anchorNode) && (t.editable || dr(t.dom, e.focusNode)) } catch { return !1 } }

function Ey(t) { let e = t.docView.domFromPos(t.state.selection.anchor, 0),
    n = t.domSelectionRange(); return cr(e.node, e.offset, n.anchorNode, n.anchorOffset) }

function Kl(t, e) { let { $anchor: n, $head: r } = t.selection, s = e > 0 ? n.max(r) : n.min(r), i = s.parent.inlineContent ? s.depth ? t.doc.resolve(e > 0 ? s.after() : s.before()) : null : s; return i && G.findFrom(i, e) }

function bn(t, e) { return t.dispatch(t.state.tr.setSelection(e).scrollIntoView()), !0 }

function yd(t, e, n) { let r = t.state.selection; if (r instanceof z)
    if (n.indexOf("s") > -1) { let { $head: s } = r, i = s.textOffset ? null : e < 0 ? s.nodeBefore : s.nodeAfter; if (!i || i.isText || !i.isLeaf) return !1; let o = t.state.doc.resolve(s.pos + i.nodeSize * (e < 0 ? -1 : 1)); return bn(t, new z(r.$anchor, o)) } else if (r.empty) { if (t.endOfTextblock(e > 0 ? "forward" : "backward")) { let s = Kl(t.state, e); return s && s instanceof K ? bn(t, s) : !1 } else if (!jt || n.indexOf("m") < 0) { let s = r.$head,
        i = s.textOffset ? null : e < 0 ? s.nodeBefore : s.nodeAfter,
        o; if (!i || i.isText) return !1; let l = e < 0 ? s.pos - i.nodeSize : s.pos; return i.isAtom || (o = t.docView.descAt(l)) && !o.contentDOM ? K.isSelectable(i) ? bn(t, new K(e < 0 ? t.state.doc.resolve(s.pos - i.nodeSize) : s)) : bn(t, new z(t.state.doc.resolve(e < 0 ? l : l + i.nodeSize))) : !1 } } else return !1;
  else { if (r instanceof K && r.node.isInline) return bn(t, new z(e > 0 ? r.$to : r.$from)); { let s = Kl(t.state, e); return s ? bn(t, s) : !1 } } }

function cs(t, e) { let n = t.pmViewDesc; return n ? n.size == 0 && (e < 0 || t.nextSibling || t.nodeName != "BR") : J(t) && t.contentEditable == "false" }

function gr(t, e) { return e < 0 ? jy(t) : Oy(t) }

function jy(t) { let e = t.domSelectionRange(),
    n = e.focusNode,
    r = e.focusOffset; if (!n) return; let s, i, o = !1; for (vt && J(n) && r < ct(n) && cs(n.childNodes[r], -1) && (o = !0);;)
    if (r > 0) { if (!J(n)) break; let l = n.childNodes[r - 1]; if (cs(l, -1)) s = n, i = --r;
      else if (Ue(l)) n = l, r = n.nodeValue.length;
      else break } else { if (Hh(n)) break; { let l = n.previousSibling; for (; l && cs(l, -1);) s = n.parentNode, i = nt(l), l = l.previousSibling; if (l) n = l, r = ct(n);
        else { if (n = n.parentNode, n == t.dom) break;
          r = 0 } } } o ? ql(t, n, r) : s && ql(t, s, i) }

function Oy(t) { let e = t.domSelectionRange(),
    n = e.focusNode,
    r = e.focusOffset; if (!n) return; let s = ct(n),
    i, o; for (;;)
    if (r < s) { if (!J(n)) break; let l = n.childNodes[r]; if (cs(l, 1)) i = n, o = ++r;
      else break } else { if (Hh(n)) break; { let l = n.nextSibling; for (; l && cs(l, 1);) i = l.parentNode, o = nt(l) + 1, l = l.nextSibling; if (l) n = l, r = 0, s = ct(n);
        else { if (n = n.parentNode, n == t.dom) break;
          r = s = 0 } } } i && ql(t, i, o) }

function Hh(t) { let e = t.pmViewDesc; return e && e.node && e.node.isBlock }

function Ry(t, e) { for (; t && e == t.childNodes.length && !$s(t);) e = nt(t) + 1, t = t.parentNode; for (; t && e < t.childNodes.length;) { let n = t.childNodes[e]; if (Ue(n)) return n; if (J(n) && n.contentEditable == "false") break;
    t = n, e = 0 } }

function Ly(t, e) { for (; t && !e && !$s(t);) e = nt(t), t = t.parentNode; for (; t && e;) { let n = t.childNodes[e - 1]; if (Ue(n)) return n; if (J(n) && n.contentEditable == "false") break;
    t = n, e = t.childNodes.length } }

function ql(t, e, n) { if (!Ue(e)) { let o, l;
    (l = Ry(e, n)) ? (e = l, n = 0) : (o = Ly(e, n)) && (e = o, n = o.nodeValue.length) } let r = t.domSelection(),
    s = t.domSelectionRange(); if (!r) return;
  No(s) ? r.collapse(e, n) : r.extend && (r.collapse(s.anchorNode, s.anchorOffset), r.extend(e, n)), t.domObserver.setCurSelection(); let { state: i } = t;
  setTimeout(() => { t.state == i && dn(t) }, 50) }

function xd(t, e) { let n = t.state.doc.resolve(e); if (!(st || Th) && n.parent.inlineContent) { let i = t.coordsAtPos(e); if (e > n.start()) { let o = t.coordsAtPos(e - 1),
        l = (o.top + o.bottom) / 2; if (l > i.top && l < i.bottom && Math.abs(o.left - i.left) > 1) return o.left < i.left ? "ltr" : "rtl" } if (e < n.end()) { let o = t.coordsAtPos(e + 1),
        l = (o.top + o.bottom) / 2; if (l > i.top && l < i.bottom && Math.abs(o.left - i.left) > 1) return o.left > i.left ? "ltr" : "rtl" } } let r = t.dom; for (let i = n.depth; i > 0; i--)
    if (n.node(i).isBlock) { r = t.nodeDOM(n.before(i)) || r; break } return getComputedStyle(r).direction == "rtl" ? "rtl" : "ltr" }

function kd(t, e, n) { let r = t.state.selection; if (r instanceof z && !r.empty || n.indexOf("s") > -1 || jt && n.indexOf("m") > -1) return !1; let { $from: s, $to: i } = r; if (!s.parent.inlineContent || t.endOfTextblock(e < 0 ? "up" : "down")) { let o = Kl(t.state, e); if (o && o instanceof K) return bn(t, o) } if (!s.parent.inlineContent) { let o = e < 0 ? s : i,
      l = r instanceof wt ? G.near(o, e) : G.findFrom(o, e); return l ? bn(t, l) : !1 } return !1 }

function Sd(t, e) { if (!(t.state.selection instanceof z)) return !0; let { $head: n, $anchor: r, empty: s } = t.state.selection; if (!n.sameParent(r)) return !0; if (!s) return !1; if (t.endOfTextblock(e > 0 ? "forward" : "backward")) return !0; let i = !n.textOffset && (e < 0 ? n.nodeBefore : n.nodeAfter); if (i && !i.isText) { let o = t.state.tr; return e < 0 ? o.delete(n.pos - i.nodeSize, n.pos) : o.delete(n.pos, n.pos + i.nodeSize), t.dispatch(o), !0 } return !1 }

function Cd(t, e, n) { t.domObserver.stop(), e.contentEditable = n, t.domObserver.start() }

function Dy(t) { if (!dt || t.state.selection.$head.parentOffset > 0) return !1; let { focusNode: e, focusOffset: n } = t.domSelectionRange(); if (e && J(e) && n == 0 && e.firstChild && J(e.firstChild) && e.firstChild.contentEditable == "false") { let r = e.firstChild;
    Cd(t, r, "true"), setTimeout(() => Cd(t, r, "false"), 20) } return !1 }

function Iy(t) { let e = ""; return t.ctrlKey && (e += "c"), t.metaKey && (e += "m"), t.altKey && (e += "a"), t.shiftKey && (e += "s"), e }

function Py(t, e) { let n = e.keyCode,
    r = Iy(e); if (n == 8 || jt && n == 72 && r == "c") return Sd(t, -1) || gr(t, -1); if (n == 46 && !e.shiftKey || jt && n == 68 && r == "c") return Sd(t, 1) || gr(t, 1); if (n == 13 || n == 27) return !0; if (n == 37 || jt && n == 66 && r == "c") { let s = n == 37 ? xd(t, t.state.selection.from) == "ltr" ? -1 : 1 : -1; return yd(t, s, r) || gr(t, s) } else if (n == 39 || jt && n == 70 && r == "c") { let s = n == 39 ? xd(t, t.state.selection.from) == "ltr" ? 1 : -1 : 1; return yd(t, s, r) || gr(t, s) } else { if (n == 38 || jt && n == 80 && r == "c") return kd(t, -1, r) || gr(t, -1); if (n == 40 || jt && n == 78 && r == "c") return Dy(t) || kd(t, 1, r) || gr(t, 1); if (r == (jt ? "m" : "c") && (n == 66 || n == 73 || n == 89 || n == 90)) return !0 } return !1 }

function Ja(t, e) { t.someProp("transformCopied", p => { e = p(e, t) }); let n = [],
    { content: r, openStart: s, openEnd: i } = e; for (; s > 1 && i > 1 && r.childCount == 1 && r.firstChild.childCount == 1;) { s--, i--; let p = r.firstChild;
    n.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), r = p.content } let o = t.someProp("clipboardSerializer") || hr.fromSchema(t.state.schema),
    l = qh(),
    a = l.createElement("div");
  a.appendChild(o.serializeFragment(r, { document: l })); let c = a.firstChild,
    d, f = 0; for (; c && J(c) && (d = Kh[c.nodeName.toLowerCase()]);) { for (let p = d.length - 1; p >= 0; p--) { let m = l.createElement(d[p]); for (; a.firstChild;) m.appendChild(a.firstChild);
      a.appendChild(m), f++ } c = a.firstChild } c && J(c) && c.setAttribute("data-pm-slice", `${s} ${i}${f?` -${f}`:""} ${JSON.stringify(n)}`); let h = t.someProp("clipboardTextSerializer", p => p(e, t)) || e.content.textBetween(0, e.content.size, `

`); return { dom: a, text: h, slice: e } }

function Wh(t, e, n, r, s) { let i = s.parent.type.spec.code,
    o, l; if (!n && !e) return null; let a = !!e && (r || i || !n); if (a) { if (t.someProp("transformPastedText", h => { e = h(e, i || r, t) }), i) return l = new $(A.from(t.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), t.someProp("transformPasted", h => { l = h(l, t, !0) }), l; let f = t.someProp("clipboardTextParser", h => h(e, s, r, t)); if (f) l = f;
    else { let h = s.marks(),
        { schema: p } = t.state,
        m = hr.fromSchema(p);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach(b => { let g = o.appendChild(document.createElement("p"));
        b && g.appendChild(m.serializeNode(p.text(b, h))) }) } } else t.someProp("transformPastedHTML", f => { n = f(n, t) }), o = Fy(n), Eo && Hy(o); let c = o && o.querySelector("[data-pm-slice]"),
    d = c && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(c.getAttribute("data-pm-slice") || ""); if (d && d[3])
    for (let f = +d[3]; f > 0; f--) { let h = o.firstChild; for (; h && !J(h);) h = h.nextSibling; if (!h) break;
      o = h }
  if (l || (l = (t.someProp("clipboardParser") || t.someProp("domParser") || vn.fromSchema(t.state.schema)).parseSlice(o, { preserveWhitespace: !!(a || d), context: s, ruleFromNode(h) { return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !$y.test(h.parentNode.nodeName) ? { ignore: !0 } : null } })), d) l = Wy(wd(l, +d[1], +d[2]), d[4]);
  else if (l = $.maxOpen(By(l.content, s), !0), l.openStart || l.openEnd) { let f = 0,
      h = 0; for (let p = l.content.firstChild; f < l.openStart && !p.type.spec.isolating; f++, p = p.firstChild); for (let p = l.content.lastChild; h < l.openEnd && !p.type.spec.isolating; h++, p = p.lastChild);
    l = wd(l, f, h) } return t.someProp("transformPasted", f => { l = f(l, t, a) }), l }
const $y = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;

function By(t, e) { if (t.childCount < 2) return t; for (let n = e.depth; n >= 0; n--) { let s = e.node(n).contentMatchAt(e.index(n)),
      i, o = []; if (t.forEach(l => { if (!o) return; let a = s.findWrapping(l.type),
          c; if (!a) return o = null; if (c = o.length && i.length && _h(a, i, l, o[o.length - 1], 0)) o[o.length - 1] = c;
        else { o.length && (o[o.length - 1] = Uh(o[o.length - 1], i.length)); let d = Vh(l, a);
          o.push(d), s = s.matchType(d.type), i = a } }), o) return A.from(o) } return t }

function Vh(t, e, n = 0) { for (let r = e.length - 1; r >= n; r--) t = e[r].create(null, A.from(t)); return t }

function _h(t, e, n, r, s) { if (s < t.length && s < e.length && t[s] == e[s]) { let i = _h(t, e, n, r.lastChild, s + 1); if (i) return r.copy(r.content.replaceChild(r.childCount - 1, i)); if (r.contentMatchAt(r.childCount).matchType(s == t.length - 1 ? n.type : t[s + 1])) return r.copy(r.content.append(A.from(Vh(n, t, s + 1)))) } }

function Uh(t, e) { if (e == 0) return t; let n = t.content.replaceChild(t.childCount - 1, Uh(t.lastChild, e - 1)),
    r = t.contentMatchAt(t.childCount).fillBefore(A.empty, !0); return t.copy(n.append(r)) }

function Jl(t, e, n, r, s, i) { let o = e < 0 ? t.firstChild : t.lastChild,
    l = o.content; return t.childCount > 1 && (i = 0), s < r - 1 && (l = Jl(l, e, n, r, s + 1, i)), s >= n && (l = e < 0 ? o.contentMatchAt(0).fillBefore(l, i <= s).append(l) : l.append(o.contentMatchAt(o.childCount).fillBefore(A.empty, !0))), t.replaceChild(e < 0 ? 0 : t.childCount - 1, o.copy(l)) }

function wd(t, e, n) { return e < t.openStart && (t = new $(Jl(t.content, -1, e, t.openStart, 0, t.openEnd), e, t.openEnd)), n < t.openEnd && (t = new $(Jl(t.content, 1, n, t.openEnd, 0, 0), t.openStart, n)), t }
const Kh = { thead: ["table"], tbody: ["table"], tfoot: ["table"], caption: ["table"], colgroup: ["table"], col: ["table", "colgroup"], tr: ["table", "tbody"], td: ["table", "tbody", "tr"], th: ["table", "tbody", "tr"] };

function qh() { return document.implementation.createHTMLDocument("title") }
let _r = null;

function zy(t) { let e = window.trustedTypes; if (!e) return t; if (!_r) { if (_r = e.defaultPolicy) try { return _r.createHTML(t) } catch {} _r = e.createPolicy("ProseMirrorClipboard", { createHTML: n => n }) } return _r.createHTML(t) }

function Fy(t) { let e = /^(\s*<meta [^>]*>)*/.exec(t);
  e && (t = t.slice(e[0].length)); let n = qh(),
    r = n.body,
    s = /<([a-z][^>\s]+)/i.exec(t),
    i; if ((i = s && Kh[s[1].toLowerCase()]) && (t = i.map(o => "<" + o + ">").join("") + t + i.map(o => "</" + o + ">").reverse().join("")), r.innerHTML = zy(t), i)
    for (let o = 0; o < i.length; o++) r = r.querySelector(i[o]) || r; for (let o = 0; o < n.styleSheets.length; o++) { let l = n.styleSheets[o]; for (let a = 0; a < l.rules.length; a++) { let c = l.rules[a]; if (c instanceof CSSStyleRule) { let d = r.querySelectorAll(c.selectorText); for (let f = 0; f < d.length; f++) d[f].style.cssText += c.style.cssText } } } return r }

function Hy(t) { let e = t.querySelectorAll(st ? "span:not([class]):not([style])" : "span.Apple-converted-space"); for (let n = 0; n < e.length; n++) { let r = e[n];
    r.childNodes.length == 1 && r.textContent == " " && r.parentNode && r.parentNode.replaceChild(t.ownerDocument.createTextNode(" "), r) } }

function Wy(t, e) { if (!t.size) return t; let n = t.content.firstChild.type.schema,
    r; try { r = JSON.parse(e) } catch { return t } let { content: s, openStart: i, openEnd: o } = t; for (let l = r.length - 2; l >= 0; l -= 2) { let a = n.nodes[r[l]]; if (!a || a.hasRequiredAttrs()) break; try { s = A.from(a.create(r[l + 1], s)) } catch { break } i++, o++ } return new $(s, i, o) }
const ht = {},
  pt = {},
  Vy = { touchstart: !0, touchmove: !0 };
class _y { constructor() { this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = Object.create(null), this.hideSelectionGuard = null } }

function Uy(t) { for (let e in ht) { let n = ht[e];
    t.dom.addEventListener(e, t.input.eventHandlers[e] = r => { qy(t, r) && !Ga(t, r) && (t.editable || !(r.type in pt)) && n(t, r) }, Vy[e] ? { passive: !0 } : void 0) } dt && t.dom.addEventListener("input", () => null), Gl(t) }

function an(t, e) { t.input.lastSelectionOrigin = e, t.input.lastSelectionTime = Date.now() }

function Ky(t) { t.input.mouseDown && t.input.mouseDown.done(), t.domObserver.stop(); for (let e in t.input.eventHandlers) t.dom.removeEventListener(e, t.input.eventHandlers[e]);
  clearTimeout(t.input.composingTimeout), clearTimeout(t.input.lastIOSEnterFallbackTimeout) }

function Gl(t) { t.someProp("handleDOMEvents", e => { for (let n in e) t.input.eventHandlers[n] || t.dom.addEventListener(n, t.input.eventHandlers[n] = r => Ga(t, r)) }) }

function Ga(t, e) { return t.someProp("handleDOMEvents", n => { let r = n[e.type]; return r ? r(t, e) || e.defaultPrevented : !1 }) }

function qy(t, e) { if (!e.bubbles) return !0; if (e.defaultPrevented) return !1; for (let n = e.target; n != t.dom; n = n.parentNode)
    if (!n || n.nodeType == 11 || n.pmViewDesc && n.pmViewDesc.stopEvent(e)) return !1; return !0 }

function Jy(t, e) {!Ga(t, e) && ht[e.type] && (t.editable || !(e.type in pt)) && ht[e.type](t, e) } pt.keydown = (t, e) => { let n = e; if (t.input.shiftKey = n.keyCode == 16 || n.shiftKey, !Xh(t) && (t.input.lastKeyCode = n.keyCode, t.input.lastKeyCodeTime = Date.now(), !(ln && st && n.keyCode == 13)))
    if (n.keyCode != 229 && t.domObserver.forceFlush(), $r && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey) { let r = Date.now();
      t.input.lastIOSEnter = r, t.input.lastIOSEnterFallbackTimeout = setTimeout(() => { t.input.lastIOSEnter == r && (t.someProp("handleKeyDown", s => s(t, Vn(13, "Enter"))), t.input.lastIOSEnter = 0) }, 200) } else t.someProp("handleKeyDown", r => r(t, n)) || Py(t, n) ? n.preventDefault() : an(t, "key") };
pt.keyup = (t, e) => { e.keyCode == 16 && (t.input.shiftKey = !1) };
pt.keypress = (t, e) => { let n = e; if (Xh(t) || !n.charCode || n.ctrlKey && !n.altKey || jt && n.metaKey) return; if (t.someProp("handleKeyPress", s => s(t, n))) { n.preventDefault(); return } let r = t.state.selection; if (!(r instanceof z) || !r.$from.sameParent(r.$to)) { let s = String.fromCharCode(n.charCode),
      i = () => t.state.tr.insertText(s).scrollIntoView();! /[\r\n]/.test(s) && !t.someProp("handleTextInput", o => o(t, r.$from.pos, r.$to.pos, s, i)) && t.dispatch(i()), n.preventDefault() } };

function zs(t) { return { left: t.clientX, top: t.clientY } }

function Gy(t, e) { let n = e.x - t.clientX,
    r = e.y - t.clientY; return n * n + r * r < 100 }

function Ya(t, e, n, r, s) { if (r == -1) return !1; let i = t.state.doc.resolve(r); for (let o = i.depth + 1; o > 0; o--)
    if (t.someProp(e, l => o > i.depth ? l(t, n, i.nodeAfter, i.before(o), s, !0) : l(t, n, i.node(o), i.before(o), s, !1))) return !0; return !1 }

function Fs(t, e, n) { if (t.focused || t.focus(), t.state.selection.eq(e)) return; let r = t.state.tr.setSelection(e);
  r.setMeta("pointer", !0), t.dispatch(r) }

function Yy(t, e) { if (e == -1) return !1; let n = t.state.doc.resolve(e),
    r = n.nodeAfter; return r && r.isAtom && K.isSelectable(r) ? (Fs(t, new K(n)), !0) : !1 }

function Xy(t, e) { if (e == -1) return !1; let n = t.state.selection,
    r, s;
  n instanceof K && (r = n.node); let i = t.state.doc.resolve(e); for (let o = i.depth + 1; o > 0; o--) { let l = o > i.depth ? i.nodeAfter : i.node(o); if (K.isSelectable(l)) { r && n.$from.depth > 0 && o >= n.$from.depth && i.before(n.$from.depth + 1) == n.$from.pos ? s = i.before(n.$from.depth) : s = i.before(o); break } } return s != null ? (Fs(t, K.create(t.state.doc, s)), !0) : !1 }

function Zy(t, e, n, r, s) { return Ya(t, "handleClickOn", e, n, r) || t.someProp("handleClick", i => i(t, e, r)) || (s ? Xy(t, n) : Yy(t, n)) }

function Qy(t, e, n, r) { return Ya(t, "handleDoubleClickOn", e, n, r) || t.someProp("handleDoubleClick", s => s(t, e, r)) }

function e0(t, e, n, r) { return Ya(t, "handleTripleClickOn", e, n, r) || t.someProp("handleTripleClick", s => s(t, e, r)) || t0(t, n, r) }

function t0(t, e, n) { if (n.button != 0) return !1; let r = Jh(t, e, !0),
    s = t.state.doc; return r ? (Fs(t, r), r instanceof z && s.eq(t.state.doc) && (t.input.mouseDown = new r0(t, r)), !0) : !1 }

function Jh(t, e, n) { let r = t.state.doc; if (e == -1) return r.inlineContent ? z.create(r, 0, r.content.size) : null; let s = r.resolve(e); for (let i = s.depth + 1; i > 0; i--) { let o = i > s.depth ? s.nodeAfter : s.node(i),
      l = s.before(i); if (o.inlineContent) return z.create(r, l + 1, l + 1 + o.content.size); if (n && K.isSelectable(o)) return K.create(r, l) } return null }

function Xa(t) { return Ri(t) }
const Gh = jt ? "metaKey" : "ctrlKey";
ht.mousedown = (t, e) => { let n = e;
  t.input.shiftKey = n.shiftKey; let r = Xa(t),
    s = Date.now(),
    i = "singleClick";
  s - t.input.lastClick.time < 500 && Gy(n, t.input.lastClick) && !n[Gh] && t.input.lastClick.button == n.button && (t.input.lastClick.type == "singleClick" ? i = "doubleClick" : t.input.lastClick.type == "doubleClick" && (i = "tripleClick")), t.input.lastClick = { time: s, x: n.clientX, y: n.clientY, type: i, button: n.button }, t.input.mouseDown && t.input.mouseDown.done(); let o = t.posAtCoords(zs(n));
  o && (i == "singleClick" ? t.input.mouseDown = new n0(t, o, n, !!r) : (i == "doubleClick" ? Qy : e0)(t, o.pos, o.inside, n) ? n.preventDefault() : an(t, "pointer")) };
class Yh { constructor(e) { this.view = e, this.mightDrag = null, e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this)) } up(e) { this.done() } move(e) { e.buttons == 0 && this.done() } done() { this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null) } delaySelUpdate() { return !1 } } class n0 extends Yh { constructor(e, n, r, s) { super(e), this.pos = n, this.event = r, this.flushed = s, this.delayedSelectionSync = !1, this.startDoc = e.state.doc, this.selectNode = !!r[Gh], this.allowDefault = r.shiftKey; let i, o; if (n.inside > -1) i = e.state.doc.nodeAt(n.inside), o = n.inside;
    else { let d = e.state.doc.resolve(n.pos);
      i = d.parent, o = d.depth ? d.before() : 0 } const l = s ? null : r.target,
      a = l ? e.docView.nearestDesc(l, !0) : null;
    this.target = a && J(a.nodeDOM) ? a.nodeDOM : null; let { selection: c } = e.state;
    r.button == 0 && (i.type.spec.draggable && i.type.spec.selectable !== !1 || c instanceof K && c.from <= o && c.to > o) && (this.mightDrag = { node: i, pos: o, addAttr: !!(this.target && !this.target.draggable), setUneditable: !!(this.target && vt && !this.target.hasAttribute("contentEditable")) }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => { this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false") }, 20), this.view.domObserver.start()), an(e, "pointer") } done() { super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => { this.view.isDestroyed || dn(this.view) }) } up(e) { if (this.done(), !this.view.dom.contains(e.target)) return; let n = this.pos;
    this.view.state.doc != this.startDoc && (n = this.view.posAtCoords(zs(e))), this.updateAllowDefault(e), this.allowDefault || !n ? an(this.view, "pointer") : Zy(this.view, n.pos, n.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || dt && this.mightDrag && !this.mightDrag.node.isAtom || st && !this.view.state.selection.visible && Math.min(Math.abs(n.pos - this.view.state.selection.from), Math.abs(n.pos - this.view.state.selection.to)) <= 2) ? (Fs(this.view, G.near(this.view.state.doc.resolve(n.pos))), e.preventDefault()) : an(this.view, "pointer") } move(e) { this.updateAllowDefault(e), an(this.view, "pointer"), super.move(e) } updateAllowDefault(e) {!this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0) } delaySelUpdate() { return this.allowDefault ? (this.delayedSelectionSync = !0, !0) : !1 } } class r0 extends Yh { constructor(e, n) { super(e), this.startSelection = n, this.startDoc = e.state.doc } move(e) { if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) { this.done(); return } e.preventDefault(), an(this.view, "pointer"); let n = this.view.posAtCoords(zs(e)),
      r = n && Jh(this.view, n.inside, !1); if (!r) return; let { doc: s } = this.view.state, i = this.startSelection, [o, l] = r.from < i.from ? [i.to, r.from] : [i.from, r.to];
    Fs(this.view, z.create(s, o, l)) } } ht.touchstart = t => { t.input.lastTouch = Date.now(), Xa(t), an(t, "pointer") };
ht.touchmove = t => { t.input.lastTouch = Date.now(), an(t, "pointer") };
ht.contextmenu = t => Xa(t);

function Xh(t, e) { return t.composing ? !0 : dt && Math.abs(Date.now() - t.input.compositionEndedAt) < 500 ? (t.input.compositionEndedAt = -2e8, !0) : !1 }
const s0 = ln ? 5e3 : -1;
pt.compositionstart = pt.compositionupdate = t => { if (!t.composing) { t.domObserver.flush(); let { state: e } = t, n = e.selection.$to; if (e.selection instanceof z && e.selection.empty && (e.storedMarks || !n.textOffset && n.parentOffset && n.nodeBefore.marks.some(r => r.type.spec.inclusive === !1) || st && Th && i0(t))) t.markCursor = t.state.storedMarks || n.marks(), Ri(t, !0), t.markCursor = null;
    else if (Ri(t, !e.selection.empty), vt && e.selection.empty && n.parentOffset && !n.textOffset && n.nodeBefore.marks.length) { let r = t.domSelectionRange(); for (let s = r.focusNode, i = r.focusOffset; s && J(s) && i != 0;) { let o = i < 0 ? s.lastChild : s.childNodes[i - 1]; if (!o) break; if (Ue(o)) { let l = t.domSelection();
          l && l.collapse(o, o.nodeValue.length); break } else s = o, i = -1 } } t.input.composing = !0 } Zh(t, s0) };

function i0(t) { let { focusNode: e, focusOffset: n } = t.domSelectionRange(); if (!e || !J(e) || n >= e.childNodes.length) return !1; let r = e.childNodes[n]; return J(r) && r.contentEditable == "false" } pt.compositionend = (t, e) => { t.composing && (t.input.composing = !1, t.input.compositionEndedAt = Date.now(), t.input.compositionPendingChanges = t.domObserver.pendingRecords().length ? t.input.compositionID : 0, t.input.compositionNode = null, t.input.badSafariComposition ? t.domObserver.forceFlush() : t.input.compositionPendingChanges && Promise.resolve().then(() => t.domObserver.flush()), t.input.compositionID++, Zh(t, 20)) };

function Zh(t, e) { clearTimeout(t.input.composingTimeout), e > -1 && (t.input.composingTimeout = setTimeout(() => Ri(t), e)) }

function Qh(t) { for (t.composing && (t.input.composing = !1, t.input.compositionEndedAt = Date.now()); t.input.compositionNodes.length > 0;) t.input.compositionNodes.pop().markParentsDirty() }

function o0(t) { let e = t.domSelectionRange(); if (!e.focusNode) return null; let n = Xb(e.focusNode, e.focusOffset),
    r = Zb(e.focusNode, e.focusOffset); if (n && r && n != r) { let s = r.pmViewDesc,
      i = t.domObserver.lastChangedTextNode; if (n == i || r == i) return i; if (!s || !s.isText(r.nodeValue)) return r; if (t.input.compositionNode == r) { let o = n.pmViewDesc; if (!(!o || !o.isText(n.nodeValue))) return r } } return n || r }

function Ri(t, e = !1) { if (!(ln && t.domObserver.flushingSoon >= 0)) { if (t.domObserver.forceFlush(), Qh(t), e || t.docView && t.docView.dirty) { let n = Ka(t),
        r = t.state.selection; return n && !n.eq(r) ? t.dispatch(t.state.tr.setSelection(n)) : (t.markCursor || e) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent ? t.dispatch(t.state.tr.deleteSelection()) : t.updateState(t.state), !0 } return !1 } }

function l0(t, e) { if (!t.dom.parentNode) return; let n = t.dom.parentNode.appendChild(document.createElement("div"));
  n.appendChild(e), n.style.cssText = "position: fixed; left: -10000px; top: 10px"; let r = getSelection(),
    s = document.createRange();
  s.selectNodeContents(e), t.dom.blur(), r.removeAllRanges(), r.addRange(s), setTimeout(() => { n.parentNode && n.parentNode.removeChild(n), t.focus() }, 50) }
const Ms = bt && Mn < 15 || $r && ny < 604;
ht.copy = pt.cut = (t, e) => { let n = e,
    r = t.state.selection,
    s = n.type == "cut"; if (r.empty) return; let i = Ms ? null : n.clipboardData,
    o = r.content(),
    { dom: l, text: a } = Ja(t, o);
  i ? (n.preventDefault(), i.clearData(), i.setData("text/html", l.innerHTML), i.setData("text/plain", a)) : l0(t, l), s && t.dispatch(t.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut")) };

function a0(t) { return t.openStart == 0 && t.openEnd == 0 && t.content.childCount == 1 ? t.content.firstChild : null }

function c0(t, e) { if (!t.dom.parentNode) return; let n = t.input.shiftKey || t.state.selection.$from.parent.type.spec.code,
    r = t.dom.parentNode.appendChild(document.createElement(n ? "textarea" : "div"));
  n || (r.contentEditable = "true"), r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.focus(); let s = t.input.shiftKey && t.input.lastKeyCode != 45;
  setTimeout(() => { t.focus(), r.parentNode && r.parentNode.removeChild(r), n ? Ts(t, r.value, null, s, e) : Ts(t, r.textContent, r.innerHTML, s, e) }, 50) }

function Ts(t, e, n, r, s) { let i = Wh(t, e, n, r, t.state.selection.$from); if (t.someProp("handlePaste", a => a(t, s, i || $.empty))) return !0; if (!i) return !1; let o = a0(i),
    l = o ? t.state.tr.replaceSelectionWith(o, r) : t.state.tr.replaceSelection(i); return t.dispatch(l.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0 }

function ep(t) { let e = t.getData("text/plain") || t.getData("Text"); if (e) return e; let n = t.getData("text/uri-list"); return n ? n.replace(/\r?\n/g, " ") : "" } pt.paste = (t, e) => { let n = e; if (t.composing && !ln) return; let r = Ms ? null : n.clipboardData,
    s = t.input.shiftKey && t.input.lastKeyCode != 45;
  r && Ts(t, ep(r), r.getData("text/html"), s, n) ? n.preventDefault() : c0(t, n) };
class tp { constructor(e, n, r) { this.slice = e, this.move = n, this.node = r } }
const d0 = jt ? "altKey" : "ctrlKey";

function np(t, e) { let n; return t.someProp("dragCopies", r => { n = n || r(e) }), n != null ? !n : !e[d0] } ht.dragstart = (t, e) => { let n = e,
    r = t.input.mouseDown; if (r && r.done(), !n.dataTransfer) return; let s = t.state.selection,
    i = s.empty ? null : t.posAtCoords(zs(n)),
    o; if (!(i && i.pos >= s.from && i.pos <= (s instanceof K ? s.to - 1 : s.to))) { if (r && r.mightDrag) o = K.create(t.state.doc, r.mightDrag.pos);
    else if (n.target && J(n.target)) { let f = t.docView.nearestDesc(n.target, !0);
      f && f.node.type.spec.draggable && f != t.docView && (o = K.create(t.state.doc, f.posBefore)) } } let l = (o || t.state.selection).content(),
    { dom: a, text: c, slice: d } = Ja(t, l);
  (!n.dataTransfer.files.length || !st || Mh > 120) && n.dataTransfer.clearData(), n.dataTransfer.setData(Ms ? "Text" : "text/html", a.innerHTML), n.dataTransfer.effectAllowed = "copyMove", Ms || n.dataTransfer.setData("text/plain", c), t.dragging = new tp(d, np(t, n), o) };
ht.dragend = t => { let e = t.dragging;
  window.setTimeout(() => { t.dragging == e && (t.dragging = null) }, 50) };
pt.dragover = pt.dragenter = (t, e) => e.preventDefault();
pt.drop = (t, e) => { try { u0(t, e, t.dragging) } finally { t.dragging = null } };

function u0(t, e, n) { if (!e.dataTransfer) return; let r = t.posAtCoords(zs(e)); if (!r) return; let s = t.state.doc.resolve(r.pos),
    i = n && n.slice;
  i ? t.someProp("transformPasted", p => { i = p(i, t, !1) }) : i = Wh(t, ep(e.dataTransfer), Ms ? null : e.dataTransfer.getData("text/html"), !1, s); let o = !!(n && np(t, e)); if (t.someProp("handleDrop", p => p(t, e, i || $.empty, o))) { e.preventDefault(); return } if (!i) return;
  e.preventDefault(); let l = i ? sh(t.state.doc, s.pos, i) : s.pos;
  l == null && (l = s.pos); let a = t.state.tr; if (o) { let { node: p } = n;
    p ? p.replace(a) : a.deleteSelection() } let c = a.mapping.map(l),
    d = i.openStart == 0 && i.openEnd == 0 && i.content.childCount == 1,
    f = a.doc; if (d ? a.replaceRangeWith(c, c, i.content.firstChild) : a.replaceRange(c, c, i), a.doc.eq(f)) return; let h = a.doc.resolve(c); if (d && K.isSelectable(i.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(i.content.firstChild)) a.setSelection(new K(h));
  else { let p = a.mapping.map(l);
    a.mapping.maps[a.mapping.maps.length - 1].forEach((m, b, g, x) => p = x), a.setSelection(qa(t, h, a.doc.resolve(p))) } t.focus(), t.dispatch(a.setMeta("uiEvent", "drop")) } ht.focus = t => { t.input.lastFocus = Date.now(), t.focused || (t.domObserver.stop(), t.dom.classList.add("ProseMirror-focused"), t.domObserver.start(), t.focused = !0, setTimeout(() => { t.docView && t.hasFocus() && !t.domObserver.currentSelection.eq(t.domSelectionRange()) && dn(t) }, 20)) };
ht.blur = (t, e) => { let n = e;
  t.focused && (t.domObserver.stop(), t.dom.classList.remove("ProseMirror-focused"), t.domObserver.start(), n.relatedTarget && t.dom.contains(n.relatedTarget) && t.domObserver.currentSelection.clear(), t.focused = !1) };
ht.beforeinput = (t, e) => { if (ln && e.inputType == "deleteContentBackward") { t.domObserver.flushSoon(); let { domChangeCount: r } = t.input;
    setTimeout(() => { if (t.input.domChangeCount != r || (t.dom.blur(), t.focus(), t.someProp("handleKeyDown", i => i(t, Vn(8, "Backspace"))))) return; let { $cursor: s } = t.state.selection;
      s && s.pos > 0 && t.dispatch(t.state.tr.delete(s.pos - 1, s.pos).scrollIntoView()) }, 50) } };
for (let t in pt) ht[t] = pt[t];

function As(t, e) { if (t == e) return !0; for (let n in t)
    if (t[n] !== e[n]) return !1; for (let n in e)
    if (!(n in t)) return !1; return !0 } class Yl { constructor(e) { this.frag = e, this.index = 0, this.off = 0 } nodeAt(e) { for (; this.off <= e && this.index < this.frag.childCount;) { let n = this.frag.child(this.index); if (this.off == e) return n;
      this.off += n.nodeSize, this.index++ } return null } } class Li { constructor(e, n) { this.toDOM = e, this.spec = n || rr, this.side = this.spec.side || 0 } map(e, n, r, s) { let { pos: i, deleted: o } = e.mapResult(n.from + s, this.side < 0 ? -1 : 1); return o ? null : new De(i - r, i - r, this) } valid() { return !0 } eq(e) { return this == e || e instanceof Li && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && As(this.spec, e.spec)) } destroy(e) { this.spec.destroy && this.spec.destroy(e) } } class Nn { constructor(e, n) { this.attrs = e, this.spec = n || rr } map(e, n, r, s) { let i = e.map(n.from + s, this.spec.inclusiveStart ? -1 : 1) - r,
      o = e.map(n.to + s, this.spec.inclusiveEnd ? 1 : -1) - r; return i >= o ? null : new De(i, o, this) } valid(e, n) { return n.from < n.to } eq(e) { return this == e || e instanceof Nn && As(this.attrs, e.attrs) && As(this.spec, e.spec) } static is(e) { return e.type instanceof Nn } destroy() {} } class Za { constructor(e, n) { this.attrs = e, this.spec = n || rr } map(e, n, r, s) { let i = e.mapResult(n.from + s, 1); if (i.deleted) return null; let o = e.mapResult(n.to + s, -1); return o.deleted || o.pos <= i.pos ? null : new De(i.pos - r, o.pos - r, this) } valid(e, n, r) { let s = r.nodeAt(n.from); return !!s && !s.isText && n.from + s.nodeSize == n.to } eq(e) { return this == e || e instanceof Za && As(this.attrs, e.attrs) && As(this.spec, e.spec) } destroy() {} } class De { constructor(e, n, r) { this.from = e, this.to = n, this.type = r } copy(e, n) { return new De(e, n, this.type) } eq(e, n = 0) { return this.type.eq(e.type) && this.from + n == e.from && this.to + n == e.to } map(e, n, r) { return this.type.map(e, this, n, r) } static widget(e, n, r) { return new De(e, e, new Li(n, r)) } static inline(e, n, r, s) { return new De(e, n, new Nn(r, s)) } static node(e, n, r, s) { return new De(e, n, new Za(r, s)) } get spec() { return this.type.spec } get inline() { return this.type instanceof Nn } get widget() { return this.type instanceof Li } }
const Sr = [],
  rr = {};
class re { constructor(e, n) { this.local = e.length ? e : Sr, this.children = n.length ? n : Sr } static create(e, n) { return n.length ? Di(n, e, 0, rr) : at } find(e, n, r) { let s = []; return this.findInner(e ?? 0, n ?? 1e9, s, 0, r), s } findInner(e, n, r, s, i) { for (let o = 0; o < this.local.length; o++) { let l = this.local[o];
      l.from <= n && l.to >= e && (!i || i(l.spec)) && r.push(l.copy(l.from + s, l.to + s)) } for (let o = 0; o < this.children.length; o += 3)
      if (this.children[o] < n && this.children[o + 1] > e) { let l = this.children[o] + 1;
        this.children[o + 2].findInner(e - l, n - l, r, s + l, i) } } map(e, n, r) { return this == at || e.maps.length == 0 ? this : this.mapInner(e, n, 0, 0, r || rr) } mapInner(e, n, r, s, i) { let o; if (this.local.length) { let l = new Yl(n.content); for (let a = 0; a < this.local.length; a++) { let c = this.local[a].map(e, r, s);
        c && c.type.valid(n, c, l) ? (o || (o = [])).push(c) : i.onRemove && i.onRemove(this.local[a].spec) } } return this.children.length ? f0(this.children, o || [], e, n, r, s, i) : o ? new re(o.sort(sr), Sr) : at } add(e, n) { return n.length ? this == at ? re.create(e, n) : this.addInner(e, n, 0) : this } addInner(e, n, r) { let s, i = 0;
    e.forEach((l, a) => { let c = a + r,
        d; if (d = sp(n, l, c)) { for (s || (s = this.children.slice()); i < s.length && s[i] < a;) i += 3;
        s[i] == a ? s[i + 2] = s[i + 2].addInner(l, d, c + 1) : s.splice(i, 0, a, a + l.nodeSize, Di(d, l, c + 1, rr)), i += 3 } }); let o = rp(i ? ip(n) : n, -r); if (o.length) { let l = new Yl(e.content); for (let a = 0; a < o.length; a++) o[a].type.valid(e, o[a], l) || o.splice(a--, 1) } return new re(o.length ? this.local.concat(o).sort(sr) : this.local, s || this.children) } remove(e) { return e.length == 0 || this == at ? this : this.removeInner(e, 0) } removeInner(e, n) { let r = this.children,
      s = this.local; for (let i = 0; i < r.length; i += 3) { let o, l = r[i] + n,
        a = r[i + 1] + n; for (let d = 0, f; d < e.length; d++)(f = e[d]) && f.from > l && f.to < a && (e[d] = null, (o || (o = [])).push(f)); if (!o) continue;
      r == this.children && (r = this.children.slice()); let c = r[i + 2].removeInner(o, l + 1);
      c != at ? r[i + 2] = c : (r.splice(i, 3), i -= 3) } if (s.length) { for (let i = 0, o; i < e.length; i++)
        if (o = e[i])
          for (let l = 0; l < s.length; l++) s[l].eq(o, n) && (s == this.local && (s = this.local.slice()), s.splice(l--, 1)) } return r == this.children && s == this.local ? this : s.length || r.length ? new re(s, r) : at } forChild(e, n) { if (this == at) return this; if (n.isLeaf) return re.empty; let r, s; for (let l = 0; l < this.children.length; l += 3)
      if (this.children[l] >= e) { this.children[l] == e && (r = this.children[l + 2]); break } let i = e + 1,
      o = i + n.content.size; for (let l = 0; l < this.local.length; l++) { let a = this.local[l]; if (a.from < o && a.to > i && a.type instanceof Nn) { let c = Math.max(i, a.from) - i,
          d = Math.min(o, a.to) - i;
        c < d && (s || (s = [])).push(a.copy(c, d)) } } if (s) { let l = new re(s.sort(sr), Sr); return r ? new kn([l, r]) : l } return r || at } eq(e) { if (this == e) return !0; if (!(e instanceof re) || this.local.length != e.local.length || this.children.length != e.children.length) return !1; for (let n = 0; n < this.local.length; n++)
      if (!this.local[n].eq(e.local[n])) return !1; for (let n = 0; n < this.children.length; n += 3)
      if (this.children[n] != e.children[n] || this.children[n + 1] != e.children[n + 1] || !this.children[n + 2].eq(e.children[n + 2])) return !1; return !0 } locals(e) { return Qa(this.localsInner(e)) } localsInner(e) { if (this == at) return Sr; if (e.inlineContent || !this.local.some(Nn.is)) return this.local; let n = []; for (let r = 0; r < this.local.length; r++) this.local[r].type instanceof Nn || n.push(this.local[r]); return n } forEachSet(e) { e(this) } } re.empty = new re([], []);
re.removeOverlap = Qa;
const at = re.empty;
class kn { constructor(e) { this.members = e } map(e, n) { const r = this.members.map(s => s.map(e, n, rr)); return kn.from(r) } forChild(e, n) { if (n.isLeaf) return re.empty; let r = []; for (let s = 0; s < this.members.length; s++) { let i = this.members[s].forChild(e, n);
      i != at && (i instanceof kn ? r = r.concat(i.members) : r.push(i)) } return kn.from(r) } eq(e) { if (!(e instanceof kn) || e.members.length != this.members.length) return !1; for (let n = 0; n < this.members.length; n++)
      if (!this.members[n].eq(e.members[n])) return !1; return !0 } locals(e) { let n, r = !0; for (let s = 0; s < this.members.length; s++) { let i = this.members[s].localsInner(e); if (i.length)
        if (!n) n = i;
        else { r && (n = n.slice(), r = !1); for (let o = 0; o < i.length; o++) n.push(i[o]) } } return n ? Qa(r ? n : n.sort(sr)) : Sr } static from(e) { switch (e.length) {
      case 0:
        return at;
      case 1:
        return e[0];
      default:
        return new kn(e.every(n => n instanceof re) ? e : e.reduce((n, r) => n.concat(r instanceof re ? r : r.members), [])) } } forEachSet(e) { for (let n = 0; n < this.members.length; n++) this.members[n].forEachSet(e) } }

function f0(t, e, n, r, s, i, o) { let l = t.slice(); for (let c = 0, d = i; c < n.maps.length; c++) { let f = 0;
    n.maps[c].forEach((h, p, m, b) => { let g = b - m - (p - h); for (let x = 0; x < l.length; x += 3) { let C = l[x + 1]; if (C < 0 || h > C + d - f) continue; let T = l[x] + d - f;
        p >= T ? l[x + 1] = h <= T ? -2 : -1 : h >= d && g && (l[x] += g, l[x + 1] += g) } f += g }), d = n.maps[c].map(d, -1) } let a = !1; for (let c = 0; c < l.length; c += 3)
    if (l[c + 1] < 0) { if (l[c + 1] == -2) { a = !0, l[c + 1] = -1; continue } let d = n.map(t[c] + i),
        f = d - s; if (f < 0 || f >= r.content.size) { a = !0; continue } let h = n.map(t[c + 1] + i, -1),
        p = h - s,
        { index: m, offset: b } = r.content.findIndex(f),
        g = r.maybeChild(m); if (g && b == f && b + g.nodeSize == p) { let x = l[c + 2].mapInner(n, g, d + 1, t[c] + i + 1, o);
        x != at ? (l[c] = f, l[c + 1] = p, l[c + 2] = x) : (l[c + 1] = -2, a = !0) } else a = !0 } if (a) { let c = h0(l, t, e, n, s, i, o),
      d = Di(c, r, 0, o);
    e = d.local; for (let f = 0; f < l.length; f += 3) l[f + 1] < 0 && (l.splice(f, 3), f -= 3); for (let f = 0, h = 0; f < d.children.length; f += 3) { let p = d.children[f]; for (; h < l.length && l[h] < p;) h += 3;
      l.splice(h, 0, d.children[f], d.children[f + 1], d.children[f + 2]) } } return new re(e.sort(sr), l) }

function rp(t, e) { if (!e || !t.length) return t; let n = []; for (let r = 0; r < t.length; r++) { let s = t[r];
    n.push(new De(s.from + e, s.to + e, s.type)) } return n }

function h0(t, e, n, r, s, i, o) {
  function l(a, c) { for (let d = 0; d < a.local.length; d++) { let f = a.local[d].map(r, s, c);
      f ? n.push(f) : o.onRemove && o.onRemove(a.local[d].spec) } for (let d = 0; d < a.children.length; d += 3) l(a.children[d + 2], a.children[d] + c + 1) } for (let a = 0; a < t.length; a += 3) t[a + 1] == -1 && l(t[a + 2], e[a] + i + 1); return n }

function sp(t, e, n) { if (e.isLeaf) return null; let r = n + e.nodeSize,
    s = null; for (let i = 0, o; i < t.length; i++)(o = t[i]) && o.from > n && o.to < r && ((s || (s = [])).push(o), t[i] = null); return s }

function ip(t) { let e = []; for (let n = 0; n < t.length; n++) t[n] != null && e.push(t[n]); return e }

function Di(t, e, n, r) { let s = [],
    i = !1;
  e.forEach((l, a) => { let c = sp(t, l, a + n); if (c) { i = !0; let d = Di(c, l, n + a + 1, r);
      d != at && s.push(a, a + l.nodeSize, d) } }); let o = rp(i ? ip(t) : t, -n).sort(sr); if (o.length) { let l = new Yl(e.content); for (let a = 0; a < o.length; a++) o[a].type.valid(e, o[a], l) || (r.onRemove && r.onRemove(o[a].spec), o.splice(a--, 1)) } return o.length || s.length ? new re(o, s) : at }

function sr(t, e) { return t.from - e.from || t.to - e.to }

function Qa(t) { let e = t; for (let n = 0; n < e.length - 1; n++) { let r = e[n]; if (r.from != r.to)
      for (let s = n + 1; s < e.length; s++) { let i = e[s]; if (i.from == r.from) { i.to != r.to && (e == t && (e = t.slice()), e[s] = i.copy(i.from, r.to), vd(e, s + 1, i.copy(r.to, i.to))); continue } else { i.from < r.to && (e == t && (e = t.slice()), e[n] = r.copy(r.from, i.from), vd(e, s, r.copy(i.from, r.to))); break } } } return e }

function vd(t, e, n) { for (; e < t.length && sr(n, t[e]) > 0;) e++;
  t.splice(e, 0, n) }

function il(t) { let e = []; return t.someProp("decorations", n => { let r = n(t.state);
    r && r != at && e.push(r) }), t.cursorWrapper && e.push(re.create(t.state.doc, [t.cursorWrapper.deco])), kn.from(e) }
const p0 = { childList: !0, characterData: !0, characterDataOldValue: !0, attributes: !0, attributeOldValue: !0, subtree: !0 },
  m0 = bt && Mn <= 11;
class g0 { constructor() { this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0 } set(e) { this.anchorNode = e.anchorNode, this.anchorOffset = e.anchorOffset, this.focusNode = e.focusNode, this.focusOffset = e.focusOffset } clear() { this.anchorNode = this.focusNode = null } eq(e) { return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset } } class b0 { constructor(e, n) { this.view = e, this.handleDOMChange = n, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new g0, this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver(r => { for (let s = 0; s < r.length; s++) this.queue.push(r[s]);
      bt && Mn <= 11 && r.some(s => s.type == "childList" && s.removedNodes.length || s.type == "characterData" && s.oldValue.length > s.target.nodeValue.length) ? this.flushSoon() : dt && e.composing && r.some(s => s.type == "childList" && s.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush() }), m0 && (this.onCharData = r => { this.queue.push({ target: r.target, type: "characterData", oldValue: r.prevValue }), this.flushSoon() }), this.onSelectionChange = this.onSelectionChange.bind(this) } flushSoon() { this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => { this.flushingSoon = -1, this.flush() }, 20)) } forceFlush() { this.flushingSoon > -1 && (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush()) } start() { this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, p0)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection() } stop() { if (this.observer) { let e = this.observer.takeRecords(); if (e.length) { for (let n = 0; n < e.length; n++) this.queue.push(e[n]);
        window.setTimeout(() => this.flush(), 20) } this.observer.disconnect() } this.onCharData && this.view.dom.removeEventListener("DOMCharacterDataModified", this.onCharData), this.disconnectSelection() } connectSelection() { this.view.dom.ownerDocument.addEventListener("selectionchange", this.onSelectionChange) } disconnectSelection() { this.view.dom.ownerDocument.removeEventListener("selectionchange", this.onSelectionChange) } suppressSelectionUpdates() { this.suppressingSelectionUpdates = !0, setTimeout(() => this.suppressingSelectionUpdates = !1, 50) } onSelectionChange() { if (bd(this.view)) { if (this.suppressingSelectionUpdates) return dn(this.view); if (bt && Mn <= 11 && !this.view.state.selection.empty) { let e = this.view.domSelectionRange(); if (e.focusNode && cr(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)) return this.flushSoon() } this.flush() } } setCurSelection() { this.currentSelection.set(this.view.domSelectionRange()) } ignoreSelectionChange(e) { if (!e.focusNode) return !0; let n = new Set,
      r; for (let i = e.focusNode; i; i = Pr(i)) n.add(i); for (let i = e.anchorNode; i; i = Pr(i))
      if (n.has(i)) { r = i; break } let s = r && this.view.docView.nearestDesc(r); if (s && s.ignoreMutation({ type: "selection", target: Ue(r) ? r.parentNode : r })) return this.setCurSelection(), !0 } pendingRecords() { if (this.observer)
      for (let e of this.observer.takeRecords()) this.queue.push(e); return this.queue } flush() { let { view: e } = this; if (!e.docView || this.flushingSoon > -1) return; let n = this.pendingRecords();
    n.length && (this.queue = []); let r, s = !1;!this.suppressingSelectionUpdates && bd(e) && (r = e.domSelectionRange(), s = !this.currentSelection.eq(r) && !this.ignoreSelectionChange(r)); let i = -1,
      o = -1,
      l = !1,
      a = []; if (e.editable)
      for (let d = 0; d < n.length; d++) { let f = this.registerMutation(n[d], a);
        f && (i = i < 0 ? f.from : Math.min(f.from, i), o = o < 0 ? f.to : Math.max(f.to, o), f.typeOver && (l = !0)) }
    if (a.some(d => d.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || st && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && n.some(d => d.type == "childList" && d.removedNodes.length))) { for (let d of a)
        if (d.nodeName == "BR" && d.parentNode) { let f = d.nextSibling; for (; f && J(f);) { if (f.contentEditable == "false") { d.parentNode.removeChild(d); break } f = f.firstChild } } } else if (vt && a.length) { let d = a.filter(f => f.nodeName == "BR"); if (d.length == 2) { let [f, h] = d;
        f.parentNode && f.parentNode.parentNode == h.parentNode ? h.remove() : f.remove() } else { let { focusNode: f } = this.currentSelection; for (let h of d) { let p = h.parentNode;
          p && p.nodeName == "LI" && (!f || k0(e, f) != p) && h.remove() } } } let c = null;
    i < 0 && s && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && No(r) && (c = Ka(e)) && c.eq(G.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, dn(e), this.currentSelection.set(r), e.scrollToSelection()) : (i > -1 || s) && (i > -1 && (e.docView.markDirty(i, o), y0(e)), e.input.badSafariComposition && (e.input.badSafariComposition = !1, S0(e, a)), this.handleDOMChange(i, o, l, a), e.docView && e.docView.dirty ? e.updateState(e.state) : r && !this.currentSelection.eq(r) && dn(e), r && this.currentSelection.set(r)) } registerMutation(e, n) { if (n.indexOf(e.target) > -1) return null; let r = this.view.docView.nearestDesc(e.target); if (e.type == "attributes" && (r == this.view.docView || e.attributeName == "contenteditable" || e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !r || r.ignoreMutation(e)) return null; if (e.type == "childList") { for (let d = 0; d < e.addedNodes.length; d++) { let f = e.addedNodes[d];
        n.push(f), Ue(f) && (this.lastChangedTextNode = f) } if (r.contentDOM && r.contentDOM != r.dom && !r.contentDOM.contains(e.target)) return { from: r.posBefore, to: r.posAfter }; let s = e.previousSibling,
        i = e.nextSibling; if (bt && Mn <= 11 && e.addedNodes.length)
        for (let d = 0; d < e.addedNodes.length; d++) { let { previousSibling: f, nextSibling: h } = e.addedNodes[d];
          (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) && (s = f), (!h || Array.prototype.indexOf.call(e.addedNodes, h) < 0) && (i = h) }
      let o = s && s.parentNode == e.target ? nt(s) + 1 : 0,
        l = r.localPosFromDOM(e.target, o, -1),
        a = i && i.parentNode == e.target ? nt(i) : e.target.childNodes.length,
        c = r.localPosFromDOM(e.target, a, 1); return { from: l, to: c } } else return e.type == "attributes" ? { from: r.posAtStart - r.border, to: r.posAtEnd + r.border } : (this.lastChangedTextNode = e.target, { from: r.posAtStart, to: r.posAtEnd, typeOver: e.target.nodeValue == e.oldValue }) } }
let Md = new WeakMap,
  Td = !1;

function y0(t) { if (!Md.has(t) && (Md.set(t, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(t.dom).whiteSpace) !== -1)) { if (t.requiresGeckoHackNode = vt, Td) return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), Td = !0 } }

function Ad(t, e) { let n = e.startContainer,
    r = e.startOffset,
    s = e.endContainer,
    i = e.endOffset,
    o = t.domAtPos(t.state.selection.anchor); return cr(o.node, o.offset, s, i) && ([n, r, s, i] = [s, i, n, r]), { anchorNode: n, anchorOffset: r, focusNode: s, focusOffset: i } }

function x0(t, e) { if (e.getComposedRanges) { let s = e.getComposedRanges(t.root)[0]; if (s) return Ad(t, s) } let n;

  function r(s) { s.preventDefault(), s.stopImmediatePropagation(), n = s.getTargetRanges()[0] } return t.dom.addEventListener("beforeinput", r, !0), document.execCommand("indent"), t.dom.removeEventListener("beforeinput", r, !0), n ? Ad(t, n) : null }

function k0(t, e) { for (let n = e.parentNode; n && n != t.dom; n = n.parentNode) { let r = t.docView.nearestDesc(n, !0); if (r && r.node.isBlock) return n } return null }

function S0(t, e) { var n; let { focusNode: r, focusOffset: s } = t.domSelectionRange(); for (let i of e)
    if (((n = i.parentNode) === null || n === void 0 ? void 0 : n.nodeName) == "TR") { let o = i.nextSibling; for (; o && o.nodeName != "TD" && o.nodeName != "TH";) o = o.nextSibling; if (o) { let l = o; for (;;) { let a = l.firstChild; if (!a || !J(a) || a.contentEditable == "false" || /^(BR|IMG)$/.test(a.nodeName)) break;
          l = a } l.insertBefore(i, l.firstChild), r == i && t.domSelection().collapse(i, s) } else i.parentNode.removeChild(i) } }

function C0(t, e, n, r) { let { node: s, fromOffset: i, toOffset: o, from: l, to: a } = t.docView.parseRange(e, n), c = t.domSelectionRange(), d, f = c.anchorNode; if (f && dr(t.dom, f) && (d = [{ node: f, offset: c.anchorOffset }], No(c) || d.push({ node: c.focusNode, offset: c.focusOffset })), st && t.input.lastKeyCode === 8)
    for (let x = o; x > i; x--) { let C = s.childNodes[x - 1],
        T = C.pmViewDesc; if (C.nodeName == "BR" && !T) { o = x; break } if (!T || T.size) break }
  let h = t.state.doc,
    p = t.someProp("domParser") || vn.fromSchema(t.state.schema),
    m = h.resolve(l),
    b = null,
    g = p.parse(s, { topNode: m.parent, topMatch: m.parent.contentMatchAt(m.index()), topOpen: !0, from: i, to: o, preserveWhitespace: m.parent.type.whitespace == "pre" ? "full" : !0, findPositions: d, ruleFromNode: w0(r), context: m }); if (d && d[0].pos != null) { let x = d[0].pos,
      C = d[1] && d[1].pos;
    C == null && (C = x), b = { anchor: x + l, head: C + l } } return { doc: g, sel: b, from: l, to: a } }
const w0 = t => e => { let n = e.pmViewDesc; if (n) return n.parseRule(t); if (e.nodeName == "BR" && e.parentNode) { if (dt && /^(ul|ol)$/i.test(e.parentNode.nodeName)) { let r = document.createElement("div"); return r.appendChild(document.createElement("li")), { skip: r } } else if (e.parentNode.lastChild == e || dt && /^(tr|table)$/i.test(e.parentNode.nodeName)) return { ignore: !0 } } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder")) return { ignore: !0 }; return null },
  v0 = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;

function M0(t, e, n, r, s) { let i = t.input.compositionPendingChanges || (t.composing ? t.input.compositionID : 0); if (t.input.compositionPendingChanges = 0, e < 0) { let I = t.input.lastSelectionTime > Date.now() - 50 ? t.input.lastSelectionOrigin : null,
      E = Ka(t, I); if (E && !t.state.selection.eq(E)) { if (st && ln && t.input.lastKeyCode === 13 && Date.now() - 100 < t.input.lastKeyCodeTime && t.someProp("handleKeyDown", _ => _(t, Vn(13, "Enter")))) return; let H = t.state.tr.setSelection(E);
      I == "pointer" ? H.setMeta("pointer", !0) : I == "key" && H.scrollIntoView(), i && H.setMeta("composition", i), t.dispatch(H) } return } let o = t.state.doc.resolve(e),
    l = o.sharedDepth(n);
  e = o.before(l + 1), n = t.state.doc.resolve(n).after(l + 1); let a = t.state.selection,
    c = C0(t, e, n, s),
    d = t.state.doc,
    f = d.slice(c.from, c.to),
    h, p;
  t.input.lastKeyCode === 8 && Date.now() - 100 < t.input.lastKeyCodeTime ? (h = t.state.selection.to, p = "end") : (h = t.state.selection.from, p = "start"), t.input.lastKeyCode = null; let m = E0(f.content, c.doc.content, c.from, h, p); if (m && t.input.domChangeCount++, ($r && t.input.lastIOSEnter > Date.now() - 225 || ln) && s.some(I => J(I) && !v0.test(I.nodeName)) && (!m || m.endA >= m.endB) && t.someProp("handleKeyDown", I => I(t, Vn(13, "Enter")))) { t.input.lastIOSEnter = 0; return } if (!m)
    if (r && a instanceof z && !a.empty && a.$head.sameParent(a.$anchor) && !t.composing && !(c.sel && c.sel.anchor != c.sel.head)) m = { start: a.from, endA: a.to, endB: a.to };
    else { if (c.sel) { let I = Nd(t, t.state.doc, c.sel); if (I && !I.eq(t.state.selection)) { let E = t.state.tr.setSelection(I);
          i && E.setMeta("composition", i), t.dispatch(E) } } return } t.state.selection.from < t.state.selection.to && m.start == m.endB && t.state.selection instanceof z && (m.start > t.state.selection.from && m.start <= t.state.selection.from + 2 && t.state.selection.from >= c.from ? m.start = t.state.selection.from : m.endA < t.state.selection.to && m.endA >= t.state.selection.to - 2 && t.state.selection.to <= c.to && (m.endB += t.state.selection.to - m.endA, m.endA = t.state.selection.to)), bt && Mn <= 11 && m.endB == m.start + 1 && m.endA == m.start && m.start > c.from && c.doc.textBetween(m.start - c.from - 1, m.start - c.from + 1) == "  " && (m.start--, m.endA--, m.endB--); let b = c.doc.resolveNoCache(m.start - c.from),
    g = c.doc.resolveNoCache(m.endB - c.from),
    x = d.resolve(m.start),
    C = b.sameParent(g) && b.parent.inlineContent && x.end() >= m.endA; if (($r && t.input.lastIOSEnter > Date.now() - 225 && (!C || s.some(I => I.nodeName == "DIV" || I.nodeName == "P")) || !C && N0(c.doc, b.pos, g.pos)) && t.someProp("handleKeyDown", I => I(t, Vn(13, "Enter")))) { t.input.lastIOSEnter = 0; return } if (t.state.selection.anchor > m.start && (C ? m.endA > m.start && m.endB == m.start : A0(d, m.start, m.endA, b, g)) && t.someProp("handleKeyDown", I => I(t, Vn(8, "Backspace")))) { ln && st && t.domObserver.suppressSelectionUpdates(); return } st && m.endB == m.start && (t.input.lastChromeDelete = Date.now()), ln && !C && b.start() != g.start() && g.parentOffset == 0 && b.depth == g.depth && c.sel && c.sel.anchor == c.sel.head && c.sel.head == m.endA && (m.endB -= 2, g = c.doc.resolveNoCache(m.endB - c.from), setTimeout(() => { t.someProp("handleKeyDown", function(I) { return I(t, Vn(13, "Enter")) }) }, 20)); let T = m.start,
    M = m.endA,
    N = I => { let E = I || t.state.tr.replace(T, M, c.doc.slice(m.start - c.from, m.endB - c.from)); if (c.sel) { let H = Nd(t, E.doc, c.sel);
        H && !(st && t.composing && H.empty && (m.start != m.endB || t.input.lastChromeDelete < Date.now() - 100) && (H.head == T || H.head == E.mapping.map(M) - 1) || bt && H.empty && H.head == T) && E.setSelection(H) } return i && E.setMeta("composition", i), E.scrollIntoView() },
    j; if (C)
    if (b.pos == g.pos) { bt && Mn <= 11 && b.parentOffset == 0 && (t.domObserver.suppressSelectionUpdates(), setTimeout(() => dn(t), 20)); let I = N(t.state.tr.delete(T, M)),
        E = d.resolve(m.start).marksAcross(d.resolve(m.endA));
      E && I.ensureMarks(E), t.dispatch(I) } else if (m.endA == m.endB && (j = T0(b.parent.content.cut(b.parentOffset, g.parentOffset), x.parent.content.cut(x.parentOffset, m.endA - x.start())))) { let I = N(t.state.tr);
    j.type == "add" ? I.addMark(T, M, j.mark) : I.removeMark(T, M, j.mark), t.dispatch(I) } else if (b.parent.child(b.index()).isText && b.index() == g.index() - (g.textOffset ? 0 : 1)) { let I = b.parent.textBetween(b.parentOffset, g.parentOffset),
      E = () => N(t.state.tr.insertText(I, T, M));
    t.someProp("handleTextInput", H => H(t, T, M, I, E)) || t.dispatch(E()) } else t.dispatch(N());
  else t.dispatch(N()) }

function Nd(t, e, n) { return Math.max(n.anchor, n.head) > e.content.size ? null : qa(t, e.resolve(n.anchor), e.resolve(n.head)) }

function T0(t, e) { let n = t.firstChild.marks,
    r = e.firstChild.marks,
    s = n,
    i = r,
    o, l, a; for (let d = 0; d < r.length; d++) s = r[d].removeFromSet(s); for (let d = 0; d < n.length; d++) i = n[d].removeFromSet(i); if (s.length == 1 && i.length == 0) l = s[0], o = "add", a = d => d.mark(l.addToSet(d.marks));
  else if (s.length == 0 && i.length == 1) l = i[0], o = "remove", a = d => d.mark(l.removeFromSet(d.marks));
  else return null; let c = []; for (let d = 0; d < e.childCount; d++) c.push(a(e.child(d))); if (A.from(c).eq(t)) return { mark: l, type: o } }

function A0(t, e, n, r, s) { if (n - e <= s.pos - r.pos || ol(r, !0, !1) < s.pos) return !1; let i = t.resolve(e); if (!r.parent.inlineContent) { let l = i.nodeAfter; return l != null && n == e + l.nodeSize } if (i.parentOffset < i.parent.content.size || !i.parent.isTextblock) return !1; let o = t.resolve(ol(i, !0, !0)); return !o.parent.isTextblock || o.pos > n || ol(o, !0, !1) < n ? !1 : r.parent.content.cut(r.parentOffset).eq(o.parent.content) }

function N0(t, e, n) { let r = 0,
    s = 0; return t.nodesBetween(e, n, (i, o) => { i.isTextblock && o >= e && o < n ? r++ : (i.isText ? /\S/.test(i.text.slice(Math.max(0, e - o), Math.min(i.nodeSize, n - o))) : i.isLeaf) && s++ }), s == 0 && r == 1 }

function ol(t, e, n) { let r = t.depth,
    s = e ? t.end() : t.pos; for (; r > 0 && (e || t.indexAfter(r) == t.node(r).childCount);) r--, s++, e = !1; if (n) { let i = t.node(r).maybeChild(t.indexAfter(r)); for (; i && !i.isLeaf;) i = i.firstChild, s++ } return s }

function E0(t, e, n, r, s) { let i = t.findDiffStart(e, n),
    o = n + t.size,
    l = n + e.size; if (i == null) return null; let { a, b: c } = t.findDiffEnd(e, o, l); if (s == "end") { let d = Math.max(0, i - Math.min(a, c));
    r -= a + d - i } if (a < i && o < l) { let d = r <= i && r >= a ? i - r : 0;
    i -= d, c = i + (c - a), a = i } else if (c < i) { let d = r <= i && r >= c ? i - r : 0;
    i -= d, a = i + (a - c), c = i } return { start: i, endA: a, endB: c } } class op { constructor(e, n) { this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new _y, this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = n, this.state = n.state, this.directPlugins = n.plugins || [], this.directPlugins.forEach(Ld), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = Od(this), jd(this), this.nodeViews = Rd(this), this.docView = ud(this.state.doc, Ed(this), il(this), this.dom, this), this.domObserver = new b0(this, (r, s, i, o) => M0(this, r, s, i, o)), this.domObserver.start(), Uy(this), this.updatePluginViews() } get composing() { return this.input.composing } get props() { if (this._props.state != this.state) { let e = this._props;
      this._props = {}; for (let n in e) this._props[n] = e[n];
      this._props.state = this.state } return this._props } update(e) { e.handleDOMEvents != this._props.handleDOMEvents && Gl(this); let n = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Ld), this.directPlugins = e.plugins), this.updateStateInner(e.state, n) } setProps(e) { let n = {}; for (let r in this._props) n[r] = this._props[r];
    n.state = this.state; for (let r in e) n[r] = e[r];
    this.update(n) } updateState(e) { this.updateStateInner(e, this._props) } updateStateInner(e, n) { var r; let s = this.state,
      i = !1,
      o = !1;
    e.storedMarks && this.composing && (Qh(this), o = !0), this.state = e; let l = s.plugins != e.plugins || this._props.plugins != n.plugins; if (l || this._props.plugins != n.plugins || this._props.nodeViews != n.nodeViews) { let p = Rd(this);
      O0(p, this.nodeViews) && (this.nodeViews = p, i = !0) }(l || n.handleDOMEvents != this._props.handleDOMEvents) && Gl(this), this.editable = Od(this), jd(this); let a = il(this),
      c = Ed(this),
      d = s.plugins != e.plugins && !s.doc.eq(e.doc) ? "reset" : e.scrollToSelection > s.scrollToSelection ? "to selection" : "preserve",
      f = i || !this.docView.matchesNode(e.doc, c, a);
    (f || !e.selection.eq(s.selection)) && (o = !0); let h = d == "preserve" && o && this.dom.style.overflowAnchor == null && iy(this); if (o) { this.domObserver.stop(); let p = f && (bt || st) && !this.composing && !s.selection.empty && !e.selection.empty && j0(s.selection, e.selection); if (f) { let b = st ? this.trackWrites = this.domSelectionRange().focusNode : null;
        this.composing && (this.input.compositionNode = o0(this)), (i || !this.docView.update(e.doc, c, a, this)) && (this.docView.updateOuterDeco(c), this.docView.destroy(), this.docView = ud(e.doc, c, a, this.dom, this)), b && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (p = !0) } let m = this.input.mouseDown;
      p || !(m && this.domObserver.currentSelection.eq(this.domSelectionRange()) && Ey(this) && m.delaySelUpdate()) ? dn(this, p) : (zh(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start() } this.updatePluginViews(s), !((r = this.dragging) === null || r === void 0) && r.node && !s.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, s), d == "reset" ? this.dom.scrollTop = 0 : d == "to selection" ? this.scrollToSelection() : h && oy(h) } scrollToSelection() { let e = this.domSelectionRange().focusNode; if (!(!e || !dr(this.dom, e))) { if (!this.someProp("handleScrollToSelection", n => n(this)))
        if (this.state.selection instanceof K) { let n = this.docView.domAfterPos(this.state.selection.from);
          J(n) && od(this, n.getBoundingClientRect(), e) } else od(this, this.coordsAtPos(this.state.selection.head, 1), e) } } destroyPluginViews() { let e; for (; e = this.pluginViews.pop();) e.destroy && e.destroy() } updatePluginViews(e) { if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) { this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews(); for (let n = 0; n < this.directPlugins.length; n++) { let r = this.directPlugins[n];
        r.spec.view && this.pluginViews.push(r.spec.view(this)) } for (let n = 0; n < this.state.plugins.length; n++) { let r = this.state.plugins[n];
        r.spec.view && this.pluginViews.push(r.spec.view(this)) } } else
      for (let n = 0; n < this.pluginViews.length; n++) { let r = this.pluginViews[n];
        r.update && r.update(this, e) } } updateDraggedNode(e, n) { let r = e.node,
      s = -1; if (r.from < this.state.doc.content.size && this.state.doc.nodeAt(r.from) == r.node) s = r.from;
    else { let i = r.from + (this.state.doc.content.size - n.doc.content.size);
      (i > 0 && i < this.state.doc.content.size && this.state.doc.nodeAt(i)) == r.node && (s = i) } this.dragging = new tp(e.slice, e.move, s < 0 ? void 0 : K.create(this.state.doc, s)) } someProp(e, n) { let r = this._props && this._props[e],
      s; if (r != null && (s = n ? n(r) : r)) return s; for (let o = 0; o < this.directPlugins.length; o++) { let l = this.directPlugins[o].props[e]; if (l != null && (s = n ? n(l) : l)) return s } let i = this.state.plugins; if (i)
      for (let o = 0; o < i.length; o++) { let l = i[o].props[e]; if (l != null && (s = n ? n(l) : l)) return s } } hasFocus() { if (bt) { let e = this.root.activeElement; if (e == this.dom) return !0; if (!e || !this.dom.contains(e)) return !1; for (; e && this.dom != e && this.dom.contains(e);) { if (e.contentEditable == "false") return !1;
        e = e.parentElement } return !0 } return this.root.activeElement == this.dom } focus() { this.domObserver.stop(), this.editable && ly(this.dom), dn(this), this.domObserver.start() } get root() { let e = this._root; if (e == null) { for (let n = this.dom.parentNode; n; n = n.parentNode)
        if (n.nodeType == 9 || n.nodeType == 11 && n.host) return n.getSelection || (Object.getPrototypeOf(n).getSelection = () => n.ownerDocument.getSelection()), this._root = n } return e || document } updateRoot() { this._root = null } posAtCoords(e) { return fy(this, e) } coordsAtPos(e, n = 1) { return Oh(this, e, n) } domAtPos(e, n = 0) { return this.docView.domFromPos(e, n) } nodeDOM(e) { let n = this.docView.descAt(e); return n ? n.nodeDOM : null } posAtDOM(e, n, r = -1) { let s = this.docView.posFromDOM(e, n, r); if (s == null) throw new RangeError("DOM position not inside the editor"); return s } endOfTextblock(e, n) { return by(this, n || this.state, e) } pasteHTML(e, n) { return Ts(this, "", e, !1, n || new ClipboardEvent("paste")) } pasteText(e, n) { return Ts(this, e, null, !0, n || new ClipboardEvent("paste")) } serializeForClipboard(e) { return Ja(this, e) } destroy() { this.docView && (Ky(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], il(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Gb()) } get isDestroyed() { return this.docView == null } dispatchEvent(e) { return Jy(this, e) } domSelectionRange() { let e = this.dom.isConnected !== !1 && this.domSelection(); return e ? dt && this.root.nodeType === 11 && ey(this.dom.ownerDocument) == this.dom && x0(this, e) || e : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 } } domSelection() { return this.root.getSelection() } } op.prototype.dispatch = function(t) { let e = this._props.dispatchTransaction;
  e ? e.call(this, t) : this.updateState(this.state.apply(t)) };

function Ed(t) { let e = Object.create(null); return e.class = "ProseMirror", e.contenteditable = String(t.editable), t.someProp("attributes", n => { if (typeof n == "function" && (n = n(t.state)), n)
      for (let r in n) r == "class" ? e.class += " " + n[r] : r == "style" ? e.style = (e.style ? e.style + ";" : "") + n[r] : !e[r] && r != "contenteditable" && r != "nodeName" && (e[r] = String(n[r])) }), e.translate || (e.translate = "no"), [De.node(0, t.state.doc.content.size, e)] }

function jd(t) { if (t.markCursor) { let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), t.cursorWrapper = { dom: e, deco: De.widget(t.state.selection.from, e, { raw: !0, marks: t.markCursor }) } } else t.cursorWrapper = null }

function Od(t) { return !t.someProp("editable", e => e(t.state) === !1) }

function j0(t, e) { let n = Math.min(t.$anchor.sharedDepth(t.head), e.$anchor.sharedDepth(e.head)); return t.$anchor.start(n) != e.$anchor.start(n) }

function Rd(t) { let e = Object.create(null);

  function n(r) { for (let s in r) Object.prototype.hasOwnProperty.call(e, s) || (e[s] = r[s]) } return t.someProp("nodeViews", n), t.someProp("markViews", n), e }

function O0(t, e) { let n = 0,
    r = 0; for (let s in t) { if (t[s] != e[s]) return !0;
    n++ } for (let s in e) r++; return n != r }

function Ld(t) { if (t.spec.state || t.spec.filterTransaction || t.spec.appendTransaction) throw new RangeError("Plugins passed directly to the view must not have a state component") }
var On = { 8: "Backspace", 9: "Tab", 10: "Enter", 12: "NumLock", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 44: "PrintScreen", 45: "Insert", 46: "Delete", 59: ";", 61: "=", 91: "Meta", 92: "Meta", 106: "*", 107: "+", 108: ",", 109: "-", 110: ".", 111: "/", 144: "NumLock", 145: "ScrollLock", 160: "Shift", 161: "Shift", 162: "Control", 163: "Control", 164: "Alt", 165: "Alt", 173: "-", 186: ";", 187: "=", 188: ",", 189: "-", 190: ".", 191: "/", 192: "`", 219: "[", 220: "\\", 221: "]", 222: "'" },
  Ii = { 48: ")", 49: "!", 50: "@", 51: "#", 52: "$", 53: "%", 54: "^", 55: "&", 56: "*", 57: "(", 59: ":", 61: "+", 173: "_", 186: ":", 187: "+", 188: "<", 189: "_", 190: ">", 191: "?", 192: "~", 219: "{", 220: "|", 221: "}", 222: '"' },
  R0 = typeof navigator < "u" && /Mac/.test(navigator.platform),
  L0 = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var rt = 0; rt < 10; rt++) On[48 + rt] = On[96 + rt] = String(rt);
for (var rt = 1; rt <= 24; rt++) On[rt + 111] = "F" + rt;
for (var rt = 65; rt <= 90; rt++) On[rt] = String.fromCharCode(rt + 32), Ii[rt] = String.fromCharCode(rt);
for (var ll in On) Ii.hasOwnProperty(ll) || (Ii[ll] = On[ll]);

function D0(t) { var e = R0 && t.metaKey && t.shiftKey && !t.ctrlKey && !t.altKey || L0 && t.shiftKey && t.key && t.key.length == 1 || t.key == "Unidentified",
    n = !e && t.key || (t.shiftKey ? Ii : On)[t.keyCode] || t.key || "Unidentified"; return n == "Esc" && (n = "Escape"), n == "Del" && (n = "Delete"), n == "Left" && (n = "ArrowLeft"), n == "Up" && (n = "ArrowUp"), n == "Right" && (n = "ArrowRight"), n == "Down" && (n = "ArrowDown"), n }
const I0 = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform),
  P0 = typeof navigator < "u" && /Win/.test(navigator.platform);

function $0(t) { let e = t.split(/-(?!$)/),
    n = e[e.length - 1];
  n == "Space" && (n = " "); let r, s, i, o; for (let l = 0; l < e.length - 1; l++) { let a = e[l]; if (/^(cmd|meta|m)$/i.test(a)) o = !0;
    else if (/^a(lt)?$/i.test(a)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(a)) s = !0;
    else if (/^s(hift)?$/i.test(a)) i = !0;
    else if (/^mod$/i.test(a)) I0 ? o = !0 : s = !0;
    else throw new Error("Unrecognized modifier name: " + a) } return r && (n = "Alt-" + n), s && (n = "Ctrl-" + n), o && (n = "Meta-" + n), i && (n = "Shift-" + n), n }

function B0(t) { let e = Object.create(null); for (let n in t) e[$0(n)] = t[n]; return e }

function al(t, e, n = !0) { return e.altKey && (t = "Alt-" + t), e.ctrlKey && (t = "Ctrl-" + t), e.metaKey && (t = "Meta-" + t), n && e.shiftKey && (t = "Shift-" + t), t }

function z0(t) { return new ae({ props: { handleKeyDown: ec(t) } }) }

function ec(t) { let e = B0(t); return function(n, r) { let s = D0(r),
      i, o = e[al(s, r)]; if (o && o(n.state, n.dispatch, n)) return !0; if (s.length == 1 && s != " ") { if (r.shiftKey) { let l = e[al(s, r, !1)]; if (l && l(n.state, n.dispatch, n)) return !0 } if ((r.altKey || r.metaKey || r.ctrlKey) && !(P0 && r.ctrlKey && r.altKey) && (i = On[r.keyCode]) && i != s) { let l = e[al(i, r)]; if (l && l(n.state, n.dispatch, n)) return !0 } } return !1 } }
var Pi = 200,
  Ze = function() {};
Ze.prototype.append = function(e) { return e.length ? (e = Ze.from(e), !this.length && e || e.length < Pi && this.leafAppend(e) || this.length < Pi && e.leafPrepend(this) || this.appendInner(e)) : this };
Ze.prototype.prepend = function(e) { return e.length ? Ze.from(e).append(this) : this };
Ze.prototype.appendInner = function(e) { return new F0(this, e) };
Ze.prototype.slice = function(e, n) { return e === void 0 && (e = 0), n === void 0 && (n = this.length), e >= n ? Ze.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, n)) };
Ze.prototype.get = function(e) { if (!(e < 0 || e >= this.length)) return this.getInner(e) };
Ze.prototype.forEach = function(e, n, r) { n === void 0 && (n = 0), r === void 0 && (r = this.length), n <= r ? this.forEachInner(e, n, r, 0) : this.forEachInvertedInner(e, n, r, 0) };
Ze.prototype.map = function(e, n, r) { n === void 0 && (n = 0), r === void 0 && (r = this.length); var s = []; return this.forEach(function(i, o) { return s.push(e(i, o)) }, n, r), s };
Ze.from = function(e) { return e instanceof Ze ? e : e && e.length ? new lp(e) : Ze.empty };
var lp = (function(t) {
  function e(r) { t.call(this), this.values = r } t && (e.__proto__ = t), e.prototype = Object.create(t && t.prototype), e.prototype.constructor = e; var n = { length: { configurable: !0 }, depth: { configurable: !0 } }; return e.prototype.flatten = function() { return this.values }, e.prototype.sliceInner = function(s, i) { return s == 0 && i == this.length ? this : new e(this.values.slice(s, i)) }, e.prototype.getInner = function(s) { return this.values[s] }, e.prototype.forEachInner = function(s, i, o, l) { for (var a = i; a < o; a++)
      if (s(this.values[a], l + a) === !1) return !1 }, e.prototype.forEachInvertedInner = function(s, i, o, l) { for (var a = i - 1; a >= o; a--)
      if (s(this.values[a], l + a) === !1) return !1 }, e.prototype.leafAppend = function(s) { if (this.length + s.length <= Pi) return new e(this.values.concat(s.flatten())) }, e.prototype.leafPrepend = function(s) { if (this.length + s.length <= Pi) return new e(s.flatten().concat(this.values)) }, n.length.get = function() { return this.values.length }, n.depth.get = function() { return 0 }, Object.defineProperties(e.prototype, n), e })(Ze);
Ze.empty = new lp([]);
var F0 = (function(t) {
  function e(n, r) { t.call(this), this.left = n, this.right = r, this.length = n.length + r.length, this.depth = Math.max(n.depth, r.depth) + 1 } return t && (e.__proto__ = t), e.prototype = Object.create(t && t.prototype), e.prototype.constructor = e, e.prototype.flatten = function() { return this.left.flatten().concat(this.right.flatten()) }, e.prototype.getInner = function(r) { return r < this.left.length ? this.left.get(r) : this.right.get(r - this.left.length) }, e.prototype.forEachInner = function(r, s, i, o) { var l = this.left.length; if (s < l && this.left.forEachInner(r, s, Math.min(i, l), o) === !1 || i > l && this.right.forEachInner(r, Math.max(s - l, 0), Math.min(this.length, i) - l, o + l) === !1) return !1 }, e.prototype.forEachInvertedInner = function(r, s, i, o) { var l = this.left.length; if (s > l && this.right.forEachInvertedInner(r, s - l, Math.max(i, l) - l, o + l) === !1 || i < l && this.left.forEachInvertedInner(r, Math.min(s, l), i, o) === !1) return !1 }, e.prototype.sliceInner = function(r, s) { if (r == 0 && s == this.length) return this; var i = this.left.length; return s <= i ? this.left.slice(r, s) : r >= i ? this.right.slice(r - i, s - i) : this.left.slice(r, i).append(this.right.slice(0, s - i)) }, e.prototype.leafAppend = function(r) { var s = this.right.leafAppend(r); if (s) return new e(this.left, s) }, e.prototype.leafPrepend = function(r) { var s = this.left.leafPrepend(r); if (s) return new e(s, this.right) }, e.prototype.appendInner = function(r) { return this.left.depth >= Math.max(this.right.depth, r.depth) + 1 ? new e(this.left, new e(this.right, r)) : new e(this, r) }, e })(Ze);
const H0 = 500;
class It { constructor(e, n) { this.items = e, this.eventCount = n } popEvent(e, n) { if (this.eventCount == 0) return null; let r = this.items.length; for (;; r--)
      if (this.items.get(r - 1).selection) {--r; break } let s, i;
    n && (s = this.remapping(r, this.items.length), i = s.maps.length); let o = e.tr,
      l, a, c = [],
      d = []; return this.items.forEach((f, h) => { if (!f.step) { s || (s = this.remapping(r, h + 1), i = s.maps.length), i--, d.push(f); return } if (s) { d.push(new Ht(f.map)); let p = f.step.map(s.slice(i)),
          m;
        p && o.maybeStep(p).doc && (m = o.mapping.maps[o.mapping.maps.length - 1], c.push(new Ht(m, void 0, void 0, c.length + d.length))), i--, m && s.appendMap(m, i) } else o.maybeStep(f.step); if (f.selection) return l = s ? f.selection.map(s.slice(i)) : f.selection, a = new It(this.items.slice(0, r).append(d.reverse().concat(c)), this.eventCount - 1), !1 }, this.items.length, 0), { remaining: a, transform: o, selection: l } } addTransform(e, n, r, s) { let i = [],
      o = this.eventCount,
      l = this.items,
      a = !s && l.length ? l.get(l.length - 1) : null; for (let d = 0; d < e.steps.length; d++) { let f = e.steps[d].invert(e.docs[d]),
        h = new Ht(e.mapping.maps[d], f, n),
        p;
      (p = a && a.merge(h)) && (h = p, d ? i.pop() : l = l.slice(0, l.length - 1)), i.push(h), n && (o++, n = void 0), s || (a = h) } let c = o - r.depth; return c > V0 && (l = W0(l, c), o -= c), new It(l.append(i), o) } remapping(e, n) { let r = new ws; return this.items.forEach((s, i) => { let o = s.mirrorOffset != null && i - s.mirrorOffset >= e ? r.maps.length - s.mirrorOffset : void 0;
      r.appendMap(s.map, o) }, e, n), r } addMaps(e) { return this.eventCount == 0 ? this : new It(this.items.append(e.map(n => new Ht(n))), this.eventCount) } rebased(e, n) { if (!this.eventCount) return this;
    n = Math.min(this.items.length, n); let r = [],
      s = this.items.length - n,
      i = e.mapping,
      o = e.steps.length,
      l = this.eventCount;
    this.items.forEach(h => { h.selection && l-- }, s); let a = n;
    this.items.forEach(h => { let p = i.getMirror(--a); if (p == null) return;
      o = Math.min(o, p); let m = i.maps[p]; if (h.step) { let b = e.steps[p].invert(e.docs[p]),
          g = h.selection && h.selection.map(i.slice(a + 1, p));
        g && l++, r.push(new Ht(m, b, g)) } else r.push(new Ht(m)) }, s); let c = []; for (let h = n; h < o; h++) c.push(new Ht(i.maps[h])); let d = this.items.slice(0, s).append(c).append(r),
      f = new It(d, l); return f.emptyItemCount() > H0 && (f = f.compress(this.items.length - r.length)), f } emptyItemCount() { let e = 0; return this.items.forEach(n => { n.step || e++ }), e } compress(e = this.items.length) { let n = this.remapping(0, e),
      r = n.maps.length,
      s = [],
      i = 0; return this.items.forEach((o, l) => { if (l >= e) s.push(o), o.selection && i++;
      else if (o.step) { let a = o.step.map(n.slice(r)),
          c = a && a.getMap(); if (r--, c && n.appendMap(c, r), a) { let d = o.selection && o.selection.map(n.slice(r));
          d && i++; let f = new Ht(c.invert(), a, d),
            h, p = s.length - 1;
          (h = s.length && s[p].merge(f)) ? s[p] = h: s.push(f) } } else o.map && r-- }, this.items.length, 0), new It(Ze.from(s.reverse()), i) } } It.empty = new It(Ze.empty, 0);

function W0(t, e) { let n; return t.forEach((r, s) => { if (r.selection && e-- == 0) return n = s, !1 }), t.slice(n) } class Ht { constructor(e, n, r, s) { this.map = e, this.step = n, this.selection = r, this.mirrorOffset = s } merge(e) { if (this.step && e.step && !e.selection) { let n = e.step.merge(this.step); if (n) return new Ht(n.getMap().invert(), n, this.selection) } } } class yn { constructor(e, n, r, s, i) { this.done = e, this.undone = n, this.prevRanges = r, this.prevTime = s, this.prevComposition = i } }
const V0 = 20;

function _0(t, e, n, r) { let s = n.getMeta(En),
    i; if (s) return s.historyState;
  n.getMeta(ap) && (t = new yn(t.done, t.undone, null, 0, -1)); let o = n.getMeta("appendedTransaction"); if (n.steps.length == 0) return t; if (o && o.getMeta(En)) return o.getMeta(En).redo ? new yn(t.done.addTransform(n, void 0, r, yi(e)), t.undone, Dd(n.mapping.maps), t.prevTime, t.prevComposition) : new yn(t.done, t.undone.addTransform(n, void 0, r, yi(e)), null, t.prevTime, t.prevComposition); if (n.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) { let l = n.getMeta("composition"),
      a = t.prevTime == 0 || !o && t.prevComposition != l && (t.prevTime < (n.time || 0) - r.newGroupDelay || !U0(n, t.prevRanges)),
      c = o ? cl(t.prevRanges, n.mapping) : Dd(n.mapping.maps); return new yn(t.done.addTransform(n, a ? e.selection.getBookmark() : void 0, r, yi(e)), It.empty, c, n.time, l ?? t.prevComposition) } else return (i = n.getMeta("rebased")) ? new yn(t.done.rebased(n, i), t.undone.rebased(n, i), cl(t.prevRanges, n.mapping), t.prevTime, t.prevComposition) : new yn(t.done.addMaps(n.mapping.maps), t.undone.addMaps(n.mapping.maps), cl(t.prevRanges, n.mapping), t.prevTime, t.prevComposition) }

function U0(t, e) { if (!e) return !1; if (!t.docChanged) return !0; let n = !1; return t.mapping.maps[0].forEach((r, s) => { for (let i = 0; i < e.length; i += 2) r <= e[i + 1] && s >= e[i] && (n = !0) }), n }

function Dd(t) { let e = []; for (let n = t.length - 1; n >= 0 && e.length == 0; n--) t[n].forEach((r, s, i, o) => e.push(i, o)); return e }

function cl(t, e) { if (!t) return null; let n = []; for (let r = 0; r < t.length; r += 2) { let s = e.map(t[r], 1),
      i = e.map(t[r + 1], -1);
    s <= i && n.push(s, i) } return n }

function K0(t, e, n) { let r = yi(e),
    s = En.get(e).spec.config,
    i = (n ? t.undone : t.done).popEvent(e, r); if (!i) return null; let o = i.selection.resolve(i.transform.doc),
    l = (n ? t.done : t.undone).addTransform(i.transform, e.selection.getBookmark(), s, r),
    a = new yn(n ? l : i.remaining, n ? i.remaining : l, null, 0, -1); return i.transform.setSelection(o).setMeta(En, { redo: n, historyState: a }) }
let dl = !1,
  Id = null;

function yi(t) { let e = t.plugins; if (Id != e) { dl = !1, Id = e; for (let n = 0; n < e.length; n++)
      if (e[n].spec.historyPreserveItems) { dl = !0; break } } return dl }

function q0(t) { return t.setMeta(ap, !0) }
const En = new ye("history"),
  ap = new ye("closeHistory");

function J0(t = {}) { return t = { depth: t.depth || 100, newGroupDelay: t.newGroupDelay || 500 }, new ae({ key: En, state: { init() { return new yn(It.empty, It.empty, null, 0, -1) }, apply(e, n, r) { return _0(n, r, e, t) } }, config: t, props: { handleDOMEvents: { beforeinput(e, n) { let r = n.inputType,
            s = r == "historyUndo" ? dp : r == "historyRedo" ? up : null; return !s || !e.editable ? !1 : (n.preventDefault(), s(e.state, e.dispatch)) } } } }) }

function cp(t, e) { return (n, r) => { let s = En.getState(n); if (!s || (t ? s.undone : s.done).eventCount == 0) return !1; if (r) { let i = K0(s, n, t);
      i && r(e ? i.scrollIntoView() : i) } return !0 } }
const dp = cp(!1, !0),
  up = cp(!0, !0);

function G0(t) { return t.getMeta(En) != null }

function Oo(t) { const { state: e, transaction: n } = t; let { selection: r } = n, { doc: s } = n, { storedMarks: i } = n; return { ...e, apply: e.apply.bind(e), applyTransaction: e.applyTransaction.bind(e), plugins: e.plugins, schema: e.schema, reconfigure: e.reconfigure.bind(e), toJSON: e.toJSON.bind(e), get storedMarks() { return i }, get selection() { return r }, get doc() { return s }, get tr() { return r = n.selection, s = n.doc, i = n.storedMarks, n } } }
var jr = class fp { constructor(e) { this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state } get hasCustomState() { return !!this.customState } get state() { return this.customState || this.editor.state } get commands() { const { rawCommands: e, editor: n, state: r } = this, { view: s } = n, { tr: i } = r, o = this.buildProps(i); return Object.fromEntries(Object.entries(e).map(([l, a]) => [l, (...d) => { const f = a(...d)(o); return !i.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(i), f }])) } get chain() { return () => this.createChain() } get can() { return () => this.createCan() } createChain(e, n = !0) { const { rawCommands: r, editor: s, state: i } = this, { view: o } = s, l = [], a = !!e, c = e || i.tr, d = () => (!a && n && !c.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(c), l.every(h => h === !0)), f = { ...Object.fromEntries(Object.entries(r).map(([h, p]) => [h, (...b) => { const g = this.buildProps(c, n),
          x = p(...b)(g); return l.push(x), f }])), run: d }; return f } static createFakeChain() { const e = new Proxy({}, { get: (n, r) => { if (r !== "then") return r === "run" ? () => !1 : () => e } }); return e } createCan(e) { const { rawCommands: n, state: r } = this, s = !1, i = e || r.tr, o = this.buildProps(i, s); return { ...Object.fromEntries(Object.entries(n).map(([l, a]) => [l, (...c) => a(...c)({ ...o, dispatch: void 0 })])), chain: () => this.createChain(i, s) } } static createFallbackCan() { const e = fp.createFakeChain(); return new Proxy({ chain: () => e }, { get: (n, r) => { if (r !== "then") return r === "chain" ? n.chain : () => !1 } }) } buildProps(e, n = !0) { const { rawCommands: r, editor: s, state: i } = this, { view: o } = s, l = { tr: e, editor: s, view: o, state: Oo({ state: i, transaction: e }), dispatch: n ? () => {} : void 0, chain: () => this.createChain(e, n), can: () => this.createCan(e), get commands() { return Object.fromEntries(Object.entries(r).map(([a, c]) => [a, (...d) => c(...d)(l)])) } }; return l } };
const Y0 = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => { if (!t.isDestroyed) { var n;
      e.dom.blur(), (n = window) === null || n === void 0 || (n = n.getSelection()) === null || n === void 0 || n.removeAllRanges() } }), !0),
  X0 = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }),
  Z0 = () => ({ state: t, tr: e, dispatch: n }) => { const { selection: r } = e, { ranges: s } = r; return n && s.forEach(({ $from: i, $to: o }) => { t.doc.nodesBetween(i.pos, o.pos, (l, a) => { if (l.type.isText) return; const { doc: c, mapping: d } = e, f = c.resolve(d.map(a)), h = c.resolve(d.map(a + l.nodeSize)), p = f.blockRange(h); if (!p) return; const m = Hr(p); if (l.type.isTextblock) { const { defaultType: b } = f.parent.contentMatchAt(f.index());
          e.setNodeMarkup(p.start, b) }(m || m === 0) && e.lift(p, m) }) }), !0 },
  Q0 = t => e => t(e),
  ex = () => ({ state: t, dispatch: e }) => kh(t, e),
  tx = (t, e) => ({ editor: n, tr: r }) => { const { state: s } = n, i = s.doc.slice(t.from, t.to);
    r.deleteRange(t.from, t.to); const o = r.mapping.map(e); return r.insert(o, i.content), r.setSelection(new z(r.doc.resolve(Math.max(o - 1, 0)))), !0 },
  nx = () => ({ tr: t, dispatch: e }) => { const { selection: n } = t, r = n.$anchor.node(); if (r.content.size > 0) return !1; const s = t.selection.$anchor; for (let i = s.depth; i > 0; i -= 1)
      if (s.node(i).type === r.type) { if (e) { const o = s.before(i),
            l = s.after(i);
          t.delete(o, l).scrollIntoView() } return !0 } return !1 };

function qe(t, e) { if (typeof t == "string") { if (!e.nodes[t]) throw Error(`There is no node type named '${t}'. Maybe you forgot to add the extension?`); return e.nodes[t] } return t }
const rx = t => ({ tr: e, state: n, dispatch: r }) => { const s = qe(t, n.schema),
      i = e.selection.$anchor; for (let o = i.depth; o > 0; o -= 1)
      if (i.node(o).type === s) { if (r) { const l = i.before(o),
            a = i.after(o);
          e.delete(l, a).scrollIntoView() } return !0 } return !1 },
  sx = t => ({ tr: e, dispatch: n }) => { const { from: r, to: s } = t; return n && e.delete(r, s), !0 },
  ix = t => t.content ? /^text(\*|\+)/.test(t.content) : !1,
  Pd = (t, e, n) => { if (!t.parent.isInline || n === "left" && t.pos > t.start() || n === "right" && t.pos < t.end()) return t.pos; const r = e.nodes[t.parent.type.name].spec; return ix(r) ? n === "left" ? t.start() - 1 : t.end() + 1 : t.pos },
  ox = (t, e, n) => ({ from: Pd(t, n, "left"), to: Pd(e, n, "right") }),
  lx = () => ({ state: t, dispatch: e }) => { if (t.selection.empty) return !1; if (e) { const n = t.tr,
        { ranges: r } = t.selection,
        s = n.steps.length;
      r.forEach(i => { const o = n.mapping.slice(s),
          l = n.doc.resolve(o.map(i.$from.pos)),
          a = n.doc.resolve(o.map(i.$to.pos)),
          { from: c, to: d } = ox(l, a, t.schema);
        n.deleteRange(c, d) }), n.selection.empty || n.setSelection(z.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), e(n) } return !0 },
  ax = () => ({ commands: t }) => t.keyboardShortcut("Enter"),
  cx = () => ({ state: t, dispatch: e }) => Db(t, e);

function tc(t) { return Object.prototype.toString.call(t) === "[object RegExp]" }

function $i(t, e, n = { strict: !0 }) { const r = Object.keys(e); return r.length ? r.every(s => n.strict ? e[s] === t[s] : tc(e[s]) ? e[s].test(t[s]) : e[s] === t[s]) : !0 }

function hp(t, e, n = {}) { return t.find(r => r.type === e && $i(Object.fromEntries(Object.keys(n).map(s => [s, r.attrs[s]])), n)) }

function $d(t, e, n = {}) { return !!hp(t, e, n) }

function nc(t, e, n) { if (!t || !e) return; let r = t.parent.childAfter(t.parentOffset); if ((!r.node || !r.node.marks.some(a => a.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some(a => a.type === e)) return; if (!n) { const a = r.node.marks.find(c => c.type === e);
    a && (n = a.attrs) } if (!hp([...r.node.marks], e, n)) return; let s = r.index,
    i = t.start() + r.offset,
    o = s + 1,
    l = i + r.node.nodeSize; for (; s > 0 && $d([...t.parent.child(s - 1).marks], e, n);) s -= 1, i -= t.parent.child(s).nodeSize; for (; o < t.parent.childCount && $d([...t.parent.child(o).marks], e, n);) l += t.parent.child(o).nodeSize, o += 1; return { from: i, to: l } }

function hn(t, e) { if (typeof t == "string") { if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`); return e.marks[t] } return t }
const dx = (t, e) => ({ tr: n, state: r, dispatch: s }) => { const i = hn(t, r.schema),
      { doc: o, selection: l } = n,
      { $from: a, from: c, to: d } = l; if (s) { const f = nc(a, i, e); if (f && f.from <= c && f.to >= d) { const h = z.create(o, f.from, f.to);
        n.setSelection(h) } } return !0 },
  ux = t => e => { const n = typeof t == "function" ? t(e) : t; for (let r = 0; r < n.length; r += 1)
      if (n[r](e)) return !0; return !1 };

function pp(t) { return t instanceof z }

function Jn(t = 0, e = 0, n = 0) { return Math.min(Math.max(t, e), n) }

function Xl(t, e = null) { if (!e) return null; const n = G.atStart(t),
    r = G.atEnd(t); if (e === "start" || e === !0) return n; if (e === "end") return r; const s = n.from,
    i = r.to; return e === "all" ? z.create(t, Jn(0, s, i), Jn(t.content.size, s, i)) : z.create(t, Jn(e, s, i), Jn(e, s, i)) }

function Zl() { return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent) }

function Ns() { return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document }

function fx() { return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1 }
const hx = (t = null, e = {}) => ({ editor: n, view: r, tr: s, dispatch: i }) => { e = { scrollIntoView: !0, ...e }; const o = () => {
      (Ns() || Zl()) && r.dom.focus(), fx() && !Ns() && !Zl() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => { n.isDestroyed || (r.focus(), e?.scrollIntoView && n.commands.scrollIntoView()) }) }; try { if (r.hasFocus() && t === null || t === !1) return !0 } catch { return !1 } if (i && t === null && !pp(n.state.selection)) return o(), !0; const l = Xl(s.doc, t) || n.state.selection,
      a = n.state.selection.eq(l); return i && (a || s.setSelection(l), a && s.storedMarks && s.setStoredMarks(s.storedMarks), o()), !0 },
  px = (t, e) => n => t.every((r, s) => e(r, { ...n, index: s })),
  mx = (t, e) => ({ tr: n, commands: r }) => r.insertContentAt({ from: n.selection.from, to: n.selection.to }, t, e),
  mp = t => { const e = t.childNodes; for (let n = e.length - 1; n >= 0; n -= 1) { const r = e[n];
      r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? t.removeChild(r) : r.nodeType === 1 && mp(r) } return t };

function Zs(t) { if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used"); const e = `<body>${t}</body>`,
    n = new window.DOMParser().parseFromString(e, "text/html").body; return mp(n) }

function gp(t) { return typeof t?.nodesBetween == "function" }

function Br(t, e, n) { if (gp(t)) return t; const r = typeof t == "object" && t !== null;
  n = { slice: !0, parseOptions: {}, ...n }; const s = typeof t == "string"; if (r) try { if (Array.isArray(t) && t.length > 0) return A.fromArray(t.map(o => e.nodeFromJSON(o))); const i = e.nodeFromJSON(t); return n.errorOnInvalidContent && i.check(), i } catch (i) { if (n.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: i }); return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", i), Br("", e, n) }
  if (s) { if (n.errorOnInvalidContent) { let o = !1,
        l = ""; const a = new qf({ topNode: e.spec.topNode, marks: e.spec.marks, nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: { content: "inline*", group: "block", parseDOM: [{ tag: "*", getAttrs: c => (o = !0, l = typeof c == "string" ? c : c.outerHTML, null) }] } }) }); if (n.slice ? vn.fromSchema(a).parseSlice(Zs(t), n.parseOptions) : vn.fromSchema(a).parse(Zs(t), n.parseOptions), n.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", { cause: new Error(`Invalid element found: ${l}`) }) } const i = vn.fromSchema(e); return n.slice ? i.parseSlice(Zs(t), n.parseOptions).content : i.parse(Zs(t), n.parseOptions) } return Br("", e, n) }

function bp(t) { return !("type" in t) }

function yp(t, e, n) { const r = t.steps.length - 1; if (r < e) return; const s = t.steps[r]; if (!(s instanceof Oe || s instanceof Xe)) return; const i = t.mapping.maps[r]; let o = 0;
  i.forEach((l, a, c, d) => { o === 0 && (o = d) }), t.setSelection(G.near(t.doc.resolve(o), n)) }
const gx = (t, e, n) => ({ tr: r, dispatch: s, editor: i }) => { if (s) { n = { parseOptions: i.options.parseOptions, updateSelection: !0, applyInputRules: !1, applyPasteRules: !1, ...n }; let l; const a = g => { i.emit("contentError", { editor: i, error: g, disableCollaboration: () => { "collaboration" in i.storage && typeof i.storage.collaboration == "object" && i.storage.collaboration && (i.storage.collaboration.isDisabled = !0) } }) },
      c = { preserveWhitespace: "full", ...n.parseOptions }; if (!n.errorOnInvalidContent && !i.options.enableContentCheck && i.options.emitContentError) try { Br(e, i.schema, { parseOptions: c, errorOnInvalidContent: !0 }) } catch (g) { a(g) }
    try { var o;
      l = Br(e, i.schema, { parseOptions: c, errorOnInvalidContent: (o = n.errorOnInvalidContent) !== null && o !== void 0 ? o : i.options.enableContentCheck }) } catch (g) { return a(g), !1 } let { from: d, to: f } = typeof t == "number" ? { from: t, to: t } : { from: t.from, to: t.to }, h = !0, p = !0; const m = bp(l) ? l.content : [l]; if (m.forEach(g => { g.check(), h = h ? g.isText && g.marks.length === 0 : !1, p = p ? g.isBlock : !1 }), d === f && p) { const { parent: g } = r.doc.resolve(d);
      g.isTextblock && !g.type.spec.code && !g.childCount && (d -= 1, f += 1) } let b; if (h) Array.isArray(e) ? b = e.map(g => g.text || "").join("") : gp(e) ? b = m.map(g => { var x; return (x = g.text) !== null && x !== void 0 ? x : "" }).join("") : typeof e == "object" && e && e.text ? b = e.text : b = e, r.insertText(b, d, f);
    else { b = A.from(m); const g = r.doc.resolve(d),
        x = g.node(),
        C = g.parentOffset === 0,
        T = x.isText || x.isTextblock,
        M = x.content.size > 0;
      C && T && M && p && (d = Math.max(0, d - 1)), r.replaceWith(d, f, m) } n.updateSelection && yp(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", { from: d, text: b }), n.applyPasteRules && r.setMeta("applyPasteRules", { from: d, text: b }) } return !0 };

function xp(t) { for (let e = 0; e < t.edgeCount; e += 1) { const { type: n } = t.edge(e); if (n.isTextblock && !n.hasRequiredAttrs()) return n } return null }
const bx = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => { const { pos: s, attrs: i, content: o, updateSelection: l = !0 } = t; let a;
    typeof s == "number" ? a = e.doc.resolve(s) : s ? a = s : a = e.selection.$from; const c = xp(a.parent.contentMatchAt(a.index())); if (!c) return !1; const d = Object.keys(c.spec.attrs || {}),
      f = i ? Object.fromEntries(Object.entries(i).filter(([p]) => d.includes(p))) : {}; let h; if (o) { const p = Br(o, r.schema);
      h = c.createAndFill(f, p) } else h = c.createAndFill(f); return h ? (n && (e.insert(a.pos, h), l && yp(e, e.steps.length - 1, -1)), !0) : !1 },
  yx = () => ({ state: t, dispatch: e }) => Ob(t, e),
  xx = () => ({ state: t, dispatch: e }) => Rb(t, e),
  kx = () => ({ state: t, dispatch: e }) => hh(t, e),
  Sx = () => ({ state: t, dispatch: e }) => bh(t, e),
  kp = (t, e) => { const n = t.resolve(e),
      r = n.nodeBefore,
      s = n.nodeAfter; return !r || !s ? !1 : !r.type.spec.isolating && !s.type.spec.isolating },
  Cx = () => ({ state: t, dispatch: e, tr: n }) => { try { const r = Mo(t.doc, t.selection.$from.pos, -1); return r == null || !kp(t.doc, r) ? !1 : (n.join(r, 2), e && e(n), !0) } catch { return !1 } },
  wx = () => ({ state: t, dispatch: e, tr: n }) => { try { const r = Mo(t.doc, t.selection.$from.pos, 1); return r == null || !kp(t.doc, r) ? !1 : (n.join(r, 2), e && e(n), !0) } catch { return !1 } },
  vx = () => ({ state: t, dispatch: e }) => Eb(t, e),
  Mx = () => ({ state: t, dispatch: e }) => jb(t, e);

function Sp() { return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1 }

function Tx(t) { const e = t.split(/-(?!$)/); let n = e[e.length - 1];
  n === "Space" && (n = " "); let r, s, i, o; for (let l = 0; l < e.length - 1; l += 1) { const a = e[l]; if (/^(cmd|meta|m)$/i.test(a)) o = !0;
    else if (/^a(lt)?$/i.test(a)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(a)) s = !0;
    else if (/^s(hift)?$/i.test(a)) i = !0;
    else if (/^mod$/i.test(a)) Ns() || Sp() ? o = !0 : s = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`) } return r && (n = `Alt-${n}`), s && (n = `Ctrl-${n}`), o && (n = `Meta-${n}`), i && (n = `Shift-${n}`), n }
const Ax = t => ({ editor: e, view: n, tr: r, dispatch: s }) => { const i = Tx(t).split(/-(?!$)/),
    o = i.find(c => !["Alt", "Ctrl", "Meta", "Shift"].includes(c)),
    l = new KeyboardEvent("keydown", { key: o === "Space" ? " " : o, altKey: i.includes("Alt"), ctrlKey: i.includes("Ctrl"), metaKey: i.includes("Meta"), shiftKey: i.includes("Shift"), bubbles: !0, cancelable: !0 }),
    a = e.captureTransaction(() => { n.someProp("handleKeyDown", c => c(n, l)) }); return a?.steps.forEach(c => { const d = c.map(r.mapping);
    d && s && r.maybeStep(d) }), !0 };

function un(t, e, n = {}) { const { from: r, to: s, empty: i } = t.selection, o = e ? qe(e, t.schema) : null, l = [];
  t.doc.nodesBetween(r, s, (d, f) => { if (d.isText) return; const h = Math.max(r, f),
      p = Math.min(s, f + d.nodeSize);
    l.push({ node: d, from: h, to: p }) }); const a = s - r,
    c = l.filter(d => o ? o.name === d.node.type.name : !0).filter(d => $i(d.node.attrs, n, { strict: !1 })); return i ? !!c.length : c.reduce((d, f) => d + f.to - f.from, 0) >= a }
const Nx = (t, e = {}) => ({ state: n, dispatch: r }) => un(n, qe(t, n.schema), e) ? Lb(n, r) : !1,
  Ex = () => ({ state: t, dispatch: e }) => Sh(t, e),
  jx = t => ({ state: e, dispatch: n }) => { const r = qe(t, e.schema); return Ub(r)(e, n) },
  Ox = () => ({ state: t, dispatch: e }) => xh(t, e);

function Ro(t, e) { return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null }

function Bd(t, e) { const n = typeof e == "string" ? [e] : e; return Object.keys(t).reduce((r, s) => (n.includes(s) || (r[s] = t[s]), r), {}) }
const Rx = (t, e) => ({ tr: n, state: r, dispatch: s }) => { let i = null,
      o = null; const l = Ro(typeof t == "string" ? t : t.name, r.schema); if (!l) return !1;
    l === "node" && (i = qe(t, r.schema)), l === "mark" && (o = hn(t, r.schema)); let a = !1; return n.selection.ranges.forEach(c => { r.doc.nodesBetween(c.$from.pos, c.$to.pos, (d, f) => { i && i === d.type && (a = !0, s && n.setNodeMarkup(f, void 0, Bd(d.attrs, e))), o && d.marks.length && d.marks.forEach(h => { o === h.type && (a = !0, s && n.addMark(f, f + d.nodeSize, o.create(Bd(h.attrs, e)))) }) }) }), a },
  Lx = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0),
  Dx = () => ({ tr: t, dispatch: e }) => { if (e) { const n = new wt(t.doc);
      t.setSelection(n) } return !0 },
  Ix = () => ({ state: t, dispatch: e }) => mh(t, e),
  Px = () => ({ state: t, dispatch: e }) => yh(t, e),
  $x = () => ({ state: t, dispatch: e }) => $b(t, e),
  Bx = () => ({ state: t, dispatch: e }) => Fb(t, e),
  zx = () => ({ state: t, dispatch: e }) => zb(t, e);

function Ql(t, e, n = {}, r = {}) { return Br(t, e, { slice: !1, parseOptions: n, errorOnInvalidContent: r.errorOnInvalidContent }) }
const Fx = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: s, tr: i, dispatch: o, commands: l }) => { const { doc: a } = i; if (r.preserveWhitespace !== "full") { const c = Ql(t, s.schema, r, { errorOnInvalidContent: e ?? s.options.enableContentCheck }); if (o) { const d = bp(c) ? c.content : [c];
      i.replaceWith(0, a.content.size, d).setMeta("preventUpdate", !n) } return !0 } return o && i.setMeta("preventUpdate", !n), l.insertContentAt({ from: 0, to: a.content.size }, t, { parseOptions: r, errorOnInvalidContent: e ?? s.options.enableContentCheck }) };

function Cp(t, e) { const n = hn(e, t.schema),
    { from: r, to: s, empty: i } = t.selection,
    o = [];
  i ? (t.storedMarks && o.push(...t.storedMarks), o.push(...t.selection.$head.marks())) : t.doc.nodesBetween(r, s, a => { o.push(...a.marks) }); const l = o.find(a => a.type.name === n.name); return l ? { ...l.attrs } : {} }

function wp(t, e) { const n = new Ba(t); return e.forEach(r => { r.steps.forEach(s => { n.step(s) }) }), n }

function Hx(t, e, n) { const r = []; return t.nodesBetween(e.from, e.to, (s, i) => { n(s) && r.push({ node: s, pos: i }) }), r }

function Es(t, e) { for (let n = t.depth; n > 0; n -= 1) { const r = t.node(n); if (e(r)) return { pos: n > 0 ? t.before(n) : 0, start: t.start(n), depth: n, node: r } } }

function Lo(t) { return e => Es(e.$from, t) }

function V(t, e, n) { return t.config[e] === void 0 && t.parent ? V(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({ ...n, parent: t.parent ? V(t.parent, e, n) : null }) : t.config[e] }

function rc(t) { return t.map(e => { const n = V(e, "addExtensions", { name: e.name, options: e.options, storage: e.storage }); return n ? [e, ...rc(n())] : e }).flat(10) }

function sc(t, e) { const n = hr.fromSchema(e).serializeFragment(t),
    r = document.implementation.createHTMLDocument().createElement("div"); return r.appendChild(n), r.innerHTML }

function ea(t) { return typeof t == "function" }

function fe(t, e = void 0, ...n) { return ea(t) ? e ? t.bind(e)(...n) : t(...n) : t }

function Wx(t = {}) { return Object.keys(t).length === 0 && t.constructor === Object }

function zr(t) { return { baseExtensions: t.filter(e => e.type === "extension"), nodeExtensions: t.filter(e => e.type === "node"), markExtensions: t.filter(e => e.type === "mark") } }

function vp(t) { const e = [],
    { nodeExtensions: n, markExtensions: r } = zr(t),
    s = [...n, ...r],
    i = { default: null, validate: void 0, rendered: !0, renderHTML: null, parseHTML: null, keepOnSplit: !0, isRequired: !1 },
    o = n.filter(c => c.name !== "text").map(c => c.name),
    l = r.map(c => c.name),
    a = [...o, ...l]; return t.forEach(c => { const d = V(c, "addGlobalAttributes", { name: c.name, options: c.options, storage: c.storage, extensions: s });
    d && d().forEach(f => { let h;
      Array.isArray(f.types) ? h = f.types : f.types === "*" ? h = a : f.types === "nodes" ? h = o : f.types === "marks" ? h = l : h = [], h.forEach(p => { Object.entries(f.attributes).forEach(([m, b]) => { e.push({ type: p, name: m, attribute: { ...i, ...b } }) }) }) }) }), s.forEach(c => { const d = V(c, "addAttributes", { name: c.name, options: c.options, storage: c.storage }); if (!d) return; const f = d();
    Object.entries(f).forEach(([h, p]) => { const m = { ...i, ...p };
      typeof m?.default == "function" && (m.default = m.default()), m?.isRequired && m?.default === void 0 && delete m.default, e.push({ type: c.name, name: h, attribute: m }) }) }), e }

function Vx(t) { const e = []; let n = "",
    r = !1,
    s = !1,
    i = 0; const o = t.length; for (let l = 0; l < o; l += 1) { const a = t[l]; if (a === "'" && !s) { r = !r, n += a; continue } if (a === '"' && !r) { s = !s, n += a; continue } if (!r && !s) { if (a === "(") { i += 1, n += a; continue } if (a === ")" && i > 0) { i -= 1, n += a; continue } if (a === ";" && i === 0) { e.push(n), n = ""; continue } } n += a } return n && e.push(n), e }

function zd(t) { const e = [],
    n = Vx(t || ""),
    r = n.length; for (let s = 0; s < r; s += 1) { const i = n[s],
      o = i.indexOf(":"); if (o === -1) continue; const l = i.slice(0, o).trim(),
      a = i.slice(o + 1).trim();
    l && a && e.push([l, a]) } return e }

function pe(...t) { return t.filter(e => !!e).reduce((e, n) => { const r = { ...e }; return Object.entries(n).forEach(([s, i]) => { if (s === "__proto__") { Object.defineProperty(r, s, { configurable: !0, enumerable: !0, value: i, writable: !0 }); return } if (!r[s]) { r[s] = i; return } if (s === "class") { const o = i ? String(i).split(" ") : [],
          l = r[s] ? r[s].split(" ") : [],
          a = o.filter(c => !l.includes(c));
        r[s] = [...l, ...a].join(" ") } else if (s === "style") { const o = new Map([...zd(r[s]), ...zd(i)]);
        r[s] = Array.from(o.entries()).map(([l, a]) => `${l}: ${a}`).join("; ") } else r[s] = i }), r }, {}) }

function js(t, e) { return e.filter(n => n.type === t.type.name).filter(n => n.attribute.rendered).map(n => n.attribute.renderHTML ? n.attribute.renderHTML(t.attrs) || {} : {
    [n.name]: t.attrs[n.name] }).reduce((n, r) => pe(n, r), {}) }

function _x(t) { return typeof t != "string" ? t : t.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(t) : t === "true" ? !0 : t === "false" ? !1 : t }

function Fd(t, e) { return "style" in t ? t : { ...t, getAttrs: n => { const r = t.getAttrs ? t.getAttrs(n) : t.attrs; if (r === !1) return !1; const s = e.reduce((i, o) => { const l = o.attribute.parseHTML ? o.attribute.parseHTML(n) : _x(n.getAttribute(o.name)); return l == null ? i : { ...i, [o.name]: l } }, {}); return { ...r, ...s } } } }

function Hd(t) { return Object.fromEntries(Object.entries(t).filter(([e, n]) => e === "attrs" && Wx(n) ? !1 : n != null)) }

function Wd(t) { var e, n; const r = {}; return !(!(t == null || (e = t.attribute) === null || e === void 0) && e.isRequired) && "default" in (t?.attribute || {}) && (r.default = t.attribute.default), (t == null || (n = t.attribute) === null || n === void 0 ? void 0 : n.validate) !== void 0 && (r.validate = t.attribute.validate), [t.name, r] }

function Ux(t, e) { var n; const r = vp(t),
    { nodeExtensions: s, markExtensions: i } = zr(t),
    o = (n = s.find(c => V(c, "topNode"))) === null || n === void 0 ? void 0 : n.name,
    l = Object.fromEntries(s.map(c => { const d = r.filter(g => g.type === c.name),
        f = { name: c.name, options: c.options, storage: c.storage, editor: e },
        h = Hd({ ...t.reduce((g, x) => { const C = V(x, "extendNodeSchema", f); return { ...g, ...C ? C(c) : {} } }, {}), content: fe(V(c, "content", f)), marks: fe(V(c, "marks", f)), group: fe(V(c, "group", f)), inline: fe(V(c, "inline", f)), atom: fe(V(c, "atom", f)), selectable: fe(V(c, "selectable", f)), draggable: fe(V(c, "draggable", f)), code: fe(V(c, "code", f)), whitespace: fe(V(c, "whitespace", f)), linebreakReplacement: fe(V(c, "linebreakReplacement", f)), defining: fe(V(c, "defining", f)), isolating: fe(V(c, "isolating", f)), attrs: Object.fromEntries(d.map(Wd)) }),
        p = fe(V(c, "parseHTML", f));
      p && (h.parseDOM = p.map(g => Fd(g, d))); const m = V(c, "renderHTML", f);
      m && (h.toDOM = g => m({ node: g, HTMLAttributes: js(g, d) })); const b = V(c, "renderText", f); return b && (h.toText = b), [c.name, h] })),
    a = Object.fromEntries(i.map(c => { const d = r.filter(b => b.type === c.name),
        f = { name: c.name, options: c.options, storage: c.storage, editor: e },
        h = Hd({ ...t.reduce((b, g) => { const x = V(g, "extendMarkSchema", f); return { ...b, ...x ? x(c) : {} } }, {}), inclusive: fe(V(c, "inclusive", f)), excludes: fe(V(c, "excludes", f)), group: fe(V(c, "group", f)), spanning: fe(V(c, "spanning", f)), code: fe(V(c, "code", f)), attrs: Object.fromEntries(d.map(Wd)) }),
        p = fe(V(c, "parseHTML", f));
      p && (h.parseDOM = p.map(b => Fd(b, d))); const m = V(c, "renderHTML", f); return m && (h.toDOM = b => m({ mark: b, HTMLAttributes: js(b, d) })), [c.name, h] })); return new qf({ topNode: o, nodes: l, marks: a }) }

function Kx(t) { const e = t.filter((n, r) => t.indexOf(n) !== r); return Array.from(new Set(e)) }

function ds(t) { return t.sort((n, r) => { const s = V(n, "priority") || 100,
      i = V(r, "priority") || 100; return s > i ? -1 : s < i ? 1 : 0 }) }

function Mp(t) { const e = ds(rc(t)),
    n = Kx(e.map(r => r.name)); return n.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${n.map(r=>`'${r}'`).join(", ")}]. This can lead to issues.`), e }

function Tp(t, e, n) { const { from: r, to: s } = e, { blockSeparator: i = `

`, textSerializers: o = {} } = n || {}; let l = ""; return t.nodesBetween(r, s, (a, c, d, f) => { a.isBlock && c > r && (l += i); const h = o?.[a.type.name]; if (h) return d && (l += h({ node: a, pos: c, parent: d, index: f, range: e })), !1; if (a.isText) { var p;
      l += a == null || (p = a.text) === null || p === void 0 ? void 0 : p.slice(Math.max(r, c) - c, s - c) } }), l }

function qx(t, e) { return Tp(t, { from: 0, to: t.content.size }, e) }

function Ap(t) { return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText])) }

function Jx(t, e) { const n = qe(e, t.schema),
    { from: r, to: s } = t.selection,
    i = [];
  t.doc.nodesBetween(r, s, l => { i.push(l) }); const o = i.reverse().find(l => l.type.name === n.name); return o ? { ...o.attrs } : {} }

function Np(t, e) { const n = Ro(typeof e == "string" ? e : e.name, t.schema); return n === "node" ? Jx(t, e) : n === "mark" ? Cp(t, e) : {} }

function Gx(t, e = JSON.stringify) { const n = {}; return t.filter(r => { const s = e(r); return Object.prototype.hasOwnProperty.call(n, s) ? !1 : n[s] = !0 }) }

function Yx(t) { const e = Gx(t); return e.length === 1 ? e : e.filter((n, r) => !e.filter((s, i) => i !== r).some(s => n.oldRange.from >= s.oldRange.from && n.oldRange.to <= s.oldRange.to && n.newRange.from >= s.newRange.from && n.newRange.to <= s.newRange.to)) }

function Do(t) { const { mapping: e, steps: n } = t, r = []; return e.maps.forEach((s, i) => { const o = []; if (s.ranges.length) s.forEach((l, a) => { o.push({ from: l, to: a }) });
    else { const { from: l, to: a } = n[i]; if (l === void 0 || a === void 0) return;
      o.push({ from: l, to: a }) } o.forEach(({ from: l, to: a }) => { const c = e.slice(i).map(l, -1),
        d = e.slice(i).map(a),
        f = e.invert().map(c, -1),
        h = e.invert().map(d);
      r.push({ oldRange: { from: f, to: h }, newRange: { from: c, to: d } }) }) }), Yx(r) }

function Io(t, e, n) { const r = []; return t === e ? n.resolve(t).marks().forEach(s => { const i = nc(n.resolve(t), s.type);
    i && r.push({ mark: s, ...i }) }) : n.nodesBetween(t, e, (s, i) => {!s || s?.nodeSize === void 0 || r.push(...s.marks.map(o => ({ from: i, to: i + s.nodeSize, mark: o }))) }), r }
const Xx = (t, e, n, r = 20) => { const s = t.doc.resolve(n); let i = r,
      o = null; for (; i > 0 && o === null;) { const l = s.node(i);
      l?.type.name === e ? o = l : i -= 1 } return [o, i] },
  Zx = t => { const e = t.depth - 1; if (e < 0) return null; const n = t.index(e); return n === 0 ? null : t.node(e).child(n - 1) };

function br(t, e) { return e.nodes[t] || e.marks[t] || null }

function xi(t, e, n) { return Object.fromEntries(Object.entries(n).filter(([r]) => { const s = t.find(i => i.type === e && i.name === r); return s ? s.attribute.keepOnSplit : !1 })) }
const Qx = (t, e = 500) => { let n = ""; const r = t.parentOffset; return t.parent.nodesBetween(Math.max(0, r - e), r, (s, i, o, l) => { var a, c; const d = ((a = (c = s.type.spec).toText) === null || a === void 0 ? void 0 : a.call(c, { node: s, pos: i, parent: o, index: l })) || s.textContent || "%leaf%";
    n += s.isAtom && !s.isText ? d : d.slice(0, Math.max(0, r - i)) }), n };

function ta(t, e, n = {}) { const { empty: r, ranges: s } = t.selection, i = e ? hn(e, t.schema) : null; if (r) return !!(t.storedMarks || t.selection.$from.marks()).filter(d => i ? i.name === d.type.name : !0).find(d => $i(d.attrs, n, { strict: !1 })); let o = 0; const l = []; if (s.forEach(({ $from: d, $to: f }) => { const h = d.pos,
        p = f.pos;
      t.doc.nodesBetween(h, p, (m, b) => { if (i && m.inlineContent && !m.type.allowsMarkType(i)) return !1; if (!m.isText && !m.marks.length) return; const g = Math.max(h, b),
          x = Math.min(p, b + m.nodeSize),
          C = x - g;
        o += C, l.push(...m.marks.map(T => ({ mark: T, from: g, to: x }))) }) }), o === 0) return !1; const a = l.filter(d => i ? i.name === d.mark.type.name : !0).filter(d => $i(d.mark.attrs, n, { strict: !1 })).reduce((d, f) => d + f.to - f.from, 0),
    c = l.filter(d => i ? d.mark.type !== i && d.mark.type.excludes(i) : !0).reduce((d, f) => d + f.to - f.from, 0); return (a > 0 ? a + c : a) >= o }

function ek(t, e, n = {}) { if (!e) return un(t, null, n) || ta(t, null, n); const r = Ro(e, t.schema); return r === "node" ? un(t, e, n) : r === "mark" ? ta(t, e, n) : !1 }
const tk = (t, e) => { const { $from: n, $to: r, $anchor: s } = t.selection; if (e) { const i = Lo(l => l.type.name === e)(t.selection); if (!i) return !1; const o = t.doc.resolve(i.pos + 1); return s.pos + 1 === o.end() } return !(r.parentOffset < r.parent.nodeSize - 2 || n.pos !== r.pos) },
  nk = t => { const { $from: e, $to: n } = t.selection; return !(e.parentOffset > 0 || e.pos !== n.pos) };

function Vd(t, e) { return Array.isArray(e) ? e.some(n => (typeof n == "string" ? n : n.name) === t.name) : e }

function ul(t, e) { const { nodeExtensions: n } = zr(e), r = n.find(i => i.name === t); if (!r) return !1; const s = fe(V(r, "group", { name: r.name, options: r.options, storage: r.storage })); return typeof s != "string" ? !1 : s.split(" ").includes("list") }

function Hs(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) { if (n) { if (t.type.name === "hardBreak") return !0; if (t.isText) { var r; return !/\S/.test((r = t.text) !== null && r !== void 0 ? r : "") } } if (t.isText) return !t.text; if (t.isAtom || t.isLeaf) return !1; if (t.content.childCount === 0) return !0; if (e) { let s = !0; return t.content.forEach(i => { s !== !1 && (Hs(i, { ignoreWhitespace: n, checkChildren: e }) || (s = !1)) }), s } return !1 }

function Ep(t) { return t instanceof K }
var jp = class Op { constructor(e) { this.position = e } static fromJSON(e) { return new Op(e.position) } toJSON() { return { position: this.position } } };

function rk(t, e) { const n = e.mapping.mapResult(t.position); return { position: new jp(n.pos), mapResult: n } }

function sk(t) { return new jp(t) }

function ik(t, e, n) { const { selection: r } = e; let s = null; if (pp(r) && (s = r.$cursor), s) { var i; const l = (i = t.storedMarks) !== null && i !== void 0 ? i : s.marks(); return s.parent.type.allowsMarkType(n) && (!!n.isInSet(l) || !l.some(a => a.type.excludes(n))) } const { ranges: o } = r; return o.some(({ $from: l, $to: a }) => { let c = l.depth === 0 ? t.doc.inlineContent && t.doc.type.allowsMarkType(n) : !1; return t.doc.nodesBetween(l.pos, a.pos, (d, f, h) => { if (c) return !1; if (d.isInline) { const p = !h || h.type.allowsMarkType(n),
          m = !!n.isInSet(d.marks) || !d.marks.some(b => b.type.excludes(n));
        c = p && m } return !c }), c }) }
const ok = (t, e = {}) => ({ tr: n, state: r, dispatch: s }) => { const { selection: i } = n, { empty: o, ranges: l } = i, a = hn(t, r.schema); if (s)
      if (o) { const c = Cp(r, a);
        n.addStoredMark(a.create({ ...c, ...e })) } else l.forEach(c => { const d = c.$from.pos,
          f = c.$to.pos;
        r.doc.nodesBetween(d, f, (h, p) => { const m = Math.max(p, d),
            b = Math.min(p + h.nodeSize, f);
          h.marks.find(g => g.type === a) ? h.marks.forEach(g => { a === g.type && n.addMark(m, b, a.create({ ...g.attrs, ...e })) }) : n.addMark(m, b, a.create(e)) }) }); return ik(r, n, a) },
  lk = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0),
  ak = (t, e = {}) => ({ state: n, dispatch: r, chain: s }) => { const i = qe(t, n.schema); let o; return n.selection.$anchor.sameParent(n.selection.$head) && (o = n.selection.$anchor.parent.attrs), i.isTextblock ? s().command(({ commands: l }) => rd(i, { ...o, ...e })(n) ? !0 : l.clearNodes()).command(({ state: l }) => rd(i, { ...o, ...e })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1) },
  ck = t => ({ tr: e, dispatch: n }) => { if (n) { const { doc: r } = e, s = Jn(t, 0, r.content.size), i = K.create(r, s);
      e.setSelection(i) } return !0 },
  dk = (t, e) => ({ tr: n, state: r, dispatch: s }) => { const { selection: i } = r; let o, l; return typeof e == "number" ? (o = e, l = e) : e && "from" in e && "to" in e ? (o = e.from, l = e.to) : (o = i.from, l = i.to), s && n.doc.nodesBetween(o, l, (a, c) => { a.isText || n.setNodeMarkup(c, void 0, { ...a.attrs, dir: t }) }), !0 },
  uk = t => ({ tr: e, dispatch: n }) => { if (n) { const { doc: r } = e, { from: s, to: i } = typeof t == "number" ? { from: t, to: t } : t, o = z.atStart(r).from, l = z.atEnd(r).to, a = Jn(s, o, l), c = Jn(i, o, l), d = z.create(r, a, c);
      e.setSelection(d) } return !0 },
  fk = t => ({ state: e, dispatch: n }) => { const r = qe(t, e.schema); return Jb(r)(e, n) };

function _d(t, e) { const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks(); if (n) { const r = n.filter(s => e?.includes(s.type.name));
    t.tr.ensureMarks(r) } }
const hk = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: r, editor: s }) => { const { selection: i, doc: o } = e, { $from: l, $to: a } = i, c = s.extensionManager.attributes, d = xi(c, l.node().type.name, l.node().attrs); if (i instanceof K && i.node.isBlock) return !l.parentOffset || !cn(o, l.pos) ? !1 : (r && (t && _d(n, s.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0); if (!l.parent.isBlock) return !1; const f = a.parentOffset === a.parent.content.size,
      h = l.depth === 0 ? void 0 : xp(l.node(-1).contentMatchAt(l.indexAfter(-1))); let p = f && h ? [{ type: h, attrs: d }] : void 0; const m = i instanceof z && !i.empty ? on.create({ doc: e.doc, selection: i }).tr.deleteSelection() : null,
      b = m ? m.doc : e.doc,
      g = m ? m.mapping.map(l.pos) : l.pos; let x = cn(b, g, 1, p); if (!p && !x && cn(b, g, 1, h ? [{ type: h }] : void 0) && (x = !0, p = h ? [{ type: h, attrs: d }] : void 0), r) { if (x) { const C = e.steps.length; if (i instanceof z && e.deleteSelection(), e.split(e.mapping.slice(C).map(l.pos), 1, p), h && !f && !l.parentOffset && l.parent.type !== h) { const T = e.mapping.slice(C).map(l.before()),
            M = e.doc.resolve(T);
          l.node(-1).canReplaceWith(M.index(), M.index() + 1, h) && e.setNodeMarkup(e.mapping.slice(C).map(l.before()), h) } } t && _d(n, s.extensionManager.splittableMarks), e.scrollIntoView() } return x },
  pk = (t, e = {}) => ({ tr: n, state: r, dispatch: s, editor: i }) => { const o = qe(t, r.schema),
      { $from: l, $to: a } = r.selection,
      c = r.selection.node; if (c && c.isBlock || l.depth < 2 || !l.sameParent(a)) return !1; const d = l.node(-1); if (d.type !== o) return !1; const f = i.extensionManager.attributes; if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) { if (l.depth === 2 || l.node(-3).type !== o || l.index(-2) !== l.node(-2).childCount - 1) return !1; if (s) { var h; let M = A.empty; const N = l.index(-1) ? 1 : l.index(-2) ? 2 : 3; for (let oe = l.depth - N; oe >= l.depth - 3; oe -= 1) M = A.from(l.node(oe).copy(M)); const j = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3,
          I = { ...xi(f, l.node().type.name, l.node().attrs), ...e },
          E = ((h = o.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(I)) || void 0;
        M = M.append(A.from(o.createAndFill(null, E) || void 0)); const H = l.before(l.depth - (N - 1));
        n.replace(H, l.after(-j), new $(M, 4 - N, 0)); let _ = -1;
        n.doc.nodesBetween(H, n.doc.content.size, (oe, ce) => { if (_ > -1) return !1;
          oe.isTextblock && oe.content.size === 0 && (_ = ce + 1) }), _ > -1 && n.setSelection(z.near(n.doc.resolve(_))), n.scrollIntoView() } return !0 } const p = a.pos === l.end() ? d.contentMatchAt(0).defaultType : null,
      m = { ...xi(f, d.type.name, d.attrs), ...e },
      b = { ...xi(f, l.node().type.name, l.node().attrs), ...e },
      g = l.parentOffset === 0 && l.index(-1) === 0,
      x = l.before(-1);
    n.delete(l.pos, a.pos); const C = g ? d.attrs : m,
      T = p ? [{ type: o, attrs: C }, { type: p, attrs: b }] : [{ type: o, attrs: C }]; if (!cn(n.doc, l.pos, 2)) return !1; if (s) { const { selection: M, storedMarks: N } = r, { splittableMarks: j } = i.extensionManager, I = N || M.$to.parentOffset && M.$from.marks(); if (n.split(l.pos, 2, T).scrollIntoView(), g && n.setNodeMarkup(x, void 0, m), !I || !s) return !0; const E = I.filter(H => j.includes(H.type.name));
      n.ensureMarks(E) } return !0 };

function Ud(t) { return !t || t === "1" ? null : t }

function Rp(t, e) { return Ud(t) === Ud(e) }
const fl = (t, e) => { const n = Lo(i => i.type === e)(t.selection); if (!n) return !0; const r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth); if (r === void 0) return !0; const s = t.doc.nodeAt(r); return !(n.node.type === s?.type && Dn(t.doc, n.pos)) || !Rp(n.node.attrs.type, s?.attrs.type) || t.join(n.pos), !0 },
  hl = (t, e) => { const n = Lo(i => i.type === e)(t.selection); if (!n) return !0; const r = t.doc.resolve(n.start).after(n.depth); if (r === void 0) return !0; const s = t.doc.nodeAt(r); return !(n.node.type === s?.type && Dn(t.doc, r)) || !Rp(n.node.attrs.type, s?.attrs.type) || t.join(r), !0 };

function mk(t) { const e = t.doc,
    n = e.firstChild; if (!n) return null; const r = e.resolve(1),
    s = e.resolve(n.nodeSize - 1); return z.between(r, s) }
const gk = (t, e, n, r = {}) => ({ editor: s, tr: i, state: o, dispatch: l, chain: a, commands: c, can: d }) => { const { extensions: f, splittableMarks: h } = s.extensionManager, p = qe(t, o.schema), m = qe(e, o.schema), { selection: b, storedMarks: g } = o, { $from: x, $to: C } = b, T = x.blockRange(C), M = g || b.$to.parentOffset && b.$from.marks(); if (!T) return !1; const N = Lo(xe => ul(xe.type.name, f))(b),
      j = b.from === 0 && b.to === o.doc.content.size,
      I = o.doc.content.content,
      E = I.length === 1 ? I[0] : null,
      H = j && E && ul(E.type.name, f) ? { node: E, pos: 0 } : null,
      _ = N ?? H,
      oe = !!N && T.depth >= 1 && T.depth - N.depth <= 1,
      ce = !!H; if ((oe || ce) && _) { if (_.node.type === p) return j && ce ? a().command(({ tr: xe, dispatch: ie }) => { const Se = mk(xe); return Se ? (xe.setSelection(Se), ie && ie(xe), !0) : !1 }).liftListItem(m).run() : c.liftListItem(m); if (ul(_.node.type.name, f) && p.validContent(_.node.content)) return a().command(() => (i.setNodeMarkup(_.pos, p), !0)).command(() => fl(i, p)).command(() => hl(i, p)).run() } return !n || !M || !l ? a().command(() => d().wrapInList(p, r) ? !0 : c.clearNodes()).wrapInList(p, r).command(() => fl(i, p)).command(() => hl(i, p)).run() : a().command(() => { const xe = d().wrapInList(p, r),
        ie = M.filter(Se => h.includes(Se.type.name)); return i.ensureMarks(ie), xe ? !0 : c.clearNodes() }).wrapInList(p, r).command(() => fl(i, p)).command(() => hl(i, p)).run() },
  bk = (t, e = {}, n = {}) => ({ state: r, commands: s }) => { const { extendEmptyMarkRange: i = !1 } = n, o = hn(t, r.schema); return ta(r, o, e) ? s.unsetMark(o, { extendEmptyMarkRange: i }) : s.setMark(o, e) },
  yk = (t, e, n = {}) => ({ state: r, commands: s }) => { const i = qe(t, r.schema),
      o = qe(e, r.schema),
      l = un(r, i, n); let a; return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? s.setNode(o, a) : s.setNode(i, { ...a, ...n }) },
  xk = (t, e = {}) => ({ state: n, commands: r }) => { const s = qe(t, n.schema); return un(n, s, e) ? r.lift(s) : r.wrapIn(s, e) },
  kk = () => ({ state: t, dispatch: e }) => { const n = t.plugins; for (let r = 0; r < n.length; r += 1) { const s = n[r]; let i; if (s.spec.isInputRules && (i = s.getState(t))) { if (e) { const o = t.tr,
            l = i.transform; for (let a = l.steps.length - 1; a >= 0; a -= 1) o.step(l.steps[a].invert(l.docs[a])); if (i.text) { const a = o.doc.resolve(i.from).marks();
            o.replaceWith(i.from, i.to, t.schema.text(i.text, a)) } else o.delete(i.from, i.to) } return !0 } } return !1 },
  Sk = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => { const { ignoreClearable: s = !1 } = t, { selection: i } = e, { empty: o, ranges: l } = i; if (o) return !0; const { nonClearableMarks: a } = r.extensionManager; if (n) { const c = Object.values(r.schema.marks).filter(d => s || !a.includes(d.name));
      l.forEach(d => { for (const f of c) e.removeMark(d.$from.pos, d.$to.pos, f) }) } return !0 },
  Ck = (t, e = {}) => ({ tr: n, state: r, dispatch: s }) => { const { extendEmptyMarkRange: i = !1 } = e, { selection: o } = n, l = hn(t, r.schema), { $from: a, empty: c, ranges: d } = o; if (!s) return !0; if (c && i) { var f; let { from: h, to: p } = o; const m = nc(a, l, (f = a.marks().find(b => b.type === l)) === null || f === void 0 ? void 0 : f.attrs);
      m && (h = m.from, p = m.to), n.removeMark(h, p, l) } else d.forEach(h => { n.removeMark(h.$from.pos, h.$to.pos, l) }); return n.removeStoredMark(l), !0 },
  wk = t => ({ tr: e, state: n, dispatch: r }) => { const { selection: s } = n; let i, o; return typeof t == "number" ? (i = t, o = t) : t && "from" in t && "to" in t ? (i = t.from, o = t.to) : (i = s.from, o = s.to), r && e.doc.nodesBetween(i, o, (l, a) => { if (l.isText) return; const c = { ...l.attrs };
      delete c.dir, e.setNodeMarkup(a, void 0, c) }), !0 },
  vk = (t, e = {}) => ({ tr: n, state: r, dispatch: s }) => { let i = null,
      o = null; const l = Ro(typeof t == "string" ? t : t.name, r.schema); if (!l) return !1;
    l === "node" && (i = qe(t, r.schema)), l === "mark" && (o = hn(t, r.schema)); let a = !1; return n.selection.ranges.forEach(c => { const d = c.$from.pos,
        f = c.$to.pos; let h, p, m, b;
      n.selection.empty ? r.doc.nodesBetween(d, f, (g, x) => { i && i === g.type && (a = !0, m = Math.max(x, d), b = Math.min(x + g.nodeSize, f), h = x, p = g) }) : r.doc.nodesBetween(d, f, (g, x) => { x < d && i && i === g.type && (a = !0, m = Math.max(x, d), b = Math.min(x + g.nodeSize, f), h = x, p = g), x >= d && x <= f && (i && i === g.type && (a = !0, s && n.setNodeMarkup(x, void 0, { ...g.attrs, ...e })), o && g.marks.length && g.marks.forEach(C => { if (o === C.type && (a = !0, s)) { const T = Math.max(x, d),
              M = Math.min(x + g.nodeSize, f);
            n.addMark(T, M, o.create({ ...C.attrs, ...e })) } })) }), p && (h !== void 0 && s && n.setNodeMarkup(h, void 0, { ...p.attrs, ...e }), o && p.marks.length && p.marks.forEach(g => { o === g.type && s && n.addMark(m, b, o.create({ ...g.attrs, ...e })) })) }), a },
  Cr = new ye("__tiptap_decorations__"),
  Mk = t => ({ tr: e, dispatch: n }) => (n && e.setMeta(Cr, { type: "force", name: t }), !0),
  Tk = (t, e = {}) => ({ state: n, dispatch: r }) => { const s = qe(t, n.schema); return Hb(s, e)(n, r) },
  Ak = (t, e = {}) => ({ state: n, dispatch: r }) => { const s = qe(t, n.schema); return Wb(s, e)(n, r) };
var Nk = Dg({ blur: () => Y0, clearContent: () => X0, clearNodes: () => Z0, command: () => Q0, createParagraphNear: () => ex, cut: () => tx, deleteCurrentNode: () => nx, deleteNode: () => rx, deleteRange: () => sx, deleteSelection: () => lx, enter: () => ax, exitCode: () => cx, extendMarkRange: () => dx, first: () => ux, focus: () => hx, forEach: () => px, insertContent: () => mx, insertContentAt: () => gx, insertDefaultBlock: () => bx, joinBackward: () => kx, joinDown: () => xx, joinForward: () => Sx, joinItemBackward: () => Cx, joinItemForward: () => wx, joinTextblockBackward: () => vx, joinTextblockForward: () => Mx, joinUp: () => yx, keyboardShortcut: () => Ax, lift: () => Nx, liftEmptyBlock: () => Ex, liftListItem: () => jx, newlineInCode: () => Ox, resetAttributes: () => Rx, scrollIntoView: () => Lx, selectAll: () => Dx, selectNodeBackward: () => Ix, selectNodeForward: () => Px, selectParentNode: () => $x, selectTextblockEnd: () => Bx, selectTextblockStart: () => zx, setContent: () => Fx, setMark: () => ok, setMeta: () => lk, setNode: () => ak, setNodeSelection: () => ck, setTextDirection: () => dk, setTextSelection: () => uk, sinkListItem: () => fk, splitBlock: () => hk, splitListItem: () => pk, toggleList: () => gk, toggleMark: () => bk, toggleNode: () => yk, toggleWrap: () => xk, undoInputRule: () => kk, unsetAllMarks: () => Sk, unsetMark: () => Ck, unsetTextDirection: () => wk, updateAttributes: () => vk, updateDecorations: () => Mk, wrapIn: () => Tk, wrapInList: () => Ak });
const Ur = new WeakMap;

function Ek(t, e) { var n;
  Ur.set(t, ((n = Ur.get(t)) !== null && n !== void 0 ? n : 0) + 1); try { return e() } finally { var r; const s = ((r = Ur.get(t)) !== null && r !== void 0 ? r : 1) - 1;
    s > 0 ? Ur.set(t, s) : Ur.delete(t) } }
var jk = class { constructor() { this.callbacks = {} } on(t, e) { return this.callbacks[t] || (this.callbacks[t] = []), this.callbacks[t].push(e), this } emit(t, ...e) { const n = this.callbacks[t]; return n && n.forEach(r => r.apply(this, e)), this } off(t, e) { const n = this.callbacks[t]; return n && (e ? this.callbacks[t] = n.filter(r => r !== e) : delete this.callbacks[t]), this } once(t, e) { const n = (...r) => { this.off(t, n), e.apply(this, r) }; return this.on(t, n) } removeAllListeners() { this.callbacks = {} } };

function Ok(t) { return t.kind === "widget" }

function Lp(t, e) { const n = [],
    r = new Set; for (const s of t) s.kind === "widget" && Ok(s) && r.add(s.key), n.push(s.toPMDecoration(e)); return { decorations: n, widgetKeys: r } }

function Rk(t, e, n) { const { decorations: r, widgetKeys: s } = Lp(e, n); return { set: re.create(t, r), widgetKeys: s } }

function Dp({ position: t, from: e, to: n, docSize: r }) { return t < e ? !1 : t < n ? !0 : t === n && n === r }

function Lk({ decorations: t, from: e, to: n, docSize: r, extensionName: s, warnedExtensions: i }) { return t.filter(o => Dp({ position: o.anchor, from: e, to: n, docSize: r }) ? !0 : (o.anchor === n || i.has(s) || (i.add(s), console.warn(`[tiptap warn]: Extension "${s}" returned a decoration outside the requested range [${e}, ${n}). It was ignored.`)), !1)) }

function Dk(t) { var e; const n = (e = t.spec) === null || e === void 0 ? void 0 : e.key; return typeof n == "string" ? n : void 0 }

function Ip(t) { return t.jsonID === "attr" }

function Ik(t) { let e = !1; if (t.getMap().forEach(() => { e = !0 }), e || Ip(t)) return !0; const n = t; return typeof n.from == "number" && typeof n.to == "number" }

function Pk(t, e) { let n = null,
    r = 0,
    s = 0; for (let i = 0; i < t.childCount && !(s > e.to); i += 1) { const o = s + t.child(i).nodeSize;
    o >= e.from && (n === null && (n = s), r = o), s = o } return n === null ? null : { from: n, to: r } }

function $k(t, e) { if (t.steps.some(i => !Ik(i))) return { type: "full" }; const n = Do(t).map(({ newRange: i }) => i);
  t.steps.forEach((i, o) => { if (!Ip(i)) return; const l = t.mapping.slice(o);
    n.push({ from: l.map(i.pos, -1), to: l.map(i.pos + 1) }) }); const r = []; for (const i of n) { const o = Pk(e, i);
    o && r.push(o) } r.sort((i, o) => i.from - o.from); const s = []; for (const i of r) { const o = s[s.length - 1];
    o && i.from <= o.to ? o.to = Math.max(o.to, i.to) : s.push({ ...i }) } return { type: "ranges", ranges: s } }

function Pp(t, e, n, r) { return t.map(e, n, { onRemove: s => { const i = s?.key;
      typeof i == "string" && r.delete(i) } }) }

function Bk(t, e, n) { var r, s; const i = (r = e.decorationSetsByExtension[t]) !== null && r !== void 0 ? r : re.empty,
    o = new Set((s = e.widgetKeysByExtension[t]) !== null && s !== void 0 ? s : []); return { set: Pp(i, n.mapping, n.doc, o), widgetKeys: o } }

function Kd(t, e) { const n = Object.values(e).flatMap(r => r.find()); return re.create(t, n) }

function qd(t) { const e = new Set; for (const n of Object.values(t))
    for (const r of n) e.add(r); return e }

function zk(t, e) { var n; switch ((n = e.update) !== null && n !== void 0 ? n : "document") {
    case "document":
      if (e.createInRange) throw new Error(`[tiptap error]: Extension "${t}" provides createInRange() but does not use the "changedRanges" decoration update strategy.`); return;
    case "changedRanges":
      if (!e.createInRange) throw new Error(`[tiptap error]: Extension "${t}" uses the "changedRanges" decoration update strategy but does not provide createInRange().`); return;
    case "manual":
      if (e.createInRange) throw new Error(`[tiptap error]: Extension "${t}" uses the "manual" decoration update strategy, which is not compatible with createInRange(). createInRange() requires the "changedRanges" strategy.`); if (e.shouldUpdate) throw new Error(`[tiptap error]: Extension "${t}" cannot combine the "manual" decoration update strategy with shouldUpdate().`); return;
    default:
      throw new Error(`[tiptap error]: Extension "${t}" uses an unknown decoration update strategy. Expected "document", "changedRanges", or "manual".`) } }

function Fk(t, e, n) { return n ? !0 : t.update === "manual" ? !1 : t.shouldUpdate ? t.shouldUpdate(e) : e.tr.docChanged }
const Hk = new Set;
var Wk = class { constructor(t) { this.warnedWidgetKeys = new Set, this.warnedOutOfRangeExtensions = new Set, this.handleBeforeTransaction = ({ nextState: e }) => { const n = Cr.getState(e);
      n && this.warnDuplicateWidgetKeys(n) }, this.editor = t.editor, this.entries = this.resolveEntries(t.entries), this.entries.forEach(({ name: e, spec: n }) => zk(e, n)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction) } destroy() { this.editor.off("beforeTransaction", this.handleBeforeTransaction) } liveWidgetKeys() { var t, e; return (t = (e = Cr.getState(this.editor.state)) === null || e === void 0 ? void 0 : e.widgetKeys) !== null && t !== void 0 ? t : Hk } get mountedView() { return this.editor.isDestroyed ? null : this.editor.view } resolveEntries(t) { const e = []; for (const { name: n, addDecorations: r } of t) { const s = r();
      s && e.push({ name: n, spec: s }) } return e } createPlugin() { const { editor: t, entries: e } = this; return new ae({ key: Cr, state: { init: (n, r) => { const s = {},
            i = {}; for (const { name: l, spec: a } of e) { const { set: c, widgetKeys: d } = this.buildFullSet(l, a, r);
            s[l] = c, i[l] = d } const o = { decorationSetsByExtension: s, widgetKeysByExtension: i, mergedDecorationSet: this.buildMergedSet(r.doc, s), widgetKeys: qd(i) }; return this.warnDuplicateWidgetKeys(o), o }, apply: (n, r, s, i) => { const o = n.getMeta(Cr),
            l = o?.type === "force" && !o.name,
            a = o?.type === "force" ? o.name : void 0,
            c = {},
            d = {},
            f = new Set; return Ek(t, () => { for (const { name: h, spec: p } of e) { const m = l || a === h; if (Fk(p, { editor: t, tr: n, oldState: s, newState: i }, m))
                if (p.update === "changedRanges" && n.docChanged && !m) { const b = this.applyChangedRangesRecompute(h, p, r, n, i);
                  c[h] = b.set, d[h] = b.widgetKeys, f.add(h) } else { const { set: b, widgetKeys: g } = this.buildFullSet(h, p, i);
                  c[h] = b, d[h] = g, f.add(h) } else { const b = Bk(h, r, n);
                c[h] = b.set, d[h] = b.widgetKeys } } }), f.size === 0 && !n.docChanged ? r : { decorationSetsByExtension: c, widgetKeysByExtension: d, mergedDecorationSet: this.mergeAfterApply({ entries: e, previous: r, tr: n, decorationSetsByExtension: c, recomputedNames: f }), widgetKeys: qd(d) } } }, props: { decorations(n) { var r, s; return (r = (s = Cr.getState(n)) === null || s === void 0 ? void 0 : s.mergedDecorationSet) !== null && r !== void 0 ? r : re.empty } } }) } applyChangedRangesRecompute(t, e, n, r, s) { const i = $k(r, s.doc); return i.type === "full" ? this.buildFullSet(t, e, s) : this.rebuildRanges(t, e, n, r, s, i.ranges) } rebuildRanges(t, e, n, r, s, i) { var o, l; const a = (o = n.decorationSetsByExtension[t]) !== null && o !== void 0 ? o : re.empty,
      c = new Set((l = n.widgetKeysByExtension[t]) !== null && l !== void 0 ? l : []); let d = Pp(a, r.mapping, r.doc, c); const f = s.doc.content.size; for (const { from: h, to: p } of i) { const m = d.find(h, p).filter(x => Dp({ position: x.from, from: h, to: p, docSize: f })); for (const x of m) { const C = Dk(x);
        C && c.delete(C) } d = d.remove(m); const { decorations: b, widgetKeys: g } = Lp(Lk({ decorations: this.runCreate(t, "createInRange", () => e.createInRange({ editor: this.editor, state: s, view: this.mountedView, from: h, to: p })), from: h, to: p, docSize: f, extensionName: t, warnedExtensions: this.warnedOutOfRangeExtensions }), t);
      d = d.add(s.doc, b); for (const x of g) c.add(x) } return { set: d, widgetKeys: c } } buildFullSet(t, e, n) { const r = this.runCreate(t, "create", () => e.create({ editor: this.editor, state: n, view: this.mountedView })); return Rk(n.doc, r, t) } runCreate(t, e, n) { try { return n() } catch (r) { return console.error(`[tiptap error]: Extension "${t}" threw in \`addDecorations().${e}()\`. Its decorations were dropped for this update.`, r), [] } } warnDuplicateWidgetKeys(t) {} buildMergedSet(t, e) { const n = Object.keys(e); return n.length === 1 ? e[n[0]] : Kd(t, e) } mergeAfterApply({ entries: t, previous: e, tr: n, decorationSetsByExtension: r, recomputedNames: s }) { return t.length === 1 ? r[t[0].name] : s.size === 0 ? e.mergedDecorationSet.map(n.mapping, n.doc) : Kd(n.doc, r) } };

function Vk(t, e) { const { selection: n } = t, { $from: r } = n; if (n instanceof K) { const i = r.index(); return r.parent.canReplaceWith(i, i + 1, e) } let s = r.depth; for (; s >= 0;) { const i = r.index(s); if (r.node(s).contentMatchAt(i).matchType(e)) return !0;
    s -= 1 } return !1 }

function _k(t, e, n) { const r = document.querySelector("style[data-tiptap-style]"); if (r !== null) return r; const s = document.createElement("style"); return e && s.setAttribute("nonce", e), s.setAttribute("data-tiptap-style", ""), s.innerHTML = t, document.getElementsByTagName("head")[0].appendChild(s), s }

function Wr(t, e) { const n = t.getAttribute("style"); if (!n) return null; const r = n.split(";").map(i => i.trim()).filter(Boolean),
    s = e.toLowerCase(); for (let i = r.length - 1; i >= 0; i -= 1) { const o = r[i],
      l = o.indexOf(":"); if (l !== -1 && o.slice(0, l).trim().toLowerCase() === s) return o.slice(l + 1).trim() } return null }

function Uk(t) { return typeof t == "number" }

function Kk(t) { return Object.prototype.toString.call(t).slice(8, -1) }

function Qs(t) { return Kk(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype }

function Pn(t) { return typeof t == "string" && t.trim().length > 0 && !/[;{}]/.test(t) }

function Jd(t, e, n) { const r = t.split(`
`),
    s = []; let i = "",
    o = 0; const l = e.baseIndentSize || 2; for (; o < r.length;) { const d = r[o],
      f = d.match(e.itemPattern); if (!f) { if (s.length > 0) break; if (d.trim() === "") { o += 1, i = `${i}${d}
`; continue } else return } const h = e.extractItemData(f),
      { indentLevel: p, mainContent: m } = h;
    i = `${i}${d}
`; const b = [m]; for (o += 1; o < r.length;) { var a; const T = r[o]; if (T.trim() === "") { var c; const M = r.slice(o + 1).findIndex(N => N.trim() !== ""); if (M === -1) break; if ((((c = r[o + 1 + M].match(/^(\s*)/)) === null || c === void 0 || (c = c[1]) === null || c === void 0 ? void 0 : c.length) || 0) > p) { b.push(T), i = `${i}${T}
`, o += 1; continue } else break } if ((((a = T.match(/^(\s*)/)) === null || a === void 0 || (a = a[1]) === null || a === void 0 ? void 0 : a.length) || 0) > p) b.push(T), i = `${i}${T}
`, o += 1;
      else break } let g; const x = b.slice(1); if (x.length > 0) { const T = x.map(M => M.slice(p + l)).join(`
`);
      T.trim() && (e.customNestedParser ? g = e.customNestedParser(T) : g = n.blockTokens(T)) } const C = e.createToken(h, g);
    s.push(C) } if (s.length !== 0) return { items: s, raw: i } }
const Gd = 4;

function Yd(t) { let e = 0; for (const n of t) e = n === "	" ? e + Gd - e % Gd : e + 1; return e }

function $p(t, e, n, r, s) { if (!t || !Array.isArray(t.content)) return ""; const i = typeof n == "function" ? n(r) : n,
    [o, ...l] = t.content; let a = `${i}${e.renderChildren([o])}`; return l && l.length > 0 && l.forEach((c, d) => { var f, h; const p = (f = (h = e.renderChild) === null || h === void 0 ? void 0 : h.call(e, c, d + 1)) !== null && f !== void 0 ? f : e.renderChildren([c]); if (p != null) { const m = g => { if (!s?.alignNestedToPrefix) return e.indent(g); const x = e.indent(""),
            C = Yd(i); return (Yd(x) >= C ? x : " ".repeat(C)) + g },
        b = p.split(`
`).map(g => m(g || "")).join(`
`);
      a += c.type === "paragraph" ? `

${b}` : `
${b}` } }), a }

function Bp(t, e) { const n = { ...t }; return Qs(t) && Qs(e) && Object.keys(e).forEach(r => { Qs(e[r]) && Qs(t[r]) ? n[r] = Bp(t[r], e[r]) : n[r] = e[r] }), n }

function qk(t, e, n = {}) { const { state: r } = e, { doc: s, tr: i } = r, o = t;
  s.descendants((l, a) => { const c = i.mapping.map(a),
      d = i.mapping.map(a) + l.nodeSize; let f = null; if (l.marks.forEach(p => { if (p !== o) return !1;
        f = p }), !f) return; let h = !1; if (Object.keys(n).forEach(p => { n[p] !== f.attrs[p] && (h = !0) }), h) { const p = t.type.create({ ...t.attrs, ...n });
      i.removeMark(c, d, t.type), i.addMark(c, d, p) } }), i.docChanged && e.view.dispatch(i) }
var Ws = class { constructor(t) { var e;
    this.find = t.find, this.handler = t.handler, this.undoable = (e = t.undoable) !== null && e !== void 0 ? e : !0 } };
const Jk = (t, e) => { if (tc(e)) return e.exec(t); const n = e(t); if (!n) return null; const r = [n.text]; return r.index = n.index, r.input = t, r.data = n.data, n.replaceWith && (n.text.includes(n.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), r.push(n.replaceWith)), r };

function Gk(t) { const { editor: e, from: n, to: r, text: s, insertText: i } = t; if (!i) return { inputTransaction: null, tr: e.view.state.tr }; const o = e.view.state.tr.insertText(s, n, r); return { inputTransaction: o, tr: on.create({ doc: o.doc, selection: o.selection, storedMarks: o.storedMarks }).tr } }

function Yk(t) { const { editor: e, from: n, to: r, text: s, rule: i, match: o, plugin: l, insertText: a } = t, { view: c } = e, { inputTransaction: d, tr: f } = Gk({ editor: e, from: n, to: r, text: s, insertText: a }), h = d ? n + s.length : r, p = Oo({ state: c.state, transaction: f }), m = { from: n - (o[0].length - s.length), to: h }, { commands: b, chain: g, can: x } = new jr({ editor: e, state: p }); return i.handler({ state: p, range: m, match: o, commands: b, chain: g, can: x }) === null || !f.steps.length ? !1 : (d && (c.dispatch(d), !c.state.doc.eq(d.doc)) || (q0(f), f.setMeta("inputRule", !0), i.undoable && f.setMeta(l, { transform: f, from: n, to: h, text: s }), c.dispatch(f)), !0) }

function Xk(t, e, n) { const r = e[0].length - n.length; if (r <= 0) return !0; const s = t.parentOffset - r; return s >= 0 && t.parent.textBetween(s, t.parentOffset) === e[0].slice(0, r) }

function ei(t) { var e; const { editor: n, from: r, to: s, text: i, rules: o, plugin: l, insertText: a } = t, { view: c } = n; if (c.composing) return !1; const d = c.state.doc.resolve(r); if (d.parent.type.spec.code || !((e = d.nodeBefore || d.nodeAfter) === null || e === void 0) && e.marks.find(h => h.type.spec.code)) return !1; const f = Qx(d) + i; for (const h of o) { const p = Jk(f, h.find); if (!(!p || !Xk(d, p, i)) && Yk({ editor: n, from: r, to: s, text: i, rule: h, match: p, plugin: l, insertText: a })) return !0 } return !1 }

function Zk(t) { const { editor: e, rules: n } = t, r = new ae({ state: { init() { return null }, apply(s, i, o) { const l = s.getMeta(r); if (l) return l; const a = s.getMeta("applyInputRules"); return a && setTimeout(() => { let { text: c } = a;
          typeof c == "string" ? c = c : c = sc(A.from(c), o.schema); const { from: d } = a, f = d + c.length;
          ei({ editor: e, from: d, to: f, text: c, rules: n, plugin: r }) }), s.selectionSet || s.docChanged ? null : i } }, props: { handleTextInput(s, i, o, l) { return ei({ editor: e, from: i, to: o, text: l, rules: n, plugin: r, insertText: !0 }) }, handleDOMEvents: { compositionend: s => (setTimeout(() => { const { $cursor: i } = s.state.selection;
          i && ei({ editor: e, from: i.pos, to: i.pos, text: "", rules: n, plugin: r }) }), !1) }, handleKeyDown(s, i) { if (i.key !== "Enter") return !1; const { $cursor: o } = s.state.selection; return o ? ei({ editor: e, from: o.pos, to: o.pos, text: `
`, rules: n, plugin: r }) : !1 } }, isInputRules: !0 }); return r }
var ic = class { constructor(t = {}) { this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = { ...this.config, ...t }, this.name = this.config.name } get options() { return { ...fe(V(this, "addOptions", { name: this.name })) } } get storage() { return { ...fe(V(this, "addStorage", { name: this.name, options: this.options })) } } configure(t = {}) { const e = this.extend({ ...this.config, addOptions: () => Bp(this.options, t) }); return e.name = this.name, e.parent = this.parent, this.child = null, e } extend(t = {}) { const e = new this.constructor({ ...this.config, ...t }); return e.parent = this, this.child = e, e.name = "name" in t ? t.name : e.parent.name, e } },
  Mt = class zp extends ic { constructor(...e) { super(...e), this.type = "mark" } static create(e = {}) { const n = typeof e == "function" ? e() : e; return new zp(n) } static handleExit({ editor: e, mark: n }) { const { tr: r } = e.state, s = e.state.selection.$from; if (s.pos === s.end()) { const i = s.marks(); if (!i.find(l => l?.type.name === n.name)) return !1; const o = i.find(l => l?.type.name === n.name); return o && r.removeStoredMark(o), r.insertText(" ", s.pos), e.view.dispatch(r), !0 } return !1 } configure(e) { return super.configure(e) } extend(e) { const n = typeof e == "function" ? e() : e; return super.extend(n) } },
  Fp = class { constructor(t) { this.find = t.find, this.handler = t.handler } };
const Qk = (t, e, n) => { if (tc(e)) return [...t.matchAll(e)]; const r = e(t, n); return r ? r.map(s => { const i = [s.text]; return i.index = s.index, i.input = t, i.data = s.data, s.replaceWith && (s.text.includes(s.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), i.push(s.replaceWith)), i }) : [] };

function eS(t) { const { editor: e, state: n, from: r, to: s, rule: i, pasteEvent: o, dropEvent: l } = t, { commands: a, chain: c, can: d } = new jr({ editor: e, state: n }), f = []; return n.doc.nodesBetween(r, s, (h, p) => { var m, b, g, x; if (!((m = h.type) === null || m === void 0 || (m = m.spec) === null || m === void 0) && m.code || !(h.isText || h.isTextblock || h.isInline)) return; const C = (b = (g = (x = h.content) === null || x === void 0 ? void 0 : x.size) !== null && g !== void 0 ? g : h.nodeSize) !== null && b !== void 0 ? b : 0,
      T = Math.max(r, p),
      M = Math.min(s, p + C); if (T >= M) return; const N = h.isText ? h.text || "" : h.textBetween(T - p, M - p, void 0, "￼");
    Qk(N, i.find, o).forEach(j => { if (j.index === void 0) return; const I = T + j.index + 1,
        E = I + j[0].length,
        H = { from: n.tr.mapping.map(I), to: n.tr.mapping.map(E) },
        _ = i.handler({ state: n, range: H, match: j, commands: a, chain: c, can: d, pasteEvent: o, dropEvent: l });
      f.push(_) }) }), f.every(h => h !== null) }
let yr = null;
const tS = t => { var e; const n = new ClipboardEvent("paste", { clipboardData: new DataTransfer }); return (e = n.clipboardData) === null || e === void 0 || e.setData("text/html", t), n };

function nS(t) { const { editor: e, rules: n } = t; let r = null,
    s = !1,
    i = !1,
    o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null,
    l; try { l = typeof DragEvent < "u" ? new DragEvent("drop") : null } catch { l = null } const a = ({ state: c, from: d, to: f, rule: h, pasteEvt: p }) => { const m = c.tr,
      b = Oo({ state: c, transaction: m }); if (!(!eS({ editor: e, state: b, from: Math.max(d - 1, 0), to: f.b - 1, rule: h, pasteEvent: p, dropEvent: l }) || !m.steps.length)) { try { l = typeof DragEvent < "u" ? new DragEvent("drop") : null } catch { l = null } return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, m } }; return e.on("destroy", () => { yr === e && (yr = null) }), n.map(c => new ae({ view(d) { const f = p => { var m;
          r = !((m = d.dom.parentElement) === null || m === void 0) && m.contains(p.target) ? d.dom.parentElement : null, r && (yr = e) },
        h = () => { yr && (yr = null) }; return window.addEventListener("dragstart", f), window.addEventListener("dragend", h), { destroy() { window.removeEventListener("dragstart", f), window.removeEventListener("dragend", h) } } }, props: { handleDOMEvents: { drop: (d, f) => { if (i = r === d.dom.parentElement, l = f, !i) { const h = yr;
            h?.isEditable && setTimeout(() => { if (h.isDestroyed) return; const p = h.state.selection;
              p && h.commands.deleteRange({ from: p.from, to: p.to }) }, 10) } return !1 }, paste: (d, f) => { var h; const p = (h = f.clipboardData) === null || h === void 0 ? void 0 : h.getData("text/html"); return o = f, s = !!p?.includes("data-pm-slice"), !1 } } }, appendTransaction: (d, f, h) => { const p = d[0],
        m = p.getMeta("uiEvent") === "paste" && !s,
        b = p.getMeta("uiEvent") === "drop" && !i,
        g = p.getMeta("applyPasteRules"),
        x = !!g; if (!m && !b && !x) return; if (x) { let { text: M } = g;
        typeof M == "string" ? M = M : M = sc(A.from(M), h.schema); const { from: N } = g, j = N + M.length, I = tS(M); return a({ rule: c, state: h, from: N, to: { b: j }, pasteEvt: I }) } const C = f.doc.content.findDiffStart(h.doc.content),
        T = f.doc.content.findDiffEnd(h.doc.content); if (!(!Uk(C) || !T || C === T.b)) return a({ rule: c, state: h, from: C, to: T, pasteEvt: o }) } })) }
var Po = class { constructor(t, e) { this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = e, this.baseExtensions = t, this.extensions = Mp(t), this.schema = Ux(this.extensions, e), this.setupExtensions() } get commands() { return this.extensions.reduce((t, e) => { const n = V(e, "addCommands", { name: e.name, options: e.options, storage: this.editor.extensionStorage[e.name], editor: this.editor, type: br(e.name, this.schema) }); return n ? { ...t, ...n() } : t }, {}) } get plugins() { const { editor: t } = this, e = ds([...this.extensions].reverse()).flatMap(r => { const s = { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: t, type: br(r.name, this.schema) },
        i = [],
        o = V(r, "addKeyboardShortcuts", s); let l = {}; if (r.type === "mark" && V(r, "exitable", s) && (l.ArrowRight = () => Mt.handleExit({ editor: t, mark: r })), o) { const h = Object.fromEntries(Object.entries(o()).map(([p, m]) => [p, () => m({ editor: t })]));
        l = { ...l, ...h } } const a = z0(l);
      i.push(a); const c = V(r, "addInputRules", s); if (Vd(r, t.options.enableInputRules) && c) { const h = c(); if (h && h.length) { const p = Zk({ editor: t, rules: h }),
            m = Array.isArray(p) ? p : [p];
          i.push(...m) } } const d = V(r, "addPasteRules", s); if (Vd(r, t.options.enablePasteRules) && d) { const h = d(); if (h && h.length) { const p = nS({ editor: t, rules: h });
          i.push(...p) } } const f = V(r, "addProseMirrorPlugins", s); if (f) { const h = f();
        i.push(...h) } return i }), n = this.createDecorationPlugin(); return n && e.push(n), e } createDecorationPlugin() { var t; const { editor: e } = this;
    (t = this.decorationManager) === null || t === void 0 || t.destroy(); const n = []; return this.extensions.forEach(r => { const s = V(r, "addDecorations", { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: e, type: br(r.name, this.schema) });
      s && n.push({ name: r.name, addDecorations: s }) }), this.decorationManager = new Wk({ editor: e, entries: n }), this.decorationManager.plugin } get attributes() { return vp(this.extensions) } get nodeViews() { const { editor: t } = this, { nodeExtensions: e } = zr(this.extensions); return Object.fromEntries(e.filter(n => !!V(n, "addNodeView")).map(n => { const r = this.attributes.filter(l => l.type === n.name),
        s = V(n, "addNodeView", { name: n.name, options: n.options, storage: this.editor.extensionStorage[n.name], editor: t, type: qe(n.name, this.schema) }); if (!s) return []; const i = s(); if (!i) return []; const o = (l, a, c, d, f) => { const h = js(l, r); return i({ node: l, view: a, getPos: c, decorations: d, innerDecorations: f, editor: t, extension: n, HTMLAttributes: h }) }; return [n.name, o] })) } dispatchTransaction(t) { const { editor: e } = this; return ds([...this.extensions].reverse()).reduceRight((n, r) => { const s = { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: e, type: br(r.name, this.schema) },
        i = V(r, "dispatchTransaction", s); return i ? o => { i.call(s, { transaction: o, next: n }) } : n }, t) } transformPastedHTML(t) { const { editor: e } = this; return ds([...this.extensions]).reduce((n, r) => { const s = { name: r.name, options: r.options, storage: this.editor.extensionStorage[r.name], editor: e, type: br(r.name, this.schema) },
        i = V(r, "transformPastedHTML", s); return i ? (o, l) => { const a = n(o, l); return i.call(s, a) } : n }, t || (n => n)) } get markViews() { const { editor: t } = this, { markExtensions: e } = zr(this.extensions); return Object.fromEntries(e.filter(n => !!V(n, "addMarkView")).map(n => { const r = this.attributes.filter(o => o.type === n.name),
        s = V(n, "addMarkView", { name: n.name, options: n.options, storage: this.editor.extensionStorage[n.name], editor: t, type: hn(n.name, this.schema) }); if (!s) return []; const i = (o, l, a) => { const c = js(o, r); return s()({ mark: o, view: l, inline: a, editor: t, extension: n, HTMLAttributes: c, updateAttributes: d => { qk(o, t, d) } }) }; return [n.name, i] })) } destroy() { var t;
    (t = this.decorationManager) === null || t === void 0 || t.destroy(), this.extensions.forEach(e => { let n = e; for (; n.parent;) { const r = n.parent;
        r.child === n && (r.child = null), n = r } }), this.extensions = [], this.baseExtensions = [], this.decorationManager = null, this.schema = null, this.editor = null } setupExtensions() { const t = this.extensions;
    this.editor.extensionStorage = Object.fromEntries(t.map(e => [e.name, e.storage])), t.forEach(e => { const n = { name: e.name, options: e.options, storage: this.editor.extensionStorage[e.name], editor: this.editor, type: br(e.name, this.schema) }; if (e.type === "mark") { var r, s;
        (!((r = fe(V(e, "keepOnSplit", n))) !== null && r !== void 0) || r) && this.splittableMarks.push(e.name), !((s = fe(V(e, "clearable", n))) !== null && s !== void 0) || s || this.nonClearableMarks.push(e.name) } const i = V(e, "onBeforeCreate", n),
        o = V(e, "onCreate", n),
        l = V(e, "onUpdate", n),
        a = V(e, "onSelectionUpdate", n),
        c = V(e, "onTransaction", n),
        d = V(e, "onFocus", n),
        f = V(e, "onBlur", n),
        h = V(e, "onDestroy", n);
      i && this.editor.on("beforeCreate", i), o && this.editor.on("create", o), l && this.editor.on("update", l), a && this.editor.on("selectionUpdate", a), c && this.editor.on("transaction", c), d && this.editor.on("focus", d), f && this.editor.on("blur", f), h && this.editor.on("destroy", h) }) } };
Po.resolve = Mp;
Po.sort = ds;
Po.flatten = rc;
var se = class Hp extends ic { constructor(...e) { super(...e), this.type = "extension" } static create(e = {}) { const n = typeof e == "function" ? e() : e; return new Hp(n) } configure(e) { return super.configure(e) } extend(e) { const n = typeof e == "function" ? e() : e; return super.extend(n) } };
const rS = se.create({ name: "clipboardTextSerializer", addOptions() { return { blockSeparator: void 0 } }, addProseMirrorPlugins() { return [new ae({ key: new ye("clipboardTextSerializer"), props: { clipboardTextSerializer: () => { const { editor: t } = this, { state: e, schema: n } = t, { doc: r, selection: s } = e, i = Ap(n), { blockSeparator: o } = this.options, l = { ...o !== void 0 ? { blockSeparator: o } : {}, textSerializers: i }; return [...s.ranges].sort((a, c) => a.$from.pos - c.$from.pos).map(({ $from: a, $to: c }) => Tp(r, { from: a.pos, to: c.pos }, l)).join(o ?? `

`) } } })] } }),
  sS = se.create({ name: "commands", addCommands() { return { ...Nk } } }),
  iS = se.create({ name: "delete", onUpdate({ transaction: t, appendedTransactions: e }) { var n, r; const s = () => { var i, o, l; if ((i = (o = this.editor.options.coreExtensionOptions) === null || o === void 0 || (o = o.delete) === null || o === void 0 || (l = o.filterTransaction) === null || l === void 0 ? void 0 : l.call(o, t)) !== null && i !== void 0 ? i : t.getMeta("y-sync$")) return; const a = wp(t.before, [t, ...e]);
        Do(a).forEach(d => { a.mapping.mapResult(d.oldRange.from).deletedAfter && a.mapping.mapResult(d.oldRange.to).deletedBefore && a.before.nodesBetween(d.oldRange.from, d.oldRange.to, (f, h) => { const p = h + f.nodeSize - 2,
              m = d.oldRange.from <= h && p <= d.oldRange.to;
            this.editor.emit("delete", { type: "node", node: f, from: h, to: p, newFrom: a.mapping.map(h), newTo: a.mapping.map(p), deletedRange: d.oldRange, newRange: d.newRange, partial: !m, editor: this.editor, transaction: t, combinedTransform: a }) }) }); const c = a.mapping;
        a.steps.forEach((d, f) => { if (d instanceof Kt) { var h, p; const m = c.slice(f).map(d.from, -1),
              b = c.slice(f).map(d.to),
              g = c.invert().map(m, -1),
              x = c.invert().map(b),
              C = m > 0 ? (h = a.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some(M => M.eq(d.mark)) : !1,
              T = (p = a.doc.nodeAt(b)) === null || p === void 0 ? void 0 : p.marks.some(M => M.eq(d.mark));
            this.editor.emit("delete", { type: "mark", mark: d.mark, from: d.from, to: d.to, deletedRange: { from: g, to: x }, newRange: { from: m, to: b }, partial: !!(T || C), editor: this.editor, transaction: t, combinedTransform: a }) } }) };!((n = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && n !== void 0) || n ? setTimeout(s, 0) : s() } }),
  oS = se.create({ name: "drop", addProseMirrorPlugins() { return [new ae({ key: new ye("tiptapDrop"), props: { handleDrop: (t, e, n, r) => { this.editor.emit("drop", { editor: this.editor, event: e, slice: n, moved: r }) } } })] } }),
  lS = se.create({ name: "editable", addProseMirrorPlugins() { return [new ae({ key: new ye("editable"), props: { editable: () => this.editor.options.editable } })] } }),
  aS = new ye("focusEvents"),
  cS = se.create({ name: "focusEvents", addProseMirrorPlugins() { const { editor: t } = this; return [new ae({ key: aS, props: { handleDOMEvents: { focus: (e, n) => { t.isFocused = !0; const r = t.state.tr.setMeta("focus", { event: n }).setMeta("addToHistory", !1); return e.dispatch(r), !1 }, blur: (e, n) => { t.isFocused = !1; const r = t.state.tr.setMeta("blur", { event: n }).setMeta("addToHistory", !1); return e.dispatch(r), !1 } } } })] } }),
  dS = se.create({ name: "keymap", addKeyboardShortcuts() { const t = () => this.editor.commands.first(({ commands: o }) => [() => o.undoInputRule(), () => o.command(({ tr: l }) => { const { selection: a, doc: c } = l, { empty: d, $anchor: f } = a, { pos: h, parent: p } = f, m = f.parent.isTextblock && h > 0 ? l.doc.resolve(h - 1) : f, b = m.parent.type.spec.isolating, g = f.pos - f.parentOffset, x = b && m.parent.childCount === 1 ? g === f.pos : G.atStart(c).from === h; return !d || !p.type.isTextblock || p.textContent.length || !x || x && f.parent.type.name === "paragraph" ? !1 : o.clearNodes() }), () => o.deleteSelection(), () => o.joinBackward(), () => o.selectNodeBackward()]),
        e = () => this.editor.commands.first(({ commands: o }) => [() => o.deleteSelection(), () => o.deleteCurrentNode(), () => o.joinForward(), () => o.selectNodeForward()]),
        r = { Enter: () => this.editor.commands.first(({ commands: o }) => [() => o.newlineInCode(), () => o.createParagraphNear(), () => o.liftEmptyBlock(), () => o.splitBlock()]), "Mod-Enter": () => this.editor.commands.exitCode(), Backspace: t, "Mod-Backspace": t, "Shift-Backspace": t, Delete: e, "Mod-Delete": e, "Mod-a": () => this.editor.commands.selectAll() },
        s = { ...r },
        i = { ...r, "Ctrl-h": t, "Alt-Backspace": t, "Ctrl-d": e, "Ctrl-Alt-Backspace": e, "Alt-Delete": e, "Alt-d": e, "Ctrl-a": () => this.editor.commands.selectTextblockStart(), "Ctrl-e": () => this.editor.commands.selectTextblockEnd() }; return Ns() || Sp() ? i : s }, addProseMirrorPlugins() { return [new ae({ key: new ye("clearDocument"), appendTransaction: (t, e, n) => { if (t.some(p => p.getMeta("composition"))) return; const r = t.some(p => p.docChanged) && !e.doc.eq(n.doc),
            s = t.some(p => p.getMeta("preventClearDocument")); if (!r || s) return; const { empty: i, from: o, to: l } = e.selection, a = G.atStart(e.doc).from, c = G.atEnd(e.doc).to; if (i || !(o === a && l === c) || !Hs(n.doc)) return; const d = n.tr,
            f = Oo({ state: n, transaction: d }),
            { commands: h } = new jr({ editor: this.editor, state: f }); if (h.clearNodes(), !!d.steps.length) return d } })] } }),
  uS = se.create({ name: "paste", addProseMirrorPlugins() { return [new ae({ key: new ye("tiptapPaste"), props: { handlePaste: (t, e, n) => { this.editor.emit("paste", { editor: this.editor, event: e, slice: n }) } } })] } }),
  fS = se.create({ name: "tabindex", addOptions() { return { value: void 0 } }, addProseMirrorPlugins() { return [new ae({ key: new ye("tabindex"), props: { attributes: () => { var t; return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (t = this.options.value) !== null && t !== void 0 ? t : "0" } } } })] } }),
  hS = se.create({ name: "textDirection", addOptions() { return { direction: void 0 } }, addGlobalAttributes() { if (!this.options.direction) return []; const { nodeExtensions: t } = zr(this.extensions); return [{ types: t.filter(e => e.name !== "text").map(e => e.name), attributes: { dir: { default: this.options.direction, parseHTML: e => { const n = e.getAttribute("dir"); return n && (n === "ltr" || n === "rtl" || n === "auto") ? n : this.options.direction }, renderHTML: e => e.dir ? { dir: e.dir } : {} } } }] }, addProseMirrorPlugins() { return [new ae({ key: new ye("textDirection"), props: { attributes: () => { const t = this.options.direction; return t ? { dir: t } : {} } } })] } });
let Xd = !1;

function pS(t) { if (Xd) return;
  Xd = !0; let e; try { e = Oe.fromJSON(t, { from: 0, to: 0 }).slice.content } catch { return } e instanceof A || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.") }
var mS = class ts { get name() { return this.node.type.name } constructor(e, n, r = !1, s = null) { this.currentNode = null, this.actualDepth = null, this.isBlock = r, this.resolvedPos = e, this.editor = n, this.currentNode = s } get node() { return this.currentNode || this.resolvedPos.node() } get element() { return this.editor.view.domAtPos(this.pos).node } get depth() { var e; return (e = this.actualDepth) !== null && e !== void 0 ? e : this.resolvedPos.depth } get pos() { return this.resolvedPos.pos } get content() { return this.node.content } set content(e) { let n = this.from,
      r = this.to; if (this.isBlock) { if (this.content.size === 0) { console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`); return } n = this.from + 1, r = this.to - 1 } this.editor.commands.insertContentAt({ from: n, to: r }, e) } get attributes() { return this.node.attrs } get textContent() { return this.node.textContent } get size() { return this.node.nodeSize } get from() { return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth) } get range() { return { from: this.from, to: this.to } } get to() { return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1) } get parent() { if (this.depth === 0) return null; const e = this.resolvedPos.start(this.resolvedPos.depth - 1),
      n = this.resolvedPos.doc.resolve(e); return new ts(n, this.editor) } get before() { let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2)); return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new ts(e, this.editor) } get after() { let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1)); return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new ts(e, this.editor) } get children() { const e = []; return this.node.content.forEach((n, r) => { const s = n.isBlock && !n.isTextblock,
        i = n.isAtom && !n.isText,
        o = n.isInline,
        l = this.pos + r + (i ? 0 : 1); if (l < 0 || l > this.resolvedPos.doc.nodeSize - 2) return; const a = this.resolvedPos.doc.resolve(l); if (!s && !o && a.depth <= this.depth) return; const c = new ts(a, this.editor, s, s || o ? n : null);
      s && (c.actualDepth = this.depth + 1), e.push(c) }), e } get firstChild() { return this.children[0] || null } get lastChild() { const e = this.children; return e[e.length - 1] || null } closest(e, n = {}) { let r = null,
      s = this.parent; for (; s && !r;) { if (s.node.type.name === e)
        if (Object.keys(n).length > 0) { const i = s.node.attrs,
            o = Object.keys(n); for (let l = 0; l < o.length; l += 1) { const a = o[l]; if (i[a] !== n[a]) break } } else r = s;
      s = s.parent } return r } querySelector(e, n = {}) { return this.querySelectorAll(e, n, !0)[0] || null } querySelectorAll(e, n = {}, r = !1) { let s = []; if (!this.children || this.children.length === 0) return s; const i = Object.keys(n); return this.children.forEach(o => { r && s.length > 0 || (o.node.type.name === e && i.every(l => n[l] === o.node.attrs[l]) && s.push(o), !(r && s.length > 0) && (s = s.concat(o.querySelectorAll(e, n, r)))) }), s } setAttribute(e) { const { tr: n } = this.editor.state;
    n.setNodeMarkup(this.from, void 0, { ...this.node.attrs, ...e }), this.editor.view.dispatch(n) } };
const gS = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`;
var bS = class extends jk { constructor(t = {}) { super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.destroyed = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = !1, this.options = { element: typeof document < "u" ? document.createElement("div") : null, content: "", injectCSS: !0, injectNonce: void 0, extensions: [], autofocus: !1, editable: !0, textDirection: void 0, editorProps: {}, parseOptions: {}, coreExtensionOptions: {}, enableInputRules: !0, enablePasteRules: !0, enableCoreExtensions: !0, enableContentCheck: !1, emitContentError: !1, onBeforeCreate: () => null, onCreate: () => null, onMount: () => null, onUnmount: () => null, onUpdate: () => null, onSelectionUpdate: () => null, onTransaction: () => null, onFocus: () => null, onBlur: () => null, onDestroy: () => null, onContentError: ({ error: n }) => { throw n }, onPaste: () => null, onDrop: () => null, onDelete: () => null, enableExtensionDispatchTransaction: !0 }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = { getUpdatedPosition: rk, createMappablePosition: sk }, this.setOptions(t), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: n, slice: r, moved: s }) => this.options.onDrop(n, r, s)), this.on("paste", ({ event: n, slice: r }) => this.options.onPaste(n, r)), this.on("delete", this.options.onDelete); const e = this.createDoc(); if (!this.editorState) { const n = Xl(e, this.options.autofocus);
      this.editorState = on.create({ doc: e, schema: this.schema, selection: n || void 0 }) } pS(this.schema), this.options.element && this.mount(this.options.element) } mount(t) { if (typeof document > "u") throw new Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
    this.createView(t), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => { this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0) }, 0) } unmount() { if (this.editorView) { this.editorState = this.editorView.state; const t = this.editorView.dom;
      t?.editor && delete t.editor, this.editorView.destroy() } if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length) try { typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css) } catch (t) { console.warn("Failed to remove CSS element:", t) } this.css = null, this.emit("unmount", { editor: this }) } get storage() { return this.extensionStorage } get commands() { return this.commandManager.commands } chain() { return this.commandManager ? this.commandManager.chain() : jr.createFakeChain() } can() { return this.commandManager ? this.commandManager.can() : jr.createFallbackCan() } injectCSS() { this.options.injectCSS && typeof document < "u" && (this.css = _k(gS, this.options.injectNonce)) } setOptions(t = {}) { this.options = { ...this.options, ...t }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps({ ...this.options.editorProps, attributes: this.getEditorViewAttributes() }), this.view.updateState(this.state)) } setEditable(t, e = !0) { this.setOptions({ editable: t }), e && this.emit("update", { editor: this, transaction: this.state.tr, appendedTransactions: [] }) } get isEditable() { return this.options.editable && this.view && this.view.editable } get view() { return this.editorView ? this.editorView : new Proxy({ state: this.editorState, updateState: t => { this.editorState = t }, dispatch: t => { this.dispatchTransaction(t) }, composing: !1, dragging: null, editable: !0, isDestroyed: !1 }, { get: (t, e) => { if (this.editorView) return this.editorView[e]; if (e === "state") return this.editorState; if (e in t) return Reflect.get(t, e); throw new Error(`[tiptap error]: The editor view is not available. Cannot access view['${e}']. The editor may not be mounted yet.`) } }) } get state() { return this.editorView && (this.editorState = this.view.state), this.editorState } registerPlugin(t, e) { const n = ea(e) ? e(t, [...this.state.plugins]) : [...this.state.plugins, t],
      r = this.state.reconfigure({ plugins: n }); return this.view.updateState(r), r } unregisterPlugin(t) { if (this.isDestroyed) return; const e = this.state.plugins; let n = e; if ([].concat(t).forEach(s => { const i = typeof s == "string" ? `${s}$` : s.key;
        n = n.filter(o => !o.key.startsWith(i)) }), e.length === n.length) return; const r = this.state.reconfigure({ plugins: n }); return this.view.updateState(r), r } createExtensionManager() { var t, e; const n = [...this.options.enableCoreExtensions ? [lS, rS.configure({ blockSeparator: (t = this.options.coreExtensionOptions) === null || t === void 0 || (t = t.clipboardTextSerializer) === null || t === void 0 ? void 0 : t.blockSeparator }), sS, cS, dS, fS.configure({ value: (e = this.options.coreExtensionOptions) === null || e === void 0 || (e = e.tabindex) === null || e === void 0 ? void 0 : e.value }), oS, uS, iS, hS.configure({ direction: this.options.textDirection })].filter(r => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[r.name] !== !1 : !0) : [], ...this.options.extensions].filter(r => ["extension", "node", "mark"].includes(r?.type));
    this.extensionManager = new Po(n, this) } createCommandManager() { this.commandManager = new jr({ editor: this }) } createSchema() { this.schema = this.extensionManager.schema } createDoc() { let t; try { t = Ql(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck }) } catch (e) { if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e; const n = Ql(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 }); return this.editorState = on.create({ doc: n, schema: this.schema, selection: Xl(n, this.options.autofocus) || void 0 }), this.emit("contentError", { editor: this, error: e, disableCollaboration: () => { "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter(r => r.name !== "collaboration"), this.createExtensionManager() } }), this.editorState.doc } return t } getEditorViewAttributes() { var t; const e = (t = this.options.editorProps) === null || t === void 0 ? void 0 : t.attributes; return ea(e) ? n => ({ role: "textbox", ...e(n) }) : { role: "textbox", ...e } } createView(t) { const { editorProps: e, enableExtensionDispatchTransaction: n } = this.options, r = e.dispatchTransaction || this.dispatchTransaction.bind(this), s = n ? this.extensionManager.dispatchTransaction(r) : r, i = e.transformPastedHTML, o = this.extensionManager.transformPastedHTML(i);
    this.editorView = new op(t, { ...e, attributes: this.getEditorViewAttributes(), dispatchTransaction: s, transformPastedHTML: o, state: this.editorState, markViews: this.extensionManager.markViews, nodeViews: this.extensionManager.nodeViews }); const l = this.state.reconfigure({ plugins: this.extensionManager.plugins });
    this.view.updateState(l), this.prependClass(), this.injectCSS(); const a = this.view.dom;
    a.editor = this } createNodeViews() { this.view.isDestroyed || this.view.setProps({ markViews: this.extensionManager.markViews, nodeViews: this.extensionManager.nodeViews }) } prependClass() { this.view.dom.className = `${this.className} ${this.view.dom.className}` } captureTransaction(t) { this.isCapturingTransaction = !0, t(), this.isCapturingTransaction = !1; const e = this.capturedTransaction; return this.capturedTransaction = null, e } dispatchTransaction(t) { if (this.view.isDestroyed) return; if (this.isCapturingTransaction) { if (!this.capturedTransaction) { this.capturedTransaction = t; return } t.steps.forEach(c => { var d; return (d = this.capturedTransaction) === null || d === void 0 ? void 0 : d.step(c) }); return } const { state: e, transactions: n } = this.state.applyTransaction(t), r = !this.state.selection.eq(e.selection), s = n.includes(t), i = this.state; if (this.emit("beforeTransaction", { editor: this, transaction: t, nextState: e }), !s) return;
    this.view.updateState(e), this.emit("transaction", { editor: this, transaction: t, appendedTransactions: n.slice(1) }), r && this.emit("selectionUpdate", { editor: this, transaction: t }); const o = n.findLast(c => c.getMeta("focus") || c.getMeta("blur")),
      l = o?.getMeta("focus"),
      a = o?.getMeta("blur");
    l && this.emit("focus", { editor: this, event: l.event, transaction: o }), a && this.emit("blur", { editor: this, event: a.event, transaction: o }), !(t.getMeta("preventUpdate") || !n.some(c => c.docChanged) || i.doc.eq(e.doc)) && this.emit("update", { editor: this, transaction: t, appendedTransactions: n.slice(1) }) } getAttributes(t) { return Np(this.state, t) } isActive(t, e) { const n = typeof t == "string" ? t : null,
      r = typeof t == "string" ? e : t; return ek(this.state, n, r) } getJSON() { return this.state.doc.toJSON() } getHTML() { return sc(this.state.doc.content, this.schema) } getText(t) { const { blockSeparator: e = `

`, textSerializers: n = {} } = t || {}; return qx(this.state.doc, { blockSeparator: e, textSerializers: { ...Ap(this.schema), ...n } }) } get isEmpty() { return Hs(this.state.doc) } destroy() { this.destroyed || (this.destroyed = !0, this.emit("destroy"), this.unmount(), this.removeAllListeners(), this.extensionManager.destroy(), this.extensionManager = null, this.schema = null, this.commandManager = null, this.extensionStorage = {}) } get isDestroyed() { var t, e; return (t = (e = this.editorView) === null || e === void 0 ? void 0 : e.isDestroyed) !== null && t !== void 0 ? t : !0 } $node(t, e) { var n; return ((n = this.$doc) === null || n === void 0 ? void 0 : n.querySelector(t, e)) || null } $nodes(t, e) { var n; return ((n = this.$doc) === null || n === void 0 ? void 0 : n.querySelectorAll(t, e)) || null } $pos(t) { const e = this.state.doc.resolve(t),
      n = t > 0 && e.nodeAfter && !e.nodeAfter.isText && e.nodeAfter.isAtom ? e.nodeAfter : null; return new mS(e, this, !1, n) } get $doc() { return this.$pos(0) } };

function Rn(t) { return new Ws({ find: t.find, handler: ({ state: e, range: n, match: r }) => { const s = fe(t.getAttributes, void 0, r); if (s === !1 || s === null) return null; const { tr: i } = e, o = r[r.length - 1], l = r[0]; if (o) { const a = l.search(/\S/),
          c = n.from + l.indexOf(o),
          d = c + o.length; if (Io(n.from, n.to, e.doc).filter(h => h.mark.type.excluded.find(p => p === t.type && p !== h.mark.type)).filter(h => h.to > c).length) return null;
        d < n.to && i.delete(d, n.to), c > n.from && i.delete(n.from + a, c); const f = n.from + a + o.length;
        i.addMark(n.from + a, f, t.type.create(s || {})), i.removeStoredMark(t.type) } }, undoable: t.undoable }) }

function yS(t) { return new Ws({ find: t.find, handler: ({ state: e, range: n, match: r }) => { const s = fe(t.getAttributes, void 0, r) || {},
        { tr: i } = e,
        o = n.from; let l = n.to; const a = t.type.create(s); if (r[1]) { let c = o + r[0].lastIndexOf(r[1]);
        c > l ? c = l : l = c + r[1].length; const d = r[0][r[0].length - 1];
        i.insertText(d, o + r[0].length - 1), i.replaceWith(c, l, a) } else if (r[0]) { const c = t.type.isInline ? o : o - 1;
        i.insert(c, t.type.create(s)).delete(i.mapping.map(o), i.mapping.map(l)) } i.scrollIntoView() }, undoable: t.undoable }) }

function na(t) { return new Ws({ find: t.find, handler: ({ state: e, range: n, match: r }) => { const s = e.doc.resolve(n.from),
        i = fe(t.getAttributes, void 0, r) || {}; if (!s.node(-1).canReplaceWith(s.index(-1), s.indexAfter(-1), t.type)) return null;
      e.tr.delete(n.from, n.to).setBlockType(n.from, n.from, t.type, i) }, undoable: t.undoable }) }

function Fr(t) { return new Ws({ find: t.find, handler: ({ state: e, range: n, match: r, chain: s }) => { const i = fe(t.getAttributes, void 0, r) || {},
        o = e.tr.delete(n.from, n.to),
        l = o.doc.resolve(n.from).blockRange(),
        a = l && $a(l, t.type, i); if (!a) return null; if (o.wrap(l, a), t.keepMarks && t.editor) { const { selection: d, storedMarks: f } = e, { splittableMarks: h } = t.editor.extensionManager, p = f || d.$to.parentOffset && d.$from.marks(); if (p) { const m = p.filter(b => h.includes(b.type.name));
          o.ensureMarks(m) } } if (t.keepAttributes) { const d = t.type.name === "bulletList" || t.type.name === "orderedList" ? "listItem" : "taskList";
        s().updateAttributes(d, i).run() } const c = o.doc.resolve(n.from - 1).nodeBefore;
      c && c.type === t.type && Dn(o.doc, n.from - 1) && (!t.joinPredicate || t.joinPredicate(r, c)) && o.join(n.from - 1) }, undoable: t.undoable }) }
var it = class Wp extends ic { constructor(...e) { super(...e), this.type = "node" } static create(e = {}) { const n = typeof e == "function" ? e() : e; return new Wp(n) } configure(e) { return super.configure(e) } extend(e) { const n = typeof e == "function" ? e() : e; return super.extend(n) } };

function fn(t) { return new Fp({ find: t.find, handler: ({ state: e, range: n, match: r, pasteEvent: s }) => { const i = fe(t.getAttributes, void 0, r, s); if (i === !1 || i === null) return null; const { tr: o } = e, l = r[r.length - 1], a = r[0]; let c = n.to; if (l) { const d = a.search(/\S/),
          f = n.from + a.indexOf(l),
          h = f + l.length; if (Io(n.from, n.to, e.doc).filter(p => p.mark.type.excluded.find(m => m === t.type && m !== p.mark.type)).filter(p => p.to > f).length) return null;
        h < n.to && o.delete(h, n.to), f > n.from && o.delete(n.from + d, f), c = n.from + d + l.length, o.addMark(n.from + d, c, t.type.create(i || {})), r.index !== void 0 && r.input !== void 0 && r.index + r[0].length >= r.input.length || o.removeStoredMark(t.type) } } }) }
const xS = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))$/,
  kS = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))/g,
  Zd = Mt.create({ name: "highlight", addOptions() { return { multicolor: !1, HTMLAttributes: {} } }, addAttributes() { return this.options.multicolor ? { color: { default: null, parseHTML: t => t.getAttribute("data-color") || Wr(t, "background-color") || t.style.backgroundColor, renderHTML: t => Pn(t.color) ? { "data-color": t.color, style: `background-color: ${t.color}; color: inherit` } : {} } } : {} }, parseHTML() { return [{ tag: "mark" }] }, renderHTML({ HTMLAttributes: t }) { return ["mark", pe(this.options.HTMLAttributes, t), 0] }, renderMarkdown: (t, e) => `==${e.renderChildren(t)}==`, parseMarkdown: (t, e) => e.applyMark("highlight", e.parseInline(t.tokens || [])), markdownTokenizer: { name: "highlight", level: "inline", start: t => t.indexOf("=="), tokenize(t, e, n) { const r = /^(==)([^=]+)(==)/.exec(t); if (r) { const s = r[2].trim(),
            i = n.inlineTokens(s); return { type: "highlight", raw: r[0], text: s, tokens: i } } } }, addCommands() { return { setHighlight: t => ({ commands: e }) => e.setMark(this.name, t), toggleHighlight: t => ({ commands: e }) => e.toggleMark(this.name, t), unsetHighlight: () => ({ commands: t }) => t.unsetMark(this.name) } }, addKeyboardShortcuts() { return { "Mod-Shift-h": () => this.editor.commands.toggleHighlight() } }, addInputRules() { return [Rn({ find: xS, type: this.type })] }, addPasteRules() { return [fn({ find: kS, type: this.type })] } }),
  Qd = Mt.create({ name: "subscript", addOptions() { return { HTMLAttributes: {} } }, parseHTML() { return [{ tag: "sub" }, { style: "vertical-align", getAttrs(t) { return t !== "sub" ? !1 : null } }] }, renderHTML({ HTMLAttributes: t }) { return ["sub", pe(this.options.HTMLAttributes, t), 0] }, addCommands() { return { setSubscript: () => ({ commands: t }) => t.setMark(this.name), toggleSubscript: () => ({ commands: t }) => t.toggleMark(this.name), unsetSubscript: () => ({ commands: t }) => t.unsetMark(this.name) } }, addKeyboardShortcuts() { return { "Mod-,": () => this.editor.commands.toggleSubscript() } } }),
  eu = Mt.create({ name: "superscript", addOptions() { return { HTMLAttributes: {} } }, parseHTML() { return [{ tag: "sup" }, { style: "vertical-align", getAttrs(t) { return t !== "super" ? !1 : null } }] }, renderHTML({ HTMLAttributes: t }) { return ["sup", pe(this.options.HTMLAttributes, t), 0] }, addCommands() { return { setSuperscript: () => ({ commands: t }) => t.setMark(this.name), toggleSuperscript: () => ({ commands: t }) => t.toggleMark(this.name), unsetSuperscript: () => ({ commands: t }) => t.unsetMark(this.name) } }, addKeyboardShortcuts() { return { "Mod-.": () => this.editor.commands.toggleSuperscript() } } });
let ra, sa;
if (typeof WeakMap < "u") { let t = new WeakMap;
  ra = e => t.get(e), sa = (e, n) => (t.set(e, n), n) } else { const t = []; let n = 0;
  ra = r => { for (let s = 0; s < t.length; s += 2)
      if (t[s] == r) return t[s + 1] }, sa = (r, s) => (n == 10 && (n = 0), t[n++] = r, t[n++] = s) }
var Le = class { constructor(t, e, n, r) { this.width = t, this.height = e, this.map = n, this.problems = r } findCell(t) { for (let e = 0; e < this.map.length; e++) { const n = this.map[e]; if (n != t) continue; const r = e % this.width,
        s = e / this.width | 0; let i = r + 1,
        o = s + 1; for (let l = 1; i < this.width && this.map[e + l] == n; l++) i++; for (let l = 1; o < this.height && this.map[e + this.width * l] == n; l++) o++; return { left: r, top: s, right: i, bottom: o } } throw new RangeError(`No cell with offset ${t} found`) } colCount(t) { for (let e = 0; e < this.map.length; e++)
      if (this.map[e] == t) return e % this.width; throw new RangeError(`No cell with offset ${t} found`) } nextCell(t, e, n) { const { left: r, right: s, top: i, bottom: o } = this.findCell(t); return e == "horiz" ? (n < 0 ? r == 0 : s == this.width) ? null : this.map[i * this.width + (n < 0 ? r - 1 : s)] : (n < 0 ? i == 0 : o == this.height) ? null : this.map[r + this.width * (n < 0 ? i - 1 : o)] } rectBetween(t, e) { const { left: n, right: r, top: s, bottom: i } = this.findCell(t), { left: o, right: l, top: a, bottom: c } = this.findCell(e); return { left: Math.min(n, o), top: Math.min(s, a), right: Math.max(r, l), bottom: Math.max(i, c) } } cellsInRect(t) { const e = [],
      n = {}; for (let r = t.top; r < t.bottom; r++)
      for (let s = t.left; s < t.right; s++) { const i = r * this.width + s,
          o = this.map[i];
        n[o] || (n[o] = !0, !(s == t.left && s && this.map[i - 1] == o || r == t.top && r && this.map[i - this.width] == o) && e.push(o)) }
    return e } positionAt(t, e, n) { for (let r = 0, s = 0;; r++) { const i = s + n.child(r).nodeSize; if (r == t) { let o = e + t * this.width; const l = (t + 1) * this.width; for (; o < l && this.map[o] < s;) o++; return o == l ? i - 1 : this.map[o] } s = i } } static get(t) { return ra(t) || sa(t, SS(t)) } };

function SS(t) { if (t.type.spec.tableRole != "table") throw new RangeError("Not a table node: " + t.type.name); const e = CS(t),
    n = t.childCount,
    r = []; let s = 0,
    i = null; const o = []; for (let c = 0, d = e * n; c < d; c++) r[c] = 0; for (let c = 0, d = 0; c < n; c++) { const f = t.child(c);
    d++; for (let m = 0;; m++) { for (; s < r.length && r[s] != 0;) s++; if (m == f.childCount) break; const b = f.child(m),
        { colspan: g, rowspan: x, colwidth: C } = b.attrs; for (let T = 0; T < x; T++) { if (T + c >= n) {
          (i || (i = [])).push({ type: "overlong_rowspan", pos: d, n: x - T }); break } const M = s + T * e; for (let N = 0; N < g; N++) { r[M + N] == 0 ? r[M + N] = d : (i || (i = [])).push({ type: "collision", row: c, pos: d, n: g - N }); const j = C && C[N]; if (j) { const I = (M + N) % e * 2,
              E = o[I];
            E == null || E != j && o[I + 1] == 1 ? (o[I] = j, o[I + 1] = 1) : E == j && o[I + 1]++ } } } s += g, d += b.nodeSize } const h = (c + 1) * e; let p = 0; for (; s < h;) r[s++] == 0 && p++;
    p && (i || (i = [])).push({ type: "missing", row: c, n: p }), d++ }(e === 0 || n === 0) && (i || (i = [])).push({ type: "zero_sized" }); const l = new Le(e, n, r, i); let a = !1; for (let c = 0; !a && c < o.length; c += 2) o[c] != null && o[c + 1] < n && (a = !0); return a && wS(l, o, t), l }

function CS(t) { let e = -1,
    n = !1; for (let r = 0; r < t.childCount; r++) { const s = t.child(r); let i = 0; if (n)
      for (let o = 0; o < r; o++) { const l = t.child(o); for (let a = 0; a < l.childCount; a++) { const c = l.child(a);
          o + c.attrs.rowspan > r && (i += c.attrs.colspan) } }
    for (let o = 0; o < s.childCount; o++) { const l = s.child(o);
      i += l.attrs.colspan, l.attrs.rowspan > 1 && (n = !0) } e == -1 ? e = i : e != i && (e = Math.max(e, i)) } return e }

function wS(t, e, n) { t.problems || (t.problems = []); const r = {}; for (let s = 0; s < t.map.length; s++) { const i = t.map[s]; if (r[i]) continue;
    r[i] = !0; const o = n.nodeAt(i); if (!o) throw new RangeError(`No cell with offset ${i} found`); let l = null; const a = o.attrs; for (let c = 0; c < a.colspan; c++) { const d = e[(s + c) % t.width * 2];
      d != null && (!a.colwidth || a.colwidth[c] != d) && ((l || (l = vS(a)))[c] = d) } l && t.problems.unshift({ type: "colwidth mismatch", pos: i, colwidth: l }) } }

function vS(t) { if (t.colwidth) return t.colwidth.slice(); const e = []; for (let n = 0; n < t.colspan; n++) e.push(0); return e }

function ut(t) { let e = t.cached.tableNodeTypes; if (!e) { e = t.cached.tableNodeTypes = {}; for (const n in t.nodes) { const r = t.nodes[n],
        s = r.spec.tableRole;
      s && (e[s] = r) } } return e }
const Sn = new ye("selectingCells");

function Ln(t) { for (let e = t.depth - 1; e > 0; e--)
    if (t.node(e).type.spec.tableRole == "row") return t.node(0).resolve(t.before(e + 1)); return null }

function MS(t) { for (let e = t.depth; e > 0; e--) { const n = t.node(e).type.spec.tableRole; if (n === "cell" || n === "header_cell") return t.node(e) } return null }

function $t(t) { const e = t.selection.$head; for (let n = e.depth; n > 0; n--)
    if (e.node(n).type.spec.tableRole == "row") return !0; return !1 }

function $o(t) { const e = t.selection; if ("$anchorCell" in e && e.$anchorCell) return e.$anchorCell.pos > e.$headCell.pos ? e.$anchorCell : e.$headCell; if ("node" in e && e.node && e.node.type.spec.tableRole == "cell") return e.$anchor; const n = Ln(e.$head) || TS(e.$head); if (n) return n; throw new RangeError(`No cell found around position ${e.head}`) }

function TS(t) { for (let e = t.nodeAfter, n = t.pos; e; e = e.firstChild, n++) { const r = e.type.spec.tableRole; if (r == "cell" || r == "header_cell") return t.doc.resolve(n) } for (let e = t.nodeBefore, n = t.pos; e; e = e.lastChild, n--) { const r = e.type.spec.tableRole; if (r == "cell" || r == "header_cell") return t.doc.resolve(n - e.nodeSize) } }

function ia(t) { return t.parent.type.spec.tableRole == "row" && !!t.nodeAfter }

function AS(t) { return t.node(0).resolve(t.pos + t.nodeAfter.nodeSize) }

function oc(t, e) { return t.depth == e.depth && t.pos >= e.start(-1) && t.pos <= e.end(-1) }

function Vp(t, e, n) { const r = t.node(-1),
    s = Le.get(r),
    i = t.start(-1),
    o = s.nextCell(t.pos - i, e, n); return o == null ? null : t.node(0).resolve(i + o) }

function ur(t, e, n = 1) { const r = { ...t, colspan: t.colspan - n }; return r.colwidth && (r.colwidth = r.colwidth.slice(), r.colwidth.splice(e, n), r.colwidth.some(s => s > 0) || (r.colwidth = null)), r }

function _p(t, e, n = 1) { const r = { ...t, colspan: t.colspan + n }; if (r.colwidth) { r.colwidth = r.colwidth.slice(); for (let s = 0; s < n; s++) r.colwidth.splice(e, 0, 0) } return r }

function NS(t, e, n) { const r = ut(e.type.schema).header_cell; for (let s = 0; s < t.height; s++)
    if (e.nodeAt(t.map[n + s * t.width]).type != r) return !1; return !0 }
var le = class Qt extends G { constructor(e, n = e) { const r = e.node(-1),
      s = Le.get(r),
      i = e.start(-1),
      o = s.rectBetween(e.pos - i, n.pos - i),
      l = e.node(0),
      a = s.cellsInRect(o).filter(d => d != n.pos - i);
    a.unshift(n.pos - i); const c = a.map(d => { const f = r.nodeAt(d); if (!f) throw new RangeError(`No cell with offset ${d} found`); const h = i + d + 1; return new za(l.resolve(h), l.resolve(h + f.content.size)) });
    super(c[0].$from, c[0].$to, c), this.$anchorCell = e, this.$headCell = n } map(e, n) { const r = e.resolve(n.map(this.$anchorCell.pos)),
      s = e.resolve(n.map(this.$headCell.pos)); if (ia(r) && ia(s) && oc(r, s)) { const i = this.$anchorCell.node(-1) != r.node(-1); return i && this.isRowSelection() ? Qt.rowSelection(r, s) : i && this.isColSelection() ? Qt.colSelection(r, s) : new Qt(r, s) } return z.between(r, s) } content() { const e = this.$anchorCell.node(-1),
      n = Le.get(e),
      r = this.$anchorCell.start(-1),
      s = n.rectBetween(this.$anchorCell.pos - r, this.$headCell.pos - r),
      i = {},
      o = []; for (let a = s.top; a < s.bottom; a++) { const c = []; for (let d = a * n.width + s.left, f = s.left; f < s.right; f++, d++) { const h = n.map[d]; if (i[h]) continue;
        i[h] = !0; const p = n.findCell(h); let m = e.nodeAt(h); if (!m) throw new RangeError(`No cell with offset ${h} found`); const b = s.left - p.left,
          g = p.right - s.right; if (b > 0 || g > 0) { let x = m.attrs; if (b > 0 && (x = ur(x, 0, b)), g > 0 && (x = ur(x, x.colspan - g, g)), p.left < s.left) { if (m = m.type.createAndFill(x), !m) throw new RangeError(`Could not create cell with attrs ${JSON.stringify(x)}`) } else m = m.type.create(x, m.content) } if (p.top < s.top || p.bottom > s.bottom) { const x = { ...m.attrs, rowspan: Math.min(p.bottom, s.bottom) - Math.max(p.top, s.top) };
          p.top < s.top ? m = m.type.createAndFill(x) : m = m.type.create(x, m.content) } c.push(m) } o.push(e.child(a).copy(A.from(c))) } const l = this.isColSelection() && this.isRowSelection() ? e : o; return new $(A.from(l), 1, 1) } replace(e, n = $.empty) { const r = e.steps.length,
      s = this.ranges; for (let o = 0; o < s.length; o++) { const { $from: l, $to: a } = s[o], c = e.mapping.slice(r);
      e.replace(c.map(l.pos), c.map(a.pos), o ? $.empty : n) } const i = G.findFrom(e.doc.resolve(e.mapping.slice(r).map(this.to)), -1);
    i && e.setSelection(i) } replaceWith(e, n) { this.replace(e, new $(A.from(n), 0, 0)) } forEachCell(e) { const n = this.$anchorCell.node(-1),
      r = Le.get(n),
      s = this.$anchorCell.start(-1),
      i = r.cellsInRect(r.rectBetween(this.$anchorCell.pos - s, this.$headCell.pos - s)); for (let o = 0; o < i.length; o++) e(n.nodeAt(i[o]), s + i[o]) } isColSelection() { const e = this.$anchorCell.index(-1),
      n = this.$headCell.index(-1); if (Math.min(e, n) > 0) return !1; const r = e + this.$anchorCell.nodeAfter.attrs.rowspan,
      s = n + this.$headCell.nodeAfter.attrs.rowspan; return Math.max(r, s) == this.$headCell.node(-1).childCount } static colSelection(e, n = e) { const r = e.node(-1),
      s = Le.get(r),
      i = e.start(-1),
      o = s.findCell(e.pos - i),
      l = s.findCell(n.pos - i),
      a = e.node(0); return o.top <= l.top ? (o.top > 0 && (e = a.resolve(i + s.map[o.left])), l.bottom < s.height && (n = a.resolve(i + s.map[s.width * (s.height - 1) + l.right - 1]))) : (l.top > 0 && (n = a.resolve(i + s.map[l.left])), o.bottom < s.height && (e = a.resolve(i + s.map[s.width * (s.height - 1) + o.right - 1]))), new Qt(e, n) } isRowSelection() { const e = this.$anchorCell.node(-1),
      n = Le.get(e),
      r = this.$anchorCell.start(-1),
      s = n.colCount(this.$anchorCell.pos - r),
      i = n.colCount(this.$headCell.pos - r); if (Math.min(s, i) > 0) return !1; const o = s + this.$anchorCell.nodeAfter.attrs.colspan,
      l = i + this.$headCell.nodeAfter.attrs.colspan; return Math.max(o, l) == n.width } eq(e) { return e instanceof Qt && e.$anchorCell.pos == this.$anchorCell.pos && e.$headCell.pos == this.$headCell.pos } static rowSelection(e, n = e) { const r = e.node(-1),
      s = Le.get(r),
      i = e.start(-1),
      o = s.findCell(e.pos - i),
      l = s.findCell(n.pos - i),
      a = e.node(0); return o.left <= l.left ? (o.left > 0 && (e = a.resolve(i + s.map[o.top * s.width])), l.right < s.width && (n = a.resolve(i + s.map[s.width * (l.top + 1) - 1]))) : (l.left > 0 && (n = a.resolve(i + s.map[l.top * s.width])), o.right < s.width && (e = a.resolve(i + s.map[s.width * (o.top + 1) - 1]))), new Qt(e, n) } toJSON() { return { type: "cell", anchor: this.$anchorCell.pos, head: this.$headCell.pos } } static fromJSON(e, n) { return new Qt(e.resolve(n.anchor), e.resolve(n.head)) } static create(e, n, r = n) { return new Qt(e.resolve(n), e.resolve(r)) } getBookmark() { return new ES(this.$anchorCell.pos, this.$headCell.pos) } };
le.prototype.visible = !1;
G.jsonID("cell", le);
var ES = class Up { constructor(e, n) { this.anchor = e, this.head = n } map(e) { return new Up(e.map(this.anchor), e.map(this.head)) } resolve(e) { const n = e.resolve(this.anchor),
      r = e.resolve(this.head); return n.parent.type.spec.tableRole == "row" && r.parent.type.spec.tableRole == "row" && n.index() < n.parent.childCount && r.index() < r.parent.childCount && oc(n, r) ? new le(n, r) : G.near(r, 1) } };

function jS(t) { if (!(t.selection instanceof le)) return null; const e = []; return t.selection.forEachCell((n, r) => { e.push(De.node(r, r + n.nodeSize, { class: "selectedCell" })) }), re.create(t.doc, e) }

function OS({ $from: t, $to: e }) { if (t.pos == e.pos || t.pos < e.pos - 6) return !1; let n = t.pos,
    r = e.pos,
    s = t.depth; for (; s >= 0 && !(t.after(s + 1) < t.end(s)); s--, n++); for (let i = e.depth; i >= 0 && !(e.before(i + 1) > e.start(i)); i--, r--); return n == r && /row|table/.test(t.node(s).type.spec.tableRole) }

function RS({ $from: t, $to: e }) { let n, r; for (let s = t.depth; s > 0; s--) { const i = t.node(s); if (i.type.spec.tableRole === "cell" || i.type.spec.tableRole === "header_cell") { n = i; break } } for (let s = e.depth; s > 0; s--) { const i = e.node(s); if (i.type.spec.tableRole === "cell" || i.type.spec.tableRole === "header_cell") { r = i; break } } return n !== r && e.parentOffset === 0 }

function LS(t, e, n) { const r = (e || t).selection,
    s = (e || t).doc; let i, o; if (r instanceof K && (o = r.node.type.spec.tableRole)) { if (o == "cell" || o == "header_cell") i = le.create(s, r.from);
    else if (o == "row") { const l = s.resolve(r.from + 1);
      i = le.rowSelection(l, l) } else if (!n) { const l = Le.get(r.node),
        a = r.from + 1,
        c = a + l.map[l.width * l.height - 1];
      i = le.create(s, a + 1, c) } } else r instanceof z && OS(r) ? i = z.create(s, r.from) : r instanceof z && RS(r) && (i = z.create(s, r.$from.start(), r.$from.end())); return i && (e || (e = t.tr)).setSelection(i), e }
const DS = new ye("fix-tables");

function Kp(t, e, n, r) { const s = t.childCount,
    i = e.childCount;
  e: for (let o = 0, l = 0; o < i; o++) { const a = e.child(o); for (let c = l, d = Math.min(s, o + 3); c < d; c++)
      if (t.child(c) == a) { l = c + 1, n += a.nodeSize; continue e } r(a, n), l < s && t.child(l).sameMarkup(a) ? Kp(t.child(l), a, n + 1, r) : a.nodesBetween(0, a.content.size, r, n + 1), n += a.nodeSize } }

function qp(t, e) { let n; const r = (s, i) => { s.type.spec.tableRole == "table" && (n = IS(t, s, i, n)) }; return e ? e.doc != t.doc && Kp(e.doc, t.doc, 0, r) : t.doc.descendants(r), n }

function IS(t, e, n, r) { const s = Le.get(e); if (!s.problems) return r;
  r || (r = t.tr); const i = []; for (let a = 0; a < s.height; a++) i.push(0); for (let a = 0; a < s.problems.length; a++) { const c = s.problems[a]; if (c.type == "collision") { const d = e.nodeAt(c.pos); if (!d) continue; const f = d.attrs; for (let h = 0; h < f.rowspan; h++) i[c.row + h] += c.n;
      r.setNodeMarkup(r.mapping.map(n + 1 + c.pos), null, ur(f, f.colspan - c.n, c.n)) } else if (c.type == "missing") i[c.row] += c.n;
    else if (c.type == "overlong_rowspan") { const d = e.nodeAt(c.pos); if (!d) continue;
      r.setNodeMarkup(r.mapping.map(n + 1 + c.pos), null, { ...d.attrs, rowspan: d.attrs.rowspan - c.n }) } else if (c.type == "colwidth mismatch") { const d = e.nodeAt(c.pos); if (!d) continue;
      r.setNodeMarkup(r.mapping.map(n + 1 + c.pos), null, { ...d.attrs, colwidth: c.colwidth }) } else if (c.type == "zero_sized") { const d = r.mapping.map(n);
      r.delete(d, d + e.nodeSize) } } let o, l; for (let a = 0; a < i.length; a++) i[a] && (o == null && (o = a), l = a); for (let a = 0, c = n + 1; a < s.height; a++) { const d = e.child(a),
      f = c + d.nodeSize,
      h = i[a]; if (h > 0) { let p = "cell";
      d.firstChild && (p = d.firstChild.type.spec.tableRole); const m = []; for (let g = 0; g < h; g++) { const x = ut(t.schema)[p].createAndFill();
        x && m.push(x) } const b = (a == 0 || o == a - 1) && l == a ? c + 1 : f - 1;
      r.insert(r.mapping.map(b), m) } c = f } return r.setMeta(DS, { fixTables: !0 }) }

function Bt(t) { const e = t.selection,
    n = $o(t),
    r = n.node(-1),
    s = n.start(-1),
    i = Le.get(r); return { ...e instanceof le ? i.rectBetween(e.$anchorCell.pos - s, e.$headCell.pos - s) : i.findCell(n.pos - s), tableStart: s, map: i, table: r } }

function Jp(t, { map: e, tableStart: n, table: r }, s) { let i = s > 0 ? -1 : 0;
  NS(e, r, s + i) && (i = s == 0 || s == e.width ? null : 0); for (let o = 0; o < e.height; o++) { const l = o * e.width + s; if (s > 0 && s < e.width && e.map[l - 1] == e.map[l]) { const a = e.map[l],
        c = r.nodeAt(a);
      t.setNodeMarkup(t.mapping.map(n + a), null, _p(c.attrs, s - e.colCount(a))), o += c.attrs.rowspan - 1 } else { const a = i == null ? ut(r.type.schema).cell : r.nodeAt(e.map[l + i]).type,
        c = e.positionAt(o, s, r);
      t.insert(t.mapping.map(n + c), a.createAndFill()) } } return t }

function PS(t, e) { if (!$t(t)) return !1; if (e) { const n = Bt(t);
    e(Jp(t.tr, n, n.left)) } return !0 }

function $S(t, e) { if (!$t(t)) return !1; if (e) { const n = Bt(t);
    e(Jp(t.tr, n, n.right)) } return !0 }

function BS(t, { map: e, table: n, tableStart: r }, s) { const i = t.mapping.maps.length; for (let o = 0; o < e.height;) { const l = o * e.width + s,
      a = e.map[l],
      c = n.nodeAt(a),
      d = c.attrs; if (s > 0 && e.map[l - 1] == a || s < e.width - 1 && e.map[l + 1] == a) t.setNodeMarkup(t.mapping.slice(i).map(r + a), null, ur(d, s - e.colCount(a)));
    else { const f = t.mapping.slice(i).map(r + a);
      t.delete(f, f + c.nodeSize) } o += d.rowspan } }

function zS(t, e) { if (!$t(t)) return !1; if (e) { const n = Bt(t),
      r = t.tr; if (n.left == 0 && n.right == n.map.width) return !1; for (let s = n.right - 1; BS(r, n, s), s != n.left; s--) { const i = n.tableStart ? r.doc.nodeAt(n.tableStart - 1) : r.doc; if (!i) throw new RangeError("No table found");
      n.table = i, n.map = Le.get(i) } e(r) } return !0 }

function FS(t, e, n) { var r; const s = ut(e.type.schema).header_cell; for (let i = 0; i < t.width; i++)
    if (((r = e.nodeAt(t.map[i + n * t.width])) === null || r === void 0 ? void 0 : r.type) != s) return !1; return !0 }

function Gp(t, { map: e, tableStart: n, table: r }, s) { let i = n; for (let c = 0; c < s; c++) i += r.child(c).nodeSize; const o = []; let l = s > 0 ? -1 : 0;
  FS(e, r, s + l) && (l = s == 0 || s == e.height ? null : 0); for (let c = 0, d = e.width * s; c < e.width; c++, d++)
    if (s > 0 && s < e.height && e.map[d] == e.map[d - e.width]) { const f = e.map[d],
        h = r.nodeAt(f).attrs;
      t.setNodeMarkup(n + f, null, { ...h, rowspan: h.rowspan + 1 }), c += h.colspan - 1 } else { var a; const f = l == null ? ut(r.type.schema).cell : (a = r.nodeAt(e.map[d + l * e.width])) === null || a === void 0 ? void 0 : a.type,
        h = f?.createAndFill();
      h && o.push(h) } return t.insert(i, ut(r.type.schema).row.create(null, o)), t }

function HS(t, e) { if (!$t(t)) return !1; if (e) { const n = Bt(t);
    e(Gp(t.tr, n, n.top)) } return !0 }

function WS(t, e) { if (!$t(t)) return !1; if (e) { const n = Bt(t);
    e(Gp(t.tr, n, n.bottom)) } return !0 }

function VS(t, { map: e, table: n, tableStart: r }, s) { let i = 0; for (let c = 0; c < s; c++) i += n.child(c).nodeSize; const o = i + n.child(s).nodeSize,
    l = t.mapping.maps.length;
  t.delete(i + r, o + r); const a = new Set; for (let c = 0, d = s * e.width; c < e.width; c++, d++) { const f = e.map[d]; if (!a.has(f)) { if (a.add(f), s > 0 && f == e.map[d - e.width]) { const h = n.nodeAt(f).attrs;
        t.setNodeMarkup(t.mapping.slice(l).map(f + r), null, { ...h, rowspan: h.rowspan - 1 }), c += h.colspan - 1 } else if (s < e.height && f == e.map[d + e.width]) { const h = n.nodeAt(f),
          p = h.attrs,
          m = h.type.create({ ...p, rowspan: h.attrs.rowspan - 1 }, h.content),
          b = e.positionAt(s + 1, c, n);
        t.insert(t.mapping.slice(l).map(r + b), m), c += p.colspan - 1 } } } }

function _S(t, e) { if (!$t(t)) return !1; if (e) { const n = Bt(t),
      r = t.tr; if (n.top == 0 && n.bottom == n.map.height) return !1; for (let s = n.bottom - 1; VS(r, n, s), s != n.top; s--) { const i = n.tableStart ? r.doc.nodeAt(n.tableStart - 1) : r.doc; if (!i) throw new RangeError("No table found");
      n.table = i, n.map = Le.get(n.table) } e(r) } return !0 }

function tu(t) { const e = t.content; return e.childCount == 1 && e.child(0).isTextblock && e.child(0).childCount == 0 }

function US({ width: t, height: e, map: n }, r) { let s = r.top * t + r.left,
    i = s,
    o = (r.bottom - 1) * t + r.left,
    l = s + (r.right - r.left - 1); for (let a = r.top; a < r.bottom; a++) { if (r.left > 0 && n[i] == n[i - 1] || r.right < t && n[l] == n[l + 1]) return !0;
    i += t, l += t } for (let a = r.left; a < r.right; a++) { if (r.top > 0 && n[s] == n[s - t] || r.bottom < e && n[o] == n[o + t]) return !0;
    s++, o++ } return !1 }

function nu(t, e) { const n = t.selection; if (!(n instanceof le) || n.$anchorCell.pos == n.$headCell.pos) return !1; const r = Bt(t),
    { map: s } = r; if (US(s, r)) return !1; if (e) { const i = t.tr,
      o = {}; let l = A.empty,
      a, c; for (let d = r.top; d < r.bottom; d++)
      for (let f = r.left; f < r.right; f++) { const h = s.map[d * s.width + f],
          p = r.table.nodeAt(h); if (!(o[h] || !p))
          if (o[h] = !0, a == null) a = h, c = p;
          else { tu(p) || (l = l.append(p.content)); const m = i.mapping.map(h + r.tableStart);
            i.delete(m, m + p.nodeSize) } }
    if (a == null || c == null) return !0; if (i.setNodeMarkup(a + r.tableStart, null, { ..._p(c.attrs, c.attrs.colspan, r.right - r.left - c.attrs.colspan), rowspan: r.bottom - r.top }), l.size > 0) { const d = a + 1 + c.content.size,
        f = tu(c) ? a + 1 : d;
      i.replaceWith(f + r.tableStart, d + r.tableStart, l) } i.setSelection(new le(i.doc.resolve(a + r.tableStart))), e(i) } return !0 }

function ru(t, e) { const n = ut(t.schema); return KS(({ node: r }) => n[r.type.spec.tableRole])(t, e) }

function KS(t) { return (e, n) => { const r = e.selection; let s, i; if (r instanceof le) { if (r.$anchorCell.pos != r.$headCell.pos) return !1;
      s = r.$anchorCell.nodeAfter, i = r.$anchorCell.pos } else { var o; if (s = MS(r.$from), !s) return !1;
      i = (o = Ln(r.$from)) === null || o === void 0 ? void 0 : o.pos } if (s == null || i == null || s.attrs.colspan == 1 && s.attrs.rowspan == 1) return !1; if (n) { let l = s.attrs; const a = [],
        c = l.colwidth;
      l.rowspan > 1 && (l = { ...l, rowspan: 1 }), l.colspan > 1 && (l = { ...l, colspan: 1 }); const d = Bt(e),
        f = e.tr; for (let p = 0; p < d.right - d.left; p++) a.push(c ? { ...l, colwidth: c && c[p] ? [c[p]] : null } : l); let h; for (let p = d.top; p < d.bottom; p++) { let m = d.map.positionAt(p, d.left, d.table);
        p == d.top && (m += s.nodeSize); for (let b = d.left, g = 0; b < d.right; b++, g++) b == d.left && p == d.top || f.insert(h = f.mapping.map(m + d.tableStart, 1), t({ node: s, row: p, col: b }).createAndFill(a[g])) } f.setNodeMarkup(i, t({ node: s, row: d.top, col: d.left }), a[0]), r instanceof le && f.setSelection(new le(f.doc.resolve(r.$anchorCell.pos), h ? f.doc.resolve(h) : void 0)), n(f) } return !0 } }

function qS(t, e) { return function(n, r) { if (!$t(n)) return !1; const s = $o(n); if (s.nodeAfter.attrs[t] === e) return !1; if (r) { const i = n.tr;
      n.selection instanceof le ? n.selection.forEachCell((o, l) => { o.attrs[t] !== e && i.setNodeMarkup(l, null, { ...o.attrs, [t]: e }) }) : i.setNodeMarkup(s.pos, null, { ...s.nodeAfter.attrs, [t]: e }), r(i) } return !0 } }

function JS(t) { return function(e, n) { if (!$t(e)) return !1; if (n) { const r = ut(e.schema),
        s = Bt(e),
        i = e.tr,
        o = s.map.cellsInRect(t == "column" ? { left: s.left, top: 0, right: s.right, bottom: s.map.height } : t == "row" ? { left: 0, top: s.top, right: s.map.width, bottom: s.bottom } : s),
        l = o.map(a => s.table.nodeAt(a)); for (let a = 0; a < o.length; a++) l[a].type == r.header_cell && i.setNodeMarkup(s.tableStart + o[a], r.cell, l[a].attrs); if (i.steps.length === 0)
        for (let a = 0; a < o.length; a++) i.setNodeMarkup(s.tableStart + o[a], r.header_cell, l[a].attrs);
      n(i) } return !0 } }

function su(t, e, n) { const r = e.map.cellsInRect({ left: 0, top: 0, right: t == "row" ? e.map.width : 1, bottom: t == "column" ? e.map.height : 1 }); for (let s = 0; s < r.length; s++) { const i = e.table.nodeAt(r[s]); if (i && i.type !== n.header_cell) return !1 } return !0 }

function Os(t, e) { return e = e || { useDeprecatedLogic: !1 }, e.useDeprecatedLogic ? JS(t) : function(n, r) { if (!$t(n)) return !1; if (r) { const s = ut(n.schema),
        i = Bt(n),
        o = n.tr,
        l = su("row", i, s),
        a = su("column", i, s),
        c = (t === "column" ? l : t === "row" && a) ? 1 : 0,
        d = t == "column" ? { left: 0, top: c, right: 1, bottom: i.map.height } : t == "row" ? { left: c, top: 0, right: i.map.width, bottom: 1 } : i,
        f = t == "column" ? a ? s.cell : s.header_cell : t == "row" ? l ? s.cell : s.header_cell : s.cell;
      i.map.cellsInRect(d).forEach(h => { const p = h + i.tableStart,
          m = o.doc.nodeAt(p);
        m && o.setNodeMarkup(p, f, m.attrs) }), r(o) } return !0 } } Os("row", { useDeprecatedLogic: !0 });
Os("column", { useDeprecatedLogic: !0 });
const GS = Os("cell", { useDeprecatedLogic: !0 });

function YS(t, e) { if (e < 0) { const n = t.nodeBefore; if (n) return t.pos - n.nodeSize; for (let r = t.index(-1) - 1, s = t.before(); r >= 0; r--) { const i = t.node(-1).child(r),
        o = i.lastChild; if (o) return s - 1 - o.nodeSize;
      s -= i.nodeSize } } else { if (t.index() < t.parent.childCount - 1) return t.pos + t.nodeAfter.nodeSize; const n = t.node(-1); for (let r = t.indexAfter(-1), s = t.after(); r < n.childCount; r++) { const i = n.child(r); if (i.childCount) return s + 1;
      s += i.nodeSize } } return null }

function iu(t) { return function(e, n) { if (!$t(e)) return !1; const r = YS($o(e), t); if (r == null) return !1; if (n) { const s = e.doc.resolve(r);
      n(e.tr.setSelection(z.between(s, AS(s))).scrollIntoView()) } return !0 } }

function XS(t, e) { const n = t.selection.$anchor; for (let r = n.depth; r > 0; r--)
    if (n.node(r).type.spec.tableRole == "table") return e && e(t.tr.delete(n.before(r), n.after(r)).scrollIntoView()), !0; return !1 }

function ti(t, e) { const n = t.selection; if (!(n instanceof le)) return !1; if (e) { const r = t.tr,
      s = ut(t.schema).cell.createAndFill().content;
    n.forEachCell((i, o) => { i.content.eq(s) || r.replace(r.mapping.map(o + 1), r.mapping.map(o + i.nodeSize - 1), new $(s, 0, 0)) }), r.docChanged && e(r) } return !0 }

function ZS(t) { if (t.size === 0) return null; let { content: e, openStart: n, openEnd: r } = t; for (; e.childCount == 1 && (n > 0 && r > 0 || e.child(0).type.spec.tableRole == "table");) n--, r--, e = e.child(0).content; const s = e.child(0),
    i = s.type.spec.tableRole,
    o = s.type.schema,
    l = []; if (i == "row")
    for (let a = 0; a < e.childCount; a++) { let c = e.child(a).content; const d = a ? 0 : Math.max(0, n - 1),
        f = a < e.childCount - 1 ? 0 : Math.max(0, r - 1);
      (d || f) && (c = oa(ut(o).row, new $(c, d, f)).content), l.push(c) } else if (i == "cell" || i == "header_cell") l.push(n || r ? oa(ut(o).row, new $(e, n, r)).content : e);
    else return null; return QS(o, l) }

function QS(t, e) { const n = []; for (let s = 0; s < e.length; s++) { const i = e[s]; for (let o = i.childCount - 1; o >= 0; o--) { const { rowspan: l, colspan: a } = i.child(o).attrs; for (let c = s; c < s + l; c++) n[c] = (n[c] || 0) + a } } let r = 0; for (let s = 0; s < n.length; s++) r = Math.max(r, n[s]); for (let s = 0; s < n.length; s++)
    if (s >= e.length && e.push(A.empty), n[s] < r) { const i = ut(t).cell.createAndFill(),
        o = []; for (let l = n[s]; l < r; l++) o.push(i);
      e[s] = e[s].append(A.from(o)) } return { height: e.length, width: r, rows: e } }

function oa(t, e) { const n = t.createAndFill(); return new Ba(n).replace(0, n.content.size, e).doc }

function eC({ width: t, height: e, rows: n }, r, s) { if (t != r) { const i = [],
      o = []; for (let l = 0; l < n.length; l++) { const a = n[l],
        c = []; for (let d = i[l] || 0, f = 0; d < r; f++) { let h = a.child(f % a.childCount);
        d + h.attrs.colspan > r && (h = h.type.createChecked(ur(h.attrs, h.attrs.colspan, d + h.attrs.colspan - r), h.content)), c.push(h), d += h.attrs.colspan; for (let p = 1; p < h.attrs.rowspan; p++) i[l + p] = (i[l + p] || 0) + h.attrs.colspan } o.push(A.from(c)) } n = o, t = r } if (e != s) { const i = []; for (let o = 0, l = 0; o < s; o++, l++) { const a = [],
        c = n[l % e]; for (let d = 0; d < c.childCount; d++) { let f = c.child(d);
        o + f.attrs.rowspan > s && (f = f.type.create({ ...f.attrs, rowspan: Math.max(1, s - f.attrs.rowspan) }, f.content)), a.push(f) } i.push(A.from(a)) } n = i, e = s } return { width: t, height: e, rows: n } }

function tC(t, e, n, r, s, i, o) { const l = t.doc.type.schema,
    a = ut(l); let c, d; if (s > e.width)
    for (let f = 0, h = 0; f < e.height; f++) { const p = n.child(f);
      h += p.nodeSize; const m = []; let b;
      p.lastChild == null || p.lastChild.type == a.cell ? b = c || (c = a.cell.createAndFill()) : b = d || (d = a.header_cell.createAndFill()); for (let g = e.width; g < s; g++) m.push(b);
      t.insert(t.mapping.slice(o).map(h - 1 + r), m) }
  if (i > e.height) { const f = []; for (let m = 0, b = (e.height - 1) * e.width; m < Math.max(e.width, s); m++) { const g = m >= e.width ? !1 : n.nodeAt(e.map[b + m]).type == a.header_cell;
      f.push(g ? d || (d = a.header_cell.createAndFill()) : c || (c = a.cell.createAndFill())) } const h = a.row.create(null, A.from(f)),
      p = []; for (let m = e.height; m < i; m++) p.push(h);
    t.insert(t.mapping.slice(o).map(r + n.nodeSize - 2), p) } return !!(c || d) }

function ou(t, e, n, r, s, i, o, l) { if (o == 0 || o == e.height) return !1; let a = !1; for (let c = s; c < i; c++) { const d = o * e.width + c,
      f = e.map[d]; if (e.map[d - e.width] == f) { a = !0; const h = n.nodeAt(f),
        { top: p, left: m } = e.findCell(f);
      t.setNodeMarkup(t.mapping.slice(l).map(f + r), null, { ...h.attrs, rowspan: o - p }), t.insert(t.mapping.slice(l).map(e.positionAt(o, m, n)), h.type.createAndFill({ ...h.attrs, rowspan: p + h.attrs.rowspan - o })), c += h.attrs.colspan - 1 } } return a }

function lu(t, e, n, r, s, i, o, l) { if (o == 0 || o == e.width) return !1; let a = !1; for (let c = s; c < i; c++) { const d = c * e.width + o,
      f = e.map[d]; if (e.map[d - 1] == f) { a = !0; const h = n.nodeAt(f),
        p = e.colCount(f),
        m = t.mapping.slice(l).map(f + r);
      t.setNodeMarkup(m, null, ur(h.attrs, o - p, h.attrs.colspan - (o - p))), t.insert(m + h.nodeSize, h.type.createAndFill(ur(h.attrs, 0, o - p))), c += h.attrs.rowspan - 1 } } return a }

function au(t, e, n, r, s) { let i = n ? t.doc.nodeAt(n - 1) : t.doc; if (!i) throw new Error("No table found"); let o = Le.get(i); const { top: l, left: a } = r, c = a + s.width, d = l + s.height, f = t.tr; let h = 0;

  function p() { if (i = n ? f.doc.nodeAt(n - 1) : f.doc, !i) throw new Error("No table found");
    o = Le.get(i), h = f.mapping.maps.length } tC(f, o, i, n, c, d, h) && p(), ou(f, o, i, n, a, c, l, h) && p(), ou(f, o, i, n, a, c, d, h) && p(), lu(f, o, i, n, l, d, a, h) && p(), lu(f, o, i, n, l, d, c, h) && p(); for (let m = l; m < d; m++) { const b = o.positionAt(m, a, i),
      g = o.positionAt(m, c, i);
    f.replace(f.mapping.slice(h).map(b + n), f.mapping.slice(h).map(g + n), new $(s.rows[m - l], 0, 0)) } p(), f.setSelection(new le(f.doc.resolve(n + o.positionAt(l, a, i)), f.doc.resolve(n + o.positionAt(d - 1, c - 1, i)))), e(f) }
const nC = ec({ ArrowLeft: ni("horiz", -1), ArrowRight: ni("horiz", 1), ArrowUp: ni("vert", -1), ArrowDown: ni("vert", 1), "Shift-ArrowLeft": ri("horiz", -1), "Shift-ArrowRight": ri("horiz", 1), "Shift-ArrowUp": ri("vert", -1), "Shift-ArrowDown": ri("vert", 1), Backspace: ti, "Mod-Backspace": ti, Delete: ti, "Mod-Delete": ti });

function ki(t, e, n) { return n.eq(t.selection) ? !1 : (e && e(t.tr.setSelection(n).scrollIntoView()), !0) }

function ni(t, e) { return (n, r, s) => { if (!s) return !1; const i = n.selection; if (i instanceof le) return ki(n, r, G.near(i.$headCell, e)); if (t != "horiz" && !i.empty) return !1; const o = Yp(s, t, e); if (o == null) return !1; if (t == "horiz") return ki(n, r, G.near(n.doc.resolve(i.head + e), e)); { const l = n.doc.resolve(o),
        a = Vp(l, t, e); let c; return a ? c = G.near(a, 1) : e < 0 ? c = G.near(n.doc.resolve(l.before(-1)), -1) : c = G.near(n.doc.resolve(l.after(-1)), 1), ki(n, r, c) } } }

function ri(t, e) { return (n, r, s) => { if (!s) return !1; const i = n.selection; let o; if (i instanceof le) o = i;
    else { const a = Yp(s, t, e); if (a == null) return !1;
      o = new le(n.doc.resolve(a)) } const l = Vp(o.$headCell, t, e); return l ? ki(n, r, new le(o.$anchorCell, l)) : !1 } }

function rC(t, e) { const n = t.state.doc,
    r = Ln(n.resolve(e)); return r ? (t.dispatch(t.state.tr.setSelection(new le(r))), !0) : !1 }

function sC(t, e, n) { if (!$t(t.state)) return !1; let r = ZS(n); const s = t.state.selection; if (s instanceof le) { r || (r = { width: 1, height: 1, rows: [A.from(oa(ut(t.state.schema).cell, n))] }); const i = s.$anchorCell.node(-1),
      o = s.$anchorCell.start(-1),
      l = Le.get(i).rectBetween(s.$anchorCell.pos - o, s.$headCell.pos - o); return r = eC(r, l.right - l.left, l.bottom - l.top), au(t.state, t.dispatch, o, l, r), !0 } else if (r) { const i = $o(t.state),
      o = i.start(-1); return au(t.state, t.dispatch, o, Le.get(i.node(-1)).findCell(i.pos - o), r), !0 } else return !1 }

function iC(t, e) { var n; if (e.button != 0 || e.ctrlKey || e.metaKey) return; const r = cu(t, e.target); let s; if (e.shiftKey && t.state.selection instanceof le) i(t.state.selection.$anchorCell, e), e.preventDefault();
  else if (e.shiftKey && r && (s = Ln(t.state.selection.$anchor)) != null && ((n = pl(t, e)) === null || n === void 0 ? void 0 : n.pos) != s.pos) i(s, e), e.preventDefault();
  else if (!r) return;

  function i(a, c) { let d = pl(t, c); const f = Sn.getState(t.state) == null; if (!d || !oc(a, d))
      if (f) d = a;
      else return; const h = new le(a, d); if (f || !t.state.selection.eq(h)) { const p = t.state.tr.setSelection(h);
      f && p.setMeta(Sn, a.pos), t.dispatch(p) } }

  function o() { t.root.removeEventListener("mouseup", o), t.root.removeEventListener("dragstart", o), t.root.removeEventListener("mousemove", l), Sn.getState(t.state) != null && t.dispatch(t.state.tr.setMeta(Sn, -1)) }

  function l(a) { const c = a,
      d = Sn.getState(t.state); let f; if (d != null) f = t.state.doc.resolve(d);
    else if (cu(t, c.target) != r && (f = pl(t, e), !f)) return o();
    f && i(f, c) } t.root.addEventListener("mouseup", o), t.root.addEventListener("dragstart", o), t.root.addEventListener("mousemove", l) }

function Yp(t, e, n) { if (!(t.state.selection instanceof z)) return null; const { $head: r } = t.state.selection; for (let s = r.depth - 1; s >= 0; s--) { const i = r.node(s); if ((n < 0 ? r.index(s) : r.indexAfter(s)) != (n < 0 ? 0 : i.childCount)) return null; if (i.type.spec.tableRole == "cell" || i.type.spec.tableRole == "header_cell") { const o = r.before(s),
        l = e == "vert" ? n > 0 ? "down" : "up" : n > 0 ? "right" : "left"; return t.endOfTextblock(l) ? o : null } } return null }

function cu(t, e) { for (; e && e != t.dom; e = e.parentNode)
    if (e.nodeName == "TD" || e.nodeName == "TH") return e; return null }

function pl(t, e) { const n = t.posAtCoords({ left: e.clientX, top: e.clientY }); if (!n) return null; let { inside: r, pos: s } = n; return r >= 0 && Ln(t.state.doc.resolve(r)) || Ln(t.state.doc.resolve(s)) }
var oC = class { constructor(e, n) { this.node = e, this.defaultCellMinWidth = n, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.table.style.setProperty("--default-cell-min-width", `${n}px`), this.colgroup = this.table.appendChild(document.createElement("colgroup")), la(e, this.colgroup, this.table, n), this.contentDOM = this.table.appendChild(document.createElement("tbody")) } update(e) { return e.type != this.node.type ? !1 : (this.node = e, la(e, this.colgroup, this.table, this.defaultCellMinWidth), !0) } ignoreMutation(e) { return e.type == "attributes" && (e.target == this.table || this.colgroup.contains(e.target)) } };

function la(t, e, n, r, s, i) { let o = 0,
    l = !0,
    a = e.firstChild; const c = t.firstChild; if (c) { for (let f = 0, h = 0; f < c.childCount; f++) { const { colspan: p, colwidth: m } = c.child(f).attrs; for (let b = 0; b < p; b++, h++) { const g = s == h ? i : m && m[b],
          x = g ? g + "px" : ""; if (o += g || r, g || (l = !1), a) a.style.width != x && (a.style.width = x), a = a.nextSibling;
        else { const C = document.createElement("col");
          C.style.width = x, e.appendChild(C) } } } for (; a;) { var d; const f = a.nextSibling;
      (d = a.parentNode) === null || d === void 0 || d.removeChild(a), a = f } l ? (n.style.width = o + "px", n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = o + "px") } }
const Ct = new ye("tableColumnResizing");

function lC({ handleWidth: t = 5, cellMinWidth: e = 25, defaultCellMinWidth: n = 100, View: r = oC, lastColumnResizable: s = !0 } = {}) { const i = new ae({ key: Ct, state: { init(o, l) { var a; const c = (a = i.spec) === null || a === void 0 || (a = a.props) === null || a === void 0 ? void 0 : a.nodeViews,
          d = ut(l.schema).table.name; return r && c && (c[d] = (f, h) => new r(f, n, h)), new aC(-1, !1) }, apply(o, l) { return l.apply(o) } }, props: { attributes: o => { const l = Ct.getState(o); return l && l.activeHandle > -1 ? { class: "resize-cursor" } : {} }, handleDOMEvents: { mousemove: (o, l) => { cC(o, l, t, s) }, mouseleave: o => { dC(o) }, mousedown: (o, l) => { uC(o, l, e, n) } }, decorations: o => { const l = Ct.getState(o); if (l && l.activeHandle > -1) return gC(o, l.activeHandle) }, nodeViews: {} } }); return i }
var aC = class Si { constructor(e, n) { this.activeHandle = e, this.dragging = n } apply(e) { const n = this,
      r = e.getMeta(Ct); if (r && r.setHandle != null) return new Si(r.setHandle, !1); if (r && r.setDragging !== void 0) return new Si(n.activeHandle, r.setDragging); if (n.activeHandle > -1 && e.docChanged) { let s = e.mapping.map(n.activeHandle, -1); return ia(e.doc.resolve(s)) || (s = -1), new Si(s, n.dragging) } return n } };

function cC(t, e, n, r) { if (!t.editable) return; const s = Ct.getState(t.state); if (s && !s.dragging) { const i = hC(e.target); let o = -1; if (i) { const { left: l, right: a } = i.getBoundingClientRect();
      e.clientX - l <= n ? o = du(t, e, "left", n) : a - e.clientX <= n && (o = du(t, e, "right", n)) } if (o != s.activeHandle) { if (!r && o !== -1) { const l = t.state.doc.resolve(o),
          a = l.node(-1),
          c = Le.get(a),
          d = l.start(-1); if (c.colCount(l.pos - d) + l.nodeAfter.attrs.colspan - 1 == c.width - 1) return } Xp(t, o) } } }

function dC(t) { if (!t.editable) return; const e = Ct.getState(t.state);
  e && e.activeHandle > -1 && !e.dragging && Xp(t, -1) }

function uC(t, e, n, r) { var s; if (!t.editable) return !1; const i = (s = t.dom.ownerDocument.defaultView) !== null && s !== void 0 ? s : window,
    o = Ct.getState(t.state); if (!o || o.activeHandle == -1 || o.dragging) return !1; const l = t.state.doc.nodeAt(o.activeHandle),
    a = fC(t, o.activeHandle, l.attrs);
  t.dispatch(t.state.tr.setMeta(Ct, { setDragging: { startX: e.clientX, startWidth: a } }));

  function c(f) { i.removeEventListener("mouseup", c), i.removeEventListener("mousemove", d); const h = Ct.getState(t.state);
    h?.dragging && (pC(t, h.activeHandle, uu(h.dragging, f, n)), t.dispatch(t.state.tr.setMeta(Ct, { setDragging: null }))) }

  function d(f) { if (!f.which) return c(f); const h = Ct.getState(t.state); if (h && h.dragging) { const p = uu(h.dragging, f, n);
      fu(t, h.activeHandle, p, r) } } return fu(t, o.activeHandle, a, r), i.addEventListener("mouseup", c), i.addEventListener("mousemove", d), e.preventDefault(), !0 }

function fC(t, e, { colspan: n, colwidth: r }) { const s = r && r[r.length - 1]; if (s) return s; const i = t.domAtPos(e); let o = i.node.childNodes[i.offset].offsetWidth,
    l = n; if (r)
    for (let a = 0; a < n; a++) r[a] && (o -= r[a], l--); return o / l }

function hC(t) { for (; t && t.nodeName != "TD" && t.nodeName != "TH";) t = t.classList && t.classList.contains("ProseMirror") ? null : t.parentNode; return t }

function du(t, e, n, r) { const s = n == "right" ? -r : r,
    i = t.posAtCoords({ left: e.clientX + s, top: e.clientY }); if (!i) return -1; const { pos: o } = i, l = Ln(t.state.doc.resolve(o)); if (!l) return -1; if (n == "right") return l.pos; const a = Le.get(l.node(-1)),
    c = l.start(-1),
    d = a.map.indexOf(l.pos - c); return d % a.width == 0 ? -1 : c + a.map[d - 1] }

function uu(t, e, n) { const r = e.clientX - t.startX; return Math.max(n, t.startWidth + r) }

function Xp(t, e) { t.dispatch(t.state.tr.setMeta(Ct, { setHandle: e })) }

function pC(t, e, n) { const r = t.state.doc.resolve(e),
    s = r.node(-1),
    i = Le.get(s),
    o = r.start(-1),
    l = i.colCount(r.pos - o) + r.nodeAfter.attrs.colspan - 1,
    a = t.state.tr; for (let c = 0; c < i.height; c++) { const d = c * i.width + l; if (c && i.map[d] == i.map[d - i.width]) continue; const f = i.map[d],
      h = s.nodeAt(f).attrs,
      p = h.colspan == 1 ? 0 : l - i.colCount(f); if (h.colwidth && h.colwidth[p] == n) continue; const m = h.colwidth ? h.colwidth.slice() : mC(h.colspan);
    m[p] = n, a.setNodeMarkup(o + f, null, { ...h, colwidth: m }) } a.docChanged && t.dispatch(a) }

function fu(t, e, n, r) { const s = t.state.doc.resolve(e),
    i = s.node(-1),
    o = s.start(-1),
    l = Le.get(i).colCount(s.pos - o) + s.nodeAfter.attrs.colspan - 1; let a = t.domAtPos(s.start(-1)).node; for (; a && a.nodeName != "TABLE";) a = a.parentNode;
  a && la(i, a.firstChild, a, r, l, n) }

function mC(t) { return Array(t).fill(0) }

function gC(t, e) { const n = [],
    r = t.doc.resolve(e),
    s = r.node(-1); if (!s) return re.empty; const i = Le.get(s),
    o = r.start(-1),
    l = i.colCount(r.pos - o) + r.nodeAfter.attrs.colspan - 1; for (let c = 0; c < i.height; c++) { const d = l + c * i.width; if ((l == i.width - 1 || i.map[d] != i.map[d + 1]) && (c == 0 || i.map[d] != i.map[d - i.width])) { var a; const f = i.map[d],
        h = o + f + s.nodeAt(f).nodeSize - 1,
        p = document.createElement("div");
      p.className = "column-resize-handle", !((a = Ct.getState(t)) === null || a === void 0) && a.dragging && n.push(De.node(o + f, o + f + s.nodeAt(f).nodeSize, { class: "column-resize-dragging" })), n.push(De.widget(h, p)) } } return re.create(t.doc, n) }

function bC({ allowTableNodeSelection: t = !1 } = {}) { return new ae({ key: Sn, state: { init() { return null }, apply(e, n) { const r = e.getMeta(Sn); if (r != null) return r == -1 ? null : r; if (n == null || !e.docChanged) return n; const { deleted: s, pos: i } = e.mapping.mapResult(n); return s ? null : i } }, props: { decorations: jS, handleDOMEvents: { mousedown: iC }, createSelectionBetween(e) { return Sn.getState(e.state) != null ? e.state.selection : null }, handleTripleClick: rC, handleKeyDown: nC, handlePaste: sC }, appendTransaction(e, n, r) { return LS(r, qp(r, n), t) } }) }

function Rs(t) { return t === "left" || t === "right" || t === "center" ? t : null }

function yC(t) { const e = (t.style.textAlign || "").trim().toLowerCase(),
    n = (t.getAttribute("align") || "").trim().toLowerCase(); return Rs(e || n) }

function xC(t) { return Rs(t?.align) }

function Zp() { return { default: null, parseHTML: t => yC(t), renderHTML: t => { const e = Rs(t.align); return Pn(e) ? { style: `text-align: ${e}` } : {} } } }

function kC(t) { var e; const n = t.parentElement,
    r = t.closest("table"); if (!n || !r) return null; const s = Array.from(n.children).indexOf(t),
    i = (e = r.querySelectorAll("colgroup > col")[s]) === null || e === void 0 ? void 0 : e.getAttribute("width"); return i ? [parseInt(i, 10)] : null }

function Qp(t) { const e = t.getAttribute("colwidth"); return e ? e.split(",").map(n => parseInt(n, 10)) : kC(t) }
const SC = /[ \t\r\n\f]+/g;

function em(t) { var e; return t.children.length > 0 ? !1 : ((e = t.textContent) !== null && e !== void 0 ? e : "").replace(SC, "") === "" }

function tm(t) { const e = t.createAndFill(); if (!e) throw new Error(`[tiptap error]: "${t.name}" has no default content to backfill.`); return e.content }

function Bi(t, e, n) { if (!(n in e)) return; const r = e[n];
  (r === 1 || r === "1" || r === null || r === void 0) && delete t[n] }
const CC = it.create({ name: "tableCell", addOptions() { return { HTMLAttributes: {} } }, content: "block+", addAttributes() { return { colspan: { default: 1 }, rowspan: { default: 1 }, colwidth: { default: null, parseHTML: Qp }, align: Zp() } }, tableRole: "cell", isolating: !0, parseHTML() { return [{ tag: "td", getAttrs: t => em(t) ? {} : !1, getContent: (t, e) => tm(e.nodes[this.name]) }, { tag: "td" }] }, renderHTML({ HTMLAttributes: t }) { const e = pe(this.options.HTMLAttributes, t); return Bi(e, t, "colspan"), Bi(e, t, "rowspan"), ["td", e, 0] } }),
  wC = it.create({ name: "tableHeader", addOptions() { return { HTMLAttributes: {} } }, content: "block+", addAttributes() { return { colspan: { default: 1 }, rowspan: { default: 1 }, colwidth: { default: null, parseHTML: Qp }, align: Zp() } }, tableRole: "header_cell", isolating: !0, parseHTML() { return [{ tag: "th", getAttrs: t => em(t) ? {} : !1, getContent: (t, e) => tm(e.nodes[this.name]) }, { tag: "th" }] }, renderHTML({ HTMLAttributes: t }) { const e = pe(this.options.HTMLAttributes, t); return Bi(e, t, "colspan"), Bi(e, t, "rowspan"), ["th", e, 0] } }),
  vC = it.create({ name: "tableRow", addOptions() { return { HTMLAttributes: {} } }, content: "(tableCell | tableHeader)*", tableRole: "row", parseHTML() { return [{ tag: "tr" }] }, renderHTML({ HTMLAttributes: t }) { return ["tr", pe(this.options.HTMLAttributes, t), 0] } });

function aa(t, e) { return e ? ["width", `${Math.max(e,t)}px`] : ["min-width", `${t}px`] }

function hu(t, e, n, r, s, i) { let o = 0,
    l = !0,
    a = e.firstChild; const c = t.firstChild; if (c !== null)
    for (let h = 0, p = 0; h < c.childCount; h += 1) { const { colspan: m, colwidth: b } = c.child(h).attrs; for (let g = 0; g < m; g += 1, p += 1) { const x = s === p ? i : b && b[g],
          C = x ? `${x}px` : ""; if (o += x || r, x || (l = !1), a) { if (a.style.width !== C) { const [T, M] = aa(r, x);
            a.style.setProperty(T, M) } a = a.nextSibling } else { const T = document.createElement("col"),
            [M, N] = aa(r, x);
          T.style.setProperty(M, N), e.appendChild(T) } } }
  for (; a;) { var d; const h = a.nextSibling;
    (d = a.parentNode) === null || d === void 0 || d.removeChild(a), a = h } const f = t.attrs.style && typeof t.attrs.style == "string" && /\bwidth\s*:/i.test(t.attrs.style);
  l && !f ? (n.style.width = `${o}px`, n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = `${o}px`) }
var MC = class { constructor(t, e, n, r = {}) { this.node = t, this.cellMinWidth = e, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")); for (const [s, i] of Object.entries(r)) i != null && (s === "style" ? this.table.style.cssText = String(i) : this.table.setAttribute(s, String(i)));
    t.attrs.style && (this.table.style.cssText = t.attrs.style), this.colgroup = this.table.appendChild(document.createElement("colgroup")), hu(t, this.colgroup, this.table, e), this.contentDOM = this.table.appendChild(document.createElement("tbody")) } update(t) { return t.type !== this.node.type ? !1 : (this.node = t, hu(t, this.colgroup, this.table, this.cellMinWidth), !0) } ignoreMutation(t) { const e = t.target,
      n = this.dom.contains(e),
      r = this.contentDOM.contains(e); return !!(n && !r && (t.type === "attributes" || t.type === "childList" || t.type === "characterData")) } };

function TC(t, e, n, r) { let s = 0,
    i = !0; const o = [],
    l = t.firstChild; if (!l) return {}; for (let d = 0, f = 0; d < l.childCount; d += 1) { const { colspan: h, colwidth: p } = l.child(d).attrs; for (let m = 0; m < h; m += 1, f += 1) { const b = n === f ? r : p && p[m];
      s += b || e, b || (i = !1); const [g, x] = aa(e, b);
      o.push(["col", { style: `${g}: ${x}` }]) } } const a = i ? `${s}px` : "",
    c = i ? "" : `${s}px`; return { colgroup: ["colgroup", {}, ...o], tableWidth: a, tableMinWidth: c } }

function pu(t, e) { return t.createAndFill() }

function AC(t) { if (t.cached.tableNodeTypes) return t.cached.tableNodeTypes; const e = {}; return Object.keys(t.nodes).forEach(n => { const r = t.nodes[n];
    r.spec.tableRole && (e[r.spec.tableRole] = r) }), t.cached.tableNodeTypes = e, e }

function NC(t, e, n, r, s) { const i = AC(t),
    o = [],
    l = []; for (let c = 0; c < n; c += 1) { const d = pu(i.cell); if (d && l.push(d), r) { const f = pu(i.header_cell);
      f && o.push(f) } } const a = []; for (let c = 0; c < e; c += 1) a.push(i.row.createChecked(null, r && c === 0 ? o : l)); return i.table.createChecked(null, a) }

function nm(t) { return t instanceof le }
const si = ({ editor: t }) => { const { selection: e } = t.state; if (!nm(e)) return !1; let n = 0; const r = Es(e.ranges[0].$from, s => s.type.name === "table"); return r?.node.descendants(s => { if (s.type.name === "table") return !1;
    ["tableCell", "tableHeader"].includes(s.type.name) && (n += 1) }), n !== e.ranges.length ? !1 : (t.commands.deleteTable(), !0) };

function mu(t, e) { const n = t.mapping.map(e),
    r = Es(t.selection.$from, o => o.type.name === "table"); if (r?.pos === n) return; const s = t.doc.nodeAt(n); if (!s) return; const i = n + s.nodeSize - 1;
  t.setSelection(z.near(t.doc.resolve(i), -1)) }

function EC(t) { let e = "",
    n = 0; for (; n < t.length;) { if (t[n] === "\\" && n + 1 < t.length) { e += t[n] + t[n + 1], n += 2; continue } if (t[n] !== "`") { e += t[n++]; continue } let r = 0; for (; n + r < t.length && t[n + r] === "`";) r += 1; let s = n + r,
      i = !1; for (; s < t.length;) { if (t[s] !== "`") { s += 1; continue } let o = 0; for (; s + o < t.length && t[s + o] === "`";) o += 1; if (o === r) { const l = t.slice(n + r, s);
        e += t.slice(n, n + r) + l.replace(/\\\||\|/g, a => a === "|" ? "\\|" : a) + t.slice(s, s + r), n = s + r, i = !0; break } s += o } i || (e += t.slice(n, n + r), n += r) } return e }

function jC(t) { return t.split(`
`).map(e => !e.includes("|") || !e.includes("`") ? e : EC(e)).join(`
`) }

function OC(t) { return (t || "").replaceAll("", " ").replace(/\s+/g, " ").trim() }

function gu(t, e) { return e ? t.split(e).join(`
`) : t }

function RC(t) { return t.replace(/\\.|\|/g, e => e === "|" ? "\\|" : e) }

function LC(t, e, n = {}) { if (!t || !t.content || t.content.length === 0) return ""; const r = [];
  t.content.forEach(h => { const p = [];
    h.content && h.content.forEach(m => { let b = "";
      m.content && Array.isArray(m.content) && m.content.length > 1 ? b = m.content.map(T => gu(e.renderChildren(T), n.cellLineSeparator)).join(`
`) : b = gu(m.content ? e.renderChildren(m.content) : "", n.cellLineSeparator); const g = RC(OC(b.replace(/[ \t]*\r?\n[ \t]*/g, "<br>"))),
        x = m.type === "tableHeader",
        C = xC(m.attrs);
      p.push({ text: g, isHeader: x, align: C }) }), r.push(p) }); const s = r.reduce((h, p) => Math.max(h, p.length), 0); if (s === 0) return ""; const i = Array.from({ length: s }).fill(0);
  r.forEach(h => { for (let m = 0; m < s; m += 1) { var p; const b = (((p = h[m]) === null || p === void 0 ? void 0 : p.text) || "").length;
      b > i[m] && (i[m] = b), i[m] < 3 && (i[m] = 3) } }); const o = (h, p) => h + " ".repeat(Math.max(0, p - h.length)),
    l = r[0],
    a = l.some(h => h.isHeader),
    c = Array.from({ length: s }).fill(null);
  r.forEach(h => { for (let m = 0; m < s; m += 1) { var p;!c[m] && (!((p = h[m]) === null || p === void 0) && p.align) && (c[m] = h[m].align) } }); let d = `
`; const f = Array.from({ length: s }).map((h, p) => a && l[p] && l[p].text || ""); return d += `| ${f.map((h,p)=>o(h,i[p])).join(" | ")} |
`, d += `| ${i.map((h,p)=>{const m=Math.max(3,h),b=c[p];return b==="left"?`:${"-".repeat(m)}`:b==="right"?`${"-".repeat(m)}:`:b==="center"?`:${"-".repeat(m)}:`:"-".repeat(m)}).join(" | ")} |
`, (a ? r.slice(1) : r).forEach(h => { d += `| ${Array.from({length:s}).fill(0).map((p,m)=>o(h[m]&&h[m].text||"",i[m])).join(" | ")} |
` }), d }
const DC = new ye("preserveCellSelectionOnContextMenu");

function IC(t, e) { const n = t.posAtCoords({ left: e.clientX, top: e.clientY }); if (n) return n.pos; if (!(e.target instanceof Node)) return null; try { return t.posAtDOM(e.target, 0) } catch { return null } }

function PC(t, e) { let n = !1; return t.forEachCell((r, s) => { e >= s && e < s + r.nodeSize && (n = !0) }), n }

function $C() { return new ae({ key: DC, props: { handleDOMEvents: { mousedown(t, e) { if (e.button !== 2) return !1; const { selection: n } = t.state; if (!nm(n) || n.ranges.length < 2) return !1; const r = IC(t, e); return r == null || !PC(n, r) ? !1 : (e.preventDefault(), !0) } } } }) }
const BC = it.create({ name: "table", addOptions() { return { HTMLAttributes: {}, resizable: !1, renderWrapper: !1, handleWidth: 5, cellMinWidth: 25, View: MC, lastColumnResizable: !0, allowTableNodeSelection: !1 } }, content: "tableRow+", tableRole: "table", isolating: !0, group: "block", parseHTML() { return [{ tag: "table" }] }, renderHTML({ node: t, HTMLAttributes: e }) { const { colgroup: n, tableWidth: r, tableMinWidth: s } = TC(t, this.options.cellMinWidth), i = e.style;

      function o() { return i || (r ? `width: ${r}` : `min-width: ${s}`) } const l = ["table", pe(this.options.HTMLAttributes, e, { style: o() }), n, ["tbody", 0]]; return this.options.renderWrapper ? ["div", { class: "tableWrapper" }, l] : l }, parseMarkdown: (t, e) => { const n = [],
        r = Array.isArray(t.align) ? t.align : []; if (t.header) { const s = [];
        t.header.forEach((i, o) => { var l; const a = Rs((l = r[o]) !== null && l !== void 0 ? l : i.align),
            c = a ? { align: a } : {};
          s.push(e.createNode("tableHeader", c, [{ type: "paragraph", content: e.parseInline(i.tokens) }])) }), n.push(e.createNode("tableRow", {}, s)) } return t.rows && t.rows.forEach(s => { const i = [];
        s.forEach((o, l) => { var a; const c = Rs((a = r[l]) !== null && a !== void 0 ? a : o.align),
            d = c ? { align: c } : {};
          i.push(e.createNode("tableCell", d, [{ type: "paragraph", content: e.parseInline(o.tokens) }])) }), n.push(e.createNode("tableRow", {}, i)) }), e.createNode("table", void 0, n) }, renderMarkdown: (t, e) => LC(t, e), markdownTokenizer: { name: "table", level: "block", start: t => { const e = t.split(`
`); if (e.length < 2) return -1; const n = e[1]; return !/^[ \t|:]*-[ \t|:-]*$/.test(n) || !n.includes("|") ? -1 : e[0].includes("|") ? 0 : -1 }, tokenize(t, e, n) { const r = t.indexOf(`

`),
          s = r >= 0 ? t.slice(0, r) : t,
          i = s.split(`
`); if (i.length < 2) return; const o = i[1]; if (!/^[ \t|:]*-[ \t|:-]*$/.test(o) || !o.includes("|")) return; const l = jC(s); if (l === s) return; const a = n.blockTokens(l)[0]; if (a?.type !== "table" || !a.raw) return; const c = a.raw.split(`
`).length,
          d = t.split(`
`).slice(0, c).join(`
`); return { ...a, raw: d } } }, addCommands() { return { insertTable: ({ rows: t = 3, cols: e = 3, withHeaderRow: n = !0 } = {}) => ({ tr: r, dispatch: s, editor: i }) => { const o = NC(i.schema, t, e, n); if (s) { const l = r.selection.from + 1;
            r.replaceSelectionWith(o).scrollIntoView().setSelection(z.near(r.doc.resolve(l))) } return !0 }, addColumnBefore: () => ({ state: t, dispatch: e }) => PS(t, e), addColumnAfter: () => ({ state: t, dispatch: e }) => $S(t, e), deleteColumn: () => ({ state: t, dispatch: e }) => { const n = Es(t.selection.$from, r => r.type.name === "table"); return zS(t, e && (r => { n && mu(r, n.pos), e(r) })) }, addRowBefore: () => ({ state: t, dispatch: e }) => HS(t, e), addRowAfter: () => ({ state: t, dispatch: e }) => WS(t, e), deleteRow: () => ({ state: t, dispatch: e }) => { const n = Es(t.selection.$from, r => r.type.name === "table"); return _S(t, e && (r => { n && mu(r, n.pos), e(r) })) }, deleteTable: () => ({ state: t, dispatch: e }) => XS(t, e), mergeCells: () => ({ state: t, dispatch: e }) => nu(t, e), splitCell: () => ({ state: t, dispatch: e }) => ru(t, e), toggleHeaderColumn: () => ({ state: t, dispatch: e }) => Os("column")(t, e), toggleHeaderRow: () => ({ state: t, dispatch: e }) => Os("row")(t, e), toggleHeaderCell: () => ({ state: t, dispatch: e }) => GS(t, e), mergeOrSplit: () => ({ state: t, dispatch: e }) => nu(t, e) ? !0 : ru(t, e), setCellAttribute: (t, e) => ({ state: n, dispatch: r }) => qS(t, e)(n, r), goToNextCell: () => ({ state: t, dispatch: e }) => iu(1)(t, e), goToPreviousCell: () => ({ state: t, dispatch: e }) => iu(-1)(t, e), fixTables: () => ({ state: t, dispatch: e }) => (e && qp(t), !0), setCellSelection: t => ({ tr: e, dispatch: n }) => { if (n) { const r = le.create(e.doc, t.anchorCell, t.headCell);
            e.setSelection(r) } return !0 } } }, addKeyboardShortcuts() { return { Tab: () => this.editor.commands.goToNextCell() ? !0 : this.editor.can().addRowAfter() ? this.editor.chain().addRowAfter().goToNextCell().run() : !1, "Shift-Tab": () => this.editor.commands.goToPreviousCell(), Backspace: si, "Mod-Backspace": si, Delete: si, "Mod-Delete": si } }, addProseMirrorPlugins() { return [...this.options.resizable && this.editor.isEditable ? [lC({ handleWidth: this.options.handleWidth, cellMinWidth: this.options.cellMinWidth, defaultCellMinWidth: this.options.cellMinWidth, View: this.options.View, lastColumnResizable: this.options.lastColumnResizable })] : [], bC({ allowTableNodeSelection: this.options.allowTableNodeSelection }), $C()] }, addNodeView() { const t = this.options.resizable && this.editor.isEditable,
        e = this.options.View; return t || !e ? null : ({ node: n, view: r, HTMLAttributes: s }) => { const i = pe(this.options.HTMLAttributes, s); return new e(n, this.options.cellMinWidth, r, i) } }, extendNodeSchema(t) { const e = { name: t.name, options: t.options, storage: t.storage }; return { tableRole: fe(V(t, "tableRole", e)) } } }),
  zC = se.create({ name: "tableKit", addExtensions() { const t = []; return this.options.table !== !1 && t.push(BC.configure(this.options.table)), this.options.tableCell !== !1 && t.push(CC.configure(this.options.tableCell)), this.options.tableHeader !== !1 && t.push(wC.configure(this.options.tableHeader)), this.options.tableRow !== !1 && t.push(vC.configure(this.options.tableRow)), t } }),
  bu = se.create({ name: "textAlign", addOptions() { return { types: [], alignments: ["left", "center", "right", "justify"], defaultAlignment: null } }, addGlobalAttributes() { return [{ types: this.options.types, attributes: { textAlign: { default: this.options.defaultAlignment, parseHTML: t => { const e = t.style.textAlign; return this.options.alignments.includes(e) ? e : this.options.defaultAlignment }, renderHTML: t => !Pn(t.textAlign) || !this.options.alignments.includes(t.textAlign) ? {} : { style: `text-align: ${t.textAlign}` } } } }] }, addCommands() { return { setTextAlign: t => ({ commands: e }) => this.options.alignments.includes(t) ? this.options.types.map(n => e.updateAttributes(n, { textAlign: t })).some(n => n) : !1, unsetTextAlign: () => ({ commands: t }) => this.options.types.map(e => t.resetAttributes(e, "textAlign")).some(e => e), toggleTextAlign: t => ({ editor: e, commands: n }) => this.options.alignments.includes(t) ? e.isActive({ textAlign: t }) ? n.unsetTextAlign() : n.setTextAlign(t) : !1 } }, addKeyboardShortcuts() { return { "Mod-Shift-l": () => this.editor.commands.setTextAlign("left"), "Mod-Shift-e": () => this.editor.commands.setTextAlign("center"), "Mod-Shift-r": () => this.editor.commands.setTextAlign("right"), "Mod-Shift-j": () => this.editor.commands.setTextAlign("justify") } } }),
  FC = 20,
  rm = (t, e = 0) => { const n = []; return !t.children.length || e > FC || Array.from(t.children).forEach(r => { r.tagName === "SPAN" ? n.push(r) : r.children.length && n.push(...rm(r, e + 1)) }), n },
  HC = t => { if (!t.children.length) return; const e = rm(t);
    e && e.forEach(n => { var r; const s = n.getAttribute("style"),
        i = (r = n.parentElement) === null || r === void 0 || (r = r.closest("span")) === null || r === void 0 ? void 0 : r.getAttribute("style");
      n.setAttribute("style", `${i};${s}`) }) },
  ca = Mt.create({ name: "textStyle", priority: 101, addOptions() { return { HTMLAttributes: {}, mergeNestedSpanStyles: !0 } }, parseHTML() { return [{ tag: "span", consuming: !1, getAttrs: t => t.hasAttribute("style") ? (this.options.mergeNestedSpanStyles && HC(t), {}) : !1 }] }, renderHTML({ HTMLAttributes: t }) { return ["span", pe(this.options.HTMLAttributes, t), 0] }, addCommands() { return { toggleTextStyle: t => ({ commands: e }) => e.toggleMark(this.name, t), removeEmptyTextStyle: () => ({ tr: t }) => { const { selection: e } = t; return t.doc.nodesBetween(e.from, e.to, (n, r) => { if (!n.isInline) return !0;
            n.marks.filter(s => s.type === this.type).some(s => Object.values(s.attrs).some(i => !!i)) || t.removeMark(r, r + n.nodeSize, this.type) }), !0 } } } }),
  WC = se.create({ name: "backgroundColor", addOptions() { return { types: ["textStyle"] } }, addGlobalAttributes() { return [{ types: this.options.types, attributes: { backgroundColor: { default: null, parseHTML: t => { var e; const n = (e = Wr(t, "background-color")) !== null && e !== void 0 ? e : t.style.backgroundColor; return n?.replace(/['"]+/g, "") }, renderHTML: t => Pn(t.backgroundColor) ? { style: `background-color: ${t.backgroundColor}` } : {} } } }] }, addCommands() { return { setBackgroundColor: t => ({ chain: e }) => e().setMark("textStyle", { backgroundColor: t }).run(), unsetBackgroundColor: () => ({ chain: t }) => t().setMark("textStyle", { backgroundColor: null }).removeEmptyTextStyle().run() } } }),
  da = se.create({ name: "color", addOptions() { return { types: ["textStyle"] } }, addGlobalAttributes() { return [{ types: this.options.types, attributes: { color: { default: null, parseHTML: t => { var e; const n = (e = Wr(t, "color")) !== null && e !== void 0 ? e : t.style.color; return n?.replace(/['"]+/g, "") }, renderHTML: t => Pn(t.color) ? { style: `color: ${t.color}` } : {} } } }] }, addCommands() { return { setColor: t => ({ chain: e }) => e().setMark("textStyle", { color: t }).run(), unsetColor: () => ({ chain: t }) => t().setMark("textStyle", { color: null }).removeEmptyTextStyle().run() } } }),
  ua = se.create({ name: "fontFamily", addOptions() { return { types: ["textStyle"] } }, addGlobalAttributes() { return [{ types: this.options.types, attributes: { fontFamily: { default: null, parseHTML: t => { var e; return (e = Wr(t, "font-family")) !== null && e !== void 0 ? e : t.style.fontFamily }, renderHTML: t => Pn(t.fontFamily) ? { style: `font-family: ${t.fontFamily}` } : {} } } }] }, addCommands() { return { setFontFamily: t => ({ chain: e }) => e().setMark("textStyle", { fontFamily: t }).run(), unsetFontFamily: () => ({ chain: t }) => t().setMark("textStyle", { fontFamily: null }).removeEmptyTextStyle().run() } } }),
  fa = se.create({ name: "fontSize", addOptions() { return { types: ["textStyle"] } }, addGlobalAttributes() { return [{ types: this.options.types, attributes: { fontSize: { default: null, parseHTML: t => { var e; return (e = Wr(t, "font-size")) !== null && e !== void 0 ? e : t.style.fontSize }, renderHTML: t => Pn(t.fontSize) ? { style: `font-size: ${t.fontSize}` } : {} } } }] }, addCommands() { return { setFontSize: t => ({ chain: e }) => e().setMark("textStyle", { fontSize: t }).run(), unsetFontSize: () => ({ chain: t }) => t().setMark("textStyle", { fontSize: null }).removeEmptyTextStyle().run() } } }),
  VC = se.create({ name: "lineHeight", addOptions() { return { types: ["textStyle"] } }, addGlobalAttributes() { return [{ types: this.options.types, attributes: { lineHeight: { default: null, parseHTML: t => { var e; return (e = Wr(t, "line-height")) !== null && e !== void 0 ? e : t.style.lineHeight }, renderHTML: t => Pn(t.lineHeight) ? { style: `line-height: ${t.lineHeight}` } : {} } } }] }, addCommands() { return { setLineHeight: t => ({ chain: e }) => e().setMark("textStyle", { lineHeight: t }).run(), unsetLineHeight: () => ({ chain: t }) => t().setMark("textStyle", { lineHeight: null }).removeEmptyTextStyle().run() } } });
se.create({ name: "textStyleKit", addExtensions() { const t = []; return this.options.backgroundColor !== !1 && t.push(WC.configure(this.options.backgroundColor)), this.options.color !== !1 && t.push(da.configure(this.options.color)), this.options.fontFamily !== !1 && t.push(ua.configure(this.options.fontFamily)), this.options.fontSize !== !1 && t.push(fa.configure(this.options.fontSize)), this.options.lineHeight !== !1 && t.push(VC.configure(this.options.lineHeight)), this.options.textStyle !== !1 && t.push(ca.configure(this.options.textStyle)), t } });
const sm = it.create({ name: "doc", topNode: !0, content: "block+", renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `

`) : "" }),
  { getOwnPropertyNames: _C, getOwnPropertySymbols: UC } = Object,
  { hasOwnProperty: KC } = Object.prototype;

function ml(t, e) { return function(r, s, i) { return t(r, s, i) && e(r, s, i) } }

function Kr(t) { return function(n, r, s) { if (!n || !r || typeof n != "object" || typeof r != "object") return t(n, r, s); const { cache: i } = s, o = i.get(n), l = i.get(r); if (o && l) return o === r && l === n;
    i.set(n, r), i.set(r, n); const a = t(n, r, s); return i.delete(n), i.delete(r), a } }

function qC(t) { return t?.[Symbol.toStringTag] }

function yu(t) { return _C(t).concat(UC(t)) }
const JC = Object.hasOwn || ((t, e) => KC.call(t, e));

function pr(t, e) { return t === e || !t && !e && t !== t && e !== e }
const GC = "__v",
  YC = "__o",
  XC = "_owner",
  ZC = 64,
  { getOwnPropertyDescriptor: ha, keys: zi } = Object,
  { propertyIsEnumerable: Ci } = Object.prototype,
  QC = ha(Object.getPrototypeOf(Int8Array.prototype), Symbol.toStringTag).get;

function ew(t, e) { return t.byteLength === e.byteLength && Fi(new Uint8Array(t), new Uint8Array(e)) }

function tw(t, e, n) { let r = t.length; if (e.length !== r) return !1; for (; r-- > 0;)
    if (!n.equals(t[r], e[r], r, r, t, e, n)) return !1; return !0 }

function nw(t, e) { return t.byteLength === e.byteLength && Fi(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), new Uint8Array(e.buffer, e.byteOffset, e.byteLength)) }

function rw(t, e) { return pr(t.getTime(), e.getTime()) }

function sw(t, e, n) { if (t.name !== e.name || t.message !== e.message || t.stack !== e.stack) return !1; const r = t.cause,
    s = e.cause; if (r !== s && !n.equals(r, s, "cause", "cause", t, e, n)) return !1; const i = t.errors,
    o = e.errors; if (i !== o && !n.equals(i, o, "errors", "errors", t, e, n)) return !1; const l = zi(t),
    a = zi(e); let c = l.length; if (!c && !a.length) return !0; let d = 0,
    f; for (; c-- > 0;)
    if (f = l[c], !(f === "cause" || f === "errors")) { if (f !== a[c] && !Ci.call(e, f) || !n.equals(t[f], e[f], f, f, t, e, n)) return !1;++d } const h = a.length - d; return !h || h === (Ci.call(e, "cause") ? 1 : 0) + (Ci.call(e, "errors") ? 1 : 0) }

function iw(t, e) { return t === e }

function ow(t, e, n) { return t.name === e.name && t.message === e.message && t.stack === e.stack && wr(t, e, n) }

function xu(t, e, n) { const r = t.size; if (r !== e.size) return !1; if (!r) return !0; const s = new Array(r),
    i = t.entries(); let o, l, a = 0; for (;
    (o = i.next()) && !o.done;) { const c = e.entries(); let d = !1,
      f = 0; for (;
      (l = c.next()) && !l.done;) { if (s[f]) { f++; continue } const h = o.value,
        p = l.value; if (n.equals(h[0], p[0], a, f, t, e, n) && n.equals(h[1], p[1], h[0], p[0], t, e, n)) { d = s[f] = !0; break } f++ } if (!d) return !1;
    a++ } return !0 }
const lw = pr;

function aw(t, e, n) { const r = zi(t),
    s = zi(e); let i = r.length; if (s.length !== i) return !1; const o = i <= ZC; let l; for (; i-- > 0;)
    if (l = r[i], !im(t, e, l) && (l !== s[i] && !(o ? s.includes(l) : Ci.call(e, l)) || !n.equals(t[l], e[l], l, l, t, e, n))) return !1; return !0 }

function wr(t, e, n) { const r = yu(t); let s = r.length; if (yu(e).length !== s) return !1; let i, o, l; for (; s-- > 0;)
    if (i = r[s], !im(t, e, i) && (!JC(e, i) || !n.equals(t[i], e[i], i, i, t, e, n)) || (o = ha(t, i), l = ha(e, i), (o || l) && (!o || !l || o.configurable !== l.configurable || o.enumerable !== l.enumerable || o.writable !== l.writable))) return !1; return !0 }

function cw(t, e) { return pr(t.valueOf(), e.valueOf()) }

function dw(t, e) { return t.source === e.source && t.flags === e.flags }

function ku(t, e, n) { const r = t.size; if (r !== e.size) return !1; if (!r) return !0; const s = new Array(r),
    i = t.values(); let o, l; for (;
    (o = i.next()) && !o.done;) { const a = e.values(); let c = !1,
      d = 0; for (;
      (l = a.next()) && !l.done;) { if (!s[d] && n.equals(o.value, l.value, o.value, l.value, t, e, n)) { c = s[d] = !0; break } d++ } if (!c) return !1 } return !0 }

function Fi(t, e) { let n = t.length; if (e.length !== n || t.byteOffset !== e.byteOffset) return !1; const r = QC.call(t); if (r === "Float64Array" || r === "Float32Array" || r === "Float16Array") { for (; n-- > 0;)
      if (t[n] !== e[n] && (t[n] === t[n] || e[n] === e[n])) return !1; return !0 } for (; n-- > 0;)
    if (t[n] !== e[n]) return !1; return !0 }

function uw(t, e) { return t.href === e.href ? !0 : t.protocol === e.protocol && t.username === e.username && t.password === e.password && t.host === e.host && t.pathname === e.pathname && t.hash === e.hash && fw(t.searchParams, e.searchParams) }

function fw(t, e) { const n = t.toString(),
    r = e.toString(); return n === r || Su(n) === Su(r) }

function Su(t) { return t.split("&").sort().join("&") }

function im(t, e, n) { return (n === XC || n === YC || n === GC) && !!(t.$$typeof || e.$$typeof) }
const hw = "[object ArrayBuffer]",
  pw = "[object Arguments]",
  mw = "[object Boolean]",
  gw = "[object DataView]",
  bw = "[object Date]",
  yw = "[object Error]",
  xw = "[object Map]",
  kw = "[object Number]",
  Sw = "[object Object]",
  Cw = "[object RegExp]",
  ww = "[object Set]",
  vw = "[object String]",
  Mw = { "[object Int8Array]": !0, "[object Uint8Array]": !0, "[object Uint8ClampedArray]": !0, "[object Int16Array]": !0, "[object Uint16Array]": !0, "[object Int32Array]": !0, "[object Uint32Array]": !0, "[object Float16Array]": !0, "[object Float32Array]": !0, "[object Float64Array]": !0, "[object BigInt64Array]": !0, "[object BigUint64Array]": !0 },
  Tw = "[object URL]",
  Aw = Object.prototype.toString;

function Nw({ areArrayBuffersEqual: t, areArraysEqual: e, areDataViewsEqual: n, areDatesEqual: r, areErrorsEqual: s, areFunctionsEqual: i, areMapsEqual: o, areNumbersEqual: l, areObjectsEqual: a, arePrimitiveWrappersEqual: c, areRegExpsEqual: d, areSetsEqual: f, areTypedArraysEqual: h, areUrlsEqual: p, unknownTagComparators: m }) { return function(g, x, C) { if (g === x) return !0; if (g == null || x == null) return !1; const T = typeof g; if (T !== typeof x) return !1; if (T !== "object") return T === "number" ? l(g, x, C) : T === "function" ? i(g, x, C) : !1; const M = g.constructor; if (M !== x.constructor) return !1; if (M === Object) return a(g, x, C); if (Array.isArray(g)) return e(g, x, C); if (M === Date) return r(g, x, C); if (M === RegExp) return d(g, x, C); if (M === Map) return o(g, x, C); if (M === Set) return f(g, x, C); if (M == null) return a(g, x, C); const N = Aw.call(g); if (N === bw) return r(g, x, C); if (N === Cw) return d(g, x, C); if (N === xw) return o(g, x, C); if (N === ww) return f(g, x, C); if (N === Sw) return typeof g.then != "function" && typeof x.then != "function" && a(g, x, C); if (N === Tw) return p(g, x, C); if (N === yw) return s(g, x, C); if (N === pw) return a(g, x, C); if (Mw[N]) return h(g, x, C); if (N === hw) return t(g, x, C); if (N === gw) return n(g, x, C); if (N === mw || N === kw || N === vw) return c(g, x, C); if (m) { let j = m[N]; if (!j) { const I = qC(g);
        I && (j = m[I]) } if (j) return j(g, x, C) } return !1 } }

function Ew({ circular: t, createCustomConfig: e, strict: n }) { let r = { areArrayBuffersEqual: ew, areArraysEqual: n ? wr : tw, areDataViewsEqual: nw, areDatesEqual: rw, areErrorsEqual: n ? ow : sw, areFunctionsEqual: iw, areMapsEqual: n ? ml(xu, wr) : xu, areNumbersEqual: lw, areObjectsEqual: n ? wr : aw, arePrimitiveWrappersEqual: cw, areRegExpsEqual: dw, areSetsEqual: n ? ml(ku, wr) : ku, areTypedArraysEqual: n ? ml(Fi, wr) : Fi, areUrlsEqual: uw, unknownTagComparators: void 0 }; if (e && (r = Object.assign({}, r, e(r))), t) { const s = Kr(r.areArraysEqual),
      i = Kr(r.areErrorsEqual),
      o = Kr(r.areMapsEqual),
      l = Kr(r.areObjectsEqual),
      a = Kr(r.areSetsEqual);
    r = Object.assign({}, r, { areArraysEqual: s, areErrorsEqual: i, areMapsEqual: o, areObjectsEqual: l, areSetsEqual: a }) } return r }

function jw(t) { return function(e, n, r, s, i, o, l) { return t(e, n, l) } }

function Ow({ circular: t, comparator: e, createState: n, equals: r, strict: s }) { if (n) return function(l, a) { const { cache: c = t ? new WeakMap : void 0, meta: d } = n(); return e(l, a, { cache: c, equals: r, meta: d, strict: s }) }; if (t) return function(l, a) { return e(l, a, { cache: new WeakMap, equals: r, meta: void 0, strict: s }) }; const i = { cache: void 0, equals: r, meta: void 0, strict: s }; return function(l, a) { return e(l, a, i) } }
const Rw = $n();
$n({ strict: !0 });
$n({ circular: !0 });
$n({ circular: !0, strict: !0 });
$n({ createInternalComparator: () => pr });
$n({ strict: !0, createInternalComparator: () => pr });
$n({ circular: !0, createInternalComparator: () => pr });
$n({ circular: !0, createInternalComparator: () => pr, strict: !0 });

function $n(t = {}) { const { circular: e = !1, createInternalComparator: n, createState: r, strict: s = !1 } = t, i = Ew(t), o = Nw(i), l = n ? n(o) : jw(o); return Ow({ circular: e, comparator: o, createState: r, equals: l, strict: s }) }
var gl = { exports: {} },
  bl = {};
var Cu;

function Lw() { if (Cu) return bl;
  Cu = 1; var t = jg(),
    e = Og();

  function n(c, d) { return c === d && (c !== 0 || 1 / c === 1 / d) || c !== c && d !== d } var r = typeof Object.is == "function" ? Object.is : n,
    s = e.useSyncExternalStore,
    i = t.useRef,
    o = t.useEffect,
    l = t.useMemo,
    a = t.useDebugValue; return bl.useSyncExternalStoreWithSelector = function(c, d, f, h, p) { var m = i(null); if (m.current === null) { var b = { hasValue: !1, value: null };
      m.current = b } else b = m.current;
    m = l(function() {
      function x(j) { if (!C) { if (C = !0, T = j, j = h(j), p !== void 0 && b.hasValue) { var I = b.value; if (p(I, j)) return M = I } return M = j } if (I = M, r(T, j)) return I; var E = h(j); return p !== void 0 && p(I, E) ? (T = j, I) : (T = j, M = E) } var C = !1,
        T, M, N = f === void 0 ? null : f; return [function() { return x(d()) }, N === null ? void 0 : function() { return x(N()) }] }, [d, f, h, p]); var g = s(c, m[0], m[1]); return o(function() { b.hasValue = !0, b.value = g }, [g]), a(g), g }, bl }
var wu;

function Dw() { return wu || (wu = 1, gl.exports = Lw()), gl.exports }
var Iw = Dw();

function Pw(t, e) { var n, r; if (t.isDestroyed || e.defaultPrevented || !e.cancelable || !t.isEditable || e.inputType !== "insertParagraph" && e.inputType !== "insertLineBreak" || !Ns() && !Zl()) return; const s = t.view,
    i = s.root,
    o = (n = (r = i.getSelection) === null || r === void 0 ? void 0 : r.call(i)) !== null && n !== void 0 ? n : s.dom.ownerDocument.getSelection(),
    l = o?.anchorNode,
    a = l?.nodeType === 1 ? l : l?.parentElement,
    c = a?.closest("[data-node-view-content-react]"); if (!c || !s.dom.contains(c)) return; const d = s.input.lastKeyCode;
  d === 13 && (s.input.lastKeyCode = null), s.domObserver.forceFlush(), s.domObserver.flush(); const f = new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, shiftKey: e.inputType === "insertLineBreak", bubbles: !0, cancelable: !0 });
  s.someProp("handleKeyDown", h => h(s, f)) ? (e.preventDefault(), s.input.lastIOSEnter = 0, clearTimeout(s.input.lastIOSEnterFallbackTimeout)) : d === 13 && (s.input.lastKeyCode = d) }
const vu = new ye("reactMobileEnter"),
  $w = (...t) => e => { t.forEach(n => { typeof n == "function" ? n(e) : n && (n.current = e) }) },
  Bw = ({ contentComponent: t }) => { const e = Ef.useSyncExternalStore(t.subscribe, t.getSnapshot, t.getServerSnapshot); return u.jsx(u.Fragment, { children: Object.values(e) }) };

function zw() { const t = new Set; let e = {},
    n = !1; const r = () => { n || !t.size || (n = !0, queueMicrotask(() => { n = !1, t.forEach(s => s()) })) }; return { subscribe(s) { return t.add(s), () => { t.delete(s) } }, getSnapshot() { return e }, getServerSnapshot() { return e }, setRenderer(s, i) { e = { ...e, [s]: Rg.createPortal(i.reactElement, i.element, s) }, r() }, removeRenderer(s) { const i = { ...e };
      delete i[s], e = i, r() } } }
var Fw = class extends ir.Component { constructor(t) { super(t), this.editorContentRef = ir.createRef() } componentDidMount() { this.init() } componentDidUpdate() { this.init() } init() { var t; const e = this.props.editor; if (e && !e.isDestroyed && (!((t = e.view.dom) === null || t === void 0) && t.parentNode)) { if (e.contentComponent) return; const n = this.editorContentRef.current;
      n.append(...e.view.dom.parentNode.childNodes), e.setOptions({ element: n }), e.contentComponent = zw(), e.createNodeViews(), e.registerPlugin(new ae({ key: vu, props: { handleDOMEvents: { beforeinput: (r, s) => Pw(e, s) } } })), e.isEditorContentInitialized = !0, this.forceUpdate() } } componentWillUnmount() { const t = this.props.editor; if (t) { t.isEditorContentInitialized = !1, t.isDestroyed || (t.unregisterPlugin(vu), t.view.setProps({ nodeViews: {} })), t.contentComponent = null; try { var e; if (!(!((e = t.view.dom) === null || e === void 0) && e.parentNode)) return; const n = document.createElement("div");
        n.append(...t.view.dom.parentNode.childNodes), t.setOptions({ element: n }) } catch {} } } render() { const { editor: t, innerRef: e, ...n } = this.props; return u.jsxs(u.Fragment, { children: [u.jsx("div", { ref: $w(e, this.editorContentRef), ...n }), t?.contentComponent && u.jsx(Bw, { contentComponent: t.contentComponent })] }) } };
const Hw = v.forwardRef((t, e) => { const n = ir.useMemo(() => Math.floor(Math.random() * 4294967295).toString(), [t.editor]); return ir.createElement(Fw, { key: n, innerRef: e, ...t }) }),
  pa = ir.memo(Hw),
  Ww = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
var Vw = class { constructor(t) { this.transactionNumber = 0, this.lastTransactionNumber = 0, this.subscribers = new Set, this.editor = t, this.lastSnapshot = { editor: t, transactionNumber: 0 }, this.getSnapshot = this.getSnapshot.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.watch = this.watch.bind(this), this.subscribe = this.subscribe.bind(this) } getSnapshot() { return this.transactionNumber === this.lastTransactionNumber ? this.lastSnapshot : (this.lastTransactionNumber = this.transactionNumber, this.lastSnapshot = { editor: this.editor, transactionNumber: this.transactionNumber }, this.lastSnapshot) } getServerSnapshot() { return { editor: null, transactionNumber: 0 } } subscribe(t) { return this.subscribers.add(t), () => { this.subscribers.delete(t) } } watch(t) { if (this.editor = t, this.editor) { let e; const n = s => { s?.transaction !== void 0 && s.transaction === e || (e = s?.transaction, this.transactionNumber += 1, this.subscribers.forEach(i => i())) },
        r = this.editor; return r.on("transaction", n), r.on("update", n), () => { r.off("transaction", n), r.off("update", n) } } } };

function _w(t) { var e; const [n] = v.useState(() => new Vw(t.editor)), r = Iw.useSyncExternalStoreWithSelector(n.subscribe, n.getSnapshot, n.getServerSnapshot, t.selector, (e = t.equalityFn) !== null && e !== void 0 ? e : Rw); return Ww(() => n.watch(t.editor), [t.editor, n]), v.useDebugValue(r), r }
const Uw = !1,
  om = typeof window > "u",
  Kw = om || !!(typeof window < "u" && window.next);
var qw = class lm { constructor(e) { this.editor = null, this.subscriptions = new Set, this.isComponentMounted = !1, this.previousDeps = null, this.instanceId = "", this.options = e, this.subscriptions = new Set, this.setEditor(this.getInitialEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this) } setEditor(e) { this.editor = e, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach(n => n()) } getInitialEditor() { const e = this.options.current.immediatelyRender; let n = e ?? !0; return om ? (n && Uw && console.warn("SSR detected. `immediatelyRender` has been set to false to avoid hydration mismatches"), n = !1) : Kw && e === void 0 && (n = !1), n ? this.createEditor() : null } createEditor() { const e = { ...this.options.current, onBeforeCreate: (...n) => { var r, s; return (r = (s = this.options.current).onBeforeCreate) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onBlur: (...n) => { var r, s; return (r = (s = this.options.current).onBlur) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onCreate: (...n) => { var r, s; return (r = (s = this.options.current).onCreate) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onDestroy: (...n) => { var r, s; return (r = (s = this.options.current).onDestroy) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onFocus: (...n) => { var r, s; return (r = (s = this.options.current).onFocus) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onSelectionUpdate: (...n) => { var r, s; return (r = (s = this.options.current).onSelectionUpdate) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onTransaction: (...n) => { var r, s; return (r = (s = this.options.current).onTransaction) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onUpdate: (...n) => { var r, s; return (r = (s = this.options.current).onUpdate) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onContentError: (...n) => { var r, s; return (r = (s = this.options.current).onContentError) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onDrop: (...n) => { var r, s; return (r = (s = this.options.current).onDrop) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onPaste: (...n) => { var r, s; return (r = (s = this.options.current).onPaste) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onDelete: (...n) => { var r, s; return (r = (s = this.options.current).onDelete) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onMount: (...n) => { var r, s; return (r = (s = this.options.current).onMount) === null || r === void 0 ? void 0 : r.call(s, ...n) }, onUnmount: (...n) => { var r, s; return (r = (s = this.options.current).onUnmount) === null || r === void 0 ? void 0 : r.call(s, ...n) } }; return new bS(e) } getEditor() { return this.editor } getServerSnapshot() { return null } subscribe(e) { return this.subscriptions.add(e), () => { this.subscriptions.delete(e) } } static compareOptions(e, n) { return Object.keys(e).every(r => ["onCreate", "onBeforeCreate", "onDestroy", "onUpdate", "onTransaction", "onFocus", "onBlur", "onSelectionUpdate", "onContentError", "onDrop", "onPaste"].includes(r) ? !0 : r === "extensions" && e.extensions && n.extensions ? e.extensions.length !== n.extensions.length ? !1 : e.extensions.every((s, i) => { var o; return s === ((o = n.extensions) === null || o === void 0 ? void 0 : o[i]) }) : e[r] === n[r]) } onRender(e) { return () => (this.isComponentMounted = !0, clearTimeout(this.scheduledDestructionTimeout), this.editor && !this.editor.isDestroyed && e.length === 0 ? lm.compareOptions(this.options.current, this.editor.options) || this.editor.setOptions({ ...this.options.current, editable: this.editor.isEditable }) : this.refreshEditorInstance(e), () => { this.isComponentMounted = !1, this.scheduleDestroy() }) } refreshEditorInstance(e) { if (this.editor && !this.editor.isDestroyed) { if (this.previousDeps === null) { this.previousDeps = e; return } if (this.previousDeps.length === e.length && this.previousDeps.every((n, r) => n === e[r])) return } this.editor && !this.editor.isDestroyed && this.editor.destroy(), this.setEditor(this.createEditor()), this.previousDeps = e } scheduleDestroy() { const e = this.instanceId,
      n = this.editor;
    this.scheduledDestructionTimeout = setTimeout(() => { if (this.isComponentMounted && this.instanceId === e) { n && n.setOptions(this.options.current); return } n && !n.isDestroyed && (n.destroy(), this.instanceId === e && this.setEditor(null)) }, 1) } };

function Mu(t = {}, e = []) { const n = v.useRef(t);
  n.current = t; const [r] = v.useState(() => new qw(n)), s = Ef.useSyncExternalStore(r.subscribe, r.getEditor, r.getServerSnapshot); return v.useDebugValue(s), v.useEffect(r.onRender(e)), _w({ editor: s, selector: ({ transactionNumber: i }) => t.shouldRerenderOnTransaction === !1 || t.shouldRerenderOnTransaction === void 0 ? null : t.immediatelyRender && i === 0 ? 0 : i + 1 }), s }
const am = v.createContext({ editor: null });
am.Consumer;
const Jw = v.createContext({ onDragStart: () => {}, nodeViewContentChildren: void 0, nodeViewContentRef: () => {} }),
  Gw = () => v.useContext(Jw);
ir.forwardRef((t, e) => { const { onDragStart: n } = Gw(), r = t.as || "div"; return u.jsx(r, { ...t, ref: e, "data-node-view-wrapper": "", onDragStart: n, style: { whiteSpace: "normal", ...t.style } }) });
ir.createContext({ markViewContentRef: () => {} });
const lc = v.createContext({ get editor() { throw new Error("useTiptap must be used within a <Tiptap> provider") } });
lc.displayName = "TiptapContext";
const Yw = () => v.useContext(lc);

function cm({ children: t, ...e }) { const n = "editor" in e ? e.editor : e.instance; if (!n) throw new Error("Tiptap: An editor instance is required. Pass a non-null `editor` prop."); const r = v.useMemo(() => ({ editor: n }), [n]),
    s = v.useMemo(() => ({ editor: n }), [n]); return u.jsx(am.Provider, { value: s, children: u.jsx(lc.Provider, { value: r, children: t }) }) } cm.displayName = "Tiptap";

function dm({ ...t }) { const { editor: e } = Yw(); return u.jsx(pa, { editor: e, ...t }) } dm.displayName = "Tiptap.Content";
Object.assign(cm, { Content: dm });
const um = new WeakSet,
  fm = new WeakSet;

function Bn(t) { const e = t; return um.add(e), e }

function ma(t) { return Array.isArray(t) && um.has(t) }

function hm(t) { return t.flatMap(e => e == null ? [] : Array.isArray(e) && fm.has(e) && !ma(e) ? hm(e) : [e]) }

function Xw(t, e) { if (t === "slot") return 0; if (t instanceof Function) { const s = t(e); return Array.isArray(s) && !ma(s) && !fm.has(s) ? Bn(s) : s } const { children: n, ...r } = e ?? {}; if (t === "svg") throw new Error("SVG elements are not supported in the JSX syntax, use the array syntax instead"); if (Array.isArray(n)) { if (ma(n)) return Bn([t, r, n]); if (n.length === 0) return Bn([t, r]); const s = hm(n); return s.length === 0 ? Bn([t, r]) : Bn([t, r, ...s]) } return n != null ? Bn([t, r, n]) : Bn([t, r]) }
const Hi = (t, e) => Xw(t, e),
  Zw = (t, e) => { var n; const { state: r } = t, { selection: s } = r; if (!s.empty) return !1; const { $from: i } = s; if (i.parentOffset !== 0) return !1; const o = i.depth - 1; if (o < 0) return !1; const l = i.node(o),
      a = i.index(o); if (a === 0) return !1; if (l.type === e) return t.commands.lift(e.name); const c = l.child(a - 1); if (c.type !== e || !(!((n = c.lastChild) === null || n === void 0) && n.isTextblock)) return !1; const d = i.before() - 1 - 1; return t.commands.command(({ tr: f, dispatch: h }) => { if (!h) return !0; const p = i.parent.content,
        m = new $(p, 0, 0); return f.replace(d, i.after(), m), f.setSelection(z.create(f.doc, d + p.size)), f.scrollIntoView(), h(f), !0 }) },
  Qw = /^\s*>\s$/,
  e1 = it.create({ name: "blockquote", addOptions() { return { HTMLAttributes: {} } }, content: "block+", group: "block", defining: !0, parseHTML() { return [{ tag: "blockquote" }] }, renderHTML({ HTMLAttributes: t }) { return Hi("blockquote", { ...pe(this.options.HTMLAttributes, t), children: Hi("slot", {}) }) }, parseMarkdown: (t, e) => { var n; const r = (n = e.parseBlockChildren) !== null && n !== void 0 ? n : e.parseChildren; return e.createNode("blockquote", void 0, r(t.tokens || [])) }, renderMarkdown: (t, e) => { if (!t.content) return ""; const n = ">",
        r = []; return t.content.forEach((s, i) => { var o, l; const a = ((o = (l = e.renderChild) === null || l === void 0 ? void 0 : l.call(e, s, i)) !== null && o !== void 0 ? o : e.renderChildren([s])).split(`
`).map(c => c.trim() === "" ? n : `${n} ${c}`);
        r.push(a.join(`
`)) }), r.join(`
${n}
`) }, addCommands() { return { setBlockquote: () => ({ commands: t }) => t.wrapIn(this.name), toggleBlockquote: () => ({ commands: t }) => t.toggleWrap(this.name), unsetBlockquote: () => ({ commands: t }) => t.lift(this.name) } }, addKeyboardShortcuts() { return { "Mod-Shift-b": () => this.editor.commands.toggleBlockquote(), Backspace: () => Zw(this.editor, this.type) } }, addInputRules() { return [Fr({ find: Qw, type: this.type })] } }),
  t1 = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/,
  n1 = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g,
  r1 = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/,
  s1 = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g,
  i1 = Mt.create({ name: "bold", addOptions() { return { HTMLAttributes: {} } }, parseHTML() { return [{ tag: "strong" }, { tag: "b", getAttrs: t => t.style.fontWeight !== "normal" && null }, { style: "font-weight=400", clearMark: t => t.type.name === this.name }, { style: "font-weight", getAttrs: t => /^(bold(er)?|[5-9]\d{2,})$/.test(t) && null }] }, renderHTML({ HTMLAttributes: t }) { return Hi("strong", { ...pe(this.options.HTMLAttributes, t), children: Hi("slot", {}) }) }, markdownTokenName: "strong", parseMarkdown: (t, e) => e.applyMark("bold", e.parseInline(t.tokens || [])), markdownOptions: { htmlReopen: { open: "<strong>", close: "</strong>" } }, renderMarkdown: (t, e) => `**${e.renderChildren(t)}**`, addCommands() { return { setBold: () => ({ commands: t }) => t.setMark(this.name), toggleBold: () => ({ commands: t }) => t.toggleMark(this.name), unsetBold: () => ({ commands: t }) => t.unsetMark(this.name) } }, addKeyboardShortcuts() { return { "Mod-b": () => this.editor.commands.toggleBold(), "Mod-B": () => this.editor.commands.toggleBold() } }, addInputRules() { return [Rn({ find: t1, type: this.type }), Rn({ find: r1, type: this.type })] }, addPasteRules() { return [fn({ find: n1, type: this.type }), fn({ find: s1, type: this.type })] } }),
  o1 = t => { const e = /`([^`]+)`(?!`)$/.exec(t); return !e || e.index > 0 && t[e.index - 1] === "`" ? null : { index: e.index, text: e[0], replaceWith: e[1] } },
  l1 = t => { const e = /`([^`]+)`(?!`)/g,
      n = []; let r; for (;
      (r = e.exec(t)) !== null;) r.index > 0 && t[r.index - 1] === "`" || n.push({ index: r.index, text: r[0], replaceWith: r[1] }); return n };

function a1(t) { const e = new Set((t.match(/`+/g) || []).map(r => r.length)); let n = 1; for (; e.has(n);) n += 1; return n }
const c1 = Mt.create({ name: "code", addOptions() { return { HTMLAttributes: {} } }, excludes: "_", code: !0, exitable: !0, parseHTML() { return [{ tag: "code" }] }, renderHTML({ HTMLAttributes: t }) { return ["code", pe(this.options.HTMLAttributes, t), 0] }, markdownTokenName: "codespan", parseMarkdown: (t, e) => e.applyMark("code", [{ type: "text", text: t.text || "" }]), renderMarkdown: (t, e, n) => { var r; if (!t.content) return ""; const s = typeof(n == null || (r = n.meta) === null || r === void 0 ? void 0 : r.markText) == "string" ? n.meta.markText : "",
        i = "`".repeat(a1(s)),
        o = s.startsWith("`") || s.endsWith("`") ? " " : ""; return `${i}${o}${e.renderChildren(t.content)}${o}${i}` }, addCommands() { return { setCode: () => ({ commands: t }) => t.setMark(this.name), toggleCode: () => ({ commands: t }) => t.toggleMark(this.name), unsetCode: () => ({ commands: t }) => t.unsetMark(this.name) } }, addKeyboardShortcuts() { return { "Mod-e": () => this.editor.commands.toggleCode() } }, addInputRules() { return [Rn({ find: o1, type: this.type })] }, addPasteRules() { return [fn({ find: l1, type: this.type })] } }),
  yl = 4,
  d1 = /^```([a-z]+)?[\s\n]$/,
  u1 = /^~~~([a-z]+)?[\s\n]$/,
  f1 = it.create({ name: "codeBlock", addOptions() { return { languageClassPrefix: "language-", exitOnTripleEnter: !0, exitOnArrowDown: !0, exitOnArrowUp: !0, defaultLanguage: null, enableTabIndentation: !1, tabSize: yl, HTMLAttributes: {} } }, content: "text*", marks: "", group: "block", code: !0, defining: !0, addAttributes() { return { language: { default: this.options.defaultLanguage, parseHTML: t => { var e; const { languageClassPrefix: n } = this.options; if (!n) return null; const r = [...((e = t.firstElementChild) === null || e === void 0 ? void 0 : e.classList) || []].filter(s => s.startsWith(n)).map(s => s.replace(n, ""))[0]; return r || null }, rendered: !1 } } }, parseHTML() { return [{ tag: "pre", preserveWhitespace: "full" }] }, renderHTML({ node: t, HTMLAttributes: e }) { return ["pre", pe(this.options.HTMLAttributes, e), ["code", { class: t.attrs.language ? this.options.languageClassPrefix + t.attrs.language : null }, 0]] }, markdownTokenName: "code", parseMarkdown: (t, e) => { var n, r; return ((n = t.raw) === null || n === void 0 ? void 0 : n.startsWith("```")) === !1 && ((r = t.raw) === null || r === void 0 ? void 0 : r.startsWith("~~~")) === !1 && t.codeBlockStyle !== "indented" ? [] : e.createNode("codeBlock", { language: t.lang || null }, t.text ? [e.createTextNode(t.text)] : []) }, renderMarkdown: (t, e) => { var n; let r = ""; const s = ((n = t.attrs) === null || n === void 0 ? void 0 : n.language) || ""; return t.content ? r = [`\`\`\`${s}`, e.renderChildren(t.content), "```"].join(`
`) : r = `\`\`\`${s}

\`\`\``, r }, addCommands() { return { setCodeBlock: t => ({ commands: e }) => e.setNode(this.name, t), toggleCodeBlock: t => ({ commands: e }) => e.toggleNode(this.name, "paragraph", t) } }, addKeyboardShortcuts() { return { "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(), Backspace: () => { const { empty: t, $anchor: e } = this.editor.state.selection, n = e.pos === 1; return !t || e.parent.type.name !== this.name ? !1 : n || !e.parent.textContent.length ? this.editor.commands.clearNodes() : !1 }, Tab: ({ editor: t }) => { var e; if (!this.options.enableTabIndentation) return !1; const n = (e = this.options.tabSize) !== null && e !== void 0 ? e : yl,
            { state: r } = t,
            { selection: s } = r,
            { $from: i, empty: o } = s; if (i.parent.type !== this.type) return !1; const l = " ".repeat(n); return o ? t.commands.insertContent(l) : t.commands.command(({ tr: a }) => { const { from: c, to: d } = s, f = r.doc.textBetween(c, d, `
`, `
`).split(`
`).map(h => l + h).join(`
`); return a.replaceWith(c, d, r.schema.text(f)), !0 }) }, "Shift-Tab": ({ editor: t }) => { var e; if (!this.options.enableTabIndentation) return !1; const n = (e = this.options.tabSize) !== null && e !== void 0 ? e : yl,
            { state: r } = t,
            { selection: s } = r,
            { $from: i, empty: o } = s; return i.parent.type !== this.type ? !1 : o ? t.commands.command(({ tr: l }) => { var a; const { pos: c } = i, d = i.start(), f = i.end(), h = r.doc.textBetween(d, f, `
`, `
`).split(`
`); let p = 0,
              m = 0; const b = c - d; for (let T = 0; T < h.length; T += 1) { if (m + h[T].length >= b) { p = T; break } m += h[T].length + 1 } const g = ((a = h[p].match(/^ */)) === null || a === void 0 ? void 0 : a[0]) || "",
              x = Math.min(g.length, n); if (x === 0) return !0; let C = d; for (let T = 0; T < p; T += 1) C += h[T].length + 1; return l.delete(C, C + x), c - C <= x && l.setSelection(z.create(l.doc, C)), !0 }) : t.commands.command(({ tr: l }) => { const { from: a, to: c } = s, d = r.doc.textBetween(a, c, `
`, `
`).split(`
`).map(f => { var h; const p = ((h = f.match(/^ */)) === null || h === void 0 ? void 0 : h[0]) || "",
                m = Math.min(p.length, n); return f.slice(m) }).join(`
`); return l.replaceWith(a, c, r.schema.text(d)), !0 }) }, Enter: ({ editor: t }) => { if (!this.options.exitOnTripleEnter) return !1; const { state: e } = t, { selection: n } = e, { $from: r, empty: s } = n; if (!s || r.parent.type !== this.type) return !1; const i = r.parentOffset === r.parent.nodeSize - 2,
            o = r.parent.textContent.endsWith(`

`); return !i || !o ? !1 : t.chain().command(({ tr: l }) => (l.delete(r.pos - 2, r.pos), !0)).exitCode().run() }, ArrowUp: ({ editor: t }) => { if (!this.options.exitOnArrowUp) return !1; const { state: e } = t, { selection: n } = e, { $from: r, empty: s } = n; if (!s || r.parent.type !== this.type || r.parentOffset !== 0) return !1; const i = r.before(); return i > 0 ? !1 : t.commands.insertDefaultBlock({ pos: i }) }, ArrowDown: ({ editor: t }) => { if (!this.options.exitOnArrowDown) return !1; const { state: e } = t, { selection: n, doc: r } = e, { $from: s, empty: i } = n; if (!i || s.parent.type !== this.type || s.parentOffset !== s.parent.nodeSize - 2) return !1; const o = s.after(); return o === void 0 ? !1 : r.nodeAt(o) ? t.commands.command(({ tr: l }) => (l.setSelection(G.near(r.resolve(o))), !0)) : t.commands.exitCode() } } }, addInputRules() { return [na({ find: d1, type: this.type, getAttributes: t => ({ language: t[1] }) }), na({ find: u1, type: this.type, getAttributes: t => ({ language: t[1] }) })] }, addProseMirrorPlugins() { return [new ae({ key: new ye("codeBlockVSCodeHandler"), props: { handlePaste: (t, e) => { if (!e.clipboardData || this.editor.isActive(this.type.name)) return !1; const n = e.clipboardData.getData("text/plain"),
              r = e.clipboardData.getData("vscode-editor-data"),
              s = r ? JSON.parse(r) : void 0,
              i = s?.mode; if (!n || !i) return !1; const { tr: o, schema: l } = t.state, a = l.text(n.replace(/\r\n?/g, `
`)); return o.replaceSelectionWith(this.type.create({ language: i }, a)), o.selection.$from.parent.type !== this.type && o.setSelection(z.near(o.doc.resolve(Math.max(0, o.selection.from - 2)))), o.setMeta("paste", !0), t.dispatch(o), !0 } } })] } }),
  h1 = it.create({ name: "hardBreak", markdownTokenName: "br", addOptions() { return { keepMarks: !0, HTMLAttributes: {} } }, inline: !0, group: "inline", selectable: !1, linebreakReplacement: !0, parseHTML() { return [{ tag: "br" }] }, renderHTML({ HTMLAttributes: t }) { return ["br", pe(this.options.HTMLAttributes, t)] }, renderText() { return `
` }, renderMarkdown: () => `  
`, parseMarkdown: () => ({ type: "hardBreak" }), addCommands() { return { setHardBreak: () => ({ commands: t, chain: e, state: n, editor: r }) => t.first([() => t.exitCode(), () => t.command(() => { const { selection: s, storedMarks: i } = n; if (s.$from.parent.type.spec.isolating) return !1; const { keepMarks: o } = this.options, { splittableMarks: l } = r.extensionManager, a = i || s.$to.parentOffset && s.$from.marks(); return e().insertContent({ type: this.name }).command(({ tr: c, dispatch: d }) => { if (d && a && o) { const f = a.filter(h => l.includes(h.type.name));
              c.ensureMarks(f) } return !0 }).scrollIntoView().run() })]) } }, addKeyboardShortcuts() { return { "Mod-Enter": () => this.editor.commands.setHardBreak(), "Shift-Enter": () => this.editor.commands.setHardBreak() } } }),
  p1 = it.create({ name: "heading", addOptions() { return { levels: [1, 2, 3, 4, 5, 6], HTMLAttributes: {} } }, content: "inline*", group: "block", defining: !0, addAttributes() { return { level: { default: 1, rendered: !1 } } }, parseHTML() { return this.options.levels.map(t => ({ tag: `h${t}`, attrs: { level: t } })) }, renderHTML({ node: t, HTMLAttributes: e }) { return [`h${this.options.levels.includes(t.attrs.level)?t.attrs.level:this.options.levels[0]}`, pe(this.options.HTMLAttributes, e), 0] }, parseMarkdown: (t, e) => e.createNode("heading", { level: t.depth || 1 }, e.parseInline(t.tokens || [])), renderMarkdown: (t, e) => { var n; const r = !((n = t.attrs) === null || n === void 0) && n.level ? parseInt(t.attrs.level, 10) : 1,
        s = "#".repeat(r); return t.content ? `${s} ${e.renderChildren(t.content)}` : "" }, addCommands() { return { setHeading: t => ({ commands: e }) => this.options.levels.includes(t.level) ? e.setNode(this.name, t) : !1, toggleHeading: t => ({ commands: e }) => this.options.levels.includes(t.level) ? e.toggleNode(this.name, "paragraph", t) : !1 } }, addKeyboardShortcuts() { return this.options.levels.reduce((t, e) => ({ ...t, [`Mod-Alt-${e}`]: () => this.editor.commands.toggleHeading({ level: e }) }), {}) }, addInputRules() { return this.options.levels.map(t => na({ find: new RegExp(`^(#{${Math.min(...this.options.levels)},${t}})\\s$`), type: this.type, getAttributes: { level: t } })) } }),
  m1 = it.create({ name: "horizontalRule", addOptions() { return { HTMLAttributes: {}, nextNodeType: "paragraph" } }, group: "block", parseHTML() { return [{ tag: "hr" }] }, renderHTML({ HTMLAttributes: t }) { return ["hr", pe(this.options.HTMLAttributes, t)] }, markdownTokenName: "hr", parseMarkdown: (t, e) => e.createNode("horizontalRule"), renderMarkdown: () => "---", addCommands() { return { setHorizontalRule: () => ({ chain: t, state: e }) => { if (!Vk(e, e.schema.nodes[this.name])) return !1; const { selection: n } = e, { $to: r } = n, s = t(); return Ep(n) ? s.insertContentAt(r.pos, { type: this.name }) : s.insertContent({ type: this.name }), s.command(({ state: i, tr: o, dispatch: l }) => { if (l) { const { $to: a } = o.selection, c = a.end(); if (a.nodeAfter) a.nodeAfter.isTextblock ? o.setSelection(z.create(o.doc, a.pos + 1)) : a.nodeAfter.isBlock ? o.setSelection(K.create(o.doc, a.pos)) : o.setSelection(z.create(o.doc, a.pos));
              else { const d = i.schema.nodes[this.options.nextNodeType] || a.parent.type.contentMatch.defaultType,
                  f = d?.create();
                f && (o.insert(c, f), o.setSelection(z.create(o.doc, c + 1))) } o.scrollIntoView() } return !0 }).run() } } }, addInputRules() { return [yS({ find: /^(?:---|—-|___\s|\*\*\*\s)$/, type: this.type })] } }),
  g1 = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/,
  b1 = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g,
  y1 = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/,
  x1 = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g,
  k1 = Mt.create({ name: "italic", addOptions() { return { HTMLAttributes: {} } }, parseHTML() { return [{ tag: "em" }, { tag: "i", getAttrs: t => t.style.fontStyle !== "normal" && null }, { style: "font-style=normal", clearMark: t => t.type.name === this.name }, { style: "font-style=italic" }] }, renderHTML({ HTMLAttributes: t }) { return ["em", pe(this.options.HTMLAttributes, t), 0] }, addCommands() { return { setItalic: () => ({ commands: t }) => t.setMark(this.name), toggleItalic: () => ({ commands: t }) => t.toggleMark(this.name), unsetItalic: () => ({ commands: t }) => t.unsetMark(this.name) } }, markdownTokenName: "em", parseMarkdown: (t, e) => e.applyMark("italic", e.parseInline(t.tokens || [])), markdownOptions: { htmlReopen: { open: "<em>", close: "</em>" } }, renderMarkdown: (t, e) => `*${e.renderChildren(t)}*`, addKeyboardShortcuts() { return { "Mod-i": () => this.editor.commands.toggleItalic(), "Mod-I": () => this.editor.commands.toggleItalic() } }, addInputRules() { return [Rn({ find: g1, type: this.type }), Rn({ find: y1, type: this.type })] }, addPasteRules() { return [fn({ find: b1, type: this.type }), fn({ find: x1, type: this.type })] } }),
  S1 = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2",
  C1 = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2",
  ga = "numeric",
  ba = "ascii",
  ya = "alpha",
  us = "asciinumeric",
  ns = "alphanumeric",
  xa = "domain",
  pm = "emoji",
  w1 = "scheme",
  v1 = "slashscheme",
  xl = "whitespace";

function M1(t, e) { return t in e || (e[t] = []), e[t] }

function Gn(t, e, n) { e[ga] && (e[us] = !0, e[ns] = !0), e[ba] && (e[us] = !0, e[ya] = !0), e[us] && (e[ns] = !0), e[ya] && (e[ns] = !0), e[ns] && (e[xa] = !0), e[pm] && (e[xa] = !0); for (const r in e) { const s = M1(r, n);
    s.indexOf(t) < 0 && s.push(t) } }

function T1(t, e) { const n = {}; for (const r in e) e[r].indexOf(t) >= 0 && (n[r] = !0); return n }

function gt(t = null) { this.j = {}, this.jr = [], this.jd = null, this.t = t } gt.groups = {};
gt.prototype = { accepts() { return !!this.t }, go(t) { const e = this,
      n = e.j[t]; if (n) return n; for (let r = 0; r < e.jr.length; r++) { const s = e.jr[r][0],
        i = e.jr[r][1]; if (i && s.test(t)) return i } return e.jd }, has(t, e = !1) { return e ? t in this.j : !!this.go(t) }, ta(t, e, n, r) { for (let s = 0; s < t.length; s++) this.tt(t[s], e, n, r) }, tr(t, e, n, r) { r = r || gt.groups; let s; return e && e.j ? s = e : (s = new gt(e), n && r && Gn(e, n, r)), this.jr.push([t, s]), s }, ts(t, e, n, r) { let s = this; const i = t.length; if (!i) return s; for (let o = 0; o < i - 1; o++) s = s.tt(t[o]); return s.tt(t[i - 1], e, n, r) }, tt(t, e, n, r) { r = r || gt.groups; const s = this; if (e && e.j) return s.j[t] = e, e; const i = e; let o, l = s.go(t); if (l ? (o = new gt, Object.assign(o.j, l.j), o.jr.push.apply(o.jr, l.jr), o.jd = l.jd, o.t = l.t) : o = new gt, i) { if (r)
        if (o.t && typeof o.t == "string") { const a = Object.assign(T1(o.t, r), n);
          Gn(i, a, r) } else n && Gn(i, n, r);
      o.t = i } return s.j[t] = o, o } };
const ee = (t, e, n, r, s) => t.ta(e, n, r, s),
  je = (t, e, n, r, s) => t.tr(e, n, r, s),
  Tu = (t, e, n, r, s) => t.ts(e, n, r, s),
  O = (t, e, n, r, s) => t.tt(e, n, r, s),
  en = "WORD",
  ka = "UWORD",
  mm = "ASCIINUMERICAL",
  gm = "ALPHANUMERICAL",
  Ls = "LOCALHOST",
  Sa = "TLD",
  Ca = "UTLD",
  wi = "SCHEME",
  vr = "SLASH_SCHEME",
  ac = "NUM",
  wa = "WS",
  cc = "NL",
  fs = "OPENBRACE",
  hs = "CLOSEBRACE",
  Wi = "OPENBRACKET",
  Vi = "CLOSEBRACKET",
  _i = "OPENPAREN",
  Ui = "CLOSEPAREN",
  Ki = "OPENANGLEBRACKET",
  qi = "CLOSEANGLEBRACKET",
  Ji = "FULLWIDTHLEFTPAREN",
  Gi = "FULLWIDTHRIGHTPAREN",
  Yi = "LEFTCORNERBRACKET",
  Xi = "RIGHTCORNERBRACKET",
  Zi = "LEFTWHITECORNERBRACKET",
  Qi = "RIGHTWHITECORNERBRACKET",
  eo = "FULLWIDTHLESSTHAN",
  to = "FULLWIDTHGREATERTHAN",
  no = "AMPERSAND",
  ro = "APOSTROPHE",
  so = "ASTERISK",
  xn = "AT",
  io = "BACKSLASH",
  oo = "BACKTICK",
  lo = "CARET",
  Yn = "COLON",
  dc = "COMMA",
  ao = "DOLLAR",
  Wt = "DOT",
  co = "EQUALS",
  uc = "EXCLAMATION",
  Nt = "HYPHEN",
  ps = "PERCENT",
  uo = "PIPE",
  fo = "PLUS",
  Ar = "POUND",
  _n = "QUERY",
  fc = "QUOTE",
  bm = "FULLWIDTHMIDDLEDOT",
  hc = "SEMI",
  Vt = "SLASH",
  ms = "TILDE",
  ho = "UNDERSCORE",
  ym = "EMOJI",
  po = "SYM";
var xm = Object.freeze({ __proto__: null, ALPHANUMERICAL: gm, AMPERSAND: no, APOSTROPHE: ro, ASCIINUMERICAL: mm, ASTERISK: so, AT: xn, BACKSLASH: io, BACKTICK: oo, CARET: lo, CLOSEANGLEBRACKET: qi, CLOSEBRACE: hs, CLOSEBRACKET: Vi, CLOSEPAREN: Ui, COLON: Yn, COMMA: dc, DOLLAR: ao, DOT: Wt, EMOJI: ym, EQUALS: co, EXCLAMATION: uc, FULLWIDTHGREATERTHAN: to, FULLWIDTHLEFTPAREN: Ji, FULLWIDTHLESSTHAN: eo, FULLWIDTHMIDDLEDOT: bm, FULLWIDTHRIGHTPAREN: Gi, HYPHEN: Nt, LEFTCORNERBRACKET: Yi, LEFTWHITECORNERBRACKET: Zi, LOCALHOST: Ls, NL: cc, NUM: ac, OPENANGLEBRACKET: Ki, OPENBRACE: fs, OPENBRACKET: Wi, OPENPAREN: _i, PERCENT: ps, PIPE: uo, PLUS: fo, POUND: Ar, QUERY: _n, QUOTE: fc, RIGHTCORNERBRACKET: Xi, RIGHTWHITECORNERBRACKET: Qi, SCHEME: wi, SEMI: hc, SLASH: Vt, SLASH_SCHEME: vr, SYM: po, TILDE: ms, TLD: Sa, UNDERSCORE: ho, UTLD: Ca, UWORD: ka, WORD: en, WS: wa });
const Yt = /[a-z]/;
let Mr = /[a-z]/i,
  vi = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try { Mr = new RegExp("\\p{L}", "u"), vi = new RegExp("\\p{Emoji}", "u") } catch {}
const Xt = /\d/,
  kl = /\s/,
  Au = "\r",
  Sl = `
`,
  A1 = "️",
  N1 = "‍",
  Cl = "￼";
let ii = null,
  oi = null;

function E1(t = []) { const e = {};
  gt.groups = e; const n = new gt;
  ii == null && (ii = Nu(S1)), oi == null && (oi = Nu(C1)), O(n, "'", ro), O(n, "{", fs), O(n, "}", hs), O(n, "[", Wi), O(n, "]", Vi), O(n, "(", _i), O(n, ")", Ui), O(n, "<", Ki), O(n, ">", qi), O(n, "（", Ji), O(n, "）", Gi), O(n, "「", Yi), O(n, "」", Xi), O(n, "『", Zi), O(n, "』", Qi), O(n, "＜", eo), O(n, "＞", to), O(n, "&", no), O(n, "*", so), O(n, "@", xn), O(n, "`", oo), O(n, "^", lo), O(n, ":", Yn), O(n, ",", dc), O(n, "$", ao), O(n, ".", Wt), O(n, "=", co), O(n, "!", uc), O(n, "-", Nt), O(n, "%", ps), O(n, "|", uo), O(n, "+", fo), O(n, "#", Ar), O(n, "?", _n), O(n, '"', fc), O(n, "/", Vt), O(n, ";", hc), O(n, "~", ms), O(n, "_", ho), O(n, "\\", io), O(n, "・", bm); const r = je(n, Xt, ac, {
    [ga]: !0 });
  je(r, Xt, r); const s = je(r, Yt, mm, {
      [us]: !0 }),
    i = je(r, Mr, gm, {
      [ns]: !0 }),
    o = je(n, Yt, en, {
      [ba]: !0 });
  je(o, Xt, s), je(o, Yt, o), je(s, Xt, s), je(s, Yt, s); const l = je(n, Mr, ka, {
    [ya]: !0 });
  je(l, Yt), je(l, Xt, i), je(l, Mr, l), je(i, Xt, i), je(i, Yt), je(i, Mr, i); const a = O(n, Sl, cc, {
      [xl]: !0 }),
    c = O(n, Au, wa, {
      [xl]: !0 }),
    d = je(n, kl, wa, {
      [xl]: !0 });
  O(n, Cl, d), O(c, Sl, a), O(c, Cl, d), je(c, kl, d), O(d, Au), O(d, Sl), je(d, kl, d), O(d, Cl, d); const f = je(n, vi, ym, {
    [pm]: !0 });
  O(f, "#"), je(f, vi, f), O(f, A1, f); const h = O(f, N1);
  O(h, "#"), je(h, vi, f); const p = [
      [Yt, o],
      [Xt, s]
    ],
    m = [
      [Yt, null],
      [Mr, l],
      [Xt, i]
    ]; for (let b = 0; b < ii.length; b++) mn(n, ii[b], Sa, en, p); for (let b = 0; b < oi.length; b++) mn(n, oi[b], Ca, ka, m);
  Gn(Sa, { tld: !0, ascii: !0 }, e), Gn(Ca, { utld: !0, alpha: !0 }, e), mn(n, "file", wi, en, p), mn(n, "mailto", wi, en, p), mn(n, "http", vr, en, p), mn(n, "https", vr, en, p), mn(n, "ftp", vr, en, p), mn(n, "ftps", vr, en, p), Gn(wi, { scheme: !0, ascii: !0 }, e), Gn(vr, { slashscheme: !0, ascii: !0 }, e), t = t.sort((b, g) => b[0] > g[0] ? 1 : -1); for (let b = 0; b < t.length; b++) { const g = t[b][0],
      C = t[b][1] ? {
        [w1]: !0 } : {
        [v1]: !0 };
    g.indexOf("-") >= 0 ? C[xa] = !0 : Yt.test(g) ? Xt.test(g) ? C[us] = !0 : C[ba] = !0 : C[ga] = !0, Tu(n, g, g, C) } return Tu(n, "localhost", Ls, { ascii: !0 }), n.jd = new gt(po), { start: n, tokens: Object.assign({ groups: e }, xm) } }

function km(t, e) { const n = j1(e.replace(/[A-Z]/g, l => l.toLowerCase())),
    r = n.length,
    s = []; let i = 0,
    o = 0; for (; o < r;) { let l = t,
      a = null,
      c = 0,
      d = null,
      f = -1,
      h = -1; for (; o < r && (a = l.go(n[o]));) l = a, l.accepts() ? (f = 0, h = 0, d = l) : f >= 0 && (f += n[o].length, h++), c += n[o].length, i += n[o].length, o++;
    i -= f, o -= h, c -= f, s.push({ t: d.t, v: e.slice(i - c, i), s: i - c, e: i }) } return s }

function j1(t) { const e = [],
    n = t.length; let r = 0; for (; r < n;) { let s = t.charCodeAt(r),
      i, o = s < 55296 || s > 56319 || r + 1 === n || (i = t.charCodeAt(r + 1)) < 56320 || i > 57343 ? t[r] : t.slice(r, r + 2);
    e.push(o), r += o.length } return e }

function mn(t, e, n, r, s) { let i; const o = e.length; for (let l = 0; l < o - 1; l++) { const a = e[l];
    t.j[a] ? i = t.j[a] : (i = new gt(r), i.jr = s.slice(), t.j[a] = i), t = i } return i = new gt(n), i.jr = s.slice(), t.j[e[o - 1]] = i, i }

function Nu(t) { const e = [],
    n = []; let r = 0,
    s = "0123456789"; for (; r < t.length;) { let i = 0; for (; s.indexOf(t[r + i]) >= 0;) i++; if (i > 0) { e.push(n.join("")); for (let o = parseInt(t.substring(r, r + i), 10); o > 0; o--) n.pop();
      r += i } else n.push(t[r]), r++ } return e }
const Ds = { defaultProtocol: "http", events: null, format: Eu, formatHref: Eu, nl2br: !1, tagName: "a", target: null, rel: null, validate: !0, truncate: 1 / 0, className: null, attributes: null, ignoreTags: [], ignoreClasses: [], render: null };

function pc(t, e = null) { let n = Object.assign({}, Ds);
  t && (n = Object.assign(n, t instanceof pc ? t.o : t)); const r = n.ignoreTags,
    s = []; for (let i = 0; i < r.length; i++) s.push(r[i].toUpperCase());
  this.o = n, e && (this.defaultRender = e), this.ignoreTags = s, this.ignoreClasses = n.ignoreClasses.slice() } pc.prototype = { o: Ds, ignoreTags: [], ignoreClasses: [], isIgnoredClass(t) { if (typeof t != "string" || this.ignoreClasses.length === 0) return !1; const e = t.split(/\s+/); for (let n = 0; n < e.length; n++)
      if (this.ignoreClasses.indexOf(e[n]) >= 0) return !0; return !1 }, defaultRender(t) { return t }, check(t) { return this.get("validate", t.toString(), t) }, get(t, e, n) { const r = e != null; let s = this.o[t]; return s && (typeof s == "object" ? (s = n.t in s ? s[n.t] : Ds[t], typeof s == "function" && r && (s = s(e, n))) : typeof s == "function" && r && (s = s(e, n.t, n)), s) }, getObj(t, e, n) { let r = this.o[t]; return typeof r == "function" && e != null && (r = r(e, n.t, n)), r }, render(t) { const e = t.render(this); return (this.get("render", null, t) || this.defaultRender)(e, t.t, t) } };

function Eu(t) { return t }

function Sm(t, e) { this.t = "token", this.v = t, this.tk = e } Sm.prototype = { isLink: !1, toString() { return this.v }, toHref(t) { return this.toString() }, toFormattedString(t) { const e = this.toString(),
      n = t.get("truncate", e, this),
      r = t.get("format", e, this); return n && r.length > n ? r.substring(0, n) + "…" : r }, toFormattedHref(t) { return t.get("formatHref", this.toHref(t.get("defaultProtocol")), this) }, startIndex() { return this.tk[0].s }, endIndex() { return this.tk[this.tk.length - 1].e }, toObject(t = Ds.defaultProtocol) { return { type: this.t, value: this.toString(), isLink: this.isLink, href: this.toHref(t), start: this.startIndex(), end: this.endIndex() } }, toFormattedObject(t) { return { type: this.t, value: this.toFormattedString(t), isLink: this.isLink, href: this.toFormattedHref(t), start: this.startIndex(), end: this.endIndex() } }, validate(t) { return t.get("validate", this.toString(), this) }, render(t) { const e = this,
      n = this.toHref(t.get("defaultProtocol")),
      r = t.get("formatHref", n, this),
      s = t.get("tagName", n, e),
      i = this.toFormattedString(t),
      o = {},
      l = t.get("className", n, e),
      a = t.get("target", n, e),
      c = t.get("rel", n, e),
      d = t.getObj("attributes", n, e),
      f = t.getObj("events", n, e); return o.href = r, l && (o.class = l), a && (o.target = a), c && (o.rel = c), d && Object.assign(o, d), { tagName: s, attributes: o, content: i, eventListeners: f } } };

function Bo(t, e) { class n extends Sm { constructor(s, i) { super(s, i), this.t = t } } for (const r in e) n.prototype[r] = e[r]; return n.t = t, n }
const O1 = Bo("email", { isLink: !0, toHref() { return "mailto:" + this.toString() } }),
  ju = Bo("text"),
  R1 = Bo("nl"),
  li = Bo("url", { isLink: !0, toHref(t = Ds.defaultProtocol) { return this.hasProtocol() ? this.v : `${t}://${this.v}` }, hasProtocol() { const t = this.tk; return t.length >= 2 && t[0].t !== Ls && t[1].t === Yn } }),
  At = t => new gt(t);

function L1({ groups: t }) { const e = t.domain.concat([no, so, xn, io, oo, lo, ao, co, Nt, ac, ps, uo, fo, Ar, Vt, po, ms, ho]),
    n = [ro, Yn, dc, Wt, uc, ps, _n, fc, hc, Ki, qi, fs, hs, Vi, Wi, _i, Ui, Ji, Gi, Yi, Xi, Zi, Qi, eo, to],
    r = [no, ro, so, io, oo, lo, ao, co, Nt, fs, hs, ps, uo, fo, Ar, _n, Vt, po, ms, ho],
    s = At(),
    i = O(s, ms);
  ee(i, r, i), ee(i, t.domain, i); const o = At(),
    l = At(),
    a = At();
  ee(s, t.domain, o), ee(s, t.scheme, l), ee(s, t.slashscheme, a), ee(o, r, i), ee(o, t.domain, o); const c = O(o, xn);
  O(i, xn, c), O(l, xn, c), O(a, xn, c); const d = O(i, Wt);
  ee(d, r, i), ee(d, t.domain, i); const f = At();
  ee(c, t.domain, f), ee(f, t.domain, f); const h = O(f, Wt);
  ee(h, t.domain, f); const p = At(O1);
  ee(h, t.tld, p), ee(h, t.utld, p), O(c, Ls, p); const m = O(f, Nt);
  O(m, Nt, m), ee(m, t.domain, f), ee(p, t.domain, f), O(p, Wt, h), O(p, Nt, m); const b = O(o, Nt),
    g = O(o, Wt);
  O(b, Nt, b), ee(b, t.domain, o), ee(g, r, i), ee(g, t.domain, o); const x = At(li);
  ee(g, t.tld, x), ee(g, t.utld, x), ee(x, t.domain, o), ee(x, r, i), O(x, Wt, g), O(x, Nt, b), O(x, xn, c); const C = O(x, Yn),
    T = At(li);
  ee(C, t.numeric, T); const M = At(li),
    N = At();
  ee(M, e, M), ee(M, n, N), ee(N, e, M), ee(N, n, N), O(x, Vt, M), O(T, Vt, M), O(x, _n, N), O(x, Ar, M), O(T, _n, N), O(T, Ar, M); const j = O(l, Yn),
    I = O(a, Yn),
    E = O(I, Vt),
    H = O(E, Vt);
  ee(l, t.domain, o), O(l, Wt, g), O(l, Nt, b), ee(a, t.domain, o), O(a, Wt, g), O(a, Nt, b), ee(j, t.domain, M), O(j, Vt, M), O(j, _n, M), ee(H, t.domain, M), ee(H, e, M), O(H, Vt, M); const _ = [
    [fs, hs],
    [Wi, Vi],
    [_i, Ui],
    [Ki, qi],
    [Ji, Gi],
    [Yi, Xi],
    [Zi, Qi],
    [eo, to]
  ]; for (let oe = 0; oe < _.length; oe++) { const [ce, xe] = _[oe], ie = O(M, ce);
    O(N, ce, ie); const Se = At(li);
    ee(ie, e, Se); const q = At();
    ee(ie, n, q), O(ie, xe, M), ee(Se, e, Se), ee(Se, n, q), ee(q, e, Se), ee(q, n, q), O(Se, xe, M), O(q, xe, M) } return O(s, Ls, x), O(s, cc, R1), { start: s, tokens: xm } }

function D1(t, e, n) { let r = n.length,
    s = 0,
    i = [],
    o = []; const l = []; for (; s < r;) { let a = t,
      c = null,
      d = null,
      f = 0,
      h = null,
      p = -1,
      m = []; for (; s < r && !(c = a.go(n[s].t));) o.push(n[s++]); for (; s < r && (d = c || a.go(n[s].t));)
      if (c = null, a = d, s++, f++, a.accepts()) p = 0, h = a, m = [];
      else if (p >= 0 && p++, m.push(a), l[s] && l[s].has(a)) break; for (let b = 0, g = s - m.length + 1; b < m.length; b++, g++)(l[g] || (l[g] = new Set)).add(m[b]); if (p < 0) s -= f, s < r && (o.push(n[s]), s++);
    else { o.length > 0 && (i.push(wl(ju, e, o)), o = []), s -= p, f -= p; const b = h.t,
        g = n.slice(s - f, s);
      i.push(wl(b, e, g)) } } return o.length > 0 && i.push(wl(ju, e, o)), i }

function wl(t, e, n) { const r = n[0].s,
    s = n[n.length - 1].e,
    i = e.slice(r, s); return new t(i, n) }
const I1 = typeof console < "u" && console && console.warn || (() => {}),
  P1 = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.",
  Ae = { scanner: null, parser: null, tokenQueue: [], pluginQueue: [], customSchemes: [], initialized: !1 };

function $1() { return gt.groups = {}, Ae.scanner = null, Ae.parser = null, Ae.tokenQueue = [], Ae.pluginQueue = [], Ae.customSchemes = [], Ae.initialized = !1, Ae }

function Ou(t, e = !1) { if (Ae.initialized && I1(`linkifyjs: already initialized - will not register custom scheme "${t}" ${P1}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(t)) throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  Ae.customSchemes.push([t, e]) }

function B1() { Ae.scanner = E1(Ae.customSchemes); for (let t = 0; t < Ae.tokenQueue.length; t++) Ae.tokenQueue[t][1]({ scanner: Ae.scanner });
  Ae.parser = L1(Ae.scanner.tokens); for (let t = 0; t < Ae.pluginQueue.length; t++) Ae.pluginQueue[t][1]({ scanner: Ae.scanner, parser: Ae.parser }); return Ae.initialized = !0, Ae }

function mc(t) { return Ae.initialized || B1(), D1(Ae.parser.start, t, km(Ae.scanner.start, t)) } mc.scan = km;

function Cm(t, e = null, n = null) { if (e && typeof e == "object") { if (n) throw Error(`linkifyjs: Invalid link type ${e}; must be a string`);
    n = e, e = null } const r = new pc(n),
    s = mc(t),
    i = []; for (let o = 0; o < s.length; o++) { const l = s[o];
    l.isLink && (!e || l.t === e) && r.check(l) && i.push(l.toFormattedObject(r)) } return i }
const zo = "[\0-   ᠎ -\u2029 　]",
  z1 = new RegExp(zo),
  F1 = new RegExp(`${zo}$`),
  H1 = new RegExp(`${zo}+$`),
  W1 = new RegExp(zo, "g");

function V1(t, e, n) { var r, s; const i = t.doc.resolve(e.to); if (!(!((r = i.nodeBefore) === null || r === void 0) && r.isText)) return; const o = (s = t.doc.textBetween(e.from, e.to, "￼", "￼").match(H1)) === null || s === void 0 ? void 0 : s[0]; if (!o) return; const l = e.to - o.length,
    a = Io(l, e.to, t.doc).filter(f => f.mark.type === n); if (!a.length) return; const { nodeAfter: c } = i; if (c && a.some(f => f.mark.isInSet(c.marks))) return; const d = t.storedMarks;
  t.removeMark(l, e.to, n), t.setStoredMarks(d), t.selection.empty && t.selection.from === e.to && t.removeStoredMark(n) }

function _1(t) { return t.length === 1 ? t[0].isLink : t.length === 3 && t[1].isLink ? ["()", "[]"].includes(t[0].value + t[2].value) : !1 }

function U1(t) { return new ae({ key: new ye("autolink"), appendTransaction: (e, n, r) => { const s = e.some(a => a.docChanged) && !n.doc.eq(r.doc),
        i = e.some(a => a.getMeta("preventAutolink")); if (!s || i) return; const { tr: o } = r, l = wp(n.doc, [...e]); if (!e.some(G0)) { const a = [];
        l.steps.forEach((c, d) => { if (!(c instanceof Oe) || !c.slice.size) return; const f = l.mapping.slice(d + 1),
            h = f.map(c.from, 1),
            p = f.map(c.from + c.slice.size, -1);
          h < p && a.push({ from: h, to: p }) }), a.sort((c, d) => d.to - c.to), a.forEach(c => V1(o, c, t.type)) } if (Do(l).forEach(({ newRange: a }) => { const c = Hx(r.doc, a, h => h.isTextblock); let d, f; if (c.length > 1) d = c[0], f = r.doc.textBetween(d.pos, d.pos + d.node.nodeSize, void 0, " ");
          else if (c.length) { const h = r.doc.textBetween(a.from, a.to, " ", " "); if (!F1.test(h)) return;
            d = c[0], f = r.doc.textBetween(d.pos, a.to, void 0, " ") } if (d && f) { const h = f.split(z1).filter(Boolean); if (h.length <= 0) return !1; const p = h[h.length - 1],
              m = d.pos + f.lastIndexOf(p); if (!p) return !1; const b = mc(p).map(g => g.toObject(t.defaultProtocol)); if (!_1(b)) return !1;
            b.filter(g => g.isLink).map(g => ({ ...g, from: m + g.start + 1, to: m + g.end + 1 })).filter(g => r.schema.marks.code ? !r.doc.rangeHasMark(g.from, g.to, r.schema.marks.code) : !0).filter(g => t.validate(g.value)).filter(g => t.shouldAutoLink(g.value)).forEach(g => { Io(g.from, g.to, r.doc).some(x => x.mark.type === t.type) || o.addMark(g.from, g.to, t.type.create({ href: g.href })) }) } }), !!o.steps.length) return o } }) }

function K1(t) { return new ae({ key: new ye("handleClickLink"), props: { handleClick: (e, n, r) => { if (r.button !== 0 || !e.editable) return !1; let s = null; if (r.target instanceof HTMLAnchorElement) s = r.target;
        else { const a = r.target; if (!a) return !1; const c = t.editor.view.dom;
          s = a.closest("a"), s && !c.contains(s) && (s = null) } if (!s) return !1; let i = !1; if (t.enableClickSelection && (i = t.editor.commands.extendMarkRange(t.type.name)), t.openOnClick) { var o, l; const a = Np(e.state, t.type.name),
            c = (o = s.href) !== null && o !== void 0 ? o : a.href,
            d = (l = s.target) !== null && l !== void 0 ? l : a.target;
          c && (window.open(c, d), i = !0) } return i } } }) }
const q1 = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)$/,
  J1 = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)/g;

function wm(t, e) { let n = 0; for (let r = e - 1; r >= 0 && t[r] === "\\"; r -= 1) n += 1; return n % 2 === 1 }

function G1(t, e) { let n = 0,
    r = 0; for (; r < e;) { if (t[r] !== "`") { r += 1; continue } if (n === 0 && wm(t, r)) { r += 1; continue } let s = 0; for (; r < e && t[r] === "`";) s += 1, r += 1;
    n === 0 ? n = s : s === n && (n = 0) } return n > 0 }

function vm(t, e, n) { var r, s; const [, i, o] = e; return (e.index ? t[e.index - 1] : void 0) === "!" || wm(t, (r = e.index) !== null && r !== void 0 ? r : 0) || G1(t, (s = e.index) !== null && s !== void 0 ? s : 0) ? !1 : !!i.trim() && n(o) }

function Mm(t) { var e, n; const [r, s, i, , o, l, a] = t, c = (e = o ?? l) !== null && e !== void 0 ? e : a; return { index: (n = t.index) !== null && n !== void 0 ? n : 0, text: r, replaceWith: s, data: { href: i, title: c || null, markdown: !0 } } }

function Y1(t, e) { return t.index < e.index + e.text.length && e.index < t.index + t.text.length }

function Tm(t) { var e, n, r; return { href: (e = t.data) === null || e === void 0 ? void 0 : e.href, title: (n = (r = t.data) === null || r === void 0 ? void 0 : r.title) !== null && n !== void 0 ? n : null } }

function X1(t) { const e = Rn({ find: n => { const r = q1.exec(n); return !r || !vm(n, r, t.isAllowedHref) ? null : Mm(r) }, type: t.type, getAttributes: Tm }); return new Ws({ find: e.find, handler: n => { const r = e.handler(n); return r !== null && n.state.tr.steps.length && n.state.tr.setMeta("preventAutolink", !0), r } }) }

function Z1(t) { const e = fn({ find: n => { var r, s; const i = []; for (const l of n.matchAll(J1)) vm(n, l, t.isAllowedHref) && i.push(Mm(l)); const o = ((r = (s = t.findPlainUrls) === null || s === void 0 ? void 0 : s.call(t, n)) !== null && r !== void 0 ? r : []).filter(l => !i.some(a => Y1(a, l))); return [...i, ...o] }, type: t.type, getAttributes: Tm }); return new Fp({ find: e.find, handler: n => { var r; const s = e.handler(n); return s !== null && n.state.tr.steps.length && (!((r = n.match.data) === null || r === void 0) && r.markdown) && n.state.tr.setMeta("preventAutolink", !0), s } }) }

function Q1(t) { return new ae({ key: new ye("handlePasteLink"), props: { handlePaste: (e, n, r) => { const { shouldAutoLink: s } = t, { state: i } = e, { selection: o } = i, { empty: l } = o; if (l) return !1; let a = "";
        r.content.forEach(d => { a += d.textContent }); const c = Cm(a, { defaultProtocol: t.defaultProtocol }).find(d => d.isLink && d.value === a); return !a || !c || s !== void 0 && !s(c.value) ? !1 : t.editor.commands.setMark(t.type, { href: c.href }) } } }) }

function Zt(t, e) { const n = ["http", "https", "ftp", "ftps", "mailto", "tel", "callto", "sms", "cid", "xmpp"]; return e && e.forEach(r => { const s = typeof r == "string" ? r : r.scheme;
    s && n.push(s) }), !t || t.replace(W1, "").match(new RegExp(`^(?:(?:${n.map(r=>r.replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&")).join("|")}):|[^a-z]|[a-z0-9+.\\-]+(?:[^a-z+.\\-:]|$))`, "i")) }
const ev = Mt.create({ name: "link", priority: 1e3, keepOnSplit: !1, exitable: !0, onCreate() { this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach(t => { if (typeof t == "string") { Ou(t); return } Ou(t.scheme, t.optionalSlashes) }) }, onDestroy() { $1() }, inclusive() { return this.options.autolink }, addOptions() { return { openOnClick: !0, enableClickSelection: !1, linkOnPaste: !0, markdownLinks: !1, autolink: !0, protocols: [], defaultProtocol: "http", HTMLAttributes: { target: "_blank", rel: "noopener noreferrer nofollow", class: null }, isAllowedUri: (t, e) => !!Zt(t, e.protocols), validate: t => !!t, shouldAutoLink: t => { const e = /^[a-z][a-z0-9+.-]*:\/\//i.test(t),
            n = /^[a-z][a-z0-9+.-]*:/i.test(t); if (e || n && !t.includes("@")) return !0; const r = (t.includes("@") ? t.split("@").pop() : t).split(/[/?#:]/)[0]; return !(/^\d{1,3}(\.\d{1,3}){3}$/.test(r) || !/\./.test(r)) } } }, addAttributes() { var t, e, n; return { href: { default: null, parseHTML(r) { return r.getAttribute("href") } }, target: { default: (t = this.options.HTMLAttributes.target) !== null && t !== void 0 ? t : null }, rel: { default: (e = this.options.HTMLAttributes.rel) !== null && e !== void 0 ? e : null }, class: { default: (n = this.options.HTMLAttributes.class) !== null && n !== void 0 ? n : null }, title: { default: null } } }, parseHTML() { return [{ tag: "a[href]", getAttrs: t => { const e = t.getAttribute("href"); return !e || !this.options.isAllowedUri(e, { defaultValidate: n => !!Zt(n, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? !1 : null } }] }, renderHTML({ HTMLAttributes: t }) { return this.options.isAllowedUri(t.href, { defaultValidate: e => !!Zt(e, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? ["a", pe(this.options.HTMLAttributes, t), 0] : ["a", pe(this.options.HTMLAttributes, { ...t, href: "" }), 0] }, markdownTokenName: "link", parseMarkdown: (t, e) => e.applyMark("link", e.parseInline(t.tokens || []), { href: t.href, title: t.title || null }), renderMarkdown: (t, e) => { var n, r, s, i; const o = (n = (r = t.attrs) === null || r === void 0 ? void 0 : r.href) !== null && n !== void 0 ? n : "",
        l = (s = (i = t.attrs) === null || i === void 0 ? void 0 : i.title) !== null && s !== void 0 ? s : "",
        a = e.renderChildren(t); return l ? `[${a}](${o} "${l}")` : `[${a}](${o})` }, addCommands() { return { setLink: t => ({ chain: e }) => { const { href: n } = t; return this.options.isAllowedUri(n, { defaultValidate: r => !!Zt(r, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? e().setMark(this.name, t).setMeta("preventAutolink", !0).run() : !1 }, toggleLink: t => ({ chain: e }) => { const { href: n } = t || {}; return n && !this.options.isAllowedUri(n, { defaultValidate: r => !!Zt(r, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) ? !1 : e().toggleMark(this.name, t, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run() }, unsetLink: () => ({ chain: t }) => t().unsetMark(this.name, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run() } }, addInputRules() { return this.options.markdownLinks ? [X1({ type: this.type, isAllowedHref: t => this.options.isAllowedUri(t, { defaultValidate: e => !!Zt(e, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }) })] : [] }, addPasteRules() { const t = e => { const n = []; if (e) { const { protocols: r, defaultProtocol: s } = this.options;
          Cm(e).filter(i => i.isLink && this.options.isAllowedUri(i.value, { defaultValidate: o => !!Zt(o, r), protocols: r, defaultProtocol: s })).forEach(i => { this.options.shouldAutoLink(i.value) && n.push({ text: i.value, data: { href: i.href }, index: i.start }) }) } return n }; return this.options.markdownLinks ? [Z1({ type: this.type, isAllowedHref: e => this.options.isAllowedUri(e, { defaultValidate: n => !!Zt(n, this.options.protocols), protocols: this.options.protocols, defaultProtocol: this.options.defaultProtocol }), findPlainUrls: t })] : [fn({ find: t, type: this.type, getAttributes: e => { var n; return { href: (n = e.data) === null || n === void 0 ? void 0 : n.href } } })] }, addProseMirrorPlugins() { const t = [],
        { protocols: e, defaultProtocol: n } = this.options; return this.options.autolink && t.push(U1({ type: this.type, defaultProtocol: this.options.defaultProtocol, validate: r => this.options.isAllowedUri(r, { defaultValidate: s => !!Zt(s, e), protocols: e, defaultProtocol: n }), shouldAutoLink: this.options.shouldAutoLink })), t.push(K1({ type: this.type, editor: this.editor, openOnClick: this.options.openOnClick === "whenNotEditable" ? !0 : this.options.openOnClick, enableClickSelection: this.options.enableClickSelection })), this.options.linkOnPaste && t.push(Q1({ editor: this.editor, defaultProtocol: this.options.defaultProtocol, type: this.type, shouldAutoLink: this.options.shouldAutoLink })), t } }),
  tv = "listItem",
  Ru = "textStyle",
  Lu = /^\s*([-+*])\s$/,
  Am = it.create({ name: "bulletList", addOptions() { return { itemTypeName: "listItem", HTMLAttributes: {}, keepMarks: !1, keepAttributes: !1 } }, group: "block list", content() { return `${this.options.itemTypeName}+` }, parseHTML() { return [{ tag: "ul" }] }, renderHTML({ HTMLAttributes: t }) { return ["ul", pe(this.options.HTMLAttributes, t), 0] }, markdownTokenName: "list", parseMarkdown: (t, e) => t.type !== "list" || t.ordered ? [] : { type: "bulletList", content: t.items ? e.parseChildren(t.items) : [] }, renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "", markdownOptions: { indentsContent: !0 }, addCommands() { return { toggleBulletList: () => ({ commands: t, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(tv, this.editor.getAttributes(Ru)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) } }, addKeyboardShortcuts() { return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() } }, addInputRules() { let t = Fr({ find: Lu, type: this.type }); return (this.options.keepMarks || this.options.keepAttributes) && (t = Fr({ find: Lu, type: this.type, keepMarks: this.options.keepMarks, keepAttributes: this.options.keepAttributes, getAttributes: () => this.editor.getAttributes(Ru), editor: this.editor })), [t] } }),
  nv = (t, e, n) => { const { selection: r } = t; if (!r.empty) return null; const { $from: s } = r; if (!s.parent.isTextblock || s.parentOffset !== s.parent.content.size) return null; let i = -1; for (let p = s.depth; p > 0; p -= 1)
      if (s.node(p).type.name === e) { i = p; break } if (i < 0) return null; const o = s.node(i),
      l = s.index(i); if (l + 1 >= o.childCount) return null; const a = o.child(l + 1); if (!n.includes(a.type.name)) return null; const c = t.schema.nodes[e]; let d = !1; if (a.forEach(p => { p.type === c && p.childCount > 1 && (d = !0) }), !d) return null; const f = t.doc.resolve(s.after()).nodeAfter; if (!f || !n.includes(f.type.name)) return null; const h = []; return f.forEach(p => { h.push(p) }), h.length === 0 ? null : { listItemDepth: i, nestedList: f, nestedListPos: s.after(), insertPos: s.after(i), items: h } },
  rv = (t, e, n, r) => { const s = nv(t, n, r); if (!s) return !1; const { selection: i } = t, { nestedList: o, nestedListPos: l, insertPos: a, items: c } = s, d = t.tr;
    d.delete(l, l + o.nodeSize); const f = d.mapping.map(a); return d.insert(f, A.from(c)), d.setSelection(i.map(d.doc, d.mapping)), e && e(d), !0 },
  sv = (t, e, n) => rv(t.state, t.view.dispatch, e, n),
  Nm = (t, e) => se.create({ name: `${t}BranchingDeleteKeymap`, priority: 101, addKeyboardShortcuts() { const n = () => sv(this.editor, t, e); return { Delete: n, "Mod-Delete": n } } }),
  Em = [
    [1e3, "m"],
    [900, "cm"],
    [500, "d"],
    [400, "cd"],
    [100, "c"],
    [90, "xc"],
    [50, "l"],
    [40, "xl"],
    [10, "x"],
    [9, "ix"],
    [5, "v"],
    [4, "iv"],
    [1, "i"]
  ],
  ai = "abcdefghijklmnopqrstuvwxyz",
  jm = String.raw`\d+|[ivxlcdmIVXLCDM]+|${"[a-zA-Z]{1,2}"}`;

function Fo(t) { let e = t,
    n = ""; for (const [r, s] of Em)
    for (; e >= r;) n += s, e -= r; return n }

function gc(t) { return Fo(t).toUpperCase() }

function Om(t) { const e = t.toLowerCase(); let n = 0,
    r = 0; for (; n < e.length;) { let s = !1; for (const [i, o] of Em)
      if (e.startsWith(o, n)) { r += i, n += o.length, s = !0; break } if (!s) return 0 } return r }

function iv(t) { if (!/^[ivxlcdmIVXLCDM]+$/.test(t)) return !1; const e = Om(t); return e <= 0 ? !1 : (t === t.toLowerCase() ? Fo(e) : gc(e)) === t }

function ov(t) { const e = t.toLowerCase(); if (e.length === 1) return e.charCodeAt(0) - 97 + 1; if (e.length === 2) { const n = e.charCodeAt(0) - 97,
      r = e.charCodeAt(1) - 97; return (n + 1) * 26 + r + 1 } return 0 }

function mo(t) { if (t <= 26) return ai[t - 1]; const e = Math.floor((t - 1) / 26) - 1,
    n = (t - 1) % 26; return e < 0 ? ai[n] : ai[e] + ai[n] }

function Ho(t) { if (!(!t || /^\d+$/.test(t))) { if (iv(t)) return t === t.toLowerCase() ? "i" : "I"; if (/^[a-z]{1,2}$/.test(t)) return "a"; if (/^[A-Z]{1,2}$/.test(t)) return "A" } }

function bc(t) { if (/^\d+$/.test(t)) return parseInt(t, 10); const e = Ho(t); if (e === "i" || e === "I") return Om(t); if (e === "a" || e === "A") { const r = ov(t); return r > 0 ? r : 1 } const n = parseInt(t, 10); return Number.isNaN(n) ? 1 : n }

function lv(t, e) { if (t === "numeric") return String(e); switch (t) {
    case "a":
      return mo(e);
    case "A":
      return mo(e).toUpperCase();
    case "i":
      return Fo(e);
    case "I":
      return gc(e);
    default:
      return String(e) } }

function av(t) { var e; if (t.length === 0) return !1; const n = (e = Ho(t[0])) !== null && e !== void 0 ? e : "numeric",
    r = bc(t[0]); if (r < 1) return !1; for (let s = 0; s < t.length; s++) { const i = lv(n, r + s); if (t[s] !== i) return !1 } return !0 }

function cv(t) { return { type: Ho(t), start: bc(t) } }

function dv(t) { const { type: e, start: n } = cv(t), r = {}; return e && (r.type = e), n !== 1 && (r.start = n), r }

function uv(t, e, n = ". ") { const r = e + 1; if (!t || t === "1") return `${r}${n}`; switch (t) {
    case "a":
      return `${mo(r)}${n}`;
    case "A":
      return `${mo(r).toUpperCase()}${n}`;
    case "i":
      return `${Fo(r)}${n}`;
    case "I":
      return `${gc(r)}${n}`;
    default:
      return `${r}${n}` } }

function fv(t) { var e, n; const r = (e = t.tokens) === null || e === void 0 ? void 0 : e[0]; return !!(t.text && ((n = t.tokens) === null || n === void 0 ? void 0 : n.length) === 1 && r?.type === "list" && r.ordered && r.raw === t.text) }

function hv(t, e) { return e.tokenizeInline ? e.parseInline(e.tokenizeInline(t)) : e.parseInline([{ type: "text", raw: t, text: t }]) }
const Rm = it.create({ name: "listItem", addOptions() { return { HTMLAttributes: {}, bulletListTypeName: "bulletList", orderedListTypeName: "orderedList" } }, content: "paragraph block*", defining: !0, parseHTML() { return [{ tag: "li" }] }, renderHTML({ HTMLAttributes: t }) { return ["li", pe(this.options.HTMLAttributes, t), 0] }, markdownTokenName: "list_item", parseMarkdown: (t, e) => { var n; if (t.type !== "list_item") return []; const r = (n = e.parseBlockChildren) !== null && n !== void 0 ? n : e.parseChildren; let s = []; if (t.tokens && t.tokens.length > 0) { if (fv(t)) return { type: "listItem", content: [{ type: "paragraph", content: hv(t.text || "", e) }] }; if (t.tokens.some(i => i.type === "paragraph")) s = r(t.tokens);
        else { const i = t.tokens[0]; if (i && i.type === "text" && i.tokens && i.tokens.length > 0) { if (s = [{ type: "paragraph", content: e.parseInline(i.tokens) }], t.tokens.length > 1) { const o = r(t.tokens.slice(1));
              s.push(...o) } } else s = r(t.tokens) } } return s.length === 0 && (s = [{ type: "paragraph", content: [] }]), { type: "listItem", content: s } }, renderMarkdown: (t, e, n) => $p(t, e, r => { if (r.parentType === "bulletList") return "- "; if (r.parentType === "orderedList") { var s, i; const o = ((s = r.meta) === null || s === void 0 || (s = s.parentAttrs) === null || s === void 0 ? void 0 : s.start) || 1; return uv((i = r.meta) === null || i === void 0 || (i = i.parentAttrs) === null || i === void 0 ? void 0 : i.type, o - 1 + (r.index || 0), ". ") } return "- " }, n, { alignNestedToPrefix: n?.parentType === "orderedList" }), addExtensions() { return [Nm(this.name, [this.options.bulletListTypeName, this.options.orderedListTypeName])] }, addKeyboardShortcuts() { return { Enter: () => this.editor.commands.splitListItem(this.name), Tab: () => this.editor.commands.sinkListItem(this.name), "Shift-Tab": () => this.editor.commands.liftListItem(this.name) } } }),
  yc = (t, e) => { const { $from: n } = e.selection, r = qe(t, e.schema); let s = null,
      i = n.depth,
      o = n.pos,
      l = null; for (; i > 0 && l === null;) s = n.node(i), s.type === r ? l = i : (i -= 1, o -= 1); return l === null ? null : { $pos: e.doc.resolve(o), depth: l } },
  Lm = (t, e) => { const n = yc(t, e); if (!n) return !1; const [, r] = Xx(e, t, n.$pos.pos + 4); return r },
  pv = (t, e, n) => { const { $anchor: r } = t.selection, s = Math.max(0, r.pos - 2), i = t.doc.resolve(s).node(); return !(!i || !n.includes(i.type.name)) },
  Du = (t, e, n) => { if (t.commands.undoInputRule()) return !0; if (t.state.selection.from !== t.state.selection.to) return !1; if (!un(t.state, e) && pv(t.state, e, n)) { const { $anchor: i } = t.state.selection, o = t.state.doc.resolve(i.before() - 1), l = [];
      o.node().descendants((d, f) => { d.type.name === e && l.push({ node: d, pos: f }) }); const a = l.at(-1); if (!a) return !1; const c = t.state.doc.resolve(o.start() + a.pos + 1); return t.chain().cut({ from: i.start() - 1, to: i.end() + 1 }, c.end()).joinForward().run() } if (!un(t.state, e) || !nk(t.state)) return !1; const { $from: r } = t.state.selection, s = r.depth - 1; return r.node(s).type !== t.schema.nodes[e] || r.index(s) !== 0 ? !1 : t.chain().liftListItem(e).run() },
  mv = (t, e) => { const n = Lm(t, e),
      r = yc(t, e); return !r || !n ? !1 : n > r.depth },
  gv = (t, e) => { const n = Lm(t, e),
      r = yc(t, e); return !r || !n ? !1 : n < r.depth },
  Iu = (t, e) => { if (!un(t.state, e) || !tk(t.state, e)) return !1; const { selection: n } = t.state, { $from: r, $to: s } = n; return !n.empty && r.sameParent(s) ? !1 : mv(e, t.state) ? t.chain().focus(t.state.selection.from + 4).lift(e).joinBackward().run() : gv(e, t.state) ? t.chain().joinForward().joinBackward().run() : t.commands.joinItemForward() },
  bv = (t, e, n) => { const { state: r } = t, { selection: s } = r; if (!s.empty) return !1; const { $from: i } = s; if (i.parentOffset !== 0 || !i.parent.isTextblock || un(r, e)) return !1; const o = Zx(i); if (!o || !n.includes(o.type.name)) return !1; const l = o.lastChild; if (!l || l.type.name !== e) return !1; const a = i.parent; if (!l.canReplace(l.childCount, l.childCount, A.from(a))) return !1; const c = i.before(),
      d = i.after(),
      f = c - 2; return t.commands.command(({ tr: h, dispatch: p }) => (p && (h.delete(c, d).insert(f, A.from(a)), h.setSelection(z.create(h.doc, f + 1)), h.scrollIntoView()), !0)) },
  Dm = se.create({ name: "listKeymap", addOptions() { return { listTypes: [{ itemName: "listItem", wrapperNames: ["bulletList", "orderedList"] }, { itemName: "taskItem", wrapperNames: ["taskList"] }] } }, addKeyboardShortcuts() { return { Delete: ({ editor: t }) => { let e = !1; return this.options.listTypes.forEach(({ itemName: n }) => { t.state.schema.nodes[n] !== void 0 && Iu(t, n) && (e = !0) }), e }, "Mod-Delete": ({ editor: t }) => { let e = !1; return this.options.listTypes.forEach(({ itemName: n }) => { t.state.schema.nodes[n] !== void 0 && Iu(t, n) && (e = !0) }), e }, Backspace: ({ editor: t }) => { let e = !1; return this.options.listTypes.forEach(({ itemName: n, wrapperNames: r }) => { t.state.schema.nodes[n] !== void 0 && Du(t, n, r) && (e = !0) }), e }, "Mod-Backspace": ({ editor: t }) => { let e = !1; return this.options.listTypes.forEach(({ itemName: n, wrapperNames: r }) => { t.state.schema.nodes[n] !== void 0 && Du(t, n, r) && (e = !0) }), e }, Tab: ({ editor: t }) => { for (const { itemName: e, wrapperNames: n } of this.options.listTypes)
            if (t.state.schema.nodes[e] !== void 0 && bv(t, e, n)) return !0; return !1 } } } }),
  go = new RegExp(`^(\\s*)(${jm})([.)])\\s+(.*)$`),
  yv = /^\s/,
  Tr = { heading: /^#{1,6}(?:\s|$)/, bulletItem: /^[-+*]\s+/, codeFence: /^(?:```|~~~)/, blockMath: /^\$\$/, thematicBreak: /^(?:(?:-[ \t]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})$/ };

function xv(t) { return go.test(t.trimStart()) }

function kv(t) { const e = t.trimStart(); return Tr.bulletItem.test(e) || xv(e) || Tr.heading.test(e) || Tr.thematicBreak.test(e) && !e.startsWith("-") || /^>\s?/.test(e) || Tr.codeFence.test(e) || Tr.blockMath.test(e) }

function Sv(t) { return Object.values(Tr).some(e => e.test(t)) }

function Cv(t) { const e = [],
    n = []; let r = !1; return t.forEach(s => { if (r) { n.push(s); return } if (s.trim() === "") { r = !0, n.push(s); return } if (e.length > 0 && kv(s)) { r = !0, n.push(s); return } e.push(s) }), { paragraphLines: e, blockLines: n } }

function Pu(t) { const e = []; let n = 0,
    r = 0; for (; n < t.length;) { const s = t[n],
      i = s.match(go); if (!i) break; const [, o, l, a, c] = i, d = o.length, f = parseInt(l, 10), h = isNaN(f) ? Ho(l) : void 0, p = isNaN(f) ? bc(l) : f, m = [c]; let b = n + 1; const g = [s]; let x = !1; for (; b < t.length;) { const C = t[b]; if (C.match(go)) break; if (C.trim() === "") g.push(C), m.push(""), x = !0, b += 1;
      else if (C.match(yv)) { const T = C.length - C.trimStart().length,
          M = d + l.length + 1;
        g.push(C), m.push(C.slice(Math.min(T, M))), b += 1 } else { if (x || Sv(C)) break;
        g.push(C), m.push(C), b += 1 } } e.push({ indent: d, number: p, type: h, content: m.join(`
`).trim(), contentLines: m, raw: g.join(`
`) }), r = b, n = b } return [e, r] }
const wv = new RegExp(`^(${jm})([.)])\\s+(.+)$`);

function vv(t) { const e = t.split(`
`).filter(r => r.trim().length > 0); if (e.length === 0) return null; const n = []; for (const r of e) { const s = r.trim().match(wv); if (!s) return null;
    n.push({ marker: s[1], content: s[3] }) } return av(n.map(r => r.marker)) ? { type: "orderedList", attrs: dv(n[0].marker), content: n.map(r => ({ type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: r.content }] }] })) } : null }

function Im(t, e, n) { const r = []; let s = 0; for (; s < t.length;) { const i = t[s]; if (i.indent === e) { const { paragraphLines: o, blockLines: l } = Cv(i.contentLines), a = o.join(`
`).trim(), c = [];
      a && c.push({ type: "paragraph", raw: a, tokens: n.inlineTokens(a) }); const d = l.join(`
`).trim(); if (d) { const p = n.blockTokens(d);
        c.push(...p) } let f = s + 1; const h = []; for (; f < t.length && t[f].indent > e;) h.push(t[f]), f += 1; if (h.length > 0) { const p = Im(h, Math.min(...h.map(m => m.indent)), n);
        c.push({ type: "list", ordered: !0, start: h[0].number, typeMarker: h[0].type, items: p, raw: h.map(m => m.raw).join(`
`) }) } r.push({ type: "list_item", raw: i.raw, tokens: c }), s = f } else s += 1 } return r }

function Mv(t, e) { return t.map(n => { if (n.type !== "list_item") return e.parseChildren([n])[0]; const r = []; return n.tokens && n.tokens.length > 0 && n.tokens.forEach(s => { if (s.type === "paragraph" || s.type === "list" || s.type === "blockquote" || s.type === "code") r.push(...e.parseChildren([s]));
      else if (s.type === "text" && s.tokens) { const i = e.parseChildren([s]);
        r.push({ type: "paragraph", content: i }) } else { const i = e.parseChildren([s]);
        i.length > 0 && r.push(...i) } }), { type: "listItem", content: r } }) }
const Tv = 64;

function $u(t, e) { const n = []; let r = 0; for (; n.length < e;) { const s = t.indexOf(`
`, r); if (s === -1) return n.push(t.slice(r)), n;
    n.push(t.slice(r, s)), r = s + 1 } return n }

function Av(t) { const e = t.indexOf(`
`),
    n = e === -1 ? t : t.slice(0, e); if (!go.test(n)) return [
    [], 0, []
  ]; let r = Tv,
    s = $u(t, r),
    i = Pu(s); for (; i[1] === s.length && s.length === r;) r *= 2, s = $u(t, r), i = Pu(s); return [i[0], i[1], s] }
const Nv = "listItem",
  Bu = "textStyle",
  zu = /^(\d+)\.\s$/;

function Fu(t) { const e = t.match(/list-style-type\s*:\s*([^;]+)/i); if (!e) return null; switch (e[1].trim().toLowerCase()) {
    case "upper-roman":
      return "I";
    case "lower-roman":
      return "i";
    case "upper-alpha":
    case "upper-latin":
      return "A";
    case "lower-alpha":
    case "lower-latin":
      return "a";
    default:
      return null } }
const Pm = it.create({ name: "orderedList", addOptions() { return { itemTypeName: "listItem", HTMLAttributes: {}, keepMarks: !1, keepAttributes: !1 } }, group: "block list", content() { return `${this.options.itemTypeName}+` }, addAttributes() { return { start: { default: 1, parseHTML: t => t.hasAttribute("start") ? parseInt(t.getAttribute("start") || "", 10) : 1 }, type: { default: null, parseHTML: t => { const e = t.getAttribute("type"); if (e) return e; const n = t.getAttribute("style"); if (n) { const s = Fu(n); if (s) return s } const r = t.querySelector("li"); if (r) { const s = r.getAttribute("style"); if (s) { const i = Fu(s); if (i) return i } } return null } } } }, parseHTML() { return [{ tag: "ol" }] }, renderHTML({ HTMLAttributes: t }) { const { start: e, type: n, ...r } = t, s = pe(this.options.HTMLAttributes, r); return e !== 1 && (s.start = e), n && n !== "1" && (s.type = n), ["ol", s, 0] }, markdownTokenName: "list", parseMarkdown: (t, e) => { if (t.type !== "list" || !t.ordered) return []; const n = t.start || 1,
        r = t.typeMarker,
        s = t.items ? Mv(t.items, e) : [],
        i = {}; return n !== 1 && (i.start = n), r && (i.type = r), Object.keys(i).length > 0 ? { type: "orderedList", attrs: i, content: s } : { type: "orderedList", content: s } }, renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "", markdownTokenizer: { name: "orderedList", level: "block", start: () => -1, tokenize: (t, e, n) => { var r, s; const [i, o, l] = Av(t); if (i.length === 0) return; const a = Im(i, i[0].indent, n); if (a.length !== 0) return { type: "list", ordered: !0, start: ((r = i[0]) === null || r === void 0 ? void 0 : r.number) || 1, typeMarker: (s = i[0]) === null || s === void 0 ? void 0 : s.type, items: a, raw: l.slice(0, o).join(`
`) } } }, markdownOptions: { indentsContent: !0 }, addCommands() { return { toggleOrderedList: () => ({ commands: t, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(Nv, this.editor.getAttributes(Bu)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) } }, addKeyboardShortcuts() { return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() } }, addProseMirrorPlugins() { return [new ae({ props: { handlePaste: (t, e) => { var n, r; const s = (n = e.clipboardData) === null || n === void 0 ? void 0 : n.getData("text/html"); if (s?.trim()) return !1; const i = (r = e.clipboardData) === null || r === void 0 ? void 0 : r.getData("text/plain"); if (!i) return !1; const o = vv(i); if (!o) return !1; try { const l = t.state.schema.nodeFromJSON(o),
                a = t.state.tr.replaceSelectionWith(l); return t.dispatch(a), !0 } catch { return !1 } } } })] }, addInputRules() { const t = (n, r) => (!r.attrs.type || r.attrs.type === "1") && r.childCount + r.attrs.start === +n[1]; let e = Fr({ find: zu, type: this.type, getAttributes: n => ({ start: +n[1] }), joinPredicate: t }); return (this.options.keepMarks || this.options.keepAttributes) && (e = Fr({ find: zu, type: this.type, keepMarks: this.options.keepMarks, keepAttributes: this.options.keepAttributes, getAttributes: n => ({ start: +n[1], ...this.editor.getAttributes(Bu) }), joinPredicate: t, editor: this.editor })), [e] } }),
  Ev = /^\s*(\[([( |x])?\])\s$/,
  jv = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0",
  Ov = (t, e, n) => { var r; return (n == null || (r = n.checkboxLabel) === null || r === void 0 ? void 0 : r.call(n, t, e)) || `Task item checkbox for ${t.textContent||"empty task item"}` },
  Rv = it.create({ name: "taskItem", addOptions() { return { nested: !1, HTMLAttributes: {}, taskListTypeName: "taskList", a11y: void 0 } }, content() { return this.options.nested ? "paragraph block*" : "paragraph+" }, defining: !0, addAttributes() { return { checked: { default: !1, keepOnSplit: !1, parseHTML: t => { const e = t.getAttribute("data-checked"); return e === "" || e === "true" }, renderHTML: t => ({ "data-checked": t.checked }) } } }, parseHTML() { return [{ tag: `li[data-type="${this.name}"]`, priority: 51, contentElement: t => { var e; return (e = t.querySelector("div")) !== null && e !== void 0 ? e : t } }] }, renderHTML({ node: t, HTMLAttributes: e }) { return ["li", pe(this.options.HTMLAttributes, e, { "data-type": this.name }), ["label", ["input", { type: "checkbox", checked: t.attrs.checked ? "checked" : null }],
          ["span"]
        ],
        ["div", 0]
      ] }, parseMarkdown: (t, e) => { const n = []; if (t.tokens && t.tokens.length > 0 ? n.push(e.createNode("paragraph", {}, e.parseInline(t.tokens))) : t.text ? n.push(e.createNode("paragraph", {}, [e.createNode("text", { text: t.text })])) : n.push(e.createNode("paragraph", {}, [])), t.nestedTokens && t.nestedTokens.length > 0) { const r = e.parseChildren(t.nestedTokens);
        n.push(...r) } return e.createNode("taskItem", { checked: t.checked || !1 }, n) }, renderMarkdown: (t, e) => { var n; const r = `- [${!((n=t.attrs)===null||n===void 0)&&n.checked?"x":" "}] `; return $p(t, e, r) }, addExtensions() { return this.options.nested ? [Nm(this.name, [this.options.taskListTypeName])] : [] }, addKeyboardShortcuts() { const t = { Enter: () => this.editor.commands.splitListItem(this.name), "Shift-Tab": () => this.editor.commands.liftListItem(this.name) }; return this.options.nested ? { ...t, Tab: () => this.editor.commands.sinkListItem(this.name) } : t }, addNodeView() { return ({ node: t, HTMLAttributes: e, getPos: n, editor: r }) => { const s = document.createElement("li"),
          i = document.createElement("label"),
          o = document.createElement("span"),
          l = document.createElement("input"),
          a = document.createElement("div");
        o.style.cssText = jv; const c = f => { const h = Ov(f, f.attrs.checked, this.options.a11y);
          l.setAttribute("aria-label", h), o.textContent = h };
        c(t), i.contentEditable = "false", l.type = "checkbox", l.addEventListener("mousedown", f => f.preventDefault()), l.addEventListener("change", f => { if (!r.isEditable && !this.options.onReadOnlyChecked) { l.checked = !l.checked; return } const { checked: h } = f.target;
          r.isEditable && typeof n == "function" && r.chain().focus(void 0, { scrollIntoView: !1 }).command(({ tr: p }) => { const m = n(); if (typeof m != "number") return !1; const b = p.doc.nodeAt(m); return p.setNodeMarkup(m, void 0, { ...b?.attrs, checked: h }), !0 }).run(), !r.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(t, h) || (l.checked = !l.checked)) }), Object.entries(this.options.HTMLAttributes).forEach(([f, h]) => { s.setAttribute(f, h) }), s.dataset.checked = t.attrs.checked, l.checked = t.attrs.checked, i.append(l, o), s.append(i, a), Object.entries(e).forEach(([f, h]) => { s.setAttribute(f, h) }); let d = new Set(Object.keys(e)); return { dom: s, contentDOM: a, update: f => { if (f.type !== this.type) return !1;
            s.dataset.checked = f.attrs.checked, l.checked = f.attrs.checked, c(f); const h = r.extensionManager.attributes,
              p = js(f, h),
              m = new Set(Object.keys(p)),
              b = this.options.HTMLAttributes; return d.forEach(g => { m.has(g) || (g in b ? s.setAttribute(g, b[g]) : s.removeAttribute(g)) }), Object.entries(p).forEach(([g, x]) => { x == null ? g in b ? s.setAttribute(g, b[g]) : s.removeAttribute(g) : s.setAttribute(g, x) }), d = m, !0 } } } }, addInputRules() { return [Fr({ find: Ev, type: this.type, getAttributes: t => ({ checked: t[t.length - 1] === "x" }) })] } }),
  Lv = it.create({ name: "taskList", addOptions() { return { itemTypeName: "taskItem", HTMLAttributes: {} } }, group: "block list", content() { return `${this.options.itemTypeName}+` }, parseHTML() { return [{ tag: `ul[data-type="${this.name}"]`, priority: 51 }] }, renderHTML({ HTMLAttributes: t }) { return ["ul", pe(this.options.HTMLAttributes, t, { "data-type": this.name }), 0] }, parseMarkdown: (t, e) => e.createNode("taskList", {}, e.parseChildren(t.items || [])), renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "", markdownTokenizer: { name: "taskList", level: "block", start(t) { var e; const n = (e = t.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) === null || e === void 0 ? void 0 : e.index; return n !== void 0 ? n : -1 }, tokenize(t, e, n) { const r = i => { const o = Jd(i, { itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/, extractItemData: l => ({ indentLevel: l[1].length, mainContent: l[4], checked: l[3].toLowerCase() === "x" }), createToken: (l, a) => ({ type: "taskItem", raw: "", mainContent: l.mainContent, indentLevel: l.indentLevel, checked: l.checked, text: l.mainContent, tokens: n.inlineTokens(l.mainContent), nestedTokens: a }), customNestedParser: r }, n); if (o) { const l = { type: "taskList", raw: o.raw, items: o.items },
                a = i.slice(o.raw.length); return a.trim() ? [l, ...n.blockTokens(a)] : [l] } return n.blockTokens(i) },
          s = Jd(t, { itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/, extractItemData: i => ({ indentLevel: i[1].length, mainContent: i[4], checked: i[3].toLowerCase() === "x" }), createToken: (i, o) => ({ type: "taskItem", raw: "", mainContent: i.mainContent, indentLevel: i.indentLevel, checked: i.checked, text: i.mainContent, tokens: n.inlineTokens(i.mainContent), nestedTokens: o }), customNestedParser: r }, n); if (s) return { type: "taskList", raw: s.raw, items: s.items } } }, markdownOptions: { indentsContent: !0 }, addCommands() { return { toggleTaskList: () => ({ commands: t }) => t.toggleList(this.name, this.options.itemTypeName) } }, addKeyboardShortcuts() { return { "Mod-Shift-9": () => this.editor.commands.toggleTaskList() } } });
se.create({ name: "listKit", addExtensions() { const t = []; return this.options.bulletList !== !1 && t.push(Am.configure(this.options.bulletList)), this.options.listItem !== !1 && t.push(Rm.configure(this.options.listItem)), this.options.listKeymap !== !1 && t.push(Dm.configure(this.options.listKeymap)), this.options.orderedList !== !1 && t.push(Pm.configure(this.options.orderedList)), this.options.taskItem !== !1 && t.push(Rv.configure(this.options.taskItem)), this.options.taskList !== !1 && t.push(Lv.configure(this.options.taskList)), t } });
const ci = "&nbsp;",
  vl = " ",
  Dv = it.create({ name: "paragraph", priority: 1e3, addOptions() { return { HTMLAttributes: {} } }, group: "block", content: "inline*", parseHTML() { return [{ tag: "p" }] }, renderHTML({ HTMLAttributes: t }) { return ["p", pe(this.options.HTMLAttributes, t), 0] }, parseMarkdown: (t, e) => { const n = t.tokens || []; if (n.length === 1 && n[0].type === "image") return e.parseChildren([n[0]]); const r = e.parseInline(n); return n.length === 1 && n[0].type === "text" && (n[0].raw === ci || n[0].text === ci || n[0].raw === vl || n[0].text === vl) && r.length === 1 && r[0].type === "text" && (r[0].text === ci || r[0].text === vl) ? e.createNode("paragraph", void 0, []) : e.createNode("paragraph", void 0, r) }, renderMarkdown: (t, e, n) => { if (!t) return ""; const r = Array.isArray(t.content) ? t.content : []; if (r.length === 0) { var s, i; const o = Array.isArray(n == null || (s = n.previousNode) === null || s === void 0 ? void 0 : s.content) ? n.previousNode.content : []; return (n == null || (i = n.previousNode) === null || i === void 0 ? void 0 : i.type) === "paragraph" && o.length === 0 ? ci : "" } return e.renderChildren(r) }, addCommands() { return { setParagraph: () => ({ commands: t }) => t.setNode(this.name) } }, addKeyboardShortcuts() { return { "Mod-Alt-0": () => this.editor.commands.setParagraph() } } }),
  Iv = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/,
  Pv = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g,
  $v = Mt.create({ name: "strike", addOptions() { return { HTMLAttributes: {} } }, parseHTML() { return [{ tag: "s" }, { tag: "del" }, { tag: "strike" }, { style: "text-decoration", consuming: !1, getAttrs: t => t.includes("line-through") ? {} : !1 }] }, renderHTML({ HTMLAttributes: t }) { return ["s", pe(this.options.HTMLAttributes, t), 0] }, markdownTokenName: "del", parseMarkdown: (t, e) => e.applyMark("strike", e.parseInline(t.tokens || [])), renderMarkdown: (t, e) => `~~${e.renderChildren(t)}~~`, addCommands() { return { setStrike: () => ({ commands: t }) => t.setMark(this.name), toggleStrike: () => ({ commands: t }) => t.toggleMark(this.name), unsetStrike: () => ({ commands: t }) => t.unsetMark(this.name) } }, addKeyboardShortcuts() { return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() } }, addInputRules() { return [Rn({ find: Iv, type: this.type })] }, addPasteRules() { return [fn({ find: Pv, type: this.type })] } }),
  Bv = it.create({ name: "text", group: "inline", parseMarkdown: t => ({ type: "text", text: t.text || "" }), renderMarkdown: t => t.text || "" }),
  $m = Mt.create({ name: "underline", addOptions() { return { HTMLAttributes: {} } }, parseHTML() { return [{ tag: "u" }, { style: "text-decoration", consuming: !1, getAttrs: t => t.includes("underline") ? {} : !1 }] }, renderHTML({ HTMLAttributes: t }) { return ["u", pe(this.options.HTMLAttributes, t), 0] }, parseMarkdown(t, e) { return e.applyMark(this.name || "underline", e.parseInline(t.tokens || [])) }, renderMarkdown(t, e) { return `++${e.renderChildren(t)}++` }, markdownTokenizer: { name: "underline", level: "inline", start(t) { return t.indexOf("++") }, tokenize(t, e, n) { const r = /^(\+\+)([\s\S]+?)(\+\+)/.exec(t); if (!r) return; const s = r[2].trim(); return { type: "underline", raw: r[0], text: s, tokens: n.inlineTokens(s) } } }, addCommands() { return { setUnderline: () => ({ commands: t }) => t.setMark(this.name), toggleUnderline: () => ({ commands: t }) => t.toggleMark(this.name), unsetUnderline: () => ({ commands: t }) => t.unsetMark(this.name) } }, addKeyboardShortcuts() { return { "Mod-u": () => this.editor.commands.toggleUnderline(), "Mod-U": () => this.editor.commands.toggleUnderline() } } });

function zv(t = {}) { return new ae({ view(e) { return new Fv(e, t) } }) } class Fv { constructor(e, n) { var r;
    this.editorView = e, this.cursorPos = null, this.element = null, this.timeout = -1, this.lastDragEvent = null, this.width = (r = n.width) !== null && r !== void 0 ? r : 1, this.color = n.color === !1 ? void 0 : n.color || "black", this.class = n.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map(s => { let i = o => { this[s](o) }; return e.dom.addEventListener(s, i), { name: s, handler: i } }) } destroy() { this.setCursor(null), this.handlers.forEach(({ name: e, handler: n }) => this.editorView.dom.removeEventListener(e, n)) } update(e, n) { if (this.cursorPos != null && n.doc != e.state.doc)
      if (this.lastDragEvent) { let r = this.computeTarget(this.lastDragEvent);
        r == this.cursorPos ? this.updateOverlay() : this.setCursor(r) } else this.updateOverlay() } setCursor(e) { e != this.cursorPos && (this.cursorPos = e, e == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay()) } updateOverlay() { let e = this.editorView.state.doc.resolve(this.cursorPos),
      n = !e.parent.inlineContent,
      r, s = this.editorView.dom,
      i = s.getBoundingClientRect(),
      o = i.width / s.offsetWidth,
      l = i.height / s.offsetHeight; if (n) { let f = e.nodeBefore,
        h = e.nodeAfter; if (f || h) { let p = this.editorView.nodeDOM(this.cursorPos - (f ? f.nodeSize : 0)); if (p) { let m = p.getBoundingClientRect(),
            b = f ? m.bottom : m.top;
          f && h && (b = (b + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2); let g = this.width / 2 * l;
          r = { left: m.left, right: m.right, top: b - g, bottom: b + g } } } } if (!r) { let f = this.editorView.coordsAtPos(this.cursorPos),
        h = this.width / 2 * o;
      r = { left: f.left - h, right: f.left + h, top: f.top, bottom: f.bottom } } let a = this.editorView.dom.offsetParent;
    this.element || (this.element = a.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", n), this.element.classList.toggle("prosemirror-dropcursor-inline", !n); let c, d; if (!a || a == document.body && getComputedStyle(a).position == "static") c = -pageXOffset, d = -pageYOffset;
    else { let f = a.getBoundingClientRect(),
        h = f.width / a.offsetWidth,
        p = f.height / a.offsetHeight;
      c = f.left - a.scrollLeft * h, d = f.top - a.scrollTop * p } this.element.style.left = (r.left - c) / o + "px", this.element.style.top = (r.top - d) / l + "px", this.element.style.width = (r.right - r.left) / o + "px", this.element.style.height = (r.bottom - r.top) / l + "px" } scheduleRemoval(e) { clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), e) } computeTarget(e) { let n = this.editorView.posAtCoords({ left: e.clientX, top: e.clientY }),
      r = n && n.inside >= 0 && this.editorView.state.doc.nodeAt(n.inside),
      s = r && r.type.spec.disableDropCursor,
      i = typeof s == "function" ? s(this.editorView, n, e) : s; if (!n || i) return null; let o = n.pos; if (this.editorView.dragging && this.editorView.dragging.slice) { let l = sh(this.editorView.state.doc, o, this.editorView.dragging.slice);
      l != null && (o = l) } return o } dragover(e) { if (!this.editorView.editable) return;
    this.lastDragEvent = e; let n = this.computeTarget(e);
    n != null && (this.setCursor(n), this.scheduleRemoval(5e3)) } dragend() { this.scheduleRemoval(20) } drop() { this.scheduleRemoval(20) } dragleave(e) { this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null) } } class Re extends G { constructor(e) { super(e, e) } map(e, n) { let r = e.resolve(n.map(this.head)); return Re.valid(r) ? new Re(r) : G.near(r) } content() { return $.empty } eq(e) { return e instanceof Re && e.head == this.head } toJSON() { return { type: "gapcursor", pos: this.head } } static fromJSON(e, n) { if (typeof n.pos != "number") throw new RangeError("Invalid input for GapCursor.fromJSON"); return new Re(e.resolve(n.pos)) } getBookmark() { return new xc(this.anchor) } static valid(e) { let n = e.parent; if (n.inlineContent || !Hv(e) || !Wv(e)) return !1; let r = n.type.spec.allowGapCursor; if (r != null) return r; let s = n.contentMatchAt(e.index()).defaultType; return s && s.isTextblock } static findGapCursorFrom(e, n, r = !1) { e: for (;;) { if (!r && Re.valid(e)) return e; let s = e.pos,
        i = null; for (let o = e.depth;; o--) { let l = e.node(o); if (n > 0 ? e.indexAfter(o) < l.childCount : e.index(o) > 0) { i = l.child(n > 0 ? e.indexAfter(o) : e.index(o) - 1); break } else if (o == 0) return null;
        s += n; let a = e.doc.resolve(s); if (Re.valid(a)) return a } for (;;) { let o = n > 0 ? i.firstChild : i.lastChild; if (!o) { if (i.isAtom && !i.isText && !K.isSelectable(i)) { e = e.doc.resolve(s + i.nodeSize * n), r = !1; continue e } break } i = o, s += n; let l = e.doc.resolve(s); if (Re.valid(l)) return l } return null } } } Re.prototype.visible = !1;
Re.findFrom = Re.findGapCursorFrom;
G.jsonID("gapcursor", Re);
class xc { constructor(e) { this.pos = e } map(e) { return new xc(e.map(this.pos)) } resolve(e) { let n = e.resolve(this.pos); return Re.valid(n) ? new Re(n) : G.near(n) } }

function Bm(t) { return t.isAtom || t.spec.isolating || t.spec.createGapCursor }

function Hv(t) { for (let e = t.depth; e >= 0; e--) { let n = t.index(e),
      r = t.node(e); if (n == 0) { if (r.type.spec.isolating) return !0; continue } for (let s = r.child(n - 1);; s = s.lastChild) { if (s.childCount == 0 && !s.inlineContent || Bm(s.type)) return !0; if (s.inlineContent) return !1 } } return !0 }

function Wv(t) { for (let e = t.depth; e >= 0; e--) { let n = t.indexAfter(e),
      r = t.node(e); if (n == r.childCount) { if (r.type.spec.isolating) return !0; continue } for (let s = r.child(n);; s = s.firstChild) { if (s.childCount == 0 && !s.inlineContent || Bm(s.type)) return !0; if (s.inlineContent) return !1 } } return !0 }

function Vv() { return new ae({ props: { decorations: qv, createSelectionBetween(t, e, n) { return e.pos == n.pos && Re.valid(n) ? new Re(n) : null }, handleClick: Uv, handleKeyDown: _v, handleDOMEvents: { beforeinput: Kv } } }) }
const _v = ec({ ArrowLeft: di("horiz", -1), ArrowRight: di("horiz", 1), ArrowUp: di("vert", -1), ArrowDown: di("vert", 1) });

function di(t, e) { const n = t == "vert" ? e > 0 ? "down" : "up" : e > 0 ? "right" : "left"; return function(r, s, i) { let o = r.selection,
      l = e > 0 ? o.$to : o.$from,
      a = o.empty; if (o instanceof z) { if (!i.endOfTextblock(n) || l.depth == 0) return !1;
      a = !1, l = r.doc.resolve(e > 0 ? l.after() : l.before()) } let c = Re.findGapCursorFrom(l, e, a); return c ? (s && s(r.tr.setSelection(new Re(c))), !0) : !1 } }

function Uv(t, e, n) { if (!t || !t.editable) return !1; let r = t.state.doc.resolve(e); if (!Re.valid(r)) return !1; let s = t.posAtCoords({ left: n.clientX, top: n.clientY }); return s && s.inside > -1 && K.isSelectable(t.state.doc.nodeAt(s.inside)) ? !1 : (t.dispatch(t.state.tr.setSelection(new Re(r))), !0) }

function Kv(t, e) { if (e.inputType != "insertCompositionText" || !(t.state.selection instanceof Re)) return !1; let { $from: n } = t.state.selection, r = n.parent.contentMatchAt(n.index()).findWrapping(t.state.schema.nodes.text); if (!r) return !1; let s = A.empty; for (let o = r.length - 1; o >= 0; o--) s = A.from(r[o].createAndFill(null, s)); let i = t.state.tr.replace(n.pos, n.pos, new $(s, 0, 0)); return i.setSelection(z.near(i.doc.resolve(n.pos + 1))), t.dispatch(i), !1 }

function qv(t) { if (!(t.selection instanceof Re)) return null; let e = document.createElement("div"); return e.className = "ProseMirror-gapcursor", re.create(t.doc, [De.widget(t.selection.head, e, { key: "gapcursor" })]) } se.create({ name: "characterCount", addOptions() { return { limit: null, autoTrim: !0, mode: "textSize", textCounter: t => t.length, wordCounter: t => t.split(" ").filter(e => e !== "").length } }, addStorage() { return { characters: () => 0, words: () => 0 } }, onBeforeCreate() { this.storage.characters = t => { const e = t?.node || this.editor.state.doc; if ((t?.mode || this.options.mode) === "textSize") { const n = e.textBetween(0, e.content.size, void 0, " "); return this.options.textCounter(n) } return e.nodeSize }, this.storage.words = t => { const e = t?.node || this.editor.state.doc,
        n = e.textBetween(0, e.content.size, " ", " "); return this.options.wordCounter(n) } }, addProseMirrorPlugins() { let t = !1; return [new ae({ key: new ye("characterCount"), appendTransaction: (e, n, r) => { if (t) return; const s = this.options.limit,
          i = this.options.autoTrim; if (s == null || s === 0 || i === !1) { t = !0; return } const o = this.storage.characters({ node: r.doc }); if (o > s) { const l = o - s,
            a = 0,
            c = l;
          console.warn(`[CharacterCount] Initial content exceeded limit of ${s} characters. Content was automatically trimmed.`); const d = r.tr.deleteRange(a, c); return t = !0, d } t = !0 }, filterTransaction: (e, n) => { const r = this.options.limit; if (!e.docChanged || r === 0 || r === null || r === void 0) return !0; const s = this.storage.characters({ node: n.doc }),
          i = this.storage.characters({ node: e.doc }); if (i <= r || s > r && i > r && i <= s) return !0; if (s > r && i > r && i > s || !e.getMeta("paste")) return !1; const o = e.selection.$head.pos,
          l = o - (i - r),
          a = o; return e.deleteRange(l, a), !(this.storage.characters({ node: e.doc }) > r) } })] } });
const Jv = se.create({ name: "dropCursor", addOptions() { return { color: "currentColor", width: 1, class: void 0 } }, addProseMirrorPlugins() { return [zv(this.options)] } });
se.create({ name: "focus", addOptions() { return { className: "has-focus", mode: "all" } }, addProseMirrorPlugins() { return [new ae({ key: new ye("focus"), props: { decorations: ({ doc: t, selection: e }) => { const { isEditable: n, isFocused: r } = this.editor, { anchor: s } = e, i = []; if (!n || !r) return re.create(t, []); let o = 0;
          this.options.mode === "deepest" && t.descendants((a, c) => { if (!a.isText) { if (!(s >= c && s <= c + a.nodeSize - 1)) return !1;
              o += 1 } }); let l = 0; return t.descendants((a, c) => { if (a.isText || !(s >= c && s <= c + a.nodeSize - 1)) return !1; if (l += 1, this.options.mode === "deepest" && o - l > 0 || this.options.mode === "shallowest" && l > 1) return this.options.mode === "deepest";
            i.push(De.node(c, c + a.nodeSize, { class: this.options.className })) }), re.create(t, i) } } })] } });
const Gv = se.create({ name: "gapCursor", addProseMirrorPlugins() { return [Vv()] }, extendNodeSchema(t) { var e; const n = { name: t.name, options: t.options, storage: t.storage }; return { allowGapCursor: (e = fe(V(t, "allowGapCursor", n))) !== null && e !== void 0 ? e : null } } }),
  zm = "placeholder",
  Hu = new ye("tiptap__placeholder");

function Fm(t) { const { editor: e, placeholder: n, dataAttribute: r, pos: s, node: i, isEmptyDoc: o, hasAnchor: l, classes: { emptyNode: a, emptyEditor: c } } = t, d = [a]; return o && d.push(c), De.node(s, s + i.nodeSize, { class: d.join(" "), [r]: typeof n == "function" ? n({ editor: e, node: i, pos: s, hasAnchor: l }) : n }) }

function Hm(t, e) { return typeof t == "function" ? t(e) : t }

function Wm({ editor: t, options: e, dataAttribute: n, doc: r, selection: s, from: i, to: o }) { const { anchor: l } = s, a = [], c = t.isEmpty; return r.nodesBetween(i, o, (d, f) => { const h = l >= f && l <= f + d.nodeSize,
      p = !d.isLeaf && Hs(d); return d.type.isTextblock && (h || !e.showOnlyCurrent) && p && a.push(Fm({ editor: t, isEmptyDoc: c, dataAttribute: n, hasAnchor: h, placeholder: e.placeholder, classes: { emptyEditor: e.emptyEditorClass, emptyNode: Hm(e.emptyNodeClass, { editor: t, node: d, pos: f, hasAnchor: h }) }, node: d, pos: f })), e.includeChildren }), a }

function Vm({ editor: t, options: e, dataAttribute: n, doc: r, selection: s }) { if (!(t.isEditable || !e.showOnlyWhenEditable)) return null; const { anchor: i } = s, o = [], l = t.isEmpty; if (e.showOnlyCurrent && !e.includeChildren) { const a = r.resolve(i),
      c = a.depth > 0 ? a.node(1) : a.nodeAfter,
      d = a.depth > 0 ? a.before(1) : i; if (c && c.type.isTextblock && Hs(c)) { const f = i >= d && i <= d + c.nodeSize;
      o.push(Fm({ editor: t, isEmptyDoc: l, dataAttribute: n, hasAnchor: f, placeholder: e.placeholder, classes: { emptyEditor: e.emptyEditorClass, emptyNode: Hm(e.emptyNodeClass, { editor: t, node: c, pos: d, hasAnchor: f }) }, node: c, pos: d })) } } else o.push(...Wm({ editor: t, options: e, dataAttribute: n, doc: r, selection: s, from: 0, to: r.content.size })); return re.create(r, o) }

function gs(t, e) { const n = t.resolve(e); if (n.depth === 0) { var r; const i = (r = n.nodeAfter) !== null && r !== void 0 ? r : n.nodeBefore; if (!i) return { from: e, to: e }; const o = n.nodeAfter ? e : e - i.nodeSize; return { from: o, to: o + i.nodeSize } } const s = n.before(1); return { from: s, to: s + n.node(1).nodeSize } }

function bs(t, e) { return { from: Math.max(0, e.from - 1), to: Math.min(t.content.size, e.to - 1) } }

function Yv(t, e, n) { const r = []; return t.forEach((s, i) => { const o = i,
      l = o + s.nodeSize,
      a = o + 1,
      c = l + 1;
    a < n && c > e && r.push({ from: o, to: l }) }), r }

function Xv(t) { if (t.length === 0) return []; const e = [...t].sort((r, s) => r.from - s.from),
    n = [{ ...e[0] }]; for (let r = 1; r < e.length; r += 1) { const s = n[n.length - 1],
      i = e[r];
    i.from <= s.to ? s.to = Math.max(s.to, i.to) : n.push({ ...i }) } return n }

function Zv(t, e) { const n = Yv(t, e.from, e.to); return n.push(bs(t, gs(t, e.from))), e.to > e.from ? n.push(bs(t, gs(t, Math.min(e.to, t.content.size + 1) - 1))) : e.from < t.content.size + 1 && n.push(bs(t, gs(t, Math.min(e.from + 1, t.content.size)))), n }

function Qv(t, e, n) { const r = []; if (t.docChanged) { const s = Do(t); for (const i of s) r.push(...Zv(n.doc, i.newRange)) } return t.selectionSet && (r.push(bs(n.doc, gs(n.doc, t.mapping.map(e.selection.anchor)))), r.push(bs(n.doc, gs(n.doc, n.selection.anchor)))), Xv(r) }

function eM(t, e, n) { const r = Math.max(0, Math.min(t, n.content.size)); return { from: r, to: Math.max(r, Math.min(e, n.content.size)) } }

function tM({ decorations: t, ranges: e, editor: n, options: r, dataAttribute: s, doc: i, selection: o }) { let l = t; for (const a of e) { const { from: c, to: d } = eM(a.from, a.to, i), f = l.find(c, d).filter(p => p.from >= c && p.to <= d);
    f.length && (l = l.remove(f)); const h = Wm({ editor: n, options: r, dataAttribute: s, doc: i, selection: o, from: c, to: d });
    h.length && (l = l.add(i, h)) } return l }

function nM({ editor: t, options: e, dataAttribute: n }) { return { init(r, s) { const i = Vm({ editor: t, options: e, dataAttribute: n, doc: s.doc, selection: s.selection }); return i ?? re.empty }, apply(r, s, i, o) { return !r.docChanged && !r.selectionSet ? s : tM({ decorations: s.map(r.mapping, r.doc), ranges: Qv(r, i, o), editor: t, options: e, dataAttribute: n, doc: o.doc, selection: o.selection }) } } }

function rM(t) { return t.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "").replace(/^[0-9-]+/, "").replace(/^-+/, "").toLowerCase() }

function sM({ editor: t, options: e }) { const n = e.dataAttribute ? `data-${rM(e.dataAttribute)}` : `data-${zm}`,
    r = e.showOnlyCurrent && !e.includeChildren; return new ae({ key: Hu, ...r ? {} : { state: nM({ editor: t, options: e, dataAttribute: n }) }, props: { decorations: r ? ({ doc: s, selection: i }) => Vm({ editor: t, options: e, dataAttribute: n, doc: s, selection: i }) : s => { var i; return e.showOnlyWhenEditable && !t.isEditable ? re.empty : (i = Hu.getState(s)) !== null && i !== void 0 ? i : re.empty } } }) } se.create({ name: "placeholder", addOptions() { return { emptyEditorClass: "is-editor-empty", emptyNodeClass: "is-empty", dataAttribute: zm, placeholder: "Write something …", showOnlyWhenEditable: !0, showOnlyCurrent: !0, includeChildren: !1 } }, addProseMirrorPlugins() { return [sM({ editor: this.editor, options: this.options })] } });

function va(t, e) { return !t.selection.empty && !Ep(t.selection) && e.isEditable }

function iM(t, e) { return va(t, e) && !e.isFocused && !e.view.dragging }

function oM() { var t;
  (t = window.getSelection()) === null || t === void 0 || t.removeAllRanges() }

function lM(t) { t.focus() } se.create({ name: "selection", addOptions() { return { className: "selection" } }, addProseMirrorPlugins() { const { editor: t, options: e } = this; return [new ae({ key: new ye("selection"), props: { decorations(n) { return iM(n, t) ? re.create(n.doc, [De.inline(n.selection.from, n.selection.to, { class: e.className })]) : null }, handleDOMEvents: { blur(n) { return va(n.state, t) && oM(), !1 }, focus(n) { return va(n.state, t) && requestAnimationFrame(() => {!t.isDestroyed && n.hasFocus() && lM(n) }), !1 } } } })] } });

function Wu({ types: t, node: e }) { return e && Array.isArray(t) && t.includes(e.type) || e?.type === t }
const aM = se.create({ name: "trailingNode", addOptions() { return { node: void 0, notAfter: [] } }, addProseMirrorPlugins() { var t; const e = new ye(this.name),
        n = this.options.node || ((t = this.editor.schema.topNodeType.contentMatch.defaultType) === null || t === void 0 ? void 0 : t.name) || "paragraph",
        r = Object.entries(this.editor.schema.nodes).map(([, s]) => s).filter(s => (this.options.notAfter || []).concat(n).includes(s.name)); return [new ae({ key: e, appendTransaction: (s, i, o) => { const { doc: l, tr: a, schema: c } = o, d = e.getState(o), f = l.content.size, h = c.nodes[n]; if (!s.some(p => p.getMeta("skipTrailingNode")) && d) return a.insert(f, h.create()) }, state: { init: (s, i) => { const o = i.tr.doc.lastChild; return !Wu({ node: o, types: r }) }, apply: (s, i) => { if (!s.docChanged || s.getMeta("__uniqueIDTransaction")) return i; const o = s.doc.lastChild; return !Wu({ node: o, types: r }) } } })] } }),
  cM = se.create({ name: "undoRedo", addOptions() { return { depth: 100, newGroupDelay: 500 } }, addCommands() { return { undo: () => ({ state: t, dispatch: e }) => dp(t, e), redo: () => ({ state: t, dispatch: e }) => up(t, e) } }, addProseMirrorPlugins() { return [J0(this.options)] }, addKeyboardShortcuts() { return { "Mod-z": () => this.editor.commands.undo(), "Shift-Mod-z": () => this.editor.commands.redo(), "Mod-y": () => this.editor.commands.redo(), "Mod-я": () => this.editor.commands.undo(), "Shift-Mod-я": () => this.editor.commands.redo() } } }),
  Vu = se.create({ name: "starterKit", addExtensions() { const t = []; if (this.options.bold !== !1 && t.push(i1.configure(this.options.bold)), this.options.blockquote !== !1 && t.push(e1.configure(this.options.blockquote)), this.options.bulletList !== !1 && t.push(Am.configure(this.options.bulletList)), this.options.code !== !1 && t.push(c1.configure(this.options.code)), this.options.codeBlock !== !1 && t.push(f1.configure(this.options.codeBlock)), this.options.document !== !1 && t.push(sm.configure(this.options.document)), this.options.dropcursor !== !1 && t.push(Jv.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && t.push(Gv.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && t.push(h1.configure(this.options.hardBreak)), this.options.heading !== !1 && t.push(p1.configure(this.options.heading)), this.options.undoRedo !== !1 && t.push(cM.configure(this.options.undoRedo)), this.options.horizontalRule !== !1 && t.push(m1.configure(this.options.horizontalRule)), this.options.italic !== !1 && t.push(k1.configure(this.options.italic)), this.options.listItem !== !1 && t.push(Rm.configure(this.options.listItem)), this.options.listKeymap !== !1) { var e;
        t.push(Dm.configure((e = this.options) === null || e === void 0 ? void 0 : e.listKeymap)) } if (this.options.link !== !1) { var n;
        t.push(ev.configure((n = this.options) === null || n === void 0 ? void 0 : n.link)) } if (this.options.orderedList !== !1 && t.push(Pm.configure(this.options.orderedList)), this.options.paragraph !== !1 && t.push(Dv.configure(this.options.paragraph)), this.options.strike !== !1 && t.push($v.configure(this.options.strike)), this.options.text !== !1 && t.push(Bv.configure(this.options.text)), this.options.underline !== !1) { var r;
        t.push($m.configure((r = this.options) === null || r === void 0 ? void 0 : r.underline)) } if (this.options.trailingNode !== !1) { var s;
        t.push(aM.configure((s = this.options) === null || s === void 0 ? void 0 : s.trailingNode)) } return t } }),
  _m = t => t !== t.toUpperCase() && t === t.toLowerCase(),
  Ma = t => t !== t.toLowerCase() && t === t.toUpperCase(),
  ui = t => t.toUpperCase().length === t.length ? t.toUpperCase() : t,
  fi = t => t.toLowerCase().length === t.length ? t.toLowerCase() : t,
  ys = -1,
  Or = 0,
  Ut = 1,
  Xn = 2,
  Ml = 4,
  Zn = 5;

function Um(t) { let e = ys,
    n = 0,
    r = 0,
    s = 0,
    i = !1,
    o = !1; for (const l of t) { const a = _m(l); if (!a && !Ma(l)) { if (i) { if (n > 1) break;
        n = r = s = 0, i = !1, o = !1 } continue } if (n++, a) r++, e === ys && (e = Or);
    else { if (s++, e === ys && (e = Ut), i) continue;
      o = !0 } i = !0 } return n === 0 ? e : n === r ? e === Or ? Or : Zn : o && s === 1 ? n !== 1 ? Xn : e === Ut ? Ut : Zn : n !== s ? Zn : e === Ut ? Ut : Zn }
const Km = /["'“‘(\[{«]/u,
  dM = /["'”’)\]}»]/u,
  _u = /[ \t  -​　]/u;

function bo(t, e) { let n = e - 1; for (; n >= 0 && Km.test(t[n]);) n--; if (n < 0 || t[n] === `
`) return !0; if (!_u.test(t[n])) return !1; for (; n >= 0 && _u.test(t[n]);) n--; if (n < 0 || t[n] === `
`) return !0; for (; n >= 0 && dM.test(t[n]);) n--; return n >= 0 && /[.!?]/.test(t[n]) }

function qm(t, e, n) { const r = [],
    s = /[^\s]+/gu; for (let i = s.exec(t); i; i = s.exec(t)) { const o = i.index,
      l = o + i[0].length;
    l > e && o < n && r.push({ start: o, end: l }) } return r }

function Uu(t, e, n) { const r = new Set; for (const s of qm(t, e, n)) { const i = Math.max(s.start, e); let o = Um(t.slice(i, Math.min(s.end, n))); if (o === Zn || (o === Xn && bo(t, i) && (o = Ml), o !== ys && r.add(o), r.has(Or) && (r.has(Xn) || r.has(Ut)))) return Zn } return r.has(Xn) ? Xn : r.has(Ml) ? Ml : r.has(Ut) ? Ut : r.has(Or) ? Or : ys }

function uM(t, e) { let n = e; for (; n > 0 && t[n - 1] !== `
` && !bo(t, n);) n--; let r = Math.max(e, n) + 1; for (; r < t.length && t[r] !== `
` && !bo(t, r);) r++; return [n, Math.min(r, t.length)] }

function Ku(t, e, n, r, s) { for (let i = n; i < r; i++) { const o = e[i]; if (!(!_m(o) && !Ma(o))) switch (s) {
      case "lower":
        t[i] = fi(o); break;
      case "upper":
        t[i] = ui(o); break;
      case "toggle":
        t[i] = Ma(o) ? fi(o) : ui(o); break;
      case "title": { const l = i > 0 ? e[i - 1] : "";
        t[i] = l && /[\p{L}\p{M}\p{N}'’]/u.test(l) ? fi(o) : ui(o); break }
      case "sentence": { let l = i; for (; l > 0 && Km.test(e[l - 1]);) l--; const a = i === 0 || !/[\p{L}\p{M}\p{N}'’]/u.test(e[i - 1]);
        t[i] = a && bo(e, l) ? ui(o) : fi(o); break } } } }

function Jm(t, e, n, r) { const s = [...t]; if (s.length !== t.length) return Jm(t.replace(/[\u{10000}-\u{10FFFF}]/gu, "�"), e, n, r); if (r === "sentence" || r === "title") { const [i, o] = uM(t, e); if (Uu(t, i, o) > Ut && Uu(t, e, n) > Xn) { for (const a of qm(t, e, n)) { const c = Um(t.slice(a.start, a.end));
        c === Ut || c === Xn || Ku(s, t, Math.max(a.start, e), Math.min(a.end, n), r) } return s.join("") } } return Ku(s, t, e, n, r), s.join("") }
const fM = [{ id: "single", name: "Single solid line" }, { id: "dotted", name: "Dotted" }, { id: "dashSmallGap", name: "Dashed (small gap)" }, { id: "dashed", name: "Dashed (large gap)" }, { id: "dotDash", name: "Dash dot" }, { id: "dotDotDash", name: "Dash dot dot" }, { id: "double", name: "Double solid lines" }, { id: "triple", name: "Triple solid lines" }, { id: "thickThinSmallGap", name: "Thick-thin small gap" }, { id: "thinThickSmallGap", name: "Thin-thick small gap" }, { id: "thinThickThinSmallGap", name: "Thin-thick-thin small gap" }, { id: "thickThinMediumGap", name: "Thick-thin medium gap" }, { id: "thinThickMediumGap", name: "Thin-thick medium gap" }, { id: "thinThickThinMediumGap", name: "Thin-thick-thin medium gap" }, { id: "thickThinLargeGap", name: "Thick-thin large gap" }, { id: "thinThickLargeGap", name: "Thin-thick large gap" }, { id: "thinThickThinLargeGap", name: "Thin-thick-thin large gap" }, { id: "wave", name: "Single wavy" }, { id: "doubleWave", name: "Double wavy" }, { id: "dashDotStroked", name: "Dash dot (stroked)" }, { id: "threeDEmboss", name: "Emboss 3D" }, { id: "threeDEngrave", name: "Engrave 3D" }, { id: "outset", name: "Outset" }, { id: "inset", name: "Inset" }],
  hM = [.25, .5, .75, 1, 1.5, 2.25, 3, 4.5, 6],
  pM = t => { const e = Math.floor(t),
      n = { .25: "¼", .5: "½", .75: "¾" } [Math.round((t - e) * 100) / 100] ?? ""; return `${e?e+(n?" ":""):""}${n} pt` },
  Fn = { top: 1, bottom: 1, left: 4, right: 4, between: 1, bar: 4 },
  Un = { style: "single", widthPt: .5, color: null },
  mM = (t, e = Un) => ({ ...e, space: Fn[t] }),
  qu = [{ id: "bottom", name: "Bottom Border" }, { id: "top", name: "Top Border" }, { id: "left", name: "Left Border" }, { id: "right", name: "Right Border" }, { id: "none", name: "No Border", sep: !0 }, { id: "all", name: "All Borders" }, { id: "outside", name: "Outside Borders" }, { id: "inside", name: "Inside Borders" }, { id: "insideH", name: "Inside Horizontal Border", sep: !0 }, { id: "insideV", name: "Inside Vertical Border" }, { id: "diagDown", name: "Diagonal Down Border", disabled: !0 }, { id: "diagUp", name: "Diagonal Up Border", disabled: !0 }],
  Gm = { bottom: ["bottom"], top: ["top"], left: ["left"], right: ["right"], all: ["top", "bottom", "left", "right", "between"], outside: ["top", "bottom", "left", "right"], inside: ["between"], insideH: ["between"], insideV: ["bar"] };

function gM(t, e, n = Un, r) { if (e === "none") return null; const s = Gm[e]; if (!s) return t; const i = { ...t ?? {} },
    o = r ? r === "clear" : s.every(l => i[l]); for (const l of s) o ? delete i[l] : i[l] = mM(l, n); return Object.keys(i).some(l => l !== "shadow" && i[l]) ? i : null }

function Ju(t, e) { if (!t) return e === "none"; const n = Gm[e]; return !!n && n.every(r => t[r]) }
const Ta = 96 / 72;

function qr(t) { const e = Math.max(1, Math.round(t.widthPt * Ta * 10) / 10),
    n = { single: "solid", dotted: "dotted", dashSmallGap: "dashed", dashed: "dashed", dotDash: "dashed", dotDotDash: "dotted", double: "double", triple: "double", wave: "solid", doubleWave: "double", dashDotStroked: "dashed", threeDEmboss: "ridge", threeDEngrave: "groove", outset: "outset", inset: "inset" }; return `${/Gap$/.test(t.style)||t.style==="double"||t.style==="triple"||t.style==="doubleWave"?Math.max(3,e):e}px ${n[t.style]??"double"} ${t.color??"#000"}` }

function Gu(t, e) { return !!t.borders && JSON.stringify(t.borders) === JSON.stringify(e.borders) && (t.indentLeft ?? 0) === (e.indentLeft ?? 0) && (t.indentRight ?? 0) === (e.indentRight ?? 0) }

function bM(t, e, n, r) { const s = e === "only" || e === "first",
    i = e === "only" || e === "last",
    o = [],
    l = (a, c) => o.push(`padding-${a}:${c}pt`);
  s && t.top && (o.push(`border-top:${qr(t.top)}`), l("top", t.top.space)), s || (t.between ? (o.push(`border-top:${qr(t.between)}`), l("top", t.between.space + n)) : l("top", n), o.push("margin-top:0")), i && t.bottom && (o.push(`border-bottom:${qr(t.bottom)}`), l("bottom", t.bottom.space)), i || o.push(`padding-bottom:${r}pt`, "margin-bottom:0"); for (const a of ["left", "right"]) { const c = t[a];
    c && o.push(`border-${a}:${qr(c)}`, `padding-${a}:${c.space}pt`, `margin-${a}:calc(var(--eff-indent-${a}, 0in) - ${c.space}pt - ${Math.max(1,c.widthPt*Ta)}px)`) } if (t.shadow) { const a = Math.max(2, Math.round((t.right?.widthPt ?? t.bottom?.widthPt ?? .5) * Ta * 2)),
      c = t.right?.color ?? t.bottom?.color ?? "#000";
    o.push(`box-shadow:${a}px ${i?a:0}px 0 0 ${c}`) } return t.bar && o.push(`--eff-bar:${qr(t.bar)}`), o }
const Is = [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72],
  yo = 1638;

function xo(t, e) { return e > 0 ? t < 8 ? Math.min(8, Math.floor(t) + 1) : Is.find(n => n > t) ?? Math.min(yo, Math.floor(t / 10) * 10 + 10) : t <= 8 ? Math.max(1, Math.ceil(t) - 1) : t > 72 ? Math.max(72, Math.ceil(t / 10) * 10 - 10) : [...Is].reverse().find(n => n < t) ?? 8 }

function Yu(t, e) { return Math.min(yo, Math.max(1, t + e)) }

function Aa(t) { const e = t.trim(); if (!/^-?(\d+\.?\d*|\.\d+)$/.test(e)) return "This is not a valid number."; const n = Number(e); return n < 1 || n > yo ? `The number must be between 1 and ${yo}.` : Number.isInteger(n * 2) ? null : "This is not a valid number." }
const Tl = t => Math.floor(t + .5 + 1e-9);

function Xu(t, e) { const n = t.trim().replace(e === "scale" ? /\s*%$/ : /\s*pt$/i, ""); if (!/^-?(\d+\.?\d*|\.\d+)$/.test(n)) return { error: "This is not a valid measurement." }; const r = Number(n); if (e === "scale") return r < 1 || r > 600 ? { error: "The number must be between 1 and 600." } : { value: Tl(r) }; if (r < 0 || r > 1584) return { error: "The measurement must be between 0 pt and 1584 pt." }; const s = Tl(r * 20); return { value: e === "spacing" ? s / 20 : Tl(s / 10) / 2 } }
const hi = /[\p{L}\p{M}\p{N}_'’]/u;

function Wo(t) { const { selection: e } = t.state; if (!e.empty) return null; const n = e.$from; if (!n.parent.isTextblock) return null; const r = n.parent.textBetween(0, n.parent.content.size, void 0, "￼"),
    s = n.parentOffset; if (!hi.test(r[s - 1] ?? "") || !hi.test(r[s] ?? "")) return null; let i = s,
    o = s; for (; i > 0 && hi.test(r[i - 1]);) i--; for (; o < r.length && hi.test(r[o]);) o++; const l = n.start(); return { from: l + i, to: l + o } }

function nn(t, e) { const n = Wo(t),
    r = t.state.selection.from; let s = t.chain().focus(); return n && (s = s.setTextSelection(n)), s = e(s), n && (s = s.setTextSelection(r)), s.run() }

function Na(t) { const { from: e, to: n } = t.state.selection; let r = !1,
    s = !0; return t.state.doc.nodesBetween(e, n, i => i.type.name !== "paragraph" ? !0 : (r = !0, (i.attrs.textAlign ?? "left") !== "left" && (s = !1), !1)), t.chain().focus().setTextAlign(r && s ? "justify" : "left").run() }
const yM = "#ff0000",
  xM = "#ffff00";

function Vo(t, e) { return Mt.create({ name: t, parseHTML: () => [{ tag: `span[data-eff="${t}"]` }], renderHTML: ({ HTMLAttributes: n }) => ["span", pe(n, { "data-eff": t }, e), 0] }) }
const kM = Vo("doubleStrike", { style: "text-decoration-line: line-through; text-decoration-style: double" }),
  SM = Vo("smallCaps", { style: "font-variant-caps: small-caps" }),
  CM = Vo("allCaps", { style: "text-transform: uppercase" }),
  wM = Vo("hidden", { class: "eff-hidden" }),
  Al = t => { const e = parseFloat(t ?? ""); return Number.isFinite(e) ? e : null },
  vM = se.create({ name: "characterLayout", addGlobalAttributes() { return [{ types: ["textStyle"], attributes: { characterSpacing: { default: null, parseHTML: t => Al(t.getAttribute("data-spacing")), renderHTML: t => { const e = Number(t.characterSpacing) || 0,
                n = Number(t.characterScale) || 100; if (!e && n === 100) return {}; const r = [e ? `${e}pt` : "", n !== 100 ? `${(n-100)/100*.5}em` : ""].filter(Boolean).join(" + "); return { ...e ? { "data-spacing": String(e) } : {}, style: `letter-spacing: ${r.includes("+")?`calc(${r})`:r}` } } }, characterScale: { default: null, parseHTML: t => Al(t.getAttribute("data-scale")), renderHTML: t => t.characterScale && Number(t.characterScale) !== 100 ? { "data-scale": String(t.characterScale) } : {} }, charBorder: { default: null, parseHTML: t => { try { return JSON.parse(t.getAttribute("data-cbdr") ?? "null") } catch { return null } }, renderHTML: t => { const e = t.charBorder; if (!e) return {}; const n = e.style === "double" ? "double" : e.style === "dotted" ? "dotted" : /dash/i.test(e.style) ? "dashed" : "solid"; return { "data-cbdr": JSON.stringify(e), style: `border:${Math.max(1,e.widthPt*(4/3))}px ${n} ${e.color??"#000"}` } } }, charShading: { default: null, parseHTML: t => t.getAttribute("data-cshd"), renderHTML: t => t.charShading ? { "data-cshd": t.charShading, style: `background-color:${t.charShading}` } : {} }, position: { default: null, parseHTML: t => Al(t.getAttribute("data-position")), renderHTML: t => Number(t.position) ? { "data-position": String(t.position), style: `vertical-align: ${t.position}pt` } : {} } } }] } }),
  ko = [{ id: "single", name: "Underline", list: "Single", css: "" }, { id: "double", name: "Double underline", list: "Double", css: "text-decoration-style: double" }, { id: "thick", name: "Thick underline", list: "Thick", css: "text-decoration-thickness: 0.14em" }, { id: "dotted", name: "Dotted underline", list: "Dotted", css: "text-decoration-style: dotted" }, { id: "dashed", name: "Dashed underline", list: "Dashed", css: "text-decoration-style: dashed" }, { id: "dotDash", name: "Dot-dash underline", list: "Dot dash", css: "text-decoration-style: dashed" }, { id: "dotDotDash", name: "Dot-dot-dash underline", list: "Dot dot dash", css: "text-decoration-style: dotted" }, { id: "wave", name: "Wave underline", list: "Wave", css: "text-decoration-style: wavy" }],
  So = "words",
  Zu = $m.extend({ addAttributes() { return { style: { default: "single", parseHTML: t => t.getAttribute("data-ul") ?? "single", renderHTML: t => { if (t.style === So) return { "data-ul": So }; const e = ko.find(n => n.id === t.style); return !e || e.id === "single" ? {} : { "data-ul": e.id, style: e.css } } } } } });

function MM(t) { return t.active && (t.style ?? "single") === "single" ? "unset" : "set" }
const Ea = [{ id: "offsetBottomRight", name: "Offset: Bottom Right", group: "Outer", css: "2px 2px 3px rgba(0,0,0,.45)" }, { id: "offsetBottom", name: "Offset: Bottom", group: "Outer", css: "0 2px 3px rgba(0,0,0,.45)" }, { id: "offsetBottomLeft", name: "Offset: Bottom Left", group: "Outer", css: "-2px 2px 3px rgba(0,0,0,.45)" }, { id: "offsetRight", name: "Offset: Right", group: "Outer", css: "2px 0 3px rgba(0,0,0,.45)" }, { id: "offsetCenter", name: "Offset: Center", group: "Outer", css: "0 0 4px rgba(0,0,0,.6)" }, { id: "offsetLeft", name: "Offset: Left", group: "Outer", css: "-2px 0 3px rgba(0,0,0,.45)" }, { id: "offsetTopRight", name: "Offset: Top Right", group: "Outer", css: "2px -2px 3px rgba(0,0,0,.45)" }, { id: "offsetTop", name: "Offset: Top", group: "Outer", css: "0 -2px 3px rgba(0,0,0,.45)" }, { id: "offsetTopLeft", name: "Offset: Top Left", group: "Outer", css: "-2px -2px 3px rgba(0,0,0,.45)" }, { id: "insideTopLeft", name: "Inside: Top Left", group: "Inner", css: "1px 1px 0 rgba(255,255,255,.7), -1px -1px 1px rgba(0,0,0,.4)" }, { id: "insideTop", name: "Inside: Top", group: "Inner", css: "0 1px 0 rgba(255,255,255,.7), 0 -1px 1px rgba(0,0,0,.4)" }, { id: "insideTopRight", name: "Inside: Top Right", group: "Inner", css: "-1px 1px 0 rgba(255,255,255,.7), 1px -1px 1px rgba(0,0,0,.4)" }, { id: "insideLeft", name: "Inside: Left", group: "Inner", css: "1px 0 0 rgba(255,255,255,.7), -1px 0 1px rgba(0,0,0,.4)" }, { id: "insideCenter", name: "Inside: Center", group: "Inner", css: "0 0 2px rgba(0,0,0,.5)" }, { id: "insideRight", name: "Inside: Right", group: "Inner", css: "-1px 0 0 rgba(255,255,255,.7), 1px 0 1px rgba(0,0,0,.4)" }, { id: "insideBottomLeft", name: "Inside: Bottom Left", group: "Inner", css: "1px -1px 0 rgba(255,255,255,.7), -1px 1px 1px rgba(0,0,0,.4)" }, { id: "insideBottom", name: "Inside: Bottom", group: "Inner", css: "0 -1px 0 rgba(255,255,255,.7), 0 1px 1px rgba(0,0,0,.4)" }, { id: "insideBottomRight", name: "Inside: Bottom Right", group: "Inner", css: "-1px -1px 0 rgba(255,255,255,.7), 1px 1px 1px rgba(0,0,0,.4)" }, { id: "perspectiveUpperLeft", name: "Perspective: Upper Left", group: "Perspective", css: "-4px -3px 4px rgba(0,0,0,.3)" }, { id: "perspectiveUpperRight", name: "Perspective: Upper Right", group: "Perspective", css: "4px -3px 4px rgba(0,0,0,.3)" }, { id: "perspectiveBelow", name: "Perspective: Below", group: "Perspective", css: "0 5px 5px rgba(0,0,0,.3)" }, { id: "perspectiveLowerLeft", name: "Perspective: Lower Left", group: "Perspective", css: "-4px 4px 4px rgba(0,0,0,.3)" }, { id: "perspectiveLowerRight", name: "Perspective: Lower Right", group: "Perspective", css: "4px 4px 4px rgba(0,0,0,.3)" }],
  TM = t => (Ea.find(e => e.id === t) ?? Ea[0]).css,
  AM = Mt.create({ name: "shadow", addAttributes() { return { preset: { default: "offsetBottomRight", parseHTML: t => t.getAttribute("data-shadow") ?? "offsetBottomRight", renderHTML: () => ({}) } } }, parseHTML: () => [{ tag: "span[data-shadow]" }], renderHTML: ({ mark: t, HTMLAttributes: e }) => ["span", pe(e, { "data-shadow": t.attrs.preset, style: `text-shadow: ${TM(t.attrs.preset)}` }), 0] }),
  Qu = [kM, SM, CM, wM, vM, AM];

function Ym(t) { const e = MM({ active: t.isActive("underline"), style: t.getAttributes("underline").style }); return nn(t, n => e === "unset" ? n.unsetMark("underline") : n.setMark("underline", { style: "single" })) }
const ef = 1.45,
  tf = 14,
  Hn = (t, e) => { const n = parseFloat(t ?? ""); return Number.isFinite(n) ? n : e };

function Dt(t, e, n) { return { default: n, parseHTML: r => { const s = r.getAttribute(e); return s === null ? n : typeof n == "boolean" ? s === "1" : Hn(s, n) }, renderHTML: r => r[t] === n ? {} : {
      [e]: typeof n == "boolean" ? r[t] ? "1" : "0" : String(r[t]) } } }
const NM = se.create({ name: "paperAttrs", addGlobalAttributes() { return [{ types: ["paragraph", "heading"], attributes: { pid: { default: null, keepOnSplit: !1, parseHTML: t => t.getAttribute("data-pid"), renderHTML: t => t.pid ? { "data-pid": t.pid } : {} }, pstyle: { default: "normal", parseHTML: t => t.getAttribute("data-pstyle") ?? "normal", renderHTML: t => ({ "data-pstyle": t.pstyle }) }, lineSpacing: { default: jn, parseHTML: t => Hn(t.getAttribute("data-ls"), jn), renderHTML: t => ({ "data-ls": t.lineSpacing }) }, spaceBefore: { default: 0, parseHTML: t => Hn(t.getAttribute("data-sb"), 0), renderHTML: t => ({ "data-sb": t.spaceBefore }) }, spaceAfter: { default: _t, parseHTML: t => Hn(t.getAttribute("data-sa"), _t), renderHTML: t => ({ "data-sa": t.spaceAfter }) }, indentLeft: { default: 0, parseHTML: t => Hn(t.getAttribute("data-il"), 0), renderHTML: t => ({ "data-il": t.indentLeft }) }, indentRight: { default: 0, parseHTML: t => Hn(t.getAttribute("data-ir"), 0), renderHTML: t => ({ "data-ir": t.indentRight }) }, firstLine: { default: 0, parseHTML: t => Hn(t.getAttribute("data-fl"), 0), renderHTML: t => ({ "data-fl": t.firstLine }) }, shading: { default: null, parseHTML: t => t.getAttribute("data-shade"), renderHTML: t => t.shading ? { "data-shade": t.shading } : {} }, lineRule: { default: "multiple", parseHTML: t => t.getAttribute("data-lr") ?? "multiple", renderHTML: t => t.lineRule !== "multiple" ? { "data-lr": t.lineRule } : {} }, outlineLevel: Dt("outlineLevel", "data-ol", 0), mirrorIndents: Dt("mirrorIndents", "data-mirror", !1), spaceBeforeAuto: Dt("spaceBeforeAuto", "data-sbauto", !1), spaceAfterAuto: Dt("spaceAfterAuto", "data-saauto", !1), contextualSpacing: Dt("contextualSpacing", "data-ctx", !1), widowControl: Dt("widowControl", "data-widow", !0), keepNext: Dt("keepNext", "data-keepnext", !1), keepLines: Dt("keepLines", "data-keeplines", !1), pageBreakBefore: Dt("pageBreakBefore", "data-pbb", !1), suppressLineNumbers: Dt("suppressLineNumbers", "data-noln", !1), suppressHyphens: Dt("suppressHyphens", "data-nohyph", !1), borders: { default: null, parseHTML: t => { try { return JSON.parse(t.getAttribute("data-bdr") ?? "null") } catch { return null } }, renderHTML: t => t.borders ? { "data-bdr": JSON.stringify(t.borders) } : {} } } }, { types: ["table"], attributes: { tid: { default: null, parseHTML: t => t.getAttribute("data-tid"), renderHTML: t => t.tid ? { "data-tid": t.tid } : {} }, pid: { default: null, parseHTML: t => t.getAttribute("data-tpid"), renderHTML: t => t.pid ? { "data-tpid": t.pid, "data-tid": t.pid } : {} } } }] }, addProseMirrorPlugins() { return [new ae({ key: new ye("paraStyle"), props: { decorations: t => { const e = [],
              n = (s, i, o, l) => { const a = s.attrs,
                  c = a.contextualSpacing && o?.attrs.pstyle === a.pstyle,
                  d = a.contextualSpacing && l?.attrs.pstyle === a.pstyle,
                  f = c ? 0 : a.spaceBeforeAuto ? tf : a.spaceBefore,
                  h = d ? 0 : a.spaceAfterAuto ? tf : a.spaceAfter,
                  m = [a.lineRule === "exactly" ? `line-height:${a.lineSpacing}pt` : a.lineRule === "atLeast" ? `line-height:max(${a.lineSpacing}pt, ${ef}em)` : `line-height:${(a.lineSpacing*ef).toFixed(3)}`, `margin-top:${f}pt`, `margin-bottom:${h}pt`, a.indentLeft ? `margin-left:${a.indentLeft}in` : "", a.indentRight ? `margin-right:${a.indentRight}in` : "", a.firstLine ? a.firstLine > 0 ? `text-indent:${a.firstLine}in` : `text-indent:${a.firstLine}in;padding-left:${-a.firstLine}in` : "", a.shading ? `background:${a.shading}` : ""]; let b = ""; if (a.borders) { const g = !!o && Gu(o.attrs, a),
                    x = !!l && Gu(a, l.attrs),
                    C = g ? x ? "middle" : "last" : x ? "first" : "only";
                  m.push(`--eff-indent-left:${a.indentLeft??0}in`, `--eff-indent-right:${a.indentRight??0}in`, ...bM(a.borders, C, f, h)), a.borders.bar && (b = "eff-has-bar") } e.push(De.node(i, i + s.nodeSize, { style: m.filter(Boolean).join(";"), ...b && { class: b } })) },
              r = (s, i) => { const o = [];
                s.forEach((l, a) => o.push({ node: l, pos: i + a })), o.forEach(({ node: l, pos: a }, c) => { if (l.type.name === "paragraph" || l.type.name === "heading") { const d = o[c - 1]?.node,
                      f = o[c + 1]?.node,
                      h = p => p && (p.type.name === "paragraph" || p.type.name === "heading") ? p : null;
                    n(l, a, h(d), h(f)) } else l.isLeaf || r(l, a + 1) }) }; return r(t.doc, 0), re.create(t.doc, e) } } })] } }),
  rs = new ye("stickySelection"),
  nf = se.create({ name: "stickySelection", addProseMirrorPlugins() { return [new ae({ key: rs, state: { init: () => !0, apply: (t, e) => { const n = t.getMeta(rs); return n !== void 0 ? n : t.selectionSet || t.docChanged ? !0 : e } }, props: { handleDOMEvents: { blur: t => (t.dispatch(t.state.tr.setMeta(rs, !1)), !1) }, decorations: t => { const e = t.selection.ranges.length > 1; return rs.getState(t) && !e || t.selection.empty ? null : re.create(t.doc, t.selection.ranges.map(n => De.inline(n.$from.pos, n.$to.pos, { class: e ? "eff-sel eff-msel" : "eff-sel" }))) } } })] } });

function rf(t) { t.view.hasFocus() || t.view.dispatch(t.state.tr.setMeta(rs, !1)) }
const sf = se.create({ name: "wordKeys", priority: 1e3, addOptions: () => ({ onFind: () => {}, onReplace: () => {} }), addKeyboardShortcuts() { const t = (n, r) => () => { const s = parseFloat(this.editor.getAttributes("textStyle").fontSize ?? String(wo)); return nn(this.editor, i => i.setFontSize(`${n(s,r)}pt`)) },
      e = n => () => this.editor.commands.updateAttributes("paragraph", { lineSpacing: n }); return { "Mod-b": () => nn(this.editor, n => n.toggleBold()), "Mod-i": () => nn(this.editor, n => n.toggleItalic()), "Mod-u": () => Ym(this.editor), "Mod-Shift-d": () => { const n = this.editor.getAttributes("underline"),
          r = this.editor.isActive("underline") && n.style === "double"; return nn(this.editor, s => r ? s.unsetMark("underline") : s.setMark("underline", { style: "double" })) }, "Mod-Space": () => nn(this.editor, n => n.command(({ tr: r, state: s }) => { const { from: i, to: o } = r.selection; for (const l of Object.values(s.schema.marks)) l.name !== "highlight" && r.removeMark(i, o, l); return !0 })), "Mod-e": () => this.editor.commands.setTextAlign("center"), "Mod-l": () => Na(this.editor), "Mod-r": () => this.editor.commands.setTextAlign("right"), "Mod-j": () => this.editor.commands.setTextAlign("justify"), "Mod-1": e(1), "Mod-2": e(2), "Mod-5": e(1.5), "Mod-]": t(Yu, 1), "Mod-[": t(Yu, -1), "Mod-Shift-.": t(xo, 1), "Mod-Shift-,": t(xo, -1), "Mod-=": () => nn(this.editor, n => n.unsetSuperscript().toggleSubscript()), "Mod-Shift-=": () => nn(this.editor, n => n.unsetSubscript().toggleSuperscript()), "Mod-y": () => this.editor.commands.redo(), "Mod-h": () => (this.options.onReplace(), !0), "Mod-f": () => (this.options.onFind(), !0), "Mod-m": () => { const n = Number(this.editor.getAttributes("paragraph").indentLeft ?? 0); return this.editor.commands.updateAttributes("paragraph", { indentLeft: +(n + .5).toFixed(2) }) } } } });

function EM(t, e) { const { state: n } = t, r = n.selection, s = r.empty ? Wo(t) : { from: r.from, to: r.to }; if (!s || s.from >= s.to) return; let i = ""; const o = []; let l = -1,
    a = -1; if (n.doc.nodesBetween(s.from, s.to, (f, h) => f.isTextblock ? (i && (i += `
`, o.push(-1)), f.forEach((p, m) => { const b = h + 1 + m,
        g = p.isText ? p.text ?? "" : ""; for (let x = 0; x < g.length; x++) b + x === s.from && (l = i.length), b + x === s.to && (a = i.length), i += g[x], o.push(p.isText ? b + x : -1) }), h + f.nodeSize - 1 === s.to && (a = i.length), !1) : !0), l < 0) return;
  a < 0 && (a = i.length); const c = Jm(i, l, a, e),
    d = n.tr; for (let f = i.length - 1; f >= 0; f--) { if (c[f] === i[f] || o[f] < 0) continue; const h = o[f];
    d.replaceWith(h, h + 1, t.schema.text(c[f], n.doc.resolve(h + 1).marks())) } d.docChanged && (d.setSelection(r.map(d.doc, d.mapping)), t.view.dispatch(d)) }

function Xm(t) { let e = 0; const n = [];
  t.state.doc.descendants(s => { if (s.type.name === "paragraph") { const i = s.textContent;
      i.trim() && e++, n.push(i) } }); const r = n.join(`
`); return { words: (r.match(/\S+/g) ?? []).length, chars: r.replace(/\n/g, "").length, charsNoSpaces: r.replace(/\s/g, "").length, paragraphs: e } }
const jM = { pstyle: "normal", textAlign: "left", lineSpacing: jn, spaceBefore: 0, spaceAfter: _t, indentLeft: 0, indentRight: 0, firstLine: 0, shading: null };

function OM(t) { const { state: e } = t, n = e.selection, { $from: r, $to: s } = n, i = n.empty ? Wo(t) : { from: n.from, to: n.to }, o = r.parent.content.size > 0 && n.from <= r.start() && n.to >= s.end(), l = n.empty || r.parent !== s.parent || o, a = e.tr; if (i && i.from < i.to)
    for (const c of Object.values(e.schema.marks)) c.name !== "highlight" && a.removeMark(i.from, i.to, c);
  l && e.doc.nodesBetween(n.from, n.to, (c, d) => { if (!c.isTextblock) return !0; const f = Object.fromEntries(Object.entries(jM).filter(([h]) => h in c.attrs)); return a.setNodeMarkup(d, void 0, { ...c.attrs, ...f }), !1 }), n.empty && a.setStoredMarks(e.storedMarks?.filter(c => c.type.name === "highlight") ?? []), t.view.dispatch(a) }

function Zm(t) { return u.jsxs("div", { className: "eff-actions", children: [t.onOk && u.jsx("button", { type: "button", className: "eff-primary", "data-testid": t.okId ?? "dialog-ok", onClick: t.onOk, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "dialog-cancel", onClick: t.onClose, children: t.onOk ? "Cancel" : "Close" })] }) }

function Nl(t, e) { return t.length ? t.every(n => n === t[0]) ? t[0] : "mixed" : e }

function RM(t) { const { state: e } = t, { from: n, to: r, empty: s, $from: i } = e.selection, o = [];
  s ? o.push(e.storedMarks ?? i.marks()) : e.doc.nodesBetween(n, r, c => c.isText ? (o.push(c.marks), !1) : !0); const l = c => Nl(o.map(d => d.some(f => f.type.name === c)), !1),
    a = c => Nl(o.map(d => d.find(f => f.type.name === "textStyle")?.attrs[c] ?? null), null); return { font: a("fontFamily"), size: a("fontSize"), color: a("color"), bold: l("bold"), italic: l("italic"), underline: l("underline"), ulStyle: Nl(o.map(c => c.find(d => d.type.name === "underline")?.attrs.style ?? "none"), "none"), strike: l("strike"), dstrike: l("doubleStrike"), sup: l("superscript"), sub: l("subscript"), smallCaps: l("smallCaps"), allCaps: l("allCaps"), hidden: l("hidden"), scale: a("characterScale"), spacing: a("characterSpacing"), position: a("position") } }
const of = ["Regular", "Italic", "Bold", "Bold Italic"], LM = ["Regular", "Not Bold", "Not Italic", "Italic", "Bold", "Bold Italic"];

function DM(t) { const e = n => n === void 0 ? "mixed" : n; return { font: e(t.font), size: t.size === void 0 ? "mixed" : `${t.size}pt`, color: e(t.color), bold: e(t.bold), italic: e(t.italic), underline: e(t.underline), ulStyle: t.underline === void 0 ? "mixed" : t.underline ? t.underlineStyle ?? "single" : "none", strike: e(t.strike), dstrike: e(t.dstrike), sup: e(t.sup), sub: e(t.sub), smallCaps: e(t.smallCaps), allCaps: e(t.allCaps), hidden: e(t.hidden), scale: e(t.scale), spacing: e(t.spacing), position: e(t.position) } }

function IM(t) { return t.bold === !0 ? t.italic === !0 ? "Bold Italic" : "Bold" : t.italic === !0 ? "Italic" : t.bold === !1 && t.italic === !1 ? "Regular" : t.bold === !1 ? "Not Bold" : t.italic === !1 ? "Not Italic" : "" }
const PM = ["200%", "150%", "100%", "90%", "80%", "66%", "50%", "33%"],
  El = t => { const e = parseFloat(String(t ?? "")); return Number.isFinite(e) ? e : 0 },
  lf = t => `${Math.abs(t)} pt`;

function zn(t) { return u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "checkbox", "data-testid": t.id, checked: t.value === !0, ref: e => { e && (e.indeterminate = t.value === "mixed") }, onChange: e => t.onChange(t.cycle ? t.value === "mixed" ? !0 : t.value === !0 ? !1 : "mixed" : e.target.checked) }), " ", t.label] }) }

function Qm(t) { const e = t.editor,
    n = t.find,
    [r] = v.useState(() => n ? DM(n.value) : RM(e)),
    s = n ? LM : of,
    [i, o] = v.useState("font"),
    l = t.page.defaultFont ?? Da,
    a = t.page.defaultFontSize ?? wo,
    c = R => R === "mixed" ? "" : String(R ?? l).replace(/["']/g, "").split(",")[0],
    d = n ? IM(n.value) : r.bold === "mixed" || r.italic === "mixed" ? "" : of [(r.bold ? 2 : 0) + (r.italic ? 1 : 0)],
    f = r.size === "mixed" ? "" : String(r.size ? parseFloat(r.size) : a),
    [h, p] = v.useState(c(r.font)),
    [m, b] = v.useState(d),
    [g, x] = v.useState(f),
    [C, T] = v.useState(r.color),
    [M, N] = v.useState(r.underline),
    [j, I] = v.useState(r.ulStyle),
    [E, H] = v.useState(r.strike),
    [_, oe] = v.useState(r.dstrike),
    [ce, xe] = v.useState(r.sup),
    [ie, Se] = v.useState(r.sub),
    [q, me] = v.useState(r.smallCaps),
    [he, Je] = v.useState(r.allCaps),
    [we, ot] = v.useState(r.hidden),
    de = r.scale === "mixed" ? "" : `${El(r.scale)||100}%`,
    [Ce, Ee] = v.useState(de),
    Ie = r.spacing === "mixed" ? null : El(r.spacing),
    [We, Qe] = v.useState(Ie === null ? "" : Ie > 0 ? "Expanded" : Ie < 0 ? "Condensed" : "Normal"),
    [yt, Ge] = v.useState(Ie ? lf(Ie) : ""),
    Fe = r.position === "mixed" ? null : El(r.position),
    [ue, et] = v.useState(Fe === null ? "" : Fe > 0 ? "Raised" : Fe < 0 ? "Lowered" : "Normal"),
    [Pe, Ye] = v.useState(Fe ? lf(Fe) : ""),
    [D, Ve] = v.useState(null),
    [S, w] = v.useState(!1),
    [L, Q] = v.useState("document"),
    ke = (R, B) => R.trim() ? Xu(R, B) : { value: 0 },
    te = () => { if (m && !s.includes(m)) return Ve("This font style name does not exist."); const R = g.trim() ? Aa(g) : null; if (R) return Ve(R); const B = Ce.trim() && Ce !== de ? Xu(Ce, "scale") : null; if (B && "error" in B) return o("advanced"), Ve(B.error); const ve = ke(yt, "spacing"); if ("error" in ve) return o("advanced"), Ve(ve.error); const He = ke(Pe, "position"); if ("error" in He) return o("advanced"), Ve(He.error); if (n) { const Me = {},
          mt = Jt => Jt === "mixed" ? void 0 : Jt;
        h.trim() && (Me.font = h.trim()), g.trim() && (Me.size = Number(g.trim())), m === "Regular" && Object.assign(Me, { bold: !1, italic: !1 }), m === "Not Bold" && (Me.bold = !1), m === "Not Italic" && (Me.italic = !1), (m === "Bold" || m === "Bold Italic") && (Me.bold = !0), (m === "Italic" || m === "Bold Italic") && (Me.italic = !0), C !== "mixed" && (Me.color = C), M === !0 && j !== "single" && j !== "none" && j !== "mixed" && (Me.underlineStyle = j), Object.assign(Me, { underline: mt(M), strike: mt(E), dstrike: mt(_), sup: mt(ce), sub: mt(ie), smallCaps: mt(q), allCaps: mt(he), hidden: mt(we) }), B && (Me.scale = B.value), We && (Me.spacing = We === "Normal" ? 0 : We === "Condensed" ? -ve.value : ve.value), ue && (Me.position = ue === "Normal" ? 0 : ue === "Lowered" ? -He.value : He.value); for (const Jt of Object.keys(Me)) Me[Jt] === void 0 && delete Me[Jt]; return n.onOk(Me), t.onClose() } const U = {};
      h && h !== c(r.font) && (U.fontFamily = h), g.trim() && g !== f && (U.fontSize = `${Number(g.trim())}pt`), C !== r.color && C !== "mixed" && (U.color = C), B && (U.characterScale = B.value === 100 ? null : B.value); const Ne = We === "Normal" ? 0 : We === "Condensed" ? -ve.value : We === "Expanded" ? ve.value : null;
      Ne !== null && Ne !== Ie && (U.characterSpacing = Ne || null); const pn = ue === "Normal" ? 0 : ue === "Lowered" ? -He.value : ue === "Raised" ? He.value : null;
      pn !== null && pn !== Fe && (U.position = pn || null); let ne = e.chain().focus();
      Object.keys(U).length && (ne = ne.setMark("textStyle", U)); const lt = (Me, mt, Jt) => { mt === "mixed" || mt === Jt || (ne = mt ? ne.setMark(Me) : ne.unsetMark(Me)) };
      m && m !== d && (ne = m.includes("Bold") ? ne.setMark("bold") : ne.unsetMark("bold"), ne = m.includes("Italic") ? ne.setMark("italic") : ne.unsetMark("italic")), j !== r.ulStyle && j !== "mixed" && (ne = j === "none" ? ne.unsetMark("underline") : ne.setMark("underline", { style: j })), lt("strike", E, r.strike), lt("doubleStrike", _, r.dstrike), lt("superscript", ce, r.sup), lt("subscript", ie, r.sub), lt("smallCaps", q, r.smallCaps), lt("allCaps", he, r.allCaps), lt("hidden", we, r.hidden), ne.run(), t.onClose() },
    ft = { fontFamily: `"${h||l}"`, fontWeight: m.includes("Bold") ? 700 : 400, fontStyle: m.includes("Italic") ? "italic" : "normal", color: C && C !== "mixed" ? C : void 0, textDecorationLine: [j !== "none" && j !== "mixed" && "underline", (E === !0 || _ === !0) && "line-through"].filter(Boolean).join(" ") || "none", textDecorationStyle: _ === !0 || j === "double" ? "double" : j === "wave" ? "wavy" : j === "dotted" ? "dotted" : j === "dashed" ? "dashed" : "solid", textDecorationThickness: j === "thick" ? "0.14em" : void 0, fontVariantCaps: q === !0 ? "small-caps" : "normal", textTransform: he === !0 ? "uppercase" : "none", opacity: we === !0 ? .45 : 1 },
    xt = C === "mixed" ? n ? "No Color" : "" : C ? sn(C) ?? C : "Automatic"; return u.jsxs(Rt, { id: "font-dialog", title: n?.title ?? "Font", onClose: t.onClose, wide: !0, children: [u.jsxs("div", { className: "eff-dtabs", children: [u.jsx("button", { type: "button", className: i === "font" ? "is-active" : "", "data-testid": "fd-tab-font", onClick: () => o("font"), children: "Font" }), u.jsx("button", { type: "button", className: i === "advanced" ? "is-active" : "", "data-testid": "fd-tab-advanced", onClick: () => o("advanced"), children: "Advanced" })] }), i === "font" ? u.jsxs(u.Fragment, { children: [u.jsxs("div", { className: "eff-cols3", children: [u.jsxs(Y, { label: "Font:", children: [u.jsx("input", { "data-testid": "fd-font-box", value: h, onChange: R => p(R.target.value) }), u.jsx("select", { size: 5, "data-testid": "fd-font", value: h, onChange: R => p(R.target.value), children: jf.map(R => u.jsx("option", { children: R }, R)) })] }), u.jsxs(Y, { label: "Font style:", children: [u.jsx("input", { "data-testid": "fd-style-box", value: m, onChange: R => b(R.target.value) }), u.jsx("select", { size: 4, "data-testid": "fd-style", value: m, onChange: R => b(R.target.value), children: s.map(R => u.jsx("option", { children: R }, R)) })] }), u.jsxs(Y, { label: "Size:", children: [u.jsx("input", { "data-testid": "fd-size", value: g, onChange: R => x(R.target.value) }), u.jsx("select", { size: 5, "data-testid": "fd-size-list", value: g, onChange: R => x(R.target.value), children: Is.map(R => u.jsx("option", { children: R }, R)) })] })] }), u.jsxs("div", { className: "eff-cols2", children: [u.jsx(Y, { label: "Font color:", children: u.jsx(ge, { id: "fd-color", title: `Font color: ${xt}`, label: xt, icon: u.jsx("span", { className: "eff-wpal-chip", style: { background: C && C !== "mixed" ? C : "#000" }, "aria-hidden": !0 }), children: R => u.jsx(or, { idPrefix: "fd-color", onPick: B => (T(B), R()) }) }) }), u.jsx(Y, { label: "Underline style:", children: n ? u.jsxs("select", { "data-testid": "fd-underline", value: M === "mixed" ? "" : M ? j === "mixed" || j === "none" ? "single" : j : "none", onChange: R => { const B = R.target.value;
              N(B === "" ? "mixed" : B !== "none"), I(B === "" ? "mixed" : B) }, children: [u.jsx("option", { value: "" }), u.jsx("option", { value: "none", children: "(none)" }), u.jsx("option", { value: So, children: "Words only" }), ko.map(R => u.jsx("option", { value: R.id, children: R.list }, R.id))] }) : u.jsxs("select", { "data-testid": "fd-underline", value: j === "mixed" ? "" : j, onChange: R => I(R.target.value === "" ? "mixed" : R.target.value), children: [j === "mixed" && u.jsx("option", { value: "" }), u.jsx("option", { value: "none", children: "(none)" }), u.jsx("option", { value: So, children: "Words only" }), ko.map(R => u.jsx("option", { value: R.id, children: R.list }, R.id))] }) })] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Effects" }), u.jsx(zn, { id: "fd-strike", label: "Strikethrough", value: E, onChange: R => (H(R), R === !0 && oe(n ? "mixed" : !1)), cycle: !!n }), u.jsx(zn, { id: "fd-dstrike", label: "Double strikethrough", value: _, onChange: R => (oe(R), R === !0 && H(n ? "mixed" : !1)), cycle: !!n }), u.jsx(zn, { id: "fd-super", label: "Superscript", value: ce, onChange: R => (xe(R), R === !0 && Se(n ? "mixed" : !1)), cycle: !!n }), u.jsx(zn, { id: "fd-sub", label: "Subscript", value: ie, onChange: R => (Se(R), R === !0 && xe(n ? "mixed" : !1)), cycle: !!n }), u.jsx(zn, { id: "fd-smallcaps", label: "Small caps", value: q, onChange: R => (me(R), R === !0 && Je(n ? "mixed" : !1)), cycle: !!n }), u.jsx(zn, { id: "fd-allcaps", label: "All caps", value: he, onChange: R => (Je(R), R === !0 && me(n ? "mixed" : !1)), cycle: !!n }), u.jsx(zn, { id: "fd-hidden", label: "Hidden", value: we, onChange: ot, cycle: !!n })] })] }) : u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Character Spacing" }), u.jsxs(Y, { label: "Scale:", children: [u.jsx("input", { "data-testid": "fd-scale", value: Ce, onChange: R => Ee(R.target.value), list: "eff-scales" }), u.jsx("datalist", { id: "eff-scales", children: PM.map(R => u.jsx("option", { value: R }, R)) })] }), u.jsxs("div", { className: "eff-cols2", children: [u.jsx(Y, { label: "Spacing:", children: u.jsxs("select", { "data-testid": "fd-spacing", value: We, onChange: R => { Qe(R.target.value), Ge(R.target.value === "Normal" ? "" : yt || "1 pt") }, children: [We === "" && u.jsx("option", { value: "" }), u.jsx("option", { children: "Normal" }), u.jsx("option", { children: "Expanded" }), u.jsx("option", { children: "Condensed" })] }) }), u.jsx(Y, { label: "By:", children: u.jsx("input", { "data-testid": "fd-spacing-by", value: yt, onChange: R => (Ge(R.target.value), (We === "Normal" || We === "") && R.target.value.trim() && Qe("Expanded")) }) })] }), u.jsxs("div", { className: "eff-cols2", children: [u.jsx(Y, { label: "Position:", children: u.jsxs("select", { "data-testid": "fd-position", value: ue, onChange: R => { et(R.target.value), Ye(R.target.value === "Normal" ? "" : Pe || "3 pt") }, children: [ue === "" && u.jsx("option", { value: "" }), u.jsx("option", { children: "Normal" }), u.jsx("option", { children: "Raised" }), u.jsx("option", { children: "Lowered" })] }) }), u.jsx(Y, { label: "By:", children: u.jsx("input", { "data-testid": "fd-position-by", value: Pe, onChange: R => (Ye(R.target.value), (ue === "Normal" || ue === "") && R.target.value.trim() && et("Raised")) }) })] })] }), u.jsx("div", { className: "eff-preview", style: ft, children: "Sample नमूना" }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-secondary eff-left", "data-testid": "fd-set-default", disabled: !!n, onClick: () => w(!0), children: "Set As Default" }), u.jsx("button", { type: "button", className: "eff-secondary eff-left", "data-testid": "fd-text-effects", disabled: !0, title: "Home > Text Effects and Typography", children: "Text Effects..." }), u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "fd-ok", onClick: te, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "dialog-cancel", onClick: t.onClose, children: "Cancel" })] }), S && u.jsxs(Rt, { id: "fd-default-dialog", title: "Microsoft Word", onClose: () => w(!1), children: [u.jsxs("p", { className: "eff-note", children: ["Do you want to set the default font to ", h || l, ", ", g.trim() || a, " pt?"] }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "fd-scope", "data-testid": "fd-default-document", checked: L === "document", onChange: () => Q("document") }), " This document only?"] }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "fd-scope", "data-testid": "fd-default-all", checked: L === "all", onChange: () => Q("all") }), " All documents based on the Normal template?"] }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "fd-default-ok", onClick: () => { const R = g.trim() ? Aa(g) : null; if (R) return w(!1), Ve(R);
            t.onSetDefault(h || l, g.trim() ? Number(g.trim()) : a), w(!1), t.onClose() }, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "fd-default-cancel", onClick: () => w(!1), children: "Cancel" })] })] }), D && u.jsx(fr, { message: D, onClose: () => Ve(null) })] }) }

function $M(t) { const [e, n] = v.useState("2"), [r, s] = v.useState("5"), i = o => Math.max(1, Math.min(30, Math.round(parseFloat(o)) || 1)); return u.jsxs(Rt, { id: "table-dialog", title: "Insert Table", onClose: t.onClose, children: [u.jsx(Y, { label: "Number of columns:", children: u.jsx("input", { type: "number", min: 1, max: 30, "data-testid": "table-cols", value: r, onChange: o => s(o.target.value) }) }), u.jsx(Y, { label: "Number of rows:", children: u.jsx("input", { type: "number", min: 1, max: 30, "data-testid": "table-rows", value: e, onChange: o => n(o.target.value) }) }), u.jsx(Zm, { lang: t.lang, okId: "table-ok", onClose: t.onClose, onOk: () => t.onInsert(i(e), i(r)) })] }) }

function BM(t) { const e = Xm(t.editor); return u.jsxs(Rt, { id: "count-dialog", title: "Word Count", onClose: t.onClose, children: [u.jsx("table", { className: "eff-stats", children: u.jsx("tbody", { children: [
          ["Pages", 1],
          ["Words", e.words],
          ["Characters (no spaces)", e.charsNoSpaces],
          ["Characters (with spaces)", e.chars],
          ["Paragraphs", e.paragraphs]
        ].map(([n, r]) => u.jsxs("tr", { children: [u.jsx("td", { children: n }), u.jsx("td", { "data-testid": `count-${String(n).split(" ")[0].toLowerCase()}`, children: r })] }, n)) }) }), u.jsx(Zm, { lang: t.lang, onClose: t.onClose })] }) }
const zM = { "": 1, '"': 1, in: 1, inch: 1, cm: 1 / 2.54, mm: 1 / 25.4, pt: 1 / 72, pi: 1 / 6 };

function FM(t, e = 22) { const n = /^\s*(-?(?:\d+\.?\d*|\.\d+))\s*("|in|inch|cm|mm|pt|pi)?\s*$/i.exec(t); if (!n) return { error: "This is not a valid measurement." }; const r = Number(n[1]) * zM[(n[2] ?? "").toLowerCase()]; return r < 0 || r > e ? { error: `The measurement must be between 0" and ${e}".` } : { value: Math.round(r * 1e3) / 1e3 } }
const Jr = t => `${+t.toFixed(3)}"`;

function HM(t) { const [e, n] = v.useState(t.startTab ?? "margins"), [r, s] = v.useState({ top: Jr(t.page.margins.top), bottom: Jr(t.page.margins.bottom), left: Jr(t.page.margins.left), right: Jr(t.page.margins.right), gutter: Jr(t.page.gutter ?? 0) }), [i, o] = v.useState(t.page.gutterPosition ?? "left"), [l, a] = v.useState(t.page.orientation), [c, d] = v.useState(t.page.size), [f, h] = v.useState(null), p = () => { const b = {}; for (const g of ["top", "bottom", "left", "right", "gutter"]) { const x = FM(r[g]); if ("error" in x) return n("margins"), h(x.error);
      b[g] = x.value } t.onApply({ margins: { top: b.top, bottom: b.bottom, left: b.left, right: b.right }, gutter: b.gutter, gutterPosition: i, orientation: l, size: c }), t.onClose() }, m = (b, g) => u.jsx(Y, { label: g, children: u.jsx("input", { "data-testid": `ps-${b}`, value: r[b], onChange: x => s({ ...r, [b]: x.target.value }) }) }); return u.jsxs(Rt, { id: "page-dialog", title: "Page Setup", onClose: t.onClose, children: [u.jsx("div", { className: "eff-dtabs", children: ["margins", "paper", "layout"].map(b => u.jsx("button", { type: "button", className: e === b ? "is-active" : "", "data-testid": `ps-tab-${b}`, onClick: () => n(b), children: b === "margins" ? "Margins" : b === "paper" ? "Paper" : "Layout" }, b)) }), e === "margins" && u.jsxs(u.Fragment, { children: [u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Margins" }), u.jsxs("div", { className: "eff-cols2", children: [m("top", "Top:"), m("bottom", "Bottom:"), m("left", "Left:"), m("right", "Right:"), m("gutter", "Gutter:"), u.jsx(Y, { label: "Gutter position:", children: u.jsxs("select", { "data-testid": "ps-gutter-pos", value: i, onChange: b => o(b.target.value), children: [u.jsx("option", { value: "left", children: "Left" }), u.jsx("option", { value: "top", children: "Top" })] }) })] })] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Orientation" }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "ps-o", "data-testid": "ps-portrait", checked: l === "portrait", onChange: () => a("portrait") }), " Portrait"] }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "ps-o", "data-testid": "ps-landscape", checked: l === "landscape", onChange: () => a("landscape") }), " Landscape"] })] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Pages" }), u.jsx(Y, { label: "Multiple pages:", children: u.jsx("select", { "data-testid": "ps-multiple", value: "normal", disabled: !0, onChange: () => {}, children: u.jsx("option", { value: "normal", children: "Normal" }) }) })] }), u.jsx("div", { className: "eff-ps-preview", "aria-label": "Preview", "data-gutter": i, children: u.jsx("div", { className: "eff-ps-sheet" }) })] }), e === "paper" && u.jsx(Y, { label: "Paper size:", children: u.jsx("select", { "data-testid": "ps-size", value: c, onChange: b => d(b.target.value), children: Object.keys(Wn).map(b => u.jsx("option", { value: b, children: Wn[b].label }, b)) }) }), e === "layout" && u.jsx("p", { className: "eff-note", children: "Section, headers and footers and page settings are not needed in this test." }), u.jsx(Y, { label: "Apply to:", children: u.jsx("select", { "data-testid": "ps-apply-to", value: "whole", disabled: !0, onChange: () => {}, children: u.jsx("option", { value: "whole", children: "Whole document" }) }) }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-secondary eff-left", "data-testid": "ps-default", disabled: !0, children: "Set As Default" }), u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "ps-ok", onClick: p, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "dialog-cancel", onClick: t.onClose, children: "Cancel" })] }), f && u.jsx(fr, { message: f, onClose: () => h(null) })] }) }

function WM(t) { const [e, n] = v.useState(t.startAt == null ? "continue" : "start"), [r, s] = v.useState(t.startAt == null ? "" : String(t.startAt)), [i, o] = v.useState(null), l = () => { if (e === "continue") return t.onOk(null), t.onClose(); const a = Number(r.trim()); if (!/^\d+$/.test(r.trim()) || a < 0 || a > 2147483646) return o("The number must be between 0 and 2147483646.");
    t.onOk(a), t.onClose() }; return u.jsxs(Rt, { id: "pn-format-dialog", title: "Page Number Format", onClose: t.onClose, children: [u.jsx(Y, { label: "Number format:", children: u.jsx("select", { "data-testid": "pnf-format", value: "arabic", onChange: () => {}, children: u.jsx("option", { value: "arabic", children: "1, 2, 3, …" }) }) }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "checkbox", "data-testid": "pnf-chapter", disabled: !0 }), " Include chapter number"] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Page numbering" }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "pnf-mode", "data-testid": "pnf-continue", checked: e === "continue", onChange: () => n("continue") }), " Continue from previous section"] }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "pnf-mode", "data-testid": "pnf-start", checked: e === "start", onChange: () => (n("start"), r || s("1")) }), " Start at:", u.jsx("input", { className: "eff-pnf-at", "data-testid": "pnf-start-at", value: r, inputMode: "numeric", onChange: a => (s(a.target.value), n("start")) })] })] }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "pnf-ok", onClick: l, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "dialog-cancel", onClick: t.onClose, children: "Cancel" })] }), i && u.jsx(fr, { message: i, onClose: () => o(null) })] }) }
const VM = ["CONFIDENTIAL", "DO NOT COPY", "DRAFT", "SAMPLE", "ASAP", "URGENT"],
  _M = ["ASAP", "CONFIDENTIAL", "COPY", "DO NOT COPY", "DRAFT", "ORIGINAL", "PERSONAL", "SAMPLE", "TOP SECRET", "URGENT"],
  UM = ["Calibri", "Arial", "Cambria", "Georgia", "Tahoma", "Times New Roman", "Verdana", "Nirmala UI", "Mangal"],
  KM = ["Auto", "36", "40", "44", "48", "54", "60", "66", "72", "80", "90", "96", "105", "120", "144"],
  xs = "#c0c0c0";

function qM(t) { const e = t.value,
    [n, r] = v.useState(e ? "text" : "none"),
    [s, i] = v.useState(e?.text ?? "ASAP"),
    [o, l] = v.useState(e?.font ?? "Calibri"),
    [a, c] = v.useState(e?.sizePt ? String(e.sizePt) : "Auto"),
    [d, f] = v.useState(e?.color ?? xs),
    [h, p] = v.useState(e?.semitransparent ?? !0),
    [m, b] = v.useState(e?.diagonal ?? !0),
    [g, x] = v.useState(!1),
    C = n !== "text",
    T = () => n === "text" && s.trim() ? { text: s.trim(), font: o, sizePt: a === "Auto" ? null : Number(a) || null, color: d, semitransparent: h, diagonal: m } : null,
    M = () => (t.onApply(T()), x(!0)); return u.jsxs(Rt, { id: "watermark-dialog", title: "Printed Watermark", onClose: t.onClose, children: [u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "wm-kind", "data-testid": "wm-none", checked: n === "none", onChange: () => (r("none"), x(!1)) }), " No watermark"] }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "wm-kind", "data-testid": "wm-picture", checked: n === "picture", onChange: () => (r("picture"), x(!1)) }), " Picture watermark"] }), u.jsx("div", { className: "eff-wm-indent", children: u.jsx("button", { type: "button", className: "eff-secondary", disabled: !0, children: "Select Picture..." }) }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "wm-kind", "data-testid": "wm-text", checked: n === "text", onChange: () => (r("text"), x(!1)) }), " Text watermark"] }), u.jsxs("div", { className: "eff-wm-grid", children: [u.jsx(Y, { label: "Language:", children: u.jsx("select", { "data-testid": "wm-language", disabled: C, value: "en-US", onChange: () => {}, children: u.jsx("option", { value: "en-US", children: "English (United States)" }) }) }), u.jsxs(Y, { label: "Text:", children: [u.jsx("input", { "data-testid": "wm-text-box", list: "eff-wm-texts", disabled: C, value: s, onChange: N => (i(N.target.value), x(!1)) }), u.jsx("datalist", { id: "eff-wm-texts", children: _M.map(N => u.jsx("option", { value: N }, N)) })] }), u.jsx(Y, { label: "Font:", children: u.jsx("select", { "data-testid": "wm-font", disabled: C, value: o, onChange: N => (l(N.target.value), x(!1)), children: UM.map(N => u.jsx("option", { children: N }, N)) }) }), u.jsx(Y, { label: "Size:", children: u.jsx("select", { "data-testid": "wm-size", disabled: C, value: a, onChange: N => (c(N.target.value), x(!1)), children: KM.map(N => u.jsx("option", { children: N }, N)) }) }), u.jsxs("div", { className: "eff-field", children: [u.jsx("span", { children: "Color:" }), u.jsxs("span", { className: "eff-wm-color", children: [u.jsx(ge, { id: "wm-color", title: `Color: ${sn(d)??(d===xs?"Silver":"Automatic")}`, disabled: C, icon: u.jsx("span", { className: "eff-wpal-chip eff-wm-chip", style: { background: d ?? "#000" }, "aria-hidden": !0 }), children: N => u.jsx(or, { idPrefix: "wm-color", onPick: j => (f(j ?? xs), x(!1), N()) }) }), u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "checkbox", "data-testid": "wm-semi", disabled: C, checked: h, onChange: N => (p(N.target.checked), x(!1)) }), " Semitransparent"] })] })] }), u.jsxs("div", { className: "eff-field", children: [u.jsx("span", { children: "Layout:" }), u.jsxs("span", { children: [u.jsxs("label", { className: "eff-check eff-inline", children: [u.jsx("input", { type: "radio", name: "wm-layout", "data-testid": "wm-diagonal", disabled: C, checked: m, onChange: () => (b(!0), x(!1)) }), " Diagonal"] }), u.jsxs("label", { className: "eff-check eff-inline", children: [u.jsx("input", { type: "radio", name: "wm-layout", "data-testid": "wm-horizontal", disabled: C, checked: !m, onChange: () => (b(!1), x(!1)) }), " Horizontal"] })] })] })] }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-secondary eff-left", "data-testid": "wm-apply", disabled: g || n === "picture", onClick: M, children: "Apply" }), u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "wm-ok", disabled: g || n === "picture", onClick: () => (t.onApply(T()), t.onClose()), children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "dialog-cancel", onClick: t.onClose, children: g ? "Close" : "Cancel" })] })] }) }
const Rr = t => !!(t.font && Object.keys(t.font).length) || !!(t.para && Object.keys(t.para).length) || !!t.tabs?.length || t.highlight !== void 0;
let pi;

function JM(t) { if (pi === void 0 && (pi = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter("hi", { granularity: "grapheme" }) : null), !pi) return Array.from({ length: t.length + 1 }, (n, r) => r); const e = [0]; for (const n of pi.segment(t)) e.push(n.index + n.segment.length); return e }

function GM(t) { const e = { text: "", pos: [], marks: [], para: [], paras: [], edge: new Set }; return t.descendants((n, r) => { if (!n.isTextblock) return !0; const s = e.paras.length;
    e.paras.push({ node: n, pos: r, parent: t.resolve(r).start() }); const i = e.text.length; let o = "";
    n.forEach((l, a) => { const c = r + 1 + a,
        d = l.isText ? l.text : l.type.name === "hardBreak" ? "\v" : "￼"; for (let f = 0; f < d.length; f++) e.pos.push(c + f), e.marks.push(l.marks), e.para.push(s);
      o += d }); for (const l of JM(o)) e.edge.add(i + l); return e.text += o + `
`, e.pos.push(r + 1 + n.content.size), e.marks.push([]), e.para.push(s), e.edge.add(e.text.length), !1 }), e }
const af = "[\\p{L}\\p{M}\\p{Nd}\\u200c\\u200d\\u0964\\u0965]",
  YM = "[^]",
  XM = "\\p{Nd}",
  ZM = "[\\p{L}\\u0966-\\u096f]",
  QM = t => t.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&");

function eT(t, e) { const n = []; for (let i = 0; i < t.length; i++) { const o = t[i]; if (o === "^" && i + 1 < t.length) { const l = t[++i],
        a = { p: "\\n", t: "\\t", "?": YM, "#": XM, $: ZM, "^": "\\^" } [l]; if (!a) return { error: "unknown code" };
      n.push(a) } else n.push(QM(o)) } if (!n.length) return { error: "" }; const r = e.ignorePunct && e.ignoreSpace ? "(?:\\p{P}|[^\\S\\n])*" : e.ignorePunct ? "\\p{P}*" : e.ignoreSpace ? "[^\\S\\n]*" : ""; let s = n.join(r); return (e.wholeWords || e.prefix) && (s = `(?<!${af})` + s), (e.wholeWords || e.suffix) && (s += `(?!${af})`), { re: new RegExp(s, "gu" + (e.matchCase ? "" : "i")) } }

function eg(t) { const e = []; let n = ""; const r = () => { n && e.push({ text: n }), n = "" }; for (let s = 0; s < t.length; s++) { const i = t[s]; if (i === "^" && s + 1 < t.length) { const o = t[++s]; if (o === "p") r(), e.push({ para: !0 });
      else if (o === "t") n += "	";
      else if (o === "^") n += "^";
      else if (o === "&") r(), e.push({ found: !0 });
      else return { error: `^${o} is not a valid special character for the Replace With box.` } } else n += i } return r(), { pieces: e } }
const tT = { words: "Words only", double: "Double", thick: "Thick", dotted: "Dotted", dashed: "Dashed", dotDash: "Dot dash", dotDotDash: "Dot dot dash", wave: "Wave" },
  tg = (t, e) => t.some(n => n.type.name === e),
  ng = t => t.find(e => e.type.name === "textStyle")?.attrs ?? {},
  cf = (t, e) => String(t || e).replace(/["']/g, "").split(",")[0].trim().toLowerCase(),
  wn = (t, e) => Math.abs(t - e) < 1e-6;

function nT(t, e, n) { const r = ng(t),
    s = (i, o) => i === void 0 || i === tg(t, o); if (e.font !== void 0 && cf(r.fontFamily, n.font) !== cf(e.font, n.font) || e.size !== void 0 && !wn(parseFloat(String(r.fontSize ?? n.size)), e.size) || e.color !== void 0 && (r.color ? String(r.color).toLowerCase() : null) !== (e.color ? e.color.toLowerCase() : null) || e.scale !== void 0 && !wn(Number(r.characterScale ?? 100), e.scale) || e.spacing !== void 0 && !wn(Number(r.characterSpacing ?? 0), e.spacing) || e.position !== void 0 && !wn(Number(r.position ?? 0), e.position)) return !1; if (e.underline === !0 && e.underlineStyle !== void 0) { const i = t.find(o => o.type.name === "underline"); if (!i || (i.attrs.style ?? "single") !== e.underlineStyle) return !1 } return s(e.bold, "bold") && s(e.italic, "italic") && s(e.underline, "underline") && s(e.strike, "strike") && s(e.dstrike, "doubleStrike") && s(e.sup, "superscript") && s(e.sub, "subscript") && s(e.smallCaps, "smallCaps") && s(e.allCaps, "allCaps") && s(e.hidden, "hidden") }

function df(t, e, n) { return e.highlight !== void 0 && e.highlight !== tg(t, "highlight") ? !1 : !e.font || nT(t, e.font, n) }
const rT = { textAlign: "left", lineSpacing: jn, lineRule: "multiple", spaceAfter: _t };

function uf(t, e) { for (const [r, s] of Object.entries(e.para ?? {})) { const i = t.attrs[r] ?? rT[r] ?? (typeof s == "number" ? 0 : typeof s == "boolean" ? !1 : null); if (typeof s == "number" ? !wn(Number(i), s) : i !== s) return !1 } const n = t.attrs.tabStops ?? []; return (e.tabs ?? []).every(r => n.some(s => Math.abs(s.pos - r.pos) < 1 / 1440 && s.align === r.align && s.leader === r.leader)) }

function sT(t, e, n, r, s, i) { const o = GM(t),
    l = f => f < o.pos.length ? o.pos[f] : t.content.size,
    a = (f, h) => { for (let p = f; p < h; p++)
        if (o.text[p] !== `
` && !df(o.marks[p], r, s)) return !1; for (let p = o.para[f]; p <= o.para[Math.max(f, h - 1)]; p++)
        if (!uf(o.paras[p].node, r)) return !1; return !0 },
    c = []; if (e) { const f = eT(e, n); if ("error" in f) return []; for (const h of o.text.matchAll(f.re)) { const p = h.index,
        m = p + h[0].length;
      m === p || !o.edge.has(p) || !o.edge.has(m) || o.paras[o.para[p]].parent === o.paras[o.para[m - 1]].parent && (m === o.text.length && o.text[m - 1] === `
` && p === m - 1 || Rr(r) && !a(p, m) || c.push([p, m])) } } else { if (!Rr(r)) return []; let f = -1; for (let h = 0; h <= o.text.length; h++) { const p = h < o.text.length && o.text[h] !== `
` && df(o.marks[h], r, s) && uf(o.paras[o.para[h]].node, r);
      p && f < 0 && (f = h), !p && f >= 0 && (c.push([f, h]), f = -1) } } const d = c.map(([f, h]) => ({ from: l(f), to: Math.min(l(h), t.content.size) })); return i ? d.filter(f => i.some(h => f.from >= h.from && f.to <= h.to)) : d }

function ja(t, e, n, r) { let s = [...t]; const i = (a, c) => { c === void 0 || !n.marks[a] || (s = s.filter(d => d.type.name !== a), c && s.push(n.marks[a].create())) },
    o = e.font ?? {};
  o.dstrike && i("strike", !1), o.strike && i("doubleStrike", !1), o.sup && i("subscript", !1), o.sub && i("superscript", !1), o.allCaps && i("smallCaps", !1), o.smallCaps && i("allCaps", !1), i("bold", o.bold), i("italic", o.italic), i("underline", o.underline), o.underline && o.underlineStyle && o.underlineStyle !== "single" && n.marks.underline && (s = s.filter(a => a.type.name !== "underline"), s.push(n.marks.underline.create({ style: o.underlineStyle }))), i("strike", o.strike), i("doubleStrike", o.dstrike), i("superscript", o.sup), i("subscript", o.sub), i("smallCaps", o.smallCaps), i("allCaps", o.allCaps), i("hidden", o.hidden); const l = {}; if (o.font !== void 0 && (l.fontFamily = o.font), o.size !== void 0 && (l.fontSize = `${o.size}pt`), o.color !== void 0 && (l.color = o.color), o.scale !== void 0 && (l.characterScale = o.scale === 100 ? null : o.scale), o.spacing !== void 0 && (l.characterSpacing = o.spacing || null), o.position !== void 0 && (l.position = o.position || null), Object.keys(l).length && n.marks.textStyle) { const a = { ...ng(s), ...l };
    s = s.filter(c => c.type.name !== "textStyle"), Object.values(a).some(c => c != null) && s.push(n.marks.textStyle.create(a)) } return e.highlight !== void 0 && n.marks.highlight && (s = s.filter(a => a.type.name !== "highlight"), e.highlight && s.push(n.marks.highlight.create({ color: r }))), s }

function iT(t, e) { const n = t.replace(/[^\p{L}]/gu, ""); return !n || n.toLowerCase() === n.toUpperCase() ? e : n.length > 1 && n === n.toUpperCase() ? e.toUpperCase() : n[0] === n[0].toUpperCase() && n[0] !== n[0].toLowerCase() ? e.charAt(0).toUpperCase() + e.slice(1) : e }

function oT(t, e, n, r, s) { const i = t.doc.type.schema,
    o = [];
  t.doc.nodesBetween(e, n, (l, a) => (l.isText && o.push({ a: Math.max(e, a), b: Math.min(n, a + l.nodeSize), marks: l.marks }), !0)); for (const l of o) { const a = ja(l.marks, r, i, s); for (const c of l.marks) c.isInSet(a) || t.removeMark(l.a, l.b, c); for (const c of a) c.isInSet(l.marks) || t.addMark(l.a, l.b, c) } rg(t, e, n, r) }

function rg(t, e, n, r) {!r.para && !r.tabs || t.doc.nodesBetween(e, Math.max(e, n), (s, i) => { if (!s.isTextblock) return !0; const o = { ...s.attrs, ...r.para ?? {} }; return r.tabs && (o.tabStops = r.tabs), t.setNodeMarkup(i, void 0, o), !1 }) }

function ff(t, e, n) { const r = eg(n.rep); if ("error" in r) return []; const s = t.doc.type.schema,
    i = Rr(n.repFormat),
    o = []; for (const l of [...e].sort((a, c) => c.from - a.from)) { const a = l.from,
      c = l.to,
      d = t.doc; if (!r.pieces.length) { i ? (oT(t, a, c, n.repFormat, n.highlightColor), o.push({ from: a, to: c })) : (hf(t, a, c), o.push({ from: a, to: a })); continue } const f = d.textBetween(a, c, `
`, "￼"),
      h = lT(d, a, c),
      p = []; for (const b of r.pieces)
      if ("para" in b) p.push("para");
      else if ("text" in b) { const g = n.options.matchCase ? b.text : iT(f, b.text);
      p.push(s.text(g, ja(h, n.repFormat, s, n.highlightColor))) } else { let g = !1;
      d.nodesBetween(a, c, (x, C) => { if (x.isTextblock && (g && p.push("para"), g = !0), !x.isText) return !0; const T = Math.max(a, C) - C,
          M = Math.min(c, C + x.nodeSize) - C; return M > T && p.push(s.text(x.text.slice(T, M), ja(x.marks, n.repFormat, s, n.highlightColor))), !1 }) } hf(t, a, c); let m = a; for (const b of p) b === "para" ? (t.split(m), m += 2) : (t.insert(m, b), m += b.nodeSize);
    rg(t, a, m, n.repFormat), o.push({ from: a, to: m }) } return o.reverse() }

function lT(t, e, n) { let r = null; return t.nodesBetween(e, n, s => (r === null && s.isText && (r = s.marks), r === null)), r ?? t.resolve(e).marks() }

function hf(t, e, n) { const r = t.doc.resolve(n),
    i = t.doc.resolve(e).parent !== r.parent ? r.parent.attrs : null; if (t.delete(e, n), i) { const o = t.doc.resolve(Math.min(e, t.doc.content.size));
    o.parent.isTextblock && t.setNodeMarkup(o.before(), void 0, i) } } class Lr extends G { constructor(e, n) { const r = n.map(s => new za(e.resolve(s.from), e.resolve(s.to)));
    super(r[0].$from, r[0].$to, r) } map(e, n) { const r = this.ranges.map(s => ({ from: n.map(s.$from.pos, 1), to: n.map(s.$to.pos, -1) })).filter(s => s.to > s.from); return r.length ? r.length === 1 ? z.create(e, r[0].from, r[0].to) : new Lr(e, r) : z.near(e.resolve(n.map(this.from))) } eq(e) { return e instanceof Lr && e.ranges.length === this.ranges.length && e.ranges.every((n, r) => n.$from.pos === this.ranges[r].$from.pos && n.$to.pos === this.ranges[r].$to.pos) } toJSON() { return { type: "multi", ranges: this.ranges.map(e => [e.$from.pos, e.$to.pos]) } } static fromJSON(e, n) { return new Lr(e, n.ranges.map(([r, s]) => ({ from: r, to: s }))) } } G.jsonID("multi", Lr);

function jl(t, e) { const n = t.tr; return e.length === 1 ? n.setSelection(z.create(t.doc, e[0].from, e[0].to)) : n.setSelection(new Lr(t.doc, e)) }

function mi(t) { const e = t.selection.ranges.map(n => ({ from: n.$from.pos, to: n.$to.pos })).filter(n => n.to > n.from); return e.length ? e : null }

function aT(t, e) { const n = [],
    r = t.font ?? {};
  r.font && n.push(r.font), r.size !== void 0 && n.push(`${r.size} pt`), r.bold !== void 0 && n.push(r.bold ? "Bold" : "Not Bold"), r.italic !== void 0 && n.push(r.italic ? "Italic" : "Not Italic"), r.underline !== void 0 && n.push(r.underline ? r.underlineStyle && r.underlineStyle !== "single" ? `Underline: ${tT[r.underlineStyle]??r.underlineStyle}` : "Underline" : "No underline"), r.color !== void 0 && n.push(`Font color: ${r.color?e(r.color):"Auto"}`); const s = [
    ["strike", "Strikethrough"],
    ["dstrike", "Double strikethrough"],
    ["sup", "Superscript"],
    ["sub", "Subscript"],
    ["smallCaps", "Small caps"],
    ["allCaps", "All caps"],
    ["hidden", "Hidden"]
  ]; for (const [c, d] of s) r[c] !== void 0 && n.push(r[c] ? d : `Not ${d}`);
  r.scale !== void 0 && n.push(`Character scale: ${r.scale}%`), r.spacing !== void 0 && n.push(r.spacing ? `${r.spacing>0?"Expanded":"Condensed"} by ${Math.abs(r.spacing)} pt` : "Normal spacing"), r.position !== void 0 && n.push(r.position ? `${r.position>0?"Raised":"Lowered"} by ${Math.abs(r.position)} pt` : "Normal position"); const i = [];
  n.length && i.push(`Font: ${n.join(", ")}`), t.highlight !== void 0 && i.push(t.highlight ? "Highlight" : "Not Highlight"); const o = t.para ?? {},
    l = [],
    a = { left: "Left", center: "Centered", right: "Right", justify: "Justified" } [o.textAlign]; if (a && l.push(a), o.indentLeft !== void 0 && l.push(`Indent: Left: ${o.indentLeft}"`), o.indentRight !== void 0 && l.push(`Right: ${o.indentRight}"`), o.firstLine !== void 0 && l.push(Number(o.firstLine) < 0 ? `Hanging: ${-Number(o.firstLine)}"` : Number(o.firstLine) > 0 ? `First line: ${o.firstLine}"` : "No indent"), o.spaceBefore !== void 0 && l.push(o.spaceBeforeAuto ? "Space Before: Auto" : `Space Before: ${o.spaceBefore} pt`), o.spaceAfter !== void 0 && l.push(o.spaceAfterAuto ? "After: Auto" : `After: ${o.spaceAfter} pt`), o.lineSpacing !== void 0) { const c = Number(o.lineSpacing);
    l.push(o.lineRule === "atLeast" ? `Line spacing: At least ${c} pt` : o.lineRule === "exactly" ? `Line spacing: Exactly ${c} pt` : wn(c, 1) ? "Line spacing: single" : wn(c, 1.5) ? "Line spacing: 1.5 lines" : wn(c, 2) ? "Line spacing: double" : `Line spacing: Multiple ${c} li`) } for (const [c, d] of [
      ["keepNext", "Keep with next"],
      ["keepLines", "Keep lines together"],
      ["pageBreakBefore", "Page break before"],
      ["widowControl", "Widow/Orphan control"],
      ["contextualSpacing", "Don't add space between paragraphs of the same style"]
    ]) o[c] !== void 0 && l.push(o[c] ? d : `Not ${d}`); return t.tabs?.length && l.push(`Tab stops: ${t.tabs.map(c=>`${c.pos}"`).join(", ")}`), l.length && i.push(l.join(", ")), i.join(", ") }
const cT = { '"': 1440, in: 1440, cm: 567, mm: 56.7, pt: 20, pi: 240, li: 240 };

function Ps(t, e, n = !1) { const r = /^\s*(-?(?:\d+\.?\d*|\.\d+))\s*("|in|cm|mm|pt|pi|li)?\s*$/i.exec(t); if (!r) return null; const s = (r[2] ?? (e === "in" ? '"' : "pt")).toLowerCase(); return s === "li" && !n ? null : Number(r[1]) * cT[s] / 20 }
const dT = t => Math.floor(t + .5 + 1e-9),
  _o = t => dT(t * 20);

function Nr(t, e = -22) { const n = Ps(t, "in"); return n === null ? { error: "This is not a valid measurement." } : n < e * 72 - 1e-9 || n > 1584 + 1e-9 ? { error: `The measurement must be between ${e}" and 22".` } : { value: _o(n) / 1440 } }

function Ol(t) { const e = Ps(t, "in"); return e === null ? { error: "This is not a valid tab stop." } : Math.abs(e) > 1584 + 1e-9 ? { error: 'The measurement must be between -22" and 22".' } : { value: _o(e) / 1440 } }

function Et(t) { return `${Math.round(t*100)/100}"` }

function Co(t) { return `${Math.round(t*10)/10} pt` }

function Mi(t) { if (/^\s*auto\s*$/i.test(t)) return { auto: !0 }; const e = Ps(t, "pt", !0); return e === null ? { error: "This is not a valid measurement." } : e < -1 - 1e-9 || e > 1584 + 1e-9 ? { error: "The measurement must be between -1 pt and 1584 pt." } : e < 0 ? { auto: !0 } : { value: _o(e) / 20 } }

function Oa(t, e) { if (e === "Multiple") { const r = /^\s*(-?(?:\d+\.?\d*|\.\d+))\s*(li|pt|"|in|cm|mm|pi)?\s*$/i.exec(t); if (!r) return { error: "This is not a valid measurement." }; const s = (r[2] ?? "li").toLowerCase(),
      i = s === "li" ? Number(r[1]) : (Ps(r[1] + s, "pt") ?? 0) / 12; return i > 132 + 1e-9 || i < 0 ? { error: "The measurement must be between 0 li and 132 li." } : i < .06 - 1e-9 ? { error: "Line spacing must be at least 0.06 li." } : { value: Math.floor(i * 240 + .5 + 1e-9) / 240 } } const n = Ps(t, "pt", !0); return n === null ? { error: "This is not a valid measurement." } : n < 0 || n > 1584 + 1e-9 ? { error: "The measurement must be between 0 pt and 1584 pt." } : { value: _o(n) / 20 } }
const uT = ["Single", "1.5 lines", "Double", "At least", "Exactly", "Multiple"];

function sg(t) { const { from: e, to: n } = t.state.selection, r = []; return t.state.doc.nodesBetween(e, Math.max(n, e), (s, i) => s.isTextblock ? (r.push({ node: s, pos: i }), !1) : !0), r }
const fT = t => t.every(e => JSON.stringify(e) === JSON.stringify(t[0])) ? t[0] : "mixed";

function hT(t) { const e = t.lineRule; if (e === "atLeast") return "At least"; if (e === "exactly") return "Exactly"; const n = Number(t.lineSpacing ?? jn); return Math.abs(n - 1) < .005 ? "Single" : Math.abs(n - 1.5) < .005 ? "1.5 lines" : Math.abs(n - 2) < .005 ? "Double" : "Multiple" }

function xr(t) { return u.jsxs("span", { className: "eff-spinbox", children: [u.jsx("input", { "data-testid": t.id, value: t.value, disabled: t.disabled, onChange: e => t.onChange(e.target.value), onKeyDown: e => (e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), t.step(e.key === "ArrowUp" ? 1 : -1)) }), u.jsxs("span", { className: "eff-spinbtns", children: [u.jsx("button", { type: "button", tabIndex: -1, "aria-label": "Up", "data-testid": `${t.id}-up`, disabled: t.disabled, onClick: () => t.step(1), children: "▲" }), u.jsx("button", { type: "button", tabIndex: -1, "aria-label": "Down", "data-testid": `${t.id}-down`, disabled: t.disabled, onClick: () => t.step(-1), children: "▼" })] })] }) }
const Rl = (t, e, n = -22) => { const r = Nr(t || "0", n),
    s = "value" in r ? r.value : 0; return Et(Math.max(n, Math.min(22, Math.round((s + e * .1) * 10) / 10))) };

function ig(t) { const e = t.editor,
    n = t.find,
    r = v.useMemo(() => sg(e), [e]),
    s = r.map(S => S.node.attrs),
    i = { align: ["textAlign"], outline: ["outlineLevel"], left: ["indentLeft"], right: ["indentRight"], first: ["firstLine"], mirror: ["mirrorIndents"], before: ["spaceBefore"], after: ["spaceAfter"], rule: ["lineRule", "lineSpacing"], at: ["lineSpacing"], ctx: ["contextualSpacing"], widow: ["widowControl"], keepNext: ["keepNext"], keepLines: ["keepLines"], pbb: ["pageBreakBefore"], noLn: ["suppressLineNumbers"], noHyph: ["suppressHyphens"] },
    o = (S, w) => n ? i[S].some(L => L in n.value) ? w(n.value) : "mixed" : fT(s.map(w)),
    l = v.useMemo(() => ({ align: o("align", S => S.textAlign || "left"), outline: o("outline", S => Number(S.outlineLevel ?? 0)), left: o("left", S => Number(S.indentLeft ?? 0)), right: o("right", S => Number(S.indentRight ?? 0)), first: o("first", S => Number(S.firstLine ?? 0)), mirror: o("mirror", S => !!S.mirrorIndents), before: o("before", S => S.spaceBeforeAuto ? -1 : Number(S.spaceBefore ?? 0)), after: o("after", S => S.spaceAfterAuto ? -1 : Number(S.spaceAfter ?? _t)), rule: o("rule", hT), at: o("at", S => Number(S.lineSpacing ?? jn)), ctx: o("ctx", S => !!S.contextualSpacing), widow: o("widow", S => S.widowControl !== !1), keepNext: o("keepNext", S => !!S.keepNext), keepLines: o("keepLines", S => !!S.keepLines), pbb: o("pbb", S => !!S.pageBreakBefore), noLn: o("noLn", S => !!S.suppressLineNumbers), noHyph: o("noHyph", S => !!S.suppressHyphens) }), []),
    a = S => S === "mixed" ? "" : Et(S),
    c = S => S === "mixed" ? "" : S < 0 ? "Auto" : Co(S),
    d = l.first === "mixed" ? "" : l.first > 0 ? "First line" : l.first < 0 ? "Hanging" : "(none)",
    f = (S, w) => w === "mixed" ? "" : S === "At least" || S === "Exactly" ? Co(w) : S === "Multiple" ? String(Math.round(w * 100) / 100) : "",
    [h, p] = v.useState("indents"),
    [m, b] = v.useState(l.align === "mixed" ? "" : l.align),
    [g, x] = v.useState(l.outline === "mixed" ? "" : String(l.outline)),
    [C, T] = v.useState(a(l.left)),
    [M, N] = v.useState(a(l.right)),
    [j, I] = v.useState(d),
    [E, H] = v.useState(l.first === "mixed" || l.first === 0 ? "" : Et(Math.abs(l.first))),
    [_, oe] = v.useState(l.mirror),
    [ce, xe] = v.useState(c(l.before)),
    [ie, Se] = v.useState(c(l.after)),
    [q, me] = v.useState(l.rule === "mixed" ? "" : l.rule),
    [he, Je] = v.useState(f(l.rule === "mixed" ? "" : l.rule, l.at)),
    [we, ot] = v.useState(l.ctx),
    [de, Ce] = v.useState({ widow: l.widow, keepNext: l.keepNext, keepLines: l.keepLines, pbb: l.pbb, noLn: l.noLn, noHyph: l.noHyph }),
    [Ee, Ie] = v.useState(null),
    [We, Qe] = v.useState(!1),
    yt = S => { me(S), Je(S === "Single" || S === "1.5 lines" || S === "Double" ? "" : S === "Multiple" ? "3" : "12 pt") },
    Ge = S => { I(S), H(S === "(none)" ? "" : E || '0.5"') },
    Fe = () => { const S = ne => ne && "error" in ne ? ne.error : null,
        w = C === a(l.left) || !C ? null : Nr(C),
        L = M === a(l.right) || !M ? null : Nr(M),
        Q = E ? Nr(E, 0) : null,
        ke = ce === c(l.before) || !ce ? null : Mi(ce),
        te = ie === c(l.after) || !ie ? null : Mi(ie),
        ft = he && (q === "Multiple" || q === "At least" || q === "Exactly") ? Oa(he, q) : null,
        xt = [w, L, Q, ke, te, ft].map(S).find(Boolean); if (xt) return Ie(xt); const R = (ne, lt) => ne && "value" in ne ? ne.value : lt === "mixed" ? 0 : lt,
        B = R(w, l.left),
        ve = R(L, l.right),
        He = j === "First line" && Q && "value" in Q ? Q.value : 0; if (!n && (t.textWidth ?? 6.5) - (Math.max(B, B + He) + ve) <= .3 + 1e-9) return Ie("The indent size is too large."); const U = {}; if (m && m !== l.align && (U.textAlign = m), g !== "" && Number(g) !== l.outline && (U.outlineLevel = Number(g)), w && "value" in w && (U.indentLeft = w.value), L && "value" in L && (U.indentRight = L.value), j && (j !== d || Q && "value" in Q && Q.value !== Math.abs(l.first === "mixed" ? -1 : l.first))) { const ne = Q && "value" in Q ? Q.value : 0;
        U.firstLine = j === "First line" ? ne : j === "Hanging" ? -ne : 0 } _ !== "mixed" && _ !== l.mirror && (U.mirrorIndents = _), ke && "value" in ke && Object.assign(U, { spaceBefore: ke.value, spaceBeforeAuto: !1 }), ke && "auto" in ke && Object.assign(U, { spaceBefore: 5, spaceBeforeAuto: !0 }), te && "value" in te && Object.assign(U, { spaceAfter: te.value, spaceAfterAuto: !1 }), te && "auto" in te && Object.assign(U, { spaceAfter: 5, spaceAfterAuto: !0 }); const Ne = l.rule === "mixed" ? "" : l.rule;
      q && (q !== Ne || he !== f(Ne, l.at)) && (q === "Single" || q === "1.5 lines" || q === "Double" ? Object.assign(U, { lineRule: "multiple", lineSpacing: { Single: 1, "1.5 lines": 1.5, Double: 2 } [q] }) : ft && "value" in ft && Object.assign(U, { lineRule: q === "Multiple" ? "multiple" : q === "At least" ? "atLeast" : "exactly", lineSpacing: ft.value })), we !== "mixed" && we !== l.ctx && (U.contextualSpacing = we); const pn = { widow: "widowControl", keepNext: "keepNext", keepLines: "keepLines", pbb: "pageBreakBefore", noLn: "suppressLineNumbers", noHyph: "suppressHyphens" }; for (const ne of Object.keys(pn)) de[ne] !== "mixed" && de[ne] !== l[ne] && (U[pn[ne]] = de[ne]); if (n) return n.onOk({ ...n.value, ...U }), t.onClose();
      Object.keys(U).length && e.chain().focus().command(({ tr: ne }) => { for (const { pos: lt } of r) ne.setNodeMarkup(lt, void 0, { ...ne.doc.nodeAt(lt).attrs, ...U }); return !0 }).run(), t.onClose() },
    ue = (S, w, L, Q, ke = !1) => u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "checkbox", "data-testid": S, disabled: ke, checked: L === !0, ref: te => { te && (te.indeterminate = L === "mixed") }, onChange: te => Q(n ? L === "mixed" ? !0 : L === !0 ? !1 : "mixed" : te.target.checked) }), " ", w] }),
    et = q === "Single" || q === "1.5 lines" || q === "Double" || q === "",
    Pe = S => { const w = S ? Mi(S) : null; return w && "value" in w ? w.value : w && "auto" in w ? 14 : 0 },
    Ye = S => { const w = S ? Nr(S) : null; return w && "value" in w ? w.value : 0 },
    D = Ye(E),
    Ve = { textAlign: m || "left", marginLeft: `${Ye(C)*14}px`, marginRight: `${Ye(M)*14}px`, textIndent: j === "First line" ? `${D*14}px` : j === "Hanging" ? `${-D*14}px` : void 0, paddingLeft: j === "Hanging" ? `${D*14}px` : void 0, marginTop: `${Pe(ce)/3}px`, marginBottom: `${Pe(ie)/3}px` }; return u.jsxs(Rt, { id: "para-dialog", title: n?.title ?? "Paragraph", onClose: t.onClose, wide: !0, children: [u.jsxs("div", { className: "eff-dtabs", children: [u.jsx("button", { type: "button", className: h === "indents" ? "is-active" : "", "data-testid": "pd-tab-indents", onClick: () => p("indents"), children: "Indents and Spacing" }), u.jsx("button", { type: "button", className: h === "breaks" ? "is-active" : "", "data-testid": "pd-tab-breaks", onClick: () => p("breaks"), children: "Line and Page Breaks" })] }), h === "indents" ? u.jsxs(u.Fragment, { children: [u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "General" }), u.jsxs("div", { className: "eff-cols2", children: [u.jsx(Y, { label: "Alignment:", children: u.jsxs("select", { "data-testid": "pd-align", value: m, onChange: S => b(S.target.value), children: [m === "" && u.jsx("option", { value: "" }), u.jsx("option", { value: "left", children: "Left" }), u.jsx("option", { value: "center", children: "Centered" }), u.jsx("option", { value: "right", children: "Right" }), u.jsx("option", { value: "justify", children: "Justified" })] }) }), u.jsx(Y, { label: "Outline level:", children: u.jsxs("select", { "data-testid": "pd-outline", value: g, onChange: S => x(S.target.value), children: [g === "" && u.jsx("option", { value: "" }), u.jsx("option", { value: "0", children: "Body Text" }), Array.from({ length: 9 }, (S, w) => u.jsxs("option", { value: w + 1, children: ["Level ", w + 1] }, w))] }) })] }), ue("pd-collapsed", "Collapsed by default", !1, () => {}, !0)] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Indentation" }), u.jsxs("div", { className: "eff-cols2", children: [u.jsxs("div", { children: [u.jsx(Y, { label: _ === !0 ? "Inside:" : "Left:", children: u.jsx(xr, { id: "pd-left", value: C, onChange: T, step: S => T(Rl(C, S)) }) }), u.jsx(Y, { label: _ === !0 ? "Outside:" : "Right:", children: u.jsx(xr, { id: "pd-right", value: M, onChange: N, step: S => N(Rl(M, S)) }) })] }), u.jsxs("div", { className: "eff-cols2", children: [u.jsx(Y, { label: "Special:", children: u.jsxs("select", { "data-testid": "pd-special", value: j, onChange: S => Ge(S.target.value), children: [j === "" && u.jsx("option", { value: "" }), u.jsx("option", { children: "(none)" }), u.jsx("option", { children: "First line" }), u.jsx("option", { children: "Hanging" })] }) }), u.jsx(Y, { label: "By:", children: u.jsx(xr, { id: "pd-by", value: E, onChange: S => (H(S), S.trim() && (j === "(none)" || j === "") && I("First line")), step: S => H(Rl(E, S, 0)) }) })] })] }), ue("pd-mirror", "Mirror indents", _, oe)] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Spacing" }), u.jsxs("div", { className: "eff-cols2", children: [u.jsxs("div", { children: [u.jsx(Y, { label: "Before:", children: u.jsx(xr, { id: "pd-before", value: ce, onChange: xe, step: S => xe(pf(ce, S)) }) }), u.jsx(Y, { label: "After:", children: u.jsx(xr, { id: "pd-after", value: ie, onChange: Se, step: S => Se(pf(ie, S)) }) })] }), u.jsxs("div", { className: "eff-cols2", children: [u.jsx(Y, { label: "Line spacing:", children: u.jsxs("select", { "data-testid": "pd-ls", value: q, onChange: S => yt(S.target.value), children: [q === "" && u.jsx("option", { value: "" }), uT.map(S => u.jsx("option", { children: S }, S))] }) }), u.jsx(Y, { label: "At:", children: u.jsx(xr, { id: "pd-at", value: he, disabled: !1, onChange: S => (Je(S), et && S.trim() && me("Multiple")), step: S => Je(pT(he, q, S)) }) })] })] }), ue("pd-ctx", "Don't add space between paragraphs of the same style", we, ot)] })] }) : u.jsxs(u.Fragment, { children: [u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Pagination" }), ue("pd-widow", "Widow/Orphan control", de.widow, S => Ce({ ...de, widow: S })), ue("pd-keepnext", "Keep with next", de.keepNext, S => Ce({ ...de, keepNext: S })), ue("pd-keeplines", "Keep lines together", de.keepLines, S => Ce({ ...de, keepLines: S })), ue("pd-pbb", "Page break before", de.pbb, S => Ce({ ...de, pbb: S }))] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Formatting exceptions" }), ue("pd-noln", "Suppress line numbers", de.noLn, S => Ce({ ...de, noLn: S })), ue("pd-nohyph", "Don't hyphenate", de.noHyph, S => Ce({ ...de, noHyph: S }))] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Textbox options" }), u.jsx(Y, { label: "Tight wrap:", children: u.jsx("select", { "data-testid": "pd-tightwrap", disabled: !0, value: "None", children: u.jsx("option", { children: "None" }) }) })] })] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Preview" }), u.jsxs("div", { className: "eff-pd-preview", "data-testid": "pd-preview", children: [u.jsx("p", { className: "eff-pd-ghost", children: "Previous Paragraph Previous Paragraph Previous Paragraph Previous Paragraph Previous Paragraph" }), u.jsx("p", { style: Ve, children: "Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text" }), u.jsx("p", { className: "eff-pd-ghost", children: "Following Paragraph Following Paragraph Following Paragraph Following Paragraph Following Paragraph" })] })] }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-secondary eff-left", "data-testid": "pd-tabs", disabled: !!n, onClick: () => Qe(!0), children: "Tabs..." }), u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "pd-ok", onClick: Fe, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "dialog-cancel", onClick: t.onClose, children: "Cancel" })] }), We && u.jsx(og, { editor: e, defaultTab: t.defaultTab, onDefaultTab: t.onDefaultTab, onClose: () => Qe(!1), onDone: t.onClose }), Ee && u.jsx(fr, { message: Ee, onClose: () => Ie(null) })] }) }

function pf(t, e) { const n = Mi(t || "0"),
    r = "value" in n ? n.value : 0,
    s = e > 0 ? Math.floor(r / 6 + 1e-9) * 6 + 6 : Math.ceil(r / 6 - 1e-9) * 6 - 6; return Co(Math.max(0, Math.min(1584, s))) }

function pT(t, e, n) { if (e === "At least" || e === "Exactly") { const o = Oa(t || "12", e),
      l = "value" in o ? o.value : 12; return Co(Math.max(.7, l + n)) } const r = Oa(t || "1", "Multiple"),
    s = "value" in r ? r.value : 1,
    i = n > 0 ? Math.floor(s / .5 + 1e-9) * .5 + .5 : Math.ceil(s / .5 - 1e-9) * .5 - .5; return String(Math.max(.5, Math.min(132, i))) }
const mT = [
    ["left", "Left"],
    ["center", "Center"],
    ["decimal", "Decimal"],
    ["right", "Right"],
    ["bar", "Bar"]
  ],
  gT = [
    ["none", "1 None"],
    ["dots", "2 ......."],
    ["dashes", "3 -------"],
    ["lines", "4 ____"]
  ];

function og(t) { const e = t.editor,
    n = t.find,
    r = v.useMemo(() => sg(e), [e]),
    s = n ? n.value : r[0]?.node.attrs.tabStops ?? [],
    [i, o] = v.useState([...s].sort((E, H) => E.pos - H.pos)),
    [l, a] = v.useState([]),
    [c, d] = v.useState(s.length ? Et(s[0].pos) : ""),
    [f, h] = v.useState(s[0]?.align ?? "left"),
    [p, m] = v.useState(s[0]?.leader ?? "none"),
    [b, g] = v.useState(Et(t.defaultTab)),
    [x, C] = v.useState(null),
    T = () => { if (!c.trim()) return !0; const E = Ol(c); if ("error" in E) return C(E.error), !1; const H = i.filter(_ => Math.abs(_.pos - E.value) > 1e-6).concat({ pos: E.value, align: f, leader: f === "bar" ? "none" : p }); return o(H.sort((_, oe) => _.pos - oe.pos)), a(l.filter(_ => Math.abs(_ - E.value) > 1e-6)), d(Et(E.value)), !0 },
    M = E => (d(Et(E.pos)), h(E.align), m(E.leader)),
    N = () => { const E = Ol(c); if ("error" in E || !i.some(_ => Math.abs(_.pos - E.value) < 1e-6)) return; const H = i.filter(_ => Math.abs(_.pos - E.value) > 1e-6);
      o(H), a([...l, E.value]), d(H[0] ? Et(H[0].pos) : "") },
    j = () => (a([...l, ...i.map(E => E.pos)]), o([]), d("")),
    I = () => { if (!T()) return; const E = Ol(c),
        H = c.trim() && "value" in E ? i.filter(oe => Math.abs(oe.pos - E.value) > 1e-6).concat({ pos: E.value, align: f, leader: f === "bar" ? "none" : p }).sort((oe, ce) => oe.pos - ce.pos) : i; if (n) return n.onOk(H), t.onClose(); const _ = Nr(b, 0); if ("error" in _) return C(_.error);
      e.chain().focus().command(({ tr: oe }) => { for (const { pos: ce } of r) oe.setNodeMarkup(ce, void 0, { ...oe.doc.nodeAt(ce).attrs, tabStops: H }); return !0 }).run(), Math.abs(_.value - t.defaultTab) > 1e-6 && t.onDefaultTab(_.value), t.onClose(), t.onDone?.() }; return u.jsxs(Rt, { id: "tabs-dialog", title: n?.title ?? "Tabs", onClose: t.onClose, children: [u.jsxs("div", { className: "eff-cols2", children: [u.jsxs("div", { children: [u.jsx(Y, { label: "Tab stop position:", children: u.jsx("input", { "data-testid": "tabs-pos", value: c, onChange: E => d(E.target.value), onKeyDown: E => E.key === "Enter" && (E.preventDefault(), T()) }) }), u.jsx("select", { size: 5, className: "eff-tabs-list", "data-testid": "tabs-list", value: c, onChange: E => { const H = i.find(_ => Et(_.pos) === E.target.value);
            H && M(H) }, children: i.map(E => u.jsx("option", { value: Et(E.pos), children: Et(E.pos) }, E.pos)) })] }), u.jsxs("div", { children: [u.jsx(Y, { label: "Default tab stops:", children: u.jsx("input", { "data-testid": "tabs-default", value: b, disabled: !!n, onChange: E => g(E.target.value) }) }), u.jsx("p", { className: "eff-note", children: "Tab stops to be cleared:" }), u.jsx("p", { className: "eff-note", "data-testid": "tabs-cleared", children: l.map(Et).join(", ") })] })] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Alignment" }), u.jsx("div", { className: "eff-radios", children: mT.map(([E, H]) => u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "tabs-align", "data-testid": `tabs-align-${E}`, checked: f === E, onChange: () => h(E) }), " ", H] }, E)) })] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Leader" }), u.jsx("div", { className: "eff-radios", children: gT.map(([E, H]) => u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "radio", name: "tabs-leader", "data-testid": `tabs-leader-${E}`, disabled: f === "bar", checked: p === E, onChange: () => m(E) }), " ", H] }, E)) })] }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "tabs-set", onClick: () => T(), children: "Set" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "tabs-clear", onClick: N, children: "Clear" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "tabs-clearall", onClick: j, children: "Clear All" })] }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "tabs-ok", onClick: I, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "tabs-cancel", onClick: t.onClose, children: "Cancel" })] }), x && u.jsx(fr, { message: x, onClose: () => C(null) })] }) }
const lg = [
    ["Paragraph Mark", "^p", "para"],
    ["Tab Character", "^t", "tab"],
    ["Any Character", "^?", "any"],
    ["Any Digit", "^#", "digit"],
    ["Any Letter", "^$", "letter"]
  ],
  bT = lg.slice(0, 2),
  mf = (t, e) => t.from === e.from && t.to === e.to;

function yT(t) { const e = t.editor,
    n = { font: t.page.defaultFont ?? Da, size: t.page.defaultFontSize ?? wo },
    [r] = v.useState(() => { const { selection: S, doc: w } = e.state; return S.ranges.length > 1 || S.empty ? { find: "", scope: mi(e.state) } : S.$from.sameParent(S.$to) && S.to - S.from <= 255 ? { find: w.textBetween(S.from, S.to), scope: null } : { find: "", scope: mi(e.state) } }),
    [s, i] = v.useState(t.start),
    [o, l] = v.useState(r.find),
    [a, c] = v.useState(""),
    [d, f] = v.useState(!1),
    [h, p] = v.useState("down"),
    [m, b] = v.useState({ matchCase: !1, wholeWords: !1, prefix: !1, suffix: !1, ignorePunct: !1, ignoreSpace: !1 }),
    [g, x] = v.useState({ find: {}, replace: {} }),
    [C, T] = v.useState("find"),
    [M, N] = v.useState(null),
    [j, I] = v.useState(null),
    [E, H] = v.useState(null),
    [_, oe] = v.useState(!1),
    ce = v.useRef(null),
    xe = v.useRef(null),
    ie = v.useRef(null),
    Se = s === "replace",
    q = Se ? C : "find",
    me = !!o || Rr(g.find),
    he = S => sT(e.state.doc, o, m, g.find, n, S ?? void 0),
    Je = S => { e.view.dispatch(jl(e.state, [S]).scrollIntoView()), rf(e) },
    we = () => oe(!0),
    ot = () => { if (!me) return;
      H(null), we(); const S = JSON.stringify([o, m, g.find, h]); if (ie.current?.key !== S) { const B = e.state.selection,
          ve = ie.current ? null : r.scope;
        ie.current = { key: S, scope: ve, origin: ve ? ve[0].from : h === "up" ? B.to : B.from, wrapped: !1 } } const w = ie.current,
        L = he(w.scope); if (!(w.scope ? he(null) : L).length) return I({ message: "No results found." }); const ke = e.state.selection,
        te = { from: ke.from, to: ke.to },
        ft = L.some(B => mf(B, te)); if (h === "up") { const B = ft ? te.from : w.scope && !w.wrapped && te.to > w.scope[w.scope.length - 1].to ? w.scope[w.scope.length - 1].to : te.to,
          ve = [...L].reverse().find(He => He.to <= B && (!w.wrapped || He.from >= w.origin)); return ve ? Je(ve) : de(L) } const xt = ft ? te.to : w.scope && te.from < w.scope[0].from ? w.scope[0].from : te.from,
        R = L.find(B => B.from >= xt && (!w.wrapped || B.to <= w.origin)); if (R) return Je(R);
      de(L) },
    de = S => { const w = ie.current; if (w.scope) return I({ message: `Word finished searching your selection.
Continue searching?`, yesNo: !0, then: Q => { Q && (w.scope = null, ot()) } }); const L = h === "up" ? w.origin >= e.state.doc.content.size - 1 : w.origin <= 1; if (!w.wrapped && !L) { w.wrapped = !0; const Q = h === "up" ? [...S].reverse().find(ke => ke.from >= w.origin) : S.find(ke => ke.to <= w.origin); if (Q) return Je(Q) } I({ message: "We're finished searching the document." }) },
    Ce = () => ({ find: o, rep: a, options: m, findFormat: g.find, repFormat: g.replace, defaults: n, highlightColor: t.highlightColor ?? "#ffff00" }),
    Ee = () => { const S = eg(a); return "error" in S ? (I({ message: S.error }), !0) : !1 },
    Ie = S => { if (!S.length) return 0; const w = e.state.tr; return ff(w, S, Ce()), e.view.dispatch(w), S.length },
    We = () => { if (!me || Ee()) return;
      we(); const S = e.state.selection,
        w = he(null).find(L => mf(L, { from: S.from, to: S.to })); if (w) { const L = e.state.tr,
          [Q] = ff(L, [w], Ce());
        Q && L.setSelection(jl(e.state.apply(L), [{ from: Q.to, to: Q.to }]).selection), e.view.dispatch(L) } ot() },
    Qe = () => { if (!me || Ee()) return;
      we(), H(null); const S = r.scope && !ie.current ? r.scope : null; if (S) { const w = he(S),
          L = Ie(w); return I({ message: `We made ${L} replacements in your selection.

Do you want to search the rest of the document?`, yesNo: !0, then: Q => { if (!Q) return; const ke = Ie(he(null));
            I({ message: `All done. We made ${L+ke} replacements.` }) } }) } I({ message: `All done. We made ${Ie(he(null))} replacements.` }) },
    yt = S => { if (!me) return;
      we(); const w = he(S === "selection" ? mi(e.state) ?? [] : null);
      H(w.length ? `Word found ${w.length} items matching this criteria.` : "Word found no items matching this criteria"), w.length && (e.view.dispatch(jl(e.state, w)), rf(e), ie.current = null) },
    Ge = S => { const w = (q === "find" ? ce : xe).current,
        L = q === "find" ? o : a,
        Q = w?.selectionStart ?? L.length,
        ke = w?.selectionEnd ?? L.length,
        te = L.slice(0, Q) + S + L.slice(ke);
      (q === "find" ? l : c)(te), requestAnimationFrame(() => { w?.focus(), w?.setSelectionRange(Q + S.length, Q + S.length) }) },
    Fe = S => x(w => ({ ...w, [q]: S })),
    ue = () => { const S = g[q].highlight;
      Fe({ ...g[q], highlight: S === void 0 ? !0 : S ? !1 : void 0 }) },
    et = v.useMemo(() => { const S = []; return h === "down" && S.push("Search Down"), h === "up" && S.push("Search Up"), m.matchCase && S.push("Match Case"), m.wholeWords && S.push("Whole Words"), m.prefix && S.push("Match Prefix"), m.suffix && S.push("Match Suffix"), m.ignorePunct && S.push("Ignore Punctuation Characters"), m.ignoreSpace && S.push("Ignore White-Space Characters"), S.join(", ") }, [h, m]),
    Pe = S => sn(S) ?? S,
    Ye = S => Rr(g[S]) ? aT(g[S], Pe) : "",
    D = (S, w, L) => u.jsxs("label", { className: "eff-check", children: [u.jsx("input", { type: "checkbox", "data-testid": L, checked: m[S], onChange: Q => b({ ...m, [S]: Q.target.checked }) }), " ", w] }),
    Ve = q === "find" ? "Find" : "Replace"; return u.jsxs(Rt, { id: "replace-dialog", title: "Find and Replace", onClose: t.onClose, wide: "x", children: [u.jsxs("div", { className: "eff-dtabs", children: [u.jsx("button", { type: "button", className: s === "find" ? "is-active" : "", "data-testid": "fr-tab-find", onClick: () => (i("find"), T("find")), children: "Find" }), u.jsx("button", { type: "button", className: s === "replace" ? "is-active" : "", "data-testid": "fr-tab-replace", onClick: () => i("replace"), children: "Replace" })] }), u.jsxs("div", { className: "eff-fr-grid", children: [u.jsx("label", { htmlFor: "fr-find", children: "Find what:" }), u.jsx("input", { id: "fr-find", ref: ce, autoFocus: !0, "data-testid": "replace-find", value: o, onFocus: () => T("find"), onChange: S => l(S.target.value), onKeyDown: S => S.key === "Enter" && (S.preventDefault(), ot()) }), et && u.jsxs(u.Fragment, { children: [u.jsx("span", { children: "Options:" }), u.jsx("span", { "data-testid": "fr-options", children: et })] }), Ye("find") && u.jsxs(u.Fragment, { children: [u.jsx("span", { children: "Format:" }), u.jsx("span", { "data-testid": "fr-find-format", children: Ye("find") })] }), Se && u.jsxs(u.Fragment, { children: [u.jsx("label", { htmlFor: "fr-rep", children: "Replace with:" }), u.jsx("input", { id: "fr-rep", ref: xe, "data-testid": "replace-with", value: a, onFocus: () => T("replace"), onChange: S => c(S.target.value) }), Ye("replace") && u.jsxs(u.Fragment, { children: [u.jsx("span", { children: "Format:" }), u.jsx("span", { "data-testid": "fr-rep-format", children: Ye("replace") })] })] })] }), E && u.jsx("p", { className: "eff-note", "data-testid": "fr-found", children: E }), u.jsxs("div", { className: "eff-actions eff-fr-actions", children: [u.jsx("button", { type: "button", className: "eff-secondary eff-left", "data-testid": "fr-more", onClick: () => f(!d), children: d ? "<< Less" : "More >>" }), !Se && u.jsx(ge, { id: "fr-find-in", title: "Find In", label: "Find In", icon: null, children: S => u.jsxs(u.Fragment, { children: [u.jsx("button", { type: "button", className: "eff-item", "data-testid": "fr-find-in-selection", disabled: !me || !mi(e.state), onClick: () => (yt("selection"), S()), children: "Current Selection" }), u.jsx("button", { type: "button", className: "eff-item", "data-testid": "fr-find-in-main", disabled: !me, onClick: () => (yt("main"), S()), children: "Main Document" })] }) }), Se && u.jsxs(u.Fragment, { children: [u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "replace-one", disabled: !me, onClick: We, children: "Replace" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "replace-all", disabled: !me, onClick: Qe, children: "Replace All" })] }), u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "find-next", disabled: !me, onClick: ot, children: "Find Next" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "replace-close", onClick: t.onClose, children: _ ? "Close" : "Cancel" })] }), d && u.jsxs(u.Fragment, { children: [u.jsxs("fieldset", { className: "eff-fieldset", "data-testid": "fr-options-box", children: [u.jsx("legend", { children: "Search Options" }), u.jsxs("label", { className: "eff-fr-search", children: ["Search:", " ", u.jsxs("select", { "data-testid": "fr-search", value: h, onChange: S => p(S.target.value), children: [u.jsx("option", { value: "all", children: "All" }), u.jsx("option", { value: "down", children: "Down" }), u.jsx("option", { value: "up", children: "Up" })] })] }), u.jsxs("div", { className: "eff-cols2", children: [u.jsxs("div", { children: [D("matchCase", "Match case", "replace-case"), D("wholeWords", "Find whole words only", "replace-whole"), u.jsxs("label", { className: "eff-check", title: "Not used in the exam", children: [u.jsx("input", { type: "checkbox", disabled: !0 }), " Use wildcards"] }), u.jsxs("label", { className: "eff-check", title: "Not used in the exam", children: [u.jsx("input", { type: "checkbox", disabled: !0 }), " Sounds like (English)"] }), u.jsxs("label", { className: "eff-check", title: "Not used in the exam", children: [u.jsx("input", { type: "checkbox", disabled: !0 }), " Find all word forms (English)"] })] }), u.jsxs("div", { children: [D("prefix", "Match prefix", "fr-prefix"), D("suffix", "Match suffix", "fr-suffix"), D("ignorePunct", "Ignore punctuation characters", "fr-ignore-punct"), D("ignoreSpace", "Ignore white-space characters", "fr-ignore-space")] })] })] }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { "data-testid": "fr-format-for", children: Ve }), u.jsxs("div", { className: "eff-actions eff-fr-format", children: [u.jsx(ge, { id: "fr-format", title: "Format", label: "Format", icon: null, children: S => u.jsxs(u.Fragment, { children: [u.jsx("button", { type: "button", className: "eff-item", "data-testid": "fr-format-font", onClick: () => (N("font"), S()), children: "Font..." }), u.jsx("button", { type: "button", className: "eff-item", "data-testid": "fr-format-paragraph", onClick: () => (N("paragraph"), S()), children: "Paragraph..." }), u.jsx("button", { type: "button", className: "eff-item", "data-testid": "fr-format-tabs", onClick: () => (N("tabs"), S()), children: "Tabs..." }), u.jsx("button", { type: "button", className: "eff-item", "data-testid": "fr-format-highlight", onClick: () => (ue(), S()), children: "Highlight" })] }) }), u.jsx(ge, { id: "fr-special", title: "Special", label: "Special", icon: null, children: S => u.jsx(u.Fragment, { children: (q === "find" ? lg : bT).map(([w, L, Q]) => u.jsx("button", { type: "button", className: "eff-item", "data-testid": `fr-special-${Q}`, onClick: () => (Ge(L), S()), children: w }, L)) }) }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "fr-no-format", disabled: !Rr(g[q]), onClick: () => Fe({}), children: "No Formatting" })] })] })] }), M === "font" && u.jsx(Qm, { editor: e, lang: "en", page: t.page, onSetDefault: t.onSetDefault, onClose: () => N(null), find: { title: `${Ve} Font`, value: g[q].font ?? {}, onOk: S => Fe({ ...g[q], font: S }) } }), M === "paragraph" && u.jsx(ig, { editor: e, defaultTab: t.defaultTab, onDefaultTab: t.onDefaultTab, onClose: () => N(null), find: { title: `${Ve} Paragraph`, value: g[q].para ?? {}, onOk: S => Fe({ ...g[q], para: S }) } }), M === "tabs" && u.jsx(og, { editor: e, defaultTab: t.defaultTab, onDefaultTab: t.onDefaultTab, onClose: () => N(null), find: { title: `${Ve} Tabs`, value: g[q].tabs ?? [], onOk: S => Fe({ ...g[q], tabs: S.length ? S : void 0 }) } }), j && u.jsx(fr, { message: j.message, yesNo: j.yesNo, onClose: S => { const w = j.then;
        I(null), w?.(S) } })] }) }
const xT = ["Clear", "Solid (100%)", "5%", "10%", "12.5%", "15%", "20%", "25%", "30%", "35%", "37.5%", "40%", "45%", "50%", "55%", "60%", "62.5%", "65%", "70%", "75%", "80%", "85%", "87.5%", "90%", "95%", "Dk Horizontal", "Dk Vertical", "Dk Dwn Diagonal", "Dk Up Diagonal", "Dk Grid", "Dk Trellis", "Lt Horizontal", "Lt Vertical", "Lt Dwn Diagonal", "Lt Up Diagonal", "Lt Grid", "Lt Trellis"];

function gf(t, e, n) { const r = e === "Solid (100%)" ? 100 : /^[\d.]+%$/.test(e) ? parseFloat(e) : 0; if (!r) return t; const s = l => [1, 3, 5].map(a => parseInt(l.slice(a, a + 2), 16)),
    i = s(t ?? "#ffffff"),
    o = s(n ?? "#000000"); return "#" + i.map((l, a) => Math.round(l + (o[a] - l) * (r / 100)).toString(16).padStart(2, "0")).join("") }
const bf = { top: "Top Border", bottom: "Bottom Border", left: "Left Border", right: "Right Border", between: "Inside Horizontal Border" },
  ss = ["top", "bottom", "left", "right"];

function yf(t) { const e = [
    ["none", "None"],
    ["box", "Box"],
    ["shadow", "Shadow"],
    ["3d", "3-D"],
    ["custom", "Custom"]
  ]; return u.jsx("div", { className: "eff-bs-settings", role: "radiogroup", "aria-label": "Setting", children: e.filter(([n]) => !t.only || t.only.includes(n)).map(([n, r]) => u.jsxs("button", { type: "button", role: "radio", "aria-checked": t.value === n, className: "eff-bs-setting" + (t.value === n ? " is-on" : ""), "data-testid": `${t.idPrefix}-setting-${n}`, onClick: () => t.onPick(n), children: [u.jsx("span", { className: `eff-bs-pic eff-bs-pic-${n}`, "aria-hidden": !0 }), r] }, n)) }) }

function xf(t) { return u.jsxs("div", { className: "eff-bs-line", children: [u.jsx(Y, { label: "Style:", children: u.jsx("select", { size: 6, "data-testid": `${t.idPrefix}-style`, value: t.line.style, onChange: e => t.onChange({ ...t.line, style: e.target.value }), children: fM.map(e => u.jsx("option", { value: e.id, children: e.name }, e.id)) }) }), u.jsx(Y, { label: "Color:", children: u.jsx(ge, { id: `${t.idPrefix}-color`, title: `Color: ${t.line.color?sn(t.line.color)??t.line.color:"Automatic"}`, label: t.line.color ? sn(t.line.color) ?? t.line.color : "Automatic", icon: u.jsx("span", { className: "eff-wpal-chip", style: { background: t.line.color ?? "#000" }, "aria-hidden": !0 }), children: e => u.jsx(or, { idPrefix: `${t.idPrefix}-color`, onPick: n => (t.onChange({ ...t.line, color: n }), e()) }) }) }), u.jsx(Y, { label: "Width:", children: u.jsx("select", { "data-testid": `${t.idPrefix}-width`, value: t.line.widthPt, onChange: e => t.onChange({ ...t.line, widthPt: Number(e.target.value) }), children: hM.map(e => u.jsx("option", { value: e, children: pM(e) }, e)) }) })] }) }
const Gr = t => t ? `${Math.max(1,t.widthPt*(4/3))}px ${t.style==="double"||/Gap$|triple|Wave/.test(t.style)?"double":t.style==="dotted"?"dotted":/dash/i.test(t.style)?"dashed":"solid"} ${t.color??"#000"}` : "none";

function Yr(t) { return u.jsx("button", { type: "button", "aria-pressed": t.on, className: "eff-bs-sidebtn" + (t.on ? " is-on" : ""), title: bf[t.side], "aria-label": bf[t.side], "data-testid": `${t.idPrefix}-side-${t.side}`, onClick: t.toggle, children: u.jsx("span", { className: `eff-bs-sideic eff-bs-sideic-${t.side}`, "aria-hidden": !0 }) }) }

function kf(t) { const e = t.sides,
    n = { borderTop: Gr(e.top), borderBottom: Gr(e.bottom), borderLeft: Gr(e.left), borderRight: Gr(e.right), boxShadow: t.shadow ? "3px 3px 0 #555" : void 0 },
    r = (s, i) => u.jsx("div", { className: "eff-bs-textlines", children: Array.from({ length: s }, (o, l) => u.jsx("span", { className: l === s - 1 ? "is-last" : l === 0 ? "is-first" : "" }, l)) }, i); return u.jsxs("fieldset", { className: "eff-fieldset eff-bs-previewbox", children: [u.jsx("legend", { children: "Preview" }), u.jsx("p", { className: "eff-bs-hint", children: "Click on diagram below or use buttons to apply borders" }), u.jsxs("div", { className: "eff-bs-stage", children: [u.jsxs("div", { className: "eff-bs-leftbtns", children: [u.jsx(Yr, { side: "top", on: !!e.top, idPrefix: t.idPrefix, toggle: () => t.toggle("top") }), t.between && u.jsx(Yr, { side: "between", on: !!e.between, idPrefix: t.idPrefix, toggle: () => t.toggle("between") }), u.jsx(Yr, { side: "bottom", on: !!e.bottom, idPrefix: t.idPrefix, toggle: () => t.toggle("bottom") })] }), u.jsx("div", { className: "eff-bs-diagram", children: u.jsxs("div", { className: "eff-bs-page", children: [u.jsx("i", { className: "eff-bs-corner is-tl" }), u.jsx("i", { className: "eff-bs-corner is-tr" }), u.jsx("i", { className: "eff-bs-corner is-bl" }), u.jsx("i", { className: "eff-bs-corner is-br" }), u.jsxs("div", { className: "eff-bs-textbox", style: n, children: [u.jsx("button", { type: "button", className: "eff-bs-hit eff-bs-hit-top", "aria-label": "Top edge", onClick: () => t.toggle("top") }), u.jsx("button", { type: "button", className: "eff-bs-hit eff-bs-hit-bottom", "aria-label": "Bottom edge", onClick: () => t.toggle("bottom") }), u.jsx("button", { type: "button", className: "eff-bs-hit eff-bs-hit-left", "aria-label": "Left edge", onClick: () => t.toggle("left") }), u.jsx("button", { type: "button", className: "eff-bs-hit eff-bs-hit-right", "aria-label": "Right edge", onClick: () => t.toggle("right") }), r(t.between ? 4 : 8, "a"), t.between && u.jsxs("div", { className: "eff-bs-between", style: { borderTop: e.between ? Gr(e.between) : void 0 }, children: [u.jsx("button", { type: "button", className: "eff-bs-hit eff-bs-hit-between", "aria-label": "Inside edge", onClick: () => t.toggle("between") }), r(4, "b")] })] })] }) }), u.jsx("span", {}), u.jsxs("div", { className: "eff-bs-bottombtns", children: [u.jsx(Yr, { side: "left", on: !!e.left, idPrefix: t.idPrefix, toggle: () => t.toggle("left") }), u.jsx(Yr, { side: "right", on: !!e.right, idPrefix: t.idPrefix, toggle: () => t.toggle("right") })] })] })] }) }

function Sf(t, e) { const n = ss.filter(r => t[r]).length; return !n && !t.between ? "none" : n === 4 && !t.between ? e ? "shadow" : "box" : "custom" }

function kT(t) { const e = t.editor,
    { $from: n, $to: r, from: s, to: i, empty: o } = e.state.selection,
    l = n.parent === r.parent,
    a = !o && l && (s > n.start() || i < r.end()),
    c = !l,
    d = n.parent.attrs.borders ?? null,
    [f, h] = v.useState(t.startTab),
    [p, m] = v.useState({ borders: !1, page: !1, shading: !1 }),
    b = w => !p[w] && m({ ...p, [w]: !0 }),
    [g, x] = v.useState(t.line),
    [C, T] = v.useState(a ? "text" : "paragraph"),
    [M, N] = v.useState(() => { const w = {}; if (d)
        for (const L of [...ss, "between"]) d[L] && (w[L] = { style: d[L].style, widthPt: d[L].widthPt, color: d[L].color }); return w }),
    [j, I] = v.useState(!!d?.shadow),
    [E, H] = v.useState(Sf(M, j)),
    [_, oe] = v.useState({ top: d?.top?.space ?? Fn.top, bottom: d?.bottom?.space ?? Fn.bottom, left: d?.left?.space ?? Fn.left, right: d?.right?.space ?? Fn.right }),
    [ce, xe] = v.useState(!1),
    ie = w => { if (b("borders"), H(w), w === "none") return N({}), I(!1);
      w !== "custom" && (N(Object.fromEntries([...ss, ...c ? ["between"] : []].map(L => [L, g]))), I(w === "shadow")) },
    Se = w => { b("borders"); const L = { ...M };
      L[w] ? delete L[w] : L[w] = g, N(L), H("custom") },
    q = w => { b("borders"), x(w), (E === "box" || E === "shadow" || E === "3d") && N(Object.fromEntries(Object.keys(M).map(L => [L, w]))) },
    me = t.page,
    [he, Je] = v.useState(me?.sides.top ?? me?.sides.left ?? t.line),
    [we, ot] = v.useState(me?.sides ?? {}),
    [de, Ce] = v.useState(!!me?.shadow),
    [Ee, Ie] = v.useState(me ? me.threeD ? "3d" : Sf(me.sides, me.shadow) : "none"),
    We = w => { if (b("page"), Ie(w), w === "none") return ot({}), Ce(!1);
      w !== "custom" && (ot(Object.fromEntries(ss.map(L => [L, he]))), Ce(w === "shadow")) },
    Qe = w => { if (w === "between") return;
      b("page"); const L = { ...we };
      L[w] ? delete L[w] : L[w] = he, ot(L), Ie("custom") },
    yt = w => { b("page"), Je(w), (Ee === "box" || Ee === "shadow" || Ee === "3d") && ot(Object.fromEntries(Object.keys(we).map(L => [L, w]))) },
    [Ge, Fe] = v.useState(n.parent.attrs.shading ?? null),
    [ue, et] = v.useState("Clear"),
    [Pe, Ye] = v.useState(null),
    [D, Ve] = v.useState(a ? "text" : "paragraph"),
    S = () => { let w = e.chain().focus(); const { borders: L, shading: Q, page: ke } = p, te = {}; for (const [B, ve] of Object.entries(M)) ve && (te[B] = { ...ve, space: B === "between" ? Fn.between : _[B] ?? Fn[B] });
      j && (te.shadow = !0); const ft = Object.keys(te).some(B => B !== "shadow"); if (L)
        if (C === "text") { const B = M.top ?? M.left ?? M.bottom ?? M.right;
          w = w.setMark("textStyle", { charBorder: B ? { style: B.style, widthPt: B.widthPt, color: B.color } : null }) } else w = w.command(({ tr: B, state: ve }) => (ve.doc.nodesBetween(s, Math.max(i, s + 1), (He, U) => He.isTextblock ? (B.setNodeMarkup(U, void 0, { ...He.attrs, borders: ft ? te : null }), !1) : !0), !0)); const xt = gf(Ge, ue, Pe);
      Q && (D === "text" ? w = w.setMark("textStyle", { charShading: xt }) : w = w.command(({ tr: B, state: ve }) => (ve.doc.nodesBetween(s, Math.max(i, s + 1), (He, U) => He.isTextblock ? (B.setNodeMarkup(U, void 0, { ...B.doc.nodeAt(U).attrs, shading: xt }), !1) : !0), !0))), w.run(); const R = ss.some(B => we[B]);
      ke && t.onPage(R ? { sides: we, shadow: de, threeD: Ee === "3d" } : null), L && t.onLine(g), t.onClose() }; return u.jsxs(Rt, { id: "borders-dialog", title: "Borders and Shading", onClose: t.onClose, wide: "x", children: [u.jsx("div", { className: "eff-dtabs", children: [
        ["borders", "Borders"],
        ["page", "Page Border"],
        ["shading", "Shading"]
      ].map(([w, L]) => u.jsx("button", { type: "button", className: f === w ? "is-active" : "", "data-testid": `bs-tab-${w}`, onClick: () => h(w), children: L }, w)) }), f === "borders" && u.jsxs("div", { className: "eff-bs-body", children: [u.jsx(yf, { value: E, onPick: ie, idPrefix: "bs" }), u.jsx(xf, { line: g, onChange: q, idPrefix: "bs" }), u.jsxs("div", { children: [u.jsx(kf, { sides: M, toggle: Se, between: c, idPrefix: "bs", shadow: j }), u.jsx(Y, { label: "Apply to:", children: u.jsxs("select", { "data-testid": "bs-apply", value: C, onChange: w => (T(w.target.value), b("borders")), children: [u.jsx("option", { value: "text", children: "Text" }), u.jsx("option", { value: "paragraph", children: "Paragraph" })] }) }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "bs-options", disabled: C === "text", onClick: () => xe(!0), children: "Options..." })] })] }), f === "page" && u.jsxs("div", { className: "eff-bs-body", children: [u.jsx(yf, { value: Ee, onPick: We, idPrefix: "pb" }), u.jsxs("div", { children: [u.jsx(xf, { line: he, onChange: yt, idPrefix: "pb" }), u.jsx(Y, { label: "Art:", children: u.jsx("select", { "data-testid": "pb-art", defaultValue: "", disabled: !0, children: u.jsx("option", { value: "", children: "(none)" }) }) })] }), u.jsxs("div", { children: [u.jsx(kf, { sides: we, toggle: Qe, between: !1, idPrefix: "pb", shadow: de }), u.jsx(Y, { label: "Apply to:", children: u.jsx("select", { "data-testid": "pb-apply", defaultValue: "whole", children: u.jsx("option", { value: "whole", children: "Whole document" }) }) })] })] }), f === "shading" && u.jsxs("div", { className: "eff-bs-body is-shading", children: [u.jsxs("div", { children: [u.jsx(Y, { label: "Fill", children: u.jsx(ge, { id: "sh-fill", title: `Fill: ${Ge?sn(Ge)??Ge:"No Color"}`, label: Ge ? sn(Ge) ?? Ge : "No Color", icon: u.jsx("span", { className: "eff-wpal-chip", style: { background: Ge ?? "transparent", border: "1px solid #999" }, "aria-hidden": !0 }), children: w => u.jsx(or, { idPrefix: "sh-fill", autoLabel: "No Color", onPick: L => (Fe(L), b("shading"), w()) }) }) }), u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "Patterns" }), u.jsx(Y, { label: "Style:", children: u.jsx("select", { "data-testid": "sh-pattern", value: ue, onChange: w => (et(w.target.value), b("shading")), children: xT.map(w => u.jsx("option", { children: w }, w)) }) }), u.jsx(Y, { label: "Color:", children: u.jsx(ge, { id: "sh-pcolor", title: `Color: ${Pe?sn(Pe)??Pe:"Automatic"}`, label: Pe ? sn(Pe) ?? Pe : "Automatic", disabled: ue === "Clear", icon: u.jsx("span", { className: "eff-wpal-chip", style: { background: Pe ?? "#000" }, "aria-hidden": !0 }), children: w => u.jsx(or, { idPrefix: "sh-pcolor", onPick: L => (Ye(L), b("shading"), w()) }) }) })] })] }), u.jsxs("div", { children: [u.jsxs("fieldset", { className: "eff-fieldset eff-bs-previewbox", children: [u.jsx("legend", { children: "Preview" }), u.jsx("div", { className: "eff-bs-diagram", children: u.jsxs("div", { className: "eff-bs-page", children: [u.jsx("i", { className: "eff-bs-corner is-tl" }), u.jsx("i", { className: "eff-bs-corner is-tr" }), u.jsx("i", { className: "eff-bs-corner is-bl" }), u.jsx("i", { className: "eff-bs-corner is-br" }), u.jsx("div", { className: "eff-bs-textbox", style: { background: gf(Ge, ue, Pe) ?? "transparent" }, children: u.jsx("div", { className: "eff-bs-textlines", children: Array.from({ length: 8 }, (w, L) => u.jsx("span", { className: L === 7 ? "is-last" : L === 0 ? "is-first" : "" }, L)) }) })] }) })] }), u.jsx(Y, { label: "Apply to:", children: u.jsxs("select", { "data-testid": "sh-apply", value: D, onChange: w => (Ve(w.target.value), b("shading")), children: [u.jsx("option", { value: "text", children: "Text" }), u.jsx("option", { value: "paragraph", children: "Paragraph" })] }) })] })] }), u.jsxs("div", { className: "eff-actions", children: [u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "bs-ok", onClick: S, children: "OK" }), u.jsx("button", { type: "button", className: "eff-secondary", "data-testid": "dialog-cancel", onClick: t.onClose, children: "Cancel" })] }), ce && u.jsxs(Rt, { id: "bs-options-dialog", title: "Border and Shading Options", onClose: () => xe(!1), children: [u.jsxs("fieldset", { className: "eff-fieldset", children: [u.jsx("legend", { children: "From text" }), u.jsx("div", { className: "eff-cols2", children: ["top", "bottom", "left", "right"].map(w => u.jsx(Y, { label: `${w[0].toUpperCase()}${w.slice(1)}:`, children: u.jsx("input", { "data-testid": `bs-space-${w}`, value: `${_[w]} pt`, onChange: L => oe({ ..._, [w]: Math.max(0, Math.min(31, parseFloat(L.target.value) || 0)) }) }) }, w)) })] }), u.jsx("div", { className: "eff-actions", children: u.jsx("button", { type: "button", className: "eff-primary", "data-testid": "bs-options-ok", onClick: () => xe(!1), children: "OK" }) })] })] }) }

function Cf({ item: t, size: e = 16 }) { const n = s => ({ bottom: ["b"], top: ["t"], left: ["l"], right: ["r"], none: [], all: ["t", "b", "l", "r", "h", "v"], outside: ["t", "b", "l", "r"], inside: ["h", "v"], insideH: ["h"], insideV: ["v"], diagDown: ["dd"], diagUp: ["du"] } [t] ?? []).includes(s),
    r = (s, i) => u.jsx("path", { d: i, stroke: "currentColor", strokeWidth: n(s) ? 1.6 : .8, strokeDasharray: n(s) ? void 0 : "1 1.5", fill: "none" }, s); return u.jsxs("svg", { width: e, height: e, viewBox: "0 0 16 16", "aria-hidden": !0, className: "eff-ic", children: [r("t", "M2 2.5H14"), r("b", "M2 13.5H14"), r("l", "M2.5 2V14"), r("r", "M13.5 2V14"), r("h", "M2 8H14"), r("v", "M8 2V14"), n("dd") && u.jsx("path", { d: "M2 2L14 14", stroke: "currentColor", strokeWidth: 1.4 }), n("du") && u.jsx("path", { d: "M2 14L14 2", stroke: "currentColor", strokeWidth: 1.4 })] }) }
const wf = 96,
  Xr = new ye("tabStops");

function ST(t, e, n) { const r = e.filter(l => l.align !== "bar").sort((l, a) => l.pos - a.pos),
    s = r.find(l => l.pos > t + 1e-4); if (s) return s; const i = Math.max(t, r.length ? r[r.length - 1].pos : 0),
    o = n > 0 ? n : .5; return { pos: (Math.floor(i / o + 1e-6) + 1) * o, align: "left", leader: "none" } }

function vf(t, e) { const n = []; return t.descendants((r, s) => { if (!r.isTextblock) return !0;
    r.forEach((i, o) => { if (!(!i.isText || !i.text))
        for (let l = i.text.indexOf("	"); l >= 0; l = i.text.indexOf("	", l + 1)) { const a = s + 1 + o + l,
            c = e.get(a);
          n.push(De.inline(a, a + 1, { class: `eff-tabchar eff-tabchar-${c?.leader??"none"}`, style: c ? `width:${c.w}px` : "" })) } }); for (const i of (r.attrs.tabStops ?? []).filter(o => o.align === "bar")) n.push(De.widget(s + 1, () => { const o = document.createElement("span"); return o.className = "eff-bar-tab", o.style.left = `${i.pos}in`, o.contentEditable = "false", o }, { side: -1, key: `bar-${s}-${i.pos}` })); return !1 }), re.create(t, n) }

function CT(t, e) { const n = new Map; return t.state.doc.descendants((r, s) => { if (!r.isTextblock) return !0; const i = t.nodeDOM(s); if (!i?.getBoundingClientRect) return !1; const o = i.getBoundingClientRect(),
      l = o.width / Math.max(1, i.offsetWidth || o.width),
      a = o.left - (parseFloat(getComputedStyle(i).marginLeft) || 0) * l,
      c = r.attrs.tabStops ?? [],
      d = r.textContent; return r.forEach((f, h) => { if (!(!f.isText || !f.text))
        for (let p = f.text.indexOf("	"); p >= 0; p = f.text.indexOf("	", p + 1)) { const m = s + 1 + h + p,
            b = (t.coordsAtPos(m).left - a) / l / wf,
            g = ST(b, c, e),
            x = d.slice(h + p + 1),
            C = x.indexOf("	") < 0 ? x.length : x.indexOf("	"); let T = 0; if (g.align !== "left" && C > 0) { const M = t.coordsAtPos(m + 1).left,
              N = Math.max(0, (t.coordsAtPos(m + 1 + C).left - M) / l); if (g.align === "right") T = N;
            else if (g.align === "center") T = N / 2;
            else if (g.align === "decimal") { const j = x.slice(0, C).indexOf(".");
              T = j < 0 ? N : Math.max(0, (t.coordsAtPos(m + 1 + j).left - M) / l) } } n.set(m, { w: Math.round(Math.max(1, (g.pos - b) * wf - T) * 10) / 10, leader: g.leader }) } }), !1 }), n }
const wT = (t, e) => t.size === e.size && [...t].every(([n, r]) => { const s = e.get(n); return !!s && s.leader === r.leader && Math.abs(s.w - r.w) < .6 }),
  vT = se.create({ name: "tabStops", addOptions: () => ({ defaultTab: () => .5 }), addGlobalAttributes() { return [{ types: ["paragraph", "heading"], attributes: { tabStops: { default: [], parseHTML: t => { try { return JSON.parse(t.getAttribute("data-tabs") ?? "[]") } catch { return [] } }, renderHTML: t => t.tabStops?.length ? { "data-tabs": JSON.stringify(t.tabStops) } : {} } } }] }, addKeyboardShortcuts() { return { Tab: ({ editor: t }) => t.isActive("listItem") && t.state.selection.$from.parentOffset === 0 ? t.commands.sinkListItem("listItem") : (t.view.dispatch(t.state.tr.insertText("	").scrollIntoView()), !0) } }, addProseMirrorPlugins() { const t = () => this.options.defaultTab(); return [new ae({ key: Xr, state: { init: (e, n) => ({ layout: new Map, deco: vf(n.doc, new Map) }), apply: (e, n, r, s) => { const i = e.getMeta(Xr); if (!i && !e.docChanged) return n; const o = i ?? new Map([...n.layout].map(([l, a]) => [e.mapping.map(l), a])); return { layout: o, deco: vf(s.doc, o) } } }, props: { decorations: e => Xr.getState(e)?.deco }, view: e => { let n = 0; const r = () => { cancelAnimationFrame(n), n = requestAnimationFrame(() => { if (!e.dom.isConnected || !e.state.doc.textContent.includes("	")) return; const s = CT(e, t()),
                i = Xr.getState(e.state)?.layout;
              i && !wT(s, i) && e.dispatch(e.state.tr.setMeta(Xr, s).setMeta("addToHistory", !1)) }) }; return r(), { update: r, destroy: () => cancelAnimationFrame(n) } } })] } }),
  MT = ["textAlign", "pstyle", "lineSpacing", "spaceBefore", "spaceAfter", "indentLeft", "indentRight", "firstLine", "shading"],
  Ra = t => t.type.name === "paragraph" || t.type.name === "heading";

function La(t, e) { const n = t.resolve(e); for (let r = n.depth; r > 0; r--) { const s = n.node(r).type.name; if (s === "bulletList" || s === "orderedList") return s } return null }

function ag(t) { const { from: e, to: n, $from: r, $to: s } = t.state.selection; return r.parent !== s.parent ? !0 : r.parent.content.size > 0 && e <= r.start() && n >= s.end() }

function Mf(t, e) { const { selection: n, doc: r } = t.state; let s = []; if (n.empty) s = n.$from.marks();
  else { let a = !1;
    r.nodesBetween(n.from, n.to, c => a ? !1 : (c.isText && (s = c.marks, a = !0), !a)) } const i = n.empty || ag(t); let o = null; const l = i ? La(r, n.from) : null; if (i) { const a = n.$from.parent;
    Ra(a) && (o = Object.fromEntries(MT.filter(c => c in a.attrs).map(c => [c, a.attrs[c]]))) } return { sticky: e, marks: [...s], para: o, list: l } }

function TT(t, e) { const { state: n } = t, { selection: r } = n, s = r.empty ? Wo(t) : { from: r.from, to: r.to }, i = !!s && s.from < s.to, o = []; if (e.para)
    if (r.empty) { const f = r.$from;
      Ra(f.parent) && o.push({ pos: f.before(), node: f.parent }) } else ag(t) && n.doc.nodesBetween(r.from, r.to, (f, h) => Ra(f) ? (o.push({ pos: h, node: f }), !1) : !0); if (!i && !o.length) return !1; const l = o.length > 0 && o.some(f => La(n.doc, f.pos + 1) !== e.list),
    a = o[0]?.pos ?? 0,
    c = o.length ? o[o.length - 1].pos + 1 : 0; let d = t.chain().command(({ tr: f }) => { if (i && s) { f.removeMark(s.from, s.to); for (const h of e.marks) f.addMark(s.from, s.to, h) } for (const h of o) f.setNodeMarkup(h.pos, void 0, { ...h.node.attrs, ...e.para }); return !0 }); if (l) { d = d.command(({ tr: h }) => (h.setSelection(z.create(h.doc, a + 1, c)), !0)); const f = e.list;
    f ? d = d.command(({ tr: h, commands: p }) => La(h.doc, h.selection.from) === f || (f === "bulletList" ? p.toggleBulletList() : p.toggleOrderedList())) : d = d.command(({ commands: h }) => { for (let p = 0; p < 8 && h.liftListItem("listItem"); p++); return !0 }), d = d.command(({ tr: h }) => { const p = h.mapping; return h.setSelection(z.create(h.doc, p.map(r.anchor), p.map(r.head))), !0 }) } return d.run() }

function AT(t, e) { const { state: n } = t, { from: r, to: s, empty: i } = n.selection; if (i) return !1; const o = n.schema.marks.highlight; let l = !0,
    a = !1; if (n.doc.nodesBetween(r, s, d => { if (!d.isText) return !0;
      a = !0; const f = d.marks.find(h => h.type === o); return (!e.color || !f || String(f.attrs.color).toLowerCase() !== e.color.toLowerCase()) && (l = !1), !1 }), !a) return !1; const c = n.tr.removeMark(r, s, o); return e.color && !l && c.addMark(r, s, o.create({ color: e.color })), c.setSelection(z.create(c.doc, s)), t.view.dispatch(c), !0 }

function Tf(t, e) { const n = t.chain().focus();
  (e ? n.setHighlight({ color: e }) : n.unsetHighlight()).run() }
const Ft = 96,
  Af = [1, 1.15, 1.5, 2, 2.5, 3],
  NT = ["©", "®", "™", "₹", "§", "¶", "°", "±", "×", "÷", "→", "✓", "•", "½", "¼", "€"],
  Nf = ["home", "insert", "design", "layout", "references", "mailings", "review", "view"],
  ET = { home: "Home", insert: "Insert", design: "Design", layout: "Page Layout", references: "References", mailings: "Mailings", review: "Review", view: "View", tableLayout: "Layout", headerFooter: "Header & Footer" },
  jT = { normal: "Normal", narrow: "Narrow", moderate: "Moderate", wide: "Wide" },
  OT = sm.extend({ content: "paragraph" });

function RT(t) { return t.footerDoc ? t.footerDoc : { type: "doc", content: [{ type: "paragraph", attrs: { textAlign: t.footerAlign ?? "left" }, content: t.footerText ? [{ type: "text", text: t.footerText }] : [] }] } }

function LT(t) { const e = t.state.doc.firstChild?.attrs.textAlign ?? "left"; return { footerDoc: t.getJSON(), footerText: t.state.doc.textContent, footerAlign: e } }
const DT = (t, e) => ({ text: t, font: "Calibri", sizePt: null, color: xs, semitransparent: !0, diagonal: e });

function IT(t) { const e = t.pageBorderSpec,
    n = r => { if (!r) return "none"; const s = r.style === "single" ? "solid" : r.style === "dotted" ? "dotted" : /dash/i.test(r.style) ? "dashed" : r.style === "threeDEmboss" ? "ridge" : r.style === "threeDEngrave" ? "groove" : r.style === "outset" || r.style === "inset" ? r.style : "double"; return `${Math.max(s==="double"?3:1,r.widthPt*(4/3))}px ${s} ${r.color??"#000"}` }; return e ? { borderTop: n(e.sides.top), borderBottom: n(e.sides.bottom), borderLeft: n(e.sides.left), borderRight: n(e.sides.right), boxShadow: e.shadow ? "4px 4px 0 #000" : void 0 } : { border: "0.67px solid #000" } }

function oA({ initialDoc: t, initialPage: e, lang: n, examRules: r = !0, readOnly: s = !1, layout: i = "full", spotlight: o = null, onChange: l }) { const [a, c] = v.useState("home"), [d, f] = v.useState(e ?? Oc), [h, p] = v.useState(null), [m, b] = v.useState(null), [g, x] = v.useState(!1), [C, T] = v.useState(!1), [M, N] = v.useState(!1);
  v.useEffect(() => { i === "compact" && N(!0) }, [i]); const [j, I] = v.useState(xM), [E, H] = v.useState("bottom"), [_, oe] = v.useState(Un), [ce, xe] = v.useState(null), [ie, Se] = v.useState(yM), [q, me] = v.useState(null), he = v.useRef(null), Je = y => (he.current = y, me(y), y && Ce(null)), [we, ot] = v.useState(null), de = v.useRef(null), Ce = y => (de.current = y, ot(y)), Ee = i === "compact", Ie = v.useRef(null), [We, Qe] = v.useState(null), [yt, Ge] = v.useState(1), Fe = v.useRef(d);
  Fe.current = d; const ue = v.useRef(l);
  ue.current = l; const et = v.useRef(r);
  et.current = r; const Pe = v.useRef(p),
    Ye = v.useRef(null),
    D = Mu({ immediatelyRender: !1, shouldRerenderOnTransaction: !0, editable: !s, extensions: [Vu.configure({ heading: !1, codeBlock: !1, code: !1, blockquote: !1, link: !1, underline: !1 }), Zu, bu.configure({ types: ["paragraph"], alignments: ["left", "center", "right", "justify"], defaultAlignment: "left" }), ca, da, fa, ua, Qd, eu, Zd.configure({ multicolor: !0 }), ...Qu, zC.configure({ table: { resizable: !1 } }), NM, vT.configure({ defaultTab: () => Fe.current.defaultTabStop ?? .5 }), nf, sf.configure({ onFind: () => Pe.current("find"), onReplace: () => Pe.current("replace") })], content: t, editorProps: { attributes: { class: "eff-doc", spellcheck: "false", "data-testid": "doc", translate: "no" }, handleDOMEvents: { copy: (y, k) => et.current ? (k.preventDefault(), !0) : !1, cut: (y, k) => et.current ? (k.preventDefault(), !0) : !1, paste: (y, k) => et.current ? (k.preventDefault(), !0) : !1, drop: (y, k) => et.current ? (k.preventDefault(), !0) : !1, contextmenu: (y, k) => et.current ? (k.preventDefault(), !0) : !1, mousedown: (y, k) => { if (k.button === 0 && !k.shiftKey && k.detail === 3) { const W = y.posAtCoords({ left: k.clientX, top: k.clientY }),
                $e = W ? y.state.doc.resolve(W.pos) : null; if ($e?.parent.isTextblock) { k.preventDefault(); const Te = { from: $e.start(), to: $e.end() }; return Ye.current = Te, y.dispatch(y.state.tr.setSelection(z.create(y.state.doc, Te.from, Te.to))), y.focus(), !0 } } if (Ye.current = null, k.button !== 0 || k.shiftKey || !(y.state.selection instanceof le) || k.target.closest?.("td, th")) return !1; const P = y.posAtCoords({ left: k.clientX, top: k.clientY }); return P && y.dispatch(y.state.tr.setSelection(z.near(y.state.doc.resolve(P.pos)))), !1 }, mouseup: (y, k) => { const P = Ye.current; return !P || k.detail !== 3 || (Ye.current = null, setTimeout(() => { const { from: W, to: $e } = y.state.selection;
              (W !== P.from || $e !== P.to) && P.to <= y.state.doc.content.size && y.dispatch(y.state.tr.setSelection(z.create(y.state.doc, P.from, P.to))) }, 0)), !1 } }, handleKeyDown: (y, k) => { if (he.current && (k.key === "Escape" && !document.querySelector(".eff-menu-pop") || k.key.length === 1 && !k.ctrlKey && !k.metaKey && !k.altKey) && (he.current = null, me(null), k.key === "Escape") || de.current && (k.key === "Escape" && !document.querySelector(".eff-menu-pop") || k.key.length === 1 && !k.ctrlKey && !k.metaKey && !k.altKey) && (de.current = null, ot(null), k.key === "Escape")) return !0; if (!et.current) return !1; const P = k.ctrlKey || k.metaKey,
            W = k.key.toLowerCase(); return /^f\d{1,2}$/.test(W) || P && ["a", "c", "x", "v"].includes(W) ? (k.preventDefault(), !0) : !1 } }, onUpdate: ({ editor: y }) => ue.current(y.getJSON(), Fe.current) }),
    Ve = v.useRef(() => {}),
    S = Mu({ immediatelyRender: !1, shouldRerenderOnTransaction: !0, editable: !1, extensions: [Vu.configure({ heading: !1, codeBlock: !1, code: !1, blockquote: !1, link: !1, underline: !1, document: !1, bulletList: !1, orderedList: !1, listItem: !1, listKeymap: !1, horizontalRule: !1, trailingNode: !1 }), OT, Zu, bu.configure({ types: ["paragraph"], alignments: ["left", "center", "right", "justify"], defaultAlignment: "left" }), ca, da, fa, ua, Qd, eu, Zd.configure({ multicolor: !0 }), ...Qu, nf, sf], content: RT(e ?? Oc), editorProps: { attributes: { class: "eff-footer-doc", spellcheck: "false", "data-testid": "footer-input", translate: "no" }, handleKeyDown: (y, k) => k.key === "Escape" && !document.querySelector(".eff-menu-pop, .eff-overlay") ? (Ve.current(), !0) : k.key === "Enter" }, onUpdate: ({ editor: y }) => f(k => ({ ...k, ...LT(y) })) });
  v.useEffect(() => { D?.setEditable(!s && m !== "footer") }, [D, s, m]), v.useEffect(() => { if (!S) return; const y = m === "footer" && !s;
    S.setEditable(y), y && S.commands.focus("end") }, [S, m, s]), v.useEffect(() => { D && ue.current(D.getJSON(), d) }, [D, d]); const w = Wn[d.size],
    L = (d.orientation === "portrait" ? w.w : w.h) * Ft,
    Q = (d.orientation === "portrait" ? w.h : w.w) * Ft,
    ke = v.useRef(null);
  v.useLayoutEffect(() => { const y = ke.current; if (!y) return; const k = () => Ge(Math.max(.2, (y.clientWidth - 32) / L));
    k(); const P = new ResizeObserver(k); return P.observe(y), () => P.disconnect() }, [L, D]); const te = We === null ? Math.min(1, yt) : We / 100,
    ft = !!D?.isActive("table");
  v.useEffect(() => {!ft && a === "tableLayout" && c("home"), m !== "footer" && a === "headerFooter" && c("home") }, [ft, a, m]), v.useEffect(() => { if (!o || !D) return;
    (Nf.includes(o.tab) || o.tab === "tableLayout") && (o.tab !== "tableLayout" || D.isActive("table")) && c(o.tab); const k = Ie.current?.querySelector(`.eff-cmdrow [data-testid="${o.id}"]`);
    Ee && !k && N(!0); const P = setTimeout(() => { const W = Ie.current?.querySelector(`[data-testid="${o.id}"]`);
      W && (W.scrollIntoView({ block: "nearest", inline: "center" }), W.classList.remove("eff-spot"), W.offsetWidth, W.classList.add("eff-spot"), setTimeout(() => W.classList.remove("eff-spot"), 2600)) }, 80); return () => clearTimeout(P) }, [o?.n]), v.useEffect(() => { const y = typeof window < "u" ? window.visualViewport : null; if (!y || !D) return; const k = () => D.isFocused && D.commands.scrollIntoView(); return y.addEventListener("resize", k), () => y.removeEventListener("resize", k) }, [D]); const xt = !!q;
  v.useEffect(() => { if (!D || !xt) return; const y = D.view.dom.closest(".eff-page") ?? D.view.dom,
      k = () => setTimeout(() => { const W = he.current;
        W && (TT(D, W), !W.sticky && (he.current = null, me(null))) }, 0),
      P = W => { W.key !== "Escape" || document.querySelector(".eff-menu-pop") || (he.current = null, me(null)) }; return y.addEventListener("mouseup", k), y.addEventListener("touchend", k), window.addEventListener("keydown", P), () => { y.removeEventListener("mouseup", k), y.removeEventListener("touchend", k), window.removeEventListener("keydown", P) } }, [D, xt]); const R = !!we; if (v.useEffect(() => { if (!D || !R) return; const y = D.view.dom.closest(".eff-page") ?? D.view.dom,
        k = () => setTimeout(() => { const W = de.current;
          W && AT(D, W) && Ce(null) }, 0),
        P = W => W.key === "Escape" && !document.querySelector(".eff-menu-pop") && Ce(null); return y.addEventListener("mouseup", k), y.addEventListener("touchend", k), window.addEventListener("keydown", P), () => { y.removeEventListener("mouseup", k), y.removeEventListener("touchend", k), window.removeEventListener("keydown", P) } }, [D, R]), !D) return u.jsx("div", { className: "eff-word eff-loading" }); const B = m === "footer" && S ? S : D,
    ve = () => (b("footer"), c("headerFooter")),
    He = () => { b(null), c(y => y === "headerFooter" ? "home" : y), setTimeout(() => D.commands.focus(), 0) };
  Ve.current = He; const U = y => y(B.chain().focus()).run(),
    Ne = y => nn(B, y),
    pn = y => { const k = B.state.selection,
        { $from: P, $to: W } = k; if (k.empty || k instanceof le || k.from <= P.start() && k.to >= W.end() || P.parent !== W.parent) return U(Te => Te.updateAttributes("paragraph", { shading: y }));
      Ne(Te => Te.setMark("textStyle", { charShading: y })) },
    ne = y => Ne(k => y ? k.setMark("shadow", { preset: y }) : k.unsetMark("shadow")),
    lt = B.isActive("underline") ? B.getAttributes("underline").style ?? "single" : "none",
    Me = y => { const { state: k } = D, P = Ln(k.selection.$from); if (!P) return; let W; if (y === "column") W = le.colSelection(P);
      else if (y === "row") W = le.rowSelection(P);
      else if (y === "cell") W = new le(P);
      else { const $e = Bt(k),
          Te = $e.map.map;
        W = le.create(k.doc, $e.tableStart + Te[0], $e.tableStart + Te[Te.length - 1]) } D.view.dispatch(k.tr.setSelection(W)), D.view.focus() },
    mt = y => { if (I(y), B.state.selection.empty) return Ce({ color: y });
      Tf(B, y), Ce(null) },
    Jt = () => { if (!B.state.selection.empty) return Tf(B, j);
      Ce(de.current ? null : { color: j }) },
    Uo = y => (y && Se(y), Ne(k => y ? k.setColor(y) : k.unsetColor())),
    kc = y => { const k = Aa(y); return k ? (xe(k), !1) : (Ne(P => P.setFontSize(`${Number(y.trim())}pt`)), !0) },
    kt = B.getAttributes("paragraph"),
    Ko = B.getAttributes("textStyle"),
    Sc = kt.textAlign || "left",
    Cc = Number(kt.lineSpacing ?? jn),
    Vs = Ko.fontSize ? parseFloat(Ko.fontSize) : d.defaultFontSize ?? wo,
    cg = (Ko.fontFamily || d.defaultFont || Da).replace(/["']/g, "").split(",")[0],
    dg = kt.pstyle || "normal",
    Tt = d.margins,
    ug = Object.keys(Us).find(y => { const k = Us[y]; return k.top === Tt.top && k.bottom === Tt.bottom && k.left === Tt.left && k.right === Tt.right }),
    _e = y => f(k => ({ ...k, ...y })),
    zt = y => U(k => k.updateAttributes("paragraph", y)),
    fg = (y, k) => _e({ pageNumber: { position: y, align: k } }),
    hg = D.isActive("listItem"),
    wc = y => { if (hg) return U(k => y > 0 ? k.sinkListItem("listItem") : k.liftListItem("listItem"));
      zt({ indentLeft: Math.max(0, +(Number(kt.indentLeft ?? 0) + y).toFixed(2)) }) },
    pg = kt.borders ?? null,
    vc = y => { y !== "none" && H(y); const { from: k, to: P } = D.state.selection, W = [];
      D.state.doc.nodesBetween(k, Math.max(P, k), (Te, Lt) => Te.isTextblock ? (W.push({ pos: Lt, b: Te.attrs.borders ?? null }), !1) : !0); const $e = W.every(Te => Ju(Te.b, y)) ? "clear" : "set";
      D.chain().focus().command(({ tr: Te }) => { for (const Lt of W) Te.setNodeMarkup(Lt.pos, void 0, { ...Te.doc.nodeAt(Lt.pos).attrs, borders: gM(Lt.b, y, _, $e) }); return !0 }).run() },
    mg = y => zt(y === "noSpacing" ? { pstyle: y, spaceAfter: 0, lineSpacing: 1 } : y === "normal" ? { pstyle: y, spaceAfter: _t, lineSpacing: jn } : { pstyle: y }),
    gg = () => (OM(B), B.commands.focus()),
    bg = Xm(D),
    _s = y => r ? `${y} (off in the exam)` : y,
    Mc = () => { const { $from: y, $to: k } = D.state.selection;
      D.view.dispatch(D.state.tr.setSelection(z.create(D.state.doc, y.start(), k.end()))), D.view.focus() },
    yg = y => { const k = D.view.dom; if (k.contains(y.target) || s) return; const P = k.getBoundingClientRect(); if (y.clientX >= P.left || y.clientY < P.top || y.clientY > P.bottom) return;
      y.preventDefault(); const W = D.view.posAtCoords({ left: P.left + 3, top: y.clientY }),
        $e = D.view.posAtCoords({ left: P.right - 3, top: y.clientY }); if (!(!W || !$e)) { if (y.detail >= 2) { const Te = D.state.doc.resolve(W.pos);
          D.view.dispatch(D.state.tr.setSelection(z.create(D.state.doc, Te.start(), Te.end()))) } else D.view.dispatch(D.state.tr.setSelection(z.create(D.state.doc, Math.min(W.pos, $e.pos), Math.max(W.pos, $e.pos))));
        D.view.focus() } },
    qo = d.gutterPosition === "top" ? 0 : d.gutter ?? 0,
    xg = d.gutterPosition === "top" ? d.gutter ?? 0 : 0,
    Tc = y => { const k = y === "header" ? d.headerText : d.footerText,
        P = d.pageNumber && d.pageNumber.position === (y === "header" ? "top" : "bottom") ? d.pageNumber : null,
        W = m === y,
        $e = P && u.jsx("span", { className: "eff-pn", style: { textAlign: P.align, left: (Tt.left + qo) * Ft, right: Tt.right * Ft }, "data-testid": "page-number", "data-align": P.align, children: d.pageNumberStart ?? 1 }),
        Te = { height: (y === "header" ? Tt.top + xg : Tt.bottom) * Ft, paddingLeft: (Tt.left + qo) * Ft, paddingRight: Tt.right * Ft }; return y === "footer" ? u.jsxs("div", { className: "eff-zone eff-zone-footer" + (W ? " is-editing" : ""), style: Te, "data-testid": "footer-zone", onDoubleClick: () => !s && !W && ve(), children: [W && u.jsx("span", { className: "eff-zone-tag", children: "Footer" }), u.jsx("div", { className: "eff-footer-box", "data-testid": "footer-text", "data-align": d.footerAlign ?? "left", children: u.jsx(pa, { editor: S }) }), $e] }) : u.jsxs("div", { className: `eff-zone eff-zone-${y}` + (W ? " is-editing" : ""), style: Te, "data-testid": `${y}-zone`, onDoubleClick: () => !s && b(y), children: [W ? u.jsxs(u.Fragment, { children: [u.jsx("span", { className: "eff-zone-tag", children: y === "header" ? "Header" : "Footer" }), u.jsx("input", { autoFocus: !0, className: "eff-zone-input", "data-testid": `${y}-input`, value: k, onChange: Lt => _e(y === "header" ? { headerText: Lt.target.value } : { footerText: Lt.target.value }), onBlur: () => b(null), onKeyDown: Lt => (Lt.key === "Enter" || Lt.key === "Escape") && b(null) })] }) : u.jsx("span", { className: "eff-zone-text", children: k }), $e] }) },
    Ac = (y, k = "pn") => u.jsxs(u.Fragment, { children: [
        ["top", "bottom"].map(P => u.jsxs("div", { children: [u.jsx("div", { className: "eff-submenu-title", children: P === "top" ? "Top of Page" : "Bottom of Page" }), ["left", "center", "right"].map((W, $e) => u.jsxs(Z, { id: `${k}-${P}-${W}`, active: d.pageNumber?.position === P && d.pageNumber.align === W, onClick: () => (fg(P, W), y()), children: ["Plain Number ", $e + 1, " (", W === "left" ? "Left" : W === "center" ? "Center" : "Right", ")"] }, W))] }, P)), u.jsx("hr", {}), u.jsx(Z, { id: `${k}-format`, onClick: () => (y(), p("pnFormat")), children: "Format Page Numbers..." }), u.jsx(Z, { id: `${k}-remove`, onClick: () => (_e({ pageNumber: null }), y()), children: "Remove Page Numbers" })
      ] }),
    kg = u.jsxs(u.Fragment, { children: [u.jsxs(Be, { label: "Clipboard", children: [u.jsx(X, { id: "paste", title: _s("Paste (Ctrl+V)"), big: !0, label: "Paste", disabled: !0, children: u.jsx(F, { n: "paste", size: 24 }) }), u.jsxs("div", { className: "eff-stack", children: [u.jsx(X, { id: "cut", title: _s("Cut (Ctrl+X)"), label: "Cut", disabled: r, onClick: () => document.execCommand("cut"), children: u.jsx(F, { n: "cut" }) }), u.jsx(X, { id: "copy", title: _s("Copy (Ctrl+C)"), label: "Copy", disabled: r, onClick: () => document.execCommand("copy"), children: u.jsx(F, { n: "copy" }) }), u.jsx(X, { id: "format-painter", title: "Format Painter (click: apply once, double-click: keep applying, Esc: stop)", label: "Format Painter", active: !!q, onClick: y => { if (y.detail === 2) return Je(Mf(D, !0));
              Je(q ? null : Mf(D, !1)) }, children: u.jsx(F, { n: "brush" }) })] })] }), u.jsxs(Be, { label: "Font", onLaunch: () => p("font"), launchId: "font-launch", children: [u.jsxs("div", { className: "eff-row", children: [u.jsx(Go, { id: "font-name", title: "Font", value: cg, options: jf, width: 128, fontPreview: !0, onCommit: y => Ne(k => k.setFontFamily(y)) }), u.jsx(Go, { id: "font-size", title: "Font Size", value: String(Vs), options: Is.map(String), width: 50, onCommit: kc }), u.jsx(X, { id: "grow-font", title: "Increase Font Size (Ctrl+>)", onClick: () => Ne(y => y.setFontSize(`${xo(Vs,1)}pt`)), children: u.jsx(F, { n: "grow" }) }), u.jsx(X, { id: "shrink-font", title: "Decrease Font Size (Ctrl+<)", onClick: () => Ne(y => y.setFontSize(`${xo(Vs,-1)}pt`)), children: u.jsx(F, { n: "shrink" }) }), u.jsx(ge, { id: "change-case", title: "Change Case", icon: u.jsx(F, { n: "changeCase" }), children: y => [
              ["sentence", "Sentence case."],
              ["lower", "lowercase"],
              ["upper", "UPPERCASE"],
              ["title", "Capitalize Each Word"],
              ["toggle", "tOGGLE cASE"]
            ].map(([k, P]) => u.jsx(Z, { id: `case-${k}`, onClick: () => (EM(B, k), y()), children: P }, k)) }), u.jsx(X, { id: "clear-format", title: "Clear All Formatting", onClick: gg, children: u.jsx(F, { n: "eraser" }) })] }), u.jsxs("div", { className: "eff-row", children: [u.jsx(X, { id: "bold", title: "Bold (Ctrl+B)", active: B.isActive("bold"), onClick: () => Ne(y => y.toggleBold()), children: u.jsx(F, { n: "bold" }) }), u.jsx(X, { id: "italic", title: "Italic (Ctrl+I)", active: B.isActive("italic"), onClick: () => Ne(y => y.toggleItalic()), children: u.jsx(F, { n: "italic" }) }), u.jsx(Ks, { id: "underline-menu", applyId: "underline", title: "Underline (Ctrl+U)", active: lt !== "none", icon: u.jsx(F, { n: "underline" }), onApply: () => Ym(B), children: y => u.jsxs(u.Fragment, { children: [ko.map(k => u.jsx(Z, { id: `underline-${k.id}`, active: lt === k.id, onClick: () => (Ne(P => P.setMark("underline", { style: k.id })), y()), children: u.jsx("span", { className: "eff-ul-sample", "data-ul": k.id, children: k.name }) }, k.id)), u.jsx("hr", {}), u.jsx(Z, { id: "underline-more", onClick: () => (y(), p("font")), children: "More Underlines..." }), u.jsx(Z, { id: "underline-color", disabled: !0, onClick: () => {}, children: "Underline Color" })] }) }), u.jsx(X, { id: "strike", title: "Strikethrough", active: B.isActive("strike"), onClick: () => Ne(y => y.unsetMark("doubleStrike").toggleStrike()), children: u.jsx(F, { n: "strike" }) }), u.jsx(X, { id: "subscript", title: "Subscript (Ctrl+=)", active: B.isActive("subscript"), onClick: () => Ne(y => y.unsetSuperscript().toggleSubscript()), children: u.jsx(F, { n: "subscript" }) }), u.jsx(X, { id: "superscript", title: "Superscript (Ctrl+Shift++)", active: B.isActive("superscript"), onClick: () => Ne(y => y.unsetSubscript().toggleSuperscript()), children: u.jsx(F, { n: "superscript" }) }), u.jsx("span", { className: "eff-sep" }), u.jsx(ge, { id: "text-effects", title: "Text Effects and Typography", icon: u.jsx("span", { className: "eff-te-ic", "aria-hidden": !0, children: "A" }), children: y => u.jsxs(u.Fragment, { children: [u.jsx(Yo, { id: "te-outline", label: "Outline", disabled: !0, children: null }), u.jsx(Yo, { id: "te-shadow", label: "Shadow", children: u.jsxs("div", { className: "eff-shadow-gallery", children: [u.jsx("div", { className: "eff-submenu-title", children: "No Shadow" }), u.jsx("button", { type: "button", className: "eff-shadow-tile" + (B.isActive("shadow") ? "" : " is-active"), "data-testid": "shadow-none", title: "None", "aria-label": "None", onClick: () => (ne(null), y()), children: u.jsx("span", { children: "A" }) }), ["Outer", "Inner", "Perspective"].map(k => u.jsxs("div", { children: [u.jsx("div", { className: "eff-submenu-title", children: k }), u.jsx("div", { className: "eff-shadow-row", children: Ea.filter(P => P.group === k).map(P => u.jsx("button", { type: "button", className: "eff-shadow-tile" + (B.isActive("shadow", { preset: P.id }) ? " is-active" : ""), "data-testid": `shadow-${P.id}`, title: P.name, "aria-label": P.name, onClick: () => (ne(P.id), y()), children: u.jsx("span", { style: { textShadow: P.css }, children: "A" }) }, P.id)) })] }, k)), u.jsx("hr", {}), u.jsx(Z, { id: "shadow-options", disabled: !0, onClick: () => {}, children: "Shadow Options..." })] }) }), ["Reflection", "Glow", "Number Styles", "Ligatures", "Stylistic Sets"].map(k => u.jsx(Yo, { id: `te-${k.toLowerCase().replace(/ /g,"-")}`, label: k, disabled: !0, children: null }, k))] }) }), u.jsx(Ks, { id: "highlight", applyId: "highlight-apply", title: "Text Highlight Color", icon: u.jsx("span", { className: "eff-swatch-ic", style: { borderBottomColor: j ?? "transparent" }, children: u.jsx(F, { n: "highlight", size: 14 }) }), active: !!we, onApply: Jt, children: y => u.jsx(Lg, { idPrefix: "highlight", onPick: k => (mt(k), y()), penOn: !!we, onStop: () => (Ce(null), y()) }) }), u.jsx(Ks, { id: "color", applyId: "color-apply", title: "Font Color", icon: u.jsx("span", { className: "eff-swatch-ic", style: { borderBottomColor: ie }, children: u.jsx(F, { n: "fontColor", size: 14 }) }), onApply: () => Uo(ie), children: y => u.jsx(or, { idPrefix: "color", onPick: k => (Uo(k), y()) }) })] })] }), u.jsxs(Be, { label: "Paragraph", onLaunch: () => p("paragraph"), launchId: "para-launch", children: [u.jsxs("div", { className: "eff-row", children: [u.jsx(X, { id: "bullets", title: "Bullets", active: D.isActive("bulletList"), onClick: () => U(y => y.toggleBulletList()), children: u.jsx(F, { n: "bullets" }) }), u.jsx(X, { id: "numbering", title: "Numbering", active: D.isActive("orderedList"), onClick: () => U(y => y.toggleOrderedList()), children: u.jsx(F, { n: "numbering" }) }), u.jsx(X, { id: "outdent", title: "Decrease Indent", onClick: () => wc(-.5), children: u.jsx(F, { n: "outdent" }) }), u.jsx(X, { id: "indent", title: "Increase Indent", onClick: () => wc(.5), children: u.jsx(F, { n: "indent" }) }), u.jsx("span", { className: "eff-sep" }), u.jsx(X, { id: "show-marks", title: "Show/Hide ¶ (Ctrl+*)", active: g, onClick: () => x(y => !y), children: u.jsx(F, { n: "marks" }) })] }), u.jsxs("div", { className: "eff-row", children: [
            [
              ["left", "Align Left (Ctrl+L)", "alignLeft"],
              ["center", "Center (Ctrl+E)", "alignCenter"],
              ["right", "Align Right (Ctrl+R)", "alignRight"],
              ["justify", "Justify (Ctrl+J)", "alignJustify"]
            ].map(([y, k, P]) => u.jsx(X, { id: `align-${y}`, title: k, active: Sc === y, onClick: () => y === "left" ? Na(B) : U(W => W.setTextAlign(y)), children: u.jsx(F, { n: P }) }, y)), u.jsx("span", { className: "eff-sep" }), u.jsx(ge, { id: "line-spacing", title: "Line and Paragraph Spacing", icon: u.jsx(F, { n: "spacing" }), children: y => u.jsxs(u.Fragment, { children: [Af.map(k => u.jsx(Z, { id: `line-spacing-${k}`, active: Cc === k, onClick: () => (zt({ lineSpacing: k }), y()), children: k === 1.15 ? "1.15" : k.toFixed(1) }, k)), u.jsx("hr", {}), u.jsx(Z, { id: "line-spacing-options", onClick: () => (y(), p("paragraph")), children: "Line Spacing Options..." }), u.jsx(Z, { id: "space-before-toggle", onClick: () => (zt({ spaceBefore: Number(kt.spaceBefore ?? 0) > 0 ? 0 : 12 }), y()), children: Number(kt.spaceBefore ?? 0) > 0 ? "Remove Space Before Paragraph" : "Add Space Before Paragraph" }), u.jsx(Z, { id: "space-after-toggle", onClick: () => (zt({ spaceAfter: Number(kt.spaceAfter ?? _t) > 0 ? 0 : _t }), y()), children: Number(kt.spaceAfter ?? _t) > 0 ? "Remove Space After Paragraph" : "Add Space After Paragraph" })] }) }), u.jsx(ge, { id: "shading", title: "Shading", icon: u.jsx(F, { n: "shading" }), children: y => u.jsx(Rc, { idPrefix: "shading", onPick: k => (pn(k), y()) }) }), u.jsx(Ks, { id: "borders", applyId: "borders-apply", title: qu.find(y => y.id === E)?.name ?? "Borders", icon: u.jsx(Cf, { item: E }), onApply: () => vc(E), children: y => u.jsxs(u.Fragment, { children: [qu.map(k => u.jsxs("div", { children: ["sep" in k && k.sep && u.jsx("hr", { className: "eff-sep-h" }), u.jsxs(Z, { id: `border-${k.id}`, disabled: "disabled" in k && k.disabled, active: Ju(pg, k.id), onClick: () => (vc(k.id), y()), children: [u.jsx(Cf, { item: k.id }), " ", k.name] })] }, k.id)), u.jsx("hr", { className: "eff-sep-h" }), u.jsx(Z, { id: "border-hline", disabled: !0, onClick: () => {}, children: "Horizontal Line" }), u.jsx(Z, { id: "border-drawtable", disabled: !0, onClick: () => {}, children: "Draw Table" }), u.jsx(Z, { id: "border-gridlines", disabled: !0, onClick: () => {}, children: "View Gridlines" }), u.jsx(Z, { id: "border-dialog", onClick: () => (p("borders"), y()), children: "Borders and Shading..." })] }) })
          ] })] }), u.jsx(Be, { label: "Styles", children: u.jsx("div", { className: "eff-gallery", children: Object.keys(Jo).map(y => u.jsxs("button", { type: "button", className: "eff-tile" + (dg === y ? " is-active" : ""), "data-testid": `style-${y}`, title: Jo[y].label, onMouseDown: k => k.preventDefault(), onClick: () => mg(y), children: [u.jsx("span", { className: `eff-tile-sample ps-${y}`, children: "AaBbCc" }), u.jsx("span", { className: "eff-tile-name", children: Jo[y].label })] }, y)) }) }), u.jsx(Be, { label: "Editing", children: u.jsxs("div", { className: "eff-stack", children: [u.jsxs("span", { className: "eff-split", children: [u.jsx(X, { id: "find", title: "Find (Ctrl+F)", label: "Find", onClick: () => p("find"), children: u.jsx(F, { n: "find" }) }), u.jsx(ge, { id: "find-menu", title: "Find: more options", icon: null, children: y => u.jsxs(u.Fragment, { children: [u.jsx(Z, { id: "find-find", onClick: () => (p("find"), y()), children: "Find" }), u.jsx(Z, { id: "find-advanced", onClick: () => (p("find"), y()), children: "Advanced Find..." })] }) })] }), u.jsx(X, { id: "replace", title: "Replace (Ctrl+H)", label: "Replace", onClick: () => p("replace"), children: u.jsx(F, { n: "replace" }) }), u.jsx(ge, { id: "select", title: "Select", icon: u.jsx(F, { n: "select" }), label: "Select", children: y => u.jsxs(u.Fragment, { children: [u.jsx(Z, { id: "select-all", disabled: r, onClick: () => (U(k => k.selectAll()), y()), children: _s("Select All") }), u.jsx(Z, { id: "select-paragraph", onClick: () => (Mc(), y()), children: "Select Paragraph" })] }) })] }) })] }),
    Sg = u.jsxs(u.Fragment, { children: [u.jsx(Be, { label: "Pages", children: u.jsx(X, { id: "page-break", title: "Page Break (Ctrl+Enter)", big: !0, label: "Page Break", onClick: () => U(y => y.setHorizontalRule()), children: u.jsx(F, { n: "pageBreak", size: 24 }) }) }), u.jsx(Be, { label: "Tables", children: u.jsx(ge, { id: "insert-table", title: "Table", big: !0, icon: u.jsx(F, { n: "table", size: 24 }), label: "Table", children: y => u.jsx(PT, { onPick: (k, P) => (U(W => W.insertTable({ rows: k, cols: P, withHeaderRow: !1 })), y()), onDialog: () => (y(), p("table")) }) }) }), u.jsxs(Be, { label: "Header & Footer", children: [u.jsx(X, { id: "header", title: "Header", big: !0, label: "Header", onClick: () => b("header"), children: u.jsx(F, { n: "header", size: 24 }) }), u.jsx(ge, { id: "footer", title: "Footer", big: !0, icon: u.jsx(F, { n: "footer", size: 24 }), label: "Footer", children: y => u.jsxs(u.Fragment, { children: [u.jsx(Z, { id: "footer-edit", onClick: () => (y(), ve()), children: "Edit Footer" }), u.jsx(Z, { id: "footer-remove", onClick: () => (y(), S?.commands.clearContent(!0), _e({ footerText: "", footerDoc: null, footerAlign: "left" })), children: "Remove Footer" })] }) }), u.jsx(ge, { id: "page-number", title: "Page Number", big: !0, icon: u.jsx(F, { n: "pageNumber", size: 24 }), label: "Page Number", children: y => Ac(y) })] }), u.jsx(Be, { label: "Symbols", children: u.jsx(ge, { id: "symbol", title: "Symbol", big: !0, icon: u.jsx(F, { n: "symbol", size: 24 }), label: "Symbol", children: y => u.jsx("div", { className: "eff-symbols", children: NT.map(k => u.jsx("button", { type: "button", "data-testid": `symbol-${k}`, onClick: () => (U(P => P.insertContent(k)), y()), children: k }, k)) }) }) })] }),
    Cg = u.jsxs(Be, { label: "Page Background", children: [u.jsx(ge, { id: "watermark", title: "Watermark", big: !0, icon: u.jsx("span", { className: "eff-wm-ic", "aria-hidden": !0, children: "W" }), label: "Watermark", children: y => u.jsxs(u.Fragment, { children: [u.jsx("div", { className: "eff-wm-gallery", children: VM.flatMap(k => [1, 2].map(P => u.jsxs("button", { type: "button", className: "eff-wm-tile", "data-testid": `wm-${k.toLowerCase().replace(/ /g,"-")}-${P}`, title: `${k} ${P}`, onClick: () => (_e({ watermark: DT(k, P === 1) }), y()), children: [u.jsx("span", { className: P === 1 ? "is-diagonal" : "", children: k }), u.jsx("small", { children: `${k} ${P}` })] }, `${k}-${P}`))) }), u.jsx("hr", {}), u.jsx(Z, { id: "wm-office", disabled: !0, onClick: () => {}, children: "More Watermarks from Office.com" }), u.jsx(Z, { id: "wm-custom", onClick: () => (y(), p("watermark")), children: "Custom Watermark..." }), u.jsx(Z, { id: "wm-remove", onClick: () => (_e({ watermark: null }), y()), children: "Remove Watermark" }), u.jsx(Z, { id: "wm-save", disabled: !0, onClick: () => {}, children: "Save Selection to Watermark Gallery..." })] }) }), u.jsx(ge, { id: "page-color", title: "Page Color", big: !0, icon: u.jsx(F, { n: "pageColor", size: 24 }), label: "Page Color", children: y => u.jsx(Rc, { idPrefix: "page-color", onPick: k => (_e({ pageColor: k }), y()) }) }), u.jsx(X, { id: "page-borders", title: "Page Borders", big: !0, label: "Page Borders", active: d.pageBorder, onClick: () => p("pageBorder"), children: u.jsx(F, { n: "pageBorders", size: 24 }) })] }),
    wg = u.jsxs(u.Fragment, { children: [u.jsxs(Be, { label: "Page Setup", onLaunch: () => p("page"), launchId: "page-launch", children: [u.jsx(ge, { id: "margins", title: "Margins", big: !0, icon: u.jsx(F, { n: "margins", size: 24 }), label: "Margins", children: y => u.jsxs(u.Fragment, { children: [Object.keys(Us).map(k => { const P = Us[k]; return u.jsxs(Z, { id: `margins-${k}`, active: ug === k, onClick: () => (_e({ margins: P }), y()), children: [u.jsx("b", { children: jT[k] }), u.jsxs("small", { children: ["Top: ", P.top, '"   Bottom: ', P.bottom, '"   Left: ', P.left, '"   Right: ', P.right, '"'] })] }, k) }), u.jsx("hr", {}), u.jsx(Z, { id: "margins-custom", onClick: () => (y(), p("page")), children: "Custom Margins..." })] }) }), u.jsx(ge, { id: "orientation", title: "Orientation", big: !0, icon: u.jsx(F, { n: "orientation", size: 24 }), label: "Orientation", children: y => ["portrait", "landscape"].map(k => u.jsx(Z, { id: `orientation-${k}`, active: d.orientation === k, onClick: () => (_e({ orientation: k }), y()), children: k === "portrait" ? "Portrait" : "Landscape" }, k)) }), u.jsx(ge, { id: "size", title: "Size", big: !0, icon: u.jsx(F, { n: "size", size: 24 }), label: "Size", children: y => Object.keys(Wn).map(k => u.jsxs(Z, { id: `size-${k}`, active: d.size === k, onClick: () => (_e({ size: k }), y()), children: [u.jsx("b", { children: Wn[k].label }), u.jsxs("small", { children: [Wn[k].w, '" x ', Wn[k].h, '"'] })] }, k)).concat(u.jsx(Z, { id: "size-more", onClick: () => (y(), p("pagePaper")), children: "More Paper Sizes..." }, "more")) }), u.jsx(ge, { id: "columns", title: "Columns", big: !0, icon: u.jsx(F, { n: "columns", size: 24 }), label: "Columns", children: y => [1, 2, 3].map(k => u.jsx(Z, { id: `columns-${k}`, active: d.columns === k, onClick: () => (_e({ columns: k }), y()), children: ["One", "Two", "Three"][k - 1] }, k)) })] }), u.jsxs(Be, { label: "Paragraph", onLaunch: () => p("paragraph"), launchId: "para-launch-2", children: [u.jsxs("div", { className: "eff-spins", children: [u.jsx("div", { className: "eff-spins-title", children: "Indent" }), u.jsx(qs, { id: "indent-left", label: "Left:", unit: '"', step: .1, max: 6, value: Number(kt.indentLeft ?? 0), onChange: y => zt({ indentLeft: y }) }), u.jsx(qs, { id: "indent-right", label: "Right:", unit: '"', step: .1, max: 6, value: Number(kt.indentRight ?? 0), onChange: y => zt({ indentRight: y }) })] }), u.jsxs("div", { className: "eff-spins", children: [u.jsx("div", { className: "eff-spins-title", children: "Spacing" }), u.jsx(qs, { id: "space-before", label: "Before:", unit: "pt", step: 6, max: 200, value: Number(kt.spaceBefore ?? 0), onChange: y => zt({ spaceBefore: y }) }), u.jsx(qs, { id: "space-after", label: "After:", unit: "pt", step: 6, max: 200, value: Number(kt.spaceAfter ?? _t), onChange: y => zt({ spaceAfter: y }) })] })] })] }),
    vg = u.jsxs(Be, { label: "Proofing", children: [u.jsx(X, { id: "spelling", title: "Spelling & Grammar", big: !0, label: "Spelling & Grammar", disabled: !0, children: u.jsx(F, { n: "spelling", size: 24 }) }), u.jsx(X, { id: "word-count", title: "Word Count", big: !0, label: "Word Count", onClick: () => p("count"), children: u.jsx(F, { n: "count", size: 24 }) })] }),
    Mg = u.jsxs(u.Fragment, { children: [u.jsx(Be, { label: "Show", children: u.jsx(X, { id: "view-marks", title: "Paragraph marks", label: "Paragraph marks", active: g, onClick: () => x(y => !y), children: u.jsx(F, { n: "marks" }) }) }), u.jsxs(Be, { label: "Zoom", children: [u.jsx(X, { id: "zoom-100", title: "100%", big: !0, label: "100%", onClick: () => Qe(100), children: u.jsx(F, { n: "zoom", size: 24 }) }), u.jsx(X, { id: "zoom-width", title: "Page Width", big: !0, label: "Page Width", onClick: () => Qe(Math.round(yt * 100)), children: u.jsx(F, { n: "pageWidth", size: 24 }) })] })] }),
    Tg = u.jsxs(u.Fragment, { children: [u.jsx(Be, { label: "Table", children: u.jsx(ge, { id: "table-select", title: "Select", big: !0, icon: u.jsx(F, { n: "select", size: 24 }), label: "Select", children: y => u.jsxs(u.Fragment, { children: [u.jsx(Z, { id: "tsel-cell", onClick: () => (Me("cell"), y()), children: "Select Cell" }), u.jsx(Z, { id: "tsel-column", onClick: () => (Me("column"), y()), children: "Select Column" }), u.jsx(Z, { id: "tsel-row", onClick: () => (Me("row"), y()), children: "Select Row" }), u.jsx(Z, { id: "tsel-table", onClick: () => (Me("table"), y()), children: "Select Table" })] }) }) }), u.jsxs(Be, { label: "Rows & Columns", children: [u.jsx(ge, { id: "table-delete", title: "Delete", big: !0, icon: u.jsx(F, { n: "del", size: 24 }), label: "Delete", children: y => u.jsxs(u.Fragment, { children: [u.jsx(Z, { id: "del-col", onClick: () => (U(k => k.deleteColumn()), y()), children: "Delete Columns" }), u.jsx(Z, { id: "del-row", onClick: () => (U(k => k.deleteRow()), y()), children: "Delete Rows" }), u.jsx(Z, { id: "del-table", onClick: () => (U(k => k.deleteTable()), y()), children: "Delete Table" })] }) }), u.jsx(X, { id: "row-above", title: "Insert Above", big: !0, label: "Insert Above", onClick: () => U(y => y.addRowBefore()), children: u.jsx(F, { n: "rowAbove", size: 24 }) }), u.jsxs("div", { className: "eff-stack", children: [u.jsx(X, { id: "row-below", title: "Insert Below", label: "Insert Below", onClick: () => U(y => y.addRowAfter()), children: u.jsx(F, { n: "rowBelow" }) }), u.jsx(X, { id: "col-left", title: "Insert Left", label: "Insert Left", onClick: () => U(y => y.addColumnBefore()), children: u.jsx(F, { n: "colLeft" }) }), u.jsx(X, { id: "col-right", title: "Insert Right", label: "Insert Right", onClick: () => U(y => y.addColumnAfter()), children: u.jsx(F, { n: "colRight" }) })] })] }), u.jsx(Be, { label: "Merge", children: u.jsxs("div", { className: "eff-stack", children: [u.jsx(X, { id: "merge-cells", title: "Merge Cells", label: "Merge Cells", disabled: !D.can().mergeCells(), onClick: () => U(y => y.mergeCells()), children: u.jsx(F, { n: "merge" }) }), u.jsx(X, { id: "split-cells", title: "Split Cells", label: "Split Cells", disabled: !D.can().splitCell(), onClick: () => U(y => y.splitCell()), children: u.jsx(F, { n: "split" }) })] }) })] }),
    Nc = y => u.jsx(Be, { label: "Not used in this test", children: y.map(k => u.jsx(X, { id: `na-${k}`, title: k, big: !0, label: k, disabled: !0, children: u.jsx(F, { n: "size", size: 24 }) }, k)) }),
    Ag = u.jsxs(u.Fragment, { children: [u.jsx(Be, { label: "Header & Footer", children: u.jsx(ge, { id: "hf-page-number", title: "Page Number", big: !0, icon: u.jsx(F, { n: "pageNumber", size: 24 }), label: "Page Number", children: y => Ac(y, "hfpn") }) }), u.jsx(Be, { label: "Close", children: u.jsx(X, { id: "hf-close", title: "Close Header and Footer (Esc)", big: !0, label: "Close Header and Footer", onClick: He, children: u.jsx(F, { n: "close", size: 24 }) }) })] }),
    Ng = { home: kg, insert: Sg, design: Cg, layout: wg, references: Nc(["Table of Contents", "Insert Footnote", "Insert Caption"]), mailings: Nc(["Envelopes", "Labels", "Start Mail Merge"]), review: vg, view: Mg, tableLayout: Tg, headerFooter: Ag },
    Ec = u.jsxs(u.Fragment, { children: [u.jsx(X, { id: "undo", title: "Undo (Ctrl+Z)", disabled: !D.can().undo(), onClick: () => U(y => y.undo()), children: u.jsx(F, { n: "undo" }) }), u.jsx(X, { id: "redo", title: "Redo (Ctrl+Y)", disabled: !D.can().redo(), onClick: () => U(y => y.redo()), children: u.jsx(F, { n: "redo" }) })] }),
    jc = u.jsxs("div", { className: "eff-ribbon", onClickCapture: y => { he.current && Lc(y.target) && Je(null), de.current && Lc(y.target) && !y.target.closest("[data-pen]") && Ce(null) }, children: [u.jsxs("div", { className: "eff-tabs", role: "tablist", children: [!Ee && u.jsx("div", { className: "eff-quick", children: Ec }), u.jsx("button", { type: "button", className: "eff-tab eff-tab-file", "data-testid": "tab-file", disabled: !0, title: "Not needed in the test", onMouseDown: y => y.preventDefault(), children: "File" }), Nf.map(y => u.jsx("button", { type: "button", role: "tab", "aria-selected": a === y, className: "eff-tab" + (a === y ? " is-active" : ""), "data-testid": `tab-${y}`, onMouseDown: k => k.preventDefault(), onClick: () => c(y), children: ET[y] }, y)), m === "footer" && u.jsx("button", { type: "button", role: "tab", "aria-selected": a === "headerFooter", className: "eff-tab eff-tab-ctx" + (a === "headerFooter" ? " is-active" : ""), "data-testid": "tab-headerFooter", onMouseDown: y => y.preventDefault(), onClick: () => c("headerFooter"), children: "Header & Footer" }), ft && u.jsxs("button", { type: "button", role: "tab", "aria-selected": a === "tableLayout", className: "eff-tab eff-tab-ctx" + (a === "tableLayout" ? " is-active" : ""), "data-testid": "tab-table", onMouseDown: y => y.preventDefault(), onClick: () => c("tableLayout"), children: [u.jsx("small", { children: "Table Tools" }), " Layout"] }), Ee && u.jsx("button", { type: "button", className: "eff-tab eff-sheet-close", "data-testid": "more-close", "aria-label": "Close", onClick: () => N(!1), children: u.jsx(F, { n: "close" }) })] }), u.jsx("div", { className: "eff-panel", role: "tabpanel", children: Ng[a] })] }),
    Eg = u.jsxs("div", { className: "eff-cmdrow", "data-testid": "cmdrow", children: [u.jsx(X, { id: "select-para", title: "Select paragraph", label: "Select paragraph", onClick: Mc, children: u.jsx(F, { n: "selectPara" }) }), u.jsx("span", { className: "eff-sep" }), u.jsx(X, { id: "bold", title: "Bold", active: D.isActive("bold"), onClick: () => Ne(y => y.toggleBold()), children: u.jsx(F, { n: "bold" }) }), u.jsx(X, { id: "italic", title: "Italic", active: D.isActive("italic"), onClick: () => Ne(y => y.toggleItalic()), children: u.jsx(F, { n: "italic" }) }), u.jsx(X, { id: "underline", title: "Underline", active: D.isActive("underline"), onClick: () => Ne(y => y.toggleUnderline()), children: u.jsx(F, { n: "underline" }) }), u.jsx("span", { className: "eff-sep" }), ["left", "center", "right", "justify"].map(y => u.jsx(X, { id: `align-${y}`, title: y, active: Sc === y, onClick: () => y === "left" ? Na(D) : U(k => k.setTextAlign(y)), children: u.jsx(F, { n: `align${y[0].toUpperCase()}${y.slice(1)}` }) }, y)), u.jsx("span", { className: "eff-sep" }), u.jsx(Go, { id: "font-size", title: "Font Size", value: String(Vs), options: Is.map(String), width: 58, onCommit: kc }), u.jsx(ge, { id: "color", title: "Font Color", icon: u.jsx("span", { className: "eff-swatch-ic", style: { borderBottomColor: ie }, children: u.jsx(F, { n: "fontColor", size: 14 }) }), children: y => u.jsx(or, { idPrefix: "color", onPick: k => (Uo(k), y()) }) }), u.jsx(ge, { id: "line-spacing", title: "Line Spacing", icon: u.jsx(F, { n: "spacing" }), children: y => Af.map(k => u.jsx(Z, { id: `line-spacing-${k}`, active: Cc === k, onClick: () => (zt({ lineSpacing: k }), y()), children: k === 1.15 ? "1.15" : k.toFixed(1) }, k)) }), u.jsx("span", { className: "eff-sep" }), u.jsx(X, { id: "replace", title: "Find and Replace", onClick: () => p("replace"), children: u.jsx(F, { n: "replace" }) }), Ec, u.jsx("span", { className: "eff-sep" }), u.jsx(X, { id: "more", title: "Full ribbon", label: "More", active: M, onClick: () => N(y => !y), children: u.jsx(F, { n: "more" }) })] }); return u.jsxs("div", { className: "eff-word" + (g ? " show-marks" : "") + (Ee ? " is-compact" : "") + (q ? " is-painting" : "") + (we ? " is-pen" : ""), "data-testid": "word", ref: Ie, onPointerDownCapture: y => { if (y.pointerType === "mouse" || !D) return; const k = !!y.target.closest?.(".ProseMirror");
      D.view.dom.setAttribute("inputmode", k ? "text" : "none"), M && y.target.closest?.(".eff-stage") && N(!1) }, children: [Ee ? Eg : jc, Ee && M && u.jsx("div", { className: "eff-sheet", "data-testid": "more-sheet", children: jc }), u.jsx("div", { className: "eff-stage", ref: ke, children: u.jsx("div", { style: { width: L * te, minHeight: Q * te, margin: "0 auto" }, children: u.jsxs("div", { className: "eff-page", "data-testid": "page", "data-orientation": d.orientation, "data-size": d.size, style: { width: L, minHeight: Q, zoom: te, background: d.pageColor ?? "#fff", ...d.defaultFont && { fontFamily: `"${d.defaultFont}", Mangal, "Noto Sans Devanagari", sans-serif` }, ...d.defaultFontSize && { fontSize: `${d.defaultFontSize}pt` } }, onMouseDown: yg, children: [d.pageBorder && u.jsx("div", { className: "eff-page-border", "data-testid": "page-border", style: IT(d) }), d.watermark && u.jsx("div", { className: "eff-watermark", "data-testid": "watermark", "data-text": d.watermark.text, "data-layout": d.watermark.diagonal ? "diagonal" : "horizontal", "aria-hidden": !0, children: u.jsx("span", { style: { fontFamily: `"${d.watermark.font}", sans-serif`, color: d.watermark.color ?? xs, opacity: d.watermark.semitransparent ? .5 : 1, fontSize: d.watermark.sizePt ? `${d.watermark.sizePt}pt` : `${Math.min(110,Math.max(36,L/Ft*72*1.05/Math.max(4,d.watermark.text.length)))}pt`, transform: d.watermark.diagonal ? "rotate(-45deg)" : void 0 }, children: d.watermark.text }) }), Tc("header"), u.jsx("div", { className: "eff-body" + (m ? " is-dim" : ""), style: { paddingLeft: (Tt.left + qo) * Ft, paddingRight: Tt.right * Ft, columnCount: d.columns > 1 ? d.columns : void 0 }, "data-cols": d.columns, onDoubleClick: () => m === "footer" && He(), children: u.jsx(pa, { editor: D }) }), Tc("footer")] }) }) }), Ee && u.jsxs("div", { className: "eff-zoomfab", "aria-label": "Zoom", children: [u.jsx("button", { type: "button", "aria-label": "Zoom out", "data-testid": "zoom-out", onClick: () => Qe(Math.max(10, Math.round((te * 100 - 10) / 10) * 10)), children: u.jsx(F, { n: "minus", size: 18 }) }), u.jsx("button", { type: "button", "aria-label": "Zoom in", "data-testid": "zoom-in", onClick: () => Qe(Math.min(300, Math.round((te * 100 + 10) / 10) * 10)), children: u.jsx(F, { n: "plus", size: 18 }) })] }), !Ee && u.jsxs("div", { className: "eff-statusbar", "aria-label": "Status bar", children: [u.jsx("span", { children: "Page 1 of 1" }), u.jsxs("button", { type: "button", className: "eff-status-btn", "data-testid": "status-words", onClick: () => p("count"), children: [bg.words, " ", "words"] }), u.jsx("span", { children: "English (India)" }), u.jsxs("div", { className: "eff-zoom", children: [u.jsx("button", { type: "button", "aria-label": "Zoom out", "data-testid": "zoom-out", onClick: () => Qe(Math.max(10, Math.round((te * 100 - 10) / 10) * 10)), children: u.jsx(F, { n: "minus", size: 14 }) }), u.jsx("input", { type: "range", min: 10, max: 300, step: 10, "aria-label": "Zoom", "data-testid": "zoom-slider", value: Math.round(te * 100), onChange: y => Qe(+y.target.value) }), u.jsx("button", { type: "button", "aria-label": "Zoom in", "data-testid": "zoom-in", onClick: () => Qe(Math.min(300, Math.round((te * 100 + 10) / 10) * 10)), children: u.jsx(F, { n: "plus", size: 14 }) }), u.jsxs("span", { "data-testid": "zoom-pct", children: [Math.round(te * 100), "%"] })] })] }), C && u.jsxs("div", { className: "eff-backstage", "data-testid": "backstage", children: [u.jsxs("button", { type: "button", className: "eff-back", "data-testid": "backstage-close", onClick: () => T(!1), children: [u.jsx(F, { n: "back" }), " ", "Back"] }), u.jsx("h2", { children: "Info" }), u.jsx("p", { children: "This is a practice document. Save, Save As and Print are not needed in the test." }), u.jsx("div", { className: "eff-backstage-list", children: ["New", "Open", "Save", "Save As", "Print", "Export"].map(y => u.jsx("button", { type: "button", disabled: !0, children: y }, y)) })] }), (h === "find" || h === "replace") && u.jsx(yT, { editor: D, start: h, page: d, highlightColor: j, defaultTab: d.defaultTabStop ?? .5, onDefaultTab: y => _e({ defaultTabStop: y }), onSetDefault: (y, k) => _e({ defaultFont: y, defaultFontSize: k }), onClose: () => (p(null), D.commands.focus()) }), h === "font" && u.jsx(Qm, { editor: B, lang: n, page: d, onSetDefault: (y, k) => _e({ defaultFont: y, defaultFontSize: k }), onClose: () => p(null) }), ce && u.jsx(fr, { message: ce, onClose: () => (xe(null), D.commands.focus()) }), h === "paragraph" && u.jsx(ig, { editor: D, lang: n, defaultTab: d.defaultTabStop ?? .5, onDefaultTab: y => _e({ defaultTabStop: y }), textWidth: (d.orientation === "portrait" ? w.w : w.h) - d.margins.left - d.margins.right, onClose: () => p(null) }), (h === "borders" || h === "pageBorder") && u.jsx(kT, { editor: D, startTab: h === "pageBorder" ? "page" : "borders", page: d.pageBorder ? d.pageBorderSpec ?? { sides: { top: Un, bottom: Un, left: Un, right: Un }, shadow: !1, threeD: !1 } : null, line: _, onLine: oe, onPage: y => _e({ pageBorder: !!y, pageBorderSpec: y }), onClose: () => p(null) }), (h === "page" || h === "pagePaper") && u.jsx(HM, { page: d, lang: n, startTab: h === "pagePaper" ? "paper" : "margins", onApply: _e, onClose: () => p(null) }), h === "pnFormat" && u.jsx(WM, { startAt: d.pageNumberStart ?? null, onOk: y => _e({ pageNumberStart: y }), onClose: () => p(null) }), h === "watermark" && u.jsx(qM, { value: d.watermark ?? null, onApply: y => _e({ watermark: y }), onClose: () => p(null) }), h === "count" && u.jsx(BM, { editor: D, lang: n, onClose: () => p(null) }), h === "table" && u.jsx($M, { lang: n, onClose: () => p(null), onInsert: (y, k) => (U(P => P.insertTable({ rows: y, cols: k, withHeaderRow: !1 })), p(null)) })] }) }

function PT(t) { const [e, n] = v.useState([0, 0]); return u.jsxs("div", { className: "eff-tgrid", children: [u.jsx("div", { className: "eff-submenu-title", children: e[0] ? `${e[1]}x${e[0]} Table` : "Insert Table" }), u.jsx("div", { className: "eff-tgrid-cells", onMouseLeave: () => n([0, 0]), children: Array.from({ length: 8 }, (r, s) => Array.from({ length: 10 }, (i, o) => u.jsx("button", { type: "button", "aria-label": `${o+1} by ${s+1}`, "data-testid": `tgrid-${s+1}-${o+1}`, className: s < e[0] && o < e[1] ? "is-on" : "", onMouseEnter: () => n([s + 1, o + 1]), onClick: () => t.onPick(s + 1, o + 1) }, `${s}-${o}`))) }), u.jsx("hr", {}), u.jsx(Z, { id: "insert-table-dialog", onClick: t.onDialog, children: "Insert Table..." })] }) }
export { oA as default };
