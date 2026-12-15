import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const go = (t, id, num) => { if (id === null) return 0; const n = t.nodes[id]; const c = num * 10 + n.v; if (n.l === null && n.r === null) return c; return go(t, n.l, c) + go(t, n.r, c) }
export default {
  page: 'docs/zh/binary-tree/129.md', tracer: 'sumNumbers', fn: 'sumNumbers', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(13, 0, 9) }),
  brute: ({ root }) => { const t = parse(root); return go(t, t.root, 0) },
}
