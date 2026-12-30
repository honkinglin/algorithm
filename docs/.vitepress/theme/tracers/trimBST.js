// Leetcode 669 · 修剪二叉搜索树
// 故事：太小的节点连同左边一起剪掉，让右孩子顶上；太大的反过来。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, clone, fmtLevel, callStack } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def trimBST(self, root: Optional[TreeNode], low: int, high: int) -> Optional[TreeNode]:
        if not root:
            return None
        if root.val < low:
            return self.trimBST(root.right, low, high)
        if root.val > high:
            return self.trimBST(root.left, low, high)
        root.left = self.trimBST(root.left, low, high)
        root.right = self.trimBST(root.right, low, high)
        return root
`

export function trace({ root = '', low = 0, high = 0 } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  low = Number(low)
  high = Number(high)
  if (!Number.isInteger(low) || !Number.isInteger(high) || low > high) return only([], T('low 和 high 是整数，且 low ≤ high。', 'low and high must be integers with low ≤ high.'))
  const isBST = (i, lo, hi) => i === null || (t.nodes[i].v > lo && t.nodes[i].v < hi && isBST(t.nodes[i].l, lo, t.nodes[i].v) && isBST(t.nodes[i].r, t.nodes[i].v, hi))
  if (!isBST(t.root, -Infinity, Infinity)) return only([], T('请输入一棵二叉搜索树（左小右大，值不重复）。', 'Enter a binary search tree (smaller left, larger right, no duplicates).'))
  const w = clone(t)
  const { steps, snap } = makeRecorder([])
  const cut = new Set()
  const stack = []
  const S = (cur, o) => {
    const marks = Object.fromEntries([...cut].map((i) => [i, 'drop']))
    if (cur !== null) marks[cur] = marks[cur] || 'probe'
    snap({ cells: [], trees: [tree(t, { marks })], stack: callStack(stack), vars: [{ name: 'low', value: low }, { name: 'high', value: high }], ...o })
  }
  const all = (i) => { if (i === null) return; cut.add(i); all(t.nodes[i].l); all(t.nodes[i].r) }
  S(null, { line: 2, speaker: 'K', say: T(`只保留值在 [${low}, ${high}] 里的节点（变灰的是剪掉的）。`, `Keep only values within [${low}, ${high}]; faded nodes are cut.`) })
  const go = (i) => {
    if (i === null) return null
    const n = t.nodes[i]
    stack.push(`trim(${n.v})`)
    let out
    if (n.v < low) {
      cut.add(i)
      all(n.l)
      S(i, { line: [5, 6], speaker: 'K', say: T(`${n.v} 小于 ${low}：它和左子树全部太小，只可能在右子树里找保留的。`, `${n.v} is below ${low}: it and its left subtree are too small; only the right side can survive.`) })
      out = go(n.r)
    } else if (n.v > high) {
      cut.add(i)
      all(n.r)
      S(i, { line: [7, 8], speaker: 'K', say: T(`${n.v} 大于 ${high}：它和右子树全部太大，只看左子树。`, `${n.v} is above ${high}: it and its right subtree are too big; only look left.`) })
      out = go(n.l)
    } else {
      S(i, { line: [9, 10], speaker: 'K', say: T(`${n.v} 在范围内，保留；继续修剪两个孩子。`, `${n.v} is in range: keep it and trim both children.`) })
      w.nodes[i].l = go(n.l)
      w.nodes[i].r = go(n.r)
      out = i
    }
    stack.pop()
    return out
  }
  w.root = go(t.root)
  const ans = w.root === null ? '[]' : fmtLevel(w)
  snap({ cells: [], trees: [tree(w, { label: T('修剪后', 'after trimming') })], line: 11, speaker: 'K', mood: 'happy', say: T(`接好剩下的节点。答案 = ${ans}。`, `The remaining nodes are reconnected. Answer = ${ans}.`) })
  return steps
}
