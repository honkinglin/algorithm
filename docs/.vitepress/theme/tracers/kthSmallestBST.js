// Leetcode 230 · 二叉搜索树中第 K 小的元素
// 故事：中序遍历就是从小到大点名，点到第 k 个就停。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:
        stack = []
        node = root
        while True:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            k -= 1
            if k == 0:
                return node.val
            node = node.right
`

export function trace({ root = '', k = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (k < 1 || k > tr.nodes.length) return only([], T(`k 要在 1 到节点个数 ${tr.nodes.length} 之间。`, `k must be between 1 and the node count ${tr.nodes.length}.`))
  const { steps, snap } = makeRecorder([])
  const st = []
  const seen = []
  let left = k
  const S = (cur, o) => {
    const marks = {}
    st.forEach((id) => { marks[id] = 'warn' })
    seen.forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    snap({ cells: [], ...view(tr, { marks }), stack: callStack(st.map((id) => String(tr.nodes[id].v)), T('栈 stack', 'stack')), vars: [{ name: 'k', value: left }], ...o })
  }
  S(null, { line: [3, 4], speaker: 'K', say: T(`二叉搜索树按「左、根、右」走一遍，得到的就是从小到大的顺序。要第 ${k} 个。`, `Walking a binary search tree left, node, right visits values in increasing order. We want number ${k}.`) })
  let node = tr.root
  for (;;) {
    while (node !== null) {
      st.push(node)
      S(node, { line: [6, 7, 8], speaker: 'K', say: T(`${tr.nodes[node].v} 入栈，左边还有更小的，继续往左。`, `Push ${tr.nodes[node].v}; anything smaller is to the left, keep going left.`) })
      node = tr.nodes[node].l
    }
    node = st.pop()
    left--
    seen.push(node)
    const v = tr.nodes[node].v
    S(node, { line: left === 0 ? [9, 10, 11, 12] : [9, 10, 11, 13], speaker: 'K', mood: 'happy', say: left === 0 ? T(`弹出 ${v}，它正是第 ${k} 小。答案 = ${v}。`, `Pop ${v}, which is exactly number ${k} in order. Answer = ${v}.`) : T(`弹出 ${v}（第 ${k - left} 小），还差 ${left} 个，转向右子树。`, `Pop ${v} (number ${k - left}), ${left} more to go; move to the right subtree.`) })
    if (left === 0) return steps
    node = tr.nodes[node].r
  }
}
