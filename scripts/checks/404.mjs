import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const sl = (t, id, left) => { if (id === null) return 0; const n = t.nodes[id]; if (n.l === null && n.r === null) return left ? n.v : 0; return sl(t, n.l, true) + sl(t, n.r, false) }
export default {
  page: 'docs/zh/binary-tree/404.md', tracer: 'sumOfLeftLeaves', fn: 'sumOfLeftLeaves', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(13) }),
  brute: ({ root }) => { const t = parse(root); return sl(t, t.root, false) },
}
