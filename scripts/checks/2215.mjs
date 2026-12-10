import { rnd, ints } from './_gen.mjs'
const uniq = (a) => [...new Set(a)].sort((x, y) => x - y)
export default {
  page: 'docs/zh/hash-table/2215.md', tracer: 'findDifference', fn: 'findDifference', args: ['nums1', 'nums2'],
  gen: () => ({ nums1: ints(1 + rnd(6), 0, 6), nums2: ints(1 + rnd(6), 0, 6) }),
  brute: ({ nums1, nums2 }) => [uniq(nums1).filter((x) => !nums2.includes(x)), uniq(nums2).filter((x) => !nums1.includes(x))],
}
