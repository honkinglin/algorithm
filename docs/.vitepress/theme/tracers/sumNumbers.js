// Leetcode 129 · 求根节点到叶节点数字之和
// 故事：往下走的时候把路径拼成一个数（每下一层，前面的数乘 10 再加自己），到叶子才算数。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def sumNumbers(self, root: Optional[TreeNode]) -> int:
        def dfs(node, num):
            if not node:
                return 0
            if not node.left and not node.right:
                return num * 10 + node.val
            left_sum = dfs(node.left, num * 10 + node.val)
            right_sum = dfs(node.right, num * 10 + node.val)
            return left_sum + right_sum
        return dfs(root, 0)
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树，没有路径。答案 = 0。' })
    return steps
  }
  const stack = []
  const leaves = {}
  const notes = {}
  let total = 0
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(leaves).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, num }) => `dfs(${tr.nodes[id].v}, ${num})`)), vars: [{ name: '已加总', value: String(total) }], ...o })
  }
  const rec = (id, num) => {
    const n = tr.nodes[id]
    stack.push({ id, num })
    const cur = num * 10 + n.v
    notes[id] = String(cur)
    if (n.l === null && n.r === null) {
      leaves[id] = true
      total += cur
      S(id, { line: [6, 7], speaker: 'K', mood: 'happy', say: `${n.v} 是叶子，路径到头了：num * 10 + ${n.v} = ${num} * 10 + ${n.v} = ${cur}，这条路径代表数字 ${cur}。已加总 = ${total}。` })
      stack.pop()
      return cur
    }
    S(id, { line: [3, 8, 9], speaker: 'K', say: `来到 ${n.v}。前面走过的数是 ${num}，加上自己变成 ${num} * 10 + ${n.v} = ${cur}，把 ${cur} 传给孩子们。${n.l === null || n.r === null ? '只有一个孩子，空的那边返回 0。' : ''}` })
    const ls = n.l === null ? 0 : rec(n.l, cur)
    const rs = n.r === null ? 0 : rec(n.r, cur)
    stack.pop()
    S(null, { line: 10, speaker: 'K', say: `${n.v} 收到左边 ${ls}、右边 ${rs}，相加交上去：${ls + rs}。` })
    return ls + rs
  }
  const ans = rec(tr.root, 0)
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: `根返回的就是所有路径数字之和。答案 = ${ans}。` })
  return steps
}
