// Leetcode 109 · 有序链表转换二叉搜索树
// 故事：选最中间的人当组长，左右两边再各自选组长，树就很匀称。
import { makeRecorder, only } from './_kit.js'
import { view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def sortedListToBST(self, head: Optional[ListNode]) -> Optional[TreeNode]:
        vals = []
        while head:
            vals.append(head.val)
            head = head.next
        def build(lo, hi):
            if lo >= hi:
                return None
            mid = (lo + hi) // 2
            return TreeNode(vals[mid], build(lo, mid), build(mid + 1, hi))
        return build(0, len(vals))
`

export function trace({ head = [] } = {}) {
  if (head.length > 10 || head.some((x, i) => i && x < head[i - 1])) return only(head, T('请输入最多 10 个从小到大的数。', 'Enter at most 10 numbers in ascending order.'))
  const { steps, snap } = makeRecorder(head)
  const t = { nodes: [], root: null }
  const S = (o) => snap({ ...(t.root === null ? {} : view(t, { marks: o.cur === undefined ? {} : { [o.cur]: 'probe' } })), ...o })
  S({ line: [3, 4, 5, 6], speaker: 'K', say: T('链表不能按下标取数，先把值抄进数组。', 'A linked list has no indexing, so copy the values into an array first.') })
  const go = (lo, hi, parent, side) => {
    if (lo >= hi) return
    const mid = (lo + hi) >> 1
    const id = t.nodes.push({ v: head[mid], l: null, r: null }) - 1
    if (parent === null) t.root = id
    else t.nodes[parent][side] = id
    S({ cur: id, window: [lo, hi - 1], marks: { [mid]: 'probe' }, line: [10, 11], speaker: 'K', say: T(`这一段选中间的 ${head[mid]} 当根，左边 ${mid - lo} 个、右边 ${hi - mid - 1} 个。`, `Pick the middle value ${head[mid]} as root: ${mid - lo} on the left and ${hi - mid - 1} on the right.`) })
    go(lo, mid, id, 'l')
    go(mid + 1, hi, id, 'r')
  }
  go(0, head.length, null, null)
  S({ line: 12, speaker: 'K', mood: 'happy', say: T(`平衡的搜索树建好了。答案 = ${fmtLevel(t)}。`, `The balanced search tree is built. Answer = ${fmtLevel(t)}.`) })
  return steps
}
