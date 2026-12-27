import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/217.md', tracer: 'containsDuplicate', fn: 'containsDuplicate', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), -5, 9) }),
  brute: ({ nums }) => nums.some((x, i) => nums.indexOf(x) !== i),
}
