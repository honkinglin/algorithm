import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/744.md', tracer: 'nextGreatestLetter', fn: 'nextGreatestLetter', args: ['letters', 'target'],
  gen: () => ({ letters: Array.from({ length: 2 + rnd(7) }, () => 'abcdefg'[rnd(7)]).sort(), target: 'abcdefgh'[rnd(8)] }),
  brute: ({ letters, target }) => letters.find((c) => c > target) ?? letters[0],
}
