import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/322.md', tracer: 'coinChange', fn: 'coinChange', args: ['coins', 'amount'],
  gen: () => ({ coins: [...new Set(Array.from({ length: 1 + rnd(3) }, () => 1 + rnd(6)))], amount: rnd(15) }),
  brute: ({ coins, amount }) => { const d = Array(amount + 1).fill(-1); d[0] = 0; const q = [0]; while (q.length) { const c = q.shift(); for (const x of coins) { const t = c + x; if (t <= amount && d[t] < 0) { d[t] = d[c] + 1; q.push(t) } } } return d[amount] },
}
