import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/707.md', tracer: 'designLinkedList', fn: 'MyLinkedList', args: ['ops'], cls: { name: 'MyLinkedList', init: 0, ops: true },
  jsFn: '(ops) => { const o = new MyLinkedList(); return ops.map(([f, ...a]) => { const r = o[f](...a); return r === undefined ? null : r }) }',
  gen: () => ({ ops: Array.from({ length: 1 + rnd(10) }, () => { const f = ['addAtHead', 'addAtTail', 'addAtIndex', 'get', 'deleteAtIndex'][rnd(5)]; return f === 'addAtIndex' ? [f, rnd(5), rnd(10)] : f === 'get' || f === 'deleteAtIndex' ? [f, rnd(5)] : [f, rnd(10)] }) }),
  brute: ({ ops }) => {
    const a = []
    return ops.map(([f, x, y]) => {
      if (f === 'get') return x < a.length ? a[x] : -1
      if (f === 'addAtHead') a.unshift(x)
      else if (f === 'addAtTail') a.push(x)
      else if (f === 'addAtIndex') { if (x <= a.length) a.splice(x, 0, y) } else if (x < a.length) a.splice(x, 1)
      return null
    })
  },
}
