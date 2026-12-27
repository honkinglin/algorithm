import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/338.md', tracer: 'countBits', fn: 'countBits', args: ['n'],
  gen: () => ({ n: rnd(17) }),
  brute: ({ n }) => Array.from({ length: n + 1 }, (_, i) => i.toString(2).split('1').length - 1),
}
