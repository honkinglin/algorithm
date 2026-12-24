import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/40.md', tracer: 'combinationSum2', fn: 'combinationSum2', args: ['candidates', 'target'], unordered: true,
  gen: () => ({ candidates: ints(1 + rnd(5), 1, 5), target: 1 + rnd(9) }),
  brute: ({ candidates, target }) => { const c = [...candidates].sort((a, b) => a - b); const seen = new Map(); for (let m = 1; m < 1 << c.length; m++) { const p = c.filter((_, i) => (m >> i) & 1); if (p.reduce((x, y) => x + y, 0) === target) seen.set(p.join(), p) } return [...seen.values()] },
}
