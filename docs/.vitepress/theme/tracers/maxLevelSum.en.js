// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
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

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.root === null) return only([], 'At least one node is needed.')
  const { steps, snap } = makeRecorder([])
  const done = {}
  let maxSum = -Infinity
  let maxLevel = 1
  const S = (queue, o) => {
    const marks = {}
    Object.keys(done).forEach((id) => { marks[id] = 'drop' })
    queue.forEach((id) => { marks[id] = 'probe' })
    return snap({ cells: [], ...view(tr, { marks }), stack: queueView(queue.map((id) => tr.nodes[id].v), 'current level'), ...o })
  }
  S([tr.root], { vars: [{ name: 'max_sum', value: '-inf' }, { name: 'max_level', value: 1 }], line: [3, 4, 5, 6], speaker: 'K', say: 'Count level by level: add up the values of all nodes on a level, compare with the best so far, and note the level if bigger. A list holds all nodes of the current level.' })
  let queue = [tr.root]
  let level = 1
  while (queue.length) {
    const sum = queue.reduce((s, id) => s + tr.nodes[id].v, 0)
    const next = []
    queue.forEach((id) => { if (tr.nodes[id].l !== null) next.push(tr.nodes[id].l); if (tr.nodes[id].r !== null) next.push(tr.nodes[id].r) })
    const better = sum > maxSum
    const old = maxSum
    if (better) { maxSum = sum; maxLevel = level }
    S(queue, { vars: [{ name: 'level', value: level }, { name: 'level_sum', value: sum }, { name: 'max_sum', value: maxSum }, { name: 'max_level', value: maxLevel }], line: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], speaker: 'K', mood: better ? 'happy' : 'calm', say: `Level ${level}: ${queue.map((id) => tr.nodes[id].v).join(' + ')} = ${sum}. ${better ? (old === -Infinity ? 'This is the first level, take it as the best for now.' : `Bigger than the previous best ${old}, record max_level = ${level}.`) : `Not above the best ${old}${sum === old ? ' (on a tie keep the earlier level)' : ''}.`}` })
    queue.forEach((id) => { done[id] = true })
    queue = next
    level++
  }
  S([], { vars: [{ name: 'max_sum', value: maxSum }, { name: 'max_level', value: maxLevel }], line: [21], speaker: 'K', mood: 'happy', say: `All levels are counted; level ${maxLevel} has the largest sum (${maxSum}). Answer = ${maxLevel}.` })
  return steps
}

export const trace = withLang('en', run)
