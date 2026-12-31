import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/441.md', tracer: 'arrangeCoins', fn: 'arrangeCoins', args: ['n'],
  gen: () => ({ n: 1 + rnd(20) }),
  brute: ({ n }) => { let k = 0; while (n >= k + 1) n -= ++k; return k },
}
