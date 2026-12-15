// Leetcode 100 · 相同的树
// 故事：两个人同时从两棵树的根出发，一步步比较同一位置：有没有人、数字对不对。
import { makeRecorder, only } from './_kit.js'
import { parse, T, callStack } from './_tree.js'

export const code = `class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if p is None or q is None:
            return p is q
        if p.val != q.val:
            return False
        return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)
`

export function trace({ p = '', q = '' } = {}) {
  const a = parse(p)
  const b = parse(q)
  if (a.error || b.error) return only([], a.error || b.error)
  if (a.nodes.length > 9 || b.nodes.length > 9) return only([], '每棵树最多 9 个节点。')
  const { steps, snap } = makeRecorder([])
  const okA = {}
  const okB = {}
  const stack = []
  const nm = (t, id) => (id === null ? '空' : t.nodes[id].v)
  const S = (ia, ib, o, bad = false) => {
    const mA = { ...okA }
    const mB = { ...okB }
    const kind = bad ? 'conflict' : 'probe'
    if (ia !== null) mA[ia] = kind
    if (ib !== null) mB[ib] = kind
    const lab = (t, i, name) => (i === null ? [] : [{ name, id: i }])
    return snap({ cells: [], trees: [T(a, { label: 'p', marks: mA, labels: lab(a, ia, 'p') }), T(b, { label: 'q', marks: mB, labels: lab(b, ib, 'q') })], stack: callStack(stack), vars: [], ...o })
  }
  const rec = (ia, ib) => {
    stack.push(`isSame(${nm(a, ia)},${nm(b, ib)})`)
    let res
    if (ia === null || ib === null) {
      res = ia === ib
      S(ia, ib, { line: [3, 4], speaker: 'K', mood: res ? 'happy' : 'surprised', say: res ? '两边都是空：这个位置都没有节点，一样，返回 True。' : `${ia === null ? 'p' : 'q'} 这里是空，另一棵树这里却有节点 ${ia === null ? nm(b, ib) : nm(a, ia)}：结构不同，返回 False。` }, !res)
    } else if (a.nodes[ia].v !== b.nodes[ib].v) {
      res = false
      S(ia, ib, { line: [5, 6], speaker: 'K', mood: 'surprised', say: `p 这里是 ${nm(a, ia)}，q 这里是 ${nm(b, ib)}：数字不一样，返回 False。` }, true)
    } else {
      okA[ia] = 'add'
      okB[ib] = 'add'
      S(ia, ib, { line: [3, 5, 7], speaker: 'K', say: `p、q 这个位置都是 ${nm(a, ia)}，一样。接着比较左子树，再比较右子树。` })
      res = rec(a.nodes[ia].l, b.nodes[ib].l)
      if (res) res = rec(a.nodes[ia].r, b.nodes[ib].r)
      else S(ia, ib, { line: 7, speaker: 'K', say: `左边已经不一样了，and 的右边不用再比（短路），直接返回 False。` })
    }
    stack.pop()
    return res
  }
  const ans = rec(a.root, b.root)
  S(null, null, { line: 7, speaker: 'K', mood: ans ? 'happy' : 'calm', say: ans ? `所有位置都一样。答案 = true。` : `有一处不一样。答案 = false。` })
  return steps
}
