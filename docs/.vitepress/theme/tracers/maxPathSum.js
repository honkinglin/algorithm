// Leetcode 124 · 二叉树中的最大路径和
// 故事：每个路口向上级汇报时只能推荐一条支路，但自己可以把两条支路拼起来记成绩。
import { makeRecorder, only } from './_kit.js'
import { parse, view } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        best = -inf
        def gain(node):
            nonlocal best
            if not node:
                return 0
            left = max(gain(node.left), 0)
            right = max(gain(node.right), 0)
            best = max(best, node.val + left + right)
            return node.val + max(left, right)
        gain(root)
        return best
`

export function trace({ root = [] } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.root === null || t.nodes.length > 9) return only([], T('请输入 1 到 9 个节点的树。', 'Enter a tree with 1 to 9 nodes.'))
  const { steps, snap } = makeRecorder([])
  const notes = {}
  let best = null
  const S = (o, marks = {}) => snap({ cells: [], ...view(t, { marks, notes: { ...notes } }), vars: [{ name: 'best', value: best === null ? '-inf' : best }], ...o })
  S({ line: [3, 12], speaker: 'K', say: T('路径可以从任意节点走到任意节点。从下往上算每个节点能向父亲贡献多少。', 'A path may run between any two nodes. Work bottom-up: how much can each node offer its parent?') })
  const gain = (id) => {
    if (id === null) return 0
    const node = t.nodes[id]
    const left = Math.max(gain(node.l), 0)
    const right = Math.max(gain(node.r), 0)
    const through = node.v + left + right
    const rec = best === null || through > best
    if (rec) best = through
    const up = node.v + Math.max(left, right)
    notes[id] = `↑${up}`
    S({ line: [8, 9, 10, 11], speaker: 'K', mood: rec ? 'happy' : 'calm', say: T(`节点 ${node.v}：左边贡献 ${left}，右边 ${right}。拐弯路径和是 ${through}${rec ? '，刷新纪录' : ''}；向上只能带一边，交出 ${up}。`, `Node ${node.v}: left gives ${left}, right gives ${right}. The path bending here sums to ${through}${rec ? ', a new record' : ''}; only one side can go up, so it offers ${up}.`) }, { [id]: rec ? 'add' : 'probe' })
    return up
  }
  gain(t.root)
  S({ line: 13, speaker: 'K', mood: 'happy', say: T(`所有节点都算过了。答案 = ${best}。`, `Every node has been visited. Answer = ${best}.`) })
  return steps
}
