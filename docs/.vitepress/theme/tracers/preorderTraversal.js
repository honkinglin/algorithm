// Leetcode 144 · 二叉树的前序遍历
// 故事：逛博物馆，一进展厅先记下本厅主题，再逛左边，最后逛右边。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def preorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if node is None:
                return
            res.append(node.val)
            dfs(node.left)
            dfs(node.right)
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
    res.push(n.v)
    done[id] = true
    order[id] = String(res.length)
    S(id, { line: [4, 7], speaker: 'K', mood: 'happy', say: `来到 ${n.v}，一进门就先记下它（右下角的数字是被记下的顺序）。res = [${res.join(',')}]。${n.l === null && n.r === null ? '它没有孩子，到头了。' : n.l === null ? '左边没有孩子，去逛右边。' : '接着逛左子树，再逛右子树。'}` })
    if (n.l !== null) rec(n.l)
    if (n.r !== null) rec(n.r)
    stack.pop()
  }
  rec(tr.root)
  S(null, { line: [10, 11], speaker: 'K', mood: 'happy', say: `整棵树逛完了。答案 = [${res.join(',')}]。` })
  return steps
}
