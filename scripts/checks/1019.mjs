import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/1019.md', tracer: 'nextLargerNodes', fn: 'nextLargerNodes', args: ['head'], list: ['head'],
  gen: () => ({ head: ints(1 + rnd(8), 1, 9) }),
  brute: ({ head }) => head.map((v, i) => head.slice(i + 1).find((x) => x > v) ?? 0),
}
