import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/637.md', tracer: 'levelAverages', fn: 'averageOfLevels', args: ['root'], tree: ['root'],
  gen: () => { let root = []; while (!root.length) root = randTree(9, -5, 20); return { root } },
  brute: ({ root }) => { const t = parse(root); const rows = []; const go = (i, d) => { if (i === null) return; (rows[d] ||= []).push(t.nodes[i].v); go(t.nodes[i].l, d + 1); go(t.nodes[i].r, d + 1) }; go(t.root, 0); return rows.map((r) => r.reduce((a, b) => a + b, 0) / r.length) },
}
