import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/148.md', tracer: 'sortList', fn: 'sortList', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), -9, 9) }),
  brute: ({ head }) => [...head].sort((a, b) => a - b),
}
