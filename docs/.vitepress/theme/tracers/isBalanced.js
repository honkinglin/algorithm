// Leetcode 110 · 平衡二叉树（自底向上）
// 故事：每个节点问孩子「你们多高、平不平衡」。发现不平衡就返回 -1，一路传到根，后面的不用看了。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        def get_height(node):
            if node is None:
                return 0
            left_height = get_height(node.left)
            if left_height == -1:
                return -1
            right_height = get_height(node.right)
            if right_height == -1 or abs(left_height - right_height) > 1:
                return -1
            return max(left_height, right_height) + 1
        return get_height(root) != -1
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树，高度 0，没有任何节点失衡。答案 = true。' })
    return steps
  }
  const stack = []
  const good = {}
  const bad = {}
  const notes = {}
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    Object.keys(bad).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map((id) => `get_height(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, { line: [3, 4, 6], speaker: 'K', say: `来到 ${n.v}。先问左边：你们有多高，平衡吗？${n.l === null ? '（左边是空树，高度 0）' : ''}` })
    const lh = n.l === null ? 0 : rec(n.l)
    if (lh === -1) {
      stack.pop()
      bad[id] = true
      notes[id] = '-1'
      S(null, { line: [7, 8], speaker: 'K', mood: 'surprised', say: `左边已经报告「不平衡」(-1)，${n.v} 不用再看右边了，直接把 -1 往上传。` })
      return -1
    }
    S(id, { line: 9, speaker: 'K', say: `左边高度是 ${lh}。再问右边。${n.r === null ? '（右边是空树，高度 0）' : ''}` })
    const rh = n.r === null ? 0 : rec(n.r)
    stack.pop()
    if (rh === -1) {
      bad[id] = true
      notes[id] = '-1'
      S(null, { line: [10, 11], speaker: 'K', mood: 'surprised', say: `右边已经报告「不平衡」(-1)，${n.v} 也把 -1 往上传。` })
      return -1
    }
    if (Math.abs(lh - rh) > 1) {
      bad[id] = true
      notes[id] = '-1'
      S(null, { line: [10, 11], speaker: 'K', mood: 'surprised', say: `${n.v}：左边高 ${lh}，右边高 ${rh}，相差 ${Math.abs(lh - rh)}，超过 1，失衡！返回 -1。` })
      return -1
    }
    const h = Math.max(lh, rh) + 1
    good[id] = true
    notes[id] = String(h)
    S(null, { line: 12, speaker: 'K', mood: 'happy', say: `${n.v}：左 ${lh}，右 ${rh}，相差 ${Math.abs(lh - rh)}，没超过 1，平衡。高度 = max(${lh}, ${rh}) + 1 = ${h}。` })
    return h
  }
  const h = rec(tr.root)
  S(null, { line: 13, speaker: 'K', mood: h === -1 ? 'surprised' : 'happy', say: `根节点返回 ${h}，${h === -1 ? '是 -1，说明树里有节点失衡' : '不是 -1，整棵树都平衡'}。答案 = ${h !== -1}。` })
  return steps
}
