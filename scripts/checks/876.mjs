import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/876.md', tracer: 'middleNode', fn: 'middleNode', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(1 + rnd(10), 0, 9) }),
  brute: ({ head }) => head.slice(Math.floor(head.length / 2)),
}
