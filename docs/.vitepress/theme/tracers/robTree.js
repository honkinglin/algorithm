// Leetcode 337 · 打家劫舍 III
// 故事：房子排成一棵树：每个房子向父亲汇报两个数——「抢我」最多多少、「不抢我」最多多少。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def rob(self, root: Optional[TreeNode]) -> int:
        def dfs(node):
            if not node:
                return 0, 0
            left = dfs(node.left)
            right = dfs(node.right)
            take = node.val + left[1] + right[1]
            skip = max(left) + max(right)
            return take, skip
        return max(dfs(root))
`

export function trace({ root = [] } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.nodes.length > 10 || t.nodes.some((n) => n.v < 0)) return only([], T('最多 10 个节点，金额不能是负数。', 'At most 10 nodes, with non-negative amounts.'))
  const { steps, snap } = makeRecorder([])
  const notes = {}
  const marks = {}
  const stack = []
  const S = (o) => snap({ cells: [], ...view(t, { marks: { ...marks }, notes: { ...notes } }), stack: callStack(stack), ...o })
  S({ line: 11, speaker: 'K', say: T('相邻的父子不能同时抢。节点下面的小字是「抢它 / 不抢它」时，这棵子树能拿到的最多钱。', 'A parent and child cannot both be robbed. The note under a node shows the best for its subtree when it is robbed / skipped.') })
  const dfs = (i) => {
    if (i === null) return [0, 0]
    stack.push(`dfs(${t.nodes[i].v})`)
    marks[i] = 'probe'
    const l = dfs(t.nodes[i].l)
    const r = dfs(t.nodes[i].r)
    const take = t.nodes[i].v + l[1] + r[1]
    const skip = Math.max(...l) + Math.max(...r)
    notes[i] = `${take}/${skip}`
    marks[i] = 'add'
    S({ line: [6, 7, 8, 9, 10], speaker: 'K', say: T(`房子 ${t.nodes[i].v}：抢它 = ${t.nodes[i].v} + 孩子不抢 (${l[1]} + ${r[1]}) = ${take}；不抢它 = 孩子各取大的 ${Math.max(...l)} + ${Math.max(...r)} = ${skip}。`, `House ${t.nodes[i].v}: rob = ${t.nodes[i].v} + children skipped (${l[1]} + ${r[1]}) = ${take}; skip = best of each child ${Math.max(...l)} + ${Math.max(...r)} = ${skip}.`) })
    stack.pop()
    return [take, skip]
  }
  const out = Math.max(...dfs(t.root))
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`根节点两个数里取大的。答案 = ${out}。`, `Take the larger of the root's two numbers. Answer = ${out}.`) })
  return steps
}
