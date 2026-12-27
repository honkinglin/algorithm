import { rnd, randTree } from './_gen.mjs'
import { parse, fmtLevel, subtreeOf } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/572.md', tracer: 'isSubtree', fn: 'isSubtree', args: ['root', 'subRoot'], tree: ['root', 'subRoot'],
  gen: () => {
    let root = []
    while (!root.length) root = randTree(8, 1, 3)
    let subRoot = []
    if (rnd(2)) { const t = parse(root); const s = subtreeOf(t, rnd(t.nodes.length)); subRoot = JSON.parse(fmtLevel(s)) }
    while (!subRoot.length) subRoot = randTree(3, 1, 3)
    return { root, subRoot }
  },
  brute: ({ root, subRoot }) => { const t = parse(root); const want = fmtLevel(parse(subRoot)); return t.nodes.some((_, i) => fmtLevel(subtreeOf(t, i)) === want) },
}
