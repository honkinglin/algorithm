import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/694.md', tracer: 'distinctIslands', fn: 'numDistinctIslands', args: ['grid'],
  gen: () => { const m = 1 + rnd(5); const n = 1 + rnd(6); return { grid: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(5) < 2 ? 1 : 0))) } },
  brute: ({ grid }) => {
    const g = grid.map((r) => [...r]); const shapes = new Set()
    g.forEach((row, i) => row.forEach((_, j) => { if (!g[i][j]) return; const cells = []; const go = (r, c) => { if (!g[r]?.[c]) return; g[r][c] = 0; cells.push([r, c]); go(r + 1, c); go(r - 1, c); go(r, c + 1); go(r, c - 1) }; go(i, j); const r0 = Math.min(...cells.map((x) => x[0])); const c0 = Math.min(...cells.map((x) => x[1])); shapes.add(cells.map(([r, c]) => `${r - r0},${c - c0}`).sort().join('|')) }))
    return shapes.size
  },
}
