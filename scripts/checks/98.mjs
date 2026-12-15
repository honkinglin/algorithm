import { randTree, randBST, rnd } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
const ino = (t, id, o) => { if (id !== null) { ino(t, t.nodes[id].l, o); o.push(t.nodes[id].v); ino(t, t.nodes[id].r, o) } return o }
export default {
  page: 'docs/zh/binary-tree/98.md', tracer: 'isValidBST', fn: 'isValidBST', args: ['root'], tree: ['root'],
  gen: () => {
    const r = rnd(3)
    if (r === 0) return { root: randTree(12, 1, 20) }
    const a = randBST(12, 1, 20)
    if (r === 1 || !a.length) return { root: a }
    const idx = a.map((v, i) => (v === null ? -1 : i)).filter((i) => i >= 0)
    a[idx[rnd(idx.length)]] = 1 + rnd(20)
    return { root: a }
  },
  brute: ({ root }) => { const t = parse(root); const o = ino(t, t.root, []); return o.every((v, i) => !i || v > o[i - 1]) },
}
