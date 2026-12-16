import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/746.md', tracer: 'minCostClimbingStairs', fn: 'minCostClimbingStairs', args: ['cost'],
  gen: () => ({ cost: ints(2 + rnd(9), 0, 20) }),
  brute: ({ cost }) => { const n = cost.length; const go = (i) => (i >= n ? 0 : cost[i] + Math.min(go(i + 1), go(i + 2))); return Math.min(go(0), go(1)) },
}
