import { randBST, rnd } from './_gen.mjs'
import { parse, toLevel } from '../../docs/.vitepress/theme/tracers/_tree.js'
const del = (t, id, key) => {
  if (id === null) return null
  const n = t.nodes[id]
  if (key < n.v) n.l = del(t, n.l, key)
  else if (key > n.v) n.r = del(t, n.r, key)
  else {
    if (n.l === null) return n.r
    if (n.r === null) return n.l
    let s = n.r
    while (t.nodes[s].l !== null) s = t.nodes[s].l
    n.v = t.nodes[s].v
    n.r = del(t, n.r, n.v)
  }
  return id
}
export default {
  page: 'docs/zh/binary-tree/450.md', tracer: 'deleteNode', fn: 'deleteNode', args: ['root', 'key'], tree: ['root'], treeOut: true,
  gen: () => ({ root: randBST(13, 1, 20), key: 1 + rnd(20) }),
  brute: ({ root, key }) => { const t = parse(root); t.root = del(t, t.root, key); return toLevel(t) },
}
