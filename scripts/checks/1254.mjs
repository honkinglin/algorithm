import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/1254.md', tracer: 'closedIsland', fn: 'closedIsland', args: ['grid'],
  gen: () => { const m = 1 + rnd(5); const n = 1 + rnd(7); return { grid: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(5) < 2 ? 0 : 1))) } },
  brute: ({ grid }) => { const g = grid.map((r) => [...r]); const m = g.length, n = g[0].length; const go = (r, c) => { if (g[r]?.[c] !== 0) return; g[r][c] = 1; go(r + 1, c); go(r - 1, c); go(r, c + 1); go(r, c - 1) }; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (!r || !c || r === m - 1 || c === n - 1) go(r, c); let k = 0; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (!g[r][c]) { k++; go(r, c) } return k },
}
