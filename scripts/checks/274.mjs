import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/274.md', tracer: 'hIndex', fn: 'hIndex', args: ['citations'],
  gen: () => ({ citations: ints(1 + rnd(10), 0, 12) }),
  brute: ({ citations: c }) => { let h = c.length; while (c.filter((v) => v >= h).length < h) h--; return h },
}
