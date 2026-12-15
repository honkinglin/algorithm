import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const ino = (t, id, out) => { if (id === null) return out; ino(t, t.nodes[id].l, out); ino(t, t.nodes[id].r, out); out.push(t.nodes[id].v); return out }
export default {
  page: 'docs/zh/binary-tree/145.md', tracer: 'postorderTraversal', fn: 'postorderTraversal', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(12) }),
  brute: ({ root }) => { const t = parse(root); return ino(t, t.root, []) },
}
