// Leetcode 1367 · 二叉树中的链表
// 故事：拿着一张接头暗号，从树上每个节点出发，往下一步步对暗号。
import { makeRecorder, only } from './_kit.js'
import { parse, view } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isSubPath(self, head: Optional[ListNode], root: Optional[TreeNode]) -> bool:
        def match(p, node):
            if not p:
                return True
            if not node or node.val != p.val:
                return False
            return match(p.next, node.left) or match(p.next, node.right)
        if not root:
            return False
        return (match(head, root) or self.isSubPath(head, root.left)
                or self.isSubPath(head, root.right))
`

export function trace({ head = [], root = [] } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (!head.length || head.length > 5 || t.nodes.length > 10) return only(head, T('链表 1 到 5 个节点，树最多 10 个节点。', 'The list has 1 to 5 nodes and the tree at most 10.'))
  const { steps, snap } = makeRecorder(head)
  const S = (k, marks, o) => snap({ ...(t.root === null ? {} : view(t, { marks: { ...marks } })), marks: k === null ? {} : Object.fromEntries(Array.from({ length: k + 1 }, (_, j) => [j, j === k ? 'probe' : 'add'])), ...o })
  const put = (...a) => { if (steps.length < 36) S(...a) }
  S(null, {}, { line: [9, 11], speaker: 'K', say: T('上面是链表。在树里找一条向下的路径，值依次和链表一样。', 'The cells are the list. Find a downward path in the tree with exactly these values.') })
  const path = {}
  const match = (k, i) => {
    if (k === head.length) return true
    if (i === null) return false
    const v = t.nodes[i].v
    if (v !== head[k]) {
      if (k) put(k, { ...path, [i]: 'conflict' }, { line: [6, 7], speaker: 'K', say: T(`要找 ${head[k]}，这里是 ${v}，对不上。`, `Looking for ${head[k]} but found ${v}: no match.`) })
      return false
    }
    path[i] = 'add'
    put(k, path, { line: k ? [8] : [3, 6], speaker: 'K', say: T(`节点 ${v} 对上了第 ${k + 1} 个值。`, `Node ${v} matches value ${k + 1}.`) })
    const ok = match(k + 1, t.nodes[i].l) || match(k + 1, t.nodes[i].r)
    if (!ok) delete path[i]
    return ok
  }
  const starts = (i) => {
    if (i === null) return false
    if (t.nodes[i].v !== head[0]) put(0, { [i]: 'probe' }, { line: [11], speaker: 'K', say: T(`从 ${t.nodes[i].v} 出发：第一个值就不同。`, `Start at ${t.nodes[i].v}: already differs at the first value.`) })
    return match(0, i) || starts(t.nodes[i].l) || starts(t.nodes[i].r)
  }
  const ok = starts(t.root)
  S(null, ok ? path : {}, { line: [ok ? 4 : 10, 11, 12], speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T('整个链表都对上了。答案 = true。', 'The whole list matched. Answer = true.') : T('所有起点都试过了。答案 = false。', 'Every start was tried. Answer = false.') })
  return steps
}
