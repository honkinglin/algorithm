// Leetcode 1457 · 二叉树中的伪回文路径
// 故事：带一个「出现奇数次的数字」集合往下走：见到就加入，再见到就拿出。到叶子时集合里最多剩一个，就能排成回文。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def pseudoPalindromicPaths(self, root: Optional[TreeNode]) -> int:
        def dfs(node, odd_set):
            if not node:
                return 0
            if node.val in odd_set:
                odd_set.remove(node.val)
            else:
                odd_set.add(node.val)
            if not node.left and not node.right:
                return 1 if len(odd_set) <= 1 else 0
            left_count = dfs(node.left, set(odd_set))
            right_count = dfs(node.right, set(odd_set))
            return left_count + right_count
        return dfs(root, set())
`

const fmtSet = (s) => '{' + [...s].sort((a, b) => a - b).join(',') + '}'

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树，没有路径。答案 = 0。' })
    return steps
  }
  const stack = []
  const kind = {}
  const notes = {}
  let count = 0
  const S = (cur, set, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(kind).forEach((id) => { marks[id] = kind[id] })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, s }) => `dfs(${tr.nodes[id].v}, ${s})`)), vars: [{ name: 'odd_set', value: set }, { name: '伪回文路径数', value: String(count) }], ...o })
  }
  const rec = (id, parent) => {
    const n = tr.nodes[id]
    const set = new Set(parent)
    const had = set.has(n.v)
    if (had) set.delete(n.v)
    else set.add(n.v)
    stack.push({ id, s: fmtSet(set) })
    notes[id] = fmtSet(set)
    const act = had ? `${n.v} 已经在集合里（之前出现过奇数次），这次凑成偶数，拿出来` : `${n.v} 不在集合里，出现奇数次，放进去`
    if (n.l === null && n.r === null) {
      const ok = set.size <= 1
      if (ok) { count += 1; kind[id] = 'add' } else kind[id] = 'drop'
      S(id, fmtSet(set), { line: [6, 7, 9, 10, 11], speaker: 'K', mood: ok ? 'happy' : 'surprised', say: `来到叶子 ${n.v}：${act}，集合变成 ${fmtSet(set)}。叶子处集合里有 ${set.size} 个数，${ok ? '不超过 1 个，可以排成回文：这条路径算 1 条' : '超过 1 个，排不成回文：这条路径不算'}。${ok ? `伪回文路径数 = ${count}。` : ''}` })
      stack.pop()
      return
    }
    S(id, fmtSet(set), { line: [3, 6, 7, 8, 9], speaker: 'K', say: `来到 ${n.v}：${act}，集合变成 ${fmtSet(set)}。给每个孩子传一份「副本」，左右互不影响。` })
    if (n.l !== null) rec(n.l, set)
    if (n.r !== null) rec(n.r, set)
    stack.pop()
  }
  rec(tr.root, new Set())
  stack.length = 0
  S(null, '{}', { line: [14, 15], speaker: 'K', mood: 'happy', say: `所有根到叶子的路径都检查过了。答案 = ${count}。` })
  return steps
}
