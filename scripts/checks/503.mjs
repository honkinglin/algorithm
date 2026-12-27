import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/503.md', tracer: 'nextGreaterCircular', fn: 'nextGreaterElements', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), -3, 6) }),
  brute: ({ nums: a }) => a.map((v, i) => { for (let d = 1; d < a.length; d++) { const x = a[(i + d) % a.length]; if (x > v) return x } return -1 }),
}
