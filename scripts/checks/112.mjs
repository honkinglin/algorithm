import { rnd, randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const sums = (t, id, acc, out) => { const n = t.nodes[id]; const s = acc + n.v; if (n.l === null && n.r === null) out.push(s); else for (const c of [n.l, n.r]) if (c !== null) sums(t, c, s, out); return out }
const ps = (root) => { const t = parse(root); return t.root === null ? [] : sums(t, t.root, 0, []) }
export default {
  page: 'docs/zh/binary-tree/112.md', tracer: 'hasPathSum', fn: 'hasPathSum', args: ['root', 'targetSum'], tree: ['root'],
  gen: () => { const root = randTree(12); const s = ps(root); return { root, targetSum: s.length && rnd(2) ? s[rnd(s.length)] : 1 + rnd(30) } },
  brute: ({ root, targetSum }) => ps(root).includes(targetSum),
}
