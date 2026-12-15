import { randBST, rnd } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/235.md', tracer: 'lowestCommonAncestorBST', fn: 'lowestCommonAncestor', args: ['root', 'p', 'q'], tree: ['root'], nodeArgs: ['p', 'q'], nodeOut: true,
  gen: () => { for (;;) { const root = randBST(13, 1, 30); const vs = root.filter((v) => v !== null); if (vs.length) return { root, p: vs[rnd(vs.length)], q: vs[rnd(vs.length)] } } },
  brute: ({ root, p, q }) => { const t = parse(root); let id = t.root; for (;;) { const v = t.nodes[id].v; if (p < v && q < v) id = t.nodes[id].l; else if (p > v && q > v) id = t.nodes[id].r; else return v } },
}
