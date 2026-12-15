import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const depth = (t, id) => (id === null ? 0 : 1 + Math.max(depth(t, t.nodes[id].l), depth(t, t.nodes[id].r)))
export default {
  page: 'docs/zh/binary-tree/104.md', tracer: 'maxDepth', fn: 'maxDepth', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(12) }),
  brute: ({ root }) => { const t = parse(root); return depth(t, t.root) },
}
