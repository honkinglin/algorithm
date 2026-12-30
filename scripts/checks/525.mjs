import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/525.md', tracer: 'contiguousArray', fn: 'findMaxLength', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(12), 0, 1) }),
  brute: ({ nums: a }) => Math.max(0, ...ranges(a.length).filter(([i, j]) => a.slice(i, j + 1).filter((v) => v).length * 2 === j - i + 1).map(([i, j]) => j - i + 1)),
}
