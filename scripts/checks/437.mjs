import { rnd, randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const count = (t, id, target) => { if (id === null) return 0; let c = 0; const down = (i, s) => { if (i === null) return; s += t.nodes[i].v; if (s === target) c++; down(t.nodes[i].l, s); down(t.nodes[i].r, s) }; const all = (i) => { if (i === null) return; down(i, 0); all(t.nodes[i].l); all(t.nodes[i].r) }; all(id); return c }
export default {
  page: 'docs/zh/binary-tree/437.md', tracer: 'pathSumIII', fn: 'pathSum', args: ['root', 'targetSum'], tree: ['root'],
  gen: () => ({ root: randTree(12, -4, 6), targetSum: rnd(15) - 5 }),
  brute: ({ root, targetSum }) => { const t = parse(root); return t.root === null ? 0 : count(t, t.root, targetSum) },
}
