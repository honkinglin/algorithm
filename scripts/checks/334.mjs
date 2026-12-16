import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/334.md', tracer: 'increasingTriplet', fn: 'increasingTriplet', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 0, 9) }),
  brute: ({ nums }) => { for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) for (let k = j + 1; k < nums.length; k++) if (nums[i] < nums[j] && nums[j] < nums[k]) return true; return false },
}
