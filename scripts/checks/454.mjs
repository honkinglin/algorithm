import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/454.md', tracer: 'fourSumCount', fn: 'fourSumCount', args: ['nums1', 'nums2', 'nums3', 'nums4'],
  gen: () => { const n = 1 + rnd(3); return { nums1: ints(n, -2, 2), nums2: ints(n, -2, 2), nums3: ints(n, -2, 2), nums4: ints(n, -2, 2) } },
  brute: ({ nums1, nums2, nums3, nums4 }) => { let r = 0; for (const a of nums1) for (const b of nums2) for (const c of nums3) for (const d of nums4) if (a + b + c + d === 0) r++; return r },
}
