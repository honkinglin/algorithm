import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/206.md', tracer: 'reverseList', fn: 'reverseList', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(8), -5, 9) }),
  brute: ({ head }) => [...head].reverse(),
}
