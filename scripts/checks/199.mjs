import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/199.md', tracer: 'rightSideView', fn: 'rightSideView', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(13) }),
  brute: ({ root }) => {
    const t = parse(root); const out = []
    let cur = t.root === null ? [] : [t.root]
    while (cur.length) { out.push(t.nodes[cur[cur.length - 1]].v); cur = cur.flatMap((i) => [t.nodes[i].l, t.nodes[i].r].filter((c) => c !== null)) }
    return out
  },
}
