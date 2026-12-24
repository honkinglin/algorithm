import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/1854.md', tracer: 'maxPopulation', fn: 'maximumPopulation', args: ['logs'],
  gen: () => ({ logs: Array.from({ length: 1 + rnd(8) }, () => { const b = rnd(2) ? 1950 + rnd(20) : 2030 + rnd(20); return [b, Math.min(2050, b + 1 + rnd(15))] }) }),
  brute: ({ logs }) => { let best = 0, year = 0; for (let y = 1950; y <= 2050; y++) { const c = logs.filter(([b, d]) => b <= y && y < d).length; if (c > best) { best = c; year = y } } return year },
}
