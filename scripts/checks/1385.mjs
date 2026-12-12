import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/1385.md', tracer: 'findTheDistanceValue', fn: 'findTheDistanceValue', args: ['arr1', 'arr2', 'd'],
  gen: () => ({ arr1: ints(1 + rnd(5), -10, 10), arr2: ints(1 + rnd(9), -10, 10), d: rnd(5) }),
  brute: ({ arr1, arr2, d }) => arr1.filter((x) => arr2.every((y) => Math.abs(x - y) > d)).length,
}
