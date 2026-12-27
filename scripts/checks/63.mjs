import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/63.md', tracer: 'uniquePathsObstacles', fn: 'uniquePathsWithObstacles', args: ['grid'],
  gen: () => { const n = 1 + rnd(5); return { grid: Array.from({ length: 1 + rnd(4) }, () => Array.from({ length: n }, () => (rnd(5) ? 0 : 1))) } },
  brute: ({ grid: g }) => { const go = (i, j) => (i >= g.length || j >= g[0].length || g[i][j] ? 0 : i === g.length - 1 && j === g[0].length - 1 ? 1 : go(i + 1, j) + go(i, j + 1)); return go(0, 0) },
}
