import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/459.md', tracer: 'repeatedPattern', fn: 'repeatedSubstringPattern', args: ['s'],
  gen: () => ({ s: rnd(2) ? str('ab', 1 + rnd(4)).repeat(1 + rnd(3)) : str('ab', 1 + rnd(10)) }),
  brute: ({ s }) => (s + s).slice(1, -1).includes(s),
}
