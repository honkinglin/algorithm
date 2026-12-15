// Leetcode 145 · 二叉树的后序遍历
// 故事：逛博物馆，左翼和右翼都逛完了，才回来记下本厅主题。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def postorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if node is None:
                return
            dfs(node.left)
            dfs(node.right)
            res.append(node.val)
        dfs(root)
        return res
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const done = {}
  const order = {}
  const res = []
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...order } }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [{ name: 'res', value: '[' + res.join(',') + ']' }], ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5, 6], speaker: 'K', say: '空树，什么也没访问。答案 = []。' })
    return steps
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, { line: [4, 7, 8], speaker: 'K', say: `来到 ${n.v}。后序是「左、右、根」：${n.l === null && n.r === null ? '它没有孩子，直接记下自己' : '先把左右子树都逛完，最后才记下自己'}。` })
    if (n.l !== null) rec(n.l)
    if (n.r !== null) rec(n.r)
    res.push(n.v)
    done[id] = true
    order[id] = String(res.length)
    S(id, { line: 9, speaker: 'K', mood: 'happy', say: `${n.v} 的左右子树都逛完了，最后记下 ${n.v}（右下角的数字是被记下的顺序）。res = [${res.join(',')}]。` })
    stack.pop()
  }
  rec(tr.root)
  S(null, { line: [10, 11], speaker: 'K', mood: 'happy', say: `整棵树逛完了。答案 = [${res.join(',')}]。` })
  return steps
}
