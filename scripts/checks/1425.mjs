import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/1425.md', tracer: 'constrainedSum', fn: 'constrainedSubsetSum', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(10), -9, 9), k: 1 + rnd(4) }),
  brute: ({ nums, k }) => { let best = -Infinity; for (let m = 1; m < 1 << nums.length; m++) { const ids = nums.map((_, i) => i).filter((i) => (m >> i) & 1); if (ids.every((v, i) => !i || v - ids[i - 1] <= k)) best = Math.max(best, ids.reduce((a, i) => a + nums[i], 0)) } return best },
}
