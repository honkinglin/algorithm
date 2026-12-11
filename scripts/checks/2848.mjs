import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/2848.md', tracer: 'numberOfPoints', fn: 'numberOfPoints', args: ['nums'],
  gen: () => ({ nums: Array.from({ length: 1 + rnd(4) }, () => { const a = 1 + rnd(12); return [a, a + rnd(13 - a)] }) }),
  brute: ({ nums }) => { let c = 0; for (let x = 0; x <= 13; x++) if (nums.some(([a, b]) => a <= x && x <= b)) c++; return c },
}
