import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/496.md', tracer: 'nextGreaterElement', fn: 'nextGreaterElement', args: ['nums1', 'nums2'],
  gen: () => { const nums2 = Array.from({ length: 12 }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, 1 + rnd(8)); return { nums1: nums2.filter(() => rnd(2)).sort(() => Math.random() - 0.5), nums2 } },
  brute: ({ nums1, nums2 }) => nums1.map((x) => nums2.slice(nums2.indexOf(x) + 1).find((y) => y > x) ?? -1),
}
