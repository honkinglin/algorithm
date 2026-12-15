// Leetcode 235 · 二叉搜索树的最近公共祖先
// 故事：从根出发。p、q 都比我小就往左，都比我大就往右，一左一右（或者遇到其中一个）就是我了。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        x = root.val
        if p.val < x and q.val < x:
            return self.lowestCommonAncestor(root.left, p, q)
        if p.val > x and q.val > x:
            return self.lowestCommonAncestor(root.right, p, q)
        return root
`

export function trace({ root = '', p = 0, q = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const find = (v) => tr.nodes.findIndex((n) => n.v === v)
  const pi = find(p)
  const qi = find(q)
  if (tr.root === null || pi < 0 || qi < 0) return only([], 'p 和 q 都必须是树里存在的节点值。')
  const { steps, snap } = makeRecorder([])
  const stack = []
  const labels = [{ name: 'p', id: pi }, { name: 'q', id: qi }]
  const vars = [{ name: 'p', value: String(p) }, { name: 'q', value: String(q) }]
  const S = (cur, marks0, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, marks0 || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack.map((id) => `lca(${tr.nodes[id].v})`)), vars, ...o })
  }
  S(null, {}, { line: [2], speaker: 'K', say: `要找 p = ${p} 和 q = ${q} 的最近公共祖先。从根出发，利用「左小右大」：每到一个节点，只比较 p、q 和它的大小，就知道该往哪边走。` })
  let id = tr.root
  for (;;) {
    const n = tr.nodes[id]
    stack.push(id)
    if (p < n.v && q < n.v) {
      S(id, {}, { line: [3, 4, 5], speaker: 'K', say: `来到 ${n.v}。p = ${p} 和 q = ${q} 都比 ${n.v} 小，它们都在左子树里，公共祖先也在左边。往左走。` })
      id = n.l
    } else if (p > n.v && q > n.v) {
      S(id, {}, { line: [3, 6, 7], speaker: 'K', say: `来到 ${n.v}。p = ${p} 和 q = ${q} 都比 ${n.v} 大，它们都在右子树里，公共祖先也在右边。往右走。` })
      id = n.r
    } else {
      S(id, { [id]: 'add' }, { line: [3, 8], speaker: 'K', mood: 'happy', say: n.v === p || n.v === q ? `来到 ${n.v}：它自己就是 ${n.v === p ? 'p' : 'q'}（节点可以是自己的祖先），另一个在它下面。就是它了！答案 = ${n.v}。` : `来到 ${n.v}：p 和 q 一个比它小、一个比它大，被它「分」到了两边。它就是最近的公共祖先！答案 = ${n.v}。` })
      return steps
    }
  }
}
