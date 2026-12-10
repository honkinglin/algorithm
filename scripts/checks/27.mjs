import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/27.md', tracer: 'removeElement', fn: 'removeElement', args: ['nums', 'val'],
  gen: () => ({ nums: ints(1 + rnd(10), 0, 4), val: rnd(5) }),
  brute: ({ nums, val }) => nums.filter((x) => x !== val).length,
}
