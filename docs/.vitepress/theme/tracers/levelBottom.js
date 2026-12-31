// Leetcode 107 · 二叉树的层序遍历 II
// 故事：照常一层层点名，每层的名单放到队伍最前面。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, queueView, fmt2 } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def levelOrderBottom(self, root: Optional[TreeNode]) -> List[List[int]]:
        res = []
        level = [root] if root else []
        while level:
            res.append([node.val for node in level])
            level = [c for node in level for c in (node.left, node.right) if c]
        return res[::-1]
`

export function trace({ root = '' } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  const { steps, snap } = makeRecorder([])
  let level = t.root === null ? [] : [t.root]
  const res = []
  const done = {}
  const vals = () => level.map((id) => t.nodes[id].v)
  const S = (o) => snap({ cells: [], trees: [tree(t, { marks: { ...done, ...Object.fromEntries(level.map((id) => [id, 'probe'])) } })], stack: queueView(vals(), T('当前层', 'current level')), vars: [{ name: 'res', value: fmt2(res) }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('照常从上往下点名，最后把名单倒过来。', 'Take the roll top down as usual, then flip the list.') })
  while (level.length) {
    res.push(vals())
    S({ line: 6, speaker: 'K', say: T(`记下这一层：[${vals().join(',')}]。`, `Record this level: [${vals().join(',')}].`) })
    level.forEach((id) => { done[id] = 'add' })
    level = level.flatMap((id) => [t.nodes[id].l, t.nodes[id].r].filter((x) => x !== null))
    if (level.length) S({ line: 7, speaker: 'K', say: T('换成下一层。', 'Move on to the next level.') })
  }
  res.reverse()
  S({ line: 8, speaker: 'K', mood: 'happy', say: T(`倒过来，最底层排最前。答案 = ${fmt2(res)}。`, `Reverse it so the bottom level comes first. Answer = ${fmt2(res)}.`) })
  return steps
}
