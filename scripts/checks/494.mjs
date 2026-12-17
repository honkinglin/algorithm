import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/494.md', tracer: 'findTargetSumWays', fn: 'findTargetSumWays', args: ['nums', 'target'],
  gen: () => { const nums = ints(1 + rnd(6), 0, 2); const s = sum(nums); return { nums, target: rnd(2 * s + 5) - s - 2 } },
  brute: ({ nums, target }) => { let c = 0; for (let m = 0; m < 1 << nums.length; m++) { let t = 0; nums.forEach((x, i) => { t += m >> i & 1 ? x : -x }); if (t === target) c++ } return c },
}
