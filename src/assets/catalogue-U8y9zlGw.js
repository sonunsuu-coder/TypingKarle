const w = [7, 30, 90, 180, 365],
  s = 90,
  b = { 7: { web: 49, win: 99, eff: 249 }, 30: { web: 99, win: 149, eff: 299 }, 90: { web: 199, win: 299, eff: 399 }, 180: { web: 299, win: 499, eff: 599 }, 365: { web: 499, win: 699, eff: 899 } },
  f = { win: { 7: 3, 30: 3, 90: 7, 180: 15, 365: 30 } };

function i(n, e) { return f[n]?.[e] ?? 0 }
export { s as D, w as P, b as a, i as b };
