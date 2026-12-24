import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/41.md', tracer: 'firstMissingPositive', fn: 'firstMissingPositive', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), -3, 10) }),
  brute: ({ nums }) => { let k = 1; while (nums.includes(k)) k++; return k },
}
