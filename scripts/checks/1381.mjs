import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/stack/1381.md', tracer: 'customStack', fn: 'CustomStack', args: ['maxSize', 'ops'], cls: { name: 'CustomStack', init: 1, ops: true },
  jsFn: run('new CustomStack(...init)'),
  gen: () => ({ maxSize: 1 + rnd(5), ops: Array.from({ length: 1 + rnd(12) }, () => { const r = rnd(5); return r < 2 ? ['push', rnd(9)] : r < 3 ? ['increment', 1 + rnd(5), 1 + rnd(9)] : ['pop'] }) }),
  brute: ({ maxSize, ops }) => {
    const a = []
    return ops.map(([f, x, y]) => {
      if (f === 'push') { if (a.length < maxSize) a.push(x); return null }
      if (f === 'increment') { for (let i = 0; i < Math.min(x, a.length); i++) a[i] += y; return null }
      return a.length ? a.pop() : -1
    })
  },
}
