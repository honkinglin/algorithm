import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/92.md', tracer: 'reverseBetween', fn: 'reverseBetween', args: ['head', 'left', 'right'], list: ['head'], listOut: true,
  gen: () => { const n = 1 + rnd(8); const l = 1 + rnd(n); const r = l + rnd(n - l + 1); return { head: ints(n, 1, 9), left: l, right: r } },
  brute: ({ head, left, right }) => [...head.slice(0, left - 1), ...head.slice(left - 1, right).reverse(), ...head.slice(right)],
}
