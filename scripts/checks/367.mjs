import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/367.md', tracer: 'perfectSquare', fn: 'isPerfectSquare', args: ['num'],
  gen: () => ({ num: 1 + rnd(25) }),
  brute: ({ num }) => Number.isInteger(Math.sqrt(num)),
}
