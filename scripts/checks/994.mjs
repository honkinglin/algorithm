import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/994.md', tracer: 'orangesRotting', fn: 'orangesRotting', args: ['grid'],
  gen: () => { const m = 1 + rnd(4); const n = 1 + rnd(5); return { grid: Array.from({ length: m }, () => Array.from({ length: n }, () => [0, 1, 1, 1, 2][rnd(5)])) } },
  // 反复整张扫描：每一分钟，挨着坏橘子的新鲜橘子一起变坏
  brute: ({ grid }) => { let g = grid.map((r) => [...r]); for (let t = 0; ; t++) { const nx = g.map((r, i) => r.map((v, j) => (v === 1 && [g[i - 1]?.[j], g[i + 1]?.[j], g[i][j - 1], g[i][j + 1]].includes(2) ? 2 : v))); if (JSON.stringify(nx) === JSON.stringify(g)) return g.flat().includes(1) ? -1 : t; g = nx } },
}
