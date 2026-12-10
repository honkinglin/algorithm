import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/1094.md', tracer: 'carPooling', fn: 'carPooling', args: ['trips', 'capacity'],
  gen: () => {
    const trips = Array.from({ length: 1 + rnd(4) }, () => { const a = rnd(10); return [1 + rnd(4), a, a + 1 + rnd(12 - a - 1 > 0 ? Math.min(11 - a, 4) : 1)] })
    return { trips, capacity: 1 + rnd(8) }
  },
  brute: ({ trips, capacity }) => { for (let x = 0; x <= 12; x++) { let s = 0; for (const [p, a, b] of trips) if (a <= x && x < b) s += p; if (s > capacity) return false } return true },
}
