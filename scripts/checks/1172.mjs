import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/stack/1172.md', tracer: 'dinnerPlates', fn: 'DinnerPlates', args: ['capacity', 'ops'], cls: { name: 'DinnerPlates', init: 1, ops: true },
  jsFn: run('new DinnerPlates(...init)'),
  gen: () => ({ capacity: 1 + rnd(3), ops: Array.from({ length: 1 + rnd(12) }, () => { const r = rnd(6); return r < 3 ? ['push', 1 + rnd(9)] : r < 4 ? ['pop'] : ['popAtStack', rnd(4)] }) }),
  brute: ({ capacity, ops }) => {
    const st = Array.from({ length: 20 }, () => [])
    return ops.map(([f, v]) => {
      if (f === 'push') { st.find((s) => s.length < capacity).push(v); return null }
      const s = f === 'pop' ? st.findLast((x) => x.length) : st[v]
      return s?.length ? s.pop() : -1
    })
  },
}
