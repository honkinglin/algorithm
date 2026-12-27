import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/310.md', tracer: 'minHeightTrees', fn: 'findMinHeightTrees', args: ['n', 'edges'], unordered: true,
  gen: () => { const n = 1 + rnd(10); const label = [...Array(n).keys()].sort(() => Math.random() - 0.5); const edges = []; for (let v = 1; v < n; v++) edges.push([label[rnd(v)], label[v]]); return { n, edges } },
  brute: ({ n, edges }) => { const g = Array.from({ length: n }, () => []); for (const [a, b] of edges) { g[a].push(b); g[b].push(a) } const height = (x, p) => Math.max(0, ...g[x].filter((y) => y !== p).map((y) => 1 + height(y, x))); const h = [...Array(n).keys()].map((i) => height(i, -1)); const min = Math.min(...h); return [...Array(n).keys()].filter((i) => h[i] === min) },
}
