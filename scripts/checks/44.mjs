import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/44.md', tracer: 'wildcardMatch', fn: 'isMatch', args: ['s', 'p'],
  gen: () => ({ s: str('ab', 1 + rnd(5)), p: str('ab?*', 1 + rnd(5)) }),
  brute: ({ s, p }) => new RegExp('^' + [...p].map((c) => (c === '*' ? '.*' : c === '?' ? '.' : c)).join('') + '$').test(s),
}
