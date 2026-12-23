import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/416.md', tracer: 'canPartition', fn: 'canPartition', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), 1, 5) }),
  brute: ({ nums }) => { const total = nums.reduce((a, b) => a + b, 0); for (let mask = 0; mask < 1 << nums.length; mask++) if (nums.reduce((a, v, i) => a + ((mask >> i) & 1 ? v : 0), 0) * 2 === total) return true; return false },
}
