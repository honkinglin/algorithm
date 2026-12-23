import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/88.md', tracer: 'mergeSortedArray', fn: 'merge', args: ['nums1', 'm', 'nums2', 'n'], inplace: 0,
  gen: () => { const m = rnd(6), n = m ? rnd(5) : 1 + rnd(4); const s = (k) => ints(k, 1, 9).sort((a, b) => a - b); return { nums1: [...s(m), ...Array(n).fill(0)], m, nums2: s(n), n } },
  brute: ({ nums1, m, nums2 }) => [...nums1.slice(0, m), ...nums2].sort((a, b) => a - b),
}
