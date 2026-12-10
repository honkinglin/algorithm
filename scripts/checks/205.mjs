import { rnd, str } from './_gen.mjs'
const norm = (x) => { const m = new Map(); return [...x].map((c) => { if (!m.has(c)) m.set(c, m.size); return m.get(c) }).join(',') }
export default {
  page: 'docs/zh/hash-table/205.md', tracer: 'isIsomorphic', fn: 'isIsomorphic', args: ['s', 't'],
  gen: () => {
    const n = 1 + rnd(6)
    const s = str('abc', n)
    // 一半概率按 s 的结构映射出同构的 t，再随机改一个字符
    let t
    if (rnd(2)) { const map = { a: 'x', b: 'y', c: 'z' }; t = [...s].map((c) => map[c]).join(''); if (rnd(3) === 0) t = t.slice(0, -1) + 'xyz'[rnd(3)] }
    else t = str('xyz', n)
    return { s, t }
  },
  brute: ({ s, t }) => s.length === t.length && norm(s) === norm(t),
}
