import { randTree } from './_gen.mjs'
import { parse, toLevel } from '../../docs/.vitepress/theme/tracers/_tree.js'
const inv = (t, id) => { if (id === null) return; const n = t.nodes[id]; ;[n.l, n.r] = [n.r, n.l]; inv(t, n.l); inv(t, n.r) }
export default {
  page: 'docs/zh/binary-tree/226.md', tracer: 'invertTree', fn: 'invertTree', args: ['root'], tree: ['root'], treeOut: true,
  gen: () => ({ root: randTree(12) }),
  brute: ({ root }) => { const t = parse(root); inv(t, t.root); return toLevel(t) },
}
