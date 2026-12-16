import { randTree, rnd } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const leaves = (t, id, out = []) => { if (id === null) return out; const n = t.nodes[id]; if (n.l === null && n.r === null) out.push(n.v); leaves(t, n.l, out); leaves(t, n.r, out); return out }
const balanced = (a) => { if (!a.length) return null; if (a.length === 1) return { v: a[0], l: null, r: null }; const m = Math.ceil(a.length / 2); return { v: 0, l: balanced(a.slice(0, m)), r: balanced(a.slice(m)) } }
const lvl = (root) => { if (!root) return []; const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
export default {
  page: 'docs/zh/binary-tree/872.md', tracer: 'leafSimilar', fn: 'leafSimilar', args: ['root1', 'root2'], tree: ['root1', 'root2'],
  gen: () => { const root1 = randTree(9, 1, 3); const t = parse(root1); const root2 = rnd(2) ? lvl(balanced(leaves(t, t.root))) : randTree(9, 1, 3); return { root1, root2 } },
  brute: ({ root1, root2 }) => { const a = parse(root1); const b = parse(root2); return JSON.stringify(leaves(a, a.root)) === JSON.stringify(leaves(b, b.root)) },
}
