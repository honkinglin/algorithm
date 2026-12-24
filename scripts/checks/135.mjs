import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/array/135.md', tracer: 'candy', fn: 'candy', args: ['ratings'],
  gen: () => ({ ratings: ints(1 + rnd(10), 0, 5) }),
  brute: ({ ratings: r }) => {
    const c = r.map(() => 1)
    for (let changed = true; changed;) {
      changed = false
      r.forEach((x, i) => { for (const j of [i - 1, i + 1]) if (j >= 0 && j < r.length && x > r[j] && c[i] <= c[j]) { c[i] = c[j] + 1; changed = true } })
    }
    return sum(c)
  },
}
