import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/455.md', tracer: 'assignCookies', fn: 'findContentChildren', args: ['g', 's'],
  gen: () => ({ g: ints(1 + rnd(6), 1, 8), s: ints(rnd(7), 1, 8) }),
  brute: ({ g, s }) => {
    const go = (i, used) => (i === g.length ? 0 : Math.max(go(i + 1, used), ...s.map((v, k) => (!((used >> k) & 1) && v >= g[i] ? 1 + go(i + 1, used | (1 << k)) : 0))))
    return go(0, 0)
  },
}
