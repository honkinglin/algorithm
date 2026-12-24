import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/733.md', tracer: 'floodFill', fn: 'floodFill', args: ['image', 'sr', 'sc', 'color'],
  gen: () => { const m = 1 + rnd(5); const n = 1 + rnd(6); return { image: Array.from({ length: m }, () => Array.from({ length: n }, () => rnd(3))), sr: rnd(m), sc: rnd(n), color: rnd(3) } },
  brute: ({ image, sr, sc, color }) => { const g = image.map((r) => [...r]); const old = g[sr][sc]; const seen = new Set(); const go = (r, c) => { if (image[r]?.[c] !== old || seen.has(`${r},${c}`)) return; seen.add(`${r},${c}`); g[r][c] = color; go(r + 1, c); go(r - 1, c); go(r, c + 1); go(r, c - 1) }; go(sr, sc); return g },
}
