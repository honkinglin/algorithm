import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/860.md', tracer: 'lemonadeChange', fn: 'lemonadeChange', args: ['bills'],
  gen: () => ({ bills: Array.from({ length: 1 + rnd(10) }, () => [5, 5, 5, 10, 20][rnd(5)]) }),
  brute: ({ bills }) => {
    const go = (i, f, t) => {
      if (i === bills.length) return true
      const b = bills[i]
      if (b === 5) return go(i + 1, f + 1, t)
      if (b === 10) return f > 0 && go(i + 1, f - 1, t + 1)
      return (t > 0 && f > 0 && go(i + 1, f - 1, t - 1)) || (f >= 3 && go(i + 1, f - 3, t))
    }
    return go(0, 0, 0)
  },
}
