import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/561.md', tracer: 'arrayPairSum', fn: 'arrayPairSum', args: ['nums'],
  gen: () => ({ nums: ints(2 * (1 + rnd(4)), -5, 9) }),
  brute: ({ nums }) => { const go = (a) => { if (!a.length) return 0; const [x, ...rest] = a; return Math.max(...rest.map((y, i) => Math.min(x, y) + go(rest.filter((_, j) => j !== i)))) }; return go(nums) },
}
