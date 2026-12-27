import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/743.md', tracer: 'networkDelay', fn: 'networkDelayTime', args: ['times', 'n', 'k'],
  gen: () => { const n = 1 + rnd(7); return { n, k: 1 + rnd(n), times: Array.from({ length: rnd(13) }, () => [1 + rnd(n), 1 + rnd(n), rnd(9)]) } },
  brute: ({ times, n, k }) => { const d = Array(n + 1).fill(Infinity); d[k] = 0; for (let r = 0; r < n; r++) for (const [u, v, w] of times) d[v] = Math.min(d[v], d[u] + w); const m = Math.max(...d.slice(1)); return m === Infinity ? -1 : m },
}
