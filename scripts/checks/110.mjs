import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const bal = (t, id) => { if (id === null) return 0; const a = bal(t, t.nodes[id].l); const b = bal(t, t.nodes[id].r); if (a < 0 || b < 0 || Math.abs(a - b) > 1) return -1; return Math.max(a, b) + 1 }
export default {
  page: 'docs/zh/binary-tree/110.md', tracer: 'isBalanced', fn: 'isBalanced', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(13) }),
  brute: ({ root }) => { const t = parse(root); return bal(t, t.root) !== -1 },
}
