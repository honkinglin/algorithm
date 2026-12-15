// Leetcode 94 · 二叉树的中序遍历
// 故事：逛博物馆，先逛左边的展厅，再看本厅主题，最后逛右边。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def inorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if node is None:
                return
            dfs(node.left)
            res.append(node.val)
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
    S(id, { line: [4, 7], speaker: 'K', say: `来到 ${n.v}。中序是「左、根、右」：${n.l === null ? '左边没有孩子，不用逛' : '先把左子树逛完'}，再记下 ${n.v}。` })
    if (n.l !== null) rec(n.l)
    res.push(n.v)
    done[id] = true
    order[id] = String(res.length)
    S(id, { line: 8, speaker: 'K', mood: 'happy', say: `左边逛完了，记下 ${n.v}（右下角的数字是它被记下的顺序）。res = [${res.join(',')}]。${n.r === null ? '右边没有孩子。' : '接着逛右子树。'}` })
    if (n.r !== null) rec(n.r)
    stack.pop()
  }
  rec(tr.root)
  S(null, { line: [10, 11], speaker: 'K', mood: 'happy', say: `整棵树逛完了。答案 = [${res.join(',')}]。` })
  return steps
}
