// Leetcode 700 · 二叉搜索树中的搜索
// 故事：像猜数字，每到一个节点就能扔掉一半的树：小了去左边，大了去右边。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack, toLevel } from './_tree.js'

export const code = `class Solution:
    def searchBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        def dfs(node, val):
            if not node:
                return None
            if val < node.val:
                return dfs(node.left, val)
            elif val > node.val:
                return dfs(node.right, val)
            else:
                return node
        return dfs(root, val)
`

const sub = (tr, id) => '[' + toLevel({ nodes: tr.nodes, root: id }).map((v) => (v === null ? 'null' : v)).join(',') + ']'

export function trace({ root = '', val = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const vars = [{ name: 'val', value: String(val) }]
  const stack = []
  const gone = {}
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(gone).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, ...(o.extra || {}) }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars, ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars, line: [4, 5], speaker: 'K', say: `空树，找不到 ${val}。答案 = []。` })
    return steps
  }
  const all = (id) => (id === null ? [] : [id, ...all(tr.nodes[id].l), ...all(tr.nodes[id].r)])
  let id = tr.root
  S(null, { line: [3, 12], speaker: 'K', say: `要在二叉搜索树里找 ${val}。每到一个节点，和它比一比：比它小就去左边，比它大就去右边，一次扔掉半棵树。` })
  while (id !== null) {
    const n = tr.nodes[id]
    stack.push(id)
    if (val === n.v) {
      const marks = {}
      all(id).forEach((x) => { marks[x] = 'add' })
      stack.pop()
      snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((x) => `dfs(${tr.nodes[x].v})`)), vars, line: [9, 10, 11], speaker: 'K', mood: 'happy', say: `${val} == ${n.v}，找到了！返回这个节点，连同它下面的整棵子树（绿色）。答案 = ${sub(tr, id)}。` })
      return steps
    }
    const next = val < n.v ? n.l : n.r
    const dir = val < n.v ? '左' : '右'
    S(id, { line: val < n.v ? [6, 7] : [8, 9], speaker: 'K', say: `来到 ${n.v}。${val} ${val < n.v ? '<' : '>'} ${n.v}，要找的比它${val < n.v ? '小' : '大'}，应该在${dir}边。${val < n.v ? '右' : '左'}边整棵子树直接扔掉。${next === null ? `可是${dir}边是空的。` : ''}` })
    all(val < n.v ? n.r : n.l).forEach((x) => { gone[x] = true })
    id = next
  }
  S(null, { line: [4, 5], speaker: 'K', mood: 'surprised', say: `走到了空位，还是没遇到 ${val}：树里没有它，返回 None。答案 = []。` })
  return steps
}
