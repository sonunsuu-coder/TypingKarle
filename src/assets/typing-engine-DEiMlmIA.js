function Oa(x, n) { for (var r = 0; r < n.length; r++) { const c = n[r]; if (typeof c != "string" && !Array.isArray(c)) { for (const s in c)
        if (s !== "default" && !(s in x)) { const a = Object.getOwnPropertyDescriptor(c, s);
          a && Object.defineProperty(x, s, a.get ? a : { enumerable: !0, get: () => c[s] }) } } } return Object.freeze(Object.defineProperty(x, Symbol.toStringTag, { value: "Module" })) }

function Na(x) { return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x.default : x }
var Ss = { exports: {} },
  Br = {};
var kc;

function Da() { if (kc) return Br;
  kc = 1; var x = Symbol.for("react.transitional.element"),
    n = Symbol.for("react.fragment");

  function r(c, s, a) { var i = null; if (a !== void 0 && (i = "" + a), s.key !== void 0 && (i = "" + s.key), "key" in s) { a = {}; for (var f in s) f !== "key" && (a[f] = s[f]) } else a = s; return s = a.ref, { $$typeof: x, type: c, key: i, ref: s !== void 0 ? s : null, props: a } } return Br.Fragment = n, Br.jsx = r, Br.jsxs = r, Br }
var Ac;

function Ka() { return Ac || (Ac = 1, Ss.exports = Da()), Ss.exports }
var Ba = Ka(),
  Rs = { exports: {} },
  Y = {};
var wc;

