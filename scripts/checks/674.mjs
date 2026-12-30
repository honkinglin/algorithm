import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/array/674.md', tracer: 'increasingRun', fn: 'findLengthOfLCIS', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 1, 6) }),
  brute: ({ nums: a }) => Math.max(...ranges(a.length).filter(([i, j]) => a.slice(i + 1, j + 1).every((v, k) => v > a[i + k])).map(([i, j]) => j - i + 1)),
}
