import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/583.md', tracer: 'deleteOperation', fn: 'minDistance', args: ['word1', 'word2'],
  gen: () => ({ word1: str('abc', 1 + rnd(6)), word2: str('abc', 1 + rnd(6)) }),
  brute: ({ word1, word2 }) => { let best = 0; for (let m = 0; m < 1 << word1.length; m++) { const s = [...word1].filter((_, i) => (m >> i) & 1); let k = 0; for (const c of word2) if (c === s[k]) k++; if (k === s.length) best = Math.max(best, s.length) } return word1.length + word2.length - 2 * best },
}
