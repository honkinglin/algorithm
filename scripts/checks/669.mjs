import { rnd, randBST } from './_gen.mjs'
import { parse, toLevel } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/669.md', tracer: 'trimBST', fn: 'trimBST', args: ['root', 'low', 'high'], tree: ['root'], treeOut: true,
  gen: () => { const low = rnd(20); return { root: randBST(9, 1, 20), low, high: low + rnd(12) } },
  brute: ({ root, low, high }) => {
    const t = parse(root)
    const go = (i) => { if (i === null) return null; const n = t.nodes[i]; if (n.v < low) return go(n.r); if (n.v > high) return go(n.l); n.l = go(n.l); n.r = go(n.r); return i }
    t.root = go(t.root)
    return toLevel(t)
  },
}
