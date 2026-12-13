import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/82.md', tracer: 'deleteDuplicatesII', fn: 'deleteDuplicates', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), 1, 4).sort((a, b) => a - b) }),
  brute: ({ head }) => head.filter((v) => head.filter((x) => x === v).length === 1),
}
