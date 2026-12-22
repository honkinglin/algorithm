import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/1679.md', tracer: 'maxOperations', fn: 'maxOperations', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(11), 1, 7), k: 2 + rnd(12) }),
  brute: ({ nums, k }) => { const m = new Map(); let c = 0; for (const x of nums) { if ((m.get(k - x) ?? 0) > 0) { m.set(k - x, m.get(k - x) - 1); c++ } else m.set(x, (m.get(x) ?? 0) + 1) } return c },
}
