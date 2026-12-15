// Leetcode 226 · 翻转二叉树
// 故事：每个节点都把左右两个孩子换个位置。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack, fmtLevel, clone } from './_tree.js'

export const code = `class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        def dfs(node):
            if not node:
                return
            node.left, node.right = node.right, node.left
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return root
`

export function trace({ root = '' } = {}) {
  const tr0 = parse(root)
  if (tr0.error) return only([], tr0.error)
  const tr = clone(tr0)
  const { steps, snap } = makeRecorder([])
  const done = {}
  const stack = []
  const S = (cur, hot, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, hot }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5, 9, 10], speaker: 'K', say: '空树，没什么可翻转的。答案 = []。' })
    return steps
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, [], { line: [3, 4], speaker: 'K', say: `来到 ${n.v}。` })
    ;[n.l, n.r] = [n.r, n.l]
    const kids = [n.l, n.r].filter((c) => c !== null)
    S(id, kids, { line: 6, speaker: 'K', mood: 'surprised', say: kids.length ? `把 ${n.v} 的左右孩子互换位置：node.left, node.right = node.right, node.left。孩子们连同他们的整棵子树一起换过去。` : `${n.v} 没有孩子，换不换都一样。` })
    if (n.l !== null) rec(n.l)
    if (n.r !== null) rec(n.r)
    stack.pop()
    done[id] = true
  }
  rec(tr.root)
  S(null, [], { line: [9, 10], speaker: 'K', mood: 'happy', say: `每个节点都换过了，根节点没变。答案 = ${fmtLevel(tr)}。` })
  return steps
}
