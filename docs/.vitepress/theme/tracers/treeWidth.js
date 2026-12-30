// Leetcode 662 · 二叉树最大宽度
// 故事：给每个座位编号，左孩子 2i，右孩子 2i+1，一排的宽度是首尾号码之差加 1。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, queueView } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def widthOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        best = 0
        level = [(root, 0)]
        while level:
            best = max(best, level[-1][1] - level[0][1] + 1)
            nxt = []
            for node, i in level:
                if node.left:
                    nxt.append((node.left, 2 * i))
                if node.right:
                    nxt.append((node.right, 2 * i + 1))
            level = nxt
        return best
`

export function trace({ root = '' } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.root === null) return only([], T('树至少要有一个节点。', 'The tree needs at least one node.'))
  const { steps, snap } = makeRecorder([])
  let level = [[t.root, 0]]
  let best = 0
  const num = {}
  const S = (o) => {
    const ids = level.map(([id]) => id)
    const marks = Object.fromEntries(ids.map((id, k) => [id, k === 0 || k === ids.length - 1 ? 'add' : 'probe']))
    snap({ cells: [], trees: [tree(t, { marks, notes: Object.fromEntries(Object.entries(num).map(([id, v]) => [id, `#${v}`])) })], stack: queueView(level.map(([id, i]) => `${t.nodes[id].v}#${i}`), T('当前层', 'current level')), vars: [{ name: 'best', value: best }], ...o })
  }
  num[t.root] = 0
  S({ line: [3, 4], speaker: 'K', say: T('根的编号是 0。空位也占号，所以编号差能反映中间的空缺。', 'The root is numbered 0. Empty seats still use numbers, so differences include the gaps.') })
  while (level.length) {
    const w = level[level.length - 1][1] - level[0][1] + 1
    const rec = w > best
    best = Math.max(best, w)
    S({ line: 6, speaker: 'K', mood: rec ? 'happy' : 'calm', say: T(`这一层编号 ${level[0][1]} 到 ${level[level.length - 1][1]}，宽度 ${w}${rec ? '，刷新纪录' : ''}。`, `This row spans numbers ${level[0][1]} to ${level[level.length - 1][1]}: width ${w}${rec ? ', a new record' : ''}.`) })
    const nxt = []
    for (const [id, i] of level) {
      const n = t.nodes[id]
      if (n.l !== null) { nxt.push([n.l, 2 * i]); num[n.l] = 2 * i }
      if (n.r !== null) { nxt.push([n.r, 2 * i + 1]); num[n.r] = 2 * i + 1 }
    }
    level = nxt
    if (level.length) S({ line: [8, 9, 10, 11, 12, 13], speaker: 'K', say: T('给下一层编号：左孩子 2i，右孩子 2i+1。', 'Number the next row: left child 2i, right child 2i+1.') })
  }
  S({ line: 14, speaker: 'K', mood: 'happy', say: T(`最宽的一层。答案 = ${best}。`, `The widest row. Answer = ${best}.`) })
  return steps
}
