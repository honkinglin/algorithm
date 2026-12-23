import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/24.md', tracer: 'swapPairs', fn: 'swapPairs', args: ['head'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), 1, 9) }),
  brute: ({ head }) => head.map((v, i) => (i % 2 ? head[i - 1] : i + 1 < head.length ? head[i + 1] : v)),
}
