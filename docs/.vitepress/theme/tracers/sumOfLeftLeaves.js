// Leetcode 404 · 左叶子之和
// 故事：往下走的时候，告诉每个孩子「你是左孩子还是右孩子」。只有「是左孩子，并且是叶子」才有数字可以交上来。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def sumOfLeftLeaves(self, root: Optional[TreeNode]) -> int:
        def dfs(node: Optional[TreeNode], is_left: bool) -> int:
            if node is None:
                return 0
            if not node.left and not node.right:
                return node.val if is_left else 0
            left_sum = dfs(node.left, True)
            right_sum = dfs(node.right, False)
            return left_sum + right_sum
        return dfs(root, False)
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树，没有叶子。答案 = 0。' })
    return steps
  }
  const stack = []
  const done = {}
  const notes = {}
  const hit = {}
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = hit[id] ? 'add' : 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, left }) => `dfs(${tr.nodes[id].v}, ${left ? '左' : '右'})`)), vars: [], ...o })
  }
  const rec = (id, left) => {
    const n = tr.nodes[id]
    stack.push({ id, left })
    let sum
    if (n.l === null && n.r === null) {
      sum = left ? n.v : 0
      done[id] = true
      hit[id] = left
      notes[id] = String(sum)
      S(id, { line: [6, 7], speaker: 'K', mood: left ? 'happy' : 'calm', say: left ? `${n.v} 是叶子，而且是左孩子：交上来 ${n.v}。` : `${n.v} 是叶子，但它是${stack.length === 1 ? '根（不算左孩子）' : '右孩子'}：不算，交上来 0。` })
    } else {
      S(id, { line: [4, 8, 9], speaker: 'K', say: `来到 ${n.v}（${left ? '左' : '右'}孩子），不是叶子。左边的孩子传 is_left = True，右边的孩子传 False，两边交上来的和相加。` })
      const ls = n.l === null ? 0 : rec(n.l, true)
      const rs = n.r === null ? 0 : rec(n.r, false)
      sum = ls + rs
      done[id] = true
      notes[id] = String(sum)
      stack.pop()
      stack.push({ id, left })
      S(id, { line: 10, speaker: 'K', mood: 'happy', say: `${n.v} 收到左边 ${ls}、右边 ${rs}，相加交上去：${sum}。` })
    }
    stack.pop()
    return sum
  }
  const ans = rec(tr.root, false)
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: `根节点交上来的就是所有左叶子之和。答案 = ${ans}。` })
  return steps
}
