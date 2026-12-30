import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/662.md', tracer: 'treeWidth', fn: 'widthOfBinaryTree', args: ['root'], tree: ['root'],
  gen: () => { let root = []; while (!root.length) root = randTree(9); return { root } },
  brute: ({ root }) => { const t = parse(root); const rows = []; const go = (i, d, x) => { if (i === null) return; (rows[d] ||= []).push(x); go(t.nodes[i].l, d + 1, 2 * x); go(t.nodes[i].r, d + 1, 2 * x + 1) }; go(t.root, 0, 0); return Math.max(...rows.map((r) => Math.max(...r) - Math.min(...r) + 1)) },
}
