import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/19.md', tracer: 'removeNthFromEnd', fn: 'removeNthFromEnd', args: ['head', 'n'], list: ['head'], listOut: true,
  gen: () => { const head = ints(1 + rnd(8), 1, 9); return { head, n: 1 + rnd(head.length) } },
  brute: ({ head, n }) => head.filter((_, i) => i !== head.length - n),
}
