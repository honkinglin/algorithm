import { randBST, rnd } from './_gen.mjs'
import { parse, toLevel } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/700.md', tracer: 'searchBST', fn: 'searchBST', args: ['root', 'val'], tree: ['root'], treeOut: true,
  gen: () => ({ root: randBST(13, 1, 20), val: 1 + rnd(20) }),
  brute: ({ root, val }) => { const t = parse(root); let id = t.root; while (id !== null && t.nodes[id].v !== val) id = val < t.nodes[id].v ? t.nodes[id].l : t.nodes[id].r; return id === null ? [] : toLevel({ nodes: t.nodes, root: id }) },
}
