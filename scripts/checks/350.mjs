import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/350.md', tracer: 'intersectionII', fn: 'intersect', args: ['nums1', 'nums2'], unordered: true,
  gen: () => ({ nums1: ints(1 + rnd(8), 0, 5), nums2: ints(1 + rnd(8), 0, 5) }),
  brute: ({ nums1, nums2 }) => [...new Set(nums1)].flatMap((v) => Array(Math.min(nums1.filter((x) => x === v).length, nums2.filter((x) => x === v).length)).fill(v)),
}
