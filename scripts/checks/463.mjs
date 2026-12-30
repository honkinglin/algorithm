import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/463.md', tracer: 'islandPerimeter', fn: 'islandPerimeter', args: ['grid'],
  gen: () => { const m = 1 + rnd(4); const n = 1 + rnd(5); return { grid: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(10) < 5 ? 1 : 0))) } },
  brute: ({ grid: g }) => g.flatMap((row, i) => row.map((v, j) => (v ? [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].filter(([x, y]) => !g[x]?.[y]).length : 0))).reduce((a, b) => a + b, 0),
}
