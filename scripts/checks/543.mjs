import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/543.md', tracer: 'diameterOfBinaryTree', fn: 'diameterOfBinaryTree', args: ['root'], tree: ['root'],
  gen: () => { const root = randTree(12); return { root: root.length ? root : [1] } },
  // 把树当成无向图，从每个节点出发做一遍遍历，取最远距离
  brute: ({ root }) => { const t = parse(root); const g = t.nodes.map(() => []); t.nodes.forEach((n, i) => [n.l, n.r].forEach((c) => { if (c !== null) { g[i].push(c); g[c].push(i) } })); let best = 0; g.forEach((_, s) => { const d = new Map([[s, 0]]); for (const [u, du] of d) for (const v of g[u]) if (!d.has(v)) d.set(v, du + 1); best = Math.max(best, ...d.values()) }); return best },
}
