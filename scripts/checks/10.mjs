import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/10.md', tracer: 'regexMatch', fn: 'isMatch', args: ['s', 'p'],
  gen: () => ({ s: str('ab', 1 + rnd(5)), p: Array.from({ length: 1 + rnd(3) }, () => 'ab.'[rnd(3)] + (rnd(2) ? '*' : '')).join('') }),
  brute: ({ s, p }) => new RegExp(`^${p}$`).test(s),
}
