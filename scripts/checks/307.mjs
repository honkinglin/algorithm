import { ints, rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/prefix-sum/307.md', tracer: 'numArrayBIT', fn: 'NumArray', args: ['nums', 'ops'], jsFn: run('new NumArray(...init)'), cls: { name: 'NumArray', init: 1, ops: true },
  gen: () => { const n = 1 + rnd(8); return { nums: ints(n, -9, 9), ops: Array.from({ length: 1 + rnd(6) }, () => { if (rnd(2)) return ['update', rnd(n), rnd(19) - 9]; const a = rnd(n); return ['sumRange', a, a + rnd(n - a)] }) } },
  brute: ({ nums, ops }) => { const a = [...nums]; return ops.map(([f, x, y]) => { if (f === 'update') { a[x] = y; return null } return a.slice(x, y + 1).reduce((s, v) => s + v, 0) }) },
}
