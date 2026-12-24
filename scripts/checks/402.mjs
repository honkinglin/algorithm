import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/402.md', tracer: 'removeKdigits', fn: 'removeKdigits', args: ['num', 'k'],
  gen: () => { const num = str('0123456789', 1 + rnd(10)); return { num, k: rnd(num.length + 1) } },
  brute: ({ num, k }) => {
    const keep = num.length - k
    let best = null
    const go = (i, s) => { if (s.length === keep) { const v = BigInt(s || 0); if (best === null || v < best) best = v; return } if (i >= num.length) return; go(i + 1, s + num[i]); go(i + 1, s) }
    go(0, '')
    return String(best)
  },
}
