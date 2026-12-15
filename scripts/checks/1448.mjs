import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const go = (t, id, mx) => { if (id === null) return 0; const n = t.nodes[id]; return (n.v >= mx ? 1 : 0) + go(t, n.l, Math.max(mx, n.v)) + go(t, n.r, Math.max(mx, n.v)) }
const nonEmpty = () => { for (;;) { const r = randTree(13, -9, 9); if (r.length) return r } }
export default {
  page: 'docs/zh/binary-tree/1448.md', tracer: 'goodNodes', fn: 'goodNodes', args: ['root'], tree: ['root'],
  gen: () => ({ root: nonEmpty() }),
  brute: ({ root }) => { const t = parse(root); return go(t, t.root, t.nodes[t.root].v) },
}
