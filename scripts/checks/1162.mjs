import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/1162.md', tracer: 'asFarFromLand', fn: 'maxDistance', args: ['grid'],
  gen: () => { const n = 1 + rnd(6); return { grid: Array.from({ length: n }, () => Array.from({ length: n }, () => (rnd(4) ? 0 : 1))) } },
  brute: ({ grid }) => { const land = [], sea = []; grid.forEach((r, i) => r.forEach((v, j) => (v ? land : sea).push([i, j]))); if (!land.length || !sea.length) return -1; return Math.max(...sea.map(([a, b]) => Math.min(...land.map(([c, d]) => Math.abs(a - c) + Math.abs(b - d))))) },
}
