import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/147.md', tracer: 'insertionSortList', fn: 'insertionSortList', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(1 + rnd(7), -3, 6) }),
  brute: ({ head }) => [...head].sort((a, b) => a - b),
}
