import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/438.md', tracer: 'findAnagrams', fn: 'findAnagrams', args: ['s', 'p'],
  gen: () => ({ s: str('abc', 1 + rnd(14)), p: str('abc', 1 + rnd(4)) }),
  brute: ({ s, p }) => { const key = (t) => [...t].sort().join(''); const out = []; for (let i = 0; i + p.length <= s.length; i++) if (key(s.slice(i, i + p.length)) === key(p)) out.push(i); return out },
}
