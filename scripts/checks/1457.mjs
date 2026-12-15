import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const go = (t, id, cnt) => { if (id === null) return 0; const n = t.nodes[id]; const c = { ...cnt, [n.v]: (cnt[n.v] || 0) + 1 }; if (n.l === null && n.r === null) return Object.values(c).filter((x) => x % 2).length <= 1 ? 1 : 0; return go(t, n.l, c) + go(t, n.r, c) }
export default {
  page: 'docs/zh/binary-tree/1457.md', tracer: 'pseudoPalindromicPaths', fn: 'pseudoPalindromicPaths', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(13, 1, 4) }),
  brute: ({ root }) => { const t = parse(root); return go(t, t.root, {}) },
}
