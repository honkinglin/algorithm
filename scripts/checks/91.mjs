import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/91.md', tracer: 'numDecodings', fn: 'numDecodings', args: ['s'],
  gen: () => ({ s: str('0112267', 1 + rnd(10)) }),
  brute: ({ s }) => { const f = (i) => (i === s.length ? 1 : [1, 2].reduce((a, len) => { const t = s.slice(i, i + len); return t.length === len && t[0] !== '0' && Number(t) <= 26 ? a + f(i + len) : a }, 0)); return f(0) },
}
