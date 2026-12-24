import { ints, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/1755.md', tracer: 'closestSubsequence', fn: 'minAbsDifference', args: ['nums', 'goal'],
  gen: () => ({ nums: ints(1 + rnd(6), -9, 9), goal: rnd(41) - 20 }),
  brute: ({ nums, goal }) => { let best = Infinity; for (let m = 0; m < 1 << nums.length; m++) best = Math.min(best, Math.abs(nums.reduce((a, x, i) => a + ((m >> i) & 1 ? x : 0), 0) - goal)); return best },
}
