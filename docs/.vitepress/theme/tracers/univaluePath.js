// Leetcode 687 · 最长同值路径
// 故事：每个节点向父亲汇报：往下一路同色，最长能走几步。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestUnivaluePath(self, root: Optional[TreeNode]) -> int:
        best = 0
        def dfs(node):
            nonlocal best
            if not node:
                return 0
            left, right = dfs(node.left), dfs(node.right)
            left = left + 1 if node.left and node.left.val == node.val else 0
            right = right + 1 if node.right and node.right.val == node.val else 0
            best = max(best, left + right)
            return max(left, right)
        dfs(root)
        return best
`

export function trace({ root = [] } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.nodes.length > 11) return only([], T('最多 11 个节点。', 'At most 11 nodes.'))
  const { steps, snap } = makeRecorder([])
  let best = 0
  const notes = {}
  const marks = {}
  const stack = []
  const S = (o) => snap({ cells: [], ...(t.root === null ? {} : view(t, { marks: { ...marks }, notes: { ...notes } })), stack: callStack(stack), vars: [{ name: 'best', value: best }], ...o })
  S({ line: [3], speaker: 'K', say: T('路径按边数算，节点值要全相同，可以在某个节点拐弯。节点下的数字是它向上能汇报的长度。', 'A path counts edges, needs equal values and may bend at one node. The note under a node is the length it reports upward.') })
  const dfs = (i) => {
    if (i === null) return 0
    const n = t.nodes[i]
    stack.push(`dfs(${n.v})`)
    marks[i] = 'probe'
    let l = dfs(n.l)
    let r = dfs(n.r)
    l = n.l !== null && t.nodes[n.l].v === n.v ? l + 1 : 0
    r = n.r !== null && t.nodes[n.r].v === n.v ? r + 1 : 0
    best = Math.max(best, l + r)
    const up = Math.max(l, r)
    notes[i] = String(up)
    marks[i] = 'add'
    S({ line: [8, 9, 10, 11, 12], speaker: 'K', say: T(`节点 ${n.v}：左边接 ${l}，右边接 ${r}，在这里拐弯是 ${l + r}；向上汇报 ${up}。`, `Node ${n.v}: ${l} from the left and ${r} from the right, so bending here gives ${l + r}; report ${up} upward.`) })
    stack.pop()
    return up
  }
  dfs(t.root)
  S({ line: 14, speaker: 'K', mood: 'happy', say: T(`所有节点里最长的。答案 = ${best}。`, `The longest over all nodes. Answer = ${best}.`) })
  return steps
}
