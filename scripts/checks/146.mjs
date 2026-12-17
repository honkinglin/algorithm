import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/146.md', tracer: 'LRUCache', fn: 'LRUCache', args: ['capacity', 'ops'],
  jsFn: "(capacity, ops) => { const c = new LRUCache(capacity); return ops.map(([m, ...a]) => { const r = c[m](...a); return r === undefined ? null : r }) }",
  cls: { name: 'LRUCache', init: 1, ops: true },
  gen: () => ({ capacity: 1 + rnd(3), ops: Array.from({ length: 1 + rnd(9) }, () => (rnd(2) ? ['put', 1 + rnd(4), 1 + rnd(9)] : ['get', 1 + rnd(4)])) }),
  brute: ({ capacity, ops }) => { const m = new Map(); return ops.map(([o, k, v]) => { if (o === 'get') { if (!m.has(k)) return -1; const x = m.get(k); m.delete(k); m.set(k, x); return x } m.delete(k); m.set(k, v); if (m.size > capacity) m.delete(m.keys().next().value); return null }) },
}
