import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/83.md', tracer: 'deleteDuplicates', fn: 'deleteDuplicates', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), -3, 3).sort((a, b) => a - b) }),
  brute: ({ head }) => [...new Set(head)],
}
