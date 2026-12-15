// Leetcode 112 · 路径总和
// 故事：带着「还差多少」往下走。每经过一个节点，就把它的值从目标里扣掉；走到叶子时，刚好扣完就找到了。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        if not root:
            return False
        if not root.left and not root.right:
            return root.val == targetSum
        new_target = targetSum - root.val
        return self.hasPathSum(root.left, new_target) or self.hasPathSum(root.right, new_target)
`

export function trace({ root = '', targetSum = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [{ name: 'targetSum', value: targetSum }], line: [3, 4], speaker: 'K', say: '空树没有任何根到叶子的路径。答案 = false。' })
    return steps
  }
  const stack = []
  const dead = {}
  const notes = {}
  let found = false
  const S = (cur, o, pathOk = false) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = pathOk ? 'add' : 'warn' })
    Object.keys(dead).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = pathOk ? 'add' : 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, t }) => `has(${tr.nodes[id].v}, 剩${t})`)), vars: [], ...o })
  }
  const rec = (id, t) => {
    const n = tr.nodes[id]
    stack.push({ id, t })
    notes[id] = '剩' + t
    let res
    if (n.l === null && n.r === null) {
      res = n.v === t
      if (res) found = true
      S(id, { line: [5, 6], speaker: 'K', mood: res ? 'happy' : 'surprised', say: `叶子 ${n.v}：还差 ${t}，${n.v} ${res ? '=' : '≠'} ${t}，${res ? '刚好！这条路径的和就是目标，返回 True。' : '对不上，这条路走不通，返回 False。'}` }, res)
      if (!res) dead[id] = true
    } else {
      const nt = t - n.v
      S(id, { line: [3, 7, 8], speaker: 'K', say: `来到 ${n.v}，还差 ${t}。扣掉自己，往下还差 ${t} − ${n.v} = ${nt}。${n.l === null ? '左边是空，空树不算路径，返回 False；去右边。' : n.r === null ? '右边是空，只能走左边。' : '先走左边，左边不行再走右边。'}` })
      res = n.l !== null && rec(n.l, nt)
      if (!res && n.r !== null && !found) res = rec(n.r, nt)
    }
    stack.pop()
    if (!res) dead[id] = true
    return res
  }
  const ans = rec(tr.root, targetSum)
  stack.length = 0
  S(null, { line: 8, speaker: 'K', mood: ans ? 'happy' : 'calm', say: ans ? `左边找到了，or 的右边不用再找。存在这样的路径。答案 = true。` : `根到叶子的路径都试过了，没有一条的和等于 ${targetSum}。答案 = false。` })
  return steps
}
