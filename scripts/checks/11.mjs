import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/11.md', tracer: 'maxArea', fn: 'maxArea', args: ['height'],
  gen: () => ({ height: ints(2 + rnd(8), 0, 9) }),
  brute: ({ height }) => {
    let best = 0
    for (let i = 0; i < height.length; i++) for (let j = i + 1; j < height.length; j++) best = Math.max(best, (j - i) * Math.min(height[i], height[j]))
    return best
  },
}
