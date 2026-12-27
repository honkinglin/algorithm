import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/376.md', tracer: 'wiggle', fn: 'wiggleMaxLength', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 0, 6) }),
  // 枚举所有子序列
  brute: ({ nums }) => { let best = 1; for (let m = 1; m < 1 << nums.length; m++) { const s = nums.filter((_, i) => (m >> i) & 1); const d = s.slice(1).map((v, i) => Math.sign(v - s[i])); if (d.every((x, i) => x && (!i || x !== d[i - 1]))) best = Math.max(best, s.length) } return best },
}
