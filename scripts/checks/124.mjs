import { randTree } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/124.md', tracer: 'maxPathSum', fn: 'maxPathSum', args: ['root'], tree: ['root'],
  gen: () => { for (;;) { const root = randTree(8, -9, 9); if (root.length) return { root } } },
  // 把树当无向图，从每个节点出发走遍所有简单路径
  brute: ({ root }) => {
    const nodes = [{ v: root[0], e: [] }]
    const q = [nodes[0]]
    for (let i = 1; q.length && i < root.length;) {
      const p = q.shift()
      for (let k = 0; k < 2 && i < root.length; k++) { const v = root[i++]; if (v !== null) { const c = { v, e: [p] }; p.e.push(c); nodes.push(c); q.push(c) } }
    }
    let best = -Infinity
    const walk = (x, from, s) => { s += x.v; best = Math.max(best, s); for (const y of x.e) if (y !== from) walk(y, x, s) }
    for (const x of nodes) walk(x, null, 0)
    return best
  },
}
