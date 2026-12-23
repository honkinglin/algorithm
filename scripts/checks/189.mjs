import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/189.md', tracer: 'rotateArray', fn: 'rotate', args: ['nums', 'k'], inplace: 0,
  gen: () => ({ nums: ints(1 + rnd(10), 1, 9), k: rnd(14) }),
  brute: ({ nums, k }) => nums.map((_, i) => nums[(((i - k) % nums.length) + nums.length) % nums.length]),
}
