import { randBST } from './_gen.mjs'
import { parse, fmtLevel } from '../../docs/.vitepress/theme/tracers/_tree.js'
const lvl = (root) => { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
export default {
  page: 'docs/zh/binary-tree/538.md', tracer: 'convertBST', fn: 'convertBST', args: ['root'], tree: ['root'], treeOut: true,
  gen: () => ({ root: randBST(13, 1, 30) }),
  brute: ({ root }) => { const t = parse(root); if (t.root === null) return []; const all = t.nodes.map((n) => n.v); const conv = (id) => id === null ? null : { v: all.filter((x) => x >= t.nodes[id].v).reduce((a, b) => a + b, 0), l: conv(t.nodes[id].l), r: conv(t.nodes[id].r) }; return lvl(conv(t.root)) },
}
