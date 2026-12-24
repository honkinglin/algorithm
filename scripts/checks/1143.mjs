import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/1143.md', tracer: 'lcsTable', fn: 'longestCommonSubsequence', args: ['text1', 'text2'],
  gen: () => ({ text1: str('abc', 1 + rnd(6)), text2: str('abc', 1 + rnd(6)) }),
  brute: ({ text1, text2 }) => { let best = 0; for (let m = 0; m < 1 << text1.length; m++) { const s = [...text1].filter((_, i) => (m >> i) & 1); let k = 0; for (const c of text2) if (c === s[k]) k++; if (k === s.length) best = Math.max(best, s.length) } return best },
}
