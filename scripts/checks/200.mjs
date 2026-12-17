import { rnd } from './_gen.mjs'
const grid = () => { const m = 1 + rnd(4); const n = 1 + rnd(5); return Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(10) < 5 ? '1' : '0'))) }
export default {
  page: 'docs/zh/grid-graph/200.md', tracer: 'numIslands', fn: 'numIslands', args: ['grid'],
  gen: () => ({ grid: grid() }),
  brute: ({ grid }) => { const g = grid.map((r) => [...r]); let c = 0; const st = []; g.forEach((row, i) => row.forEach((v, j) => { if (v === '1') { c++; st.push([i, j]); g[i][j] = '0'; while (st.length) { const [a, b] = st.pop(); for (const [x, y] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (g[x]?.[y] === '1') { g[x][y] = '0'; st.push([x, y]) } } } })); return c },
}
