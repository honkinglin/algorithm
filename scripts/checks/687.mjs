import { randTree } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/687.md', tracer: 'univaluePath', fn: 'longestUnivaluePath', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(11, 1, 2) }),
  brute: ({ root }) => {
    if (!root.length || root[0] === null) return 0
    const nodes = [{ v: root[0], adj: [] }], q = [nodes[0]]; let i = 1
    for (let h = 0; h < q.length && i < root.length; h++) for (let s = 0; s < 2; s++) { const v = root[i++]; if (v !== null && v !== undefined) { const c = { v, adj: [q[h]] }; q[h].adj.push(c); q.push(c); nodes.push(c) } }
    let best = 0
    const go = (n, from, d) => { best = Math.max(best, d); for (const m of n.adj) if (m !== from && m.v === n.v) go(m, n, d + 1) }
    nodes.forEach((n) => go(n, null, 0))
    return best
  },
}
