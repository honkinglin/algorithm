import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/2529.md', tracer: 'maximumCount', fn: 'maximumCount', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(11), -4, 4).sort((a, b) => a - b) }),
  brute: ({ nums }) => Math.max(nums.filter((v) => v < 0).length, nums.filter((v) => v > 0).length),
}
