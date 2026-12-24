// Leetcode 589 · N 叉树的前序遍历
// 故事：逛家谱：先报自己的名字，再让孩子们依次报。
import { makeRecorder, only } from './_kit.js'
import { parseNary } from './_nary.js'
import { callStack } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def preorder(self, root: 'Node') -> List[int]:
        res = []
        def dfs(node):
            if not node:
                return
            res.append(node.val)
            for child in node.children:
                dfs(child)
        dfs(root)
        return res
`

export function trace({ root = [] } = {}) {
  const t = parseNary(root)
  if (!t || t.nodes.length > 12) return only([], T('按力扣格式输入 N 叉树，如 1,null,3,2,4,null,5,6（最多 12 个节点）。', 'Enter an N-ary tree in LeetCode format, e.g. 1,null,3,2,4,null,5,6 (at most 12 nodes).'))
  const { steps, snap } = makeRecorder([])
  const res = []
  const marks = {}
  const stack = []
  const S = (o) => snap({ cells: [...res], ...(t.root === null ? {} : { tree: { nodes: t.nodes.map((n) => ({ v: n.v, c: [...n.c] })), root: 0, marks: { ...marks } } }), stack: callStack(stack), ...o })
  S({ line: [3, 9], speaker: 'K', say: T('根节点先记，再从左到右逐个拜访孩子。', 'Record a node first, then visit its children from left to right.') })
  const dfs = (i) => {
    const v = t.nodes[i].v
    stack.push(`dfs(${v})`)
    marks[i] = 'probe'
    res.push(v)
    S({ line: [6, 7, 8], speaker: 'K', say: T(`来到 ${v}，马上记下它。`, `Arrive at ${v} and record it at once.`) })
    for (const c of t.nodes[i].c) dfs(c)
    marks[i] = 'add'
    stack.pop()
  }
  if (t.root !== null) dfs(0)
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`走完整棵树。答案 = ${JSON.stringify(res)}。`, `The whole tree is visited. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
