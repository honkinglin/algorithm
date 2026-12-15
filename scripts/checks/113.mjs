import { rnd, randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const paths = (t, id, acc, out) => { const n = t.nodes[id]; const p = [...acc, n.v]; if (n.l === null && n.r === null) out.push(p); else for (const c of [n.l, n.r]) if (c !== null) paths(t, c, p, out); return out }
const all = (root) => { const t = parse(root); return t.root === null ? [] : paths(t, t.root, [], []) }
export default {
  page: 'docs/zh/binary-tree/113.md', tracer: 'pathSum', fn: 'pathSum', args: ['root', 'targetSum'], tree: ['root'],
  gen: () => { const root = randTree(12, 1, 5); const a = all(root); return { root, targetSum: a.length && rnd(3) ? a[rnd(a.length)].reduce((x, y) => x + y, 0) : 1 + rnd(20) } },
  brute: ({ root, targetSum }) => all(root).filter((p) => p.reduce((x, y) => x + y, 0) === targetSum),
}
