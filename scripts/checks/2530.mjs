import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/heap/2530.md', tracer: 'maxKelements', fn: 'maxKelements', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(5), 1, 30), k: 1 + rnd(5) }),
  brute: ({ nums, k }) => { const a = [...nums]; let s = 0; for (let i = 0; i < k; i++) { let m = 0; for (let j = 1; j < a.length; j++) if (a[j] > a[m]) m = j; s += a[m]; a[m] = Math.ceil(a[m] / 3) } return s },
}
