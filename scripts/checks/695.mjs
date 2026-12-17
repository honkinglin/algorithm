import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/695.md', tracer: 'maxAreaOfIsland', fn: 'maxAreaOfIsland', args: ['grid'],
  gen: () => { const m = 1 + rnd(4); const n = 1 + rnd(5); return { grid: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(10) < 5 ? 1 : 0))) } },
  brute: ({ grid }) => { const g = grid.map((r) => [...r]); let best = 0; g.forEach((row, i) => row.forEach((v, j) => { if (v === 1) { let c = 0; const st = [[i, j]]; g[i][j] = 0; while (st.length) { const [a, b] = st.pop(); c++; for (const [x, y] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (g[x]?.[y] === 1) { g[x][y] = 0; st.push([x, y]) } } best = Math.max(best, c) } })); return best },
}
