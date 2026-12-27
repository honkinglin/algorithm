import { str, rnd } from './_gen.mjs'
const count = (s, t) => (!t ? 1 : !s ? 0 : count(s.slice(1), t) + (s[0] === t[0] ? count(s.slice(1), t.slice(1)) : 0))
export default {
  page: 'docs/zh/dynamic-programming/115.md', tracer: 'distinctSubseq', fn: 'numDistinct', args: ['s', 't'],
  gen: () => ({ s: str('ab', 1 + rnd(7)), t: str('ab', 1 + rnd(4)) }),
  brute: ({ s, t }) => count(s, t),
}
