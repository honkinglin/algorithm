import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/169.md', tracer: 'majorityElement', fn: 'majorityElement', args: ['nums'],
  gen: () => { const n = 1 + rnd(12); const m = rnd(5); const k = (n >> 1) + 1 + rnd(n - (n >> 1)); const nums = [...Array(k).fill(m), ...ints(n - k, 0, 4)]; for (let i = nums.length - 1; i > 0; i--) { const j = rnd(i + 1); [nums[i], nums[j]] = [nums[j], nums[i]] } return { nums } },
  brute: ({ nums }) => [...nums].sort((a, b) => a - b)[nums.length >> 1],
}
