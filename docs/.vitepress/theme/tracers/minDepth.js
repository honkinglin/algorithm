// Leetcode 111 · 二叉树的最小深度
// 故事：一层层往下找，第一个遇到的叶子就是最近的，立刻收工。
import { makeRecorder, only } from './_kit.js'
import { parse, view, queueView } from './_tree.js'

export const code = `class Solution:
    def minDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        queue = [(root, 1)]
        while queue:
            node, depth = queue.pop(0)
            if not node.left and not node.right:
                return depth
            if node.left:
                queue.append((node.left, depth + 1))
            if node.right:
                queue.append((node.right, depth + 1))
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: '空树，最小深度是 0。答案 = 0。' })
    return steps
  }
  const val = (id) => tr.nodes[id].v
  const notes = { [tr.root]: '1' }
  const seen = {}
  let queue = [{ id: tr.root, d: 1 }]
  const S = (cur, o) => {
    const marks = {}
    queue.forEach((q) => { marks[q.id] = 'warn' })
    Object.keys(seen).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: queueView(queue.map((q) => val(q.id))), vars: [], ...o })
  }
  S(null, { line: [3, 5], speaker: 'K', say: '队列里放（节点，所在深度）。树上节点右下角的数字就是它的深度。先放进根节点，深度 1。' })
  while (queue.length) {
    const { id, d } = queue.shift()
    const n = tr.nodes[id]
    seen[id] = true
    if (n.l === null && n.r === null) {
      queue.unshift({ id, d })
      S(id, { line: [6, 7, 8, 9], speaker: 'K', mood: 'happy', vars: [{ name: 'node', value: val(id) }, { name: 'depth', value: d }], say: `队头是 ${val(id)}，深度 ${d}。它没有左右孩子，是叶子！按层往下找，这是最先遇到的叶子，一定最近。答案 = ${d}。` })
      return steps
    }
    const kids = [n.l, n.r].filter((c) => c !== null)
    for (const c of kids) { queue.push({ id: c, d: d + 1 }); notes[c] = String(d + 1) }
    S(id, { line: [6, 7, 8, 10, 11, 12, 13], speaker: 'K', vars: [{ name: 'node', value: val(id) }, { name: 'depth', value: d }], say: `队头是 ${val(id)}，深度 ${d}，不是叶子（还有孩子）。它的孩子 ${kids.map(val).join('、')} 排到队尾，深度 ${d + 1}。` })
  }
  return steps
}
