import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const lvl = (root) => { if (!root) return []; const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
const build = (t, id) => (id === null ? null : { v: t.nodes[id].v, l: build(t, t.nodes[id].l), r: build(t, t.nodes[id].r) })
const go = (t, id) => { if (id === null) return [0, null]; const [ld, ll] = go(t, t.nodes[id].l); const [rd, rl] = go(t, t.nodes[id].r); if (ld > rd) return [ld + 1, ll]; if (rd > ld) return [rd + 1, rl]; return [ld + 1, id] }
export default {
  page: 'docs/zh/binary-tree/865.md', tracer: 'subtreeWithAllDeepest', fn: 'subtreeWithAllDeepest', args: ['root'], tree: ['root'], treeOut: true,
  gen: () => ({ root: randTree(13, 0, 9) }),
  brute: ({ root }) => { const t = parse(root); if (t.root === null) return []; const [, id] = go(t, t.root); return lvl(build(t, id)) },
}
