import { randTree } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/617.md', tracer: 'mergeTrees', fn: 'mergeTrees', args: ['root1', 'root2'], tree: ['root1', 'root2'], treeOut: true,
  gen: () => ({ root1: randTree(7, 0, 9), root2: randTree(7, 0, 9) }),
  brute: ({ root1, root2 }) => {
    const paths = (arr) => { const m = new Map(); if (!arr.length || arr[0] === null) return m; const q = [['', arr[0]]]; m.set('', arr[0]); let i = 1; for (let h = 0; h < q.length && i < arr.length; h++) for (const s of ['L', 'R']) { const v = arr[i++]; if (v !== null && v !== undefined) { const p = q[h][0] + s; q.push([p, v]); m.set(p, v) } } return m }
    const a = paths(root1), b = paths(root2)
    const keys = [...new Set([...a.keys(), ...b.keys()])]
    if (!keys.length) return []
    const out = [], q = ['']
    while (q.length) { const p = q.shift(); if (p === null) { out.push(null); continue } out.push((a.get(p) ?? 0) + (b.get(p) ?? 0)); for (const s of ['L', 'R']) q.push(keys.includes(p + s) ? p + s : null) }
    while (out.at(-1) === null) out.pop()
    return out
  },
}
