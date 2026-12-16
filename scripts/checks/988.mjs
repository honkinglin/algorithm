import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const ch = (v) => String.fromCharCode(97 + v)
const all = (t, id, path, out) => { const n = t.nodes[id]; const p = ch(n.v) + path; if (n.l === null && n.r === null) out.push(p); else for (const c of [n.l, n.r]) if (c !== null) all(t, c, p, out); return out }
export default {
  page: 'docs/zh/binary-tree/988.md', tracer: 'smallestFromLeaf', fn: 'smallestFromLeaf', args: ['root'], tree: ['root'],
  gen: () => { for (;;) { const root = randTree(13, 0, 4); if (root.length) return { root } } },
  brute: ({ root }) => { const t = parse(root); return all(t, t.root, '', []).sort()[0] },
}
