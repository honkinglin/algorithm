import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/133.md', tracer: 'cloneGraph', fn: 'cloneGraph', args: ['adj'], graph: true,
  gen: () => {
    const n = rnd(7)
    const adj = Array.from({ length: n }, () => [])
    const link = (a, b) => { if (a !== b && !adj[a].includes(b + 1)) { adj[a].push(b + 1); adj[b].push(a + 1) } }
    for (let i = 1; i < n; i++) link(i, rnd(i))
    for (let i = 0; i < n; i++) link(rnd(n), rnd(n))
    return { adj }
  },
  brute: ({ adj }) => adj,
}
