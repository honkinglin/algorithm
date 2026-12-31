import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/414.md', tracer: 'thirdLargest', fn: 'thirdMax', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), -3, 4) }),
  brute: ({ nums }) => { const d = [...new Set(nums)].sort((a, b) => b - a); return d.length >= 3 ? d[2] : d[0] },
}
