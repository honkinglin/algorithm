import { rnd, ints, ranges } from './_gen.mjs'
const deg = (a) => Math.max(...a.map((v) => a.filter((x) => x === v).length))
export default {
  page: 'docs/zh/hash-table/697.md', tracer: 'arrayDegree', fn: 'findShortestSubArray', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 1, 4) }),
  brute: ({ nums: a }) => Math.min(...ranges(a.length).filter(([i, j]) => deg(a.slice(i, j + 1)) === deg(a)).map(([i, j]) => j - i + 1)),
}
