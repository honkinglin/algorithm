import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/155.md', tracer: 'MinStack', fn: 'MinStack', args: ['ops'],
  jsFn: "(ops) => { const s = new MinStack(); return ops.map(([m, ...a]) => { const r = s[m](...a); return r === undefined ? null : r }) }",
  cls: { name: 'MinStack', init: 0, ops: true },
  gen: () => { let size = 0; const ops = []; for (let n = 1 + rnd(12); n > 0; n--) { const m = size ? ['push', 'pop', 'top', 'getMin'][rnd(4)] : 'push'; size += m === 'push' ? 1 : m === 'pop' ? -1 : 0; ops.push(m === 'push' ? [m, rnd(11) - 5] : [m]) } return { ops } },
  brute: ({ ops }) => { const s = []; return ops.map(([m, a]) => { if (m === 'push') { s.push(a); return null } if (m === 'pop') { s.pop(); return null } return m === 'top' ? s.at(-1) : Math.min(...s) }) },
}
