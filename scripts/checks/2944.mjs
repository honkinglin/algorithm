import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/2944.md', tracer: 'fruitCoins', fn: 'minimumCoins', args: ['prices'],
  gen: () => ({ prices: ints(1 + rnd(10), 1, 20) }),
  brute: ({ prices }) => {
    const n = prices.length
    let best = Infinity
    for (let m = 0; m < 1 << n; m++) {
      let free = 0, ok = true, cost = 0
      for (let i = 0; i < n; i++) {
        if ((m >> i) & 1) { cost += prices[i]; free = Math.max(free, i + 1 + i + 1) } else if (i + 1 > free) { ok = false; break }
      }
      if (ok) best = Math.min(best, cost)
    }
    return best
  },
}
