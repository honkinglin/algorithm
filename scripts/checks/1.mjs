import { rnd, ints } from './_gen.mjs'
const pairs = (nums, target) => { const out = []; for (let j = 0; j < nums.length; j++) for (let i = 0; i < j; i++) if (nums[i] + nums[j] === target) out.push([i, j]); return out }
export default {
  page: 'docs/zh/hash-table/1.md', tracer: 'twoSum', fn: 'twoSum', args: ['nums', 'target'],
  // 题目保证恰好一组解
  gen: () => { for (;;) { const nums = ints(2 + rnd(8), -9, 20); const a = rnd(nums.length); const b = (a + 1 + rnd(nums.length - 1)) % nums.length; const target = nums[a] + nums[b]; if (pairs(nums, target).length === 1) return { nums, target } } },
  brute: ({ nums, target }) => pairs(nums, target)[0],
}
