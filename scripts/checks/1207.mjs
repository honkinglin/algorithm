import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/1207.md', tracer: 'uniqueOccurrences', fn: 'uniqueOccurrences', args: ['arr'],
  gen: () => ({ arr: ints(1 + rnd(9), 0, 3) }),
  brute: ({ arr }) => { const m = {}; arr.forEach((x) => { m[x] = (m[x] ?? 0) + 1 }); const v = Object.values(m); return new Set(v).size === v.length },
}
