import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/string/12.md', tracer: 'intToRoman', fn: 'intToRoman', args: ['num'],
  gen: () => ({ num: 1 + rnd(3999) }),
  // 按每一位查表
  brute: ({ num }) => ['', 'M', 'MM', 'MMM'][Math.floor(num / 1000)] + ['', 'C', 'CC', 'CCC', 'CD', 'D', 'DC', 'DCC', 'DCCC', 'CM'][Math.floor(num / 100) % 10] + ['', 'X', 'XX', 'XXX', 'XL', 'L', 'LX', 'LXX', 'LXXX', 'XC'][Math.floor(num / 10) % 10] + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][num % 10],
}
