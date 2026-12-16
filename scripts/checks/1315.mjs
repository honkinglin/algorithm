import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const go = (t, id, p, g) => { if (id === null) return 0; const n = t.nodes[id]; return (g !== null && g % 2 === 0 ? n.v : 0) + go(t, n.l, n.v, p) + go(t, n.r, n.v, p) }
export default {
  page: 'docs/zh/binary-tree/1315.md', tracer: 'sumEvenGrandparent', fn: 'sumEvenGrandparent', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(13, 0, 9) }),
  brute: ({ root }) => { const t = parse(root); return t.root === null ? 0 : go(t, t.root, null, null) },
}
