import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/2841.md', tracer: 'almostUnique', fn: 'maxSum', args: ['nums', 'm', 'k'],
  gen: () => { const nums = ints(1 + rnd(9), 1, 5); return { nums, m: 1 + rnd(4), k: 1 + rnd(nums.length) } },
  brute: ({ nums, m, k }) => { let b = 0; for (let i = 0; i + k <= nums.length; i++) { const w = nums.slice(i, i + k); if (new Set(w).size >= m) b = Math.max(b, sum(w)) } return b },
}
