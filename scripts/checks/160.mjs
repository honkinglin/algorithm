import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/160.md', tracer: 'getIntersectionNode', fn: 'getIntersectionNode', args: ['onlyA', 'onlyB', 'common'],
  intersect: true, nodeOut: true,
  gen: () => { let v = 0; const part = (n) => Array.from({ length: n }, () => (v += 1 + rnd(3))); const c = rnd(5); return { onlyA: part(c ? rnd(5) : 1 + rnd(4)), onlyB: part(c ? rnd(5) : 1 + rnd(4)), common: part(c) } },
  brute: ({ common }) => (common.length ? common[0] : null),
}
