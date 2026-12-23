// Leetcode 105 · 从前序与中序遍历序列构造二叉树
// 故事：拼家谱：点名册（前序）说谁是长辈，座位表（中序）说谁在左谁在右。
import { makeRecorder, only } from './_kit.js'
import { view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        pos = {v: i for i, v in enumerate(inorder)}
        nxt = iter(preorder)
        def build(lo, hi):
            if lo > hi:
                return None
            root = TreeNode(next(nxt))
            m = pos[root.val]
            root.left = build(lo, m - 1)
            root.right = build(m + 1, hi)
            return root
        return build(0, len(inorder) - 1)
`

export function trace({ preorder = [], inorder = [] } = {}) {
  const n = preorder.length
  const sorted = (a) => [...a].sort((x, y) => x - y).join(',')
  // 只有能对得上的一对遍历序列才能建树
  const fits = (pre, ino) => !pre.length || (ino.includes(pre[0]) && (() => { const m = ino.indexOf(pre[0]); return sorted(pre.slice(1, m + 1)) === sorted(ino.slice(0, m)) && fits(pre.slice(1, m + 1), ino.slice(0, m)) && fits(pre.slice(m + 1), ino.slice(m + 1)) })())
  if (n > 7 || inorder.length !== n || new Set(preorder).size !== n || sorted(preorder) !== sorted(inorder) || !fits(preorder, inorder)) return only([], T('请输入同一棵树的前序和中序，最多 7 个互不相同的数。', 'Enter the preorder and inorder of one tree, at most 7 distinct numbers.'))
  const { steps, snap } = makeRecorder([])
  const tree = { nodes: [], root: null }
  let k = 0
  const S = (o, marks = {}, lo = 0, hi = -1) => snap({ cells: inorder.map(String), window: hi >= lo ? [lo, hi] : null, ...view(tree, { marks }), vars: [{ name: T('前序剩下', 'preorder left'), value: `[${preorder.slice(k).join(',')}]` }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('下面一排是中序。前序从头一个一个取，取出来的就是当前这段的根。', 'The row below is the inorder. Take values from the preorder one at a time: each is the root of the current segment.') }, {}, 0, n - 1)
  const build = (lo, hi) => {
    if (lo > hi) return null
    const val = preorder[k++]
    const id = tree.nodes.push({ v: val, l: null, r: null }) - 1
    if (tree.root === null) tree.root = id
    const m = inorder.indexOf(val)
    return { id, m, val, lo, hi }
  }
  const run = (lo, hi, parent, side) => {
    const got = build(lo, hi)
    if (!got) return
    if (parent !== null) tree.nodes[parent][side] = got.id
    const { id, m, val } = got
    S({ line: [8, 9], speaker: 'K', marks: { [m]: 'warn' }, say: T(`这一段的根是 ${val}。它在中序里左边有 ${m - lo} 个、右边有 ${hi - m} 个。`, `The root of this segment is ${val}. In the inorder it has ${m - lo} on its left and ${hi - m} on its right.`) }, { [id]: 'add' }, lo, hi)
    run(lo, m - 1, id, 'l')
    run(m + 1, hi, id, 'r')
  }
  run(0, n - 1, null, null)
  const out = fmtLevel(tree)
  S({ line: 13, speaker: 'K', mood: 'happy', say: T(`前序用完，树拼好了。答案 = ${out}。`, `The preorder is used up and the tree is complete. Answer = ${out}.`) })
  return steps
}
