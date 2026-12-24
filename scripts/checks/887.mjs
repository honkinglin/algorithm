import { rnd } from './_gen.mjs'
const memo = new Map()
const go = (k, n) => { if (n === 0) return 0; if (k === 1) return n; const key = k + ',' + n; if (!memo.has(key)) { let best = Infinity; for (let x = 1; x <= n; x++) best = Math.min(best, 1 + Math.max(go(k - 1, x - 1), go(k, n - x))); memo.set(key, best) } return memo.get(key) }
export default {
  page: 'docs/zh/dynamic-programming/887.md', tracer: 'eggDrop', fn: 'superEggDrop', args: ['k', 'n'],
  gen: () => { const k = 1 + rnd(5); return { k, n: 1 + rnd(k === 1 ? 30 : 100) } },
  brute: ({ k, n }) => go(k, n),
}
