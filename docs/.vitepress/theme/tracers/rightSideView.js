// Leetcode 199 · 二叉树的右视图
// 故事：站在树的右边往里看。每一层只能看到最右边的那个，所以先走右边，每层第一个到达的就是看到的。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        ans = []
        def dfs(node, depth):
            if not node:
                return
            if depth == len(ans):
                ans.append(node.val)
            dfs(node.right, depth + 1)
            dfs(node.left, depth + 1)
        dfs(root, 0)
        return ans
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [5, 6], speaker: 'K', say: '空树，什么也看不到。答案 = []。' })
    return steps
  }
  const ans = []
  const seen = {}
  const notes = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(seen).forEach((id) => { marks[id] = seen[id] })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, d }) => `dfs(${tr.nodes[id].v}, ${d})`)), vars: [{ name: 'ans', value: '[' + ans.join(',') + ']' }], ...o })
  }
  const rec = (id, d) => {
    const n = tr.nodes[id]
    stack.push({ id, d })
    notes[id] = '第' + (d + 1) + '层'
    if (d === ans.length) {
      ans.push(n.v)
      seen[id] = 'add'
      S(id, { line: [4, 7, 8], speaker: 'K', mood: 'happy', say: `来到 ${n.v}，深度 ${d}。ans 里只有 ${d} 个数，还没有第 ${d + 1} 层的代表：这是第 ${d + 1} 层最先到达的节点，也就是最右边的，从右边能看到它。记下 ${n.v}。` })
    } else {
      seen[id] = 'drop'
      S(id, { line: [4, 7], speaker: 'K', say: `来到 ${n.v}，深度 ${d}。第 ${d + 1} 层已经有人了（ans 长度是 ${ans.length}），${n.v} 被右边的挡住了，看不到。` })
    }
    if (n.r !== null) rec(n.r, d + 1)
    if (n.l !== null) rec(n.l, d + 1)
    stack.pop()
  }
  S(null, { line: [3, 11], speaker: 'K', say: '站在树的右边。每一层只能看到最靠右的一个。办法：先走右子树，再走左子树；每层第一个到达的节点就是看到的。depth 等于 len(ans) 说明这一层还没人记。' })
  rec(tr.root, 0)
  stack.length = 0
  S(null, { line: 12, speaker: 'K', mood: 'happy', say: `全部走完。答案 = [${ans.join(',')}]。` })
  return steps
}
