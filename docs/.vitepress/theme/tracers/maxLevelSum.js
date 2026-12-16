// Leetcode 1161 · 最大层内元素和
// 故事：一层一层数，每层把数加起来，记住和最大的那一层（并列时留最先见到的）。
import { makeRecorder, only } from './_kit.js'
import { parse, view, queueView } from './_tree.js'

export const code = `class Solution:
    def maxLevelSum(self, root: Optional[TreeNode]) -> int:
        queue = [root]
        max_level = 1
        max_sum = float('-inf')
        level = 1
        while queue:
            level_sum = 0
            next_level = []
            for node in queue:
                level_sum += node.val
                if node.left:
                    next_level.append(node.left)
                if node.right:
                    next_level.append(node.right)
            if level_sum > max_sum:
                max_sum = level_sum
                max_level = level
            queue = next_level
            level += 1
        return max_level
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.root === null) return only([], '至少需要一个节点。')
  const { steps, snap } = makeRecorder([])
  const done = {}
  let maxSum = -Infinity
  let maxLevel = 1
  const S = (queue, o) => {
    const marks = {}
    Object.keys(done).forEach((id) => { marks[id] = 'drop' })
    queue.forEach((id) => { marks[id] = 'probe' })
    return snap({ cells: [], ...view(tr, { marks }), stack: queueView(queue.map((id) => tr.nodes[id].v), '当前这一层'), ...o })
  }
  S([tr.root], { vars: [{ name: 'max_sum', value: '-inf' }, { name: 'max_level', value: 1 }], line: [3, 4, 5, 6], speaker: 'K', say: '一层一层地数：把这一层所有节点的值加起来，和之前最大的比一比，更大就记下层号。用一个列表装着「当前这一层」的所有节点。' })
  let queue = [tr.root]
  let level = 1
  while (queue.length) {
    const sum = queue.reduce((s, id) => s + tr.nodes[id].v, 0)
    const next = []
    queue.forEach((id) => { if (tr.nodes[id].l !== null) next.push(tr.nodes[id].l); if (tr.nodes[id].r !== null) next.push(tr.nodes[id].r) })
    const better = sum > maxSum
    const old = maxSum
    if (better) { maxSum = sum; maxLevel = level }
    S(queue, { vars: [{ name: 'level', value: level }, { name: 'level_sum', value: sum }, { name: 'max_sum', value: maxSum }, { name: 'max_level', value: maxLevel }], line: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], speaker: 'K', mood: better ? 'happy' : 'calm', say: `第 ${level} 层：${queue.map((id) => tr.nodes[id].v).join(' + ')} = ${sum}。${better ? (old === -Infinity ? '这是第一层，先当作最大。' : `比之前最大的 ${old} 更大，记下：max_level = ${level}。`) : `没有超过最大的 ${old}${sum === old ? '（并列的话留先出现的层）' : ''}。`}` })
    queue.forEach((id) => { done[id] = true })
    queue = next
    level++
  }
  S([], { vars: [{ name: 'max_sum', value: maxSum }, { name: 'max_level', value: maxLevel }], line: [21], speaker: 'K', mood: 'happy', say: `所有层都数完了，和最大的是第 ${maxLevel} 层（和为 ${maxSum}）。答案 = ${maxLevel}。` })
  return steps
}
