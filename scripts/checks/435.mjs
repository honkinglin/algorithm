import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/435.md', tracer: 'eraseOverlap', fn: 'eraseOverlapIntervals', args: ['intervals'],
  gen: () => ({ intervals: Array.from({ length: 1 + rnd(6) }, () => { const l = rnd(8); return [l, l + 1 + rnd(4)] }) }),
  brute: ({ intervals: a }) => {
    let best = 0
    for (let m = 0; m < 1 << a.length; m++) {
      const s = a.filter((_, i) => (m >> i) & 1).sort((x, y) => x[0] - y[0])
      if (s.every((x, i) => !i || s[i - 1][1] <= x[0])) best = Math.max(best, s.length)
    }
    return a.length - best
  },
}
