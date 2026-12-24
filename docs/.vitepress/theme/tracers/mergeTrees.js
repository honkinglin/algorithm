// Leetcode 617 · 合并二叉树
// 故事：把两张透明的树叠在一起：重叠处数字相加，只有一边有就照搬。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def mergeTrees(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> Optional[TreeNode]:
        if not root1:
            return root2
        if not root2:
            return root1
        root1.val += root2.val
        root1.left = self.mergeTrees(root1.left, root2.left)
        root1.right = self.mergeTrees(root1.right, root2.right)
        return root1
`

export function trace({ root1 = [], root2 = [] } = {}) {
  const a = parse(root1)
  const b = parse(root2)
  if (a.error || b.error) return only([], a.error || b.error)
  if (a.nodes.length > 7 || b.nodes.length > 7) return only([], T('每棵树最多 7 个节点。', 'Each tree has at most 7 nodes.'))
  const { steps, snap } = makeRecorder([])
  const out = { nodes: [], root: null }
  const S = (ha, hb, hc, o) => snap({ cells: [], trees: [a.root === null ? null : tree(a, { label: 'root1', marks: ha === null ? {} : { [ha]: 'probe' } }), b.root === null ? null : tree(b, { label: 'root2', marks: hb === null ? {} : { [hb]: 'probe' } }), out.root === null ? null : tree(out, { label: T('结果', 'result'), marks: hc === null ? {} : { [hc]: 'add' } })].filter(Boolean), ...o })
  S(null, null, null, { line: 2, speaker: 'K', say: T('两棵树从根开始一起往下走。', 'Walk down both trees together, starting at the roots.') })
  const copy = (t, i) => {
    if (i === null) return null
    const id = out.nodes.push({ v: t.nodes[i].v, l: null, r: null }) - 1
    out.nodes[id].l = copy(t, t.nodes[i].l)
    out.nodes[id].r = copy(t, t.nodes[i].r)
    return id
  }
  const go = (i, j, parent, side) => {
    if (i === null && j === null) return
    const link = (id) => { if (parent === null) out.root = id; else out.nodes[parent][side] = id }
    if (i === null || j === null) {
      const id = copy(i === null ? b : a, i === null ? j : i)
      link(id)
      S(i, j, id, { line: i === null ? [3, 4] : [5, 6], speaker: 'K', say: T(`只有 ${i === null ? 'root2' : 'root1'} 这边有节点，整棵子树直接搬过来。`, `Only ${i === null ? 'root2' : 'root1'} has a node here, so take its whole subtree.`) })
      return
    }
    const v = a.nodes[i].v + b.nodes[j].v
    const id = out.nodes.push({ v, l: null, r: null }) - 1
    link(id)
    S(i, j, id, { line: [7], speaker: 'K', say: T(`两边都有：${a.nodes[i].v} + ${b.nodes[j].v} = ${v}。`, `Both have a node: ${a.nodes[i].v} + ${b.nodes[j].v} = ${v}.`) })
    go(a.nodes[i].l, b.nodes[j].l, id, 'l')
    go(a.nodes[i].r, b.nodes[j].r, id, 'r')
  }
  go(a.root, b.root, null, null)
  S(null, null, null, { line: 10, speaker: 'K', mood: 'happy', say: T(`合并完成。答案 = ${fmtLevel(out)}。`, `The merge is complete. Answer = ${fmtLevel(out)}.`) })
  return steps
}
