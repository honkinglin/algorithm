import { rnd, ints } from './_gen.mjs'
const go = (a) => (a.length ? Math.max(a[0] - go(a.slice(1)), a.at(-1) - go(a.slice(0, -1))) : 0)
export default {
  page: 'docs/zh/dynamic-programming/486.md', tracer: 'predictWinner', fn: 'predictTheWinner', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(7), 0, 20) }),
  brute: ({ nums }) => go(nums) >= 0,
}
