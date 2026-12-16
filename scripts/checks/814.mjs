import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const lvl = (root) => { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
const prune = (t, id) => { if (id === null) return null; const l = prune(t, t.nodes[id].l); const r = prune(t, t.nodes[id].r); if (t.nodes[id].v === 0 && !l && !r) return null; return { v: t.nodes[id].v, l, r } }
export default {
  page: 'docs/zh/binary-tree/814.md', tracer: 'pruneTree', fn: 'pruneTree', args: ['root'], tree: ['root'], treeOut: true,
  gen: () => ({ root: randTree(13, 0, 1) }),
  brute: ({ root }) => { const t = parse(root); return lvl(prune(t, t.root)) },
}
