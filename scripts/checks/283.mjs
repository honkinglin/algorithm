import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/283.md', tracer: 'moveZeroes', fn: 'moveZeroes', args: ['nums'], inplace: 0,
  gen: () => ({ nums: ints(1 + rnd(9), 0, 3) }),
  brute: ({ nums }) => [...nums.filter((x) => x !== 0), ...nums.filter((x) => x === 0)],
}
