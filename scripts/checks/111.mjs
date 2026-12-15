import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const md = (t, id) => { const n = t.nodes[id]; if (n.l === null && n.r === null) return 1; return 1 + Math.min(...[n.l, n.r].filter((c) => c !== null).map((c) => md(t, c))) }
export default {
  page: 'docs/zh/binary-tree/111.md', tracer: 'minDepth', fn: 'minDepth', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(13) }),
  brute: ({ root }) => { const t = parse(root); return t.root === null ? 0 : md(t, t.root) },
}
