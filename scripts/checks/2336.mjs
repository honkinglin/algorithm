import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/queue/2336.md', tracer: 'infiniteSet', fn: 'SmallestInfiniteSet', args: ['ops'], cls: { name: 'SmallestInfiniteSet', init: 0, ops: true },
  jsFn: run('new SmallestInfiniteSet()'),
  gen: () => ({ ops: Array.from({ length: 1 + rnd(12) }, () => (rnd(3) ? ['popSmallest'] : ['addBack', 1 + rnd(6)])) }),
  brute: ({ ops }) => { const s = new Set(Array.from({ length: 100 }, (_, i) => i + 1)); return ops.map(([f, x]) => { if (f === 'addBack') { s.add(x); return null } const v = Math.min(...s); s.delete(v); return v }) },
}
