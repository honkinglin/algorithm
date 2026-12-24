// Leetcode 701 · 二叉搜索树中的插入操作
// 故事：新人报到：比当前的人小就往左走，大就往右走，走到空位就坐下。
import { makeRecorder, only } from './_kit.js'
import { parse, view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def insertIntoBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        if not root:
            return TreeNode(val)
        node = root
        while True:
            side = 'left' if val < node.val else 'right'
            if not getattr(node, side):
                setattr(node, side, TreeNode(val))
                return root
            node = getattr(node, side)
`

export function trace({ root = [], val = 0 } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  const sorted = []
  const walk = (i) => { if (i === null) return; walk(t.nodes[i].l); sorted.push(t.nodes[i].v); walk(t.nodes[i].r) }
  walk(t.root)
  if (t.nodes.length > 12 || sorted.some((x, i) => i && x <= sorted[i - 1]) || sorted.includes(val)) return only([], T('root 要是最多 12 个节点的二叉搜索树，val 不能和树里的值重复。', 'root must be a binary search tree of at most 12 nodes and val must not already be in it.'))
  const { steps, snap } = makeRecorder([])
  const marks = {}
  const S = (o) => snap({ cells: [], ...(t.root === null ? {} : view(t, { marks: { ...marks } })), vars: [{ name: 'val', value: val }], ...o })
  const done = (line) => S({ line, speaker: 'K', mood: 'happy', say: T(`插好了。答案 = ${fmtLevel(t)}。`, `Inserted. Answer = ${fmtLevel(t)}.`) })
  if (t.root === null) {
    S({ line: [3], speaker: 'K', say: T('树是空的，新节点直接当根。', 'The tree is empty, so the new node becomes the root.') })
    t.root = t.nodes.push({ v: val, l: null, r: null }) - 1
    marks[0] = 'add'
    done(4)
    return steps
  }
  S({ line: [5], speaker: 'K', say: T(`要插入 ${val}，从根出发。`, `Insert ${val}, starting at the root.`) })
  let i = t.root
  while (true) {
    const n = t.nodes[i]
    const side = val < n.v ? 'l' : 'r'
    marks[i] = 'probe'
    if (n[side] === null) {
      const id = t.nodes.push({ v: val, l: null, r: null }) - 1
      n[side] = id
      marks[id] = 'add'
      S({ line: [7, 8, 9, 10], speaker: 'K', say: T(`${val} ${side === 'l' ? '<' : '>'} ${n.v}，而${side === 'l' ? '左' : '右'}边是空的，就坐这里。`, `${val} ${side === 'l' ? '<' : '>'} ${n.v} and the ${side === 'l' ? 'left' : 'right'} side is empty, so sit there.`) })
      break
    }
    S({ line: [7, 11], speaker: 'K', say: T(`${val} ${side === 'l' ? '<' : '>'} ${n.v}，往${side === 'l' ? '左' : '右'}走。`, `${val} ${side === 'l' ? '<' : '>'} ${n.v}, go ${side === 'l' ? 'left' : 'right'}.`) })
    marks[i] = 'warn'
    i = n[side]
  }
  done(10)
  return steps
}
