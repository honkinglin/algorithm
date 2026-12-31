// Leetcode 993 · 二叉树的堂兄弟节点
// 故事：同一辈分（同层）但不是一个爸爸，才算堂兄弟。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isCousins(self, root: Optional[TreeNode], x: int, y: int) -> bool:
        found = {}
        stack = [(root, None, 0)]
        while stack:
            node, parent, depth = stack.pop()
            if node.val in (x, y):
                found[node.val] = (parent, depth)
            for child in (node.right, node.left):
                if child:
                    stack.append((child, node, depth + 1))
        (p1, d1), (p2, d2) = found[x], found[y]
        return d1 == d2 and p1 != p2
`

export function trace({ root = '', x = 4, y = 5 } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  x = Number(x)
  y = Number(y)
  const vals = t.nodes.map((n) => n.v)
  if (x === y || !vals.includes(x) || !vals.includes(y) || new Set(vals).size !== vals.length) return only([], T('节点值要互不相同，x 和 y 是树中两个不同的值。', 'Values must be distinct; x and y are two different values in the tree.'))
  const { steps, snap } = makeRecorder([])
  const found = {}
  const marks = {}
  const notes = {}
  const stack = [[t.root, null, 0]]
  const S = (now, o) => snap({ cells: [], trees: [tree(t, { marks: now === null ? { ...marks } : { ...marks, [now]: 'probe' }, notes: { ...notes } })], vars: [{ name: 'x', value: x }, { name: 'y', value: y }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T(`找 ${x} 和 ${y}，记下各自的父节点和深度。`, `Find ${x} and ${y} and note each parent and depth.`) })
  while (stack.length) {
    const [id, parent, depth] = stack.pop()
    const n = t.nodes[id]
    if (n.v === x || n.v === y) {
      found[n.v] = [parent, depth]
      marks[id] = 'add'
      notes[id] = `d=${depth}`
      S(id, { line: [7, 8], speaker: 'K', mood: 'happy', say: T(`找到 ${n.v}：深度 ${depth}，父节点 ${parent === null ? '无' : t.nodes[parent].v}。`, `Found ${n.v}: depth ${depth}, parent ${parent === null ? 'none' : t.nodes[parent].v}.`) })
    } else S(id, { line: 6, speaker: 'K', say: T(`看节点 ${n.v}，不是要找的。`, `Visit ${n.v}: not one we want.`) })
    for (const c of [n.r, n.l]) if (c !== null) stack.push([c, id, depth + 1])
  }
  const [p1, d1] = found[x]
  const [p2, d2] = found[y]
  const ok = d1 === d2 && p1 !== p2
  S(null, { line: [12, 13], speaker: 'K', mood: ok ? 'happy' : 'calm', say: T(`${d1 !== d2 ? '深度不同' : p1 === p2 ? '是亲兄弟' : '同层且父节点不同'}。答案 = ${ok}。`, `${d1 !== d2 ? 'Different depths' : p1 === p2 ? 'They are siblings' : 'Same depth, different parents'}. Answer = ${ok}.`) })
  return steps
}
