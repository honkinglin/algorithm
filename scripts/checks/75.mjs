import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/75.md', tracer: 'sortColors', fn: 'sortColors', args: ['nums'], inplace: 0,
  gen: () => ({ nums: ints(1 + rnd(10), 0, 2) }),
  brute: ({ nums }) => [...nums].sort(),
}
