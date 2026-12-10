import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/238.md', tracer: 'productExceptSelf', fn: 'productExceptSelf', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(7), -4, 4) }),
  brute: ({ nums }) => nums.map((_, i) => nums.reduce((p, x, j) => (j === i ? p : p * x), 1) + 0),
}
