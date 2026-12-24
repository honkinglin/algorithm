import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/queue/225.md', tracer: 'stackByQueue', fn: 'MyStack', args: ['ops'], cls: { name: 'MyStack', init: 0, ops: true },
  jsFn: run('new MyStack()'),
  gen: () => { let n = 0; return { ops: Array.from({ length: 1 + rnd(10) }, () => { const r = rnd(5); if (!n || r < 2) { if (r === 4) return ['empty']; n++; return ['push', rnd(9)] } if (r === 2) { n--; return ['pop'] } return r === 3 ? ['top'] : ['empty'] }) } },
  brute: ({ ops }) => { const a = []; return ops.map(([f, x]) => (f === 'push' ? (a.push(x), null) : f === 'pop' ? a.pop() : f === 'top' ? a.at(-1) : !a.length)) },
}
