import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/456.md', tracer: 'find132', fn: 'find132pattern', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), -3, 6) }),
  brute: ({ nums: a }) => a.some((x, i) => a.some((y, j) => j > i && a.some((z, k) => k > j && x < z && z < y))),
}
