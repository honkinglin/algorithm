// Leetcode 101 · 对称二叉树
// 故事：照镜子。左半棵树和右半棵树，在「镜像位置」上要长得一样。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isSymmetric(self, root: Optional[TreeNode]) -> bool:
        return self.isSameTree(root.left, root.right)
    def isSameTree(self, p, q):
        if not p or not q:
            return p is q
        if p.val != q.val:
            return False
        return self.isSameTree(p.left, q.right) and self.isSameTree(p.right, q.left)
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.root === null) return only([], '请输入至少一个节点。')
  if (tr.nodes.length > 11) return only([], '最多 11 个节点。')
  const { steps, snap } = makeRecorder([])
  const ok = {}
  const stack = []
  const nm = (id) => (id === null ? '空' : tr.nodes[id].v)
  const S = (ia, ib, o, bad = false) => {
    const marks = { ...ok }
    const kind = bad ? 'conflict' : 'probe'
    if (ia !== null) marks[ia] = kind
    if (ib !== null) marks[ib] = kind
    const labels = [ia !== null ? { name: 'p', id: ia } : null, ib !== null ? { name: 'q', id: ib } : null].filter(Boolean)
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack), vars: [], ...o })
  }
  const rec = (ia, ib) => {
    stack.push(`isSame(${nm(ia)},${nm(ib)})`)
    let res
    if (ia === null || ib === null) {
      res = ia === ib
      S(ia, ib, { line: [5, 6], speaker: 'K', mood: res ? 'happy' : 'surprised', say: res ? '镜像位置上都是空：一样，返回 True。' : `镜像位置上，一边是空，另一边却有节点 ${ia === null ? nm(ib) : nm(ia)}：不对称，返回 False。` }, !res)
    } else if (tr.nodes[ia].v !== tr.nodes[ib].v) {
      res = false
      S(ia, ib, { line: [7, 8], speaker: 'K', mood: 'surprised', say: `镜像位置上一边是 ${nm(ia)}，一边是 ${nm(ib)}：数字不一样，返回 False。` }, true)
    } else {
      ok[ia] = 'add'
      ok[ib] = 'add'
      S(ia, ib, { line: [5, 7, 9], speaker: 'K', say: `p 是 ${nm(ia)}，q 是 ${nm(ib)}，镜像位置数字一样。接着比较：p 的左边对 q 的右边，p 的右边对 q 的左边。` })
      res = rec(tr.nodes[ia].l, tr.nodes[ib].r)
      if (res) res = rec(tr.nodes[ia].r, tr.nodes[ib].l)
      else S(ia, ib, { line: 9, speaker: 'K', say: '前一对已经不对称了，and 的右边不用比，直接返回 False。' })
    }
    stack.pop()
    return res
  }
  const n = tr.nodes[tr.root]
  S(null, null, { line: 3, speaker: 'K', say: '根节点自己永远和自己对称，只需要比较左子树和右子树互为镜像。p 从左子树出发，q 从右子树出发，往相反的方向走。' })
  const ans = rec(n.l, n.r)
  S(null, null, { line: 3, speaker: 'K', mood: ans ? 'happy' : 'calm', say: ans ? '所有镜像位置都一样。答案 = true。' : '有一处不对称。答案 = false。' })
  return steps
}
