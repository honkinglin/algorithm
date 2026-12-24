import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/1514.md', tracer: 'maxProbability', fn: 'maxProbability', args: ['n', 'edges', 'succProb', 'start_node', 'end_node'],
  gen: () => { const n = 2 + rnd(5); const edges = Array.from({ length: 1 + rnd(8) }, () => { const a = rnd(n); return [a, (a + 1 + rnd(n - 1)) % n] }); const s = rnd(n); return { n, edges, succProb: edges.map(() => [0, 0.5, 0.5, 1][rnd(4)]), start_node: s, end_node: (s + 1 + rnd(n - 1)) % n } },
  brute: ({ edges, succProb, start_node, end_node }) => { let best = 0; const go = (u, p, seen) => { if (u === end_node) { best = Math.max(best, p); return } edges.forEach(([a, b], i) => { for (const [x, y] of [[a, b], [b, a]]) if (x === u && !seen.has(y)) go(y, p * succProb[i], new Set([...seen, y])) }) }; go(start_node, 1, new Set([start_node])); return Math.round(best * 1e5) / 1e5 },
}
