import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/23.md', tracer: 'mergeKLists', fn: 'mergeKLists', args: ['lists'], listArrays: ['lists'], listOut: true,
  gen: () => ({ lists: Array.from({ length: rnd(6) }, () => ints(rnd(3), -9, 9).sort((a, b) => a - b)) }),
  brute: ({ lists }) => lists.flat().sort((a, b) => a - b),
}
