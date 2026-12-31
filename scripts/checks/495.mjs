import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/495.md', tracer: 'teemo', fn: 'findPoisonedDuration', args: ['timeSeries', 'duration'],
  gen: () => ({ timeSeries: ints(1 + rnd(8), 0, 15).sort((x, y) => x - y), duration: 1 + rnd(5) }),
  brute: ({ timeSeries, duration }) => new Set(timeSeries.flatMap((t) => Array.from({ length: duration }, (_, i) => t + i))).size,
}
