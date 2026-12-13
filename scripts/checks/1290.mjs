import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/1290.md', tracer: 'getDecimalValue', fn: 'getDecimalValue', args: ['head'], list: ['head'],
  gen: () => ({ head: ints(1 + rnd(15), 0, 1) }),
  brute: ({ head }) => parseInt(head.join(''), 2),
}
