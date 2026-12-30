import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/69.md', tracer: 'mySqrt', fn: 'mySqrt', args: ['x'],
  gen: () => ({ x: rnd(rnd(2) ? 30 : 1000000) }),
  brute: ({ x }) => Math.floor(Math.sqrt(x)),
}
