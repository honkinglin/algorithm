import { rnd } from './_gen.mjs'
import { parse, toLevel } from '../../docs/.vitepress/theme/tracers/_tree.js'
// 随机树（嵌套对象），maxDepth 层
const rt = (d) => (d === 0 || rnd(3) === 0 ? null : { v: 1 + rnd(3), l: rt(d - 1), r: rt(d - 1) })
const mirror = (t) => (t === null ? null : { v: t.v, l: mirror(t.r), r: mirror(t.l) })
const level = (t) => {
  const out = []; const q = [t]
  while (q.length) { const n = q.shift(); if (n === null) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}
const count = (t) => (t === null ? 0 : 1 + count(t.l) + count(t.r))
const sym = (a, b) => (a === null || b === null ? a === b : a.v === b.v && sym(a.l, b.r) && sym(a.r, b.l))
export default {
  page: 'docs/zh/binary-tree/101.md', tracer: 'isSymmetric', fn: 'isSymmetric', args: ['root'], tree: ['root'],
  gen: () => {
    for (;;) {
      const left = rt(3)
      const right = rnd(2) ? mirror(left) : rt(3)
      const t = { v: 1 + rnd(3), l: left, r: right }
      if (count(t) <= 11) return { root: level(t) }
    }
  },
  brute: ({ root }) => { const t = parse(root); const s = (a, b) => (a === null || b === null ? a === b : t.nodes[a].v === t.nodes[b].v && s(t.nodes[a].l, t.nodes[b].r) && s(t.nodes[a].r, t.nodes[b].l)); return s(t.nodes[t.root].l, t.nodes[t.root].r) },
}
