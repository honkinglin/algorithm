// Leetcode 513 · 找树左下角的值
// 故事：点名时每层从右往左点，最后一个被点到的就是左下角。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, queueView } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findBottomLeftValue(self, root: Optional[TreeNode]) -> int:
        q = deque([root])
        while q:
            node = q.popleft()
            if node.right:
                q.append(node.right)
            if node.left:
                q.append(node.left)
        return node.val
`

export function trace({ root = '' } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.root === null) return only([], T('树至少要有一个节点。', 'The tree needs at least one node.'))
  const { steps, snap } = makeRecorder([])
  const q = [t.root]
  const seen = []
  let cur = null
  const S = (o) => {
    const marks = Object.fromEntries(seen.map((i) => [i, 'ext']))
    q.forEach((i) => { marks[i] = 'warn' })
    if (cur !== null) marks[cur] = 'probe'
    snap({ cells: [], trees: [tree(t, { marks })], stack: queueView(q.map((i) => t.nodes[i].v)), ...o })
  }
  S({ line: 3, speaker: 'K', say: T('层序遍历，但每个节点先放右孩子、再放左孩子。', 'Level order traversal, but enqueue the right child before the left.') })
  while (q.length) {
    cur = q.shift()
    const n = t.nodes[cur]
    const added = []
    for (const k of [n.r, n.l]) if (k !== null) { q.push(k); added.push(t.nodes[k].v) }
    S({ line: [5, 6, 7, 8, 9], speaker: 'K', say: T(`点到 ${n.v}${added.length ? `，孩子 ${added.join('、')} 入队（先右后左）` : '，它没有孩子'}。`, `Visit ${n.v}${added.length ? `, enqueue ${added.join(', ')} (right first)` : ', it has no children'}.`) })
    seen.push(cur)
  }
  const last = t.nodes[cur].v
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`最后点到的节点在最下层最左边。答案 = ${last}。`, `The last node visited is the leftmost on the bottom level. Answer = ${last}.`) })
  return steps
}
