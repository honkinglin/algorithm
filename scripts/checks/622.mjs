import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
const F = ['enQueue', 'enQueue', 'deQueue', 'Front', 'Rear', 'isEmpty', 'isFull']
export default {
  page: 'docs/zh/queue/622.md', tracer: 'circularQueue', fn: 'MyCircularQueue', args: ['k', 'ops'], cls: { name: 'MyCircularQueue', init: 1, ops: true },
  jsFn: run('new MyCircularQueue(...init)'),
  gen: () => ({ k: 1 + rnd(4), ops: Array.from({ length: 1 + rnd(12) }, () => { const f = F[rnd(F.length)]; return f === 'enQueue' ? [f, rnd(9)] : [f] }) }),
  brute: ({ k, ops }) => { const a = []; return ops.map(([f, x]) => (f === 'enQueue' ? (a.length < k ? (a.push(x), true) : false) : f === 'deQueue' ? (a.length ? (a.shift(), true) : false) : f === 'Front' ? a[0] ?? -1 : f === 'Rear' ? a.at(-1) ?? -1 : f === 'isEmpty' ? !a.length : a.length === k)) },
}
