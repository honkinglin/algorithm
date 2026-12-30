// Leetcode 515 · 在每个树行中找最大值
// 故事：一层一层开擂台，每层只记下最大的那个。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, queueView } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def largestValues(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        level = [root] if root else []
        while level:
            res.append(max(node.val for node in level))
            level = [c for node in level for c in (node.left, node.right) if c]
        return res
`

export function trace({ root = '' } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  const { steps, snap } = makeRecorder([])
  let level = t.root === null ? [] : [t.root]
  const res = []
  const past = []
  const S = (best, o) => {
    const marks = Object.fromEntries(past.map((i) => [i, 'ext']))
    level.forEach((i) => { marks[i] = i === best ? 'add' : 'probe' })
    snap({ cells: [], trees: [tree(t, { marks })], stack: queueView(level.map((i) => t.nodes[i].v), T('当前层', 'current level')), vars: [{ name: 'res', value: `[${res.join(',')}]` }], ...o })
  }
  S(null, { line: [3, 4], speaker: 'K', say: T('按层处理，level 里是同一层的全部节点。', 'Work level by level; level holds all nodes of one row.') })
  while (level.length) {
    let best = level[0]
    for (const i of level) if (t.nodes[i].v > t.nodes[best].v) best = i
    res.push(t.nodes[best].v)
    S(best, { line: 6, speaker: 'K', mood: 'happy', say: T(`这一层是 ${level.map((i) => t.nodes[i].v).join('、')}，最大值 ${t.nodes[best].v}。`, `This row is ${level.map((i) => t.nodes[i].v).join(', ')}; the maximum is ${t.nodes[best].v}.`) })
    past.push(...level)
    level = level.flatMap((i) => [t.nodes[i].l, t.nodes[i].r].filter((c) => c !== null))
    if (level.length) S(null, { line: 7, speaker: 'K', say: T('换成下一层：收集所有孩子。', 'Move down: gather all the children.') })
  }
  S(null, { line: 8, speaker: 'K', mood: 'happy', say: T(`每层的最大值依次排好。答案 = [${res.join(',')}]。`, `The row maxima in order. Answer = [${res.join(',')}].`) })
  return steps
}
