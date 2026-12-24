import { randTree } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/114.md', tracer: 'flattenTree', fn: 'flatten', args: ['root'], tree: ['root'], inplace: 0,
  gen: () => ({ root: randTree(8, 1, 9) }),
  brute: ({ root }) => {
    if (!root.length) return []
    const nodes = [{ v: root[0] }]
    const q = [nodes[0]]
    for (let i = 1; q.length && i < root.length;) {
      const n = q.shift()
      for (const side of ['l', 'r']) {
        const v = root[i++]
        if (v !== null && v !== undefined) { n[side] = { v }; q.push(n[side]) }
      }
    }
    const order = []
    const walk = (n) => { if (!n) return; order.push(n.v); walk(n.l); walk(n.r) }
    walk(nodes[0])
    return order.flatMap((v, i) => (i ? [null, v] : [v]))
  },
}