function Ha() { if (wc) return Y;
  wc = 1; var x = Symbol.for("react.transitional.element"),
    n = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    c = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    a = Symbol.for("react.consumer"),
    i = Symbol.for("react.context"),
    f = Symbol.for("react.forward_ref"),
    o = Symbol.for("react.suspense"),
    u = Symbol.for("react.memo"),
    l = Symbol.for("react.lazy"),
    h = Symbol.for("react.activity"),
    A = Symbol.iterator;

  function S(p) { return p === null || typeof p != "object" ? null : (p = A && p[A] || p["@@iterator"], typeof p == "function" ? p : null) } var C = { isMounted: function() { return !1 }, enqueueForceUpdate: function() {}, enqueueReplaceState: function() {}, enqueueSetState: function() {} },
    M = Object.assign,
    d = {};

  function m(p, v, O) { this.props = p, this.context = v, this.refs = d, this.updater = O || C } m.prototype.isReactComponent = {}, m.prototype.setState = function(p, v) { if (typeof p != "object" && typeof p != "function" && p != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, p, v, "setState") }, m.prototype.forceUpdate = function(p) { this.updater.enqueueForceUpdate(this, p, "forceUpdate") };

  function w() {} w.prototype = m.prototype;

  function W(p, v, O) { this.props = p, this.context = v, this.refs = d, this.updater = O || C } var k = W.prototype = new w;
  k.constructor = W, M(k, m.prototype), k.isPureReactComponent = !0; var y = Array.isArray;

  function g() {} var _ = { H: null, A: null, T: null, S: null },
    I = Object.prototype.hasOwnProperty;

  function R(p, v, O) { var H = O.ref; return { $$typeof: x, type: p, key: v, ref: H !== void 0 ? H : null, props: O } }

  function G(p, v) { return R(p.type, v, p.props) }

  function r0(p) { return typeof p == "object" && p !== null && p.$$typeof === x }

  function X(p) { var v = { "=": "=0", ":": "=2" }; return "$" + p.replace(/[=:]/g, function(O) { return v[O] }) } var y0 = /\/+/g;

  function f0(p, v) { return typeof p == "object" && p !== null && p.key != null ? X("" + p.key) : v.toString(36) }

  function I0(p) { switch (p.status) {
      case "fulfilled":
        return p.value;
      case "rejected":
        throw p.reason;
      default:
        switch (typeof p.status == "string" ? p.then(g, g) : (p.status = "pending", p.then(function(v) { p.status === "pending" && (p.status = "fulfilled", p.value = v) }, function(v) { p.status === "pending" && (p.status = "rejected", p.reason = v) })), p.status) {
          case "fulfilled":
            return p.value;
          case "rejected":
            throw p.reason } } throw p }

  function R0(p, v, O, H, z) { var N = typeof p;
    (N === "undefined" || N === "boolean") && (p = null); var e0 = !1; if (p === null) e0 = !0;
    else switch (N) {
      case "bigint":
      case "string":
      case "number":
        e0 = !0; break;
      case "object":
        switch (p.$$typeof) {
          case x:
          case n:
            e0 = !0; break;
          case l:
            return e0 = p._init, R0(e0(p._payload), v, O, H, z) } }
    if (e0) return z = z(p), e0 = H === "" ? "." + f0(p, 0) : H, y(z) ? (O = "", e0 != null && (O = e0.replace(y0, "$&/") + "/"), R0(z, v, O, "", function(Pr) { return Pr })) : z != null && (r0(z) && (z = G(z, O + (z.key == null || p && p.key === z.key ? "" : ("" + z.key).replace(y0, "$&/") + "/") + e0)), v.push(z)), 1;
    e0 = 0; var i0 = H === "" ? "." : H + ":"; if (y(p))
      for (var C0 = 0; C0 < p.length; C0++) H = p[C0], N = i0 + f0(H, C0), e0 += R0(H, v, O, N, z);
    else if (C0 = S(p), typeof C0 == "function")
      for (p = C0.call(p), C0 = 0; !(H = p.next()).done;) H = H.value, N = i0 + f0(H, C0++), e0 += R0(H, v, O, N, z);
    else if (N === "object") { if (typeof p.then == "function") return R0(I0(p), v, O, H, z); throw v = String(p), Error("Objects are not valid as a React child (found: " + (v === "[object Object]" ? "object with keys {" + Object.keys(p).join(", ") + "}" : v) + "). If you meant to render a collection of children, use an array instead.") } return e0 }

  function ur(p, v, O) { if (p == null) return p; var H = [],
      z = 0; return R0(p, H, "", "", function(N) { return v.call(O, N, z++) }), H }

  function k0(p) { if (p._status === -1) { var v = p._result;
      v = v(), v.then(function(O) {
        (p._status === 0 || p._status === -1) && (p._status = 1, p._result = O) }, function(O) {
        (p._status === 0 || p._status === -1) && (p._status = 2, p._result = O) }), p._status === -1 && (p._status = 0, p._result = v) } if (p._status === 1) return p._result.default; throw p._result } var v0 = typeof reportError == "function" ? reportError : function(p) { if (typeof window == "object" && typeof window.ErrorEvent == "function") { var v = new window.ErrorEvent("error", { bubbles: !0, cancelable: !0, message: typeof p == "object" && p !== null && typeof p.message == "string" ? String(p.message) : String(p), error: p }); if (!window.dispatchEvent(v)) return } else if (typeof process == "object" && typeof process.emit == "function") { process.emit("uncaughtException", p); return } console.error(p) },
    O0 = { map: ur, forEach: function(p, v, O) { ur(p, function() { v.apply(this, arguments) }, O) }, count: function(p) { var v = 0; return ur(p, function() { v++ }), v }, toArray: function(p) { return ur(p, function(v) { return v }) || [] }, only: function(p) { if (!r0(p)) throw Error("React.Children.only expected to receive a single React element child."); return p } }; return Y.Activity = h, Y.Children = O0, Y.Component = m, Y.Fragment = r, Y.Profiler = s, Y.PureComponent = W, Y.StrictMode = c, Y.Suspense = o, Y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = _, Y.__COMPILER_RUNTIME = { __proto__: null, c: function(p) { return _.H.useMemoCache(p) } }, Y.cache = function(p) { return function() { return p.apply(null, arguments) } }, Y.cacheSignal = function() { return null }, Y.cloneElement = function(p, v, O) { if (p == null) throw Error("The argument must be a React element, but you passed " + p + "."); var H = M({}, p.props),
      z = p.key; if (v != null)
      for (N in v.key !== void 0 && (z = "" + v.key), v) !I.call(v, N) || N === "key" || N === "__self" || N === "__source" || N === "ref" && v.ref === void 0 || (H[N] = v[N]); var N = arguments.length - 2; if (N === 1) H.children = O;
    else if (1 < N) { for (var e0 = Array(N), i0 = 0; i0 < N; i0++) e0[i0] = arguments[i0 + 2];
      H.children = e0 } return R(p.type, z, H) }, Y.createContext = function(p) { return p = { $$typeof: i, _currentValue: p, _currentValue2: p, _threadCount: 0, Provider: null, Consumer: null }, p.Provider = p, p.Consumer = { $$typeof: a, _context: p }, p }, Y.createElement = function(p, v, O) { var H, z = {},
      N = null; if (v != null)
      for (H in v.key !== void 0 && (N = "" + v.key), v) I.call(v, H) && H !== "key" && H !== "__self" && H !== "__source" && (z[H] = v[H]); var e0 = arguments.length - 2; if (e0 === 1) z.children = O;
    else if (1 < e0) { for (var i0 = Array(e0), C0 = 0; C0 < e0; C0++) i0[C0] = arguments[C0 + 2];
      z.children = i0 } if (p && p.defaultProps)
      for (H in e0 = p.defaultProps, e0) z[H] === void 0 && (z[H] = e0[H]); return R(p, N, z) }, Y.createRef = function() { return { current: null } }, Y.forwardRef = function(p) { return { $$typeof: f, render: p } }, Y.isValidElement = r0, Y.lazy = function(p) { return { $$typeof: l, _payload: { _status: -1, _result: p }, _init: k0 } }, Y.memo = function(p, v) { return { $$typeof: u, type: p, compare: v === void 0 ? null : v } }, Y.startTransition = function(p) { var v = _.T,
      O = {};
    _.T = O; try { var H = p(),
        z = _.S;
      z !== null && z(O, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(g, v0) } catch (N) { v0(N) } finally { v !== null && O.types !== null && (v.types = O.types), _.T = v } }, Y.unstable_useCacheRefresh = function() { return _.H.useCacheRefresh() }, Y.use = function(p) { return _.H.use(p) }, Y.useActionState = function(p, v, O) { return _.H.useActionState(p, v, O) }, Y.useCallback = function(p, v) { return _.H.useCallback(p, v) }, Y.useContext = function(p) { return _.H.useContext(p) }, Y.useDebugValue = function() {}, Y.useDeferredValue = function(p, v) { return _.H.useDeferredValue(p, v) }, Y.useEffect = function(p, v) { return _.H.useEffect(p, v) }, Y.useEffectEvent = function(p) { return _.H.useEffectEvent(p) }, Y.useId = function() { return _.H.useId() }, Y.useImperativeHandle = function(p, v, O) { return _.H.useImperativeHandle(p, v, O) }, Y.useInsertionEffect = function(p, v) { return _.H.useInsertionEffect(p, v) }, Y.useLayoutEffect = function(p, v) { return _.H.useLayoutEffect(p, v) }, Y.useMemo = function(p, v) { return _.H.useMemo(p, v) }, Y.useOptimistic = function(p, v) { return _.H.useOptimistic(p, v) }, Y.useReducer = function(p, v, O) { return _.H.useReducer(p, v, O) }, Y.useRef = function(p) { return _.H.useRef(p) }, Y.useState = function(p) { return _.H.useState(p) }, Y.useSyncExternalStore = function(p, v, O) { return _.H.useSyncExternalStore(p, v, O) }, Y.useTransition = function() { return _.H.useTransition() }, Y.version = "19.2.3", Y }
var Mc;

function Fa() { return Mc || (Mc = 1, Rs.exports = Ha()), Rs.exports }
var E = Fa();
const ja = Na(E),
  c1 = Oa({ __proto__: null, default: ja }, [E]),
  $a = { "‘": "'", "’": "'", "“": '"', "”": '"', "–": "-", "—": "-", "…": "...", " ": " " },
  Ua = /[\u2018\u2019\u201C\u201D\u2013\u2014\u2026\u00A0]/g,
  Ga = /\u0936\u0943/g,
  Ya = "श्रृ";

function Ks(x) { return x = x.replace(Ga, Ya), x.replace(Ua, n => $a[n]) }
const za = /([\u0900-\u0963\u0971-\u097F]):/g,
  Ja = /[\u00C0-\u024F]/g,
  Va = x => { const n = x.normalize("NFD").replace(/[\u0300-\u036F]/g, ""); return n.length === 1 ? n : x },
  Xa = /\u093E\u0945/g;

function o0(x) { const n = x.normalize("NFC").replace(/[\u00AD\u200B-\u200F\u2060-\u206F\uFEFF]/g, "").replace(Ja, Va); return Ks(n.replace(za, "$1ः").replace(Xa, "ॉ")) }

function Za(x, n) { return o0(x) === o0(n) }

function Cc(x) { if (!x || x.length === 0) return !1; const n = x.charCodeAt(0); return n >= 2366 && n <= 2380 || n === 2364 || n === 2305 || n === 2306 || n === 2307 }

function Ws(x) { if (!x || x.length === 0) return !1; const n = x.charCodeAt(0); return n >= 2325 && n <= 2361 }

function Sc(x) { return x === "्" }
const Rc = 200,
  Qa = 16,
  Hr = new Map,
  to = /^[\t\n\x20-\x7e]*$/;

function Wc(x) { if (x.length >= Rc) { const r = Hr.get(x); if (r) return r.slice() } const n = eo(x); return x.length >= Rc && (Hr.size >= Qa && Hr.delete(Hr.keys().next().value), Hr.set(x, n.slice())), n }

function eo(x) { if (to.test(x)) return x.split(""); if (typeof Intl < "u" && "Segmenter" in Intl) { const r = new Intl.Segmenter("hi", { granularity: "grapheme" }).segment(x); return Array.from(r, c => c.segment) } return Array.from(x) }

function ra(x, n, r, c = 1, s) { let a = Math.max(Math.abs(x - n) + 8, 16); for (;;) { const i = a >= Math.max(x, n);
    i && (a = Math.max(x, n)); const f = 2 * a + 1,
      o = new Float64Array((x + 1) * f).fill(1 / 0),
      u = (h, A) => { const S = A - h + a; return h < 0 || A < 0 || h > x || A > n || S < 0 || S >= f ? 1 / 0 : o[h * f + S] }; for (let h = 0; h <= x; h++) { const A = Math.max(0, h - a),
        S = Math.min(n, h + a),
        C = h * f - h + a; for (let M = A; M <= S; M++) { let d; if (h === 0) d = M * c;
        else if (M === 0) d = h * c;
        else { const m = Math.min(u(h - 1, M) + c, u(h, M - 1) + c),
            w = u(h - 1, M - 1);
          d = s && w + s(h, M) >= m ? m : Math.min(m, w + r(h, M)) } o[C + M] = d } } const l = u(x, n); if (i || l < (a + 1) * c - 1e-9) return { get: u };
    a *= 2 } }
const ss = [];

function sa(x, n) { const r = `${x}${n}`,
    c = ss.find(a => a.key === r); if (c) return c.value; const s = Object.freeze(xo(x, n).map(a => Object.freeze(a))); return ss.unshift({ key: r, value: s }), ss.length > 4 && ss.pop(), s }

function xo(x, n) { const r = x.trim().split(/\s+/).filter(Boolean),
    c = n.trim().split(/\s+/).filter(Boolean),
    s = r.length,
    a = c.length,
    i = ra(s, a, (l, h) => r[l - 1] === c[h - 1] ? 0 : 1).get,
    f = []; let o = s,
    u = a; for (; o > 0 || u > 0;)
    if (o > 0 && u > 0 && r[o - 1] === c[u - 1]) f.push({ type: "match", target: r[o - 1], typed: c[u - 1] }), o--, u--;
    else { const l = o > 0 && u > 0 ? i(o - 1, u - 1) : 1 / 0,
        h = o > 0 ? i(o - 1, u) : 1 / 0,
        A = u > 0 ? i(o, u - 1) : 1 / 0,
        S = Math.min(l, h, A);
      l === S ? (f.push({ type: "sub", target: r[o - 1], typed: c[u - 1] }), o--, u--) : h === S ? (f.push({ type: "del", target: r[o - 1] }), o--) : (f.push({ type: "ins", typed: c[u - 1] }), u--) } return f.reverse() }(function(x, n) { const r = { _0x4af5df: 569, _0x24620c: 1127, _0x4d4664: 1231, _0x17ccfd: 1344, _0x5e7b87: 661, _0x54ba25: 532, _0x5a411b: 1129, _0x548801: 1192, _0x32ad55: 1315, _0x247a5b: 1076, _0x23d0aa: 1200, _0x2db418: 1119, _0x17d6fe: 1293, _0x4804ab: 714, _0x1ba016: 1047, _0x4dc958: 1042, _0x1c9dfc: 868 },
    c = { _0x4c0cee: 535 },
    s = { _0x2c844: 96 },
    a = x();

  function i(o, u, l, h) { return E0(h - s._0x2c844) }

  function f(o, u, l, h) { return E0(o - c._0x4c0cee) } for (;;) try { if (-parseInt(i(r._0x4af5df, 689, 765, 711)) / 1 + -parseInt(f(1103, 969, 1149, 1030)) / 2 + parseInt(f(1202, r._0x24620c, r._0x4d4664, r._0x17ccfd)) / 3 * (-parseInt(i(r._0x5e7b87, 539, r._0x54ba25, 661)) / 4) + -parseInt(f(1013, r._0x5a411b, 942, 882)) / 5 + -parseInt(f(r._0x548801, r._0x32ad55, 1159, r._0x247a5b)) / 6 + parseInt(f(r._0x23d0aa, r._0x2db418, 1143, r._0x17d6fe)) / 7 + parseInt(i(698, 790, 787, r._0x4804ab)) / 8 * (parseInt(f(969, r._0x1ba016, r._0x4dc958, r._0x1c9dfc)) / 9) === n) break;
    a.push(a.shift()) } catch { a.push(a.shift()) } })(ds, 1229008 + 140625 * 2 + -619039);
const no = (function() { const x = { _0xc854e8: 1459, _0x4948a9: 1249 }; let n = !0; return function(r, c) { const s = n ? function() {
        function a(i, f, o, u) { return E0(u - 721) } if (c) { const i = c[a(x._0xc854e8, x._0x4948a9, 1196, 1324)](r, arguments); return c = null, i } } : function() {}; return n = !1, s } })(),
  Bs = no(void 0, function() { const x = { _0x3ee932: 703, _0x2ebdb8: 816, _0x489402: 981, _0x520f1f: 806 },
      n = {};
    n[c(-198, -247, -131)] = c(-78, -78, -195) + "+$"; const r = n;

    function c(a, i, f, o) { return E0(f - -718) }

    function s(a, i, f, o) { return E0(o - 347) } return Bs[s(x._0x3ee932, 756, x._0x2ebdb8, 765)]()[s(x._0x489402, 1051, 1140, 1007)](c(-182, -205, -195) + "+$")[s(x._0x520f1f, 662, 664, 765)]()[c(-197, -204, -135) + "r"](Bs)[c(88, 55, -58)](r[c(-273, -269, -131)]) });
Bs();
const Hs = {};
Hs[e(454, 598)] = [e(532, 613), "ShiftRight"], Hs[t(-32, 10, 68, 55)] = ["AltRight"];
const G0 = {};
G0[e(381, 472)] = e(280, 429), G0.normal = "़", G0[e(630, 598)] = t(20, 56, -163, -55), G0[t(145, 47, 56, 55)] = "‌", G0[e(713, 631)] = "‍", G0.finger = 0, G0[e(688, 594)] = e(508, 396), G0[t(92, -96, 59, -45)] = "`";
const Y0 = {};
Y0[e(510, 472)] = t(45, 38, 67, 17), Y0.normal = "1", Y0[t(165, 18, 297, 163)] = "।", Y0[e(374, 490)] = "१", Y0[t(229, 66, 78, 196)] = "ङ", Y0[t(-74, 6, -46, 72)] = 0, Y0[e(554, 594)] = e(367, 396), Y0.label = "1";
const z0 = {};
z0[t(169, -43, 159, 37)] = t(155, 56, 196, 47), z0[e(697, 546)] = "2", z0[t(71, 266, 245, 163)] = "/", z0.altgr = "२", z0[e(702, 631)] = "घ", z0[t(167, 144, 81, 72)] = 1, z0[t(285, 214, 122, 159)] = e(429, 396), z0[t(-177, -64, -60, -45)] = "2";
const J0 = {};
J0[t(-1, 42, -107, 37)] = e(432, 553), J0[t(66, -19, 256, 111)] = "3", J0.shift = "ः", J0.altgr = "३", J0.altgrShift = e(235, 371), J0.finger = 2, J0[t(204, 101, 293, 159)] = t(-118, -38, 94, -39), J0.label = "3";
const V0 = {};
V0[t(-86, -61, 78, 37)] = e(703, 625), V0[e(406, 546)] = "4", V0[e(508, 598)] = "*", V0[e(533, 490)] = "४", V0[e(717, 631)] = t(24, 118, 146, -3), V0[e(530, 507)] = 3, V0[e(517, 594)] = e(259, 396), V0[t(79, -180, -130, -45)] = "4";
const X0 = {};
X0[t(120, -11, 108, 37)] = t(-65, -63, -28, -68), X0.normal = "5", X0.shift = "-", X0.altgr = "५", X0[t(252, 46, 321, 196)] = "%", X0[t(120, 78, 87, 72)] = 3, X0[t(101, 221, 91, 159)] = t(112, -96, -41, -39), X0[e(415, 390)] = "5";
const Z0 = {};
Z0.key = t(36, 196, 114, 124), Z0.normal = "6", Z0[t(23, 282, 15, 163)] = "'", Z0[t(43, 205, 115, 55)] = "६", Z0.altgrShift = e(525, 391), Z0[e(646, 507)] = 4, Z0.hand = "right", Z0.label = "6";
const Q0 = {};
Q0[t(146, 133, 146, 37)] = t(-5, 3, -77, -87), Q0[e(425, 546)] = "7", Q0[t(269, 312, 263, 163)] = "'", Q0.altgr = "७", Q0[t(85, 66, 240, 196)] = "÷", Q0[e(637, 507)] = 4, Q0[t(88, 193, 200, 159)] = t(67, 216, 259, 147), Q0[e(530, 390)] = "7";
const tt = {};
tt[e(456, 472)] = e(564, 451), tt[e(662, 546)] = "8", tt.shift = t(-79, -44, 16, -10), tt.altgr = "८", tt[t(219, 296, 168, 196)] = "×", tt.finger = 5, tt[t(45, 80, 206, 159)] = t(272, 109, 8, 147), tt[t(-177, -140, 102, -45)] = "8";
const et = {};
et[e(576, 472)] = "Digit9", et[t(44, -25, 151, 111)] = "9", et[e(704, 598)] = t(10, 56, 163, 143), et[e(584, 490)] = "९", et[t(241, 89, 115, 196)] = e(608, 459), et[e(559, 507)] = 6, et[t(44, 118, 126, 159)] = t(128, 198, 265, 147), et.label = "9";
const xt = {};
xt[e(620, 472)] = e(341, 365), xt[e(527, 546)] = "0", xt[t(289, 230, 133, 163)] = "ऋ", xt[t(91, 178, 9, 55)] = "०", xt[e(646, 631)] = "!", xt[t(96, 160, 156, 72)] = 7, xt[t(235, 300, 16, 159)] = "right", xt[e(363, 390)] = "0";
const nt = {};
nt[t(-53, 126, 156, 37)] = e(409, 404), nt.normal = ";", nt[t(78, 172, 119, 163)] = ".", nt[e(614, 490)] = "ञ", nt[t(60, 142, 261, 196)] = "ञ्", nt[t(27, 87, 39, 72)] = 7, nt[t(191, 261, 290, 159)] = t(27, 263, 124, 147), nt[e(397, 390)] = "-";
const rt = {};
rt[t(157, -20, 127, 37)] = t(137, 158, -13, 25), rt.normal = "ृ", rt.shift = "्", rt[e(608, 490)] = "+", rt.altgrShift = "=", rt[t(124, 0, 185, 72)] = 7, rt[t(73, 245, 36, 159)] = "right", rt[t(-3, -39, -111, -45)] = "=";
const st = {};
st[e(554, 472)] = e(658, 601), st[e(643, 546)] = "", st.shift = "", st[t(-67, -10, -55, 55)] = "", st[e(599, 631)] = "", st[t(13, 4, 105, 72)] = 7, st[e(736, 594)] = "right", st[t(-91, -12, -7, -45)] = t(201, 85, 152, 166);
const ct = {};
ct.key = t(52, 242, 203, 158), ct.normal = "", ct[e(573, 598)] = "", ct[t(158, 131, -31, 55)] = "", ct[e(596, 631)] = "", ct[t(193, 176, 87, 72)] = 0, ct[t(54, 113, 251, 159)] = "left", ct[t(-87, 68, 53, -45)] = e(606, 593);
const at = {};
at[e(518, 472)] = e(409, 374), at[e(444, 546)] = "ु", at[e(486, 598)] = "फ", at[t(21, 108, 184, 55)] = "फ्", at.altgrShift = e(496, 405), at.finger = 0, at[t(300, 205, 208, 159)] = e(361, 396), at[e(274, 390)] = "Q";
const ot = {};
ot[e(585, 472)] = t(165, 48, -87, 51), ot[t(248, 230, 217, 111)] = "ू", ot[e(660, 598)] = "ॅ", ot[t(90, -70, -71, 55)] = "ॄ", ot[e(653, 631)] = "ॠ", ot[e(387, 507)] = 1, ot[t(131, 308, 231, 159)] = "left", ot[t(-142, -76, -63, -45)] = "W";
const it = {};
it[t(-19, 68, 12, 37)] = "KeyE", it[t(134, -29, 81, 111)] = "म", it[t(305, 219, 122, 163)] = "म्", it[e(568, 490)] = "ें", it[e(624, 631)] = "ैं", it.finger = 2, it.hand = "left", it.label = "E";
const ft = {};
ft[e(564, 472)] = "KeyR", ft[e(670, 546)] = "त", ft.shift = "त्", ft[t(5, 103, 33, 55)] = e(750, 647), ft[t(276, 155, 323, 196)] = e(269, 384), ft[t(153, -72, -36, 72)] = 3, ft[e(602, 594)] = t(-90, 49, -73, -39), ft[t(-41, 90, -191, -45)] = "R";
const ut = {};
ut[t(36, 122, 127, 37)] = e(536, 599), ut[t(51, -20, 30, 111)] = "ज", ut[t(252, 285, 215, 163)] = "ज्", ut[t(19, 72, 199, 55)] = "ज्र", ut.altgrShift = t(196, 206, 146, 156), ut[e(544, 507)] = 3, ut.hand = e(263, 396), ut[e(284, 390)] = "T";
const lt = {};
lt[e(377, 472)] = t(180, 147, 252, 137), lt[t(148, 228, 72, 111)] = "ल", lt[t(204, 78, 134, 163)] = "ल्", lt[e(535, 490)] = e(472, 435), lt[e(667, 631)] = t(187, 92, 122, 142), lt[t(105, 150, 216, 72)] = 4, lt[e(487, 594)] = "right", lt[t(32, -88, 19, -45)] = "Y";
const dt = {};
dt[e(335, 472)] = "KeyU", dt.normal = "न", dt.shift = "न्", dt.altgr = "फ़", dt[t(289, 56, 45, 196)] = e(561, 639), dt[t(186, 77, -13, 72)] = 4, dt[e(727, 594)] = e(722, 582), dt[e(340, 390)] = "U";
const ht = {};
ht[e(476, 472)] = e(286, 414), ht[e(468, 546)] = "प", ht[t(282, 279, 291, 163)] = "प्", ht.altgr = "फ", ht.altgrShift = e(625, 500), ht.finger = 5, ht.hand = e(462, 582), ht[e(454, 390)] = "I";
const gt = {};
gt[t(-20, -68, -29, 37)] = e(475, 606), gt.normal = "व", gt[t(214, 86, 77, 163)] = "व्", gt[t(18, -71, 100, 55)] = e(671, 564), gt[e(621, 631)] = t(-9, 38, 90, 1), gt.finger = 6, gt[e(721, 594)] = t(141, 126, 59, 147), gt[t(-16, 20, -20, -45)] = "O";
const pt = {};
pt.key = t(6, 57, -37, 30), pt[e(543, 546)] = "च", pt.shift = "च्", pt.altgr = "श", pt.altgrShift = "ढ़", pt[e(649, 507)] = 7, pt.hand = t(257, 241, 295, 147), pt[t(26, -38, -173, -45)] = "P";
const mt = {};
mt.key = t(-61, -55, -104, -73) + "t", mt.normal = "ख्", mt[t(313, 244, 241, 163)] = e(736, 620), mt.altgr = "ख", mt[e(579, 631)] = "क्ष", mt[e(639, 507)] = 7, mt[t(22, 255, 242, 159)] = e(701, 582), mt[e(503, 390)] = "[";
const bt = {};
bt.key = e(490, 361) + "ht", bt[t(235, 0, 218, 111)] = ",", bt[t(126, 138, 207, 163)] = e(553, 584), bt[e(537, 490)] = t(118, 10, -122, -10), bt[t(322, 332, 239, 196)] = e(529, 491), bt.finger = 7, bt.hand = t(72, 137, 14, 147), bt[t(105, -6, -41, -45)] = "]";
const yt = {};
yt[e(617, 472)] = "Backslash", yt.normal = "(", yt[e(483, 598)] = ")", yt.altgr = "ऽ", yt[t(206, 165, 155, 196)] = "ॐ", yt[e(459, 507)] = 7, yt[t(254, 22, 284, 159)] = e(647, 582), yt.label = "\\";
const _t = {};
_t[t(-27, 150, -23, 37)] = e(543, 566), _t[e(664, 546)] = "", _t[e(750, 598)] = "", _t.altgr = "", _t.altgrShift = "", _t[t(-50, 141, 23, 72)] = 0, _t[t(141, 209, 168, 159)] = e(257, 396), _t[t(-70, -25, -35, -45)] = e(603, 558);
const kt = {};
kt[e(411, 472)] = t(204, 93, 138, 122), kt[t(93, 175, 233, 111)] = "ं", kt.shift = "ा", kt[e(525, 490)] = e(503, 428), kt.altgrShift = "ख़", kt[e(475, 507)] = 0, kt[e(701, 594)] = e(497, 396), kt[e(527, 390)] = "A";
const At = {};
At[e(573, 472)] = t(169, 77, 147, 110), At[t(-28, 185, 256, 111)] = "े", At[e(568, 598)] = "ै", At[e(618, 490)] = "भ", At[t(279, 203, 146, 196)] = t(-1, -180, 65, -60), At.finger = 1, At[e(488, 594)] = "left", At[e(292, 390)] = "S";
const wt = {};
wt.key = "KeyD", wt[t(0, 154, 221, 111)] = "क", wt[e(649, 598)] = "क्", wt[t(123, 47, 57, 55)] = "ध", wt[t(127, 56, 226, 196)] = t(-211, -223, -59, -88), wt.finger = 2, wt[t(154, 82, 259, 159)] = t(-138, -22, -73, -39), wt[t(100, -61, 61, -45)] = "D";
const Mt = {};
Mt[t(-112, 165, -70, 37)] = t(161, 322, 127, 179), Mt.normal = "ि", Mt[t(175, 270, 64, 163)] = "थ्", Mt[t(78, 78, 195, 55)] = "य्", Mt.altgrShift = "थ", Mt[t(92, 119, 52, 72)] = 3, Mt.hand = t(-157, 59, 87, -39), Mt[e(519, 390)] = "F";
const Ct = {};
Ct[t(-59, 54, 60, 37)] = "KeyG", Ct.normal = "ह", Ct[e(737, 598)] = "ळ", Ct[e(582, 490)] = "घ", Ct[e(727, 631)] = t(195, 60, 133, 70), Ct[e(363, 507)] = 3, Ct[e(548, 594)] = t(0, 5, -107, -39), Ct[t(-135, -97, -168, -45)] = "G";
const St = {};
St[t(3, -6, -42, 37)] = "KeyH", St[e(682, 546)] = "ी", St[e(619, 598)] = "भ्", St[t(-69, -76, -83, 55)] = "ीं", St[e(516, 631)] = t(43, 21, -32, -71), St[e(540, 507)] = 4, St.hand = t(169, 239, 205, 147), St[e(519, 390)] = "H";
const Rt = {};
Rt[e(525, 472)] = e(556, 617), Rt[e(508, 546)] = "र", Rt.shift = e(404, 387), Rt[t(-85, 48, 181, 55)] = e(389, 355), Rt[e(601, 631)] = "श्", Rt[e(605, 507)] = 4, Rt[e(585, 594)] = t(147, 298, 179, 147), Rt[t(94, -19, -173, -45)] = "J";
const Wt = {};
Wt[t(112, 21, 128, 37)] = e(431, 349), Wt[e(551, 546)] = "ा", Wt[e(657, 598)] = t(141, -13, 40, 87), Wt[e(551, 490)] = "्य", Wt.altgrShift = e(594, 648), Wt[e(356, 507)] = 5, Wt.hand = e(690, 582), Wt.label = "K";
const Tt = {};
Tt[e(430, 472)] = e(433, 446), Tt[t(110, 114, 35, 111)] = "स", Tt.shift = "स्", Tt[e(410, 490)] = e(599, 534), Tt[t(223, 52, 48, 196)] = t(-212, 37, -93, -62), Tt[e(517, 507)] = 6, Tt[t(63, 26, 241, 159)] = t(286, 274, 128, 147), Tt[e(366, 390)] = "L";
const vt = {};
vt[e(549, 472)] = t(148, 22, -82, 69), vt[t(149, 17, 168, 111)] = "य", vt[e(681, 598)] = "रू", vt.altgr = ";", vt[t(83, 305, 101, 196)] = t(-43, -96, -167, -49), vt[t(152, 15, 11, 72)] = 7, vt[t(158, 117, 77, 159)] = "right", vt[e(251, 390)] = ";";
const Et = {};
Et[t(93, 106, -114, 37)] = t(54, -2, -129, -57), Et[t(-21, 115, -21, 111)] = "श्", Et[t(270, 238, 48, 163)] = "ष्", Et.altgr = "श", Et.altgrShift = "ष", Et[t(168, -58, 193, 72)] = 7, Et[t(96, 111, 47, 159)] = t(155, 69, 255, 147), Et[e(304, 390)] = "'";
const Lt = {};
Lt[t(65, 96, 29, 37)] = e(527, 418), Lt[e(407, 546)] = "", Lt.shift = "", Lt[t(40, -84, -66, 55)] = "", Lt[e(777, 631)] = "", Lt.finger = 7, Lt[e(727, 594)] = t(5, 162, 105, 147), Lt.label = "Enter";
const or = {};
or[e(604, 472)] = "ShiftLeft", or[e(491, 546)] = "", or.shift = "", or[e(529, 490)] = "", or[e(682, 631)] = "", or[t(-8, -30, 188, 72)] = 0;

function t(x, n, r, c) { return E0(c - -490) } or[t(37, 93, 242, 159)] = t(-177, -42, -90, -39), or[t(-121, -156, 98, -45)] = "Shift";
const Pt = {};
Pt[e(508, 472)] = e(299, 421), Pt[e(684, 546)] = "्र", Pt[t(159, 38, 133, 163)] = "र्", Pt.altgr = "ो", Pt[e(630, 631)] = "ौ", Pt[t(-13, 203, 82, 72)] = 0, Pt[e(529, 594)] = e(544, 396), Pt[e(378, 390)] = "Z";
const It = {};
It.key = "KeyX", It[t(-17, -39, 86, 111)] = "ग", It[e(610, 598)] = "ग्", It[e(599, 490)] = e(500, 478), It[t(292, 81, 141, 196)] = "ग़", It[t(41, 214, 127, 72)] = 1, It[t(130, 215, 219, 159)] = "left", It[t(58, -137, -85, -45)] = "X";
const qt = {};
qt[t(94, -86, -25, 37)] = e(301, 440), qt.normal = "ब", qt[t(274, 272, 79, 163)] = "ब्", qt[t(62, -93, 59, 55)] = "ड़", qt[e(777, 631)] = "ज़", qt[t(151, 80, 38, 72)] = 2, qt[t(144, 260, 35, 159)] = "left", qt[t(-24, -105, 76, -45)] = "C";
const Ot = {};
Ot[e(475, 472)] = e(438, 370), Ot[t(-41, 10, 203, 111)] = "अ", Ot[e(623, 598)] = "ट", Ot[t(9, -92, -9, 55)] = "ट्", Ot[t(251, 158, 305, 196)] = "ट्ट", Ot[t(13, 69, 197, 72)] = 3, Ot[t(22, 192, 104, 159)] = t(-80, 50, 43, -39), Ot[t(9, 10, -132, -45)] = "V";
const Nt = {};
Nt[t(-101, 98, -54, 37)] = e(717, 615), Nt[e(609, 546)] = "इ", Nt[t(271, 100, 35, 163)] = "ठ", Nt[t(155, 124, 47, 55)] = "ई", Nt.altgrShift = "ईं", Nt[t(38, 23, 39, 72)] = 3, Nt[t(194, 135, 189, 159)] = t(-45, -181, -155, -39), Nt.label = "B";
const Dt = {};
Dt.key = e(612, 581), Dt[t(-8, 209, 77, 111)] = "द", Dt.shift = "छ", Dt.altgr = "ण", Dt[t(121, 241, 214, 196)] = e(300, 356), Dt.finger = 4, Dt[t(121, 19, 102, 159)] = e(493, 582), Dt[e(465, 390)] = "N";
const Kt = {};
Kt[t(-44, -15, 178, 37)] = "KeyM", Kt[e(501, 546)] = "उ", Kt[e(669, 598)] = "ड", Kt.altgr = "ऊ", Kt[t(320, 156, 260, 196)] = "ड्ड", Kt[t(85, -28, -24, 72)] = 4, Kt[e(460, 594)] = "right", Kt.label = "M";
const Bt = {};
Bt[e(456, 472)] = "Comma", Bt.normal = "ए", Bt.shift = "ढ", Bt[t(-93, -27, 198, 55)] = "ँ", Bt[t(337, 144, 193, 196)] = t(42, 209, -30, 73), Bt[t(-73, 98, 168, 72)] = 5, Bt.hand = t(85, 146, 61, 147), Bt[e(438, 390)] = ",";
const Ht = {};
Ht[t(-9, 50, 133, 37)] = t(311, 42, 173, 194), Ht[e(452, 546)] = "ण्", Ht[e(649, 598)] = "झ", Ht[t(-51, 41, 58, 55)] = ".", Ht[t(175, 252, 105, 196)] = "झ्", Ht[t(-62, -13, 82, 72)] = 6, Ht[t(73, 236, 170, 159)] = t(234, 294, 123, 147), Ht.label = ".";
const Ft = {};
Ft[e(429, 472)] = e(667, 622), Ft.normal = "ध्", Ft[t(71, 107, 272, 163)] = "घ्", Ft[e(606, 490)] = "/", Ft[e(758, 631)] = "?", Ft[t(137, 173, 146, 72)] = 7, Ft[t(300, 71, 247, 159)] = t(233, 69, 261, 147), Ft[e(471, 390)] = "/";
const ir = {};
ir[e(372, 472)] = t(67, -64, 99, 35), ir[t(234, 191, 66, 111)] = "", ir[e(468, 598)] = "";

function e(x, n, r, c) { return E0(n - -55) } ir[t(-39, 157, 203, 55)] = "", ir[e(566, 631)] = "", ir.finger = 7, ir.hand = t(150, 156, 114, 147), ir[t(93, -195, -58, -45)] = t(69, -92, 159, 14);
const jt = {};
jt[e(447, 472)] = "ControlLeft", jt[e(648, 546)] = "", jt.shift = "", jt[t(-33, 67, -92, 55)] = "", jt[e(495, 631)] = "", jt[e(592, 507)] = 0, jt.hand = t(2, -130, 28, -39), jt[e(390, 390)] = "Ctrl";
const $t = {};
$t[t(140, -113, 188, 37)] = "AltLeft", $t.normal = "", $t[t(21, 116, 300, 163)] = "", $t.altgr = "", $t[e(683, 631)] = "", $t[t(-73, -31, 200, 72)] = 0, $t[t(176, 121, 116, 159)] = e(415, 396), $t.label = "Alt";
const Ut = {};
Ut[t(140, -14, -51, 37)] = e(403, 354), Ut[e(450, 546)] = " ", Ut[e(494, 598)] = " ", Ut[e(414, 490)] = " ", Ut[e(597, 631)] = " ", Ut[t(60, 77, 120, 72)] = 4, Ut[e(677, 594)] = "left", Ut[t(-71, -197, -16, -45)] = e(474, 354);
const Gt = {};
Gt.key = "AltRight", Gt[e(696, 546)] = "", Gt.shift = "", Gt[t(195, 187, 74, 55)] = "", Gt[t(195, 145, 176, 196)] = "", Gt[e(458, 507)] = 7, Gt[e(716, 594)] = "right", Gt.label = "Alt";
const Yt = {};
Yt[e(478, 472)] = e(419, 359) + "ht", Yt[t(15, 205, 180, 111)] = "", Yt.shift = "", Yt[e(358, 490)] = "", Yt[e(509, 631)] = "", Yt[t(180, 22, 182, 72)] = 7, Yt.hand = t(85, 22, 297, 147), Yt[e(516, 390)] = e(504, 410);
const jr = {};
jr[e(480, 469)] = e(497, 422) + t(156, -108, -84, 4), jr[e(277, 389) + "n"] = t(192, 236, -10, 120) + e(359, 437) + "riter layo" + e(490, 493) + t(96, 185, 170, 76) + e(547, 499) + "t", jr.modifiers = Hs, jr[e(548, 575)] = [
  [G0, Y0, z0, J0, V0, X0, Z0, Q0, tt, et, xt, nt, rt, st],
  [ct, at, ot, it, ft, ut, lt, dt, ht, gt, pt, mt, bt, yt],
  [_t, kt, At, wt, Mt, Ct, St, Rt, Wt, Tt, vt, Et, Lt],
  [or, Pt, It, qt, Ot, Nt, Dt, Kt, Bt, Ht, Ft, ir],
  [jt, $t, Ut, Gt, Yt]
];
const ls = jr,
  Fs = {};
Fs.shift = [t(199, 89, 36, 178), e(359, 470)], Fs.altgr = [];
const zt = {};
zt.key = e(399, 429), zt[e(569, 546)] = "", zt.shift = "", zt.altgr = "", zt[e(714, 631)] = "", zt.finger = 0, zt.hand = e(505, 396), zt[e(518, 390)] = "`";
const Jt = {};
Jt.key = "Digit1", Jt[e(581, 546)] = "1", Jt[e(524, 598)] = "ऍ", Jt[e(426, 490)] = "", Jt.altgrShift = "", Jt.finger = 0, Jt[t(186, 58, 13, 159)] = e(460, 396), Jt.label = "1";
const Vt = {};
Vt.key = t(58, 158, 147, 47), Vt[e(567, 546)] = "2", Vt.shift = "ॅ", Vt[t(-11, -75, 145, 55)] = "", Vt[t(61, 274, 164, 196)] = "", Vt.finger = 1, Vt[t(225, 239, 203, 159)] = e(308, 396), Vt.label = "2";
const Xt = {};
Xt.key = e(685, 553), Xt[t(-34, 121, -12, 111)] = "3", Xt[e(462, 598)] = "्र", Xt[t(-96, 176, 56, 55)] = "", Xt[e(578, 631)] = "", Xt[t(92, 115, -35, 72)] = 2, Xt.hand = "left", Xt.label = "3";
const Zt = {};
Zt[t(-17, -111, -98, 37)] = e(487, 625), Zt[e(480, 546)] = "4", Zt[e(575, 598)] = "र्", Zt[t(144, 27, 147, 55)] = "", Zt[e(555, 631)] = "", Zt[t(-42, 52, -22, 72)] = 3, Zt[e(725, 594)] = t(82, 53, -102, -39), Zt[t(-177, -131, -66, -45)] = "4";
const Qt = {};
Qt[e(327, 472)] = t(58, -43, 34, -68), Qt[t(118, 80, 61, 111)] = "5", Qt[t(42, 177, 15, 163)] = e(468, 522), Qt[e(372, 490)] = "", Qt[t(69, 143, 173, 196)] = "", Qt[t(212, -48, 167, 72)] = 3, Qt.hand = t(50, -118, -85, -39), Qt[e(411, 390)] = "5";
const te = {};
te.key = "Digit6", te.normal = "6", te[e(725, 598)] = t(-8, 39, -9, 143), te.altgr = "", te.altgrShift = "", te.finger = 4, te[e(443, 594)] = e(727, 582), te[e(354, 390)] = "6";
const ee = {};
ee[e(358, 472)] = t(46, -78, -178, -87), ee.normal = "7", ee[e(609, 598)] = "क्ष", ee[e(567, 490)] = "", ee[e(671, 631)] = "", ee.finger = 4, ee[e(531, 594)] = "right", ee[t(-118, -191, -63, -45)] = "7";
const xe = {};
xe.key = e(386, 451), xe[t(57, 73, 168, 111)] = "8", xe[e(570, 598)] = e(272, 387), xe.altgr = "", xe[t(228, 197, 318, 196)] = "", xe[t(174, 54, 149, 72)] = 5, xe[e(653, 594)] = "right", xe[t(-79, -171, 59, -45)] = "8";
const ne = {};
ne.key = e(485, 438), ne.normal = "9", ne.shift = "(", ne[e(607, 490)] = "", ne[t(337, 83, 227, 196)] = "", ne.finger = 6, ne.hand = e(684, 582), ne[e(422, 390)] = "9";
const re = {};
re.key = "Digit0", re[e(654, 546)] = "0", re.shift = ")", re[e(402, 490)] = "", re[t(117, 328, 202, 196)] = "", re[t(30, 138, 19, 72)] = 7, re[e(553, 594)] = t(170, 253, 229, 147), re[t(-123, 37, 21, -45)] = "0";
const se = {};
se[t(54, 16, -31, 37)] = "Minus", se.normal = "-", se[t(180, 253, 260, 163)] = "ः", se[t(-28, -30, -26, 55)] = "", se[e(605, 631)] = "", se[e(561, 507)] = 7, se[e(553, 594)] = e(519, 582), se[e(445, 390)] = "-";
const ce = {};
ce[e(476, 472)] = e(368, 460), ce[e(611, 546)] = "ृ", ce.shift = "ऋ", ce[t(-28, 197, -26, 55)] = "", ce[t(126, 228, 50, 196)] = "", ce.finger = 7, ce[t(274, 306, 40, 159)] = t(182, 241, 55, 147), ce[t(-25, -101, -107, -45)] = "=";
const ae = {};
ae[t(54, 138, 104, 37)] = t(280, 16, 156, 166), ae[t(35, 166, 154, 111)] = "", ae[e(479, 598)] = "", ae[t(156, 47, 151, 55)] = "", ae[e(502, 631)] = "", ae[e(596, 507)] = 7, ae[t(264, 191, 191, 159)] = e(633, 582), ae.label = t(193, 258, 310, 166);
const oe = {};
oe.key = t(203, 91, 163, 158), oe[t(214, 223, -17, 111)] = "", oe.shift = "", oe[t(-50, 34, 190, 55)] = "", oe[e(759, 631)] = "", oe.finger = 0, oe[t(116, 18, 98, 159)] = t(-167, 59, -134, -39), oe[t(10, 48, -68, -45)] = e(723, 593);
const ie = {};
ie[t(149, 162, -75, 37)] = "KeyQ", ie.normal = "ौ", ie[e(524, 598)] = "औ", ie[e(584, 490)] = "", ie[t(133, 141, 235, 196)] = "", ie[t(185, 127, 164, 72)] = 0, ie[t(137, 149, 29, 159)] = e(450, 396), ie[e(319, 390)] = "Q";
const fe = {};
fe[e(622, 472)] = e(593, 486), fe.normal = "ै", fe[t(212, 198, 90, 163)] = "ऐ", fe[e(454, 490)] = "", fe[t(329, 216, 308, 196)] = "", fe[t(6, -17, -39, 72)] = 1, fe[t(276, 298, 221, 159)] = e(418, 396), fe[e(458, 390)] = "W";
const ue = {};
ue.key = t(10, 63, 8, 117), ue[t(245, 242, 253, 111)] = "ा", ue[e(584, 598)] = "आ", ue[t(190, -38, 71, 55)] = "", ue[t(94, 72, 182, 196)] = "", ue.finger = 2, ue[t(46, 73, 266, 159)] = "left", ue.label = "E";
const le = {};
le.key = e(480, 431), le.normal = "ी", le.shift = "ई", le[t(57, 59, 60, 55)] = "", le.altgrShift = "", le[t(53, -30, 17, 72)] = 3, le[e(572, 594)] = t(-2, 62, 89, -39), le[t(-100, 89, -18, -45)] = "R";
const de = {};
de[e(480, 472)] = "KeyT", de[t(133, 118, 18, 111)] = "ू", de[t(44, 113, 103, 163)] = "ऊ", de[t(-23, 112, 142, 55)] = "", de[t(174, 326, 297, 196)] = "", de.finger = 3, de[e(710, 594)] = "left", de[e(318, 390)] = "T";
const he = {};
he[t(108, 157, 15, 37)] = t(49, 231, 172, 137), he[t(133, 45, 36, 111)] = "ब", he[t(277, 241, 65, 163)] = "भ", he[e(386, 490)] = "", he[e(726, 631)] = "", he[e(596, 507)] = 4, he[e(531, 594)] = e(645, 582), he.label = "Y";
const ge = {};
ge.key = "KeyU", ge[t(-23, 8, 5, 111)] = "ह", ge[e(673, 598)] = "ङ", ge[t(200, 143, -21, 55)] = "", ge[e(572, 631)] = "", ge[t(48, 182, 130, 72)] = 4, ge.hand = "right", ge.label = "U";
const pe = {};
pe[t(-38, 188, -88, 37)] = e(436, 414), pe[t(-5, 39, 19, 111)] = "ग", pe[t(289, 72, 106, 163)] = "घ", pe[e(398, 490)] = "", pe[t(188, 84, 229, 196)] = "", pe[e(422, 507)] = 5, pe[t(162, 38, 47, 159)] = t(134, 77, 263, 147), pe.label = "I";
const me = {};
me[e(435, 472)] = t(101, 76, 240, 171), me[e(537, 546)] = "द", me[t(140, 143, 199, 163)] = "ध", me[t(-19, 0, -36, 55)] = "", me[t(142, 215, 280, 196)] = "", me[t(43, 68, 173, 72)] = 6, me.hand = "right", me.label = "O";
const be = {};
be[t(-18, 180, 38, 37)] = e(330, 465), be[t(114, 72, 72, 111)] = "ज", be[e(543, 598)] = "झ", be[t(175, -14, 136, 55)] = "", be[t(272, 142, 261, 196)] = "", be[e(580, 507)] = 7, be[t(122, 183, 255, 159)] = e(615, 582), be[t(-144, -159, 21, -45)] = "P";
const ye = {};
ye[e(354, 472)] = "BracketLeft", ye[t(-1, 147, 111, 111)] = "ड", ye[t(85, 209, 135, 163)] = "ढ", ye.altgr = "", ye[e(637, 631)] = "", ye.finger = 7, ye[t(22, 164, 189, 159)] = t(271, 58, 164, 147), ye[e(252, 390)] = "[";
const _e = {};
_e[t(-45, -42, -34, 37)] = "BracketRight", _e[e(592, 546)] = "़", _e[e(506, 598)] = "ञ", _e[t(155, -46, -9, 55)] = "", _e[e(519, 631)] = "", _e[e(503, 507)] = 7, _e[e(630, 594)] = e(653, 582), _e[e(401, 390)] = "]";
const ke = {};
ke.key = t(96, 102, 111, 165), ke.normal = "ॉ", ke[e(650, 598)] = "ऑ", ke[t(-33, 10, 166, 55)] = "", ke.altgrShift = "", ke.finger = 7, ke[t(99, 219, 24, 159)] = e(510, 582), ke.label = "\\";
const Ae = {};
Ae[t(120, 70, 24, 37)] = t(198, 73, 55, 131), Ae[e(639, 546)] = "", Ae.shift = "", Ae[e(518, 490)] = "", Ae.altgrShift = "", Ae[t(-53, 51, 218, 72)] = 0, Ae[e(626, 594)] = "left", Ae[t(-32, 78, 13, -45)] = e(686, 558);
const we = {};
we[t(33, 6, 154, 37)] = t(104, 130, 187, 122), we[t(183, 40, 176, 111)] = "ो", we[t(282, 284, 154, 163)] = "ओ", we[e(367, 490)] = "", we[e(600, 631)] = "", we.finger = 0, we.hand = "left", we[e(327, 390)] = "A";
const Me = {};
Me[e(382, 472)] = "KeyS", Me[t(73, 59, 191, 111)] = "े", Me.shift = "ए", Me[t(-80, 166, 60, 55)] = "", Me[t(84, 254, 182, 196)] = "", Me[t(105, 48, 163, 72)] = 1, Me[e(736, 594)] = "left", Me[t(-192, -81, 38, -45)] = "S";
const Ce = {};
Ce[e(326, 472)] = e(682, 609), Ce[e(640, 546)] = "्", Ce[t(193, 293, 107, 163)] = "अ", Ce[e(364, 490)] = "", Ce[e(727, 631)] = "", Ce[e(414, 507)] = 2, Ce[t(139, 32, 221, 159)] = "left", Ce.label = "D";
const Se = {};
Se[e(549, 472)] = e(591, 614), Se.normal = "ि", Se[t(41, 112, 131, 163)] = "इ", Se.altgr = "", Se[e(587, 631)] = "", Se.finger = 3, Se[e(535, 594)] = "left", Se[e(369, 390)] = "F";
const Re = {};
Re.key = t(-46, 66, -50, 63), Re[e(419, 546)] = "ु", Re[t(254, 156, 57, 163)] = "उ", Re[t(-65, -34, 136, 55)] = "", Re[t(263, 327, 222, 196)] = "", Re[e(520, 507)] = 3, Re[e(556, 594)] = "left", Re[e(245, 390)] = "G";
const We = {};
We[e(439, 472)] = t(116, 67, 117, 27), We[t(-4, 37, 80, 111)] = "प", We[t(165, 86, 159, 163)] = "फ", We.altgr = "", We[t(247, 160, 134, 196)] = "", We[e(457, 507)] = 4, We[t(272, 206, 307, 159)] = e(652, 582), We.label = "H";
const Te = {};
Te.key = t(129, 194, 272, 182), Te[e(693, 546)] = "र", Te[e(659, 598)] = "ऱ", Te[t(111, 22, 109, 55)] = "", Te[t(327, 331, 66, 196)] = "", Te[e(489, 507)] = 4, Te[e(639, 594)] = "right", Te.label = "J";
const ve = {};
ve[t(179, 166, -9, 37)] = t(-233, -213, -215, -86), ve[e(670, 546)] = "क", ve[e(494, 598)] = "ख", ve[e(622, 490)] = "", ve[e(491, 631)] = "", ve[e(425, 507)] = 5, ve[t(51, 52, 298, 159)] = "right", ve[e(502, 390)] = "K";
const Ee = {};
Ee[t(106, -3, 143, 37)] = t(92, 109, -35, 11), Ee[t(204, 132, 29, 111)] = "त", Ee[t(92, 182, 52, 163)] = "थ", Ee[e(605, 490)] = "", Ee[t(124, 70, 144, 196)] = "", Ee[e(405, 507)] = 6, Ee[e(705, 594)] = "right", Ee.label = "L";
const Le = {};
Le[t(70, -3, 101, 37)] = t(3, 188, 146, 69), Le[e(601, 546)] = "च", Le.shift = "छ", Le[t(107, -58, -80, 55)] = "", Le[e(667, 631)] = "", Le[e(578, 507)] = 7, Le[t(305, 149, 83, 159)] = t(125, 115, 107, 147), Le[t(-35, -67, -33, -45)] = ";";
const Pe = {};
Pe[t(166, 30, 49, 37)] = "Quote", Pe[e(533, 546)] = "ट", Pe.shift = "ठ", Pe[t(110, 23, -30, 55)] = "", Pe.altgrShift = "", Pe[e(606, 507)] = 7, Pe[t(229, 242, 9, 159)] = e(594, 582), Pe[t(23, -107, 4, -45)] = "'";
const Ie = {};
Ie[e(468, 472)] = e(394, 418), Ie[e(510, 546)] = "", Ie[t(84, 244, 68, 163)] = "", Ie[e(617, 490)] = "", Ie[t(256, 255, 281, 196)] = "", Ie[t(56, 57, -71, 72)] = 7, Ie.hand = "right", Ie[e(335, 390)] = t(24, -16, 36, -17);
const qe = {};
qe[e(551, 472)] = e(569, 613), qe[e(493, 546)] = "", qe[t(135, 315, 211, 163)] = "", qe.altgr = "", qe.altgrShift = "", qe[t(70, 210, -60, 72)] = 0, qe.hand = t(22, -19, -88, -39), qe[e(529, 390)] = e(448, 449);
const Oe = {};
Oe[e(369, 472)] = t(95, 86, -49, -14), Oe.normal = "", Oe.shift = "", Oe[e(573, 490)] = "", Oe[e(755, 631)] = "", Oe[t(7, 210, 216, 72)] = 0, Oe[t(303, 223, 154, 159)] = e(255, 396), Oe[e(420, 390)] = "Z";
const Ne = {};
Ne[e(555, 472)] = "KeyX", Ne[t(170, 197, 150, 111)] = "ं", Ne[e(629, 598)] = "ँ", Ne[e(346, 490)] = "", Ne[t(235, 79, 205, 196)] = "", Ne.finger = 1, Ne[e(640, 594)] = t(-164, 75, 3, -39), Ne[t(-27, 57, -144, -45)] = "X";
const De = {};
De[e(541, 472)] = e(506, 440), De.normal = "म", De[e(715, 598)] = "ण", De[e(489, 490)] = "", De[e(701, 631)] = "", De[t(112, 154, 223, 72)] = 2, De.hand = "left", De[t(-117, 47, -91, -45)] = "C";
const Ke = {};
Ke[e(332, 472)] = t(58, -125, -75, -65), Ke[e(608, 546)] = "न", Ke[t(203, 239, 137, 163)] = "", Ke[t(8, 169, 59, 55)] = "", Ke[e(648, 631)] = "", Ke[e(413, 507)] = 3, Ke[e(736, 594)] = t(-176, 28, -186, -39), Ke[e(471, 390)] = "V";
const Be = {};
Be[e(342, 472)] = "KeyB", Be[t(-24, 248, -25, 111)] = "व", Be[t(64, 206, 264, 163)] = "", Be.altgr = "", Be[e(766, 631)] = "", Be.finger = 3, Be[e(598, 594)] = "left", Be[e(343, 390)] = "B";
const He = {};
He.key = t(150, 203, 78, 146), He[t(151, 242, 101, 111)] = "ल", He[e(683, 598)] = "ळ", He[t(-31, 190, -49, 55)] = "", He.altgrShift = "", He.finger = 4, He[t(37, 113, 256, 159)] = t(37, 281, 297, 147), He[e(373, 390)] = "N";
const Fe = {};
Fe[e(620, 472)] = t(159, 34, -85, 18), Fe[t(0, 53, 117, 111)] = "स", Fe[e(521, 598)] = "श", Fe[t(71, -64, 169, 55)] = "", Fe[t(58, 86, 68, 196)] = "", Fe[t(40, -16, 174, 72)] = 4, Fe[t(134, 28, 287, 159)] = e(597, 582), Fe[e(369, 390)] = "M";
const je = {};
je[t(174, 46, 120, 37)] = e(602, 644), je[e(631, 546)] = ",", je[e(646, 598)] = "ष", je[t(172, 64, 136, 55)] = "", je[t(174, 275, 103, 196)] = "", je[e(512, 507)] = 5, je[e(535, 594)] = t(57, 29, 25, 147), je[e(468, 390)] = ",";
const $e = {};
$e[t(-81, -69, -67, 37)] = "Period", $e[t(45, 1, 241, 111)] = ".", $e[t(124, 265, 81, 163)] = "।", $e[e(494, 490)] = "", $e[t(177, 62, 301, 196)] = "", $e.finger = 6, $e[e(493, 594)] = t(66, 160, 287, 147), $e.label = ".";
const Ue = {};
Ue[e(388, 472)] = "Slash", Ue[t(-3, 144, 193, 111)] = "य", Ue.shift = "य़", Ue[e(378, 490)] = "", Ue[e(731, 631)] = "", Ue[t(-79, -31, 42, 72)] = 7, Ue[t(204, 289, 203, 159)] = "right", Ue[t(59, -172, 88, -45)] = "/";
const Ge = {};
Ge[e(446, 472)] = "ShiftRight", Ge[t(103, 222, -5, 111)] = "", Ge[t(147, 186, 189, 163)] = "", Ge.altgr = "", Ge[e(481, 631)] = "", Ge[e(486, 507)] = 7, Ge[e(584, 594)] = e(503, 582), Ge[e(534, 390)] = "Shift";
const Ye = {};
Ye[e(386, 472)] = "ControlLeft", Ye[e(565, 546)] = "", Ye.shift = "", Ye[e(487, 490)] = "", Ye[e(578, 631)] = "", Ye.finger = 0, Ye[e(650, 594)] = "left", Ye[e(302, 390)] = t(-75, 96, -175, -25);
const ze = {};
ze.key = "AltLeft", ze[e(575, 546)] = "", ze.shift = "", ze.altgr = "", ze[e(600, 631)] = "", ze[e(406, 507)] = 0, ze[t(125, 91, 306, 159)] = e(312, 396), ze[t(-53, -82, -156, -45)] = e(235, 357);
const Je = {};
Je[t(37, 177, 68, 37)] = "Space", Je[t(-12, 55, 235, 111)] = " ", Je[e(645, 598)] = " ", Je.altgr = "", Je.altgrShift = "", Je[t(-12, -29, 3, 72)] = 4, Je[t(181, 81, 127, 159)] = e(315, 396), Je[t(-182, 24, -31, -45)] = "Space";
const Ve = {};
Ve.key = "AltRight", Ve[t(114, 88, 192, 111)] = "", Ve[e(700, 598)] = "", Ve[t(137, 133, -86, 55)] = "", Ve[t(49, 225, 76, 196)] = "", Ve[t(153, -39, 139, 72)] = 7, Ve.hand = "right", Ve[t(101, -173, -23, -45)] = "Alt";
const Xe = {};
Xe.key = "ControlRight", Xe.normal = "", Xe[t(140, 117, 94, 163)] = "", Xe[t(4, 111, -23, 55)] = "", Xe[e(480, 631)] = "", Xe[t(210, 93, 189, 72)] = 7, Xe.hand = "right", Xe[t(-125, 15, -42, -45)] = "Ctrl";
const $r = {};
$r.name = t(128, 122, 302, 197), $r[e(470, 389) + "n"] = t(255, 87, 202, 162) + t(183, 132, 147, 40) + t(-107, -30, 28, -2) + t(54, 7, 266, 139) + t(249, 225, 40, 153) + e(269, 401), $r[e(490, 618)] = Fs, $r.rows = [
  [zt, Jt, Vt, Xt, Zt, Qt, te, ee, xe, ne, re, se, ce, ae],
  [oe, ie, fe, ue, le, de, he, ge, pe, me, be, ye, _e, ke],
  [Ae, we, Me, Ce, Se, Re, We, Te, ve, Ee, Le, Pe, Ie],
  [qe, Oe, Ne, De, Ke, Be, He, Fe, je, $e, Ue, Ge],
  [Ye, ze, Je, Ve, Xe]
];
const ca = $r;
new Map(ls[e(608, 575)][e(578, 483)]()[e(319, 406)](x => [x.key, x]));

function E0(x, n) { x = x - (283 * -5 + -8669 + 10486); const r = ds(); let c = r[x]; if (E0.fgaNZm === void 0) { var s = function(o) { const u = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/="; let l = "",
        h = "",
        A = l + s; for (let S = 0, C, M, d = 0; M = o.charAt(d++); ~M && (C = S % 4 ? C * 64 + M : M, S++ % 4) ? l += A.charCodeAt(d + 10) - 10 !== 0 ? String.fromCharCode(255 & C >> (-2 * S & 6)) : S : 0) M = u.indexOf(M); for (let S = 0, C = l.length; S < C; S++) h += "%" + ("00" + l.charCodeAt(S).toString(16)).slice(-2); return decodeURIComponent(h) };
    E0.LSjJNn = s, E0.phHrAc = {}, E0.fgaNZm = !0 } const a = r[2 * 4179 + 88 + 2 * -4223],
    i = x + a,
    f = E0.phHrAc[i]; if (f) c = f;
  else { const o = function(u) { this.qgWrzh = u, this.gdKivV = [1, 0, 0], this.ktWnyy = function() { return "newState" }, this.JSOOFA = "\\w+ *\\(\\) *{\\w+ *", this.DnyBeu = `['|"].+['|"];? *}` };
    o.prototype.ehtbdc = function() { const u = new RegExp(this.JSOOFA + this.DnyBeu),
        l = u.test(this.ktWnyy.toString()) ? --this.gdKivV[-5653 + 1 * 8647 + -2993] : --this.gdKivV[-3373 + -3373 * -1]; return this.SyAIaJ(l) }, o.prototype.SyAIaJ = function(u) { return ~u ? this.WVXlBz(this.qgWrzh) : u }, o.prototype.WVXlBz = function(u) { for (let l = -8280 + -10 * -828, h = this.gdKivV.length; l < h; l++) this.gdKivV.push(Math.round(Math.random())), h = this.gdKivV.length; return u(this.gdKivV[-3 * 2417 + 1 * 3331 + -490 * -8]) }, new o(E0).ehtbdc(), c = E0.LSjJNn(c), E0.phHrAc[i] = c } return c } new Map(ca[t(257, 95, 4, 140)][t(78, 102, 150, 48)]()[t(40, -43, 74, -29)](x => [x[t(149, 53, 19, 37)], x]));
const Ur = {};
Ur[t(-108, -91, 17, 34)] = "Remington " + t(-28, -190, 19, -54), Ur.description = t(-31, -95, -49, -66) + e(554, 535) + "yout for H" + e(490, 630) + "de typing", Ur[e(554, 575)] = ls[e(518, 575)], Ur[t(261, 203, 316, 183)] = ls[t(141, 106, 154, 183)];
const aa = Ur;
new Map(aa.rows.flat()[e(348, 406)](x => [x[e(495, 472)], x]));
const js = {};
js.shift = [t(247, 116, 282, 178), t(-13, -47, 65, 35)], js[t(197, -82, 163, 55)] = ["AltRight"];
const Ze = {};
Ze[t(16, 116, 169, 37)] = e(456, 429), Ze[t(89, 44, 88, 111)] = "`", Ze[t(30, 302, 75, 163)] = "~", Ze[e(479, 490)] = "", Ze.altgrShift = "", Ze[t(-16, 12, -16, 72)] = 0, Ze[e(707, 594)] = t(-155, -56, -159, -39), Ze[t(-76, 27, -145, -45)] = "`";
const Qe = {};
Qe[e(441, 472)] = t(-72, 49, 160, 17), Qe[e(451, 546)] = "1", Qe[t(102, 36, 265, 163)] = "!", Qe[e(590, 490)] = "", Qe[e(541, 631)] = "", Qe[e(475, 507)] = 0, Qe.hand = e(531, 396), Qe[e(490, 390)] = "1";
const tx = {};
tx[t(-100, -62, 74, 37)] = e(486, 482), tx[t(182, 212, 24, 111)] = "2", tx[e(457, 598)] = "@", tx[t(-58, -36, 101, 55)] = "", tx[e(666, 631)] = "", tx[t(-37, -76, 4, 72)] = 1, tx[t(179, 269, 218, 159)] = e(271, 396), tx.label = "2";
const ex = {};
ex[t(-24, -62, 123, 37)] = "Digit3", ex[e(683, 546)] = "3", ex.shift = "#", ex[e(532, 490)] = "", ex[t(174, 319, 233, 196)] = "", ex[e(383, 507)] = 2, ex[t(167, 225, 150, 159)] = "left", ex.label = "3";
const xx = {};
xx[e(476, 472)] = t(330, 223, 283, 190), xx[t(-17, 156, 148, 111)] = "4", xx.shift = "$", xx[e(584, 490)] = "", xx[e(514, 631)] = "", xx[e(587, 507)] = 3, xx[t(261, 180, 61, 159)] = t(60, -27, 97, -39), xx[e(400, 390)] = "4";
const nx = {};
nx[t(-42, 63, 28, 37)] = e(278, 367), nx[t(2, 238, 95, 111)] = "5", nx[t(83, 83, 118, 163)] = "%", nx[t(-56, 96, 123, 55)] = "", nx[e(640, 631)] = "", nx.finger = 3, nx[t(198, 278, 51, 159)] = t(-150, -45, 9, -39), nx[e(431, 390)] = "5";
const rx = {};
rx[t(27, -94, -48, 37)] = "Digit6", rx[e(404, 546)] = "6", rx[e(620, 598)] = "^", rx[e(514, 490)] = "", rx[e(579, 631)] = "", rx[t(184, 128, -59, 72)] = 6, rx[t(32, 117, 186, 159)] = t(297, 100, 78, 147), rx.label = "6";
const sx = {};
sx[e(435, 472)] = t(-163, -70, -45, -87), sx[e(581, 546)] = "7", sx[e(510, 598)] = "&", sx[e(359, 490)] = "", sx[e(737, 631)] = "", sx[e(365, 507)] = 6, sx[e(712, 594)] = e(441, 582), sx[e(280, 390)] = "7";
const cx = {};
cx.key = e(376, 451), cx.normal = "8", cx[t(123, 49, 191, 163)] = "*", cx[t(88, 20, 201, 55)] = "", cx[t(61, 137, 120, 196)] = "", cx[e(538, 507)] = 5, cx.hand = t(9, 19, 250, 147), cx[t(-33, 69, -186, -45)] = "8";
const ax = {};
ax[t(-52, 187, -56, 37)] = e(388, 438), ax[t(-35, 253, 176, 111)] = "9", ax[t(129, 65, 192, 163)] = "(", ax.altgr = "", ax[t(153, 96, 117, 196)] = "", ax[t(169, -78, -55, 72)] = 4, ax[t(286, 15, 203, 159)] = t(284, 205, 229, 147), ax.label = "9";
const ox = {};
ox[t(6, -97, 74, 37)] = t(31, 57, 39, -70), ox[t(238, 189, 152, 111)] = "0", ox.shift = ")", ox.altgr = "", ox[t(81, 199, 195, 196)] = "", ox.finger = 4, ox[e(586, 594)] = e(434, 582), ox[e(359, 390)] = "0";
const ix = {};
ix.key = t(-30, -18, -150, -31), ix[t(55, 240, 214, 111)] = "-", ix[e(650, 598)] = "_", ix[e(636, 490)] = "", ix[e(664, 631)] = "", ix[t(219, 127, 12, 72)] = 4, ix.hand = e(691, 582), ix.label = "-";
const fx = {};
fx.key = t(126, 87, -44, 25), fx.normal = "=", fx[t(163, 72, 100, 163)] = "+", fx[e(425, 490)] = "", fx[t(259, 83, 237, 196)] = "", fx[e(356, 507)] = 4, fx.hand = e(643, 582), fx[e(387, 390)] = "=";
const ux = {};
ux.key = t(188, 277, 30, 166), ux[t(63, 210, 230, 111)] = "", ux[t(207, 105, 104, 163)] = "", ux.altgr = "", ux[e(621, 631)] = "", ux[t(83, 215, 84, 72)] = 4, ux[e(635, 594)] = "right", ux[t(85, -74, -184, -45)] = "Backspace";
const lx = {};
lx[t(110, -34, -63, 37)] = e(602, 593), lx.normal = "", lx[e(507, 598)] = "", lx[e(391, 490)] = "", lx[t(229, 328, 193, 196)] = "", lx[e(559, 507)] = 0, lx.hand = "left", lx[t(-32, -146, -50, -45)] = t(112, 168, 133, 158);
const dx = {};
dx[e(354, 472)] = "KeyQ", dx[t(208, 45, -23, 111)] = "q", dx[e(559, 598)] = "Q", dx[e(408, 490)] = "", dx[e(726, 631)] = "", dx[t(1, 33, 36, 72)] = 0, dx[e(742, 594)] = t(74, 95, -8, -39), dx[t(3, 82, -52, -45)] = "Q";
const hx = {};
hx[t(144, -68, 157, 37)] = e(635, 486), hx.normal = "w", hx[e(556, 598)] = "W", hx.altgr = "", hx[t(300, 56, 71, 196)] = "", hx.finger = 1, hx.hand = e(268, 396), hx[e(350, 390)] = "W";
const gx = {};
gx[t(-102, 52, 29, 37)] = e(487, 552), gx.normal = "e", gx[e(590, 598)] = "E", gx.altgr = "", gx[e(724, 631)] = "", gx[t(19, 29, 179, 72)] = 2, gx[t(260, 185, 244, 159)] = t(-151, -136, -71, -39), gx.label = "E";
const px = {};
px[e(561, 472)] = e(433, 431), px[t(84, 154, -26, 111)] = "r", px[e(625, 598)] = "R", px.altgr = "", px[t(111, 222, 141, 196)] = "", px[e(460, 507)] = 3, px[e(740, 594)] = e(318, 396), px[t(-131, 78, 35, -45)] = "R";
const mx = {};
mx.key = t(249, 32, 56, 164), mx[t(9, 196, 218, 111)] = "t", mx.shift = "T", mx[e(396, 490)] = "", mx[e(706, 631)] = "", mx[t(-10, 215, 1, 72)] = 3, mx.hand = t(105, -113, -34, -39), mx.label = "T";
const bx = {};
bx[t(17, 132, -104, 37)] = "KeyY", bx[e(567, 546)] = "y", bx[e(474, 598)] = "Y", bx[e(350, 490)] = "", bx[e(718, 631)] = "", bx[t(-15, 10, 109, 72)] = 6, bx[t(286, 97, 44, 159)] = t(187, 297, 279, 147), bx[t(49, -128, 90, -45)] = "Y";
const yx = {};
yx[t(128, 183, 105, 37)] = t(56, -118, -5, -47), yx.normal = "u", yx.shift = "U", yx.altgr = "", yx[t(46, 132, 133, 196)] = "", yx.finger = 6, yx[e(620, 594)] = e(585, 582), yx.label = "U";
const _x = {};
_x[e(469, 472)] = "KeyI", _x[e(651, 546)] = "i", _x.shift = "I", _x.altgr = "", _x[t(54, 246, 63, 196)] = "", _x[e(653, 507)] = 5, _x[e(681, 594)] = e(438, 582), _x[e(513, 390)] = "I";
const kx = {};
kx.key = e(533, 606), kx.normal = "o", kx[e(610, 598)] = "O", kx[e(433, 490)] = "", kx.altgrShift = "", kx[e(476, 507)] = 4, kx[t(77, 187, 156, 159)] = e(663, 582), kx[t(-35, -26, 22, -45)] = "O";
const Ax = {};
Ax[e(479, 472)] = t(-40, 109, -63, 30), Ax[e(506, 546)] = "p", Ax.shift = "P", Ax.altgr = "", Ax.altgrShift = "", Ax[e(502, 507)] = 4, Ax[e(558, 594)] = "right", Ax[e(331, 390)] = "P";
const wx = {};
wx[e(616, 472)] = t(68, 58, -148, -73) + "t", wx.normal = "[", wx[t(258, 234, 305, 163)] = "{", wx[t(0, 103, 194, 55)] = "", wx[e(583, 631)] = "", wx[e(400, 507)] = 4, wx[t(11, 80, 239, 159)] = "right", wx.label = "[";
const Mx = {};
Mx.key = e(290, 361) + "ht", Mx.normal = "]", Mx[e(482, 598)] = "}", Mx[t(91, -12, -42, 55)] = "", Mx[e(552, 631)] = "", Mx.finger = 4, Mx[e(702, 594)] = e(665, 582), Mx.label = "]";
const Cx = {};
Cx[e(323, 472)] = "Backslash", Cx.normal = "\\", Cx[t(283, 196, 159, 163)] = "|", Cx[e(388, 490)] = "", Cx[e(592, 631)] = "", Cx[t(74, 5, 205, 72)] = 4, Cx[e(705, 594)] = t(57, 148, 113, 147), Cx[t(-106, 9, 9, -45)] = "\\";
const Sx = {};
Sx.key = t(67, 177, 153, 131), Sx.normal = "", Sx[e(511, 598)] = "", Sx[t(-58, 169, -61, 55)] = "", Sx[t(160, 156, 256, 196)] = "", Sx[e(582, 507)] = 0, Sx[t(65, 305, 82, 159)] = e(255, 396), Sx[e(392, 390)] = e(638, 558);
const Rx = {};
Rx[e(445, 472)] = "KeyA", Rx[e(545, 546)] = "a", Rx[t(187, 277, 109, 163)] = "A", Rx[t(-37, 146, 95, 55)] = "", Rx.altgrShift = "", Rx[t(-25, 41, 33, 72)] = 0, Rx[t(175, 164, 248, 159)] = e(400, 396), Rx[t(-140, -108, 14, -45)] = "A";
const Wx = {};
Wx[e(484, 472)] = "KeyS", Wx.normal = "s", Wx.shift = "S", Wx[t(-42, -91, 53, 55)] = "", Wx[t(119, 289, 344, 196)] = "", Wx[t(-20, 169, 138, 72)] = 1, Wx[e(612, 594)] = t(-124, -146, -21, -39), Wx[t(-32, 83, -51, -45)] = "S";
const Tx = {};
Tx[t(104, 74, -10, 37)] = "KeyD", Tx[e(629, 546)] = "d", Tx.shift = "D", Tx[t(88, 15, 127, 55)] = "", Tx.altgrShift = "", Tx[e(639, 507)] = 2, Tx[e(632, 594)] = t(3, -16, 9, -39), Tx[e(260, 390)] = "D";
const vx = {};
vx[e(563, 472)] = e(561, 614), vx[e(452, 546)] = "f", vx[e(494, 598)] = "F", vx[t(22, 167, 108, 55)] = "", vx[e(569, 631)] = "", vx[e(598, 507)] = 3, vx.hand = e(485, 396), vx[t(34, -66, -114, -45)] = "F";
const Ex = {};
Ex[t(-5, 66, 143, 37)] = "KeyG", Ex[e(411, 546)] = "g", Ex[e(594, 598)] = "G", Ex[e(599, 490)] = "", Ex[t(220, 224, 61, 196)] = "", Ex[t(82, -3, 202, 72)] = 3, Ex[e(451, 594)] = e(406, 396), Ex[e(334, 390)] = "G";
const Lx = {};
Lx[t(-24, -53, -7, 37)] = t(173, 10, -70, 27), Lx[t(165, -21, -39, 111)] = "h", Lx[e(667, 598)] = "H", Lx.altgr = "", Lx[t(103, 99, 273, 196)] = "", Lx[t(30, 42, 201, 72)] = 6, Lx.hand = "right", Lx.label = "H";
const Px = {};
Px[t(157, 91, 175, 37)] = e(546, 617), Px.normal = "j", Px[t(179, 243, 65, 163)] = "J", Px[t(166, 69, 79, 55)] = "", Px[e(589, 631)] = "", Px[t(159, 166, 18, 72)] = 6, Px[t(141, 43, 244, 159)] = "right", Px.label = "J";
const Ix = {};
Ix[t(178, 13, 56, 37)] = t(50, 7, -146, -86), Ix[t(222, 38, -9, 111)] = "k", Ix[e(558, 598)] = "K", Ix.altgr = "", Ix[t(208, 312, 165, 196)] = "", Ix[t(211, 29, 127, 72)] = 5, Ix.hand = t(110, 260, 95, 147), Ix[e(532, 390)] = "K";
const qx = {};
qx.key = "KeyL", qx.normal = "l", qx[t(37, 49, 202, 163)] = "L", qx[t(39, 40, 79, 55)] = "", qx.altgrShift = "", qx[e(395, 507)] = 4, qx[e(541, 594)] = e(676, 582), qx[t(73, -157, -107, -45)] = "L";
const Ox = {};
Ox[t(21, -106, 43, 37)] = t(-45, -18, 36, 69), Ox[e(440, 546)] = ";", Ox[e(535, 598)] = ":", Ox[e(589, 490)] = "", Ox.altgrShift = "", Ox.finger = 4, Ox[t(133, 76, 13, 159)] = "right", Ox[t(-155, 19, -192, -45)] = ";";
const Nx = {};
Nx[t(-63, -28, -33, 37)] = t(92, -185, 19, -57), Nx[e(586, 546)] = "'", Nx.shift = '"', Nx.altgr = "", Nx[t(126, 222, 339, 196)] = "", Nx.finger = 4, Nx[t(92, 288, 223, 159)] = "right", Nx.label = "'";
const Dx = {};
Dx.key = e(318, 418), Dx[t(187, 240, 205, 111)] = "", Dx[e(466, 598)] = "", Dx[e(498, 490)] = "", Dx[t(227, 202, 168, 196)] = "", Dx[t(106, -65, 171, 72)] = 4, Dx[t(49, 73, 195, 159)] = e(492, 582), Dx.label = "Enter";
const Kx = {};
Kx.key = e(728, 613), Kx[t(167, 111, 30, 111)] = "", Kx[e(690, 598)] = "", Kx[t(130, 29, 70, 55)] = "", Kx.altgrShift = "", Kx.finger = 0, Kx[e(481, 594)] = "left", Kx.label = t(54, -82, -95, 14);
const Bx = {};
Bx[t(128, 122, 120, 37)] = "KeyZ", Bx.normal = "z", Bx[t(81, 289, 174, 163)] = "Z", Bx[e(537, 490)] = "", Bx.altgrShift = "", Bx.finger = 0, Bx.hand = t(-56, 58, -12, -39), Bx[e(258, 390)] = "Z";
const Hx = {};
Hx[e(588, 472)] = t(144, 281, 95, 134), Hx[t(180, 104, 104, 111)] = "x", Hx.shift = "X", Hx[t(0, 75, 109, 55)] = "", Hx.altgrShift = "", Hx[e(425, 507)] = 1, Hx.hand = e(285, 396), Hx[e(323, 390)] = "X";
const Fx = {};
Fx[t(-39, -113, 54, 37)] = e(405, 440), Fx[e(518, 546)] = "c", Fx.shift = "C", Fx[e(400, 490)] = "", Fx[t(235, 127, 183, 196)] = "", Fx[t(150, 211, -41, 72)] = 2, Fx.hand = e(324, 396), Fx[e(260, 390)] = "C";
const jx = {};
jx.key = e(467, 370), jx.normal = "v", jx.shift = "V", jx[t(150, 88, -12, 55)] = "", jx[e(681, 631)] = "", jx[e(603, 507)] = 3, jx[t(250, 258, 153, 159)] = t(91, 103, 20, -39), jx[e(487, 390)] = "V";
const $x = {};
$x[e(353, 472)] = "KeyB", $x[t(206, 151, 22, 111)] = "b", $x.shift = "B", $x.altgr = "", $x[t(133, 237, 53, 196)] = "", $x[e(369, 507)] = 3, $x.hand = "left", $x[t(41, 27, 46, -45)] = "B";
const Ux = {};
Ux[e(526, 472)] = t(294, 109, 52, 146), Ux.normal = "n", Ux[t(39, 12, 217, 163)] = "N", Ux[e(614, 490)] = "", Ux[e(676, 631)] = "", Ux.finger = 6, Ux[e(449, 594)] = e(617, 582), Ux[t(-78, -5, 76, -45)] = "N";
const Gx = {};
Gx[t(27, -92, -7, 37)] = e(532, 453), Gx[e(498, 546)] = "m", Gx[t(152, 195, 173, 163)] = "M", Gx[t(57, 145, 136, 55)] = "", Gx.altgrShift = "", Gx.finger = 6, Gx[t(229, 51, 301, 159)] = t(236, 278, 296, 147), Gx.label = "M";
const Yx = {};
Yx[e(546, 472)] = e(750, 644), Yx[e(511, 546)] = ",", Yx[e(487, 598)] = "<", Yx[e(411, 490)] = "", Yx[e(702, 631)] = "", Yx[e(639, 507)] = 5, Yx[e(588, 594)] = e(710, 582), Yx.label = ",";
const zx = {};
zx[e(320, 472)] = t(216, 246, 70, 194), zx[e(644, 546)] = ".", zx[t(208, 18, 280, 163)] = ">", zx[t(-77, 13, 192, 55)] = "", zx.altgrShift = "", zx[t(-51, 80, 119, 72)] = 4, zx.hand = e(453, 582), zx[t(-88, -104, -158, -45)] = ".";
const Jx = {};
Jx.key = "Slash", Jx[e(667, 546)] = "/", Jx.shift = "?", Jx.altgr = "", Jx[t(275, 197, 320, 196)] = "", Jx.finger = 4, Jx[e(733, 594)] = "right", Jx[t(-134, -42, -167, -45)] = "/";
const Vx = {};
Vx[t(-7, -2, 165, 37)] = t(-14, 65, 77, 35), Vx[t(22, 147, -30, 111)] = "", Vx[e(592, 598)] = "", Vx[t(-74, 156, -66, 55)] = "", Vx.altgrShift = "", Vx[t(-31, -69, 43, 72)] = 4, Vx[e(548, 594)] = e(620, 582), Vx[t(-163, -126, -71, -45)] = t(134, -35, -72, 14);
const Xx = {};
Xx.key = "ControlLeft", Xx.normal = "", Xx.shift = "", Xx[t(-93, -37, -85, 55)] = "", Xx[e(651, 631)] = "", Xx.finger = 0, Xx.hand = e(484, 396), Xx.label = e(538, 410);
const Zx = {};
Zx[e(407, 472)] = t(157, -59, 143, 46), Zx[e(560, 546)] = "", Zx[e(739, 598)] = "", Zx[t(-93, 133, -87, 55)] = "", Zx[e(636, 631)] = "", Zx.finger = 0, Zx.hand = "left", Zx.label = e(266, 357);
const Qx = {};
Qx[t(-9, -77, 116, 37)] = "Space", Qx[e(686, 546)] = " ", Qx.shift = " ", Qx.altgr = " ", Qx.altgrShift = " ", Qx[e(549, 507)] = 4, Qx.hand = e(420, 396), Qx[t(-60, 18, -189, -45)] = e(491, 354);
const tn = {};
tn[t(8, 30, 49, 37)] = "AltRight", tn[t(-33, 119, 141, 111)] = "", tn[t(277, 209, 254, 163)] = "", tn[t(-35, 76, 87, 55)] = "", tn.altgrShift = "", tn[e(436, 507)] = 7, tn[e(464, 594)] = "right", tn.label = e(351, 357);
const en = {};
en[e(334, 472)] = "ControlRight", en.normal = "", en[e(454, 598)] = "", en[t(59, 156, -81, 55)] = "", en.altgrShift = "", en[t(70, 3, 223, 72)] = 7, en.hand = t(128, 96, 160, 147), en.label = t(-47, -172, -142, -25);
const Gr = {};
Gr[t(160, 35, 128, 34)] = "English QW" + t(42, -87, -174, -75), Gr[t(-7, -70, -139, -46) + "n"] = e(425, 476) + "S English " + t(179, 239, -42, 109) + t(-40, -79, 6, -32) + "ut", Gr.modifiers = js, Gr.rows = [
  [Ze, Qe, tx, ex, xx, nx, rx, sx, cx, ax, ox, ix, fx, ux],
  [lx, dx, hx, gx, px, mx, bx, yx, _x, kx, Ax, wx, Mx, Cx],
  [Sx, Rx, Wx, Tx, vx, Ex, Lx, Px, Ix, qx, Ox, Nx, Dx],
  [Kx, Bx, Hx, Fx, jx, $x, Ux, Gx, Yx, zx, Jx, Vx],
  [Xx, Zx, Qx, tn, en]
];
const oa = Gr;
new Map(oa[e(433, 575)].flat().map(x => [x[t(22, 73, 84, 37)], x]));
const $s = {};
$s[e(589, 598)] = [t(130, 91, 75, 178), "ShiftRight"], $s[e(419, 490)] = [e(657, 624)];
const xn = {};
xn.key = t(-47, 65, 13, -6), xn.normal = "ृ", xn[t(254, 216, 47, 163)] = "्", xn[t(200, -15, -22, 55)] = "", xn[e(719, 631)] = "", xn[e(599, 507)] = 0, xn[t(253, 192, 130, 159)] = e(525, 396), xn[e(368, 390)] = "`";
const nn = {};
nn[t(166, 87, 48, 37)] = e(521, 452), nn[t(4, 83, 229, 111)] = "1", nn[e(532, 598)] = "!", nn[t(33, 115, 130, 55)] = "१", nn[e(495, 631)] = "", nn[e(397, 507)] = 0, nn.hand = e(314, 396), nn[e(433, 390)] = "1";
const rn = {};
rn.key = e(521, 482), rn[e(463, 546)] = "2", rn.shift = "/", rn[t(159, 35, -10, 55)] = "२", rn[e(529, 631)] = "", rn[t(141, 28, 96, 72)] = 1, rn[t(275, 15, 180, 159)] = t(53, 107, 66, -39), rn[e(403, 390)] = "2";
const sn = {};
sn.key = e(411, 553), sn[e(523, 546)] = "3", sn[t(198, 187, 286, 163)] = "रु", sn[e(386, 490)] = "३", sn[e(564, 631)] = "", sn.finger = 2, sn.hand = "left", sn[e(479, 390)] = "3";
const cn = {};
cn.key = "Digit4", cn.normal = "4", cn[e(697, 598)] = "+", cn[e(603, 490)] = "४", cn[e(651, 631)] = "", cn[e(510, 507)] = 3, cn[e(592, 594)] = e(309, 396), cn[e(433, 390)] = "4";
const an = {};
an[e(564, 472)] = "Digit5", an[t(198, 182, 195, 111)] = "5", an[e(482, 598)] = "ः", an[t(133, 4, -25, 55)] = "५", an[e(672, 631)] = "", an.finger = 3, an.hand = e(352, 396), an[t(-43, -119, -11, -45)] = "5";
const on = {};
on[e(325, 472)] = e(679, 559), on[t(103, 250, 111, 111)] = "6", on[e(470, 598)] = "‘", on.altgr = "६", on.altgrShift = "", on.finger = 4, on.hand = t(271, 24, 148, 147), on.label = "6";
const fn = {};
fn.key = "Digit7", fn[t(224, 64, 168, 111)] = "7", fn[e(642, 598)] = "-", fn[t(39, 23, -90, 55)] = "७", fn[e(522, 631)] = "", fn[e(605, 507)] = 4, fn[e(554, 594)] = t(257, 69, 140, 147), fn[t(-119, -75, 66, -45)] = "7";
const un = {};
un[e(577, 472)] = t(-2, -97, -60, 16), un[t(258, 114, 37, 111)] = "8", un[t(304, 104, 200, 163)] = "’", un[t(-62, -90, -19, 55)] = "८", un[t(318, 67, 98, 196)] = "", un[t(159, 18, 77, 72)] = 5, un[t(220, 286, 281, 159)] = e(441, 582), un[e(257, 390)] = "8";
const ln = {};
ln[e(324, 472)] = "Digit9", ln[t(155, 27, -10, 111)] = "9", ln[e(588, 598)] = ";", ln[t(195, 165, -95, 55)] = "९", ln[t(265, 339, 308, 196)] = "", ln[e(581, 507)] = 6, ln[t(175, 98, 38, 159)] = t(-2, 54, 173, 147), ln[t(-194, -174, -83, -45)] = "9";
const dn = {};
dn.key = t(-181, -171, 18, -70), dn[e(417, 546)] = "0", dn[t(249, 54, 186, 163)] = "द्ध", dn[t(170, -20, 195, 55)] = "०", dn[t(318, 336, 346, 196)] = "", dn[t(-68, 84, -24, 72)] = 7, dn[t(58, 201, 233, 159)] = t(37, 10, -4, 147), dn[t(66, -37, -33, -45)] = "0";
const hn = {};
hn[e(527, 472)] = e(401, 404), hn[t(190, 81, 87, 111)] = ".", hn.shift = "ऋ", hn[e(484, 490)] = "", hn[e(534, 631)] = "", hn[e(450, 507)] = 7, hn[t(234, 39, 64, 159)] = t(231, 44, 48, 147), hn[t(85, 102, -27, -45)] = "-";
const gn = {};
gn[t(23, 13, 8, 37)] = t(22, 160, 69, 25), gn[t(-12, 186, 235, 111)] = t(216, 96, 202, 143), gn[t(178, 262, 99, 163)] = "़", gn[e(448, 490)] = "", gn.altgrShift = "", gn[t(223, -28, 104, 72)] = 7, gn.hand = t(124, 183, 92, 147), gn[e(423, 390)] = "=";
const pn = {};
pn.key = t(298, 286, 213, 166), pn[t(242, 75, 89, 111)] = "", pn[e(463, 598)] = "", pn[e(406, 490)] = "", pn[e(526, 631)] = "", pn[t(157, 131, -25, 72)] = 7, pn[e(560, 594)] = t(88, 81, 194, 147), pn[e(269, 390)] = "Backspace";
const mn = {};
mn[t(37, 92, -45, 37)] = t(222, 101, 98, 158), mn[e(675, 546)] = "", mn[e(735, 598)] = "", mn[e(344, 490)] = "", mn[t(186, 82, 203, 196)] = "", mn[t(103, -4, 89, 72)] = 0, mn.hand = "left", mn.label = t(278, 148, 55, 158);
const bn = {};
bn[t(102, 71, 167, 37)] = "KeyQ", bn[t(181, 189, 155, 111)] = "ु", bn[t(272, 196, 150, 163)] = "फ", bn.altgr = "फ्", bn[e(641, 631)] = e(398, 405), bn[e(568, 507)] = 0, bn.hand = e(494, 396), bn[t(80, -156, 17, -45)] = "Q";
const yn = {};
yn[t(149, 37, 126, 37)] = t(9, 135, -22, 51), yn[t(15, 12, 238, 111)] = "ू", yn[t(311, 207, 86, 163)] = "ॅ", yn[e(490, 490)] = "ॄ", yn[t(48, 321, 346, 196)] = "ॠ", yn[t(-41, 216, -21, 72)] = 1, yn[t(31, 25, 106, 159)] = e(352, 396), yn[e(369, 390)] = "W";
const _n = {};
_n.key = t(62, 248, 202, 117), _n[e(502, 546)] = "म", _n.shift = "म्", _n[e(437, 490)] = "ें", _n.altgrShift = "ैं", _n[e(617, 507)] = 2, _n[e(641, 594)] = t(89, 47, -97, -39), _n[t(-87, -121, -174, -45)] = "E";
const kn = {};
kn.key = t(114, -97, -126, -4), kn[t(9, 111, -1, 111)] = "त", kn[e(673, 598)] = "त्", kn[e(552, 490)] = t(140, 184, 163, 212), kn[e(735, 631)] = "त्त्", kn[t(54, 74, 175, 72)] = 3, kn[t(33, 308, 94, 159)] = t(-126, 41, -113, -39), kn.label = "R";
const An = {};
An[e(549, 472)] = t(178, 208, 299, 164), An[e(504, 546)] = "ज", An.shift = "ज्", An[t(71, 190, 21, 55)] = "ज्र", An[t(286, 313, 170, 196)] = "त्र्", An[e(644, 507)] = 3, An[e(567, 594)] = e(381, 396), An.label = "T";
const wn = {};
wn.key = e(643, 572), wn[e(402, 546)] = "ल", wn[e(682, 598)] = "ल्", wn[t(53, -60, 149, 55)] = e(580, 435), wn.altgrShift = e(503, 577), wn[e(401, 507)] = 4, wn[t(22, 55, 128, 159)] = t(134, 73, 259, 147), wn[e(442, 390)] = "Y";
const Mn = {};
Mn.key = "KeyU", Mn.normal = "न", Mn.shift = "न्", Mn[t(206, -73, 195, 55)] = "फ़", Mn.altgrShift = t(297, 216, 94, 204), Mn[e(466, 507)] = 4, Mn[e(635, 594)] = t(204, 81, 265, 147), Mn[e(290, 390)] = "U";
const Cn = {};
Cn.key = "KeyI", Cn[e(530, 546)] = "प", Cn[t(133, 222, 86, 163)] = "प्", Cn[t(114, -52, -29, 55)] = "फ", Cn[t(190, 249, 62, 196)] = "प्र", Cn.finger = 5, Cn[t(154, 295, 148, 159)] = t(89, 227, 285, 147), Cn.label = "I";
const Sn = {};
Sn[t(97, 120, 167, 37)] = e(681, 606), Sn[t(-19, 53, 256, 111)] = "व", Sn[e(464, 598)] = "व्", Sn[e(639, 490)] = e(522, 564), Sn.altgrShift = e(510, 436), Sn.finger = 6, Sn[t(179, 271, 10, 159)] = "right", Sn[t(7, -13, 82, -45)] = "O";
const Rn = {};
Rn[e(534, 472)] = "KeyP", Rn.normal = "च", Rn[e(669, 598)] = "च्", Rn.altgr = "श", Rn[t(185, 173, 176, 196)] = "ढ़", Rn[e(649, 507)] = 7, Rn[t(207, 87, 68, 159)] = "right", Rn[e(350, 390)] = "P";
const Wn = {};
Wn[e(572, 472)] = "BracketLeft", Wn[e(506, 546)] = "ख्", Wn[t(226, 259, 191, 163)] = e(469, 620), Wn.altgr = "ख", Wn[e(692, 631)] = e(677, 554), Wn[e(639, 507)] = 7, Wn[e(552, 594)] = "right", Wn[e(513, 390)] = "[";
const Tn = {};
Tn[t(-68, 25, 27, 37)] = t(-176, 72, -5, -74) + "ht", Tn.normal = ",", Tn[e(545, 598)] = t(255, 190, 220, 149), Tn[t(54, -40, 144, 55)] = e(444, 425), Tn[e(497, 631)] = "द्ब", Tn[e(422, 507)] = 7, Tn[e(536, 594)] = t(196, 53, 77, 147), Tn[e(362, 390)] = "]";
const vn = {};
vn[e(475, 472)] = t(212, 140, 69, 165), vn[e(443, 546)] = "?", vn.shift = t(55, 27, 10, -55), vn[t(20, 202, -14, 55)] = "ऽ", vn[t(332, 71, 70, 196)] = "ॐ", vn[e(562, 507)] = 7, vn[t(63, 282, 52, 159)] = e(523, 582), vn[e(379, 390)] = "\\";
const En = {};
En[t(-14, -108, 99, 37)] = e(516, 566), En.normal = "", En[t(261, 55, 260, 163)] = "", En[t(174, 126, 42, 55)] = "", En[e(682, 631)] = "", En[e(498, 507)] = 0, En[t(114, 281, 44, 159)] = t(19, -143, 32, -39), En[t(88, -100, -122, -45)] = "Caps";
const Ln = {};
Ln[e(489, 472)] = "KeyA", Ln[t(241, 162, -14, 111)] = "ं", Ln[e(549, 598)] = "।", Ln.altgr = "ह्ण", Ln[t(274, 55, 317, 196)] = "ख़", Ln[e(472, 507)] = 0, Ln[e(637, 594)] = t(-165, -131, -127, -39), Ln[e(418, 390)] = "A";
const Pn = {};
Pn[t(-73, 104, 41, 37)] = t(167, -41, 239, 110), Pn[e(394, 546)] = "े", Pn[e(655, 598)] = "ै", Pn[e(394, 490)] = "भ", Pn[t(237, 170, 126, 196)] = "ष्ट", Pn[e(357, 507)] = 1, Pn[t(163, 62, 172, 159)] = e(333, 396), Pn.label = "S";
const In = {};
In[e(582, 472)] = t(147, 107, 52, 174), In.normal = "क", In.shift = "क्", In[e(480, 490)] = "ध", In.altgrShift = t(-127, -5, -202, -88), In.finger = 2, In[t(260, 288, 8, 159)] = e(370, 396), In[t(5, 10, -30, -45)] = "D";
const qn = {};
qn[e(473, 472)] = t(205, 84, 140, 179), qn[e(493, 546)] = "ि", qn[t(83, 299, 246, 163)] = "थ्", qn.altgr = "य्", qn[t(150, 348, 168, 196)] = "थ", qn.finger = 3, qn[t(172, 68, 30, 159)] = e(340, 396), qn[t(-54, 33, -8, -45)] = "F";
const On = {};
On[t(-67, 124, -45, 37)] = t(-77, 155, 39, 63), On[e(624, 546)] = "ह", On[e(732, 598)] = "ळ", On[t(-20, 108, 68, 55)] = "घ", On.altgrShift = e(427, 505), On.finger = 3, On[e(643, 594)] = e(458, 396), On[t(-3, 78, 96, -45)] = "G";
const Nn = {};
Nn[e(447, 472)] = "KeyH", Nn.normal = "ी", Nn[e(716, 598)] = "भ्", Nn[t(-1, 60, 171, 55)] = "ीं", Nn[e(711, 631)] = e(464, 364), Nn[e(491, 507)] = 4, Nn[t(300, 8, 221, 159)] = e(472, 582), Nn[e(309, 390)] = "H";
const Dn = {};
Dn.key = e(514, 617), Dn[t(241, 198, 57, 111)] = "र", Dn[t(259, 211, 77, 163)] = t(-131, -157, -102, -48), Dn[e(379, 490)] = t(-64, 53, -107, -80), Dn[t(176, 326, 265, 196)] = "श्", Dn[e(576, 507)] = 4, Dn.hand = "right", Dn[e(440, 390)] = "J";
const Kn = {};
Kn[e(450, 472)] = e(458, 349), Kn.normal = "ा", Kn[e(609, 598)] = t(-3, -4, 214, 87), Kn[e(521, 490)] = "्य", Kn[t(206, 230, 172, 196)] = e(608, 648), Kn.finger = 5, Kn[t(187, 260, 214, 159)] = "right", Kn[t(14, 104, -178, -45)] = "K";
const Bn = {};
Bn[t(182, -78, 29, 37)] = "KeyL", Bn.normal = "स", Bn[t(304, 178, 52, 163)] = "स्", Bn[t(173, 93, -43, 55)] = t(182, 39, -37, 99), Bn[e(541, 631)] = "स्र", Bn[t(150, 208, 28, 72)] = 6, Bn[t(109, 73, 246, 159)] = e(651, 582), Bn[e(368, 390)] = "L";
const Hn = {};
Hn.key = t(153, 134, 217, 69), Hn.normal = "य", Hn[t(96, 25, 247, 163)] = "रू", Hn[t(-12, -45, 44, 55)] = ";", Hn.altgrShift = t(-13, -9, 91, -49), Hn.finger = 7, Hn[t(40, 88, 246, 159)] = "right", Hn[e(295, 390)] = ";";
const Fn = {};
Fn[e(539, 472)] = t(5, -68, -200, -57), Fn[t(-26, -10, 152, 111)] = "श्", Fn[t(216, 272, 16, 163)] = "ष्", Fn[t(114, 130, 139, 55)] = "श", Fn[t(310, 332, 218, 196)] = "ष", Fn[t(-24, 128, 102, 72)] = 7, Fn[t(99, 293, 248, 159)] = t(200, 184, 160, 147), Fn[t(63, -154, -44, -45)] = "'";
const jn = {};
jn.key = e(563, 418), jn.normal = "", jn.shift = "", jn[e(466, 490)] = "", jn[e(721, 631)] = "", jn.finger = 7, jn.hand = e(456, 582), jn.label = t(7, 72, 33, -17);
const $n = {};
$n.key = t(135, 37, 270, 178), $n.normal = "", $n[e(653, 598)] = "", $n.altgr = "", $n[t(99, 337, 228, 196)] = "", $n[t(147, 202, -50, 72)] = 0, $n[t(206, 172, 76, 159)] = e(465, 396), $n[t(-114, -18, -124, -45)] = "Shift";
const Un = {};
Un[t(45, -5, -47, 37)] = t(3, -106, -49, -14), Un[e(600, 546)] = "्र", Un.shift = "र्", Un[t(139, -91, 138, 55)] = "ो", Un[t(237, 148, 67, 196)] = "ौ", Un[t(-45, 115, 107, 72)] = 0, Un[e(578, 594)] = e(431, 396), Un.label = "Z";
const Gn = {};
Gn[e(475, 472)] = e(611, 569), Gn.normal = "ग", Gn.shift = "ग्", Gn[e(535, 490)] = t(178, 192, 130, 43), Gn[t(337, 158, 203, 196)] = "ग़", Gn.finger = 1, Gn[t(274, 283, 8, 159)] = e(327, 396), Gn[t(65, -190, -140, -45)] = "X";
const Yn = {};
Yn[e(506, 472)] = "KeyC", Yn[t(63, 86, 95, 111)] = "ब", Yn[t(250, 51, 64, 163)] = "ब्", Yn.altgr = "ड़", Yn[e(729, 631)] = "ज़", Yn[e(600, 507)] = 2, Yn[e(555, 594)] = "left", Yn.label = "C";
const zn = {};
zn[t(82, -101, 177, 37)] = "KeyV", zn[e(480, 546)] = "अ", zn[e(621, 598)] = "ट", zn[e(447, 490)] = "ट्", zn[t(301, 204, 232, 196)] = e(311, 413), zn[t(-66, 48, -44, 72)] = 3, zn.hand = "left", zn[t(-63, 94, -148, -45)] = "V";
const Jn = {};
Jn[t(45, 89, 135, 37)] = t(299, 124, 184, 180), Jn[t(239, -11, 99, 111)] = "इ", Jn[t(63, 210, 144, 163)] = "ठ", Jn[e(363, 490)] = "ई", Jn.altgrShift = "ईं", Jn[t(-27, 150, -57, 72)] = 3, Jn[e(745, 594)] = e(418, 396), Jn[t(34, 71, -129, -45)] = "B";
const Vn = {};
Vn[e(461, 472)] = t(189, 103, 170, 146), Vn.normal = "द", Vn[t(165, 231, 17, 163)] = "छ", Vn[e(528, 490)] = "ण", Vn[e(751, 631)] = t(-214, -128, -82, -79), Vn[t(106, 94, 74, 72)] = 4, Vn[e(709, 594)] = t(192, 107, 5, 147), Vn[e(363, 390)] = "N";
const Xn = {};
Xn[t(-108, 183, 26, 37)] = t(118, 6, -127, 18), Xn.normal = "उ", Xn.shift = "ड", Xn.altgr = "ऊ", Xn[t(274, 101, 273, 196)] = t(-156, -209, -109, -82), Xn[t(-37, 157, 18, 72)] = 4, Xn[e(519, 594)] = "right", Xn[e(279, 390)] = "M";
const Zn = {};
Zn[e(358, 472)] = e(623, 644), Zn[t(-11, 155, -3, 111)] = "ए", Zn[e(492, 598)] = "ढ", Zn[t(175, 7, -68, 55)] = "ँ", Zn[e(732, 631)] = "ढ्ढ", Zn[t(82, 199, 180, 72)] = 5, Zn.hand = e(627, 582), Zn[e(360, 390)] = ",";
const Qn = {};
Qn[e(480, 472)] = e(765, 629), Qn.normal = "ण्", Qn.shift = "झ", Qn[e(517, 490)] = ".", Qn.altgrShift = "झ्", Qn.finger = 6, Qn[e(700, 594)] = e(701, 582), Qn[t(66, 24, -179, -45)] = ".";
const tr = {};
tr[t(-66, 79, 68, 37)] = t(39, 241, 178, 187), tr[t(126, 142, 145, 111)] = "ध्", tr.shift = "घ्", tr[e(381, 490)] = "/", tr[t(300, 280, 327, 196)] = "?", tr[t(58, 15, 36, 72)] = 7, tr[e(573, 594)] = e(673, 582), tr[t(95, 38, -118, -45)] = "/";
const er = {};
er[e(547, 472)] = t(90, 70, -92, 35), er[t(108, 115, 50, 111)] = "", er[t(104, 140, 118, 163)] = "", er[e(613, 490)] = "", er[t(226, 56, 148, 196)] = "", er[t(74, 154, 15, 72)] = 7, er[e(559, 594)] = "right", er.label = t(-5, -117, 26, 14);
const xr = {};
xr.key = "ControlLeft", xr.normal = "", xr[t(297, 206, 32, 163)] = "", xr[e(627, 490)] = "", xr.altgrShift = "", xr[t(-77, 187, 51, 72)] = 0, xr[e(566, 594)] = t(31, -19, -179, -39), xr.label = "Ctrl";
const nr = {};

function ds() { const x = ["Aw5Zy3jPChq", "4ksF4kwn4ksG", "mJqXnq", "y29UC3rYDwn0BW", "mtmZ", "mJa3", "y29KzsbTyxbWAq", "shrvD28", "mta1", "4ks44kwn4ksK4kwn4ksW", "DgfUzgfYzcbSyq", "mtG4", "mtm3", "mJa5", "mJeW", "4ksR4kwn4ksW", "mtm0", "mtC5", "mJqXna", "uvDfuLrzigTLEq", "s2v5uW", "BM9YBwfS", "mJe3", "yxbWBhK", "zw5NBgLZAc1XDW", "B3rOzxjZ", "mde0oa", "s2v5rq", "rgLNAxqZ", "4ksv4kwn4ks3", "uMvTAw5NDg9Ulq", "mta5", "s2v5qq", "q2fWCW", "rgLNAxq2", "otG5ota4sfLbreLm", "mJqWnq", "mJm2", "ohHQzhzYua", "4ks14kwn4ksO", "mtK3", "q2fWC0XVy2S", "mtq4", "mJq2", "s2v5wa", "mJi4", "mte3", "s2v5wq", "mJqXmG", "yxLVDxqGzM9Yia", "CM93CW", "mty1", "4ksM4kwn4ksT", "4ksK4kwn4ksW", "mte0", "mde1ma", "s2v5tG", "CMLNAhq", "s3j1DgLezxyGuG", "4ksM4kwn4ks1", "mtuW", "mJmYoq", "y29UANvUy3rZ", "rgv2yw5Hz2fYAq", "mtq3", "mte4", "4ksK4kwn4ksW4kwn", "mti0", "vgfI", "AgfUza", "mJq5", "mJmX", "r292zxjUBwvUDa", "C2HPzNq", "s2v5va", "qMfJA3nSyxnO", "qMfJA3nWywnL", "ntCZmdaXmKHcv0zwrW", "mJqXnG", "mJmY", "C2vHCMnO", "s2v5tW", "mJiY", "mtiX", "s2v5ra", "mtG5nJyYmKHrsgnWwq", "mJe2", "mZyZrLnivevr", "u2HPzNrmzwz0", "s2v5rG", "s2v5qG", "mtmX", "s2v5sG", "Bw9KAwzPzxjZ", "CMvTAw5NDg9Ulq", "4ksv4kwn4ks34kwn", "mta3", "u2XHC2G", "mdiXnq", "qwX0uMLNAhq", "rgLNAxq0", "4ksv4kwn4ksK", "mtGW", "4ksG4kwn4ksG", "ugvYAw9K", "Aw5KAsbvBMLJBW", "ywX0z3jtAgLMDa", "su5tq1jjufq", "mtG3", "mta4", "mJm0", "mtCX", "mde1mq", "mtaX", "4ksO4kwn4ksO", "4ksw4kwn4ksW", "mtm4", "4ksK4kwn4ksW4ksc", "mJqWnW", "q29TBwe", "mJmXnq", "4ksH4kwn4ksI", "4ksK4kwn4ksK", "4ksC4kwn4ksE4kwn", "mtq0", "4ks34kwn4ksG", "rgLNAxq3", "s2v5sW", "mJaX", "CgfwyxjNyq", "mty3", "4ksH4kwn4ksH", "u3bHy2u", "4ksW4kwn4Ocn", "4ksM4kwn4ksU", "qwX0", "4ksK4kwn4ksW4kwd", "q29UDhjVBfjPzW", "rvjuwq", "qNjHy2TLDfjPzW", "qNjHy2TLDeXLzG", "Dg9tDhjPBMC", "4ksE4kwn4ksA", "rgLNAxqW", "mtyX", "rgLNAxq1", "DM93zwXZ", "q0jjl0nqq1qGCW", "s2v5vG", "4ks54kwn4ksO", "mtu1", "4ks44kwn4ksW", "s2v5uq", "4ks34kwn4ksF", "mtiW", "mtuX", "uxvVDgu", "ndu0nJqZmZD2twfpCw0", "4ksM4kwn4ksV", "q0jj", "mde4oq", "mtKY", "4ksK4kwn4ksK4kwn", "mtKZ", "4ksE4kwn4ksC", "4ks24kwn4ksW", "s2v5vq", "zgvZy3jPChrPBW", "BgfIzwW", "4ks54kwn4ksU", "mty5", "mte1", "zxj0Eq", "mJqW", "BgvMDa", "mtK5", "mJi3", "mteZ", "mtiY", "igLUChv0", "mJa0", "yM9HCMqGBgf5BW", "twLUDxm", "4ksD4kwn4ksW", "BwfW", "mJiX", "s3j1DgLezxy", "mJi1", "q3rYBa", "mtaY", "mJqXmW", "4ksF4kwn4ksF", "s2v5sq", "mJmZ", "mJm1", "mJm3", "rw50zxi", "mtG5", "mde2oq", "s2v5wG", "uMvTAw5NDg9Uia", "ndC5mdK0mfDNuhb6rW", "mtGZ", "4ksM4kwn4ksN", "mtuY", "mtyZ", "4ks54kwn4ksJ", "qMfJA3f1B3rL", "mJq1", "s2v5uG", "4ks54kwn4ksV", "C3rHBMrHCMqGBa", "mtm1", "4ksM4kwn4ksM", "4ks14kwn4ksW", "r0fjtcb0ExbLDW", "rgLNAxq5", "r0fjta", "s2v5qW", "Bwf0CMfZ", "mta0", "mJqZ", "mJeX", "mJm4na", "s2v5ta", "4ksv4kwn4ksv", "mdi0nW", "u2HPzNq", "mJm5", "rgLNAxq4", "rgLNAxqX", "s2v5tq", "zw1PBMD0B24GBa", "mtuZ", "mdeYmW", "mtG0", "C29MDfrHvMfYzW", "4ksM4kwn4ksx", "rxf1ywW", "mtGY", "s2v5sa", "y2jP", "mJaZ", "s2v5ua", "mJe0", "4ksv4kwn4ksW", "kcGOlISPkYKRkq", "BMfTzq", "u2HPzNrsAwDODa", "mJqXma", "A2v5", "mtqW", "mte5", "ig9MieLUzgLHia", "u3rHBMrHCMqGvq", "mdm5", "4ksM4kwn4ksW", "BMCP", "mte2", "qwX0tgvMDa", "rgLNAxqY", "zMXHDa", "mtK1", "mteY", "s2v5vW", "mJmWnq", "mde0nG", "mJi2", "ywX0z3i", "4ksM4kwn4ksS", "mJqWoa", "DxqGzM9YifvUAq", "A3j1DgLKzxy", "mta2", "mteW", "4ksO4kwn4ksO4kwn4Ocn", "s2v5rW", "ywDHCMKGAw5WDq", "4ksQ4kwn4ksW", "mti1", "mJq0", "mJe5", "u2vTAwnVBg9U", "4ksx4kwn4ksW", "mtKW", "zMLUz2vY", "4ksI4kwn4ksI", "mJaY", "mJCXotjcB0PKr0m", "y29KzsbezxzHBG", "mJqWoq", "mtqXmtmYohz3B0rsAW", "C3bLy2LHBa", "DgfwyxjNyq", "mtu5", "4kwi4ksW4kwn4ksc", "y2HHvMfYz2e", "mJa1", "BNvTyMvYCW", "mtq2", "4ksC4kwn4ksE", "mtmW", "mJa2"]; return ds = function() { return x }, ds() } nr[e(376, 472)] = "AltLeft", nr[t(64, 47, 207, 111)] = "", nr.shift = "", nr.altgr = "", nr[t(70, 174, 293, 196)] = "", nr[t(66, -4, 183, 72)] = 0, nr[e(713, 594)] = t(21, -107, -110, -39), nr[e(434, 390)] = e(343, 357);
const rr = {};
rr[t(161, 172, -4, 37)] = t(-226, 6, -31, -81), rr[t(102, -30, 219, 111)] = " ", rr[t(303, 266, 77, 163)] = " ", rr[t(92, 183, -29, 55)] = " ", rr[e(653, 631)] = " ", rr.finger = 4, rr.hand = e(399, 396), rr[e(267, 390)] = t(-67, -83, 55, -81);
const sr = {};
sr[t(105, -68, -96, 37)] = t(301, 41, 70, 189), sr[e(407, 546)] = "", sr[e(566, 598)] = "", sr[e(445, 490)] = "", sr[t(339, 227, 208, 196)] = "", sr[e(579, 507)] = 7, sr[e(561, 594)] = e(695, 582), sr[t(40, 102, -22, -45)] = "Alt";
const cr = {};
cr.key = e(411, 359) + "ht", cr[e(467, 546)] = "", cr[t(179, 56, 195, 163)] = "", cr[t(137, 105, 69, 55)] = "", cr[t(328, 254, 191, 196)] = "", cr[e(446, 507)] = 7, cr[e(652, 594)] = "right", cr[t(-50, -65, 78, -45)] = "Ctrl";
const Yr = {};
Yr[t(168, -62, 163, 34)] = t(-30, 91, -50, -27), Yr[e(489, 389) + "n"] = e(581, 583) + t(-94, 17, -83, 19) + "ayout (Uni" + t(-5, 159, 92, 96) + t(17, 132, -42, 44), Yr[e(695, 618)] = $s, Yr[t(291, 112, 57, 140)] = [
  [xn, nn, rn, sn, cn, an, on, fn, un, ln, dn, hn, gn, pn],
  [mn, bn, yn, _n, kn, An, wn, Mn, Cn, Sn, Rn, Wn, Tn, vn],
  [En, Ln, Pn, In, qn, On, Nn, Dn, Kn, Bn, Hn, Fn, jn],
  [$n, Un, Gn, Yn, zn, Jn, Vn, Xn, Zn, Qn, tr, er],
  [xr, nr, rr, sr, cr]
];
const ia = Yr,
  ro = new Map(ia[t(174, 255, 217, 140)][e(392, 483)]()[t(89, 37, 26, -29)](x => [x.key, x])),
  b = {};
b[34] = "ष्", b[35] = "रु", b[36] = "+", b[37] = "ः", b[38] = "-", b[39] = "श्", b[40] = ";", b[41] = t(118, -88, -43, -10), b[42] = "’", b[43] = "़", b[44] = "ए", b[45] = ".", b[46] = "ण्", b[47] = "ध्", b[58] = "रू", b[59] = "य", b[60] = "ढ", b[61] = t(129, 210, 235, 143), b[62] = "झ", b[63] = "घ्", b[64] = "/", b[65] = "।", b[66] = "ठ", b[67] = "ब्", b[68] = "क्", b[69] = "म्", b[70] = "थ्", b[71] = "ळ", b[72] = "भ्", b[73] = "प्", b[74] = "श्र", b[75] = "ज्ञ", b[76] = "स्", b[77] = "ड", b[78] = "छ", b[79] = "व्", b[80] = "च्", b[81] = "फ", b[82] = "त्", b[83] = "ै", b[84] = "ज्", b[85] = "न्", b[86] = "ट", b[87] = "ॅ", b[88] = "ग्", b[89] = "ल्", b[90] = "र्", b[91] = "ख्", b[92] = "?", b[93] = ",", b[94] = "‘", b[95] = "ऋ", b[123] = t(332, 135, 80, 185), b[e(720, 592)] = "द्य", b[t(2, 114, 185, 66)] = t(127, 54, 202, 149), b[97] = "ं", b[98] = "इ", b[99] = "ब", b[100] = "क", b[e(529, 638)] = "म", b[t(-152, 84, -104, -24)] = "ि", b[103] = "ह", b[t(-130, -8, 128, 7)] = "ी", b[t(183, 97, -41, 98)] = "प", b[e(477, 495)] = "र", b[t(316, 218, 194, 186)] = "ा", b[e(565, 634)] = "स", b[e(672, 556)] = "उ", b[e(534, 496)] = "द", b[111] = "व", b[t(15, 172, 175, 50)] = "च", b[t(-96, -54, -80, -36)] = "ु", b[t(140, 109, 31, 144)] = "त", b[e(498, 393)] = "े", b[e(622, 480)] = "ज", b[e(441, 571)] = "न", b[t(190, 94, 183, 155)] = "अ", b[e(514, 474)] = "ू", b[e(412, 376)] = "ग", b[t(141, 198, 256, 173)] = "ल", b[e(351, 400)] = "्र", b[t(52, 167, 173, 88)] = "ॉ", b[170] = "्र", b[e(470, 616)] = "१", b[132] = "२", b[e(532, 529)] = "३", b[e(645, 541)] = "४", b[e(533, 434)] = "५", b[136] = "६", b[t(158, 47, 33, 102)] = "७", b[e(500, 641)] = "८", b[139] = "९", b[e(419, 473)] = "०", b[t(270, 114, 227, 150)] = "दृ", b[t(76, -114, 87, -58)] = "कृ", b[t(-139, 36, 111, -9)] = "द्भ", b[e(495, 455)] = t(-53, 160, 37, 62), b[t(47, 68, -32, 81)] = t(-99, -100, -80, -51), b[t(-208, -180, -132, -69)] = "ँ", b[e(462, 427)] = t(237, 308, 73, 205), b[164] = "ॄ", b[t(239, 5, 81, 141)] = "ञ", b[t(-154, 42, -223, -83)] = "ॄ", b[168] = "ो", b[t(-7, 21, -190, -43)] = "ौ", b[e(694, 636)] = t(196, 144, 232, 156), b[174] = "ो", b[175] = "-", b[t(241, 105, 200, 107)] = "ङ", b[e(571, 461)] = "फ्", b[t(64, 32, 69, -11)] = "ऽ", b[t(-80, -46, 34, 22)] = "य्", b[e(681, 633)] = "÷", b[t(-38, 155, 98, 101)] = "(", b[t(62, 17, -68, -16)] = ")", b[t(41, 71, 194, 71)] = "=", b[191] = "{", b[e(502, 383)] = "}", b[e(383, 385)] = "प्र", b[t(68, 88, 137, 49)] = "ई", b[196] = "घ", b[t(227, 151, 120, 130)] = "ऊ", b[t(-6, 137, -106, 29)] = "ध्", b[t(-97, 95, -3, -33)] = e(295, 435), b[e(502, 519)] = t(31, 22, 5, -22), b[t(-45, 199, 15, 89)] = e(602, 526), b[e(562, 530)] = e(218, 353), b[e(435, 539)] = "भ", b[e(329, 444)] = "य्", b[212] = t(90, 345, 182, 211), b[e(509, 611)] = e(541, 467), b[t(131, 66, 14, 112)] = "त्त्", b[218] = "र्", b[e(643, 503)] = "•", b[220] = "श्", b[t(87, 57, -20, -28)] = t(185, 136, -25, 105), b[e(717, 607)] = "“", b[223] = "”", b[224] = e(302, 371), b[t(-128, 73, 76, -26)] = "ह्य", b[e(438, 489)] = "हृ", b[t(59, 24, -26, -37)] = t(-128, 61, -103, -44), b[e(518, 570)] = e(668, 626), b[229] = "॰", b[230] = e(579, 478), b[e(665, 596)] = t(140, 20, 30, 65), b[e(636, 604)] = "ध्", b[t(-112, 88, -90, -20)] = e(650, 639), b[t(131, 259, 113, 200)] = e(541, 413), b[e(410, 416)] = t(210, 24, 39, 91), b[e(590, 562)] = e(297, 353), b[t(-54, 68, 126, -18)] = t(36, -86, 140, 0), b[238] = "्य", b[t(-118, 64, 80, 15)] = t(197, 292, 86, 211), b[e(396, 395)] = e(618, 628), b[t(-126, -59, -125, 8)] = "स्त्र", b[t(199, 110, -12, 67)] = e(456, 447), b[248] = "{", b[t(260, 255, 158, 160)] = "द्म", b[e(400, 521)] = "ष्", b[e(502, 589)] = "श्", b[e(483, 627)] = "ञ", b[e(621, 538)] = "कृ", b[e(496, 568)] = "द्भ", b[e(596, 649)] = "भ", b[145] = "ष्", b[t(117, 230, 155, 132)] = "श्", b[e(241, 372)] = t(69, 22, 45, 82), b[162] = "े", b[177] = "र्ं", b[186] = "ह्", b[198] = "िर्", b[t(-169, 112, -162, -38)] = "िं", b[200] = "ीं", b[t(-216, -34, 15, -85)] = "िर्ं", b[t(189, 81, -9, 74)] = "ीर्", b[t(155, -13, 91, 31)] = "झ्", b[t(143, -129, 73, -5)] = "ैर्ं", b[247] = "झ्";
const so = b,
  B = {};
B[t(115, -57, 44, 52)] = "ँ", B[t(211, 76, 193, 210)] = "ऋ", B[t(128, 159, 155, 151)] = "ङ", B[2334] = "ञ", B[2365] = "ऽ", B[t(95, -68, 4, 10)] = "ॐ", B[e(674, 561)] = "॥", B[2406] = "०", B[e(646, 643)] = "१", B[e(536, 492)] = "२", B[e(550, 512)] = "३", B[t(41, -1, 4, 36)] = "४", B[2411] = "५", B[t(98, 85, 22, 138)] = "६", B[e(306, 412)] = "७", B[e(609, 543)] = "८", B[t(213, 19, 125, 92)] = "९", B[e(531, 603)] = "॰", B[33] = "!", B[34] = '"', B[35] = "#", B[36] = "$", B[37] = "%", B[38] = "&", B[e(385, 477)] = "'", B[40] = "(", B[41] = ")", B[42] = "*", B[43] = "+", B[47] = "/", B[58] = ":", B[59] = ";", B[60] = "<", B[61] = "=", B[62] = ">", B[63] = "?", B[64] = "@", B[91] = "[", B[92] = "\\", B[93] = "]", B[95] = "_", B[t(-33, -94, 112, 21)] = "{", B["0125"] = "}", B["0145"] = "‘", B[e(487, 488)] = "’", B["0147"] = "“", B[e(418, 551)] = "”", B[e(640, 580)] = "–", B[t(180, 146, 148, 202)] = "—", B["0153"] = "™", B["0155"] = "›", B[e(491, 420)] = "©", B[t(-64, 58, -101, -53)] = "½", B["0190"] = "¾", B[e(680, 623)] = "×", B[e(458, 448)] = "÷";
const co = B,
  Tr = {};
Tr[e(684, 619) + "gail"] = ls, Tr["remington-" + t(-84, 42, 167, 28)] = aa, Tr[e(503, 525)] = ca, Tr[t(119, 208, 31, 114) + t(-13, -190, -79, -41)] = oa, Tr[t(51, -29, 44, 59)] = ia;
const pr = Tr,
  D0 = {};
D0[e(291, 368)] = ["अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए", "ऐ", "ओ", "औ"], D0[e(487, 441)] = ["ा", "ि", "ी", "ु", "ू", "ृ", "े", "ै", "ो", "ौ", "ं", "ः", "़", "ँ"], D0.kaVarga = ["क", "ख", "ग", "घ", "ङ"], D0[e(575, 518)] = ["च", "छ", "ज", "झ", "ञ"], D0[t(214, 197, 25, 80)] = ["ट", "ठ", "ड", "ढ", "ण"], D0[t(42, 138, 81, 23) + "a"] = ["त", "थ", "द", "ध", "न"], D0[t(-7, -110, -78, -84)] = ["प", "फ", "ब", "भ", "म"], D0[e(543, 550)] = ["य", "र", "ल", "व", "श", "ष", "स", "ह", "ळ"], D0[t(226, 27, 55, 79)] = ["।", "॰", "ॅ", "ॉ", "ॊ", "ॏ", "ॎ"], D0[e(423, 520)] = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"], D0[e(549, 587)] = [e(675, 554), e(489, 578), e(473, 522), t(-161, 101, -189, -48), t(124, 8, -92, -10), "द्द", t(150, 38, 136, 142), t(26, 83, -3, 43), e(275, 353), t(117, 37, 12, 73), e(759, 642), t(-29, -12, -58, -77)];
const P = "्",
  S0 = "ि",
  A0 = "़",
  _0 = "ा",
  Ar = "े",
  hs = "ो",
  U = "र",
  ao = { "ा": { "े": "ो", "ै": "ौ" } };

function a1(x) { return x.endsWith(P) ? x + "‍" : x }
const oo = "◌",
  Tc = x => x >= "ा" && x <= "ौ" || x === "ॢ" || x === "ॣ",
  Ts = x => x === "ँ" || x === "ं";

function o1(x) { let n = "",
    r = "",
    c = !1; for (const s of x)(Tc(s) && c || Ts(s) && Ts(r)) && (n += oo), Tc(s) ? c = !0 : !Ts(s) && s !== A0 && (c = !1), n += s, r = s; return n }

function _r(x) { let n = ""; for (const r of x) { const c = n[n.length - 1],
      s = c ? ao[c]?.[r] : void 0;
    n = s ? n.slice(0, -1) + s : n + r } return n }

function V(x) { if (!x) return !1; const n = x.charCodeAt(0); return n >= 2325 && n <= 2361 || n >= 2392 && n <= 2399 || x === "ळ" || x === "ऴ" || x === "ऱ" }

function kr(x) { if (!x) return !1; const n = x.charCodeAt(0); return n >= 2366 && n <= 2380 || n === 2364 || n === 2305 || n === 2306 || n === 2307 || n === 2371 || n === 2372 }

function io(x, n, r) { const c = x[n]; if (!c || c === "ॅ" && x[n + 1] === "ं" || r && c === "ि") return !1; const s = c.charCodeAt(0); return s >= 2366 && s <= 2381 || c === A0 ? !0 : c === U && x[n + 1] === P }
const fo = (() => { const x = new Set; for (const n of ro.values()) typeof n.normal == "string" && x.add(n.normal), typeof n.shift == "string" && x.add(n.shift); return new Set([..."कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह"].filter(n => !x.has(n))) })();

function M0(x, n) { if (n === "inscript") return x; const r = n !== "remington-cbi",
    c = n === "krutidev",
    s = n === "remington-gail" || n === "remington-cbi";
  s && (x = x.replace(/([थव])्य([ा-ौ]?)र्/g, "$1्ार््य$2")); let a = "",
    i = 0; for (; i < x.length;) { const f = x[i],
      o = x[i + 1] || "",
      u = x[i + 2] || ""; if (n === "remington-cbi" && V(f) && o === "ि" && u === "्" && x[i + 3] === "र") { a += f + "्रि", i += 4; continue } if (c && f === "उ" && o === "ू") { a += "ऊ", i += 2; continue } if (r && f === S0 && V(o)) { if (u === A0 && x[i + 3] === U && x[i + 4] === P) { let d = a.length; for (; !s && d >= 2 && a[d - 1] === P && V(a[d - 2]);) d -= 2; const m = a.substring(0, d),
          w = a.substring(d);
        a = m + U + P + w + o + A0 + f, i += 5; continue } if (u === U && x[i + 3] === P) { let d = a.length; for (; !s && d >= 2 && a[d - 1] === P && V(a[d - 2]);) d -= 2; const m = a.substring(0, d),
          w = a.substring(d); if (x[i + 4] === A0) { a = m + U + P + w + o + A0 + f, i += 5; continue } if (x[i + 4] === P && x[i + 5] === U) { a = m + U + P + w + o + P + U + f, i += 6; continue } a = m + U + P + w + o + f, i += 4; continue } if (!s && (u === "ं" || u === "ँ") && x[i + 3] === U && x[i + 4] === P) { let d = a.length; for (; !s && d >= 2 && a[d - 1] === P && V(a[d - 2]);) d -= 2; const m = a.substring(0, d),
          w = a.substring(d);
        a = m + U + P + w + o + f + u, i += 5; continue } if (u === P) { const d = x[i + 3] || ""; if (d === _0) { const W = x[i + 4] || "",
            k = x[i + 5] || ""; if (W === U && k === P) { let y = a.length; for (; !s && y >= 2 && a[y - 1] === P && V(a[y - 2]);) y -= 2; const g = a.substring(0, y),
              _ = a.substring(y);
            a = g + U + P + _ + o + f, i += 6; continue } if (!s && (W === "ं" || W === "ँ") && k === U && x[i + 6] === P) { let y = a.length; for (; !s && y >= 2 && a[y - 1] === P && V(a[y - 2]);) y -= 2;
            a = a.substring(0, y) + U + P + a.substring(y) + o + f + W, i += 7; continue } if (W === A0) { a += o + A0 + f, i += 5; continue } a += o + f, i += 4; continue } const m = "‌",
          w = d === m && V(x[i + 4] || ""); if (V(d) || w) { let W = w ? i + 4 : i + 3; for (; x[W + 1] === P;)
            if (V(x[W + 2] || "")) W += 2;
            else if (x[W + 2] === m && V(x[W + 3] || "")) W += 3;
          else break; let k = x.substring(i + 1, W + 1),
            y = W + 1; if (x[y] === P && x[y + 1] === _0 && (y += 2), x[y] === A0 && (k += A0, y += 1), x[y] === U && x[y + 1] === P) { let g = a.length; for (; !s && g >= 2 && a[g - 1] === P && V(a[g - 2]);) g -= 2;
            a = a.substring(0, g) + U + P + a.substring(g), y += 2 } a += k + f, i = y; continue } } if (u === A0) { a += o + A0 + f, i += 3; continue } a += o + f, i += 2; continue } if (V(f) && o === U && u === P) { let d = a.length; for (; !s && d >= 2 && a[d - 1] === P && V(a[d - 2]);) d -= 2; const m = a.substring(0, d),
        w = a.substring(d);
      a = m + U + P + w + f, i += 3; continue } if (V(f)) { let d = i + 1,
        m = ""; for (; d < x.length && kr(x[d]);) m += x[d], d++; if (x[d] === U && x[d + 1] === P && !(s && /[ंँ]/.test(m))) { let w = a.length; for (; !s && w >= 2 && a[w - 1] === P && V(a[w - 2]);) w -= 2; const W = a.substring(0, w),
          k = a.substring(w); if (x[d + 2] === A0) { a = W + U + P + k + f + A0 + _r(m), i = d + 3; continue } a = W + U + P + k + f + _r(m), i = d + 2; continue } if (x[d] === P) { d++; const w = x[d] || "",
          W = f + P + w,
          k = ["त्र", "द्ध", "द्य", "द्व", "श्र", "ज्ञ"]; if (V(w) && k.includes(W)) { let y = d + 1,
            g = ""; for (; y < x.length && kr(x[y]);) g += x[y], y++; if (x[y] === U && x[y + 1] === P && !(s && /[ंँ]/.test(g))) { let _ = a.length; for (; !s && _ >= 2 && a[_ - 1] === P && V(a[_ - 2]);) _ -= 2;
            a = s ? a + f + P + U + P + w + _r(g) : a.substring(0, _) + U + P + a.substring(_) + W + _r(g), i = y + 2; continue } a += W, i = d + 1; continue } if (w === U) { let y = d + 1,
            g = ""; for (; y < x.length && kr(x[y]);) g += x[y], y++; if (x[y] === U && x[y + 1] === P && !(s && /[ंँ]/.test(g))) { let _ = a.length; for (; !s && _ >= 2 && a[_ - 1] === P && V(a[_ - 2]);) _ -= 2;
            a = s ? a + f + m + P + U + P + U + _r(g) : a.substring(0, _) + U + P + a.substring(_) + f + m + P + U + _r(g), i = y + 2; continue } a += f + m + P + U, i = d + 1; continue } for (; d < x.length && kr(x[d]);) m += x[d], d++; if (x[d] === U && x[d + 1] === P && !(s && /[ंँ]/.test(m))) { const y = m.slice(1); let g = a.length; for (; !s && g >= 2 && a[g - 1] === P && V(a[g - 2]);) g -= 2; const _ = a.substring(0, g),
            I = a.substring(g);
          a = _ + U + P + I + f + _r(y), i = d + 2; continue } } } if (f === U && o === P && V(u)) { a += f + o + u, i += 3; continue } if (f === "अ" && kr(o)) { if (o === _0 && u === Ar) { a += "ओ", i += 3; continue } if (o === _0 && u === "ै") { a += "औ", i += 3; continue } if (o === _0 && u === "ॅ" && x[i + 3] !== "ं") { a += "ऑ", i += 3; continue } const W = { "ा": "आ", "ु": "उ", "ू": "ऊ", "ृ": "ऋ", "े": "ए", "ै": "ऐ", "ो": "ओ", "ौ": "औ" }; if (W[o] && !(n === "remington-gail" && o === Ar)) { a += W[o], i += 2; continue } } if (V(f) && o === _0 && u === Ar) { a += f + hs, i += 3; continue } const l = "ौ"; if (V(f) && o === _0 && u === "ै") { a += f + l, i += 3; continue } if (V(f) && o === _0 && u === "ॅ" && x[i + 3] !== "ं") { a += f + "ॉ", i += 3; continue } if (f === P && kr(o)) { const d = a[a.length - 1]; if (d && V(d)) { const m = o === _0 && (fo.has(d) || a[a.length - 2] === P); if (c && !m && !(r && o === S0)) { a += P, i += 1; continue } if (o === _0) { i += 2; continue } if (r && o === S0) { const w = x[i + 2] || ""; if (V(w)) { a += P + w + S0, i += 3; continue } if (n === "remington-gail" && w === _0) { a += S0, i += 3; continue } i++; continue } if (s && /[ि-ौँ-ः]/.test(o) && d !== "र") { a += P, i += 1; continue } i++; continue } } if (!c && f === "उ" && o === "फ" && !io(x, i + 2, r)) { a += "ऊ", i += 2; continue } if (f === "इ" && o === U && u === P) { a += "ई", i += 3; continue } if (f === "ए" && o === Ar) { a += "ऐ", i += 2; continue } if (f === _0 && o === "ै") { a += "ौ", i += 2; continue } if (f === _0 && o === Ar) { a += hs, i += 2; continue } const A = "ॅ",
      S = "ॉ"; if (f === _0 && o === A && u !== "ं") { a += S, i += 2; continue } const C = "ं",
      M = "ँ"; if (f === A && o === C) { a += M, i += 2; continue } a += f, i++ } return s && (a = uo(a)), a }

function uo(x) { let n = x.replace(/([ा-ॄॆ-ैॊ-ौ])़/g, "़$1"); return n = n.replace(/ाे/g, "ो").replace(/ाै/g, "ौ").replace(/ाॅ(?!ं)/g, "ॉ"), n = n.replace(/इ([ँंॅ]+)र्(?=\S)/g, (r, c) => "ई" + (c === "ॅं" ? "ँ" : c)), n = n.replace(/इॅरं/g, "ईँ"), n }
const lo = new Set(["remington-gail", "remington-cbi", "inscript", "krutidev"]);

function K0(x, n) { if (n && lo.has(n) && (x = x.replace(/:/g, "ः").replace(/॥/g, "।।")), n === "inscript") return x; const r = n !== "remington-cbi",
    c = n === "krutidev"; let s = ""; const a = { त्र: "त्र", द्ध: "द्ध", द्य: "द्य", द्व: "द्व", श्र: "श्र", ज्ञ: "ज्ञ" },
    i = { क्ष: "क्ष्ा" },
    f = { भ: "भ्ा", ध: "ध्ा", घ: "घ्ा", थ: "थ्ा", श: "श्ा", ष: "ष्ा", ख: "ख्ा", ण: "ण्ा" }; for (let o = 0; o < x.length; o++) { const u = x[o],
      l = x[o + 1] || "",
      h = x[o + 2] || "",
      A = u.charCodeAt(0); if (u === U && l === P && V(h)) { let w = o + 2; const W = w; for (; w < x.length && V(x[w]);)
        if (w++, w < x.length && x[w] === P && w + 1 < x.length && V(x[w + 1])) w++;
        else break; for (; w < x.length && kr(x[w]);) w++; let k = x.substring(W, w); const y = n === "remington-gail" || n === "remington-cbi"; let g = ""; if (y) { let R = ""; for (;
          /[ँंः]$/.test(k);) R = k.slice(-1) + R, k = k.slice(0, -1);
        k.endsWith("ृ") && (R = "ृ" + R, k = k.slice(0, -1)), R && (g = K0(R, n)) } if (y && k.length >= 2 && k[1] === A0 && !k.includes(P)) { s += K0(k[0] + k.slice(2), n) + U + P + A0 + g, o = w - 1; continue } const _ = x[W + 1] === A0 ? W + 2 : W + 1; if (y && x[_] === P && V(x[_ + 1] || "") && _ < w) { const R = x.substring(W, _),
          G = x.substring(_, W + k.length),
          X = !K0(R, n).endsWith(P + _0); if (G[1] === U) { const y0 = K0(k, n),
            f0 = y0.indexOf(P + U); if (X && f0 > 0 && y0[f0 - 1] !== P) { s += y0.slice(0, f0) + U + P + y0.slice(f0) + g, o = w - 1; continue } } else { s += K0(R, n) + U + P + P + K0(G.slice(1), n) + g, o = w - 1; continue } } const I = K0(k, n);
      s += I + U + P + g, o = w - 1; continue } if (V(u) && l === P && V(h)) { const w = u + l + h; if (a[w]) { const W = x[o + 3] || "";
        W === S0 && r ? (s += S0 + a[w], o += 3) : W === S0 && !r ? (s += a[w] + S0, o += 3) : (s += a[w], o += 2); continue } if (i[w]) { const W = x[o + 3] || ""; if (W === P) { const k = i[w].slice(0, -1);
          s += k, o += 3 } else W === S0 && r ? (s += S0 + i[w], o += 3) : (s += i[w], o += 2); continue } if (h === U && !(r && x[o + 3] === S0)) { s += u + P + U, o += 2; continue } if (r) { let W = o + 2; for (; W + 1 < x.length && x[W + 1] === P && W + 2 < x.length && V(x[W + 2]);) W += 2; const k = x[W + 1] === A0,
          y = k ? W + 2 : W + 1; if (x[y] === S0) { s += S0; const g = x[W]; for (let _ = o; _ < W; _++) s += x[_];
          f[g] ? s += f[g] : s += g, k && (s += A0), o = y; continue } } if (f[h] && x[o + 3] !== P) { s += u + P + f[h], o += 2; continue } } if (V(u) && l === P) { s += u + P, o++; continue } if (r && V(u) && l === A0 && h === S0) { s += S0 + (f[u] || u) + A0, o += 2; continue } if (o + 1 < x.length && V(u) && x[o + 1] === S0) { const w = f[u] || u;
      r ? s += S0 + w : s += w + S0, o++; continue } if (o + 1 < x.length && V(u) && x[o + 1] === hs) { const w = f[u] || u;
      s += w + _0 + Ar, o++; continue } if (o + 1 < x.length && V(u) && x[o + 1] === "ौ") { const w = f[u] || u;
      s += w + _0 + "ै", o++; continue } const S = "ॉ",
      C = "ॅ"; if (o + 1 < x.length && V(u) && x[o + 1] === S) { f[u] ? s += f[u] + _0 + C : s += u + _0 + C, o++; continue } if (f[u]) { s += f[u]; continue } if (A >= 2310 && A <= 2324) { const w = { आ: "अा", ई: "इर्", ऊ: c ? "उू" : "उफ", ऐ: "एे", औ: "अाै", ऑ: "अाॅ" }; if (u === "ओ") { s += "अाे"; continue } if (w[u]) { s += w[u]; continue } } if (u === hs) { s += _0 + Ar; continue } if (u === "ौ") { s += _0 + "ै"; continue } const M = "ँ",
      d = "ॅ",
      m = "ं"; if (u === M) { s += d + m; continue } if (u === "ॉ") { s += _0 + "ॅ"; continue } s += u } return n === "remington-gail" ? po(s) : s }
const ho = new Set(["द्ध", "द्य", "द्व"]),
  go = new Set(["क", "ख", "ग", "घ", "च", "ज", "ण", "त", "थ", "ध", "न", "प", "ब", "भ", "म", "ल", "व", "श", "ष", "स", "र"]);

function po(x) { let n = x,
    r;
  do r = n, n = n.replace(/ि([क-हक़-य़]़?)्(?=([क-यऱ-हक़-य़]))/g, (c, s, a) => go.has(s[0]) || ho.has(s + "्" + a) ? c : s + "्ि"); while (n !== r); return n }
const mo = new Set(["remington-gail", "remington-cbi", "krutidev"]),
  vc = /[ऀ-ॿ]/;

function Ec(x, n) { try { return M0(K0(o0(x), n), n) } catch { return null } }
const cs = [];

function Jr(x, n, r) { if (!r || !mo.has(r) || !x || !n) return x; const c = `${r}${n}${x}`,
    s = cs.find(i => i.key === c); if (s) return s.value; const a = bo(x, n, r); return cs.unshift({ key: c, value: a }), cs.length > 4 && cs.pop(), a }

function bo(x, n, r) { const c = new Set(n.split(/\s+/).filter(Boolean)),
    s = new Map; for (const a of c) { if (!vc.test(a)) continue; const i = Ec(a, r);
    i && !s.has(i) && s.set(i, a) } return s.size === 0 ? x : x.replace(/\S+/g, a => { if (c.has(a) || !vc.test(a)) return a; const i = Ec(a, r); return i && s.get(i) || a }) }
const yo = { algorithm: "half_full", compareLimitedMatter: !0, allowTrailingOmissions: !1 },
  fr = x => [...x],
  w0 = x => fr(x).length,
  _o = x => /\s/.test(x),
  Lr = x => x.split(/\s+/).filter(Boolean),
  Us = x => Lr(x).join(" "),
  ko = { krutidev: [
      ["iz", "Á"],
      ["ç", "Á"],
      ["nz", "æ"],
      ["Ì", "í"],
      ["d`", "—"],
      ["Ñ", "—"],
      ["n`", "–"],
      ["Í", "ê"],
      ["Î", "ë"],
      ["Ÿ", "Ù"],
      ["Ï", "ì"],
      ["₹", "#"]
    ], english: [
      ["“", '"'],
      ["”", '"'],
      ["‘", "'"],
      ["’", "'"],
      ["—", "-"],
      ["—", "-"],
      ["–", "-"],
      ["₹", "Rs. "],
      ["é", "e"],
      ["°", " degree"],
      ["…", "..."]
    ], hindi: [
      ["—", "-"],
      ["–", "-"],
      ["—", "-"],
      ["—", "-"],
      ["–", "-"],
      ["°", " डिग्री "],
      ["…", "..."],
      ["₹", "रुपये "],
      ["ड़", "ड़"],
      ["ढ़", "ढ़"],
      ["श्‍च", "श्च"],
      ["$", "रुपये "],
      ["‌", ""],
      ["क्‍त", "क्त"]
    ] },
  Lc = "्",
  Ao = "‍",
  wo = [...[..."कखगघचजणतथधनपबभमलवसशष"].map(x => [x + Lc + Ao, x + Lc]), ["क्ष्‍", "क्ष्"],
    ["ः", ":"],
    ["ाॅ", "ॉ"],
    ["ड़", "ड़"],
    ["ढ़", "ढ़"]
  ];

function Pc(x, n = "hindi") { for (const [r, c] of ko[n]) x.includes(r) && (x = x.split(r).join(c)); if (n === "hindi")
    for (const [r, c] of wo) x.includes(r) && (x = x.split(r).join(c)); return x }

function Mo(x) { if (x <= 29) return 5 * x; if (x <= 59) return Math.trunc(x * 3.5); if (x <= 89) return 3 * x; if (x <= 179) return Math.trunc(x * 2.5); if (x <= 299) return 2 * x; if (x <= 419) return Math.trunc(x * 1.5); const n = x <= 599 ? 1.3 : x <= 899 ? 1.25 : x <= 1199 ? 1.18 : x <= 1499 ? 1.15 : 1.1; return Number(BigInt(x) * BigInt(n * 2 ** 52) / BigInt(2 ** 52)) }
const Co = { english: "任", hindi: "๒", krutidev: "๒" },
  So = { english: ".", hindi: "।", krutidev: "A" };

function wr(x, n) { if (!x) return !1; const r = fr(x); return (n ? n.includes(r[0]) : !/[\p{L}\p{N}]/u.test(r[0])) && (r.length === 1 || r.length === 2 && r[1] === " ") }

function Ic(x, n) { const r = []; let c = ""; for (const s of x) _o(s) ? (c && (r.push(c), c = ""), r.length && !r[r.length - 1].endsWith(" ") && (r[r.length - 1] += " ")) : n.includes(s) ? (c && (r.push(c), c = ""), r.push(s)) : c += s; return c && r.push(c), r }
const ar = x => x.endsWith(" ") ? x.slice(0, -1) : x,
  Gs = (x, n) => ar(x) === ar(n);

function Ys(x, n) { if (w0(x) !== w0(n)) return !1; const r = c => fr(c).map(s => s.codePointAt(0) < 255 ? s.toUpperCase() : s).join(""); return Gs(r(x), r(n)) }

function Ro(x, n) { const r = x.length,
    c = n.length,
    s = Array.from({ length: r + 1 }, () => new Int32Array(c + 1)); for (let o = 1; o <= r; o++) { const u = s[o],
      l = s[o - 1],
      h = x[o - 1]; for (let A = 1; A <= c; A++) u[A] = h === n[A - 1] ? l[A - 1] + 1 : Math.max(u[A - 1], l[A]) } const a = []; let i = r,
    f = c; for (; i > 0 && f > 0;) s[i][f] === s[i][f - 1] ? f-- : s[i][f] === s[i - 1][f] ? i-- : (a.push(x[i - 1]), i--, f--); return a.reverse() }

function Wo(x, n, r, c) { const s = []; let a = 0,
    i = 0,
    f = 0; const o = () => { s.push([x[a], n[i], i]), a++, i++ },
    u = () => { s.push(["", n[i], i]), i++ },
    l = () => { s.push([x[a], "", -1]), a++ }; for (; a < x.length && !(i >= n.length || f >= r.length);) { const h = Gs(x[a], r[f]),
      A = Gs(n[i], r[f]); if (h && A) o(), f++;
    else if (h) Ys(x[a], n[i]) ? o() : u();
    else if (A) Ys(x[a], n[i]) ? o() : l();
    else { const S = wr(x[a], c),
        C = wr(n[i], c);
      S === C ? o() : S ? l() : u() } } for (;;) { if (i >= n.length) return a === x.length - 1 && wr(x[a], c) && s.push([x[a], "", -1]), s; if (a >= x.length) { u(); continue } const h = wr(x[a], c),
      A = wr(n[i], c);
    h === A ? o() : h ? l() : u() } }

function To(x, n) { if (x.length !== n.length || x.length === 0) return !1; let r = 0; for (let c = 0; c < x.length; c++) x[c] !== n[c] && r++; return r === 1 }

function vo(x, n) { const [r, c] = x.length < n.length ? [n, x] : [x, n]; if (r.length !== c.length + 1) return !1; for (let s = 0; s < c.length; s++)
    if (r[s] !== c[s]) return [...r.slice(0, s), ...r.slice(s + 1)].join("") === c.join(""); return !0 }
const Eo = (x, n) => x.length === n.length && qc(x) === qc(n),
  qc = x => [...x].sort((n, r) => n.codePointAt(0) - r.codePointAt(0)).join("\0");

function Lo(x, n, r) { const c = r === "english",
    s = Co[r],
    a = Ic(x, s),
    i = Ic(Us(n) + " ", s),
    f = Ro(a, i),
    o = Wo(a, i, f, s),
    u = { addition: [], omission: [], substitution: [], spacing: [], caps: [], spelling: [], punct: [] },
    l = [],
    h = C => o[C][2] >= 0 ? [o[C][2]] : []; for (let C = 0; C < o.length; C++) { const [M, d] = o[C], m = ar(M), w = ar(d); if (m === w) { l.push({ passage: m, typed: w, cls: "correct", typedIdx: h(C) }); continue } if (m === "") { const g = !wr(d, s);
      g && u.addition.push(w), l.push({ passage: "", typed: w, cls: "addition", typedIdx: h(C), ks: g ? w0(w) + 1 : 0 }); continue } if (w === "") { wr(M, s) ? (u.punct.push(m), l.push({ passage: m, typed: "", cls: "punct", typedIdx: [], ks: w0(m) + 1 })) : (u.omission.push(m), l.push({ passage: m, typed: "", cls: "omission", typedIdx: [] })); continue } if (c && Ys(m, w)) { u.caps.push(d), l.push({ passage: m, typed: w, cls: "caps", typedIdx: h(C), ks: w0(d) + 1 }); continue } const W = fr(m),
      k = fr(w); if (Eo(W, k) || To(W, k) || vo(W, k)) { u.spelling.push(d), l.push({ passage: m, typed: w, cls: "spelling", typedIdx: h(C), ks: w0(d) + 1 }); continue } let y = !1; if (W.length > k.length && m.startsWith(w) && C < o.length - 1) { let g = w; for (let _ = C + 1; _ < o.length && o[_][0] === "" && m.startsWith(g); _++)
        if (g += ar(o[_][1]), g === m) { u.spacing.push(g + " "); const I = o.slice(C, _ + 1);
          l.push({ passage: m, typed: I.map(R => ar(R[1])).join(" "), cls: "spacing", typedIdx: I.flatMap(R => R[2] >= 0 ? [R[2]] : []), ks: w0(g + " ") + 1 }), C = _, y = !0; break } } else if (k.length > W.length && w.startsWith(m) && C < o.length - 1) { let g = m; for (let _ = C + 1; _ < o.length && o[_][1] === "" && w.startsWith(g); _++)
        if (g += ar(o[_][0]), g === w) { u.spacing.push(d), l.push({ passage: o.slice(C, _ + 1).map(I => ar(I[0])).join(" "), typed: w, cls: "spacing", typedIdx: h(C), ks: w0(d) + 1 }), C = _, y = !0; break } } y || (u.substitution.push(d), l.push({ passage: m, typed: w, cls: "substitution", typedIdx: h(C), ks: w0(d) + 1 })) } let A = 0; for (const C of ["addition", "substitution", "spacing", "caps", "spelling", "punct"])
    for (const M of u[C]) A += w0(M) + 1; const S = { engine: "engine1", typedTokens: i.map(ar), wordsTyped: i.length, correct: f.length, incorrect: i.length - f.length, substitution: u.substitution.length, addition: u.addition.length, omission: u.omission.length, spacing: u.spacing.length, caps: u.caps.length, spelling: u.spelling.length, punctuation: u.punct.length, wrongKs: A, weight: 0, detail: l, passageWords: Lr(x).length }; return S.weight = fa(S), S }

function Po(x, n, r) { let c = fr(x),
    s = fr(n); if (r === "." && (c = fr(x.toLowerCase()), s = fr(n.toLowerCase()), c.join("") === s.join(""))) return 1; if (Math.abs(c.length - s.length) > 1) return 0; const a = Math.min(c.length, s.length); let i = 0; for (; i < a && c[i] === s[i];) i++; if (c.length === s.length) { let f = i + 1; for (; f < a && c[f] === s[f];) f++; if (f >= a) return 2; const o = c.slice(); return [o[i], o[f]] = [o[f], o[i]], o.join("") === s.join("") ? 2 : 0 } return c.length < s.length ? c = [...c.slice(0, i), s[i], ...c.slice(i)] : s = [...s.slice(0, i), c[i], ...s.slice(i)], c.join("") === s.join("") ? 2 : 0 }
const Oc = (x, n) => Lr(x.split(n).join(n + " "));

function Io(x, n, r, c) { const s = So[r],
    a = Oc(x, s),
    i = Oc(n, s),
    f = i.length,
    o = a.length,
    u = Array.from({ length: f + 1 }, () => new Int32Array(o + 1)); for (let k = 1; k <= f; k++) { const y = u[k],
      g = u[k - 1],
      _ = i[k - 1]; for (let I = 1; I <= o; I++) { let R = Math.max(g[I], y[I - 1]);
      _ === a[I - 1] && R <= g[I - 1] && (R = g[I - 1] + 1), y[I] = R } } const l = new Int32Array(f + 2).fill(-1),
    h = new Int32Array(o + 2).fill(-1); let A = f,
    S = o; for (; A > 0 && S > 0;) { const k = u[A][S]; if (i[A - 1] === a[S - 1] && k === u[A - 1][S - 1] + 1) { if (k === u[A - 1][S]) { if (!(A < f && l[A + 1] >= 0 && !i[A - 1].endsWith(s))) { A--; continue } } else if (k === u[A][S - 1] && !(A < f && l[A + 1] >= 0 && !i[A - 1].endsWith(s))) { S--; continue } l[A] = S, h[S] = A, A--, S--; continue } u[A - 1][S] === k ? A-- : (u[A][S - 1] === k || A--, S--) } if (f > 5)
    for (let k = f - 5; k >= 1; k--) { const y = k + 5,
        g = l[y]; if (g === -1) continue; let _ = 0; for (let I = k; I < k + 10; I++) I <= f && l[I] >= 0 && Math.abs(l[I] - g) < 6 && _++;
      _ <= 4 && (l[y] = -1) }
  const C = { correct: [], omission: [], addsub: [], spacing: [], caps: [], spelling: [] },
    M = []; let d = 0,
    m = 0; for (; m < f;) { if (l[m + 1] >= 0) { const k = l[m + 1] - 1; for (let y = d; y < k; y++) C.omission.push(a[y]), M.push({ passage: a[y], typed: "", cls: "omission", typedIdx: [] });
      C.correct.push(i[m]), M.push({ passage: a[k], typed: i[m], cls: "correct", typedIdx: [m] }), d = k + 1, m++; continue } if (d + 1 < o && h[d + 1] === -1 && a[d] + a[d + 1] === i[m]) { C.spacing.push(i[m]), M.push({ passage: a[d] + " " + a[d + 1], typed: i[m], cls: "spacing", typedIdx: [m], ks: w0(i[m]) + 1 }), d += 2, m++; continue } if (d < o && m + 1 < f && h[d + 1] === -1 && l[m + 2] === -1 && i[m] + i[m + 1] === a[d]) { C.spacing.push(i[m] + " " + i[m + 1]), M.push({ passage: a[d], typed: i[m] + " " + i[m + 1], cls: "spacing", typedIdx: [m, m + 1], ks: w0(i[m] + " " + i[m + 1]) + 1 }), d += 1, m += 2; continue } if (d < o && h[d + 1] === -1) { if (i[m] === a[d]) C.correct.push(i[m]), M.push({ passage: a[d], typed: i[m], cls: "correct", typedIdx: [m] });
      else { const k = Po(i[m], a[d], s);
        k === 1 ? (C.caps.push(i[m]), M.push({ passage: a[d], typed: i[m], cls: "caps", typedIdx: [m], ks: w0(i[m]) + 1 })) : k === 2 ? (C.spelling.push(i[m]), M.push({ passage: a[d], typed: i[m], cls: "spelling", typedIdx: [m], ks: w0(i[m]) + 1 })) : (C.addsub.push(i[m]), M.push({ passage: a[d], typed: i[m], cls: "substitution", typedIdx: [m], ks: w0(i[m]) + 1 })) } d++ } else C.addsub.push(i[m]), M.push({ passage: "", typed: i[m], cls: "addition", typedIdx: [m], ks: w0(i[m]) + 1 });
    m++ } if (c)
    for (let k = d; k < o; k++) C.omission.push(a[k]), M.push({ passage: a[k], typed: "", cls: "omission", typedIdx: [], tail: !0 }); let w = 0; for (const k of ["addsub", "caps", "spelling", "spacing"])
    for (const y of C[k]) w += w0(y) + 1; const W = { engine: "engine2", typedTokens: i, wordsTyped: f, correct: C.correct.length, incorrect: f - C.correct.length, substitution: C.addsub.length, addition: C.addsub.length, omission: C.omission.length, spacing: C.spacing.length, caps: C.caps.length, spelling: C.spelling.length, punctuation: 0, wrongKs: w, weight: 0, detail: M, passageWords: Lr(x).length }; return W.weight = fa(W), W }
const fa = x => x.substitution + x.addition + x.omission + .5 * (x.spacing + x.caps + x.spelling) + .25 * x.punctuation;

function qo(x, n) { const r = x.split(" "),
    c = n.split(" "),
    s = []; let a = 0,
    i = 0; return c.forEach((f, o) => { o < r.length && f === r[o] ? (a++, s.push({ passage: r[o], typed: f, cls: "correct", typedIdx: [o] })) : (i += w0(f) + 1, s.push({ passage: o < r.length ? r[o] : "", typed: f, cls: "wrong", typedIdx: [o], ks: w0(f) + 1 })) }), { engine: "word_by_word", typedTokens: c, wordsTyped: c.length, correct: a, incorrect: c.length - a, substitution: 0, addition: 0, omission: 0, spacing: 0, caps: 0, spelling: 0, punctuation: 0, wrongKs: i, weight: 0, detail: s, passageWords: Lr(x).length } }

function Oo(x, n) { const r = Us(x).split(" "),
    c = n.trim() ? Us(n).split(" ") : [],
    s = []; let a = 0,
    i = 0; return c.forEach((f, o) => { const u = r.indexOf(f);
    u >= 0 ? (r.splice(u, 1), a++, s.push({ passage: f, typed: f, cls: "correct", typedIdx: [o] })) : (i += w0(f) + 1, s.push({ passage: "", typed: f, cls: "wrong", typedIdx: [o], ks: w0(f) + 1 })) }), { engine: "general", typedTokens: c, wordsTyped: c.length, correct: a, incorrect: c.length - a, substitution: 0, addition: 0, omission: 0, spacing: 0, caps: 0, spelling: 0, punctuation: 0, wrongKs: i, weight: 0, detail: s, passageWords: Lr(x).length } }

function No(x) { const n = x.config ?? yo; let r = Pc(x.passage.trim(), x.language); const c = Pc(x.typed, x.language); if (x.passageContinues && (r += " "), n.algorithm === "word_by_word") return qo(r, c); if (n.algorithm === "half_full" && n.allowRepeatTyping && (r = r + " " + r), n.compareLimitedMatter && (r = r.slice(0, Mo(c.length))), n.algorithm === "general") return Oo(r, c); const s = Io(r, c, x.language, n.allowTrailingOmissions); if (n.allowTrailingOmissions) return s; const a = Lo(r, c, x.language); return s.weight <= a.weight ? s : a }

function j0(x) { return x.length === 0 ? null : x.every(n => n.met) }
const Do = { speed: { en: "Speed", hi: "स्पीड" }, accuracy: { en: "Accuracy", hi: "शुद्धता" }, marks: { en: "Marks", hi: "अंक" }, score: { en: "Score", hi: "स्कोर" }, words: { en: "Words typed", hi: "टाइप किए शब्द" }, keystrokes: { en: "Keystrokes", hi: "कीस्ट्रोक" }, errors: { en: "Mistakes", hi: "गलतियाँ" }, correctKeys: { en: "Correct keys", hi: "सही कीज़" }, layout: { en: "Layout", hi: "लेआउट" } };

function Vs(x, n) { return (x.label ?? Do[x.key])[n] }
const ua = x => Number(x.toFixed(2)).toLocaleString("en-IN");

function gs(x, n) { const r = ua(n); return x.unit === "wpm" ? `${r} WPM` : x.unit === "percent" ? `${r}%` : r }

function Ko(x) { if (x.met || !(x.cmp === "min" ? x.value >= x.need : x.value <= x.need)) return x.value; const r = x.cmp === "min" ? Math.floor(x.value * 100) / 100 : Math.ceil(x.value * 100) / 100; return r === x.need ? x.cmp === "min" ? x.need - .01 : x.need + .01 : r }

function Bo(x, n) { if (x.text) return x.text[n]; const r = Vs(x, n),
    c = gs(x, Ko(x)),
    s = gs(x, x.need); return x.cmp === "max" ? n === "hi" ? `${r} ${c}, अधिकतम ${s}` : `${r} ${c}, at most ${s}` : n === "hi" ? `${r} ${c}, चाहिए ${s}` : `${r} ${c}, need ${s}` }

function Ho(x, n) { if (x.text) return x.text[n]; const r = Vs(x, n),
    c = ua(Math.abs(x.value - x.need)),
    s = gs(x, x.value); return x.value === x.need ? n === "hi" ? `${r} ${s}, ठीक निशान पर` : `${r} ${s}, right on the mark` : x.cmp === "max" ? n === "hi" ? `${r} ${s}, ${c} कम` : `${r} ${s}, ${c} under` : n === "hi" ? `${r} ${s}, ${c} ज़्यादा` : `${r} ${s}, ${c} over` }

function i1(x, n) { const r = j0(x); return r == null ? void 0 : (r ? x.map(s => Ho(s, n)) : x.filter(s => !s.met).map(s => Bo(s, n))).join(" · ") }

function f1(x) { const n = x.filter(r => !r.text); return n.find(r => !r.met) ?? n[0] }

function u1(x, n) { const r = gs(x, x.need); return x.cmp === "max" ? n === "hi" ? `अधिकतम ${r}` : `at most ${r}` : n === "hi" ? `चाहिए ${r}` : `need ${r}` }

function l1(x, n) { const r = Vs(x, n); switch (x.unit) {
    case "wpm":
      return "WPM";
    case "percent":
      return `% ${n==="hi"?r:r.toLowerCase()}`;
    case "marks":
      return x.max != null ? n === "hi" ? `/ ${x.max} अंक` : `/ ${x.max} marks` : n === "hi" ? "अंक" : "marks";
    default:
      return n === "hi" ? r : r.toLowerCase() } }

function d1(x, n) { const r = x?.find(c => c.key === n); return r ? r.met ? "green" : "red" : void 0 }

function la(x, n) { if (n === 0) return 0; const r = n / 60,
    s = x / 5 / r; return Math.round(s) }

function Fo(x, n, r) { if (n === 0) return 0; const c = la(x, n),
    s = n / 60,
    a = r / 5 / s; return Math.max(0, Math.round(c - a)) }

function jo(x, n) { if (n === 0) return 100; const r = x / n * 100; return Math.round(r * 100) / 100 }

function vs(x, n, r, c) { const s = la(x, c),
    a = Fo(x, c, r),
    i = jo(n, x); return { wpm: a, grossWPM: s, netWPM: a, accuracy: i, correctChars: n, incorrectChars: r, totalChars: x, timeElapsed: c } }

function h1(x) { const n = Math.floor(x / 60),
    r = Math.floor(x % 60); return `${n}:${r.toString().padStart(2,"0")}` }

function $o(x) { const { targetText: n, elapsedSec: r, errorCount: c = 0 } = x, s = Jr(x.composedTypedText, n, x.layoutId), a = o0(n).trim().split(/\s+/).filter(Boolean), i = o0(s).trim().split(/\s+/).filter(Boolean), f = a.length, o = i.length; let u = 0; for (let W = 0; W < o; W++) i[W] === a[W] && u++; const l = o - u,
    h = Math.max(0, f - o),
    A = s.length; if (r <= 0) return { totalWords: f, correctWords: u, incorrectWords: l, omittedWords: h, typedWords: o, grossWPM: 0, netWPM: 0, accuracy: o > 0 ? Math.round(u / o * 1e4) / 100 : 0, composedCharCount: A, grossWPM5char: 0, netWPM5char: 0 }; const S = r / 60,
    C = Math.round(o / S),
    M = Math.round(u / S),
    d = o > 0 ? Math.round(u / o * 1e4) / 100 : 0,
    m = Math.round(A / 5 / S),
    w = Math.max(0, Math.round((A - c) / 5 / S)); return { totalWords: f, correctWords: u, incorrectWords: l, omittedWords: h, typedWords: o, grossWPM: C, netWPM: M, accuracy: d, composedCharCount: A, grossWPM5char: m, netWPM5char: w } }

function g1(x, n, r) { const c = new Set(n),
    s = []; let a = -1; for (let l = 0; l < x.length; l++) { const h = x[l] === " ";!h && a === -1 && (a = l), h && a !== -1 && (s.push([a, l]), a = -1) } a !== -1 && s.push([a, x.length]); let i = 0,
    f = 0,
    o = 0; const u = []; for (const [l, h] of s) { if (r < h) { o++, u.push("omitted"); continue } let A = !1; for (let S = l; S < h; S++)
      if (c.has(S)) { A = !0; break } A ? (f++, u.push("incorrect")) : (i++, u.push("correct")) } return { totalWords: s.length, correctWords: i, incorrectWords: f, omittedWords: o, perWord: u } }
const Xs = new Set(["omission", "addition", "breakdown", "wrongWord", "missingHalant"]);

function zr(x) { const n = x.match(/^(.*?)([।.!?,;:]+)$/); return n ? { body: n[1], punct: n[2] } : { body: x, punct: "" } }

function Nc(x) { return /^[।.!?,;:]+$/.test(x) }

function Vr(x, n, r) { if (r === "hindi") { if (o0(x) === o0(n)) return null } else if (x === n) return null; const c = zr(x),
    s = zr(n); if (c.body === s.body && c.punct !== s.punct) return "punctuation"; if (r === "english" && x.toLowerCase() === n.toLowerCase()) return "capitalization"; const a = o0(x),
    i = o0(n),
    f = Array.from(a),
    o = Array.from(i),
    u = Math.max(f.length, o.length); let l = !0,
    h = !1,
    A = !1; for (let S = 0; S < u; S++) { const C = f[S] ?? "",
      M = o[S] ?? ""; if (C === M) continue; if (Sc(C) || Sc(M)) { h = !0, l = !1; continue } const d = C === "" ? !1 : Cc(C),
      m = M === "" ? !1 : Cc(M);
    d && m || C === "" && m || M === "" && d || (l = !1, A = !0) } return l ? "matra" : h && !A ? "missingHalant" : "wrongWord" }

function Uo(x) { const { targetText: n, totalWords: r, language: c } = x, s = Jr(x.composedTypedText, n, x.layoutId), a = o0(n), i = o0(s), f = { omission: 0, addition: 0, breakdown: 0, wrongWord: 0, missingHalant: 0, spacing: 0, punctuation: 0, matra: 0, capitalization: 0 }, o = [], u = /[ \t]{2,}/g; let l; for (;
    (l = u.exec(i)) !== null;) { const g = l[0].length - 1; for (let _ = 0; _ < g; _++) f.spacing++, o.push({ category: "spacing", weight: .5, typedWord: "  " }) } const h = i.replace(/[ \t]{2,}/g, " "),
    A = sa(a, h),
    S = a.trim().split(/\s+/).filter(Boolean),
    C = h.trim().split(/\s+/).filter(Boolean); let M = 0,
    d = 0,
    m = !1; for (let g = 0; g < A.length; g++) { if (m) { m = !1; continue } const _ = A[g],
      I = A[g + 1]; if (_.type === "match") { M++, d++; continue } if (I) { if (_.type === "ins" && I.type === "sub" && _.typed + I.typed === I.target) { f.breakdown++, o.push({ category: "breakdown", weight: 1, targetWord: I.target, typedWord: `${_.typed} ${I.typed}` }), M++, d += 2, m = !0; continue } if (_.type === "sub" && I.type === "ins" && _.typed + I.typed === _.target) { f.breakdown++, o.push({ category: "breakdown", weight: 1, targetWord: _.target, typedWord: `${_.typed} ${I.typed}` }), M++, d += 2, m = !0; continue } if (_.type === "del" && I.type === "sub" && _.target + I.target === I.typed) { f.spacing++, o.push({ category: "spacing", weight: .5, targetWord: `${_.target} ${I.target}`, typedWord: I.typed }), M += 2, d++, m = !0; continue } if (_.type === "sub" && I.type === "del" && _.target + I.target === _.typed) { f.spacing++, o.push({ category: "spacing", weight: .5, targetWord: `${_.target} ${I.target}`, typedWord: _.typed }), M += 2, d++, m = !0; continue } } if (_.type === "sub") { const R = Vr(_.target, _.typed, c); if (R === null) { M++, d++; continue } const G = Xs.has(R) ? 1 : .5;
      f[R]++, o.push({ category: R, weight: G, targetWord: _.target, typedWord: _.typed }), M++, d++; continue } if (_.type === "ins") { if (Nc(_.typed)) { f.punctuation++, o.push({ category: "punctuation", weight: .5, typedWord: _.typed }), d++; continue } const R = C[d - 1],
        G = C[d + 1],
        r0 = [];
      R && r0.push(R + _.typed), G && r0.push(_.typed + G); const X = S.slice(Math.max(0, M - 1), M + 2);
      r0.some(f0 => X.includes(f0)) ? (f.breakdown++, o.push({ category: "breakdown", weight: 1, typedWord: _.typed })) : (f.addition++, o.push({ category: "addition", weight: 1, typedWord: _.typed })), d++; continue } if (_.type === "del") { if (Nc(_.target)) { f.punctuation++, o.push({ category: "punctuation", weight: .5, targetWord: _.target }), M++; continue } const R = C[d - 1],
        G = C[d],
        r0 = R && R.endsWith(_.target),
        X = G && G.startsWith(_.target);!!(r0 || X) ? (f.spacing++, o.push({ category: "spacing", weight: .5, targetWord: _.target })) : (f.omission++, o.push({ category: "omission", weight: 1, targetWord: _.target })), M++; continue } } let w = 0,
    W = 0; for (const g of o) g.weight === 1 ? w++ : W++; const k = w + W / 2,
    y = r > 0 ? Math.round(k / r * 1e4) / 100 : 0; return { fullMistakes: w, halfMistakes: W, finalMistakes: k, errorPercent: y, perCategory: f, mistakes: o } }

function Go(x) { const { targetText: n, language: r, attemptedWords: c } = x, s = Jr(x.composedTypedText, n, x.layoutId), a = c != null ? n.trim().split(/\s+/).filter(Boolean).slice(0, c).join(" ") : n, i = o0(a), o = o0(s).replace(/[ \t]{2,}/g, " "), u = sa(i, o), l = []; for (const h of u)
    if (h.type === "match") l.push("correct");
    else if (h.type === "sub") { const A = Vr(h.target, h.typed, r);
    l.push(A === null ? "correct" : Xs.has(A) ? "full" : "half") } else h.type === "del" && l.push("full"); return l }
const Dc = 1,
  Yo = 2,
  zo = 1.9,
  Jo = .75;

function Vo(x, n) { if (x === n) return 0; let r = da(x, n); return n.length >= 2 && n.length < x.length && x.startsWith(n) && (r = Math.max(r, Jo)), 1 + (zo - 1) * (1 - r) }

function Xo(x, n) { const r = `${x}${n}`,
    c = as.find(f => f.key === r); if (c) return c.value; const s = x.trim().split(/\s+/).filter(Boolean).reverse(),
    a = n.trim().split(/\s+/).filter(Boolean).reverse(),
    i = Object.freeze(Zo(s, a).reverse().map(f => Object.freeze(f))); return as.unshift({ key: r, value: i }), as.length > 4 && as.pop(), i }
const as = [];

function Zo(x, n) { const r = x.length,
    c = n.length,
    s = new Map,
    a = M => { let d = s.get(M); return d === void 0 && (d = s.size, s.set(M, d)), d },
    i = x.map(a),
    f = n.map(a),
    o = new Map,
    u = (M, d) => { if (M === d) return 0; const m = a(M) * 1048576 + a(d); let w = o.get(m); return w === void 0 && (w = Vo(M, d), o.set(m, w)), w },
    h = ra(r, c, (M, d) => u(x[M - 1], n[d - 1]), Dc, (M, d) => i[M - 1] === f[d - 1] ? 0 : 1).get,
    A = []; let S = r,
    C = c; for (; S > 0 || C > 0;) { if (S > 0 && C > 0) { const M = u(x[S - 1], n[C - 1]); if (Math.abs(h(S, C) - (h(S - 1, C - 1) + M)) < 1e-9) { A.push(M === 0 ? { type: "match", target: x[S - 1], typed: n[C - 1] } : { type: "sub", target: x[S - 1], typed: n[C - 1] }), S--, C--; continue } } if (S > 0 && Math.abs(h(S, C) - (h(S - 1, C) + Dc)) < 1e-9) { A.push({ type: "del", target: x[S - 1] }), S--; continue } A.push({ type: "ins", typed: n[C - 1] }), C-- } return A.reverse() }
const os = [];

function bs(x) { const n = `${x.language}${x.attemptedWords??""}${x.layoutId??""}${x.targetText}${x.composedTypedText}`,
    r = os.find(s => s.key === n); if (r) return r.value.slice(); const c = Qo(x).map(s => Object.freeze(s)); return os.unshift({ key: n, value: c }), os.length > 4 && os.pop(), c.slice() }

function Qo(x) { const { targetText: n, language: r, attemptedWords: c } = x, s = Jr(x.composedTypedText, n, x.layoutId), a = n.trim().split(/\s+/).filter(Boolean), f = o0(s).replace(/[ \t]{2,}/g, " "), o = C => { const M = C != null ? a.slice(0, C).join(" ") : n,
      d = o0(M),
      m = []; for (const w of Xo(d, f))
      if (w.type === "match") m.push({ status: "correct", target: w.target, typed: w.typed });
      else if (w.type === "sub") { const W = Vr(w.target, w.typed, r);
      m.push({ status: W === null ? "correct" : Xs.has(W) ? "full" : "half", target: w.target, typed: w.typed, category: W ?? void 0 }) } else w.type === "del" ? m.push({ status: "omitted", target: w.target }) : m.push({ status: "extra", typed: w.typed }); return m }; if (c == null) return o(null); const u = f.trim() ? f.trim().split(/\s+/).length : 0,
    l = Math.max(c, u) + Yo; let h = Math.min(l, a.length),
    A = o(h); for (let C = 0; C < 3; C++) { const M = A.filter(m => m.status === "omitted").length,
      d = Math.min(l + M, a.length); if (d === h) break;
    h = d, A = o(h) } let S = A.length; for (; S > 0 && A[S - 1].status === "omitted";) S--; return S === A.length ? A : A.slice(0, S) }

function ti(x) { const n = `soni${x.language}${x.layoutId??""}${x.config?JSON.stringify(x.config):""}${x.passageEndCounts?1:0}${x.targetText}${x.composedTypedText}`,
    r = is.find(o => o.key === n); if (r) return { pairs: r.value.pairs.slice(), totals: { ...r.value.totals } }; const c = o0(Jr(x.composedTypedText, x.targetText, x.layoutId)),
    s = No({ passage: o0(x.targetText), typed: c, language: x.language, config: x.config, passageContinues: x.passageEndCounts }),
    a = s.detail.map(o => { if (o.cls === "correct") return Object.freeze({ status: "correct", target: o.passage, typed: o.typed }); if (o.cls === "omission" || o.cls === "punct") return Object.freeze({ status: "omitted", target: o.passage }); if (o.cls === "addition") return Object.freeze({ status: "extra", typed: o.typed }); const u = Vr(o.passage, o.typed, x.language) ?? (o.cls === "caps" ? "capitalization" : o.cls === "spacing" ? "spacing" : "punctuation"); return Object.freeze({ status: o.cls === "substitution" || o.cls === "wrong" ? "full" : "half", target: o.passage, typed: o.typed, category: u }) }),
    i = a.filter(o => o.status === "extra").length,
    f = { correct: s.correct, incorrect: Math.max(0, s.wordsTyped - s.correct - i), omitted: s.omission, extra: i, totalTyped: s.wordsTyped }; return is.unshift({ key: n, value: { pairs: a, totals: f } }), is.length > 4 && is.pop(), { pairs: a.slice(), totals: { ...f } } }
const is = [];

function ei(x) { return ti({ ...x, passageEndCounts: !0 }) }

function xi(x) { let n = 0,
    r = 0,
    c = 0,
    s = 0; for (const a of x) a.status === "correct" ? n++ : a.status === "omitted" ? c++ : a.status === "extra" ? s++ : r++; return { correct: n, incorrect: r, omitted: c, extra: s, totalTyped: n + r + s } }

function ni(x) { return xi(bs(x)) }
let fs = [new Int32Array(32), new Int32Array(32), new Int32Array(32)];

function da(x, n) { if (x === n) return 1; if (!x || !n) return 0; const r = x.length,
    c = n.length;
  fs[0].length < c + 1 && (fs = [new Int32Array(c + 1), new Int32Array(c + 1), new Int32Array(c + 1)]); let [s, a, i] = fs; for (let f = 0; f <= c; f++) a[f] = f; for (let f = 1; f <= r; f++) { i[0] = f; const o = x.charCodeAt(f - 1); for (let l = 1; l <= c; l++) { const h = n.charCodeAt(l - 1); let A = Math.min(a[l] + 1, i[l - 1] + 1, a[l - 1] + (o === h ? 0 : 1));
      f > 1 && l > 1 && o === n.charCodeAt(l - 2) && x.charCodeAt(f - 2) === h && (A = Math.min(A, s[l - 2] + 1)), i[l] = A } const u = s;
    s = a, a = i, i = u } return fs = [s, a, i], 1 - a[c] / Math.max(r, c) }
const ri = .5;

function p1(x, n, r) { const c = n ? new Set(n.toLowerCase().split(/\s+/).filter(Boolean).map(o => o.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")).filter(Boolean)) : null,
    s = { omission: [], substitution: [], incorrectWord: [], extra: [] }; for (const [o, u] of x.entries()) { if (u.status === "correct") continue; let l;
    u.status === "omitted" ? l = "omission" : u.status === "extra" ? l = "extra" : u.category !== "wrongWord" ? l = "incorrectWord" : l = da(u.target ?? "", u.typed ?? "") >= ri ? "incorrectWord" : "substitution"; const h = { bucket: l, target: u.target, typed: u.typed, category: u.category },
      A = r?.[o]; if (A && A !== u.typed && (h.keys = A), l === "extra" && c && u.typed) { const S = u.typed.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
      S && c.has(S) && (h.elsewhereInPassage = !0) } s[l].push(h) } const a = new Set,
    i = []; for (const o of x) { if (o.status === "correct") continue; const u = (o.target ?? o.typed ?? "").trim();!u || a.has(u) || (a.add(u), i.push(u)) } const f = s.omission.length + s.substitution.length + s.incorrectWord.length + s.extra.length; return { buckets: s, mistakeWords: i, total: f } }

function m1(x, n, r, c) { const s = r === "english-qwerty" ? "english" : "hindi",
    a = c.correctWords + c.incorrectWords,
    i = Go({ layoutId: r, targetText: x, composedTypedText: n, language: s, attemptedWords: a }),
    f = x.trim().split(/\s+/).filter(Boolean); let o = 0,
    u = 0; for (let l = 0; l < i.length; l++) i[l] === "correct" && (o += f[l].length, u++); return o + Math.max(0, u - 1) }

function b1(x) { const n = bs({ ...x, attemptedWords: x.composedTypedText.trim().split(/\s+/).filter(Boolean).length }),
    r = new Set,
    c = []; for (const s of n) { if (s.status === "correct" || s.status === "extra") continue; const a = (s.target ?? "").trim();!a || r.has(a) || (r.add(a), c.push(a)) } return c }
const si = 5,
  ci = { hindi: 25, english: 30 },
  ps = 5;

function q0(x) { return Math.round(x * 10) / 10 }

function h0(x) { return Math.round(x * 100) / 100 }

function ai(x) { const n = x * 100,
    r = Math.floor(n); return Math.abs(n - r - .5) < 1e-9 ? (r % 2 === 0 ? r : r + 1) / 100 : Math.round(n) / 100 }

function oi(x) { return Math.round(x * 1e3) / 1e3 }

function y1(x) { const { keystrokesTyped: n, wordsTyped: r, fullMistakes: c, halfMistakes: s, timeTakenSec: a, durationSec: i, language: f } = x, o = x.tolerance ?? si, u = ci[f], l = q0(c + s * .5), h = l > o ? q0((l - o) * 6) : 0, A = i / 60, S = q0(u * A), C = Math.round(S * ps), M = W => W === "keystroke" ? q0(n / ps) : r, d = W => W === "keystroke" ? n < C : r < S, m = (W, k) => { const g = (k === "duration" ? i : Math.max(1, a)) / 60,
      _ = M(W),
      I = Math.max(0, q0(_ - h)),
      R = g > 0 ? h0(_ / g) : 0,
      G = g > 0 ? h0(I / g) : 0,
      r0 = d(W),
      X = [{ key: "speed", value: G, need: u, cmp: "min", unit: "wpm", met: g > 0 && I / g >= u }, W === "keystroke" ? { key: "keystrokes", value: n, need: C, cmp: "min", unit: "keys", met: !r0 } : { key: "words", value: r, need: S, cmp: "min", unit: "words", met: !r0 }]; return { formula: W, timeBasis: k, minutes: g, grossWords: _, penaltyWords: h, netCorrectWords: I, grossWPM: R, netWPM: G, belowMinimum: r0, criteria: X, qualified: j0(X) === !0 } }, w = { "keystroke-duration": m("keystroke", "duration"), "keystroke-taken": m("keystroke", "taken"), "word-duration": m("word", "duration"), "word-taken": m("word", "taken") }; return { language: f, requiredWPM: u, admissibleErrors: o, fullMistakes: c, halfMistakes: s, totalErrors: l, keystrokesTyped: n, wordsTyped: r, minKeystrokes: C, minWords: S, official: w["keystroke-duration"], modes: w } }
const ii = { english: 35, hindi: 30 },
  fi = 10,
  Kc = .05,
  Bc = 95;

function _1(x) { const { typedWords: n, correctWords: r, keystrokesTyped: c, incorrectWords: s, omittedWords: a, extraWords: i, durationSec: f, applyPenalty: o = !0, language: u = "english", halfMistakes: l = 0, strictAccuracy: h = !1, currentRules: A = !0 } = x, S = ii[u], C = f / 60, M = Math.max(0, r - a), d = s + a + i + (A ? l : l / 2), m = Math.floor(A ? c * Kc / ps : n * Kc), w = Math.max(0, d - m), W = o ? w * fi : 0, k = Math.floor(c / ps), y = Math.max(0, k - W), g = C > 0 ? q0(k / C) : 0, _ = C > 0 ? q0(y / C) : 0, I = n + a, R = I <= 0 ? 0 : A ? Math.max(0, 100 - d * 100 / I) : r / I * 100, G = q0(R), r0 = R >= Bc, X = C > 0 && y / C >= S, y0 = [{ key: "speed", value: _, need: S, cmp: "min", unit: "wpm", met: X }, ...h ? [{ key: "accuracy", value: G, need: Bc, cmp: "min", unit: "percent", met: r0, max: 100 }] : []]; return { language: u, requiredWPM: S, typedWords: n, correctWords: r, incorrectWords: Math.max(0, n - r), omittedWords: a, effectiveCorrectWords: M, keystrokesTyped: c, totalErrors: d, permissibleErrors: m, extraErrors: w, deductedWords: W, grossWordCount: k, netWordCount: y, grossWPM: g, finalWPM: _, accuracy: G, criteria: y0, qualified: j0(y0) === !0, penaltyApplied: o, speedQualified: X, strictAccuracy: h, meetsStrictAccuracy: r0 } }
const ui = { hindi: 20, english: 30 };

function li(x, n) { return n === "english" ? x >= 81 ? 100 : x >= 71 ? 90 : x >= 61 ? 80 : x >= 51 ? 70 : x >= 41 ? 60 : x >= 30 ? 50 : Math.max(0, Math.round(x / 30 * 50)) : x >= 51 ? 100 : x >= 41 ? 90 : x >= 36 ? 80 : x >= 31 ? 70 : x >= 26 ? 60 : x >= 20 ? 50 : Math.max(0, Math.round(x / 20 * 50)) }

function di(x) { const { targetText: n, composedTypedText: r, elapsedSec: c, language: s, accurateWordCounts: a } = x, i = $o({ targetText: n, composedTypedText: r, elapsedSec: c, layoutId: x.layoutId }), f = w => Math.round(w * 10) / 10, o = c / 60, u = a ? a.typedWords : i.typedWords, l = a ? a.correctWords : i.correctWords, h = u - l, A = o > 0 ? f(u / o) : 0, S = o > 0 ? f(l / o) : 0, C = u > 0 ? f(l / u * 100) : 0, M = o > 0 ? l / o : 0, d = li(Math.floor(M + 1e-9), s), m = [{ key: "score", value: d, need: 50, cmp: "min", unit: "percent", met: d >= 50, max: 100 }]; return { language: s, minNWPM: ui[s], grossWPM: A, netWPM: S, accuracy: C, totalWordsTyped: u, correctWords: l, incorrectWords: h, charactersTyped: i.composedCharCount, scaledScore: d, criteria: m, qualified: j0(m) === !0 } }
const hi = 50,
  gi = 15;

function pi(x) { const { totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, omittedWords: a, timeTakenSec: i, durationSec: f, language: o } = x, u = hi, l = gi, h = Math.max(0, r - c - s), A = Math.max(0, a), S = h0(c + h0(s / 2) + A), C = r > 0 && n > 0 ? h0(S / n * 100) : 100, M = h0(u - C / 2), d = [{ key: "marks", value: M, need: l, cmp: "min", unit: "marks", met: M >= l, max: u }], m = j0(d) === !0, w = Math.max(0, r - c - s / 2), W = g => { const I = (g === "duration" ? f : Math.max(1, i)) / 60,
      R = I > 0 ? h0(r / I) : 0,
      G = I > 0 ? h0(w / I) : 0; return { timeBasis: g, minutes: I, grossWPM: R, netWPM: G, qualified: m } }, k = W("duration"), y = W("taken"); return { language: o, maxMarks: u, passMarks: l, totalWordsGiven: n, totalWordsTyped: r, omissions: A, correctWords: h, fullMistakes: c, halfMistakes: s, netWrongWords: S, errorPercent: C, marks: M, qualified: m, criteria: d, official: y, duration: k, taken: y } }
const mi = { english: 30, hindi: 25 };

function k1(x) { const { totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, extraSpaces: a, timeTakenSec: i, durationSec: f, language: o } = x, u = mi[o], l = q0(c + s * .5), h = Math.max(0, q0(r - l)), A = Math.max(0, n - r), S = n > 0 ? h0(h / n * 100) : 0, C = Math.round(u * (f / 60)), M = h >= C, d = m => { const W = (m === "duration" ? f : Math.max(1, i)) / 60; return { timeBasis: m, minutes: W, grossWPM: W > 0 ? h0(r / W) : 0, netWPM: W > 0 ? h0(h / W) : 0 } }; return { language: o, requiredWPM: u, minWordsToQualify: C, totalWordsGiven: n, totalWordsTyped: r, omissions: A, fullMistakes: c, halfMistakes: s, extraSpaces: a, netWrongWords: l, correctWords: h, accuracyPercent: S, qualified: M, duration: d("duration"), taken: d("taken") } }
const Es = 25,
  us = 9;

function bi(x, n) { const r = n === "hindi",
    c = r ? .0625 : .05,
    s = Math.min(ai(x * c), Es),
    a = [{ key: "marks", value: s, need: us, cmp: "min", unit: "marks", met: s >= us, max: Es }]; return { multiplier: c, maxWords: r ? 400 : 500, maxMarks: Es, minMarks: us, minWords: Math.round(us / c), marks: s, criteria: a, qualified: j0(a) === !0 } }

function yi(x, n) { const r = zr(x),
    c = zr(n); if (r.punct !== c.punct || !r.body || !c.body) return !1; if (Vr(r.body, c.body, "hindi") === "matra") return !0; const s = a => o0(a).replace(/औ/g, "ओ").replace(/ऐ/g, "ए").replace(/ई/g, "इ").replace(/ऊ/g, "उ").replace(/आ/g, "अ"); return s(r.body) === s(c.body) }

function _i(x, n) { const r = o => !!o && (o.status === "full" || o.status === "half"),
    c = x[n],
    s = x[n + 1],
    a = c.status === "omitted" || c.status === "extra" ? c.status : r(c) && s && (s.status === "omitted" || s.status === "extra") ? s.status : null; if (!a) return null; let i = -1,
    f = n; for (let o = n; o < x.length; o++) { if (x[o].status === a) { f = o; continue } if (i < 0 && r(x[o])) { i = o, f = o; continue } break } if (i < 0) return null; for (let o = f; o > n && o >= i; o--) { const u = x.slice(n, o + 1),
      l = x[i]; if (a === "omitted" && l.typed === u.map(h => h.target).join("")) return { kind: "joined", pieces: u.length, end: o }; if (a === "extra" && l.target === u.map(h => h.typed).join("")) return { kind: "split", pieces: u.length, end: o } } return null }

function ki(x, n) { const r = f => f ? zr(f).body : "",
    c = x[n],
    s = x[n + 1]; if (!c || !s) return null; const a = f => f.status === "full" || f.status === "half"; if (a(c) && a(s) && r(c.target) && r(c.target) === r(s.typed) && r(s.target) === r(c.typed)) return { end: n + 1 }; const i = x[n + 2]; return !i || !s.target || !s.typed || r(s.target) !== r(s.typed) ? null : c.status === "omitted" && i.status === "extra" && r(c.target) === r(i.typed) ? { end: n + 2 } : c.status === "extra" && i.status === "omitted" && r(c.typed) === r(i.target) ? { end: n + 2 } : null }

function Zs(x) { const n = x.targetText.trim().split(/\s+/).filter(Boolean),
    r = Math.min(n.length, x.paperWords ?? n.length),
    c = bs({ targetText: n.slice(0, r).join(" "), composedTypedText: x.composedTypedText, language: x.language, attemptedWords: 0, layoutId: x.layoutId }); let s = c,
    a = x.composedTypedText; if (x.ignoreBeyondPaper && r > 0 && c.filter(k => k.status !== "extra").length >= r) { let k = c.length - 1; for (; k >= 0 && c[k].status === "extra";) k--; if (k < c.length - 1) { s = c.slice(0, k + 1); const y = s.filter(_ => _.status !== "omitted").length,
        g = a.match(new RegExp(`^\\s*(?:\\S+\\s+){${Math.max(0,y-1)}}\\S+`));
      g && (a = g[0]) } } const i = !!x.everySlipFull,
    f = !!x.mpRulebook; let o = 0,
    u = 0,
    l = 0,
    h = 0,
    A = 0,
    S = 0,
    C = 0,
    M = 0,
    d = 0; const m = [],
    w = [];
  f && (s = s.map(k => x.language === "hindi" && k.status === "full" && k.target && k.typed && yi(k.target, k.typed) ? { ...k, status: "half", category: "matra" } : k)); for (let k = 0; k < s.length; k++) { const y = s[k]; if (f) { const g = ki(s, k); if (g) { l++, d++, u++, o += 2, C += 2; for (let I = k; I <= g.end; I++) w.push(I);
        k = g.end; continue } const _ = _i(s, k); if (_) { const I = _.kind === "joined" ? _.pieces - 1 : Math.min(_.pieces - 1, 2);
        h += I, M += I, o += _.kind === "joined" ? 1 : _.pieces, C += _.kind === "joined" ? _.pieces : 1; for (let R = k; R <= _.end; R++) m.push(R);
        k = _.end; continue } } if (y.status !== "extra" && C++, y.status !== "omitted" && o++, y.status === "correct") { u++; continue } if (y.status === "omitted") { S++; continue } if (y.status === "extra") { A++, l++; continue } y.status === "full" || i ? l++ : h++ } if (f) { const k = (o0(a).trim().match(/[ \t]{2,}/g) ?? []).length;
    h += k, M += k } i && (l += (o0(a).trim().match(/[ 	]{2,}/g) ?? []).length); const W = Math.max(0, r - C); return { given: r, typed: o, correct: u, full: l, half: h, spacing: M, spacingPairs: m, swaps: d, swapPairs: w, extra: A, omittedInside: S, reached: C, untypedTail: W, omitted: S + W, pairs: s, ignoredBeyondPaper: c.length - s.length } }

function Ai(x) { return Zs({ ...x, mpRulebook: !0 }) }

function wi(x) { return Zs({ ...x, everySlipFull: !0, ignoreBeyondPaper: !0 }) }

function Mi(x) { const { totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, timeTakenSec: a, durationSec: i, maxMarks: f, passMarks: o, requiredWPM: u } = x, l = Math.max(0, q0(r - c - s * .5)), h = x.omittedWords != null ? q0(c + s * .5 + x.omittedWords + (x.untypedTail ?? 0)) : Math.max(0, q0(n - l)), A = n > 0 ? oi(f / n) : 0, S = Math.max(0, Math.min(f, h0(f - h * A))), C = Math.max(1, a) / 60, M = [{ key: "marks", value: S, need: o, cmp: "min", unit: "marks", met: S >= o, max: f }, { key: "speed", value: h0(l / C), need: u, cmp: "min", unit: "wpm", met: l / C >= u }], d = j0(M) === !0, m = w => { const k = (w === "duration" ? i : Math.max(1, a)) / 60; return { timeBasis: w, minutes: k, grossWPM: k > 0 ? h0(r / k) : 0, netWPM: k > 0 ? h0(l / k) : 0 } }; return { requiredWPM: u, maxMarks: f, passMarks: o, errorPenalty: A, totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, netCorrectWords: l, totalWrongWords: h, marks: S, criteria: M, qualified: d, duration: m("duration"), taken: m("taken") } }
const Ls = 20,
  Ps = 10,
  Ci = 40,
  Si = 4,
  Ri = 400;

function Wi(x) { const { totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, omittedWords: a, timeTakenSec: i, durationSec: f } = x, o = c + s, u = o + Math.max(0, a), l = Math.max(0, r - o), h = Ls - u / Si, A = Math.max(0, h0(h)), S = [{ key: "marks", value: A, need: Ps, cmp: "min", unit: "marks", met: h >= Ps, max: Ls }], C = M => { const d = (M === "duration" ? f : Math.max(1, i)) / 60; return { timeBasis: M, minutes: d, grossWPM: d > 0 ? h0(r / d) : 0, netWPM: d > 0 ? h0(l / d) : 0 } }; return { maxMarks: Ls, passMarks: Ps, certificateWPM: Ci, totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, typedWrongWords: o, omittedWords: Math.max(0, a), totalWrongWords: u, netCorrectWords: l, marks: A, criteria: S, qualified: j0(S) === !0, taken: C("taken"), duration: C("duration") } }

function A1(x) { const { targetText: n, composedTypedText: r, timeTakenSec: c, durationSec: s, targetCorrectKD: a, speedKDPH: i } = x, f = n.trim().split(/\s+/).filter(Boolean), o = r.trim().split(/\s+/).filter(Boolean); let u = 0; for (let y = 0; y < o.length; y++) { const g = f[y]; if (g === void 0) break; const _ = Wc(o[y]),
      I = Wc(g),
      R = Math.min(_.length, I.length); for (let G = 0; G < R; G++) _[G] === I[G] && u++;
    y < o.length - 1 && y < f.length - 1 && u++ } const l = r.length,
    h = Math.max(0, l - u),
    A = l > 0 ? h0(u / l * 100) : 0,
    S = s / 3600,
    C = Math.max(1, c) / 3600,
    M = S > 0 ? Math.round(l / S) : 0,
    d = S > 0 ? Math.round(u / S) : 0,
    m = Math.round(l / C),
    w = Math.round(u / C),
    W = Math.round(d / 300),
    k = [{ key: "correctKeys", value: u, need: a, cmp: "min", unit: "keys", met: u >= a }]; return { targetCorrectKD: a, speedKDPH: i, grossKD: l, correctKD: u, wrongKD: h, accuracy: A, grossKDPH: M, correctKDPH: d, grossKDPHTaken: m, correctKDPHTaken: w, wpmEquivalent: W, criteria: k, qualified: j0(k) === !0, kdMargin: u - a } }
const Ti = { english: 90, hindi: 85 },
  vi = { english: 40, hindi: 30 };

function Ei(x) { const { totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, timeTakenSec: a, durationSec: i, language: f } = x, o = Ti[f], u = vi[f], l = Math.max(0, r - c - s * .5), h = r > 0 ? h0(l / r * 100) : 0, A = h >= o ? h0(h) : 0, S = d => { const w = (d === "duration" ? i : Math.max(1, a)) / 60,
      W = h0(r / w),
      k = h0(l / w),
      y = h >= o,
      g = k >= u,
      _ = y && g; return { timeBasis: d, grossWPM: W, netWPM: k, qualified: _, disqualReason: _ ? null : !y && !g ? "both" : y ? "wpm" : "accuracy" } }, C = S("duration"), M = S("taken"); return { language: f, requiredWPM: u, accuracyFloor: o, totalWordsGiven: n, totalWordsTyped: r, fullMistakes: c, halfMistakes: s, netCorrect: l, accuracy: h, marks: A, official: M, duration: C, taken: M } }
const Li = { english: 30, hindi: 25 },
  Hc = 85,
  Pi = { english: 450, hindi: 375 };

function Ii(x, n) { const r = n && n > 0 ? Math.min(n, 900) : 900; return Math.ceil(Pi[x] * r / 900 - 1e-9) }

function w1(x) { const { targetText: n, composedTypedText: r, timeTakenSec: c, language: s, durationSec: a } = x, i = o0(n), f = o0(r), o = i.trim().split(/\s+/).filter(Boolean), u = f.trim().split(/\s+/).filter(Boolean); let l = 0; for (let _ = 0; _ < u.length; _++) u[_] === o[_] && l++; const h = u.length,
    A = h - l,
    S = Math.max(c, 1) / 60,
    C = h0(h / S),
    M = h0(l / S),
    d = h > 0 ? h0(l / h * 100) : 0,
    m = Li[s],
    w = l / S,
    W = h > 0 ? l / h * 100 : 0,
    k = Ii(s, a),
    y = [{ key: "speed", value: M, need: m, cmp: "min", unit: "wpm", met: w >= m }, { key: "accuracy", value: d, need: Hc, cmp: "min", unit: "percent", met: W >= Hc, max: 100 }, { key: "words", value: h, need: k, cmp: "min", unit: "words", met: h >= k }],
    g = j0(y) === !0; return { language: s, requiredWPM: m, grossWords: h, correctWords: l, incorrectWords: A, grossWPM: C, netWPM: M, accuracy: d, criteria: y, qualified: g } }
const Fr = new Map;

function qi(x, n) { const r = `${n}${x}`,
    c = Fr.get(r); if (c !== void 0) return c; const s = M0(K0(o0(x), n), n); return Fr.size >= 4 && Fr.delete(Fr.keys().next().value), Fr.set(r, s), s }

function M1(x) { const { scoringSystem: n, targetText: r, composedTypedText: c, language: s, layoutId: a, wordStats: i, timeTakenSec: f, durationSec: o } = x; if (!n) return null; const u = i.correctWords + i.incorrectWords,
    l = s === "hindi" ? qi(r, a) : r,
    h = l.trim().split(/\s+/).filter(Boolean),
    A = h.slice(0, u).join(" "),
    S = Uo({ layoutId: a, targetText: A, composedTypedText: c, totalWords: u, language: s }),
    C = { fullMistakes: S.fullMistakes, halfMistakes: S.halfMistakes, timeTakenSec: f, durationSec: o, language: s }; switch (n) {
    case "rssb": { const M = ei({ layoutId: a, targetText: l, composedTypedText: c, language: s }).totals,
        d = bi(M.correct, s); return { marks: d.marks, maxMarks: d.maxMarks, qualified: d.qualified } }
    case "cpct": { const M = ni({ layoutId: a, targetText: l, composedTypedText: c, language: s, attemptedWords: u }),
        d = di({ layoutId: a, targetText: r, composedTypedText: c, elapsedSec: f, language: s, accurateWordCounts: { correctWords: M.correct, typedWords: M.totalTyped } }); return { marks: d.scaledScore, maxMarks: 100, qualified: d.qualified } }
    case "mp-police": { const M = Ai({ targetText: l, composedTypedText: c, language: s, layoutId: a }),
        d = pi({ ...C, totalWordsGiven: M.given, totalWordsTyped: M.typed, fullMistakes: M.full, halfMistakes: M.half, omittedWords: M.omitted }); return { marks: d.marks, maxMarks: d.maxMarks, qualified: d.qualified } }
    case "patna-hc": { const M = Ei({ ...C, totalWordsGiven: h.length, totalWordsTyped: u }); return { marks: M.marks, maxMarks: 100, qualified: M.official.qualified } }
    case "bombay-hc": { const M = Zs({ targetText: l, composedTypedText: c, language: s, layoutId: a, paperWords: Ri }),
        d = Wi({ totalWordsGiven: M.given, totalWordsTyped: M.typed, fullMistakes: M.full, halfMistakes: M.half, omittedWords: M.omitted, timeTakenSec: f, durationSec: o }); return { marks: d.marks, maxMarks: d.maxMarks, qualified: d.qualified } }
    case "ahc-ja":
    case "ahc-ro-aro": { if (x.maxMarks == null || x.passMarks == null || x.requiredWPM == null) return null; const M = n === "ahc-ro-aro" ? wi({ targetText: l, composedTypedText: c, language: s, layoutId: a }) : null,
        d = Mi({ ...C, totalWordsGiven: h.length, totalWordsTyped: M ? M.typed : u, ...M ? { fullMistakes: M.full, halfMistakes: M.half, omittedWords: M.omittedInside, untypedTail: M.untypedTail } : {}, maxMarks: x.maxMarks, passMarks: x.passMarks, requiredWPM: x.requiredWPM }); return { marks: d.marks, maxMarks: d.maxMarks, qualified: d.qualified } }
    default:
      return null } }
const Fc = "hindi-typing-keyboard-layout",
  ha = E.createContext(null);

function C1({ children: x, defaultLayout: n = "remington-gail" }) { const [r, c] = E.useState(() => { try { const h = localStorage.getItem(Fc); if (h && h in pr) return h } catch (h) { console.warn("Failed to load keyboard layout from localStorage:", h) } return n }), s = E.useRef(null), a = E.useCallback(h => { s.current === null && (s.current = f.current), c(h); let A = !1; return () => { if (A) return;
      A = !0; const S = s.current;
      s.current = null, S && (f.current = S, c(S)) } }, []), i = E.useCallback(h => { s.current = null, c(h) }, []), f = E.useRef(r);
  f.current = r, E.useEffect(() => { if (s.current === null) try { localStorage.setItem(Fc, r) } catch (h) { console.warn("Failed to save keyboard layout to localStorage:", h) } }, [r]); const o = pr[r] ?? pr["english-qwerty"];
  pr[r] || console.warn(`[keyboard] no layout "${r}" — falling back to english-qwerty`); const u = E.useMemo(() => new Map(o.rows.flat().map(h => [h.key, h])), [o]),
    l = { currentLayout: o, currentLayoutId: r, keyMap: u, setLayout: i, pinLayout: a, availableLayouts: pr }; return Ba.jsx(ha.Provider, { value: l, children: x }) }

function ga() { const x = E.useContext(ha); if (!x) throw new Error("useKeyboardLayout must be used within a KeyboardLayoutProvider"); return x }
const jc = new Set(["Shift", "Ctrl", "Alt", "Backspace", "Enter", "Tab", "CapsLock", "Space"]);

function Oi(x) { const n = pr[x]; if (!n) return new Map; const r = new Map,
    c = n.rows.flat(); for (const s of c) { const a = s.label;!a || jc.has(a) || s.shift && r.set(s.shift, { label: a, shift: !0 }) } for (const s of c) { const a = s.label;!a || jc.has(a) || s.normal && r.set(s.normal, { label: a, shift: !1 }) } if (x === "remington-gail" && !r.has("ऱ्") && r.set("ऱ्", { label: "4", shift: !0 }), x === "krutidev") { const s = new Set(["234", "235", "236", "237"]),
      a = Object.entries(so); for (const [i, f] of [...a.filter(([o]) => s.has(o)), ...a.filter(([o]) => !s.has(o))]) f !== "्य" && (r.has(f) || r.set(f, { label: `Alt+${Number(i)>=128?`0${i}`:i}`, shift: !1 })) } if (x === "remington-gail" || x === "remington-cbi")
    for (const [s, a] of Object.entries(co)) r.has(a) || r.set(a, { label: `Alt+${s}`, shift: !1 }); if (x === "inscript" || x === "remington-gail" || x === "remington-cbi")
    for (let s = 33; s <= 126; s++) { const a = String.fromCharCode(s); /[A-Za-z0-9]/.test(a) || r.has(a) || r.set(a, { label: `Alt+${s}`, shift: !1 }) }
  return r }
const Is = new Map;

function Xr(x) { return Is.has(x) || Is.set(x, Oi(x)), Is.get(x) }
const Qs = (() => { const x = {}; for (let r = 97; r <= 122; r++) { const c = String.fromCharCode(r);
    x[c] = [`Key${c.toUpperCase()}`, !1], x[c.toUpperCase()] = [`Key${c.toUpperCase()}`, !0] } const n = [
    ["1", "!", "Digit1"],
    ["2", "@", "Digit2"],
    ["3", "#", "Digit3"],
    ["4", "$", "Digit4"],
    ["5", "%", "Digit5"],
    ["6", "^", "Digit6"],
    ["7", "&", "Digit7"],
    ["8", "*", "Digit8"],
    ["9", "(", "Digit9"],
    ["0", ")", "Digit0"],
    ["-", "_", "Minus"],
    ["=", "+", "Equal"],
    ["[", "{", "BracketLeft"],
    ["]", "}", "BracketRight"],
    ["\\", "|", "Backslash"],
    [";", ":", "Semicolon"],
    ["'", '"', "Quote"],
    [",", "<", "Comma"],
    [".", ">", "Period"],
    ["/", "?", "Slash"],
    ["`", "~", "Backquote"]
  ]; for (const [r, c, s] of n) x[r] = [s, !1], x[c] = [s, !0]; return x })();

function S1(x, n) { const r = pr[n]; if (!r) throw new Error(`keyStringToTokens: unknown layout ${n}`); const c = new Map; for (const s of r.rows.flat()) c.set(s.key, s); return Array.from(x).map(s => { if (s === " ") return " "; const a = Qs[s],
      i = a ? a[1] ? c.get(a[0])?.shift : c.get(a[0])?.normal : void 0; if (!i) throw new Error(`keyStringToTokens: no ${n} key types "${s}"`); return i }) }
const Ni = 57344;

function Di(x) { return x === "ि" ? !1 : x === "र्" || /^[ऀ-ःऺ-ॏ॑-ॗॢॣ]/.test(x) }

function zs(x, n, r) { if (x === " ") return " "; const c = String.fromCharCode(Ni + x.charCodeAt(0)); return Di(n) && (r === void 0 || r === " ") ? " " + c : c }

function R1(x, n) { if (n !== "krutidev") return x; let r = x.normal,
    c = x.shift; for (const [s, [a, i]] of Object.entries(Qs)) a === x.key && (i && x.shift && (c = zs(s, x.shift, void 0)), !i && x.normal && (r = zs(s, x.normal, void 0))); return r === x.normal && c === x.shift ? x : { ...x, normal: r, shift: c } }

function W1(x, n) { const r = pr[n]; if (!r) return x; const c = new Map,
    s = new Map; for (const [o, [u, l]] of Object.entries(Qs)) s.set(`${u}|${l?1:0}`, o); for (const o of r.rows.flat())
    for (const [u, l] of [
        [o.normal, 0],
        [o.shift, 1]
      ]) { const h = s.get(`${o.key}|${l}`);
      u && h && !c.has(u) && c.set(u, h) }
  const a = Math.max(1, ...Array.from(c.keys(), o => o.length)); let i = "",
    f; for (let o = 0; o < x.length;) { if (x[o] === " ") { i += " ", f = " ", o++; continue } let u = !1; for (let l = Math.min(a, x.length - o); l > 0; l--) { const h = x.slice(o, o + l),
        A = c.get(h); if (A) { i += zs(A, h, f), f = A, o += l, u = !0; break } } u || (i += x[o], f = x[o], o++) } return i }

function T1(x) { if (x === " ") return x; let n = /^[ऀ-ःऺ-ॏ॑-ॗॢॣ]/.test(x) ? " " + x : x; return n.endsWith("्") && (n += "‍"), n }
const Ki = [{ seq: "त्त्", code: "0217", altFirst: !0 }, { seq: "त्त", code: "0217", altFirst: !0 }, { seq: "क्र", code: "0216", altFirst: !0 }, { seq: "क्त", code: "0228", altFirst: !0 }, { seq: "फ्र", code: "0221", altFirst: !0 }, { seq: "फ्", code: "0182", altFirst: !0 }, { seq: "ट्ट", code: "0205", altFirst: !0 }, { seq: "ट्ठ", code: "0206", altFirst: !0 }, { seq: "द्द", code: "0204", altFirst: !0 }, { seq: "ड्ड", code: "0207", altFirst: !0 }, { seq: "ह्न", code: "0224", altFirst: !0 }, { seq: "ह्म", code: "0227", altFirst: !0 }, { seq: "ह्य", code: "0225", altFirst: !0 }, { seq: "हृ", code: "0226", altFirst: !0 }, { seq: "उू", code: "0197", altFirst: !0 }, { seq: "ॅं", code: "0161", altFirst: !0 }, { seq: "य्य", code: "0184", altFirst: !0, len: 2 }];

function tc(x, n) { for (const r of Ki)
    if (x.startsWith(r.seq, n)) return { code: r.code, len: r.len ?? r.seq.length, altFirst: r.altFirst }; return x.startsWith("्र", n) && x[n - 1] === "ट" ? { code: "0170", len: 2, altFirst: !0 } : x.startsWith("ाॅ", n) && x[n + 2] !== "ं" ? { code: "0130", len: 2, altFirst: !1 } : null }

function v1(x, n, r) { return r !== "krutidev" || n < 0 || n >= x.length ? null : tc(x, n)?.code ?? null }

function E1(x, n, r, c = !1) { return r !== "krutidev" || c || n < 0 || n >= x.length ? !1 : tc(x, n)?.altFirst ?? !1 }

function Bi(x, n, r, c = !1) { const s = $c(x, n, r); if (n !== "krutidev") return [s]; const a = []; let i = !1,
    f = !1,
    o = ""; const u = l => { o && a.push(...$c(o, n, l ? r : o.endsWith("्") ? "x" : void 0)), o = "" }; for (let l = 0; l < x.length;) { const h = tc(x, l); if (!h) { o += x[l], l++; continue } u(!1), i || (f = h.altFirst), i = !0, a.push({ label: `Alt+${h.code}`, shift: !1 }), h.code === "0217" && h.len === 3 && a.push(Xr(n).get("ा") ?? { label: "K", shift: !1 }), l += h.len } return u(!0), i ? f && !c ? [a, s] : [s, a] : [s] }

function L1(x, n, r, c = !1) { const s = []; return Bi(x, n, r, c).forEach((a, i) => { i > 0 && s.push({ label: "or", shift: !1, or: !0 }), s.push(...a) }), s }

function P1(x, n) { const r = Xr(n).get(x)?.label; return r?.startsWith("Alt+") ? r.slice(4) : null }

function pa(x, n) { const r = Xr(n),
    c = Array.from(r.keys()),
    s = o => { const u = r.get(o); return u.label.startsWith("Alt+") ? [100, 0] : [1, u.shift ? 1 : 0] },
    a = x.length,
    i = new Array(a + 1).fill(null);
  i[a] = { keys: 0, shifts: 0, next: a, token: "" }; for (let o = a - 1; o >= 0; o--) { if (x[o] === " ") { const l = i[o + 1];
      i[o] = { keys: l.keys, shifts: l.shifts, next: o + 1, token: " " }; continue } let u = null; for (const l of c) { if (!l || !x.startsWith(l, o) || l.startsWith("्र") && x[o - 1] === "र") continue; const h = i[o + l.length]; if (!h) continue; const [A, S] = s(l), C = { keys: h.keys + A, shifts: h.shifts + S, next: o + l.length, token: l };
      (!u || C.keys < u.keys || C.keys === u.keys && C.shifts < u.shifts) && (u = C) } if (!u) { const l = i[o + 1];
      u = { keys: l.keys + 1e3, shifts: l.shifts, next: o + 1, token: x[o] } } i[o] = u } const f = []; for (let o = 0; o < a;) { const u = i[o];
    f.push(u.token), o = u.next } return f }
const ma = new Set(["भ्", "ध्", "घ्", "थ्", "ख्", "ण्"]);

function ba(x, n) { let r = pa(x, n); if (n === "remington-gail" || n === "remington-cbi") { const s = []; for (let a = 0; a < r.length; a++) { if (r[a] === "ॅ" && r[a + 1] === "ं" && r[a - 1] === "ा") { s.push("ँ"), a++; continue } s.push(r[a]) } r = s } if (n !== "krutidev") return r; const c = []; for (let s = 0; s < r.length; s++) { if (ma.has(r[s]) && r[s + 1] === "र") { c.push(r[s], "ा", "्र"), s++; continue } c.push(r[s]) } return c }

function I1(x, n) { const r = Xr(n); return ba(x, n).map(c => ({ token: c, hint: c === " " ? null : r.get(c) ?? null })) }

function $c(x, n, r) { if (!x) return []; const c = Xr(n),
    s = "्",
    a = n === "krutidev" && r !== void 0 && x.length >= 2 && x.endsWith(s) && !x.endsWith("र्") && (r === "" || /[\s।॥,.?!;:'"‘’“”)\]]/.test(r)),
    i = r === void 0 ? pa : ba; if (n === "krutidev" && r !== void 0 && (x === "'" || x === '"')) { const o = r !== "" && !/[\s।॥,.?!;:'"‘’“”)\]]/.test(r),
      u = x === "'" ? o ? "‘" : "’" : o ? "“" : "”",
      l = c.get(u); return l ? [l] : [] } let f; if (a) { const o = i(x.slice(0, -1), n),
      u = o[o.length - 1];
    f = u && ma.has(u + s) ? [...o.slice(0, -1), u + s] : [...o, s] } else f = i(x, n); return f.filter(o => o !== " ").map(o => c.get(o) ?? null).filter(o => o !== null) }
let ya = !1;

function q1(x) { ya = x }

function Uc(x, n, r) { return !r || !/^Key[A-Z]$/.test(x) ? n : n === "normal" ? "shift" : n === "shift" ? "normal" : n }

function O1(x) { return x.has("ShiftLeft") || x.has("ShiftRight") ? "shift" : "normal" }

function Hi(x) { return x === "CapsLock" || x === "ShiftLeft" || x === "ShiftRight" || x === "AltRight" || x === "ControlLeft" || x === "ControlRight" || x === "AltLeft" || x === "MetaLeft" || x === "MetaRight" }

function Fi() { const { currentLayout: x, keyMap: n } = ga(); return { getCharacterForKey(r, c = "normal", s = !1) { const a = n.get(r); if (!a) return ""; switch (Uc(r, c, s)) {
        case "shift":
          return a.shift;
        case "altgr":
          return a.altgr;
        case "altgr-shift":
          return a.altgrShift;
        default:
          return a.normal } }, findKeyMapping(r) { return n.get(r) }, getModifierState(r) { return r.has("ShiftLeft") || r.has("ShiftRight") ? "shift" : "normal" }, isTypeableKey(r) { return Hi(r) || r === "Backspace" || r === "Enter" || r === "Tab" || r === "Escape" ? !1 : n.has(r) }, getAllCharactersForKey(r) { const c = n.get(r); return c ? [c.normal, c.shift, c.altgr, c.altgrShift].filter(s => s !== "") : [] }, findKeysForCharacter(r) { const c = []; for (const s of n.values()) s.normal === r && c.push({ key: s.key, modifierState: "normal", keyMapping: s }), s.shift === r && c.push({ key: s.key, modifierState: "shift", keyMapping: s }); if (ya)
        for (const s of c) s.modifierState = Uc(s.key, s.modifierState, !0); return c.sort((s, a) => (s.modifierState === "normal" ? 0 : 1) - (a.modifierState === "normal" ? 0 : 1)) }, getKeyRow(r) { for (let c = 0; c < x.rows.length; c++)
        if (x.rows[c].some(s => s.key === r)) return c; return -1 }, getKeysInRow(r) { return r < 0 || r >= x.rows.length ? [] : x.rows[r] }, isValidKeyCombination(r, c) { return this.getCharacterForKey(r, c) !== "" }, currentLayout: x, keyMap: n } }
const ji = 5e3,
  Gc = [];
let qs = null;

function Js(x) { if (typeof MessageChannel > "u") { setTimeout(x, 0); return } if (!qs) { const r = new MessageChannel;
    r.port1.onmessage = () => { for (const c of Gc.splice(0)) c() }, r.port1.unref?.(), qs = r.port2 } Gc.push(x); const n = qs;
  queueMicrotask(() => n.postMessage(null)) }

function $i(x = {}) { const { duration: n, onComplete: r, updateInterval: c = 100, quiet: s = !1, onTick: a } = x, [i, f] = E.useState(0), [o, u] = E.useState(!1), l = E.useRef(0), h = E.useRef(0), A = E.useRef(0), [, S] = E.useState(0), C = E.useRef(a);
  E.useEffect(() => { C.current = a }); const M = E.useRef(!0);
  E.useEffect(() => (M.current = !0, () => { M.current = !1 }), []); const d = s ? l.current : i;
  h.current = d; const m = E.useRef(null),
    w = E.useRef(0),
    W = E.useRef(0),
    k = E.useRef(null),
    y = E.useRef(!1),
    g = E.useRef(r);
  E.useEffect(() => { g.current = r }); const _ = E.useRef(!1),
    I = E.useRef(() => {}),
    R = n ? Math.max(0, n * 1e3 - d) : 0,
    G = E.useCallback(k0 => { const v0 = W.current; if (v0 && m.current !== null) { const O0 = k0 - v0;
        (O0 > ji || O0 < 0) && (m.current += O0 - c) } W.current = k0 }, [c]),
    r0 = E.useCallback(() => { if (!m.current) return; const k0 = Date.now();
      G(k0); let v0 = k0 - m.current + w.current;
      n && (v0 = Math.min(v0, n * 1e3)); let O0 = !1; if (s) { const p = v0 > l.current ? v0 : l.current;
        O0 = p !== l.current, l.current = p; const v = A.current,
          O = p === 0 != (v === 0);
        (s === "silent" ? O : s === "up" ? O || Math.floor(p / 1e3) !== Math.floor(v / 1e3) : Math.floor(p / 1e3) !== Math.floor(v / 1e3) || Math.ceil(p / 1e3) !== Math.ceil(v / 1e3)) && (A.current = p, f(p)) } else f(p => v0 > p ? v0 : p);
      n && v0 >= n * 1e3 && !y.current && (y.current = !0, _.current = !1, u(!1), k.current !== null && (clearInterval(k.current), k.current = null), g.current?.()), s && Js(() => { M.current && (h.current = l.current, O0 && Js(() => { M.current && C.current?.() })) }) }, [n, G, s]);
  I.current = r0; const X = E.useCallback(() => { _.current || (_.current = !0, y.current = !1, m.current = Date.now(), W.current = m.current, u(!0), k.current !== null && clearInterval(k.current), k.current = window.setInterval(() => I.current(), c)) }, [c]),
    y0 = E.useCallback(() => { if (_.current && (_.current = !1, u(!1), k.current !== null && (clearInterval(k.current), k.current = null), m.current)) { const k0 = Date.now();
        G(k0), w.current += k0 - m.current, m.current = null } }, [G]),
    f0 = E.useCallback(() => { f(0), s && (l.current = 0, A.current = 0, h.current !== 0 && S(k0 => k0 + 1)), _.current = !1, u(!1), m.current = null, w.current = 0, W.current = 0, y.current = !1, k.current !== null && (clearInterval(k.current), k.current = null) }, [s]),
    I0 = E.useCallback(() => { u(!1), f0() }, [f0]);
  E.useEffect(() => () => { k.current !== null && clearInterval(k.current) }, []); const R0 = E.useCallback(() => h.current, []),
    ur = E.useCallback(() => n ? Math.max(0, n * 1e3 - h.current) : 0, [n]); return { elapsed: d, remaining: R, isRunning: o, start: X, pause: y0, reset: f0, stop: I0, getElapsed: R0, getRemaining: ur } }
const Os = 3e4,
  Ui = () => ({ highHz: 3200 + Math.random() * 800, clickGain: 1.1 + Math.random() * .15, lowHz: 800 + Math.random() * 200, thockGain: .65 + Math.random() * .1 }),
  _a = .2,
  Gi = .12 + _a,
  Yi = .03 + _a;

function zi(x, n, r, c, s) { const a = x.createBufferSource();
  a.buffer = c; const i = x.createBiquadFilter();
  i.type = "bandpass", i.frequency.value = s.highHz, i.Q.value = 1.2; const f = x.createGain();
  f.gain.setValueAtTime(s.clickGain, r), f.gain.exponentialRampToValueAtTime(.001, r + .025), a.connect(i), i.connect(f), f.connect(n); const o = x.createBufferSource();
  o.buffer = c; const u = x.createBiquadFilter();
  u.type = "lowpass", u.frequency.value = s.lowHz, u.Q.value = .6; const l = x.createGain();
  l.gain.setValueAtTime(s.thockGain, r), l.gain.exponentialRampToValueAtTime(.001, r + .04), o.connect(u), u.connect(l), l.connect(n); const h = x.createOscillator();
  h.type = "square", h.frequency.value = 4500; const A = x.createGain();
  A.gain.setValueAtTime(.28, r), A.gain.exponentialRampToValueAtTime(.001, r + .005), h.connect(A), A.connect(n), a.start(r), a.stop(r + .035), o.start(r), o.stop(r + .04), h.start(r), h.stop(r + .005) }

function Yc(x, n, r) { const c = x.createOscillator();
  c.type = "square", c.frequency.setValueAtTime(150, r), c.frequency.exponentialRampToValueAtTime(100, r + .1); const s = x.createBiquadFilter();
  s.type = "lowpass", s.frequency.value = 400, s.Q.value = 1; const a = x.createGain();
  a.gain.setValueAtTime(.55, r), a.gain.exponentialRampToValueAtTime(.001, r + .12), c.connect(s), s.connect(a), a.connect(n), c.start(r), c.stop(r + .12) }

function zc(x, n, r, c) { const s = x.createBufferSource();
  s.buffer = c; const a = x.createBiquadFilter();
  a.type = "bandpass", a.frequency.value = 1800, a.Q.value = .7; const i = x.createGain();
  i.gain.setValueAtTime(.2, r), i.gain.exponentialRampToValueAtTime(.001, r + .03), s.connect(a), a.connect(i), i.connect(n), s.start(r), s.stop(r + .03) }

function Jc(x, n, r) { const c = typeof window < "u" ? window.OfflineAudioContext : void 0; if (!c) return null; const s = new c(1, Math.ceil(x * n), x); return r(s, s.destination), s.startRendering() } class Ji { audioContext = null;
  enabled = !0;
  clickBuffers = [];
  bufferIndex = 0;
  POOL_SIZE = 10;
  renderedBackspace = [];
  renderedIncorrect = null;
  lastSoundAt = 0;
  restTimer = null;
  warmUpQueued = !1;
  wake() { if (!this.audioContext) { if (typeof window > "u" || !window.AudioContext) return !1;
      this.audioContext = new AudioContext, this.preGenerateClickBuffers(), this.prerenderSounds() } return this.audioContext.state === "suspended" && this.audioContext.resume().catch(() => {}), this.lastSoundAt = Date.now(), this.restTimer || (this.restTimer = setTimeout(() => this.rest(), Os)), !0 } rest() { this.restTimer = null; const n = this.audioContext; if (!n) return; const r = Date.now() - this.lastSoundAt; if (r < Os) { this.restTimer = setTimeout(() => this.rest(), Os - r); return } n.state === "running" && n.suspend().catch(() => {}) } warmUp() { if (this.audioContext || this.warmUpQueued || typeof window > "u" || !window.AudioContext) return;
    this.warmUpQueued = !0; const n = () => { this.warmUpQueued = !1, this.enabled && this.wake() },
      r = window.requestIdleCallback;
    r ? r(n, { timeout: 3e3 }) : setTimeout(n, 500) } preGenerateClickBuffers() { if (!this.audioContext) return; const n = this.audioContext,
      c = Math.floor(n.sampleRate * .035); for (let s = 0; s < this.POOL_SIZE; s++) { const a = n.createBuffer(1, c, n.sampleRate),
        i = a.getChannelData(0),
        f = Math.floor(n.sampleRate * .002); for (let o = 0; o < c; o++) { const u = Math.random() * 2 - 1; if (o < f) { const l = o / f;
          i[o] = u * l * .8 } else { const l = Math.exp(-(o - f) / (c * .18));
          i[o] = u * l * .5 } } this.clickBuffers.push(a) } } getClickBuffer() { if (this.clickBuffers.length === 0) return null; const n = this.clickBuffers[this.bufferIndex]; return this.bufferIndex = (this.bufferIndex + 1) % this.clickBuffers.length, n } setEnabled(n) { this.enabled = n, !n && this.audioContext?.state === "running" && this.audioContext.suspend().catch(() => {}) } isEnabled() { return this.enabled } prerenderSounds() { const n = this.audioContext; if (!n) return; const r = n.sampleRate;
    this.clickBuffers.forEach((c, s) => { Jc(r, Yi, (a, i) => zc(a, i, 0, c))?.then(a => { this.renderedBackspace[s] = a }).catch(() => {}) }), Jc(r, Gi, (c, s) => Yc(c, s, 0))?.then(c => { this.renderedIncorrect = c }).catch(() => {}) } playRendered(n) { const r = this.audioContext,
      c = r.createBufferSource();
    c.buffer = n, c.connect(r.destination), c.start(r.currentTime) } playCorrect() { if (!this.enabled || !this.wake() || !this.audioContext) return; const n = this.audioContext,
      r = this.getClickBuffer();
    r && zi(n, n.destination, n.currentTime, r, Ui()) } playIncorrect() { if (!this.enabled || !this.wake() || !this.audioContext) return; const n = this.audioContext; if (this.renderedIncorrect) { this.playRendered(this.renderedIncorrect); return } Yc(n, n.destination, n.currentTime) } playBackspace() { if (!this.enabled || !this.wake() || !this.audioContext) return; const n = this.audioContext,
      r = this.bufferIndex,
      c = this.getClickBuffer(); if (!c) return; const s = this.renderedBackspace[r]; if (s) { this.playRendered(s); return } zc(n, n.destination, n.currentTime, c) } playMilestone(n) { if (!this.enabled || !this.wake() || !this.audioContext) return; const r = this.audioContext,
      c = r.currentTime,
      s = (f, o, u, l) => { const h = r.createOscillator(),
          A = r.createGain();
        h.connect(A), A.connect(r.destination), h.frequency.value = f, h.type = "sine", A.gain.setValueAtTime(l, c + o), A.gain.exponentialRampToValueAtTime(.001, c + o + u), h.start(c + o), h.stop(c + o + u + .01) },
      a = [
        [
          [659, 0, .12],
          [784, .1, .18]
        ],
        [
          [523, 0, .1],
          [659, .09, .1],
          [784, .18, .2]
        ],
        [
          [523, 0, .09],
          [659, .08, .09],
          [784, .16, .09],
          [1047, .25, .22]
        ],
        [
          [523, 0, .09],
          [659, .08, .09],
          [784, .16, .09],
          [1047, .25, .1],
          [1319, .35, .35]
        ]
      ],
      i = .12 + n * .025;
    a[n - 1].forEach(([f, o, u]) => s(f, o, u, i)) } playCompletion() { if (!this.enabled || !this.wake() || !this.audioContext) return; const n = (c, s, a) => { const i = this.audioContext.createOscillator(),
          f = this.audioContext.createGain();
        i.connect(f), f.connect(this.audioContext.destination), i.frequency.value = c, i.type = "sine", f.gain.setValueAtTime(.12, s), f.gain.exponentialRampToValueAtTime(.01, s + a), i.start(s), i.stop(s + a) },
      r = this.audioContext.currentTime;
    n(523, r, .15), n(659, r + .1, .15), n(784, r + .2, .2) } }
const b0 = new Ji,
  vr = x => x.split(/\s+/).filter(Boolean);

function Vc(x, n) { const r = vr(x),
    c = vr(n); return r.length === 0 ? n.length > 0 : c.length > r.length ? !0 : c.length < r.length ? !1 : /\s$/.test(n) ? !0 : c[c.length - 1].length > r[r.length - 1].length }

function Ns(x, n) { const r = vr(x),
    c = vr(n); return r.length > 0 && c.length === r.length && !/\s$/.test(n) && c[c.length - 1].length >= r[r.length - 1].length }

function Vi(x, n) { if (!n.trim()) return []; const r = [],
    c = /\S+/g; for (let f = c.exec(x); f; f = c.exec(x)) r.push(f.index); const s = bs({ targetText: x, composedTypedText: n, language: "english", attemptedWords: vr(n).length }),
    a = new Set; let i = 0; for (const f of s) { if (f.status === "extra") { const o = r[Math.max(0, i - 1)];
      o !== void 0 && a.add(o); continue } f.status !== "correct" && r[i] !== void 0 && a.add(r[i]), i++ } return [...a].sort((f, o) => f - o) }

function Xi(x, n) { const r = vr(n),
    c = /\s$/.test(n) ? r.length : Math.max(0, r.length - 1),
    s = /\S+/g; let a = 0; for (let i = s.exec(x); i; i = s.exec(x)) { if (a === c) return i.index;
    a++ } return x.length }

function N1(x, n) { const c = (i => i.replace(/[\u2018\u2019\u201A\u2032]/g, "'").replace(/[\u201C\u201D\u201E\u2033]/g, '"').replace(/[\u2013\u2014\u2212]/g, "-").replace(/\u2026/g, "...").replace(/[\u00A0\u2007\u202F]/g, " "))(x),
    s = /[^\x20-\x7E]/; if (n !== void 0) { let i = 0; for (; i < n.length && i < c.length && n[i] === c[i];) i++; let f = 0; for (; f < n.length - i && f < c.length - i && n[n.length - 1 - f] === c[c.length - 1 - f];) f++; const o = c.slice(i, c.length - f); return s.test(o) ? { text: n, dropped: !0 } : { text: c, dropped: !1 } } const a = c.replace(/[^\x20-\x7E]/g, ""); return { text: a, dropped: a.length !== c.length } }
const Zi = 1.1,
  ec = x => x.split(/\s+/).filter(Boolean),
  xc = /^[\p{P}\p{S}]+$/u;

function Er(x) { let n = 0; for (const r of ec(x)) xc.test(r) || n++; return n }
const Qi = /([\u0915-\u0939\u0958-\u095F]\u093C?)\u094D\u093E/g,
  nc = (x, n) => o0(M0(x, n)).replace(Qi, "$1"),
  t1 = 5,
  ka = x => x.replace(/\s+/g, "").length;

function Aa(x, n) { const r = []; for (const c of ec(x)) { const s = c.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, "");
    s && r.push(s) } return n > 0 ? r.slice(-n) : [] }

function rc(x) { let n = ""; for (const r of ec(x)) n = xc.test(r) ? n + r : r; return n }

function wa(x, n) { const r = nc(x, n); return { words: Er(x), letters: ka(r), ending: Aa(r, t1), lastWritten: rc(r), layoutId: n } }

function ms(x, n, r = Zi) { const c = nc(n, x.layoutId),
    s = ka(c); return s >= x.letters * r ? !0 : s >= x.letters && Aa(c, x.ending.length).join(" ") === x.ending.join(" ") && rc(c).startsWith(x.lastWritten) }

function Ma(x, n, r) { if (r.length === 0) return !1; const c = Er(n); if (r.trim() === "") return c >= x.words && /\s$/.test(n); const s = Er(n + r); return s === c && c >= x.words && /\s$/.test(n) && xc.test(r.trim()) ? rc(nc(n, x.layoutId)) === x.lastWritten && ms(x, n) : s <= x.words || s <= c ? !1 : ms(x, n) }

function D1(x, n, r) { const c = wa(x, r); return Er(n) >= c.words || ms(c, n) }
const K1 = "In the real CPCT exam, Submit unlocks only after the whole passage is typed. Submit now?";

function e1(x, n, r) { if (r.startsWith(n) && r.length > n.length && Ma(x, n, r.slice(n.length))) return !0; const c = Er(r); if (c > x.words && c > Er(n) && ms(x, n)) return !0; const s = a => a.length - a.trimEnd().length; return c >= x.words && s(r) > Math.max(1, s(n)) }
const Xc = new Set(["krutidev"]);

function Zc(x, n) { if (!x.includes("्")) return x; let r = 0; for (const a of n) r += a; if (r !== x.length) return x; let c = "",
    s = 0; for (const a of n) { const i = x.slice(s, s + a);
    c += i === "्" ? i + "‌" : i, s += a } return c }

function B1(x, n) { return n.some(r => r > 0) ? x.split(" ").map((r, c) => " ".repeat(n[c] ?? 0) + r).join(" ") : x }
const Qc = /[क-हक़-य़]/;

function ta(x) { const n = [...x]; for (let r = 0; r < n.length; r++) { if (n[r] !== "ि" || !(Qc.test(n[r + 1] ?? "") || n[r - 1] === "्")) continue; let c = r; for (; c >= 2 && n[c - 1] === "्" && Qc.test(n[c - 2]);) c -= 2;
    c < r && (n.splice(r, 1), n.splice(c, 0, "ि")) } return n.join("") }
const ea = Intl.Segmenter,
  xa = ea ? new ea("hi", { granularity: "grapheme" }) : null;

function na(x) { if (!xa) return x.length; let n = 0; for (const r of xa.segment(x)) n++; return n }
const Ca = new Set(["remington-gail", "remington-cbi", "inscript"]);

function Ds(x, n, r) { return x.length < 2 || !Ca.has(r) || x.endsWith("्") ? !1 : x === "्र" ? /[\u0915-\u0939\u0958-\u095F]\u093C?$/.test(n) : /^[\u0915-\u0939\u0958-\u095F]/.test(x) }
const x1 = { e: "॥", f: "०", g: "१", h: "२", i: "३", j: "४", k: "५", l: "६", m: "७", n: "८", o: "९", p: "॰", P: "ॐ" };

function n1(x, n, r = "") { return !Ca.has(n) || x !== "" && r.startsWith(x) ? x : x1[x] ?? x }

function r1(x, n, r = "") { return n === "remington-gail" && /\u0931|\u0930\u093C/.test(x) && !r.startsWith("*") }
const s1 = ["wpm", "grossWPM", "netWPM", "accuracy", "correctChars", "incorrectChars", "totalChars", "timeElapsed"],
  H1 = [];

function F1({ targetText: x, mode: n, duration: r, onComplete: c, keyPress: s, isTutorMode: a = !1, backspaceMode: i = "unrestricted", spaceSkipFillsTyped: f = !0, allowTabSkip: o = !0, allowSpaceSkip: u = !0, wordByWordMode: l = !1, extraSpaces: h = !1, spaceRequiresWordLength: A = !1, earlySpaceMarker: S, keepTimerRunningOnComplete: C = !1, endOfPassage: M = "cursor", caretEditing: d = !1, quietClock: m = !1, quietStatsShown: w, keyTokens: W }) { const k = Fi(),
    { currentLayoutId: y } = ga(),
    g = E.useMemo(() => W ? W.join("") : K0(o0(x).replace(/\n/g, " "), y), [x, y, W]),
    _ = E.useMemo(() => r1(g, y), [g, y]),
    I = E.useMemo(() => { if (!W) return null; const T = new Map; let $ = 0; for (const x0 of W) T.set($, x0), $ += x0.length; return T }, [W]),
    [R, G] = E.useState(0),
    [r0, X] = E.useState(""),
    [y0, f0] = E.useState([]),
    [I0, R0] = E.useState(!1),
    [ur, k0] = E.useState(0),
    [v0, O0] = E.useState(0),
    [p, v] = E.useState(0),
    O = E.useCallback(T => v($ => Math.max(0, $ + T)), []),
    [H, z] = E.useState(""),
    N = E.useRef(""),
    e0 = E.useRef([]),
    i0 = E.useRef([]),
    C0 = (T, $) => T === $ || T !== void 0 && $ !== void 0 && Ks(T) === Ks($),
    Pr = (T, $) => o0(M0(T, y)) === o0(M0($, y)),
    Mr = E.useRef([]),
    $0 = E.useRef([]),
    Ir = E.useRef([]),
    [Sa, qr] = E.useState([]),
    s0 = E.useRef([]),
    Cr = T => T === void 0 ? { advance: 1, typedDelta: 1 } : Array.isArray(T) ? { advance: T[0], typedDelta: T[1] } : T < 0 ? { advance: 0, typedDelta: -T } : { advance: T, typedDelta: T };
  E.useEffect(() => { b0.warmUp() }, []); const Zr = E.useRef(null),
    B0 = E.useRef(new Set),
    Or = E.useRef([]),
    ys = T => { const $ = [...B0.current].filter(x0 => x0 >= T).map(x0 => x0 - T); return B0.current = new Set, $ },
    sc = (T, $) => (Zr.current === null && (Zr.current = T), Zr.current.slice(Math.max(0, T.length - $)).split(/\s+/).filter(Boolean).length > 2),
    L = E.useRef(""),
    _s = E.useRef(""),
    Qr = E.useRef(""),
    lr = E.useRef(0),
    [Ra, cc] = E.useState(null),
    ks = E.useRef(null),
    [Wa, dr] = E.useState(0),
    ac = E.useRef(() => {}),
    g0 = $i({ duration: n === "practice" ? r : void 0, onComplete: () => Dr(), quiet: m === "seconds" ? "up" : m ? "silent" : !1, onTick: m ? () => ac.current() : void 0 }),
    W0 = (M === "never" || M === "stop") && !a,
    oc = M === "stop" && !a,
    Sr = E.useMemo(() => oc ? wa(g, y) : null, [oc, g, y]),
    ts = E.useCallback(T => !!Sr && Ma(Sr, L.current + (l ? N.current : ""), T), [Sr, l]),
    Rr = d ? Ns(g, r0) || W0 && Vc(g, r0) : !W0 && R >= g.length,
    es = E.useRef(0),
    [As, ic] = E.useState({ wpm: 0, grossWPM: 0, netWPM: 0, accuracy: 100, correctChars: 0, incorrectChars: 0, totalChars: 0, timeElapsed: 0 }),
    Wr = E.useRef(As),
    fc = E.useRef(As),
    uc = E.useRef(w);
  uc.current = w; const lc = E.useRef({ typed: 0, errors: 0, completed: !1 });
  lc.current = { typed: r0.length, errors: y0.length, completed: Rr }; const xs = g0.getElapsed;
  ac.current = () => { const T = Date.now(),
      $ = lc.current; if (!(T - es.current > 200 || $.completed)) return; const x0 = xs(),
      u0 = Math.max(0, $.typed - lr.current),
      m0 = vs(u0, u0 - $.errors, $.errors, x0 > 0 ? x0 / 1e3 : 0);
    es.current = T, Js(() => { Wr.current = m0 }), dc(m0) }; const dc = T => { const $ = uc.current ?? s1,
        x0 = fc.current;
      $.every(m0 => m0 === "timeElapsed" ? Math.floor(x0.timeElapsed) === Math.floor(T.timeElapsed) : x0[m0] === T[m0]) || (fc.current = T, ic(T)) },
    Ta = m === "seconds" ? g0.elapsed === 0 ? -1 : Math.floor(g0.elapsed / 1e3) : m ? g0.elapsed === 0 : g0.elapsed;
  E.useEffect(() => { const T = Date.now(); if (T - es.current > 200 || Rr) { const $ = Math.max(0, r0.length - lr.current),
        x0 = vs($, $ - y0.length, y0.length, g0.elapsed > 0 ? g0.elapsed / 1e3 : 0);
      Wr.current = x0, m ? dc(x0) : ic(x0), es.current = T } }, [r0.length, y0.length, Ta, Rr]); const Nr = m ? Wr.current : As,
    hc = E.useRef(Nr);
  hc.current = Nr; const Dr = E.useCallback(T => { R0(!1), C || g0.pause(), c?.(m ? T ?? Wr.current : Nr) }, [g0, c, Nr, C, m]),
    mr = E.useCallback(() => { if (!m) return Dr; const T = Wr.current; return () => Dr(T) }, [Dr, m]),
    ws = E.useCallback(() => { if (!l || N.current.length === 0 || R >= g.length && !W0) return null; if (N.current.trim() === "") return N.current = "", i0.current = [], z(""), null; const T = R >= g.length; let $ = T ? R : g.indexOf(" ", R);
      $ === -1 && ($ = g.length); const x0 = g.slice(R, $),
        u0 = $ - R,
        m0 = N.current.replace(/^ +/, ""),
        H0 = N.current.length - m0.length,
        D = T ? [R] : [],
        L0 = m0 !== x0 && Pr(m0, x0); for (let P0 = 0; P0 < u0 && !L0; P0++) C0(m0[P0], x0[P0]) || D.push(R + P0);
      u0 > 0 && m0.length > u0 && D.length === 0 && !L0 && D.push(R + u0 - 1); const U0 = D.length > 0 ? [...y0, ...D] : y0;
      e0.current.push(L.current.length), Ir.current.push(R), Mr.current.push(i0.current.slice(H0)), Or.current.push(ys(H0)), $0.current.push(H0), h && qr([...$0.current]), i0.current = [], L.current += m0; const a0 = T ? R + m0.length : $;
      s0.current.push(T ? [m0.length, m0.length] : [u0, m0.length]); const t0 = L.current;
      X(t0), f0(U0), G(a0), N.current = "", z(""); const T0 = Math.max(0, t0.length - lr.current),
        br = m ? xs() : g0.elapsed,
        F0 = vs(T0, T0 - U0.length, U0.length, br > 0 ? br / 1e3 : 0); return { typedText: t0, errors: U0, stats: F0, currentIndex: a0 } }, [l, h, R, g, y0, g0.elapsed, m, xs, W0]),
    va = E.useCallback((T, $) => { if (!d) return !1; const x0 = L.current; return T === x0 ? !0 : $ === "delete" && i === "none" || !W0 && T.length >= x0.length && Vc(g, T) || Sr && $ === "insert" && e1(Sr, x0, T) ? !1 : (I0 || (R0(!0), g0.start()), L.current = T, X(T), G(Xi(g, T)), f0(Vi(g, T)), v(T.length), $ === "delete" && (k0(u0 => u0 + 1), requestAnimationFrame(() => b0.playBackspace())), Ns(g, T) && !Ns(g, x0) && requestAnimationFrame(() => b0.playCompletion()), !0) }, [d, i, g, I0, g0, W0, Sr]),
    gc = E.useCallback((T, $, x0 = !1) => { if (d || Rr) return;
      (T === "Enter" || T === "NumpadEnter") && !a && (T = "Space"), T !== "Backspace" && (Zr.current = null); { const q = l ? i0.current.length : s0.current.length; for (const K of B0.current) K >= q && B0.current.delete(K) } if (T === "Backspace" && l) { if (i === "none" || i === "current-and-previous" && sc(L.current + N.current, 1)) return; if (N.current.length > 0) { const d0 = Math.min(i0.current.pop() ?? 1, N.current.length),
            gr = N.current.slice(-d0) === " ",
            yr = N.current,
            rs = i0.current.length; if (d0 > 1 && (B0.current.has(rs) || Ds(yr.slice(-d0), yr.slice(0, -d0), y))) { B0.current.add(rs), i0.current.push(d0 - 1), N.current = yr.slice(0, -1), z(N.current), requestAnimationFrame(() => b0.playBackspace()), k0(Cs => Cs + 1); return } N.current = N.current.slice(0, -d0), z(N.current), requestAnimationFrame(() => b0.playBackspace()), k0(Cs => Cs + 1), gr || O(-1); return } if (i === "current-word" || e0.current.length === 0) return;
        requestAnimationFrame(() => b0.playBackspace()), k0(d0 => d0 + 1); const q = e0.current.pop();
        s0.current.pop(); const K = L.current.slice(q),
          F = Mr.current.pop() ?? [],
          j = new Set(Or.current.pop() ?? []),
          n0 = Math.min(F.pop() ?? 1, K.length),
          c0 = n0 > 1 && (j.has(F.length) || Ds(K.slice(-n0), K.slice(0, -n0), y));
        c0 && (j.add(F.length), F.push(n0 - 1)); const p0 = $0.current.pop() ?? 0;
        h && qr([...$0.current]); const Z = " ".repeat(p0) + K.slice(0, c0 ? -1 : -n0);
        i0.current = [...new Array(p0).fill(1), ...F], B0.current = new Set([...j].filter(d0 => d0 < F.length).map(d0 => d0 + p0)), c0 || O(-1), L.current = L.current.slice(0, q), X(L.current), N.current = Z, z(Z); const Q = R - 1,
          l0 = Ir.current.pop() ?? (Q > 0 ? g.lastIndexOf(" ", Q - 1) + 1 : 0);
        G(l0), f0(d0 => d0.filter(gr => gr < l0)); return } if (T === "Backspace" && (R > 0 || L.current.length > 0)) { if (i === "none") return; const q = s0.current,
          K = q[q.length - 1],
          F = typeof K == "number" && K > 1 && (B0.current.has(q.length - 1) || Ds(L.current.slice(-K), L.current.slice(0, -K), y)),
          j = Z => { B0.current.add(q.length - 1), requestAnimationFrame(() => b0.playBackspace()), k0(l0 => l0 + 1), q[q.length - 1] = K - 1; const Q = Math.max(Z, R - 1);
            G(Q), L.current = L.current.slice(0, -1), X(L.current), f0(l0 => l0.filter(d0 => d0 < Q)) }; if (i === "current-and-previous") { const Z = s0.current,
            Q = F ? 1 : Cr(Z[Z.length - 1]).typedDelta; if (sc(L.current, Q)) return } if (i === "current-word") { const Z = g.lastIndexOf(" ", R - 1),
            Q = Z === -1 ? 0 : Z + 1; if (R <= Q || s0.current.length === 0) return; if (F) { j(Q); return } requestAnimationFrame(() => b0.playBackspace()), k0(yr => yr + 1), O(-1); const { advance: l0, typedDelta: d0 } = Cr(s0.current.pop()), gr = Math.max(Q, R - l0);
          G(gr), d0 > 0 && (L.current = L.current.slice(0, -d0), X(L.current)), f0(yr => yr.filter(rs => rs < gr)); return } if (F) { j(0); return } requestAnimationFrame(() => b0.playBackspace()), k0(Z => Z + 1), O(-1); const n0 = Cr(s0.current.pop()); let c0 = n0.advance; const p0 = n0.typedDelta; for (; s0.current.length > 0;) { const Z = Cr(s0.current[s0.current.length - 1]); if (!(Z.advance > 0 && Z.typedDelta === 0)) break;
          s0.current.pop(), c0 += Z.advance, lr.current = Math.max(0, lr.current - Z.advance) } if (c0 === 0) p0 > 0 && (L.current = L.current.slice(0, -p0), X(L.current));
        else { const Z = R - c0;
          G(Z), p0 > 0 && (L.current = L.current.slice(0, -p0), X(L.current)), f0(Q => Q.filter(l0 => l0 < Z)) } return } if (T === "Space" && ts(" ")) return; if (T === "Space" && l && (R < g.length || W0)) { if (h && N.current.trim() === "") { N.current += " ", i0.current.push(1), z(N.current), O0(Q => Q + 1), I0 || (R0(!0), g0.start()); return } if (N.current.length === 0) return; if (R >= g.length) { const Q = N.current.replace(/^ +/, ""),
            l0 = N.current.length - Q.length; if (!Q) return;
          O(1), f0(d0 => [...d0, R]), e0.current.push(L.current.length), Ir.current.push(R), Mr.current.push([...i0.current.slice(l0), 1]), Or.current.push(ys(l0)), $0.current.push(l0), h && qr([...$0.current]), i0.current = [], L.current += `${Q} `, s0.current.push([Q.length + 1, Q.length + 1]), X(L.current), G(R + Q.length + 1), dr(0), N.current = "", z(""); return } let q = g.indexOf(" ", R);
        q === -1 && (q = g.length); const K = g.slice(R, q),
          F = q - R,
          j = N.current.replace(/^ +/, ""),
          n0 = N.current.length - j.length; if (A && j.length < F) { if (!S || j.split("").some((d0, gr) => !C0(d0, K[gr]))) return; const Q = K[j.length],
            l0 = C0(S, Q) ? S === "0" ? "1" : "z" : S;
          O(1), N.current += l0, i0.current.push(l0.length), z(N.current); return } O(1), I0 || (R0(!0), g0.start()); const c0 = [],
          p0 = j !== K && Pr(j, K); for (let Q = 0; Q < F && !p0; Q++) C0(j[Q], K[Q]) || c0.push(R + Q);
        F > 0 && j.length > F && c0.length === 0 && !p0 && c0.push(R + F - 1), c0.length > 0 && f0(Q => [...Q, ...c0]), e0.current.push(L.current.length), Mr.current.push(q < g.length || W0 ? [...i0.current.slice(n0), 1] : i0.current.slice(n0)), Or.current.push(ys(n0)), Ir.current.push(R), $0.current.push(n0), h && qr([...$0.current]), i0.current = [], L.current += j; let Z = q;
        q < g.length || W0 ? (L.current += " ", Z = q + 1, s0.current.push([F + 1, j.length + 1])) : s0.current.push([F, j.length]), X(L.current), G(Z), dr(0), N.current = "", z(""), !W0 && Z >= g.length && (requestAnimationFrame(() => b0.playCompletion()), setTimeout(mr(), 50)); return } if (T === "Space" && R < g.length) { if (g[R] !== " ") { const K = L.current[L.current.length - 1]; if (!(L.current.length > 0 && K !== " ") || !u) return; let j = g.indexOf(" ", R);
          j === -1 && (j = g.length); const n0 = j - R; if (I0 || (R0(!0), g0.start()), O(1), lr.current += n0, f) { const Z = g.slice(R, j);
            s0.current.push([n0, n0]), L.current += Z } else s0.current.push([n0, 0]); const c0 = R;
          f0(Z => [...Z, ...Array.from({ length: n0 }, (Q, l0) => c0 + l0)]); let p0 = j;
          (j < g.length || W0) && (L.current += " ", s0.current.push(1), p0 = j + 1), X(L.current), G(p0), dr(0), !W0 && p0 >= g.length && (requestAnimationFrame(() => b0.playCompletion()), setTimeout(mr(), 50)); return } if (!u) { const K = L.current[L.current.length - 1]; if (!(L.current.length > 0 && K !== " ")) return;
          I0 || (R0(!0), g0.start()), O(1), L.current += " ", s0.current.push(1), X(L.current); const j = R + 1;
          G(j), dr(0), !W0 && j >= g.length && (requestAnimationFrame(() => b0.playCompletion()), setTimeout(mr(), 50)); return } } if (T === "Enter" || T === "NumpadEnter") return; if (T === "Tab" && o) { const q = Qr.current || g[R] || ""; if (!q || R >= g.length || ts(q)) return; const K = q.length,
          F = R + K;
        I0 || (R0(!0), g0.start()), lr.current += K, s0.current.push([K, K]), L.current += q, X(L.current), G(F), f0(j => [...j, ...Array.from({ length: K }, (n0, c0) => R + c0)]), dr(0), !W0 && F >= g.length && (requestAnimationFrame(() => b0.playCompletion()), setTimeout(mr(), 50)); return } const u0 = T.startsWith("Char:"); if (!u0 && !k.isTypeableKey(T)) return;
      I0 || (R0(!0), g0.start()); const m0 = u0 ? o0(n1(T.slice(5), y, Qr.current)) : "",
        H0 = u0 ? "" : k.getCharacterForKey(T, $, x0),
        D = u0 ? m0 === "ॉ" && y === "krutidev" ? "ाॅ" : K0(m0, y) : T === "Digit4" && H0 === "*" && _ && !Qr.current.startsWith("*") ? "ऱ्" : H0; if (!D || ts(D)) return; if (l) { const q = !W0 && g.indexOf(" ", R) === -1,
          K = g.length - R,
          F = g.slice(R),
          j = () => N.current.replace(/^ +/, ""),
          n0 = na(M0(j(), y)),
          c0 = na(M0(F, y)); if (q && n0 >= c0 && !N.current.endsWith("्") && j().length >= K) return;
        N.current += D, i0.current.push(D.length), z(N.current), O(1), q && (j() === F || Pr(j(), F)) && (ws(), requestAnimationFrame(() => b0.playCompletion()), setTimeout(mr(), 50)); return } const L0 = D.length,
        U0 = g.slice(R, R + L0); let a0 = Za(D, U0); if (!a0) { const q = L.current + D,
          K = g.slice(0, R + L0),
          F = M0(q, y),
          j = M0(K, y);
        a0 = F === j } const t0 = "्",
        T0 = /र्[थव]्य/,
        br = q => !!q && _s.current === q; let F0 = null,
        P0 = 0; for (let q = s0.current.length - 1; q >= 0; q--) { const K = Cr(s0.current[q]); if (!K || K.advance !== 0 || K.typedDelta <= 0) break;
        P0 += K.typedDelta } const J = P0 ? L.current.slice(-P0) : "";
      J || (_s.current = ""); const hr = y === "krutidev" || y === "remington-gail" || y === "remington-cbi",
        ns = g.indexOf(" ", R),
        N0 = g.slice(R, ns === -1 ? void 0 : ns),
        Kr = y === "remington-gail" || y === "remington-cbi",
        mc = /^[ा-ॄॆ-ैॊ-ौ]$/,
        Ms = /^[ंँॅ]+$/,
        qa = J === "ा" || J.length >= 4 && J.endsWith(t0) || hr && J.includes("र्") || Kr && mc.test(J) && g[R] === "़" || Kr && Ms.test(J) && L.current.slice(0, -J.length).endsWith("इ") || y === "remington-cbi" && J === "ि" || J.length === 2 && J.endsWith(t0) && Ws(J[0]) || Kr && !l && br(J); if (a0 && qa && (a0 = !1), !a0 && J) { const q = J.endsWith(t0) ? J.slice(0, -1) : ""; if (D === "ा" && q.length >= 3 && g.startsWith(q, R)) { const K = M0(g.slice(0, R + q.length), y);
          M0(L.current + D, y) === K && (a0 = !0, F0 = q.length) } if (!a0 && D === "्र" && J === "ा" && g[R] === "र") { const K = M0(g.slice(0, R + 1), y);
          M0(L.current + D, y) === K && (a0 = !0, F0 = 1) } if (!a0 && hr && !l && !(D === "ि" && L.current.endsWith(t0))) { const K = o0(M0(L.current + D, y)); for (let F = 1; F <= N0.length && F <= 10; F++) o0(M0(g.slice(0, R + F), y)) === K && (a0 = !0, F0 = F) } } if (!a0 && Kr && !l && !J.includes("र्") && D !== "र्" && J.length + D.length <= 8) { const q = L.current.slice(0, L.current.length - J.length),
          K = N0.indexOf("र्"),
          F = M0(g.slice(g.lastIndexOf(" ", R - 1) + 1, ns === -1 ? void 0 : ns), y),
          j = q.endsWith(t0) || /^[क-ह]़?्/.test(J + D),
          n0 = K === 1 && /[थव]/.test(N0[0] === "ा" ? g[R - 2] ?? "" : N0[0]); if (K !== -1 && n0 && j && T0.test(F)) { const c0 = N0.indexOf("य", K),
            p0 = c0 === -1 ? N0.length : c0 + 1 + (/[ा-ौ]/.test(N0[c0 + 1] ?? "") ? 1 : 0),
            Z = [...N0.slice(0, p0)]; if ([...J + D].filter(l0 => l0 !== t0 && l0 !== "ा").every(l0 => { const d0 = Z.indexOf(l0); return d0 === -1 ? !1 : (Z.splice(d0, 1), !0) })) { L.current += D, X(L.current), s0.current.push(-D.length), _s.current = J + D, O(1), requestAnimationFrame(() => b0.playCorrect()); return } } } if (!a0 && hr && !l && N0.includes("र्")) { const q = L.current.slice(-1),
          K = D === "र्" && !J.includes("र्") && (Ws(q) || /[़-ौंँ]/.test(q)),
          F = D === "ा" && L.current.endsWith(t0) && !J; let j = !1; if (J.includes("र्") && J.length + D.length <= 12) { const n0 = N0.indexOf("र्"),
            c0 = [...N0.slice(0, n0 + 2)];
          j = [...J + D].filter(p0 => p0 !== t0 && p0 !== "ा").every(p0 => { const Z = c0.indexOf(p0); return Z === -1 ? !1 : (c0.splice(Z, 1), !0) }) } if (K || F || j) { L.current += D, X(L.current), s0.current.push(-D.length), O(1), requestAnimationFrame(() => b0.playCorrect()); return } } if (!a0 && Kr && !l) { const q = !J && mc.test(D) && g[R] === "़" && g[R + 1] === D,
          K = Ms.test(D) && (!J || Ms.test(J)) && L.current.slice(0, L.current.length - J.length).endsWith("इ") && g.startsWith("र्", R) && /[ंँॅ]/.test(g[R + 2] ?? ""),
          F = y === "remington-cbi" && D === "ि" && !J && g.startsWith("्रि", R),
          j = y === "remington-gail" && !J && D.length === 2 && D.endsWith(t0) && g[R] === "ि" && g.startsWith(D + "ा", R + 1); if (q || K || F || j) { L.current += D, X(L.current), s0.current.push(-D.length), O(1), requestAnimationFrame(() => b0.playCorrect()); return } } if (!a0 && !l && D === "ि" && L.current.endsWith("्") && (y === "remington-gail" || y === "krutidev") && g[R] === "ि") { L.current += D, X(L.current), s0.current.push(-D.length), O(1), requestAnimationFrame(() => b0.playCorrect()); return } if (!a0 && !J && !l) { const q = D.length >= 4 && D.endsWith(t0) ? D.slice(0, -1) : "",
          K = q && g.startsWith(q, R) && g[R + q.length] !== t0,
          F = D === "ा" && g[R] === "र" && L.current.endsWith(t0) && (y === "krutidev" || y === "remington-gail" || y === "remington-cbi"); if (K || F) { L.current += D, X(L.current), s0.current.push(-D.length), O(1), requestAnimationFrame(() => b0.playCorrect()); return } } const bc = "ि"; if (!a0 && y !== "remington-cbi" && y !== "krutidev") { const q = D === bc,
          K = g.slice(R, R + 8).includes(bc); if (q || K) { let F = R + L0; for (; F < g.length && g[F] !== " ";) F++; const j = L.current; let n0 = j.length; for (; n0 > 0 && j[n0 - 1] !== " ";) n0--; const c0 = j.slice(n0) + D,
            p0 = g.slice(R - (j.length - n0), F),
            Z = M0(c0, y),
            Q = M0(p0.slice(0, c0.length), y); if (Z === Q && (a0 = !0), !a0) { const l0 = p0.slice(0, c0.length);
            ta(c0) === ta(l0) && (a0 = !0) } } } const yc = "्"; if (!a0 && D.length >= 2 && D.endsWith(yc)) { const q = D.slice(0, -1),
          K = g[R],
          F = g[R + 1] || ""; if (q === K && Ws(q) && F !== yc) { L.current += D, X(L.current), s0.current.push(-D.length), O(1), requestAnimationFrame(() => b0.playCorrect()); return } } if (!a0 && W0 && R >= g.length && D === " " && (a0 = !0), a && !a0) { requestAnimationFrame(() => b0.playIncorrect()), cc(T), ks.current && clearTimeout(ks.current), ks.current = setTimeout(() => cc(null), 400), dr(q => q + 1); return } requestAnimationFrame(() => { a0 ? b0.playCorrect() : b0.playIncorrect() }); const _c = R + (F0 ?? L0); if (s0.current.push(F0 === null ? L0 : [F0, L0]), dr(0), L.current += D, X(L.current), O(1), G(_c), !a0)
        for (let q = 0; q < L0; q++) f0(K => [...K, R + q]);!W0 && _c >= g.length && (requestAnimationFrame(() => b0.playCompletion()), setTimeout(mr(), 50)) }, [d, R, g, Rr, I0, g0, Dr, mr, k, a, i, f, o, u, l, h, A, S, O, ws, W0, ts, _]);
  E.useEffect(() => { s.setOnKeyPress(gc) }, [gc, s]); const Ea = E.useCallback(() => { G(0), L.current = "", X(""), f0([]), R0(!1), dr(0), k0(0), O0(0), v(0), N.current = "", z(""), e0.current = [], i0.current = [], Mr.current = [], Or.current = [], $0.current = [], Ir.current = [], qr([]), g0.reset(), s0.current = [], B0.current = new Set, lr.current = 0 }, [g0]),
    pc = E.useMemo(() => { let T = R; if (l) { const t0 = H.replace(/^ +/, ""); if (T = R + t0.length, t0 && (y === "krutidev" || y === "remington-gail" || y === "remington-cbi")) { const T0 = g.indexOf(" ", R),
            br = (T0 === -1 ? g.length : T0) - R,
            F0 = [t0, t0.replace(/[ंॅ]+$/, "")].filter((P0, J) => J === 0 || P0 !== t0);
          t: for (const P0 of F0) { const J = M0(P0, y); for (let hr = Math.min(br, P0.length + 2); hr >= 1; hr--)
              if (M0(g.slice(R, R + hr), y) === J) { T = R + hr; break t } } } } if (T >= g.length) return ""; if (I) return I.get(T) ?? g[T]; const $ = "्",
        x0 = "र",
        u0 = g[T],
        m0 = g[T + 1] || "",
        H0 = g[T + 2] || "",
        D = ["क्ष्", "त्र", "द्ध", "द्य", "द्व", "श्र", "ज्ञ", "रू", "रु", "र्", "्र"],
        L0 = y === "krutidev"; if (L0 && (u0 === "'" || u0 === '"')) { const t0 = T > 0 ? g[T - 1] : " ",
          T0 = /[\s(\[{‘“]/.test(t0); return u0 === "'" ? T0 ? "‘" : "’" : T0 ? "“" : "”" } const U0 = new Set(["भ", "ध", "घ", "थ", "ख", "ण"]); if (L0) { const t0 = l ? H.replace(/^ +/, "") : r0,
          T0 = l ? T + 1 : T; if (t0.endsWith($ + "ा") && T0 >= 2 && g[T0] === x0 && g[T0 - 1] === $ && U0.has(g[T0 - 2])) return "्र"; if (u0 === x0 && T >= 2 && g[T - 1] === $ && U0.has(g[T - 2]) && t0.endsWith(g[T - 2] + $)) return "ा" } if ((y === "remington-gail" || y === "remington-cbi") && u0 === "ॅ" && m0 === "ं" && g[T - 1] === "ा") return "ँ"; for (const t0 of D)
        if (g.slice(T, T + t0.length) === t0 && k.findKeysForCharacter(t0).length > 0) return t0; const a0 = new Set(["भ", "ध", "घ", "थ", "श", "ष", "ख", "ण"]); if (L0 && m0 === $ && (H0 === "" || /[\s।॥,.?!;:'"‘’“”)\]]/.test(H0)) && k.findKeysForCharacter(u0).length > 0) return u0; if (m0 === $ && (H0 !== x0 || a0.has(u0))) { const t0 = u0 + $; if (k.findKeysForCharacter(t0).length > 0) return t0 } return g[T] || "" }, [R, g, k, y, I, l, H, r0]);
  Qr.current = pc; const La = E.useCallback(() => m ? Wr.current : hc.current, [m]),
    Pa = E.useMemo(() => { if (!Xc.has(y)) return r0; const T = l ? Mr.current.flat() : s0.current.map($ => Cr($).typedDelta); return Zc(r0, T) }, [r0, y, l]),
    Ia = E.useMemo(() => Xc.has(y) ? Zc(H, i0.current) : H, [H, y]); return { currentIndex: R, typedText: r0, errors: y0, typedDisplay: Pa, currentStats: Nr, getCurrentStats: La, timeElapsed: g0.elapsed, getElapsed: xs, modifierState: s.modifierState, isCompleted: Rr, reset: Ea, backspaceCount: ur, extraSpaceCount: v0, spacesBefore: Sa, keystrokeCount: p, wordBuffer: H, wordBufferDisplay: Ia, flushBuffer: ws, applyFreeText: va, pauseTimer: g0.pause, resumeTimer: g0.start, nextExpectedChar: pc, normalizedTarget: g, wrongKeyCode: Ra, consecutiveWrongAttempts: Wa } }
export { pi as $, so as A, co as B, b0 as C, Ks as D, $i as E, Wc as F, L1 as G, b1 as H, o1 as I, $o as J, C1 as K, g1 as L, D1 as M, H1 as N, K1 as O, m1 as P, B1 as Q, c1 as R, yo as S, N1 as T, Uo as U, h1 as V, d1 as W, Ei as X, w1 as Y, Hc as Z, Ai as _, E as a, k1 as a0, wi as a1, Mi as a2, Zs as a3, Wi as a4, ei as a5, A1 as a6, y1 as a7, I1 as a8, $c as a9, Fi as aa, R1 as ab, pr as ac, S1 as ad, zs as ae, W1 as af, T1 as ag, P1 as ah, v1 as ai, E1 as aj, i1 as ak, bi as al, xi as am, f1 as an, l1 as ao, u1 as ap, Jr as b, Pc as c, K0 as d, _1 as e, ti as f, Na as g, qi as h, ni as i, Ba as j, di as k, M1 as l, p1 as m, o0 as n, q1 as o, bs as p, Hi as q, Fa as r, No as s, O1 as t, ga as u, j0 as v, ja as w, F1 as x, a1 as y, M0 as z };
