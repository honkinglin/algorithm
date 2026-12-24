import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/1631.md', tracer: 'minEffort', fn: 'minimumEffortPath', args: ['heights'],
  gen: () => { const m = 1 + rnd(4); const n = 1 + rnd(5); return { heights: Array.from({ length: m }, () => Array.from({ length: n }, () => 1 + rnd(20))) } },
  brute: ({ heights: h }) => { const m = h.length, n = h[0].length; const ok = (lim) => { const seen = new Set(['0,0']); const go = (r, c) => { for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (h[x]?.[y] !== undefined && !seen.has(`${x},${y}`) && Math.abs(h[x][y] - h[r][c]) <= lim) { seen.add(`${x},${y}`); go(x, y) } }; go(0, 0); return seen.has(`${m - 1},${n - 1}`) }; let l = 0; while (!ok(l)) l++; return l },
}
