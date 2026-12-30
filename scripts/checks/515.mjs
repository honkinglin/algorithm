import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/515.md', tracer: 'largestPerRow', fn: 'largestValues', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(10, -5, 20) }),
  brute: ({ root }) => { const t = parse(root); const out = []; const go = (i, d) => { if (i === null) return; out[d] = Math.max(out[d] ?? -Infinity, t.nodes[i].v); go(t.nodes[i].l, d + 1); go(t.nodes[i].r, d + 1) }; go(t.root, 0); return out },
}
