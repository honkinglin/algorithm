import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/219.md', tracer: 'containsNearbyDuplicate', fn: 'containsNearbyDuplicate', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(10), 0, 5), k: rnd(5) }),
  brute: ({ nums, k }) => {
    for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) if (nums[i] === nums[j] && j - i <= k) return true
    return false
  },
}
