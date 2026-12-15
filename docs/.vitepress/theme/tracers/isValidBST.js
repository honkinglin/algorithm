// Leetcode 98 · 验证二叉搜索树
// 故事：每个节点都有一个「合法区间」，往左走上界收紧，往右走下界收紧；值不在区间里就是违规。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def dfs(node, left, right):
            if not node:
                return True
            if not (left < node.val < right):
                return False
            isLeftValid = dfs(node.left, left, node.val)
            if not isLeftValid:
                return False
            isRightValid = dfs(node.right, node.val, right)
            if not isRightValid:
                return False
            return True
        return dfs(root, float('-inf'), float('inf'))
`

const f = (x) => (x === -Infinity ? '-∞' : x === Infinity ? '∞' : String(x))

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树，没有违规的节点，算有效。答案 = true。' })
    return steps
  }
  const stack = []
  const ok = {}
  const notes = {}
  let broken = null
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(ok).forEach((id) => { marks[id] = 'add' })
    if (broken !== null) marks[broken] = 'drop'
    if (cur !== null && broken === null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, lo, hi }) => `dfs(${tr.nodes[id].v}, ${f(lo)}, ${f(hi)})`)), vars: [], ...o })
  }
  const rec = (id, lo, hi) => {
    const n = tr.nodes[id]
    stack.push({ id, lo, hi })
    notes[id] = `(${f(lo)},${f(hi)})`
    if (!(lo < n.v && n.v < hi)) {
      broken = id
      S(id, { line: [6, 7], speaker: 'K', mood: 'surprised', say: `来到 ${n.v}，它必须在 (${f(lo)}, ${f(hi)}) 之间，可是 ${n.v} ${n.v <= lo ? `<= ${f(lo)}` : `>= ${f(hi)}`}，违规！直接返回 False。` })
      stack.pop()
      return false
    }
    ok[id] = true
    S(id, { line: [3, 6], speaker: 'K', say: `来到 ${n.v}，合法区间 (${f(lo)}, ${f(hi)})，${n.v} 在区间里，合格。往左走：上界收紧成 ${n.v}；往右走：下界收紧成 ${n.v}。` })
    if (n.l !== null && !rec(n.l, lo, n.v)) { stack.pop(); return false }
    if (n.r !== null && !rec(n.r, n.v, hi)) { stack.pop(); return false }
    stack.pop()
    return true
  }
  const res = rec(tr.root, -Infinity, Infinity)
  stack.length = 0
  S(null, { line: res ? 14 : [9, 10, 12, 13], speaker: 'K', mood: res ? 'happy' : 'surprised', say: res ? `所有节点都在自己的合法区间里。答案 = true。` : `有节点违规，False 一路传回根，后面的节点不用再看。答案 = false。` })
  return steps
}
