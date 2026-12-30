// Leetcode 637 · 二叉树的层平均值
// 故事：一层一层收作业，每层算一次平均分。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, queueView } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def averageOfLevels(self, root: Optional[TreeNode]) -> List[float]:
        res = []
        level = [root]
        while level:
            res.append(sum(node.val for node in level) / len(level))
            level = [c for node in level for c in (node.left, node.right) if c]
        return res
`

export function trace({ root = '' } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.root === null) return only([], T('树至少要有一个节点。', 'The tree needs at least one node.'))
  const { steps, snap } = makeRecorder([])
  let level = [t.root]
  const res = []
  const past = []
  const short = (v) => Math.round(v * 100) / 100
  const S = (o) => {
    const marks = Object.fromEntries(past.map((i) => [i, 'ext']))
    level.forEach((i) => { marks[i] = 'probe' })
    snap({ cells: [], trees: [tree(t, { marks })], stack: queueView(level.map((i) => t.nodes[i].v), T('当前层', 'current level')), vars: [{ name: 'res', value: `[${res.map(short).join(', ')}]` }], ...o })
  }
  S({ line: [3, 4], speaker: 'K', say: T('level 里放同一层的全部节点。', 'level holds all nodes of one row.') })
  while (level.length) {
    const vals = level.map((i) => t.nodes[i].v)
    const sum = vals.reduce((x, y) => x + y, 0)
    res.push(sum / vals.length)
    S({ line: 6, speaker: 'K', say: T(`这一层总和 ${sum}，共 ${vals.length} 个，平均 ${short(sum / vals.length)}。`, `This row sums to ${sum} over ${vals.length} node(s), average ${short(sum / vals.length)}.`) })
    past.push(...level)
    level = level.flatMap((i) => [t.nodes[i].l, t.nodes[i].r].filter((c) => c !== null))
    if (level.length) S({ line: 7, speaker: 'K', say: T('收集孩子，进入下一层。', 'Gather the children and go one row down.') })
  }
  S({ line: 8, speaker: 'K', mood: 'happy', say: T(`所有层都算完了。答案 = ${JSON.stringify(res)}。`, `Every row is done. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
