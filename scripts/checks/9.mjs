import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/string/9.md', tracer: 'palindromeNumber', fn: 'isPalindrome', args: ['x'],
  gen: () => ({ x: rnd(2) ? rnd(2000) - 100 : Number('1' + '2'.repeat(rnd(4)) + rnd(3)) }),
  brute: ({ x }) => String(x) === [...String(x)].reverse().join(''),
}
