import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/216.md', tracer: 'combinationSum3', fn: 'combinationSum3', args: ['k', 'n'], unordered: true,
  gen: () => ({ k: 1 + rnd(3), n: 1 + rnd(24) }),
  brute: ({ k, n }) => { const out = []; for (let m = 0; m < 512; m++) { const p = []; for (let i = 9; i >= 1; i--) if ((m >> (i - 1)) & 1) p.push(i); if (p.length === k && p.reduce((a, b) => a + b, 0) === n) out.push(p) } return out },
}
