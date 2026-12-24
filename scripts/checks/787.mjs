import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/787.md', tracer: 'cheapestFlights', fn: 'findCheapestPrice', args: ['n', 'flights', 'src', 'dst', 'k'],
  gen: () => { const n = 2 + rnd(5); const flights = Array.from({ length: 1 + rnd(10) }, () => { const a = rnd(n); return [a, (a + 1 + rnd(n - 1)) % n, 1 + rnd(20)] }); const src = rnd(n); return { n, flights, src, dst: (src + 1 + rnd(n - 1)) % n, k: rnd(4) } },
  brute: ({ flights, src, dst, k }) => { let best = Infinity; const go = (u, left, c) => { if (u === dst) best = Math.min(best, c); if (left) for (const [a, b, w] of flights) if (a === u) go(b, left - 1, c + w) }; go(src, k + 1, 0); return best === Infinity ? -1 : best },
}
