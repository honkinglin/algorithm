import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/2945.md', tracer: 'maxNonDecreasing', fn: 'findMaximumLength', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 1, 9) }),
  brute: ({ nums }) => {
    const go = (i, prev) => {
      if (i === nums.length) return 0
      let best = -Infinity
      for (let j = i + 1; j <= nums.length; j++) { const s = sum(nums.slice(i, j)); if (s >= prev) best = Math.max(best, 1 + go(j, s)) }
      return best
    }
    return go(0, 0)
  },
}
