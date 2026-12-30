import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/86.md', tracer: 'partitionList', fn: 'partition', args: ['head', 'x'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), 1, 6), x: rnd(8) }),
  brute: ({ head, x }) => [...head.filter((v) => v < x), ...head.filter((v) => v >= x)],
}
