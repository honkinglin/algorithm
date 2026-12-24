import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/312.md', tracer: 'maxCoins', fn: 'maxCoins', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(5), 0, 9) }),
  brute: ({ nums }) => {
    const go = (a) => Math.max(0, ...a.map((v, i) => (a[i - 1] ?? 1) * v * (a[i + 1] ?? 1) + go(a.filter((_, j) => j !== i))))
    return go(nums)
  },
}
