import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1658.md', tracer: 'minOperations', fn: 'minOperations', args: ['nums', 'x'],
  gen: () => ({ nums: ints(1 + rnd(9), 1, 6), x: rnd(25) }),
  brute: ({ nums, x }) => {
    const n = nums.length
    let best = Infinity
    for (let a = 0; a <= n; a++) for (let b = 0; a + b <= n; b++) {
      if (sum(nums.slice(0, a)) + sum(nums.slice(n - b)) === x) best = Math.min(best, a + b)
    }
    return best === Infinity ? -1 : best
  },
}
