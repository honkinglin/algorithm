// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack, clone, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def convertBST(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        total = 0
        def dfs(node):
            nonlocal total
            if not node:
                return
            dfs(node.right)
            total += node.val
            node.val = total
            dfs(node.left)
        dfs(root)
        return root
`

function run({ root = '' } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const { steps, snap } = makeRecorder([])
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars: [], line: [6, 7], speaker: 'K', say: 'Empty tree, nothing to do. Answer = [].' })
    return steps
  }
  const tr = clone(t0)
  let total = 0
  const done = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${t0.nodes[id].v})`)), vars: [{ name: 'total', value: total }], ...o })
  }
  S(null, { line: [3], speaker: 'K', say: 'New value of each node = sum of all numbers ≥ it. In a BST bigger numbers are on the right, so walk right → root → left, from the largest, adding up as you go.' })
  const dfs = (id) => {
    const n = tr.nodes[id]
    const old = t0.nodes[id].v
    stack.push(id)
    S(id, { line: [8], speaker: 'K', say: n.r === null ? `Arrive at ${old}: nothing bigger on its right, its turn now.` : `Arrive at ${old}: go right first and finish all bigger numbers.` })
    if (n.r !== null) dfs(n.r)
    const before = total
    total += old
    n.v = total
    delete done[id]
    S(id, { line: [9, 10], speaker: 'K', mood: 'happy', say: `The right is done. total = ${before} + ${old} = ${total}, change ${old} to ${total}.` })
    done[id] = true
    if (n.l !== null) dfs(n.l)
    stack.pop()
    if (stack.length) S(null, { line: [11], speaker: 'K', say: `The branch of ${old} is done, return to ${t0.nodes[stack[stack.length - 1]].v}.` })
  }
  dfs(tr.root)
  stack.length = 0
  S(null, { line: [12, 13], speaker: 'K', mood: 'happy', say: `Every node now holds the running sum. Answer = ${fmtLevel(tr)}.` })
  return steps
}

export const trace = withLang('en', run)
