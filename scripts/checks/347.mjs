import { rnd, ints } from './_gen.mjs'
const freq = (nums) => { const m = new Map(); nums.forEach((x) => m.set(x, (m.get(x) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1]) }
export default {
  page: 'docs/zh/heap/347.md', tracer: 'topKFrequent', fn: 'topKFrequent', args: ['nums', 'k'], unordered: true,
  // 题目保证答案唯一：随机到并列的情况就重抽
  gen: () => { for (;;) { const nums = ints(1 + rnd(10), -2, 3); const f = freq(nums); const k = 1 + rnd(f.length); if (k === f.length || f[k - 1][1] > f[k][1]) return { nums, k } } },
  brute: ({ nums, k }) => freq(nums).slice(0, k).map((e) => e[0]),
}
