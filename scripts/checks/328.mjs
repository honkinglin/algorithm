import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/328.md', tracer: 'oddEvenList', fn: 'oddEvenList', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), 1, 9) }),
  brute: ({ head }) => [...head.filter((_, i) => i % 2 === 0), ...head.filter((_, i) => i % 2 === 1)],
}
