import { a as l } from "./typing-engine-DEiMlmIA.js";
const r = "typingwale-test-settings",
  o = { fontSize: 22, backspaceMode: "unrestricted", highlightMode: "word", showScrollbar: !0, autoScroll: !1, wordLimitEnabled: !1, wordLimit: 450, soundEnabled: !1, examDuration: 900, hideInput: !1, showHint: !0, nightMode: !1, printToScreen: !1 },
  d = { full: "unrestricted", word: "current-word", "latest-word-only": "current-and-previous", disabled: "none" };

function u() { try { const e = localStorage.getItem(r); if (e) { const t = { ...o, ...JSON.parse(e) },
        n = d[t.backspaceMode]; return n && (t.backspaceMode = n), t } } catch {} return { ...o } }

function f() { const [e, t] = l.useState(u);

  function n(a, c) { t(i => { const s = { ...i, [a]: c }; try { localStorage.setItem(r, JSON.stringify(s)) } catch {} return s }) } return { settings: e, updateSetting: n } }
export { f as u };
