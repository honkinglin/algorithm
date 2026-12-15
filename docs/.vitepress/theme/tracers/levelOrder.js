// Leetcode 102 · 二叉树的层序遍历
// 故事：按楼层参观。每到一层，先数清这层有几个节点，把这层的人一个个请出队伍，同时把他们的孩子排到队尾。
import { makeRecorder, only } from './_kit.js'
import { parse, view, queueView, fmt2 } from './_tree.js'

export const code = `class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if not root:
            return []
        res = []
        queue = [root]
        while queue:
            level = []
            level_size = len(queue)
            for _ in range(level_size):
                node = queue.pop(0)
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            res.append(level)
        return res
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
  const res = []
  const S = (cur, o) => {
    const marks = {}
    queue.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: queueView(queue.map(val)), vars: [{ name: 'res', value: fmt2(res) }], ...o })
  }
  S(null, { line: [3, 5, 6], speaker: 'K', say: '队列就是排队：先进先出。把根节点放进队列，黄色是正在排队的节点。' })
  let lv = 0
  while (queue.length) {
    lv++
    const size = queue.length
    const level = []
    S(null, { line: [7, 8, 9], speaker: 'K', say: `第 ${lv} 层开始。先数清这一层有几个节点：level_size = ${size}。这一轮只处理这 ${size} 个，它们的孩子排在后面，留给下一层。` })
    for (let k = 0; k < size; k++) {
      const id = queue.shift()
      level.push(val(id))
      const kids = [tr.nodes[id].l, tr.nodes[id].r].filter((c) => c !== null)
      queue.push(...kids)
      done[id] = true
      notes[id] = String(lv)
      S(id, { line: [10, 11, 12, 13, 14, 15, 16], speaker: 'K', vars: [{ name: 'level', value: '[' + level.join(',') + ']' }, { name: 'res', value: fmt2(res) }], say: `队头 ${val(id)} 出队，记进 level。${kids.length ? `它的孩子 ${kids.map(val).join('、')} 排到队尾。` : '它没有孩子。'}` })
    }
    res.push(level)
    S(null, { line: 17, speaker: 'K', mood: 'happy', say: `这一层处理完了：level = [${level.join(',')}]，放进 res。` })
  }
  S(null, { line: 18, speaker: 'K', mood: 'happy', say: `队列空了，所有层都访问完。答案 = ${fmt2(res)}。` })
  return steps
}
