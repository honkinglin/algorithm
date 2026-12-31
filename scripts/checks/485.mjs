import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/485.md', tracer: 'maxOnes', fn: 'findMaxConsecutiveOnes', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(12), 0, 1) }),
  brute: ({ nums }) => Math.max(...nums.join('').split('0').map((s) => s.length)),
}
