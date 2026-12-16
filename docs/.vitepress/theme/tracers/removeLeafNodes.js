// Leetcode 1325 · 删除给定值的叶子节点
// 故事：从下往上看，叶子是 target 就删；删完父亲可能变成新的叶子，回到它时自然也会再检查一次。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack, clone, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def removeLeafNodes(self, root: Optional[TreeNode], target: int) -> Optional[TreeNode]:
        def dfs(node):
            if not node:
                return None
            node.left = dfs(node.left)
            node.right = dfs(node.right)
            if not node.left and not node.right and node.val == target:
                return None
            return node
        return dfs(root)
`

export function trace({ root = '', target = 0 } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const { steps, snap } = makeRecorder([])
  const vars = [{ name: 'target', value: target }]
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars, line: [4, 5], speaker: 'K', say: '空树。答案 = []。' })
    return steps
  }
  const tr = clone(t0)
  const stack = []
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars, ...o })
  }
  S(null, {}, { line: [3], speaker: 'K', say: `要删掉所有值为 ${target} 的叶子，而且删完之后父亲变成新叶子、值又是 ${target} 的话，也要接着删。从下往上处理，这个「接着删」就自然发生了：先处理孩子，再看自己是不是叶子。` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, {}, { line: [6, 7], speaker: 'K', say: `来到 ${n.v}：先把左右两边处理好。` })
    if (n.l !== null) n.l = dfs(n.l)
    if (n.r !== null) n.r = dfs(n.r)
    const leaf = n.l === null && n.r === null
    if (leaf && n.v === target) {
      S(id, { [id]: 'drop' }, { line: [8, 9], speaker: 'K', mood: 'surprised', say: `回到 ${n.v}：现在它是叶子（没有孩子了），值又等于 ${target}，删掉！返回 None。` })
      stack.pop()
      return null
    }
    S(id, { [id]: 'add' }, { line: [8, 10], speaker: 'K', mood: 'happy', say: leaf ? `回到 ${n.v}：它是叶子，但值不是 ${target}，保留。` : `回到 ${n.v}：它还有孩子，不是叶子，保留。` })
    stack.pop()
    return id
  }
  tr.root = dfs(tr.root)
  stack.length = 0
  S(null, {}, { line: [11], speaker: 'K', mood: 'happy', say: `处理完了。答案 = ${fmtLevel(tr)}。` })
  return steps
}
