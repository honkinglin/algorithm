import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/214.md', tracer: 'shortestPalindrome', fn: 'shortestPalindrome', args: ['s'],
  gen: () => ({ s: str('ab', 1 + rnd(7)) }),
  brute: ({ s }) => { const r = [...s].reverse().join(''); for (let k = 0; ; k++) { const t = r.slice(0, k) + s; if (t === [...t].reverse().join('')) return t } },
}
