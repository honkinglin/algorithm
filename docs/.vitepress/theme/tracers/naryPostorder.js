// Leetcode 590 · N 叉树的后序遍历
// 故事：收作业：先让下面的人交完，自己最后交。
import { makeRecorder, only } from './_kit.js'
import { parseNary } from './_nary.js'
import { callStack } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def postorder(self, root: 'Node') -> List[int]:
        res = []
        def dfs(node):
            if not node:
                return
            for child in node.children:
                dfs(child)
            res.append(node.val)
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
  S({ line: [3, 9], speaker: 'K', say: T('孩子们从左到右都拜访完，才轮到记自己。', 'Visit all children from left to right before recording the node itself.') })
  const dfs = (i) => {
    const v = t.nodes[i].v
    stack.push(`dfs(${v})`)
    marks[i] = 'probe'
    if (t.nodes[i].c.length) S({ line: [6, 7], speaker: 'K', say: T(`来到 ${v}，先去看它的 ${t.nodes[i].c.length} 个孩子。`, `Arrive at ${v}; first visit its ${t.nodes[i].c.length} child${t.nodes[i].c.length === 1 ? '' : 'ren'}.`) })
    for (const c of t.nodes[i].c) dfs(c)
    res.push(v)
    marks[i] = 'add'
    S({ line: [8], speaker: 'K', say: T(`${v} 的孩子都看完了，记下 ${v}。`, `All children of ${v} are done, so record ${v}.`) })
    stack.pop()
  }
  if (t.root !== null) dfs(0)
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`走完整棵树。答案 = ${JSON.stringify(res)}。`, `The whole tree is visited. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
