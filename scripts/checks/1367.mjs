import { ints, randTree, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/1367.md', tracer: 'linkedInTree', fn: 'isSubPath', args: ['head', 'root'], list: ['head'], tree: ['root'],
  gen: () => ({ head: ints(1 + rnd(4), 1, 2), root: randTree(10, 1, 2) }),
  brute: ({ head, root }) => {
    if (!root.length || root[0] === null) return false
    const q = [[root[0]]]; let i = 1
    for (let h = 0; h < q.length && i < root.length; h++) for (let s = 0; s < 2; s++) { const v = root[i++]; if (v !== null && v !== undefined) q.push([...q[h], v]) }
    return q.some((p) => p.length >= head.length && JSON.stringify(p.slice(-head.length)) === JSON.stringify(head))
  },
}
