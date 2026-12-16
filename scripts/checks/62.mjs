import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/62.md', tracer: 'uniquePaths', fn: 'uniquePaths', args: ['m', 'n'],
  gen: () => ({ m: 1 + rnd(7), n: 1 + rnd(8) }),
  brute: ({ m, n }) => { const go = (i, j) => (i === m - 1 && j === n - 1 ? 1 : (i < m - 1 ? go(i + 1, j) : 0) + (j < n - 1 ? go(i, j + 1) : 0)); return go(0, 0) },
}
