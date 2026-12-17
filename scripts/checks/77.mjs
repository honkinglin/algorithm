import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/77.md', tracer: 'combine', fn: 'combine', args: ['n', 'k'], unordered: true,
  gen: () => { const n = 1 + rnd(5); return { n, k: 1 + rnd(n) } },
  brute: ({ n, k }) => { const out = []; for (let m = 0; m < 1 << n; m++) { const p = []; for (let i = n; i >= 1; i--) if ((m >> (i - 1)) & 1) p.push(i); if (p.length === k) out.push(p) } return out },
}
