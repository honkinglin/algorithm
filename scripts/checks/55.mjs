import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/55.md', tracer: 'canJump', fn: 'canJump', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 0, 3) }),
  brute: ({ nums }) => { const seen = new Set([0]); for (const i of seen) for (let s = 1; s <= nums[i] && i + s < nums.length; s++) seen.add(i + s); return seen.has(nums.length - 1) },
}
