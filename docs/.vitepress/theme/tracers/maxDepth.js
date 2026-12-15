// Leetcode 104 · 二叉树的最大深度（自底向上）
// 故事：每个节点问两个孩子「你们那边有几层」，取大的，再加上自己这一层。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const done = {}
  const notes = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map((id) => `maxDepth(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: '空树，没有任何一层。答案 = 0。' })
    return steps
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    const kids = [n.l, n.r].filter((c) => c !== null).length
    S(id, { line: [2, 3, 4, 5], speaker: 'K', say: `来到 ${n.v}。${kids === 0 ? '它是叶子，两边都是空树（深度 0）。' : kids === 2 ? '先去问左孩子，再问右孩子：你们那边有几层？' : `它只有${n.l !== null ? '左' : '右'}孩子，另一边是空树（深度 0）。先去问有孩子的那边。`}` })
    const ld = n.l === null ? 0 : rec(n.l)
    const rd = n.r === null ? 0 : rec(n.r)
    stack.pop()
    const d = 1 + Math.max(ld, rd)
    done[id] = true
    notes[id] = String(d)
    S(null, { line: 5, speaker: 'K', mood: 'happy', say: `${n.v} 这边：左 ${ld}，右 ${rd}，取大的再加上自己这一层：1 + max(${ld}, ${rd}) = ${d}。返回 ${d}。` })
    return d
  }
  const ans = rec(tr.root)
  S(null, { line: 5, speaker: 'K', mood: 'happy', say: `根节点返回的就是整棵树的深度。答案 = ${ans}。` })
  return steps
}
