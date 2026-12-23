import { randTree } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/105.md', tracer: 'buildTree', fn: 'buildTree', args: ['preorder', 'inorder'], treeOut: true,
  // 随机生成树形，换上互不相同的值，再写出两种遍历
  gen: () => {
    let shape = randTree(7)
    while (!shape.length) shape = randTree(7)
    let v = 0
    const tree = shape.map((x) => (x === null ? null : (v += 1 + Math.floor(Math.random() * 3))))
    const root = { v: tree[0] }
    const q = [root]
    for (let i = 1; q.length && i < tree.length;) {
      const node = q.shift()
      for (const side of ['l', 'r']) { if (i >= tree.length) break; const x = tree[i++]; if (x !== null) { node[side] = { v: x }; q.push(node[side]) } }
    }
    const pre = (n) => (n ? [n.v, ...pre(n.l), ...pre(n.r)] : [])
    const ino = (n) => (n ? [...ino(n.l), n.v, ...ino(n.r)] : [])
    return { preorder: pre(root), inorder: ino(root), tree }
  },
  brute: ({ tree }) => tree,
}
