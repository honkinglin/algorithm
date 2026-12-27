import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/151.md', tracer: 'reverseWords', fn: 'reverseWords', args: ['s'],
  gen: () => { for (;;) { const s = str('ab1  ', 1 + rnd(20)); if (s.trim()) return { s } } },
  brute: ({ s }) => s.split(' ').filter(Boolean).reverse().join(' '),
}
