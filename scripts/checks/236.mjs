import { randTree, rnd } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const distinct = (a) => { const vs = a.filter((v) => v !== null).map((_, i) => i + 1).sort(() => Math.random() - 0.5); let k = 0; return a.map((v) => (v === null ? null : vs[k++])) }
const lca = (t, id, p, q) => { if (id === null) return null; const n = t.nodes[id]; if (n.v === p || n.v === q) return n.v; const l = lca(t, n.l, p, q); const r = lca(t, n.r, p, q); return l !== null && r !== null ? n.v : l !== null ? l : r }
export default {
  page: 'docs/zh/binary-tree/236.md', tracer: 'lowestCommonAncestor', fn: 'lowestCommonAncestor', args: ['root', 'p', 'q'], tree: ['root'], nodeArgs: ['p', 'q'], nodeOut: true,
  gen: () => { for (;;) { const root = distinct(randTree(13)); const vs = root.filter((v) => v !== null); if (vs.length) return { root, p: vs[rnd(vs.length)], q: vs[rnd(vs.length)] } } },
  brute: ({ root, p, q }) => { const t = parse(root); return lca(t, t.root, p, q) },
}
