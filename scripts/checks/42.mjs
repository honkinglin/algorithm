import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/42.md', tracer: 'trap', fn: 'trap', args: ['height'],
  gen: () => ({ height: ints(1 + rnd(10), 0, 5) }),
  brute: ({ height }) => height.reduce((sum, h, i) => sum + Math.min(Math.max(...height.slice(0, i + 1)), Math.max(...height.slice(i))) - h, 0),
}
