import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/1109.md', tracer: 'flightBookings', fn: 'corpFlightBookings', args: ['bookings', 'n'],
  gen: () => { const n = 1 + rnd(10); return { n, bookings: Array.from({ length: 1 + rnd(6) }, () => { const a = 1 + rnd(n); return [a, a + rnd(n - a + 1), 1 + rnd(30)] }) } },
  brute: ({ n, bookings }) => Array.from({ length: n }, (_, i) => bookings.reduce((s, [a, b, v]) => s + (a <= i + 1 && i + 1 <= b ? v : 0), 0)),
}
