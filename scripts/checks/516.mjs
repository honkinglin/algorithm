import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/516.md', tracer: 'palindromeSubseq', fn: 'longestPalindromeSubseq', args: ['s'],
  gen: () => ({ s: str('abc', 1 + rnd(7)) }),
  brute: ({ s }) => {
    let best = 0
    for (let m = 1; m < 1 << s.length; m++) { const t = [...s].filter((_, i) => (m >> i) & 1); if (t.join('') === [...t].reverse().join('')) best = Math.max(best, t.length) }
    return best
  },
}
