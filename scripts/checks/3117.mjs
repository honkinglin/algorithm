import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/3117.md', tracer: 'minValueSum', fn: 'minimumValueSum', args: ['nums', 'andValues'],
  gen: () => ({ nums: ints(1 + rnd(8), 1, 7), andValues: ints(1 + rnd(3), 0, 7) }),
  brute: ({ nums, andValues }) => {
    const go = (i, j) => {
      if (j === andValues.length) return i === nums.length ? 0 : Infinity
      let best = Infinity, v = -1
      for (let k = i; k < nums.length; k++) { v &= nums[k]; if (v === andValues[j]) best = Math.min(best, nums[k] + go(k + 1, j + 1)) }
      return best
    }
    const r = go(0, 0)
    return r === Infinity ? -1 : r
  },
}
