import { ints, rnd, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/410.md', tracer: 'splitArray', fn: 'splitArray', args: ['nums', 'k'],
  gen: () => { const nums = ints(1 + rnd(8), 0, 20); return { nums, k: 1 + rnd(nums.length) } },
  brute: ({ nums, k }) => { const go = (i, left) => { if (left === 1) return sum(nums.slice(i)); let best = Infinity; for (let j = i + 1; j <= nums.length - left + 1; j++) best = Math.min(best, Math.max(sum(nums.slice(i, j)), go(j, left - 1))); return best }; return go(0, k) },
}
