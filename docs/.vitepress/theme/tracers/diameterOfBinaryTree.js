// Leetcode 543 · 二叉树的直径
// 故事：每个节点问两边有多深，顺手算「经过我的最长路」= 左深 + 右深。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        best = 0
        def depth(node):
            nonlocal best
            if not node:
                return 0
            left = depth(node.left)
            right = depth(node.right)
            best = max(best, left + right)
            return 1 + max(left, right)
        depth(root)
        return best
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const notes = {}
  const done = {}
  const stack = []
  let best = 0
  let bestAt = null
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map((id) => `depth(${tr.nodes[id].v})`)), vars: [{ name: 'best', value: best }], ...o })
  }
  S(null, { line: [3, 12], speaker: 'K', say: T('直径 = 树上最长的一条路有几条边。每条路都有一个最高点，在那个点上，路长 = 左边的深度 + 右边的深度。', 'The diameter is the number of edges on the longest path. Every path has a highest node, and there its length = left depth + right depth.') })
  const rec = (id) => {
    if (id === null) return 0
    const node = tr.nodes[id]
    stack.push(id)
    S(id, { line: [4, 8, 9], speaker: 'K', say: T(`来到 ${node.v}，先问两个孩子各有多深（空的一边是 0）。`, `At ${node.v}, first ask both children how deep they are (an empty side is 0).`) })
    const l = rec(node.l)
    const r = rec(node.r)
    stack.pop()
    const through = l + r
    const rec2 = through > best
    if (rec2) { best = through; bestAt = node.v }
    const d = 1 + Math.max(l, r)
    done[id] = true
    notes[id] = String(d)
    S(id, { line: [10, 11], speaker: 'K', mood: rec2 ? 'happy' : 'calm', say: T(`${node.v}：左深 ${l}，右深 ${r}。经过它的最长路有 ${through} 条边${rec2 ? '，刷新纪录 🎉' : ''}。向上只能报深度 ${d}（一条路不能在这里分叉两次）。`, `${node.v}: left depth ${l}, right depth ${r}. The longest path through it has ${through} edge${through === 1 ? '' : 's'}${rec2 ? ', a new record 🎉' : ''}. Upward it may only report depth ${d} (a path cannot fork twice).`) })
    return d
  }
  rec(tr.root)
  S(null, { line: 13, speaker: 'K', mood: 'happy', say: bestAt === null ? T(`树上没有任何边。答案 = 0。`, `The tree has no edges. Answer = 0.`) : T(`最长的路在节点 ${bestAt} 处拐弯。答案 = ${best}。`, `The longest path turns at node ${bestAt}. Answer = ${best}.`) })
  return steps
}
