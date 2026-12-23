import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/448.md', tracer: 'findDisappearedNumbers', fn: 'findDisappearedNumbers', args: ['nums'],
  gen: () => { const n = 1 + rnd(10); return { nums: ints(n, 1, n) } },
  brute: ({ nums }) => nums.map((_, i) => i + 1).filter((v) => !nums.includes(v)),
}
