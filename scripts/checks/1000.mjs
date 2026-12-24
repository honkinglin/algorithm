import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/1000.md', tracer: 'mergeStonesK', fn: 'mergeStones', args: ['stones', 'k'],
  gen: () => ({ stones: ints(1 + rnd(6), 1, 9), k: 2 + rnd(3) }),
  brute: ({ stones, k }) => { const go = (a) => { if (a.length === 1) return 0; let best = Infinity; for (let i = 0; i + k <= a.length; i++) { const s = sum(a.slice(i, i + k)); best = Math.min(best, s + go([...a.slice(0, i), s, ...a.slice(i + k)])) } return best }; const r = go(stones); return r === Infinity ? -1 : r },
}
