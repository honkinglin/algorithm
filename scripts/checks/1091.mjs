import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/1091.md', tracer: 'binaryMatrixPath', fn: 'shortestPathBinaryMatrix', args: ['grid'],
  gen: () => { const n = 1 + rnd(6); return { grid: Array.from({ length: n }, () => Array.from({ length: n }, () => (rnd(3) ? 0 : 1))) } },
  brute: ({ grid }) => { const n = grid.length; if (grid[0][0] || grid[n - 1][n - 1]) return -1; const d = grid.map((r) => r.map(() => Infinity)); d[0][0] = 1; for (let t = 0; t < n * n; t++) for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!grid[r][c]) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (d[r + a]?.[c + b] + 1 < d[r][c]) d[r][c] = d[r + a][c + b] + 1; return d[n - 1][n - 1] === Infinity ? -1 : d[n - 1][n - 1] },
}
