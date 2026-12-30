import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/409.md', tracer: 'longestPalindromeLength', fn: 'longestPalindrome', args: ['s'],
  gen: () => ({ s: str('abAcd', 1 + rnd(12)) }),
  brute: ({ s }) => { const c = {}; for (const x of s) c[x] = (c[x] || 0) + 1; const v = Object.values(c); return v.reduce((a, n) => a + n - (n % 2), 0) + (v.some((n) => n % 2) ? 1 : 0) },
}
