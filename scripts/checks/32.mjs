import { rnd, str } from './_gen.mjs'
const ok = (t) => { let d = 0; for (const c of t) { d += c === '(' ? 1 : -1; if (d < 0) return false } return d === 0 }
export default {
  page: 'docs/zh/stack/32.md', tracer: 'longestValidParentheses', fn: 'longestValidParentheses', args: ['s'],
  gen: () => ({ s: str('()', rnd(13)) }),
  brute: ({ s }) => { let best = 0; for (let i = 0; i < s.length; i++) for (let j = i + 1; j <= s.length; j++) if (ok(s.slice(i, j))) best = Math.max(best, j - i); return best },
}
