import { rnd } from './_gen.mjs'
// 按给定的隐藏数值出题，保证等式不矛盾
const truth = ({ equations, values, queries }) => {
  const w = new Map(), of = new Map()
  const find = (x) => { if (!of.has(x)) { of.set(x, x); w.set(x, 1) } if (of.get(x) === x) return [x, 1]; const [r, f] = find(of.get(x)); of.set(x, r); w.set(x, w.get(x) * f); return [r, w.get(x)] }
  equations.forEach(([a, b], i) => { const [ra, fa] = find(a), [rb, fb] = find(b); if (ra !== rb) { of.set(ra, rb); w.set(ra, (values[i] * fb) / fa) } })
  return queries.map(([a, b]) => { if (!of.has(a) || !of.has(b)) return -1; const [ra, fa] = find(a), [rb, fb] = find(b); return ra === rb ? fa / fb : -1 })
}
export default {
  page: 'docs/zh/grid-graph/399.md', tracer: 'evaluateDivision', fn: 'calcEquation', args: ['equations', 'values', 'queries'],
  gen: () => { const names = 'abcde'.split(''), val = names.map(() => [1, 2, 4, 5, 8][rnd(5)]); const pair = () => { const i = rnd(5); return [i, (i + 1 + rnd(4)) % 5] }; const E = Array.from({ length: 1 + rnd(5) }, pair); return { equations: E.map(([i, j]) => [names[i], names[j]]), values: E.map(([i, j]) => val[i] / val[j]), queries: Array.from({ length: 1 + rnd(4) }, () => [[...names, 'x'][rnd(6)], [...names, 'x'][rnd(6)]]) } },
  brute: truth,
  valid: (input, got) => { const a = typeof got === 'string' ? JSON.parse(got) : got; const want = truth(input); return a.length === want.length && want.every((v, i) => Math.abs(a[i] - v) <= 1e-6 * Math.max(1, Math.abs(v))) },
}
