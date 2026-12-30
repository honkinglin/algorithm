import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/89.md', tracer: 'grayCode', fn: 'grayCode', args: ['n'],
  gen: () => ({ n: 1 + rnd(4) }),
  brute: ({ n }) => Array.from({ length: 1 << n }, (_, i) => i ^ (i >> 1)),
}
