import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/329.md', tracer: 'longestIncPath', fn: 'longestIncreasingPath', args: ['matrix'],
  gen: () => { const n = 1 + rnd(4); return { matrix: Array.from({ length: 1 + rnd(3) }, () => ints(n, 0, 9)) } },
  brute: ({ matrix: g }) => { let best = 0; const go = (i, j, len) => { best = Math.max(best, len); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (g[i + a]?.[j + b] > g[i][j]) go(i + a, j + b, len + 1) }; g.forEach((r, i) => r.forEach((_, j) => go(i, j, 1))); return best },
}
