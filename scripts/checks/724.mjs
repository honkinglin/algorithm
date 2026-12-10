import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/724.md', tracer: 'pivotIndex', fn: 'pivotIndex', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), -3, 3) }),
  brute: ({ nums }) => { for (let i = 0; i < nums.length; i++) if (sum(nums.slice(0, i)) === sum(nums.slice(i + 1))) return i; return -1 },
}
