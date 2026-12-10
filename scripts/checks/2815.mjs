import { rnd, ints } from './_gen.mjs'
const md = (x) => Math.max(...String(x).split('').map(Number))
export default {
  page: 'docs/zh/hash-table/2815.md', tracer: 'maxSum', fn: 'maxSum', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), 1, 99) }),
  brute: ({ nums }) => { let b = -1; for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) if (md(nums[i]) === md(nums[j])) b = Math.max(b, nums[i] + nums[j]); return b },
}
