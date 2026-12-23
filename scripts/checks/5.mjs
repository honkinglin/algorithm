import { rnd, str } from './_gen.mjs'
const pal = (t) => t === [...t].reverse().join('')
const longest = (s) => { let best = 0; for (let i = 0; i < s.length; i++) for (let j = i + 1; j <= s.length; j++) if (pal(s.slice(i, j))) best = Math.max(best, j - i); return best }
export default {
  page: 'docs/zh/string/5.md', tracer: 'longestPalindrome', fn: 'longestPalindrome', args: ['s'],
  gen: () => ({ s: str('abc', 1 + rnd(10)) }),
  brute: ({ s }) => longest(s),
  // 最长回文子串可能不止一个，只要是回文、是子串、长度最大就对
  valid: ({ s }, got) => typeof got === 'string' && s.includes(got) && pal(got) && got.length === longest(s),
}
