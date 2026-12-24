import { rnd, ints } from './_gen.mjs'
const s = (n) => ints(n, -9, 9).sort((a, b) => a - b)
export default {
  page: 'docs/zh/binary-search/4.md', tracer: 'findMedianSortedArrays', fn: 'findMedianSortedArrays', args: ['nums1', 'nums2'],
  gen: () => { const m = rnd(7), n = m ? rnd(7) : 1 + rnd(6); return { nums1: s(m), nums2: s(n) } },
  brute: ({ nums1, nums2 }) => { const a = [...nums1, ...nums2].sort((x, y) => x - y); const k = a.length >> 1; return a.length % 2 ? a[k] : (a[k - 1] + a[k]) / 2 },
}
