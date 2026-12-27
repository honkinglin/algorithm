import { rnd, str } from './_gen.mjs'
const pal = (t) => t === [...t].reverse().join('')
const cut = (s) => (pal(s) ? 0 : Math.min(...Array.from({ length: s.length - 1 }, (_, i) => (pal(s.slice(0, i + 1)) ? 1 + cut(s.slice(i + 1)) : Infinity))))
export default {
  page: 'docs/zh/dynamic-programming/132.md', tracer: 'palindromeCut', fn: 'minCut', args: ['s'],
  gen: () => ({ s: str('ab', 1 + rnd(8)) }),
  brute: ({ s }) => cut(s),
}
