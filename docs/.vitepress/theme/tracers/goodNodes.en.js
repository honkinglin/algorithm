// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def goodNodes(self, root: TreeNode) -> int:
        def dfs(node, max_val):
            if not node:
                return 0
            good = 1 if node.val >= max_val else 0
            max_val = max(max_val, node.val)
            left_good = dfs(node.left, max_val)
            right_good = dfs(node.right, max_val)
            return good + left_good + right_good
        return dfs(root, root.val)
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree, no nodes. Answer = 0.' })
    return steps
  }
  const stack = []
  const kind = {}
  const notes = {}
  let count = 0
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(kind).forEach((id) => { marks[id] = kind[id] })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, mx }) => `dfs(${tr.nodes[id].v}, ${mx})`)), vars: [{ name: 'good nodes', value: String(count) }], ...o })
  }
  const rec = (id, mx) => {
    const n = tr.nodes[id]
    stack.push({ id, mx })
    const ok = n.v >= mx
    notes[id] = '≥' + mx
    if (ok) {
      count += 1
      kind[id] = 'add'
      S(id, { line: [3, 6], speaker: 'K', mood: 'happy', say: `Arrive at ${n.v}; the largest value seen on the way is ${mx}. ${n.v} >= ${mx}, nobody is bigger: a good node! Good nodes = ${count}.` })
    } else {
      kind[id] = 'drop'
      S(id, { line: [3, 6], speaker: 'K', mood: 'surprised', say: `Arrive at ${n.v}; the largest value seen on the way is ${mx}. ${n.v} < ${mx}, someone on the path is bigger: not good.` })
    }
    const nm = Math.max(mx, n.v)
    if (n.l !== null || n.r !== null) S(id, { line: [7, 8, 9], speaker: 'K', say: `Update the maximum to max(${mx}, ${n.v}) = ${nm} and pass it to the children.` })
    if (n.l !== null) rec(n.l, nm)
    if (n.r !== null) rec(n.r, nm)
    stack.pop()
    return null
  }
  rec(tr.root, tr.nodes[tr.root].v)
  stack.length = 0
  S(null, { line: 10, speaker: 'K', mood: 'happy', say: `All walked, ${count} good node(s). Answer = ${count}.` })
  return steps
}

export const trace = withLang('en', run)
