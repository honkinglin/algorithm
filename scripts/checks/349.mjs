import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/349.md', tracer: 'intersection', fn: 'intersection', args: ['nums1', 'nums2'], unordered: true,
  gen: () => ({ nums1: ints(1 + rnd(8), 0, 9), nums2: ints(1 + rnd(8), 0, 9) }),
  brute: ({ nums1, nums2 }) => [...new Set(nums1.filter((v) => nums2.includes(v)))],
}
