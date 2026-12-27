import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/684.md', tracer: 'redundantEdge', fn: 'findRedundantConnection', args: ['edges'],
  gen: () => { const n = 3 + rnd(6); const E = []; for (let v = 2; v <= n; v++) E.push([1 + rnd(v - 1), v]); while (E.length < n) { const a = 1 + rnd(n), b = 1 + rnd(n); if (a !== b && !E.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) E.push([a, b]) } return { edges: E.sort(() => Math.random() - 0.5) } },
  // 从后往前找第一条删掉后仍然连通的边
  brute: ({ edges }) => { for (let i = edges.length - 1; i >= 0; i--) { const seen = new Set([1]); let grew = true; while (grew) { grew = false; edges.forEach(([a, b], j) => { if (j !== i && seen.has(a) !== seen.has(b)) { seen.add(a); seen.add(b); grew = true } }) } if (seen.size === edges.length) return edges[i] } },
}
