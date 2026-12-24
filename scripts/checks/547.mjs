import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/547.md', tracer: 'provinces', fn: 'findCircleNum', args: ['isConnected'],
  gen: () => { const n = 1 + rnd(6); const g = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) g[i][j] = g[j][i] = rnd(4) ? 0 : 1; return { isConnected: g } },
  brute: ({ isConnected: g }) => { const seen = new Set(); let c = 0; const go = (i) => { seen.add(i); g[i].forEach((v, j) => { if (v && !seen.has(j)) go(j) }) }; g.forEach((_, i) => { if (!seen.has(i)) { c++; go(i) } }); return c },
}
