function r(e) { return e.label ?? String(e.id) }

function s(e, n = "lesson") { return `${n==="exercise"?"Exercise":"Lesson"} ${r(e)}` }

function t(e) { return new Set(e.map(n => r(n).replace(/[a-z]$/, ""))).size }
export { r as a, t as e, s as l };
