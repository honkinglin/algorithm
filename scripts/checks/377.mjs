import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/377.md', tracer: 'combinationSum4', fn: 'combinationSum4', args: ['nums', 'target'],
  gen: () => ({ nums: [...new Set(Array.from({ length: 1 + rnd(3) }, () => 1 + rnd(6)))], target: 1 + rnd(12) }),
  brute: ({ nums, target }) => { const go = (t) => (t === 0 ? 1 : t < 0 ? 0 : nums.reduce((a, x) => a + go(t - x), 0)); return go(target) },
}
