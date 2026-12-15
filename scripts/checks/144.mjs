import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const ino = (t, id, out) => { if (id === null) return out; out.push(t.nodes[id].v); ino(t, t.nodes[id].l, out); ino(t, t.nodes[id].r, out); return out }
export default {
  page: 'docs/zh/binary-tree/144.md', tracer: 'preorderTraversal', fn: 'preorderTraversal', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(12) }),
  brute: ({ root }) => { const t = parse(root); return ino(t, t.root, []) },
}
