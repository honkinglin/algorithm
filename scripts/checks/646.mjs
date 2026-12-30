import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/646.md', tracer: 'pairChain', fn: 'findLongestChain', args: ['pairs'],
  gen: () => ({ pairs: Array.from({ length: 1 + rnd(6) }, () => { const a = rnd(12) - 3; return [a, a + 1 + rnd(4)] }) }),
  brute: ({ pairs }) => { let best = 0; for (let m = 1; m < 1 << pairs.length; m++) { const s = pairs.filter((_, i) => (m >> i) & 1).sort((a, b) => a[0] - b[0]); if (s.every((x, i) => !i || s[i - 1][1] < x[0])) best = Math.max(best, s.length) } return best },
}
