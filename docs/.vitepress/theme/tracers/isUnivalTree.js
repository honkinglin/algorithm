// Leetcode 965 · 单值二叉树
// 故事：每个节点只看自己的两个孩子，值不一样就喊停，一路都一样才算通过。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isUnivalTree(self, root: Optional[TreeNode]) -> bool:
        def dfs(node):
            if not node:
                return True
            if node.left and node.left.val != node.val:
                return False
            if node.right and node.right.val != node.val:
                return False
            return dfs(node.left) and dfs(node.right)
        return dfs(root)
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树默认是单值树。答案 = true。' })
    return steps
  }
  const ok = {}
  const stack = []
  const S = (cur, extra, o) => {
    const marks = {}
    Object.keys(ok).forEach((id) => { marks[id] = 'add' })
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  let bad = false
  const dfs = (id) => {
    if (id === null || bad) return
    const n = tr.nodes[id]
    stack.push(id)
    for (const [side, line] of [['l', 6], ['r', 8]]) {
      const c = n[side]
      if (c !== null && tr.nodes[c].v !== n.v) {
        bad = true
        S(id, { [c]: 'drop' }, { line: [line, line + 1], speaker: 'K', mood: 'surprised', say: `来到 ${n.v}：${side === 'l' ? '左' : '右'}孩子是 ${tr.nodes[c].v}，和 ${n.v} 不一样！直接返回 false，一路往上传，不用再看了。答案 = false。` })
        return
      }
    }
    const kids = [n.l, n.r].filter((c) => c !== null)
    S(id, {}, { line: [6, 8, 10], speaker: 'K', say: kids.length ? `来到 ${n.v}：${kids.map((c) => tr.nodes[c].v).join('、')} 都和它一样。继续检查孩子们。` : `来到 ${n.v}：没有孩子，不用比较，是单值的。` })
    ok[id] = true
    dfs(n.l)
    dfs(n.r)
    stack.pop()
  }
  S(null, {}, { line: [3], speaker: 'K', say: '单值树：所有节点的值都一样。做法：每个节点只和自己的左右孩子比，一旦发现不一样，整棵树就不是。' })
  dfs(tr.root)
  if (!bad) {
    stack.length = 0
    S(null, {}, { line: [11], speaker: 'K', mood: 'happy', say: '所有节点都检查过了，值全都一样。答案 = true。' })
  }
  return steps
}
