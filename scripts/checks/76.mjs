import { rnd, str } from './_gen.mjs'
const brute = ({ s, t }) => {
  const covers = (w) => { const c = [...w]; return [...t].every((x) => { const k = c.indexOf(x); if (k < 0) return false; c.splice(k, 1); return true }) }
  for (let len = 1; len <= s.length; len++) for (let i = 0; i + len <= s.length; i++) if (covers(s.slice(i, i + len))) return s.slice(i, i + len)
  return ''
}
export default {
  page: 'docs/zh/sliding-window/76.md', tracer: 'minWindow', fn: 'minWindow', args: ['s', 't'],
  gen: () => ({ s: str('ABCD', 1 + rnd(12)), t: str('ABC', 1 + rnd(4)) }),
  brute,
  // 没有覆盖子串时，动画里写作 ""
  valid: (input, got) => (got === '""' ? '' : got) === brute(input),
}
