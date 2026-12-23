import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/84.md', tracer: 'largestRectangleArea', fn: 'largestRectangleArea', args: ['heights'],
  gen: () => ({ heights: ints(1 + rnd(10), 0, 7) }),
  brute: ({ heights }) => { let best = 0; heights.forEach((_, i) => { for (let j = i; j < heights.length; j++) best = Math.max(best, Math.min(...heights.slice(i, j + 1)) * (j - i + 1)) }); return best },
}
