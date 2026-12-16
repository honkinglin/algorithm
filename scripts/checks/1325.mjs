import { randTree, rnd } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const lvl = (root) => { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
const rm = (t, id, target) => { if (id === null) return null; const l = rm(t, t.nodes[id].l, target); const r = rm(t, t.nodes[id].r, target); if (t.nodes[id].v === target && !l && !r) return null; return { v: t.nodes[id].v, l, r } }
export default {
  page: 'docs/zh/binary-tree/1325.md', tracer: 'removeLeafNodes', fn: 'removeLeafNodes', args: ['root', 'target'], tree: ['root'], treeOut: true,
  gen: () => ({ root: randTree(13, 1, 3), target: 1 + rnd(3) }),
  brute: ({ root, target }) => { const t = parse(root); return lvl(rm(t, t.root, target)) },
}
