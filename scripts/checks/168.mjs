import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/string/168.md', tracer: 'excelTitle', fn: 'convertToTitle', args: ['columnNumber'],
  gen: () => ({ columnNumber: 1 + rnd(rnd(2) ? 800 : 999999) }),
  brute: ({ columnNumber: n }) => { let len = 1; let base = 26; let k = n - 1; while (k >= base) { k -= base; base *= 26; len++ } return k.toString(26).padStart(len, '0').split('').map((c) => String.fromCharCode(65 + parseInt(c, 26))).join('') },
}
