import { rnd, str } from './_gen.mjs'
const pal = (t) => t === [...t].reverse().join('')
export default {
  page: 'docs/zh/string/680.md', tracer: 'validPalindromeII', fn: 'validPalindrome', args: ['s'],
  gen: () => ({ s: str('ab', 1 + rnd(9)) }),
  brute: ({ s }) => pal(s) || [...s].some((_, i) => pal(s.slice(0, i) + s.slice(i + 1))),
}
