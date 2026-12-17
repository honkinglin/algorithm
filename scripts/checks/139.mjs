import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/139.md', tracer: 'wordBreak', fn: 'wordBreak', args: ['s', 'wordDict'],
  gen: () => ({ s: str('ab', 1 + rnd(10)), wordDict: Array.from({ length: 1 + rnd(3) }, () => str('ab', 1 + rnd(3))) }),
  brute: ({ s, wordDict }) => { const go = (i) => i === s.length || wordDict.some((w) => s.startsWith(w, i) && go(i + w.length)); return go(0) },
}
