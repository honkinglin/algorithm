// Leetcode 538 · 把二叉搜索树转换为累加树
// 故事：从最大的数开始往小的数走（右 → 中 → 左），手里拿一个「累加和」，走到谁就把它换成累加和。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack, clone, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def convertBST(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        total = 0
        def dfs(node):
            nonlocal total
            if not node:
                return
            dfs(node.right)
            total += node.val
            node.val = total
            dfs(node.left)
        dfs(root)
        return root
`

export function trace({ root = '' } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const { steps, snap } = makeRecorder([])
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars: [], line: [6, 7], speaker: 'K', say: '空树，什么也不用做。答案 = []。' })
    return steps
  }
  const tr = clone(t0)
  let total = 0
  const done = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${t0.nodes[id].v})`)), vars: [{ name: 'total', value: total }], ...o })
  }
  S(null, { line: [3], speaker: 'K', say: '每个节点的新值 = 树里所有 ≥ 它的数之和。BST 里大的数都在右边，所以走「右 → 中 → 左」，从最大的数开始，一路累加就行。' })
  const dfs = (id) => {
    const n = tr.nodes[id]
    const old = t0.nodes[id].v
    stack.push(id)
    S(id, { line: [8], speaker: 'K', say: n.r === null ? `来到 ${old}：它右边没有更大的数了，轮到它自己。` : `来到 ${old}：先去右边，把比它大的数都处理完。` })
    if (n.r !== null) dfs(n.r)
    const before = total
    total += old
    n.v = total
    delete done[id]
    S(id, { line: [9, 10], speaker: 'K', mood: 'happy', say: `右边处理完了。total = ${before} + ${old} = ${total}，把 ${old} 改成 ${total}。` })
    done[id] = true
    if (n.l !== null) dfs(n.l)
    stack.pop()
    if (stack.length) S(null, { line: [11], speaker: 'K', say: `${old} 这一支处理完了，往上回到 ${t0.nodes[stack[stack.length - 1]].v}。` })
  }
  dfs(tr.root)
  stack.length = 0
  S(null, { line: [12, 13], speaker: 'K', mood: 'happy', say: `所有节点都换成了累加和。答案 = ${fmtLevel(tr)}。` })
  return steps
}
