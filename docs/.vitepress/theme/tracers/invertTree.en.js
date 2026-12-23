// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack, fmtLevel, clone } from './_tree.js'

export const code = `class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        def dfs(node):
            if not node:
                return
            node.left, node.right = node.right, node.left
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return root
`

function run({ root = '' } = {}) {
  const tr0 = parse(root)
  if (tr0.error) return only([], tr0.error)
  const tr = clone(tr0)
  const { steps, snap } = makeRecorder([])
  const done = {}
  const stack = []
  const S = (cur, hot, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, hot }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5, 9, 10], speaker: 'K', say: 'Empty tree, nothing to flip. Answer = [].' })
    return steps
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, [], { line: [3, 4], speaker: 'K', say: `Arrive at ${n.v}.` })
    ;[n.l, n.r] = [n.r, n.l]
    const kids = [n.l, n.r].filter((c) => c !== null)
    S(id, kids, { line: 6, speaker: 'K', mood: 'surprised', say: kids.length ? `Swap the left and right children of ${n.v}: node.left, node.right = node.right, node.left. Each child moves with its whole subtree.` : `${n.v} has no children, swapping changes nothing.` })
    if (n.l !== null) rec(n.l)
    if (n.r !== null) rec(n.r)
    stack.pop()
    done[id] = true
  }
  rec(tr.root)
  S(null, [], { line: [9, 10], speaker: 'K', mood: 'happy', say: `Every node has been swapped, the root is unchanged. Answer = ${fmtLevel(tr)}.` })
  return steps
}

export const trace = withLang('en', run)
