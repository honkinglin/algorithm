// Leetcode 814 · 二叉树剪枝
// 故事：从下往上检查，一棵子树里没有 1，就把整棵子树剪掉。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack, clone, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def pruneTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        def dfs(node):
            if not node:
                return None
            node.left = dfs(node.left)
            node.right = dfs(node.right)
            if node.val == 0 and not node.left and not node.right:
                return None
            return node
        return dfs(root)
`

export function trace({ root = '' } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const { steps, snap } = makeRecorder([])
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars: [], line: [4, 5], speaker: 'K', say: '空树。答案 = []。' })
    return steps
  }
  if (t0.nodes.some((n) => n.v !== 0 && n.v !== 1)) return only([], '节点的值只能是 0 或 1。')
  const tr = clone(t0)
  const stack = []
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  S(null, {}, { line: [3], speaker: 'K', say: '要把「不含 1 的子树」剪掉。一棵子树里有没有 1，得先知道它下面的情况，所以从下往上处理：先处理左右孩子，再决定自己。' })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, {}, { line: [6, 7], speaker: 'K', say: `来到 ${n.v}：先把左右两边都剪好。` })
    if (n.l !== null) n.l = dfs(n.l)
    if (n.r !== null) n.r = dfs(n.r)
    const leaf = n.l === null && n.r === null
    if (n.v === 0 && leaf) {
      S(id, { [id]: 'drop' }, { line: [8, 9], speaker: 'K', mood: 'surprised', say: `回到 ${n.v}：它是 0，而且左右两边都被剪光了（没有 1），整棵子树都没有 1，剪掉！返回 None。` })
      stack.pop()
      return null
    }
    S(id, { [id]: 'add' }, { line: [8, 10], speaker: 'K', mood: 'happy', say: n.v === 1 ? `回到 ${n.v}：它自己就是 1，保留。` : `回到 ${n.v}：它虽然是 0，但下面还有 1，保留。` })
    stack.pop()
    return id
  }
  tr.root = dfs(tr.root)
  stack.length = 0
  S(null, {}, { line: [11], speaker: 'K', mood: 'happy', say: `剪完了。答案 = ${fmtLevel(tr)}。` })
  return steps
}
