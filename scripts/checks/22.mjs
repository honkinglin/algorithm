import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/22.md', tracer: 'generateParenthesis', fn: 'generateParenthesis', args: ['n'], unordered: true,
  gen: () => ({ n: 1 + rnd(3) }),
  brute: ({ n }) => { const out = []; for (let m = 0; m < 1 << (2 * n); m++) { let s = ''; let b = 0; let ok = true; for (let i = 0; i < 2 * n; i++) { const o = (m >> i) & 1; s += o ? '(' : ')'; b += o ? 1 : -1; if (b < 0) ok = false } if (ok && b === 0) out.push(s) } return out },
}
