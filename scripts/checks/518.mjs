import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/518.md', tracer: 'coinChangeII', fn: 'change', args: ['amount', 'coins'],
  gen: () => ({ amount: rnd(11), coins: [1, 2, 3, 5, 7].sort(() => Math.random() - 0.5).slice(0, 1 + rnd(4)) }),
  brute: ({ amount, coins }) => { const go = (i, r) => (r === 0 ? 1 : i === coins.length ? 0 : Array.from({ length: Math.floor(r / coins[i]) + 1 }, (_, t) => go(i + 1, r - t * coins[i])).reduce((a, b) => a + b, 0)); return go(0, amount) },
}
