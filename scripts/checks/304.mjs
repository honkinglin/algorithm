import { ints, rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/prefix-sum/304.md', tracer: 'rangeSum2D', fn: 'NumMatrix', args: ['matrix', 'ops'], jsFn: run('new NumMatrix(...init)'), cls: { name: 'NumMatrix', init: 1, ops: true },
  gen: () => { const m = 1 + rnd(5), n = 1 + rnd(5); return { matrix: Array.from({ length: m }, () => ints(n, -5, 9)), ops: Array.from({ length: 1 + rnd(5) }, () => { const a = rnd(m), b = rnd(n); return ['sumRegion', a, b, a + rnd(m - a), b + rnd(n - b)] }) } },
  brute: ({ matrix, ops }) => ops.map(([, a, b, c, d]) => matrix.slice(a, c + 1).reduce((s, r) => s + r.slice(b, d + 1).reduce((x, y) => x + y, 0), 0)),
}
