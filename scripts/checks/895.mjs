import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/stack/895.md', tracer: 'freqStack', fn: 'FreqStack', args: ['ops'], cls: { name: 'FreqStack', init: 0, ops: true },
  jsFn: run('new FreqStack()'),
  gen: () => { let n = 0; return { ops: Array.from({ length: 1 + rnd(12) }, () => { if (n && !rnd(3)) { n--; return ['pop'] } n++; return ['push', rnd(4)] }) } },
  brute: ({ ops }) => {
    const a = []
    return ops.map(([f, v]) => {
      if (f === 'push') { a.push(v); return null }
      const count = (x) => a.filter((y) => y === x).length
      const top = Math.max(...a.map(count))
      for (let i = a.length - 1; ; i--) if (count(a[i]) === top) return a.splice(i, 1)[0]
    })
  },
}
