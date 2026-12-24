// Leetcode 114 · 二叉树展开为链表
// 故事：把家谱拉成一条队：左边整支搬到右边，原来的右边接到它的队尾。
import { makeRecorder, only } from './_kit.js'
import { parse, view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def flatten(self, root: Optional[TreeNode]) -> None:
        cur = root
        while cur:
            if cur.left:
                tail = cur.left
                while tail.right:
                    tail = tail.right
                tail.right = cur.right
                cur.right = cur.left
                cur.left = None
            cur = cur.right
`

export function trace({ root = [] } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.nodes.length > 8) return only([], T('为了看得清，最多 8 个节点。', 'To keep it readable, at most 8 nodes.'))
  const { steps, snap } = makeRecorder([])
  const N = t.nodes
  const v = (i) => N[i].v
  const S = (marks, labels, o) => snap({ cells: [], ...view(t, { marks, labels }), ...o })
  S({}, [], { line: 3, speaker: 'K', say: T('目标：按前序顺序把树拉成一条只向右的链。cur 从根开始往下走。', 'Goal: stretch the tree into a right-only chain in preorder. cur starts at the root and walks down.') })
  let cur = t.root
  const done = {}
  while (cur !== null) {
    const at = [{ name: 'cur', id: cur }]
    const l = N[cur].l
    if (l !== null) {
      let tail = l
      while (N[tail].r !== null) tail = N[tail].r
      S({ ...done, [cur]: 'probe', [tail]: 'warn' }, [...at, { name: 'tail', id: tail }], { line: [5, 6, 7, 8], speaker: 'K', say: T(`${v(cur)} 有左子树。顺着左子树一直往右走，找到队尾 ${v(tail)}。`, `${v(cur)} has a left subtree. Walk right inside it to find its tail, ${v(tail)}.`) })
      const r = N[cur].r
      N[tail].r = r
      N[cur].r = l
      N[cur].l = null
      S({ ...done, [cur]: 'add' }, at, { line: [9, 10, 11], speaker: 'K', mood: 'happy', say: r === null ? T(`把左子树整支挪到右边，左边清空。`, `Move the whole left subtree to the right and clear the left.`) : T(`原来的右子树 ${v(r)} 接到 ${v(tail)} 后面，再把左子树挪到右边。`, `Hang the old right subtree ${v(r)} after ${v(tail)}, then move the left subtree to the right.`) })
    } else {
      S({ ...done, [cur]: 'probe' }, at, { line: [5, 12], speaker: 'K', say: T(`${v(cur)} 没有左子树，不用动，继续往右。`, `${v(cur)} has no left subtree, so nothing to move; go right.`) })
    }
    done[cur] = 'add'
    cur = N[cur].r
  }
  const out = fmtLevel(t)
  S(done, [], { line: 4, speaker: 'K', mood: 'happy', say: T(`走到头了，整棵树变成一条向右的链。答案 = ${out}。`, `We reached the end: the tree is now a right-only chain. Answer = ${out}.`) })
  return steps
}
