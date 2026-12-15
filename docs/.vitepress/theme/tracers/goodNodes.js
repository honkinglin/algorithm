// Leetcode 1448 · 统计二叉树中好节点的数目
// 故事：往下走的时候带着「路上见过的最大值」。自己不比它小，就是好节点。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def goodNodes(self, root: TreeNode) -> int:
        def dfs(node, max_val):
            if not node:
                return 0
            good = 1 if node.val >= max_val else 0
            max_val = max(max_val, node.val)
            left_good = dfs(node.left, max_val)
            right_good = dfs(node.right, max_val)
            return good + left_good + right_good
        return dfs(root, root.val)
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树，没有节点。答案 = 0。' })
    return steps
  }
  const stack = []
  const kind = {}
  const notes = {}
  let count = 0
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(kind).forEach((id) => { marks[id] = kind[id] })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, mx }) => `dfs(${tr.nodes[id].v}, ${mx})`)), vars: [{ name: '好节点数', value: String(count) }], ...o })
  }
  const rec = (id, mx) => {
    const n = tr.nodes[id]
    stack.push({ id, mx })
    const ok = n.v >= mx
    notes[id] = '≥' + mx
    if (ok) {
      count += 1
      kind[id] = 'add'
      S(id, { line: [3, 6], speaker: 'K', mood: 'happy', say: `来到 ${n.v}，路上见过的最大值是 ${mx}。${n.v} >= ${mx}，没有人比它大：好节点！好节点数 = ${count}。` })
    } else {
      kind[id] = 'drop'
      S(id, { line: [3, 6], speaker: 'K', mood: 'surprised', say: `来到 ${n.v}，路上见过的最大值是 ${mx}。${n.v} < ${mx}，路上有人比它大：不是好节点。` })
    }
    const nm = Math.max(mx, n.v)
    if (n.l !== null || n.r !== null) S(id, { line: [7, 8, 9], speaker: 'K', say: `把最大值更新成 max(${mx}, ${n.v}) = ${nm}，传给孩子们。` })
    if (n.l !== null) rec(n.l, nm)
    if (n.r !== null) rec(n.r, nm)
    stack.pop()
    return null
  }
  rec(tr.root, tr.nodes[tr.root].v)
  stack.length = 0
  S(null, { line: 10, speaker: 'K', mood: 'happy', say: `全部走完，好节点一共 ${count} 个。答案 = ${count}。` })
  return steps
}
