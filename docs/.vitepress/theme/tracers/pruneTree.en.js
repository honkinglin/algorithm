// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack, clone, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def pruneTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        def dfs(node):
            if not node:
                return None
            node.left = dfs(node.left)
            node.right = dfs(node.right)
            if node.val == 0 and not node.left and not node.right:
                return None
            return node
        return dfs(root)
`

function run({ root = '' } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const { steps, snap } = makeRecorder([])
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree. Answer = [].' })
    return steps
  }
  if (t0.nodes.some((n) => n.v !== 0 && n.v !== 1)) return only([], 'Node values may only be 0 or 1.')
  const tr = clone(t0)
  const stack = []
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  S(null, {}, { line: [3], speaker: 'K', say: 'Cut every subtree containing no 1. Whether a subtree has a 1 depends on what is below, so work bottom up: the children first, then yourself.' })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, {}, { line: [6, 7], speaker: 'K', say: `Arrive at ${n.v}: prune both sides first.` })
    if (n.l !== null) n.l = dfs(n.l)
    if (n.r !== null) n.r = dfs(n.r)
    const leaf = n.l === null && n.r === null
    if (n.v === 0 && leaf) {
      S(id, { [id]: 'drop' }, { line: [8, 9], speaker: 'K', mood: 'surprised', say: `Back at ${n.v}: it is 0 and both sides were cut away (no 1), so the whole subtree has no 1: cut it! Return None.` })
      stack.pop()
      return null
    }
    S(id, { [id]: 'add' }, { line: [8, 10], speaker: 'K', mood: 'happy', say: n.v === 1 ? `Back at ${n.v}: it is 1 itself, keep it.` : `Back at ${n.v}: it is 0 but there is a 1 below, keep it.` })
    stack.pop()
    return id
  }
  tr.root = dfs(tr.root)
  stack.length = 0
  S(null, {}, { line: [11], speaker: 'K', mood: 'happy', say: `Pruning done. Answer = ${fmtLevel(tr)}.` })
  return steps
}

export const trace = withLang('en', run)
