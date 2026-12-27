import { rnd } from './_gen.mjs'
const toRoman = (n) => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v } return s }, '')
export default {
  page: 'docs/zh/string/13.md', tracer: 'romanToInt', fn: 'romanToInt', args: ['s'],
  gen: () => { const n = 1 + rnd(3999); return { s: toRoman(n), n } },
  brute: ({ n }) => n,
}
