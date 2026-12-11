import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/275.md', tracer: 'hIndex2', fn: 'hIndex', args: ['citations'],
  gen: () => ({ citations: ints(1 + rnd(9), 0, 10).sort((a, b) => a - b) }),
  brute: ({ citations }) => { let best = 0; for (let h = 1; h <= citations.length; h++) if (citations.filter((c) => c >= h).length >= h) best = h; return best },
}
