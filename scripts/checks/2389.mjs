import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/2389.md', tracer: 'answerQueries', fn: 'answerQueries', args: ['nums', 'queries'],
  gen: () => ({ nums: ints(1 + rnd(7), 1, 9), queries: ints(1 + rnd(4), 1, 40) }),
  brute: ({ nums, queries }) => queries.map((q) => { const s = [...nums].sort((a, b) => a - b); let t = 0; let k = 0; for (const v of s) { if (t + v <= q) { t += v; k++ } else break } return k }),
}
