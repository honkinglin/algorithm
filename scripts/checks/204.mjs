import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/204.md', tracer: 'countPrimes', fn: 'countPrimes', args: ['n'],
  gen: () => ({ n: rnd(31) }),
  brute: ({ n }) => Array.from({ length: n }, (_, i) => i).filter((i) => i > 1 && Array.from({ length: i - 2 }, (_, k) => k + 2).every((d) => i % d)).length,
}
