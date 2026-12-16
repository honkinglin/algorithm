// Leetcode 1315 · 祖父节点值为偶数的节点和
// 故事：往下走时，随身带着「爸爸」和「爷爷」的名片。爷爷是偶数，我这个孙子的值就算数。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def sumEvenGrandparent(self, root: Optional[TreeNode]) -> int:
        def dfs(node, parent, grandparent):
            if not node:
                return 0
            val = node.val if grandparent is not None and grandparent % 2 == 0 else 0
            left = dfs(node.left, node.val, parent)
            right = dfs(node.right, node.val, parent)
            return val + left + right
        return dfs(root, None, None)
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树。答案 = 0。' })
    return steps
  }
  let total = 0
  const good = {}
  const stack = []
  const S = (cur, p, g, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    const labels = []
    if (p !== null) labels.push({ name: '父', id: p })
    if (g !== null) labels.push({ name: '祖', id: g })
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [{ name: 'total', value: total }], ...o })
  }
  S(null, null, null, { line: [3], speaker: 'K', say: '要把「祖父的值是偶数」的节点的值全部加起来。往下走时随身带着父亲和祖父，到每个节点，看一眼祖父是不是偶数。注意 0 也是偶数。' })
  const dfs = (id, p, g) => {
    const n = tr.nodes[id]
    stack.push(id)
    let say
    let mood = 'calm'
    if (g === null) {
      say = p === null ? `来到根 ${n.v}：它没有父亲，更没有祖父，不算。` : `来到 ${n.v}：它的父亲是 ${tr.nodes[p].v}，但没有祖父，不算。`
    } else if (tr.nodes[g].v % 2 === 0) {
      total += n.v
      good[id] = true
      mood = 'happy'
      say = `来到 ${n.v}：祖父是 ${tr.nodes[g].v}，是偶数！把 ${n.v} 加进总和：total = ${total}。`
    } else {
      say = `来到 ${n.v}：祖父是 ${tr.nodes[g].v}，是奇数，不算。`
    }
    S(id, p, g, { line: [6], speaker: 'K', mood, say })
    if (n.l !== null) dfs(n.l, id, p)
    if (n.r !== null) dfs(n.r, id, p)
    stack.pop()
  }
  dfs(tr.root, null, null)
  stack.length = 0
  S(null, null, null, { line: [10], speaker: 'K', mood: 'happy', say: `整棵树走完了，所有「祖父是偶数」的节点（绿色）的值加起来。答案 = ${total}。` })
  return steps
}
