import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/785.md', tracer: 'bipartite', fn: 'isBipartite', args: ['graph'],
  gen: () => { const n = 1 + rnd(7); const graph = Array.from({ length: n }, () => []); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd(10) < 3) { graph[i].push(j); graph[j].push(i) } return { graph } },
  brute: ({ graph }) => { for (let m = 0; m < 1 << graph.length; m++) if (graph.every((nb, u) => nb.every((v) => ((m >> u) & 1) !== ((m >> v) & 1)))) return true; return false },
}
