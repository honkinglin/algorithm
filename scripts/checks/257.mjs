import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const paths = (t, id, acc, out) => { const n = t.nodes[id]; const p = [...acc, n.v]; if (n.l === null && n.r === null) out.push(p.join('->')); else for (const c of [n.l, n.r]) if (c !== null) paths(t, c, p, out); return out }
export default {
  page: 'docs/zh/binary-tree/257.md', tracer: 'binaryTreePaths', fn: 'binaryTreePaths', args: ['root'], tree: ['root'], unordered: true,
  gen: () => ({ root: randTree(12).length ? randTree(12) : [1] }),
  brute: ({ root }) => { const t = parse(root); return t.root === null ? [] : paths(t, t.root, [], []) },
}
