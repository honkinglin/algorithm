import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/557.md', tracer: 'reverseWordsIII', fn: 'reverseWords', args: ['s'],
  gen: () => ({ s: Array.from({ length: 1 + rnd(4) }, () => str('abc', 1 + rnd(3))).join(' ') }),
  brute: ({ s }) => [...s].reverse().join('').split(' ').reverse().join(' '),
}
