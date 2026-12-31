import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/107.md', tracer: 'levelBottom', fn: 'levelOrderBottom', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(9) }),
  brute: ({ root }) => { const t = parse(root); const rows = []; const go = (i, d) => { if (i === null) return; (rows[d] ||= []).push(t.nodes[i].v); go(t.nodes[i].l, d + 1); go(t.nodes[i].r, d + 1) }; go(t.root, 0); return rows.reverse() },
}
