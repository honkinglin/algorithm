import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/2095.md', tracer: 'deleteMiddle', fn: 'deleteMiddle', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(1 + rnd(8), 1, 9) }),
  brute: ({ head }) => head.filter((_, i) => i !== Math.floor(head.length / 2)),
}
