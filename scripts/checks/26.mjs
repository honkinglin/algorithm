import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/26.md', tracer: 'removeSortedDup', fn: 'removeDuplicates', args: ['nums'],
  gen: () => ({ nums: ints(rnd(11), -3, 6).sort((a, b) => a - b) }),
  brute: ({ nums }) => new Set(nums).size,
}
