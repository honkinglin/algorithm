import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/171.md', tracer: 'excelColumn', fn: 'titleToNumber', args: ['columnTitle'],
  gen: () => ({ columnTitle: str('ABCXYZ', 1 + rnd(6)) }),
  brute: ({ columnTitle }) => [...columnTitle].reverse().reduce((s, ch, i) => s + (ch.charCodeAt(0) - 64) * 26 ** i, 0),
}
