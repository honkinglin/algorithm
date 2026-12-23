import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/64.md', tracer: 'minPathSum', fn: 'minPathSum', args: ['grid'],
  gen: () => { const m = 1 + rnd(4); const n = 1 + rnd(5); return { grid: Array.from({ length: m }, () => Array.from({ length: n }, () => rnd(10))) } },
  brute: ({ grid }) => { const f = (i, j) => (i === grid.length - 1 && j === grid[0].length - 1 ? grid[i][j] : grid[i][j] + Math.min(i + 1 < grid.length ? f(i + 1, j) : Infinity, j + 1 < grid[0].length ? f(i, j + 1) : Infinity)); return f(0, 0) },
}
