import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/203.md', tracer: 'removeElements', fn: 'removeElements', args: ['head', 'val'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), 1, 4), val: 1 + rnd(4) }),
  brute: ({ head, val }) => head.filter((v) => v !== val),
}
