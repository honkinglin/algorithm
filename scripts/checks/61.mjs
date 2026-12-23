import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/61.md', tracer: 'rotateRight', fn: 'rotateRight', args: ['head', 'k'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), 1, 9), k: rnd(20) }),
  brute: ({ head, k }) => head.map((_, i) => head[(((i - k) % head.length) + head.length) % head.length]),
}
