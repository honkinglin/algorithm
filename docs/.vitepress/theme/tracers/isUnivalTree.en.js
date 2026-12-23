// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isUnivalTree(self, root: Optional[TreeNode]) -> bool:
        def dfs(node):
            if not node:
                return True
            if node.left and node.left.val != node.val:
                return False
            if node.right and node.right.val != node.val:
                return False
            return dfs(node.left) and dfs(node.right)
        return dfs(root)
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'An empty tree counts as univalued. Answer = true.' })
    return steps
  }
  const ok = {}
  const stack = []
  const S = (cur, extra, o) => {
    const marks = {}
    Object.keys(ok).forEach((id) => { marks[id] = 'add' })
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  let bad = false
  const dfs = (id) => {
    if (id === null || bad) return
    const n = tr.nodes[id]
    stack.push(id)
    for (const [side, line] of [['l', 6], ['r', 8]]) {
      const c = n[side]
      if (c !== null && tr.nodes[c].v !== n.v) {
        bad = true
        S(id, { [c]: 'drop' }, { line: [line, line + 1], speaker: 'K', mood: 'surprised', say: `Arrive at ${n.v}: the ${side === 'l' ? 'left' : 'right'} child is ${tr.nodes[c].v}, different from ${n.v}! Return false at once and pass it all the way up. Answer = false.` })
        return
      }
    }
    const kids = [n.l, n.r].filter((c) => c !== null)
    S(id, {}, { line: [6, 8, 10], speaker: 'K', say: kids.length ? `Arrive at ${n.v}: ${kids.map((c) => tr.nodes[c].v).join(', ')} all equal it. Keep checking the children.` : `Arrive at ${n.v}: no children, nothing to compare, univalued.` })
    ok[id] = true
    dfs(n.l)
    dfs(n.r)
    stack.pop()
  }
  S(null, {}, { line: [3], speaker: 'K', say: 'A univalued tree has the same value everywhere. Each node only compares with its own children; one difference and the tree is not univalued.' })
  dfs(tr.root)
  if (!bad) {
    stack.length = 0
    S(null, {}, { line: [11], speaker: 'K', mood: 'happy', say: 'Every node has been checked and all values are equal. Answer = true.' })
  }
  return steps
}

export const trace = withLang('en', run)
