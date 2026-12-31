import { randTree, rnd } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/993.md', tracer: 'cousins', fn: 'isCousins', args: ['root', 'x', 'y'], tree: ['root'],
  gen: () => { let root = []; while (root.filter((v) => v !== null).length < 2) root = randTree(9); let k = 0; root = root.map((v) => (v === null ? null : ++k)); const x = 1 + rnd(k); let y = x; while (y === x) y = 1 + rnd(k); return { root, x, y } },
  brute: ({ root, x, y }) => { const t = parse(root); const f = {}; const go = (i, p, d) => { if (i === null) return; f[t.nodes[i].v] = [p, d]; go(t.nodes[i].l, i, d + 1); go(t.nodes[i].r, i, d + 1) }; go(t.root, -1, 0); return f[x][1] === f[y][1] && f[x][0] !== f[y][0] },
}
