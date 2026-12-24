// Leetcode 106 · 从中序与后序遍历序列构造二叉树
// 故事：后序的最后一个是老大；中序里老大左边的归左子树，右边的归右子树。
import { makeRecorder, only } from './_kit.js'
import { view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def buildTree(self, inorder: List[int], postorder: List[int]) -> Optional[TreeNode]:
        pos = {v: i for i, v in enumerate(inorder)}
        def build(lo, hi):
            if lo > hi:
                return None
            node = TreeNode(postorder.pop())
            mid = pos[node.val]
            node.right = build(mid + 1, hi)
            node.left = build(lo, mid - 1)
            return node
        return build(0, len(inorder) - 1)
`

export function trace({ inorder = [], postorder = [] } = {}) {
  const n = inorder.length
  const bad = () => only([], T('两个数组是同一棵树的中序和后序（1 到 9 个互不相同的数）。', 'Give the inorder and postorder of one tree (1 to 9 distinct values).'))
  if (!n || n > 9 || postorder.length !== n || new Set(inorder).size !== n || inorder.some((v) => !postorder.includes(v))) return bad()
  const { steps, snap } = makeRecorder(inorder)
  const post = [...postorder]
  const t = { nodes: [], root: null }
  const S = (lo, hi, o) => snap({ window: lo === null ? null : [lo, hi], vars: [{ name: 'postorder', value: JSON.stringify(post) }], ...(t.root === null ? {} : view(t, { marks: o.cur === undefined ? {} : { [o.cur]: 'probe' } })), ...o })
  S(null, null, { line: [3], speaker: 'K', say: T('上面是中序。后序数组从后往前取，每次取到的就是当前子树的根。', 'The cells are the inorder. Take values from the back of postorder: each one is the root of the current subtree.') })
  let ok = true
  const build = (lo, hi) => {
    if (lo > hi) return null
    const v = post.pop()
    const mid = inorder.indexOf(v)
    if (mid < lo || mid > hi) { ok = false; return null }
    const id = t.nodes.push({ v, l: null, r: null }) - 1
    if (t.root === null) t.root = id
    return { id, mid }
  }
  const go = (lo, hi, parent, side) => {
    if (!ok) return
    const made = build(lo, hi)
    if (!made) return
    if (parent !== null) t.nodes[parent][side] = made.id
    S(lo, hi, { cur: made.id, marks: { [made.mid]: 'probe' }, line: [7, 8], speaker: 'K', say: T(`根是 ${inorder[made.mid]}：中序里它左边 ${made.mid - lo} 个归左子树，右边 ${hi - made.mid} 个归右子树。`, `The root is ${inorder[made.mid]}: in the inorder, ${made.mid - lo} values on its left form the left subtree and ${hi - made.mid} on its right the right one.`) })
    go(made.mid + 1, hi, made.id, 'r')
    go(lo, made.mid - 1, made.id, 'l')
  }
  go(0, n - 1, null, null)
  if (!ok) return bad()
  S(null, null, { line: 12, speaker: 'K', mood: 'happy', say: T(`整棵树建好了。答案 = ${fmtLevel(t)}。`, `The tree is built. Answer = ${fmtLevel(t)}.`) })
  return steps
}
