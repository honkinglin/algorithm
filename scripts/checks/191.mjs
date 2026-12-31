import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/191.md', tracer: 'hammingWeight', fn: 'hammingWeight', args: ['n'],
  gen: () => ({ n: rnd(1024) }),
  brute: ({ n }) => n.toString(2).split('1').length - 1,
}
