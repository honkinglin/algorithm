import { rnd, str } from './_gen.mjs'
const norm = (x) => { const m = new Map(); return x.map((c) => { if (!m.has(c)) m.set(c, m.size); return m.get(c) }).join(',') }
export default {
  page: 'docs/zh/hash-table/290.md', tracer: 'wordPattern', fn: 'wordPattern', args: ['pattern', 's'],
  gen: () => {
    const pattern = str('abc', 1 + rnd(5))
    const words = { a: 'dog', b: 'cat', c: 'fox' }
    let ws = [...pattern].map((c) => words[c])
    if (rnd(2)) ws[rnd(ws.length)] = ['dog', 'cat', 'fox', 'bee'][rnd(4)]
    if (rnd(8) === 0) ws = ws.slice(0, -1).length ? ws.slice(0, -1) : ws
    return { pattern, s: ws.join(' ') }
  },
  brute: ({ pattern, s }) => { const w = s.split(' '); return w.length === pattern.length && norm([...pattern]) === norm(w) },
}
