import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/513.md', tracer: 'bottomLeft', fn: 'findBottomLeftValue', args: ['root'], tree: ['root'],
  gen: () => { let root = []; while (!root.length) root = randTree(9, 1, 30); return { root } },
  brute: ({ root }) => { const t = parse(root); let best = [-1, 0]; const go = (i, d) => { if (i === null) return; if (d > best[0]) best = [d, t.nodes[i].v]; go(t.nodes[i].l, d + 1); go(t.nodes[i].r, d + 1) }; go(t.root, 0); return best[1] },
}
