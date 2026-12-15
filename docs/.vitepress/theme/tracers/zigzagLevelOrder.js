// Leetcode 103 · 二叉树的锯齿形层序遍历
// 故事：和层序遍历一样一层层逛，只是奇数层从左往右读、偶数层从右往左读，像蛇一样来回。
import { makeRecorder, only } from './_kit.js'
import { parse, view, queueView, fmt2 } from './_tree.js'

export const code = `class Solution:
    def zigzagLevelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if not root:
            return []
        ans = []
        queue = [root]
        even = False
        while queue:
            nxt = []
            vals = []
            for node in queue:
                vals.append(node.val)
                if node.left:
                    nxt.append(node.left)
                if node.right:
                    nxt.append(node.right)
            queue = nxt
            ans.append(vals[::-1] if even else vals)
            even = not even
        return ans
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: '空树，没有任何一层。答案 = []。' })
    return steps
  }
  const val = (id) => tr.nodes[id].v
  const done = {}
  const notes = {}
  let queue = [tr.root]
  const ans = []
  let even = false
  const S = (cur, o) => {
    const marks = {}
    queue.forEach((id) => { marks[id] = 'probe' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: queueView(queue.map(val), '这一层 queue'), vars: [{ name: 'ans', value: fmt2(ans) }, { name: 'even', value: even ? 'True' : 'False' }], ...o })
  }
  let lv = 0
  S(null, { line: [3, 5, 6, 7], speaker: 'K', say: '和 102 一样，每一层作为一个整体处理：queue 里放的就是「这一层所有节点」。even 记录这一层要不要反转，一开始是 False（从左往右读）。' })
  while (queue.length) {
    lv++
    const vals = queue.map(val)
    const nxt = []
    for (const id of queue) {
      const n = tr.nodes[id]
      if (n.l !== null) nxt.push(n.l)
      if (n.r !== null) nxt.push(n.r)
    }
    S(null, { line: [8, 9, 10, 11, 12, 13, 14, 15], speaker: 'K', vars: [{ name: 'vals', value: '[' + vals.join(',') + ']' }, { name: 'nxt', value: '[' + nxt.map(val).join(',') + ']' }, { name: 'even', value: even ? 'True' : 'False' }], say: `第 ${lv} 层：从左到右读出 vals = [${vals.join(',')}]，同时把它们的孩子收进 nxt = [${nxt.map(val).join(',')}]。` })
    const cur = queue
    queue = nxt
    const out = even ? [...vals].reverse() : vals
    cur.forEach((id, i) => { done[id] = true; notes[id] = String((even ? cur.length - i : i + 1)) })
    ans.push(out)
    const wasEven = even
    even = !even
    S(null, { line: [16, 17, 18], speaker: 'K', mood: wasEven ? 'surprised' : 'calm', vars: [{ name: 'ans', value: fmt2(ans) }, { name: 'even', value: even ? 'True' : 'False' }], say: wasEven ? `even 是 True：这一层要反转，写成 [${out.join(',')}]（右下角数字是读取顺序）。even 变回 False。` : `even 是 False：这一层保持原顺序 [${out.join(',')}]。even 变成 True，下一层要反转。` })
  }
  S(null, { line: 19, speaker: 'K', mood: 'happy', say: `队列空了。答案 = ${fmt2(ans)}。` })
  return steps
}
