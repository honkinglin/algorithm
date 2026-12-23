// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def sumEvenGrandparent(self, root: Optional[TreeNode]) -> int:
        def dfs(node, parent, grandparent):
            if not node:
                return 0
            val = node.val if grandparent is not None and grandparent % 2 == 0 else 0
            left = dfs(node.left, node.val, parent)
            right = dfs(node.right, node.val, parent)
            return val + left + right
        return dfs(root, None, None)
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree. Answer = 0.' })
    return steps
  }
  let total = 0
  const good = {}
  const stack = []
  const S = (cur, p, g, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    const labels = []
    if (p !== null) labels.push({ name: 'parent', id: p })
    if (g !== null) labels.push({ name: 'grandparent', id: g })
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [{ name: 'total', value: total }], ...o })
  }
  S(null, null, null, { line: [3], speaker: 'K', say: 'Add up the values of nodes whose grandparent is even. Carry parent and grandparent on the way down and check the grandparent at each node. Note 0 is even too.' })
  const dfs = (id, p, g) => {
    const n = tr.nodes[id]
    stack.push(id)
    let say
    let mood = 'calm'
    if (g === null) {
      say = p === null ? `Arrive at root ${n.v}: no parent, let alone a grandparent, not counted.` : `Arrive at ${n.v}: its parent is ${tr.nodes[p].v} but it has no grandparent, not counted.`
    } else if (tr.nodes[g].v % 2 === 0) {
      total += n.v
      good[id] = true
      mood = 'happy'
      say = `Arrive at ${n.v}: the grandparent is ${tr.nodes[g].v}, even! Add ${n.v}: total = ${total}.`
    } else {
      say = `Arrive at ${n.v}: the grandparent is ${tr.nodes[g].v}, odd, not counted.`
    }
    S(id, p, g, { line: [6], speaker: 'K', mood, say })
    if (n.l !== null) dfs(n.l, id, p)
    if (n.r !== null) dfs(n.r, id, p)
    stack.pop()
  }
  dfs(tr.root, null, null)
  stack.length = 0
  S(null, null, null, { line: [10], speaker: 'K', mood: 'happy', say: `The whole tree is walked; the values of all nodes with an even grandparent (green) are added. Answer = ${total}.` })
  return steps
}

export const trace = withLang('en', run)
