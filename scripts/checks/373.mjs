import { rnd, ints } from './_gen.mjs'
const arr = () => ints(1 + rnd(5), -3, 9).sort((a, b) => a - b)
export default {
  page: 'docs/zh/heap/373.md', tracer: 'kSmallestPairs', fn: 'kSmallestPairs', args: ['nums1', 'nums2', 'k'],
  gen: () => ({ nums1: arr(), nums2: arr(), k: 1 + rnd(10) }),
  brute: ({ nums1, nums2, k }) => nums1.flatMap((a) => nums2.map((b) => [a, b])).sort((x, y) => x[0] + x[1] - y[0] - y[1]).slice(0, k),
  // 和相同的数对取哪个都行：检查和的序列一致，且每个数对用的次数不超过它能组成的次数
  valid: ({ nums1, nums2, k }, got) => {
    const g = typeof got === 'string' ? JSON.parse(got) : got
    const all = nums1.flatMap((a) => nums2.map((b) => [a, b]))
    const want = all.map(([a, b]) => a + b).sort((a, b) => a - b).slice(0, k)
    const left = all.map(String)
    return JSON.stringify(g.map(([a, b]) => a + b).sort((a, b) => a - b)) === JSON.stringify(want) && g.every((p) => { const i = left.indexOf(String(p)); if (i < 0) return false; left.splice(i, 1); return true })
  },
}
