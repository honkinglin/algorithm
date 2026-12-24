import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/232.md', tracer: 'myQueue', fn: 'MyQueue', args: ['ops'],
  jsFn: "(ops) => { const s = new MyQueue(); return ops.map(([m, ...a]) => { const r = s[m](...a); return r === undefined ? null : r }) }",
  cls: { name: 'MyQueue', init: 0, ops: true },
  gen: () => { let size = 0; const ops = []; for (let n = 1 + rnd(12); n > 0; n--) { const m = size ? ['push', 'pop', 'peek', 'empty'][rnd(4)] : ['push', 'empty'][rnd(2)]; size += m === 'push' ? 1 : m === 'pop' ? -1 : 0; ops.push(m === 'push' ? [m, 1 + rnd(9)] : [m]) } return { ops } },
  brute: ({ ops }) => { const q = []; return ops.map(([m, a]) => { if (m === 'push') { q.push(a); return null } if (m === 'pop') return q.shift(); return m === 'peek' ? q[0] : q.length === 0 }) },
}
