import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/2187.md', tracer: 'minimumTime', fn: 'minimumTime', args: ['time', 'totalTrips'],
  gen: () => ({ time: ints(1 + rnd(4), 1, 10), totalTrips: 1 + rnd(15) }),
  brute: ({ time, totalTrips }) => { for (let t = 1; ; t++) if (time.reduce((a, x) => a + Math.floor(t / x), 0) >= totalTrips) return t },
}
