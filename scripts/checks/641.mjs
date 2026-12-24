import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
const F = ['insertFront', 'insertLast', 'deleteFront', 'deleteLast', 'getFront', 'getRear', 'isEmpty', 'isFull']
export default {
  page: 'docs/zh/queue/641.md', tracer: 'circularDeque', fn: 'MyCircularDeque', args: ['k', 'ops'], cls: { name: 'MyCircularDeque', init: 1, ops: true },
  jsFn: run('new MyCircularDeque(...init)'),
  gen: () => ({ k: 1 + rnd(4), ops: Array.from({ length: 1 + rnd(12) }, () => { const f = F[rnd(F.length)]; return f.startsWith('insert') ? [f, rnd(9)] : [f] }) }),
  brute: ({ k, ops }) => { const a = []; const put = (x, m) => (a.length < k ? (a[m](x), true) : false); const del = (m) => (a.length ? (a[m](), true) : false); return ops.map(([f, x]) => (f === 'insertFront' ? put(x, 'unshift') : f === 'insertLast' ? put(x, 'push') : f === 'deleteFront' ? del('shift') : f === 'deleteLast' ? del('pop') : f === 'getFront' ? a[0] ?? -1 : f === 'getRear' ? a.at(-1) ?? -1 : f === 'isEmpty' ? !a.length : a.length === k)) },
}
